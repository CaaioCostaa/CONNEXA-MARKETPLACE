/* =========================================
   CONNEXA - MARKETPLACE
========================================= */


/* =========================================
   1. CADASTRO DOS PRODUTOS
========================================= */

const produtos = [

    {
        id: 1,
        nome: "Headphone Wireless Pro",
        categoria: "Áudio",
        preco: 299.90,
        descricao: "Som imersivo e conexão sem fio.",
        imagem: "./imagens/produto-01.jpg"
    },

    {
        id: 2,
        nome: "Smartwatch Series X",
        categoria: "Smart",
        preco: 459.90,
        descricao: "Tecnologia e praticidade no seu pulso.",
        imagem: "./imagens/produto-02.jpg"
    },

    {
        id: 3,
        nome: "Mouse Wireless",
        categoria: "Acessórios",
        preco: 149.90,
        descricao: "Precisão e conforto para sua rotina.",
        imagem: "./imagens/produto-03.jpg"
    },

    {
        id: 4,
        nome: "Speaker Bluetooth",
        categoria: "Áudio",
        preco: 219.90,
        descricao: "Caixa de som portátil e compacta.",
        imagem: "./imagens/produto-04.jpg"
    },

    {
        id: 5,
        nome: "Teclado Mecânico RGB",
        categoria: "Acessórios",
        preco: 349.90,
        descricao: "Desempenho e estilo para seu setup.",
        imagem: "./imagens/produto-05.jpg"
    },

    {
        id: 6,
        nome: "Smart Speaker",
        categoria: "Smart",
        preco: 389.90,
        descricao: "Sua casa mais conectada e inteligente.",
        imagem: "./imagens/produto-06.jpg"
    },

    {
        id: 7,
        nome: "AirPods Wireless",
        categoria: "Áudio",
        preco: 399.90,
        descricao: "Liberdade sem fios e áudio de qualidade.",
        imagem: "./imagens/produto-07.jpg"
    },

    {
        id: 8,
        nome: "Carregador Wireless",
        categoria: "Acessórios",
        preco: 119.90,
        descricao: "Carregamento sem fio para dispositivos compatíveis.",
        imagem: "./imagens/produto-08.jpg"
    },

    {
        id: 9,
        nome: "Monitor Ultra HD",
        categoria: "Acessórios",
        preco: 1299.90,
        descricao: "Mais espaço e definição para trabalhar.",
        imagem: "./imagens/produto-09.jpg"
    },

    {
        id: 10,
        nome: "Smartphone Pro",
        categoria: "Smart",
        preco: 2499.90,
        descricao: "Desempenho e tecnologia em suas mãos.",
        imagem: "./imagens/produto-10.jpg"
    },

    {
        id: 11,
        nome: "Webcam Full HD",
        categoria: "Acessórios",
        preco: 229.90,
        descricao: "Câmera compacta para reuniões e transmissões.",
        imagem: "./imagens/produto-11.jpg"
    },

    {
        id: 12,
        nome: "Caixa de Som Premium",
        categoria: "Áudio",
        preco: 549.90,
        descricao: "Caixa de som premium com acabamento sofisticado.",
        imagem: "./imagens/produto-12.jpg"
    },

    {
        id: 13,
        nome: "Controle Wireless",
        categoria: "Acessórios",
        preco: 279.90,
        descricao: "Controle sem fio para jogos no computador.",
        imagem: "./imagens/produto-13.jpg"
    },

    {
        id: 14,
        nome: "Smartband Fitness",
        categoria: "Smart",
        preco: 199.90,
        descricao: "Acompanhe sua rotina e atividades.",
        imagem: "./imagens/produto-14.jpg"
    },

    {
        id: 15,
        nome: "Microfone USB",
        categoria: "Áudio",
        preco: 329.90,
        descricao: "Microfone compacto para seu setup.",
        imagem: "./imagens/produto-15.jpg"
    }

];


/* =========================================
   2. ELEMENTOS DO HTML
========================================= */

const listaProdutos = document.getElementById("listaProdutos");
const itensCarrinho = document.getElementById("itensCarrinho");

const quantidadeCarrinho = document.getElementById("quantidadeCarrinho");

