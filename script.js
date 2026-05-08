const tabela = document.getElementById("tabela");
const modal = document.getElementById("modal");
const info = document.getElementById("info");
const fechar = document.getElementById("fechar");


fechar.onclick = () => {
    modal.classList.add("hidden");
};

function mostrarInfo(el){

    info.innerHTML = `
        <h2>${el.nome} (${el.simbolo})</h2>

        <p><b>Número Atômico:</b> ${el.numeroAtomico}</p>
        <p><b>Massa Atômica:</b> ${el.massaAtomica}</p>
        <p><b>Grupo:</b> ${el.grupo}</p>
        <p><b>Estado Padrão:</b> ${el.estadoPadrao}</p>
        <p><b>Configuração Eletrônica:</b> ${el.configuracaoEletronica}</p>
        <p><b>Eletronegatividade:</b> ${el.eletronegatividade}</p>
        <p><b>Afinidade Eletrônica:</b> ${el.afinidadeEletronica}</p>
        <p><b>Energia de Ionização:</b> ${el.energiaDeIonizacao}</p>
        <p><b>Raio Atômico:</b> ${el.raioAtomico}</p>
        <p><b>Raio Iônico:</b> ${el.raioIonico || "—"}</p>
        <p><b>Raio Van der Waals:</b> ${el.raioDeVanDerWaals}</p>
        <p><b>Ponto de Fusão:</b> ${el.pontoDeFusao} K</p>
        <p><b>Ponto de Ebulição:</b> ${el.pontoDeEbulicao} K</p>
        <p><b>Densidade:</b> ${el.densidade}</p>
        <p><b>Estados de Oxidação:</b> ${el.estadosDeOxidacao}</p>
        <p><b>Tipo de Ligação:</b> ${el.tipoDeLigacao}</p>
        <p><b>Ano de Descoberta:</b> ${el.anoDeDescoberta}</p>
    `;

    modal.classList.remove("hidden");
}


colecaoElementos.forEach(el => {

    const div = document.createElement("div");

    div.className = "elemento";

    div.style.gridRow = el.linha;
    div.style.gridColumn = el.coluna;

    div.style.background = el.corGrupo || "#444";

    div.innerHTML = `
        <div class="numero">${el.numeroAtomico}</div>
        <div class="simbolo">${el.simbolo}</div>
    `;

    div.onclick = () => mostrarInfo(el);

    tabela.appendChild(div);
});