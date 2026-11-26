// FUNÇÃO PARA OS TRÊS BOTÕES DO SITE

function navegar(secao) {
    const destino = document.getElementById(secao);

    if (destino) {
        destino.scrollIntoView({
            behavior: "smooth"
        });
    }
}


// DESTACAR A SEÇÃO ATUAL NO MENU

const secoes = document.querySelectorAll("main section[id]");
const linksMenu = document.querySelectorAll("nav a");

window.addEventListener("scroll", function () {

    let secaoAtual = "";

    secoes.forEach(function (secao) {
        const distancia = secao.offsetTop - 150;

        if (window.scrollY >= distancia) {
            secaoAtual = secao.getAttribute("id");
        }
    });

    linksMenu.forEach(function (link) {
        link.classList.remove("ativo");

        if (link.getAttribute("href") === "#" + secaoAtual) {
            link.classList.add("ativo");
        }
    });

});


// MENSAGEM DE BOAS-VINDAS

window.addEventListener("load", function () {
    console.log("Bem-vindo ao Museu Orí Cósmico!");
});