const subtotalCarrinho = document.getElementById("subtotalCarrinho");
const totalCarrinho = document.getElementById("totalCarrinho");
const totalPedido = document.getElementById("totalPedido");

const campoBusca = document.getElementById("campoBusca");
const ordenarProdutos = document.getElementById("ordenarProdutos");

const mensagemVazia = document.getElementById("mensagemVazia");
const aviso = document.getElementById("aviso");

const campoCep = document.getElementById("cep");
const botaoBuscarCep = document.getElementById("buscarCep");
const mensagemCep = document.getElementById("mensagemCep");

const formularioPedido = document.getElementById("formularioPedido");


/* =========================================
   3. CONFIGURAÇÕES INICIAIS
========================================= */

let categoriaAtual = "Todos";
let carrinho = [];

// Recupera os dados salvos no navegador

try {

    const dadosSalvos = JSON.parse(
        localStorage.getItem("carrinhoConnexa")
    );

    if (Array.isArray(dadosSalvos)) {

        carrinho = dadosSalvos.filter((item) => {

            const produtoExiste = produtos.find(
                (produto) => produto.id === item.id
            );

            return (
                produtoExiste &&
                Number.isInteger(item.quantidade) &&
                item.quantidade > 0
            );

        }).map((item) => {

            const produtoOriginal = produtos.find(
                (produto) => produto.id === item.id
            );

            return {
                ...produtoOriginal,
                quantidade: item.quantidade
            };

        });

    }

} catch (erro) {

    carrinho = [];

}


/* =========================================
   4. FUNÇÕES AUXILIARES
========================================= */

// Formata valores em reais

function formatarMoeda(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}


// Mostra avisos na tela

let temporizadorAviso;

function mostrarAviso(mensagem) {

    aviso.textContent = mensagem;

    aviso.classList.add("show");

    clearTimeout(temporizadorAviso);

    temporizadorAviso = setTimeout(() => {

        aviso.classList.remove("show");

    }, 3000);

}


// Salva os produtos do carrinho

function salvarCarrinho() {

    try {

        localStorage.setItem(
            "carrinhoConnexa",
            JSON.stringify(carrinho)
        );

    } catch (erro) {

        mostrarAviso("Não foi possível salvar o carrinho.");

    }

}


/* =========================================
   5. EXIBIR PRODUTOS NA TELA
========================================= */

function renderizarProdutos(lista = produtos) {

    listaProdutos.innerHTML = "";

    mensagemVazia.hidden = lista.length !== 0;

    lista.forEach((produto) => {

        const card = document.createElement("article");

        card.classList.add("product-card");

        card.innerHTML = `

            <div class="product-image">

                <img
                    src="${produto.imagem}"
                    alt="${produto.nome}"
                    loading="lazy"
                >

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${produto.categoria}
                </span>

                <h3>${produto.nome}</h3>

                <p class="product-description">
                    ${produto.descricao}
                </p>

                <div class="product-bottom">

                    <strong class="product-price">
                        ${formatarMoeda(produto.preco)}
                    </strong>

                    <button
                        class="add-button"
                        data-id="${produto.id}"
                        type="button"
                    >
                        Adicionar +
                    </button>

                </div>

            </div>

        `;

        // Mostra uma alternativa caso a imagem não carregue

        const imagem = card.querySelector("img");

        imagem.addEventListener("error", () => {

            imagem.src = "https://placehold.co/600x450/202630/FFFFFF?text=CONNEXA";

        }, { once: true });

        listaProdutos.appendChild(card);

    });

}


/* =========================================
   6. BUSCA, FILTROS E ORDENAÇÃO
========================================= */

function filtrarProdutos() {

    const textoBusca = campoBusca.value.toLowerCase().trim();

    let produtosFiltrados = produtos.filter((produto) => {

        const correspondeNome = produto.nome
            .toLowerCase()
            .includes(textoBusca);

        const correspondeDescricao = produto.descricao
            .toLowerCase()
            .includes(textoBusca);

        const correspondeCategoria =
            categoriaAtual === "Todos" ||
            produto.categoria === categoriaAtual;

        return (
            (correspondeNome || correspondeDescricao) &&
            correspondeCategoria
        );

    });


    // Ordena os produtos

    const ordem = ordenarProdutos.value;

    if (ordem === "menor") {

        produtosFiltrados.sort((a, b) => a.preco - b.preco);

    } else if (ordem === "maior") {

        produtosFiltrados.sort((a, b) => b.preco - a.preco);

    } else if (ordem === "nome") {

        produtosFiltrados.sort((a, b) =>
            a.nome.localeCompare(b.nome, "pt-BR")
        );

    }

    renderizarProdutos(produtosFiltrados);

}


