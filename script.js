const API = "https://sistemalift1.com.br/lift_ps/api";

/* ---------- FORMATAR MOEDA ---------- */
const fM = (valor) => {
    return "R$ " + parseFloat(valor || 0).toFixed(2);
};

/* ---------- NORMALIZAR JSON ---------- */
const normalizar = (obj) => {
    const novo = {};
    for (let key in obj) {
        novo[key.toLowerCase()] = obj[key];
    }
    return novo;
};

/* ---------- CARREGAR LISTA DE PEDIDOS ---------- */
async function carregarDados() {

    try {

        const [resPedidos, resClientes] = await Promise.all([
            fetch(`${API}/Pedidos`),
            fetch(`${API}/Clientes`)
        ]);

        const pedidos = (await resPedidos.json()).map(normalizar);
        const clientes = (await resClientes.json()).map(normalizar);

        const tbody = document.getElementById("lista-corpo");

        tbody.innerHTML = "";

        pedidos.forEach(pedido => {

            const cliente = clientes.find(c => String(c.id) === String(pedido.cliente)) || {};

            const tr = document.createElement("tr");

            tr.onclick = () => {

                document.querySelectorAll("tr").forEach(l => l.classList.remove("selected"));

                tr.classList.add("selected");

                verPedido(pedido.id, pedido.cliente);
            };

            tr.innerHTML = `
                <td>${pedido.id}</td>
                <td>${cliente.nome || "Cliente não encontrado"}</td>
                <td>${pedido.data}</td>
                <td><small>Clique para ver</small></td>
            `;

            tbody.appendChild(tr);
        });

    } catch (erro) {

        console.error("Erro ao carregar pedidos:", erro);

        alert("Erro ao carregar pedidos da API.");

    }
}

/* ---------- VER DETALHES DO PEDIDO ---------- */
async function verPedido(idPedido, idCliente) {

    const painel = document.getElementById("painel-detalhes");

    painel.classList.remove("hidden");

    try {

        const [resItens, resProdutos, resPedido, resCliente] = await Promise.all([
            fetch(`${API}/ItensPedido/${idPedido}`),
            fetch(`${API}/Produtos`),
            fetch(`${API}/Pedidos/${idPedido}`),
            fetch(`${API}/Clientes/${idCliente}`)
        ]);

        const itens = (await resItens.json()).map(normalizar);
        const produtos = (await resProdutos.json()).map(normalizar);
        const pedido = normalizar(await resPedido.json());
        const cliente = normalizar(await resCliente.json());

        /* ---------- TITULO ---------- */

        document.getElementById("detalhe-titulo").innerText = `Pedido #${idPedido}`;

        /* ---------- DADOS DO CLIENTE ---------- */

        document.getElementById("dados-cliente").innerHTML = `
            <div><strong>Nome:</strong> ${cliente.nome || "N/A"}</div>
            <div><strong>CPF:</strong> ${cliente.cpf || "---"}</div>
            <div><strong>E-mail:</strong> ${cliente.email || "---"}</div>
            <div><strong>Data:</strong> ${pedido.data || "---"}</div>
        `;

        /* ---------- ITENS ---------- */

        const tbodyItens = document.getElementById("lista-itens");

        tbodyItens.innerHTML = "";

        let totalPedido = 0;

        itens.forEach(item => {

            const quantidade = parseFloat(item.quantidade || 0);

            const idProduto = item.produto;

            const produto = produtos.find(p => String(p.id) === String(idProduto)) || {};

            const preco = parseFloat(produto.valor || 0);

            const subtotal = quantidade * preco;

            totalPedido += subtotal;

            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${idProduto}</td>
                <td>${produto.nome || "Produto " + idProduto}</td>
                <td>${quantidade}</td>
                <td>${fM(subtotal)}</td>
            `;

            tbodyItens.appendChild(tr);

        });

        /* ---------- TOTAL ---------- */

        document.getElementById("valor-final").innerText =
            "Total: " + fM(totalPedido);

    } catch (erro) {

        console.error("Erro ao carregar detalhes do pedido:", erro);

        alert("Erro ao carregar detalhes do pedido.");

    }
}

/* ---------- INICIAR ---------- */

carregarDados();