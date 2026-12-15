import { useState } from "react";
import "./App.css";

export default function App() {
  const [pedidos, setPedidos] = useState([]);
  const [cliente, setCliente] = useState("");
  const [roupa, setRoupa] = useState("Camisa");
  const [quantidade, setQuantidade] = useState(1);
  const [preco, setPreco] = useState(35);
  const [status, setStatus] = useState("Aguardando");

  function adicionarPedido(e) {
    e.preventDefault();

    if (!cliente.trim()) {
      alert("Digite o nome do cliente!");
      return;
    }

    const novoPedido = {
      id: Date.now(),
      cliente,
      roupa,
      quantidade: Number(quantidade),
      preco: Number(preco),
      status,
    };

    setPedidos([novoPedido, ...pedidos]);
    setCliente("");
    setQuantidade(1);
    setPreco(35);
  }

  function excluirPedido(id) {
    setPedidos(pedidos.filter((p) => p.id !== id));
  }

  function mudarStatus(id, novoStatus) {
    setPedidos(pedidos.map((p) =>
      p.id === id ? { ...p, status: novoStatus } : p
    ));
  }

  const faturamento = pedidos.reduce(
    (total, p) => total + p.preco,
    0
  );

  const prontos = pedidos.filter(
    (p) => p.status === "Pronto"
  ).length;

  return (
    <div className="app">
      <aside className="sidebar">
        <h1>🧺 Lavanderia</h1>
        <p>Limpeza que você confia!</p>
        <nav>
          <a href="#inicio">🏠 Início</a>
          <a href="#clientes">👥 Clientes</a>
          <a href="#pedidos">👕 Pedidos</a>
          <a href="#pagamentos">💳 Pagamentos</a>
        </nav>
      </aside>

      <main className="conteudo" id="inicio">
        <header>
          <h1>Painel Principal</h1>
          <span>Bem-vindo à sua lavanderia!</span>
        </header>

        <section className="cards">
          <div className="card azul">
            <h3>Pedidos</h3>
            <strong>{pedidos.length}</strong>
          </div>

          <div className="card verde">
            <h3>Faturamento</h3>
            <strong>
              R$ {faturamento.toFixed(2).replace(".", ",")}
            </strong>
          </div>

          <div className="card laranja">
            <h3>Pedidos Prontos</h3>
            <strong>{prontos}</strong>
          </div>
        </section>

        <section className="painel" id="clientes">
          <h2>➕ Novo Pedido</h2>

          <form onSubmit={adicionarPedido}>
            <label>Nome do cliente</label>
            <input
              value={cliente}
              onChange={(e) => setCliente(e.target.value)}
              placeholder="Digite o nome do cliente"
            />

            <label>Tipo de roupa</label>
            <select
              value={roupa}
              onChange={(e) => setRoupa(e.target.value)}
            >
              <option>Camisa</option>
              <option>Calça</option>
              <option>Vestido</option>
              <option>Jaqueta</option>
              <option>Roupa de cama</option>
              <option>Toalha</option>
              <option>Outros</option>
            </select>

            <label>Quantidade</label>
            <input
              type="number"
              min="1"
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
            />

            <label>Preço total (R$)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={preco}
              onChange={(e) => setPreco(e.target.value)}
            />

            <label>Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Aguardando</option>
              <option>Lavando</option>
              <option>Pronto</option>
            </select>

            <button type="submit">Adicionar Pedido</button>
          </form>
        </section>

        <section className="painel" id="pedidos">
          <h2>📋 Pedidos Recentes</h2>

          {pedidos.length === 0 ? (
            <p>Nenhum pedido cadastrado ainda.</p>
          ) : (
            <div className="tabela">
              <table>
                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Roupa</th>
                    <th>Qtd.</th>
                    <th>Valor</th>
                    <th>Status</th>
                    <th>Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {pedidos.map((p) => (
                    <tr key={p.id}>
                      <td>{p.cliente}</td>
                      <td>{p.roupa}</td>
                      <td>{p.quantidade}</td>
                      <td>R$ {p.preco.toFixed(2)}</td>
                      <td>
                        <select
                          value={p.status}
                          onChange={(e) =>
                            mudarStatus(p.id, e.target.value)
                          }
                        >
                          <option>Aguardando</option>
                          <option>Lavando</option>
                          <option>Pronto</option>
                        </select>
                      </td>
                      <td>
                        <button
                          className="excluir"
                          onClick={() => excluirPedido(p.id)}
                        >
                          Excluir
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="painel" id="pagamentos">
          <h2>💰 Pagamentos</h2>
          <h3>
            Total dos pedidos: R$ {faturamento.toFixed(2)}
          </h3>
          <p>Pedidos registrados: {pedidos.length}</p>
        </section>
      </main>
    </div>
  );
}