// Campo de pesquisa

campoBusca.addEventListener("input", filtrarProdutos);


// Seleção de ordenação

ordenarProdutos.addEventListener("change", filtrarProdutos);


// Filtros de categoria

document.querySelectorAll(".filter-button").forEach((botao) => {

    botao.addEventListener("click", () => {

        categoriaAtual = botao.dataset.filtro;

        document.querySelectorAll(".filter-button").forEach((item) => {

            item.classList.remove("active");

        });

        botao.classList.add("active");

        filtrarProdutos();

    });

});


// Botões de categoria da seção inicial

document.querySelectorAll(".category-card").forEach((botao) => {

    botao.addEventListener("click", () => {

        categoriaAtual = botao.dataset.categoria;

        document.querySelectorAll(".filter-button").forEach((item) => {

            item.classList.toggle(
                "active",
                item.dataset.filtro === categoriaAtual
            );

        });

        filtrarProdutos();

        document.getElementById("produtos").scrollIntoView({
            behavior: "smooth"
        });

    });

});


/* =========================================
   7. ADICIONAR PRODUTOS AO CARRINHO
========================================= */

listaProdutos.addEventListener("click", (evento) => {

    const botao = evento.target.closest(".add-button");

    if (!botao) return;

    const idProduto = Number(botao.dataset.id);

    const produtoEncontrado = produtos.find((produto) => {

        return produto.id === idProduto;

    });

    if (produtoEncontrado) {

        adicionarCarrinho(produtoEncontrado);

    }

});


function adicionarCarrinho(produto) {

    const itemExistente = carrinho.find((item) => {

        return item.id === produto.id;

    });

    if (itemExistente) {

        itemExistente.quantidade++;

    } else {

        carrinho.push({

            ...produto,
            quantidade: 1

        });

    }

    salvarCarrinho();

    renderizarCarrinho();

    mostrarAviso("Produto adicionado ao carrinho!");

}


/* =========================================
   8. REMOVER PRODUTOS DO CARRINHO
========================================= */

itensCarrinho.addEventListener("click", (evento) => {

    const botao = evento.target.closest(".remove-button");

    if (!botao) return;

    const idProduto = Number(botao.dataset.id);

    removerCarrinho(idProduto);

});


function removerCarrinho(idProduto) {

    carrinho = carrinho.filter((item) => {

        return item.id !== idProduto;

    });

    salvarCarrinho();

    renderizarCarrinho();

    mostrarAviso("Produto removido do carrinho.");

}


/* =========================================
   9. EXIBIR CARRINHO E CALCULAR VALORES
========================================= */

function renderizarCarrinho() {

    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {

        itensCarrinho.innerHTML = `

            <p class="empty-cart">
                Seu carrinho está vazio.
            </p>

        `;

    }


    // Mostra cada produto adicionado

    carrinho.forEach((item) => {

        const elemento = document.createElement("article");

        elemento.classList.add("cart-item");

        elemento.innerHTML = `

            <img
                src="${item.imagem}"
                alt="${item.nome}"
                loading="lazy"
            >

            <div class="cart-item-info">

                <h3>${item.nome}</h3>

                <p>
                    ${formatarMoeda(item.preco)}
                    | Quantidade: ${item.quantidade}
                </p>

                <strong>
                    ${formatarMoeda(item.preco * item.quantidade)}
                </strong>

            </div>

            <button
                class="remove-button"
                data-id="${item.id}"
                type="button"
            >
                Remover
            </button>

        `;

        const imagem = elemento.querySelector("img");

        imagem.addEventListener("error", () => {

            imagem.src = "https://placehold.co/600x450/202630/FFFFFF?text=CONNEXA";

        }, { once: true });

        itensCarrinho.appendChild(elemento);

    });


    // Calcula a quantidade total de unidades

    const quantidadeTotal = carrinho.reduce((total, item) => {

        return total + item.quantidade;

    }, 0);


    // Calcula o valor total da compra

    const valorTotal = carrinho.reduce((total, item) => {

        return total + (item.preco * item.quantidade);

    }, 0);


    // Atualiza os valores na tela

    quantidadeCarrinho.textContent = quantidadeTotal;

    subtotalCarrinho.textContent = formatarMoeda(valorTotal);

    totalCarrinho.textContent = formatarMoeda(valorTotal);

    totalPedido.textContent = formatarMoeda(valorTotal);

}


