
const carrossel = document.querySelector(".carrosel");
const grupo = document.querySelector(".grupo-carrossel");

if (carrossel && grupo) {
    const copia = grupo.cloneNode(true);
    copia.setAttribute("aria-hidden", "true");
    carrossel.appendChild(copia);

    function ajustarCarrossel() {
        const distancia = grupo.offsetWidth;

        carrossel.style.setProperty(
            "--distancia",
            `${distancia}px`
        );
    }

    ajustarCarrossel();
    window.addEventListener("resize", ajustarCarrossel);
}

const modal = document.querySelector("#modalHobby");
const modalTitulo = document.querySelector("#modalTitulo");
const modalDescricao = document.querySelector("#modalDescricao");
const fecharModal = document.querySelector("#fecharModal");

if (modal && modalTitulo && modalDescricao && fecharModal) {
    function abrirModal(titulo, descricao) {
        modalTitulo.textContent = titulo;
        modalDescricao.textContent = descricao;

        modal.classList.add("ativo");
        document.body.classList.add("modal-aberto");
    }

    function fecharJanela() {
        modal.classList.remove("ativo");
        document.body.classList.remove("modal-aberto");
    }

    document.addEventListener("click", function(event) {
        const imagem = event.target.closest(".grupo-carrossel img");

        if (imagem) {
            abrirModal(
                imagem.dataset.titulo,
                imagem.dataset.descricao
            );
        }
    });

    fecharModal.addEventListener("click", fecharJanela);

    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            fecharJanela();
        }
    });

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            fecharJanela();
        }
    });
}