/* =========================================
   10. CONSULTA DE CEP - VIA CEP
========================================= */

// Formata o CEP enquanto o usuário digita

campoCep.addEventListener("input", () => {

    const numeros = campoCep.value
        .replace(/\D/g, "")
        .slice(0, 8);

    if (numeros.length > 5) {

        campoCep.value = numeros.replace(
            /^(\d{5})(\d{1,3})$/,
            "$1-$2"
        );

    } else {

        campoCep.value = numeros;

    }

});


// Botão para buscar endereço

botaoBuscarCep.addEventListener("click", buscarEndereco);


async function buscarEndereco() {

    const cep = campoCep.value.replace(/\D/g, "");

    mensagemCep.textContent = "";


    // Verifica se o CEP possui oito números

    if (cep.length !== 8) {

        mensagemCep.textContent =
            "Digite um CEP válido com 8 números.";

        return;

    }

    botaoBuscarCep.disabled = true;

    botaoBuscarCep.textContent = "Buscando...";

    try {

        const resposta = await fetch(
            `https://viacep.com.br/ws/${cep}/json/`
        );

        if (!resposta.ok) {

            throw new Error("Erro na consulta do CEP.");

        }

        const dados = await resposta.json();

        if (dados.erro) {

            mensagemCep.textContent = "CEP não encontrado.";

            return;

        }


        // Preenche os campos com os dados encontrados

        document.getElementById("logradouro").value =
            dados.logradouro || "";

        document.getElementById("bairro").value =
            dados.bairro || "";

        document.getElementById("cidade").value =
            dados.localidade || "";

        document.getElementById("uf").value =
            dados.uf || "";

        mensagemCep.textContent =
            "Endereço encontrado com sucesso!";


    } catch (erro) {

        mensagemCep.textContent =
            "Não foi possível consultar o CEP. Verifique sua conexão.";

    } finally {

        botaoBuscarCep.disabled = false;

        botaoBuscarCep.textContent = "Buscar CEP";

    }

}


/* =========================================
   11. FINALIZAÇÃO DO PEDIDO
========================================= */

formularioPedido.addEventListener("submit", (evento) => {

    evento.preventDefault();


    // Impede a finalização com o carrinho vazio

    if (carrinho.length === 0) {

        mostrarAviso(
            "Adicione pelo menos um produto antes de finalizar."
        );

        document.getElementById("carrinho").scrollIntoView({
            behavior: "smooth"
        });

        return;

    }


    // Confere se os campos do formulário estão preenchidos

    if (!formularioPedido.checkValidity()) {

        formularioPedido.reportValidity();

        return;

    }


    // Confere se o CEP possui exatamente oito números

    const cepInformado = campoCep.value.replace(/\D/g, "");

    if (cepInformado.length !== 8) {

        mensagemCep.textContent =
            "Informe um CEP com 8 números.";

        campoCep.focus();

        return;

    }


    const nomeCliente = document
        .getElementById("nomeCliente")
        .value.trim();

    if (!nomeCliente) {

        mostrarAviso("Informe seu nome completo.");

        return;

    }


    // Confirmação do pedido

    mostrarAviso(
        `Pedido confirmado! Obrigado pela compra, ${nomeCliente}.`
    );


    // Limpa os produtos do carrinho

    carrinho = [];

    salvarCarrinho();

    renderizarCarrinho();


    // Limpa os campos do formulário

    formularioPedido.reset();

    mensagemCep.textContent = "";


    // Volta para o início da página

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


/* =========================================
   12. INICIALIZAÇÃO DO MARKETPLACE
========================================= */

// Carrega os produtos na tela

renderizarProdutos();


// Atualiza o carrinho salvo

renderizarCarrinho();