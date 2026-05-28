// -----------------------------
// Utilidades de rolagem
// -----------------------------

function rolarDado(lados = 6) {
    return Math.floor(Math.random() * lados) + 1;
}

function rolar3d6DescartaMenor() {
    const dados = [rolarDado(6), rolarDado(6), rolarDado(6)];
    dados.sort((a, b) => a - b);
    return dados[1] + dados[2];
}

function chance50() {
    return rolarDado(6) >= 4;
}

function rolarD66() {
    const dezena = rolarDado(6);
    const unidade = rolarDado(6);
    return `${dezena}${unidade}`;
}

function escolher(lista) {
    return lista[Math.floor(Math.random() * lista.length)];
}

// -----------------------------
// Tabelas
// -----------------------------

const nomesHomensSumerios = [
    "Amar",
    "Dumuzi",
    "Enmer",
    "Ibbi",
    "Lugal",
    "Naram",
    "Ur"
];

const sobrenomesHomensSumerios = [
    "Bau",
    "Bel",
    "Ekur",
    "Enki",
    "Enlil",
    "Eresh",
    "Girra",
    "Hegal",
    "Kal",
    "Kesh",
    "Namtar",
    "Nanna",
    "Ningal",
    "Ninsun",
    "Ninurta",
    "Nungal",
    "Shulgi",
    "Suen",
    "Tur",
    "Utu",
    "Zababa"
];

const nomesMulheresSumerias = [
    "Ama",
    "Bau",
    "Geme",
    "Nin",
    "Ningal",
    "Shala"
];

const sobrenomesMulheresSumerias = [
    "Bau",
    "Damkina",
    "Ekur",
    "Enhedu",
    "Enki",
    "Eresh",
    "Geme",
    "Girra",
    "Inanna",
    "Kala",
    "Kesh",
    "Namtar",
    "Nanna",
    "Ningal",
    "Ninlil",
    "Ninsun",
    "Shala",
    "Suen",
    "Tur",
    "Utu"
];

const materiaisVestimenta = {
    1: "lã",
    2: "couro animal",
    3: "escamas",
    4: "linho",
    5: "vime",
    6: "corda"
};

const coresVestimenta = {
    1: "vermelho",
    2: "preto",
    3: "branco",
    4: "azulado",
    5: "creme",
    6: "verde"
};

const detalhesFisicos = {
    11: "Corpo queimado",
    12: "Cicatriz no rosto",
    13: "Um olho a menos",
    14: "Barba grande",
    15: "Corpulento",
    16: "Esquelético",
    21: "Anéis",
    22: "Máscara de pedra",
    23: "Nariz amputado",
    24: "Notória altura",
    25: "Dentes pretos",
    26: "Corcunda",
    31: "Tatuagens",
    32: "Rato no ombro",
    33: "Braceletes",
    34: "Beleza notória",
    35: "Feiúra notória",
    36: "Dreadlocks",
    41: "Careca",
    42: "Rosto inocente",
    43: "Rosto triangular",
    44: "Rosto oval",
    45: "Brincos na cara",
    46: "Um dedo a menos",
    51: "Uma orelha apenas",
    52: "Tornozeleiras",
    53: "Marca de escravo",
    54: "Tem um falcão",
    55: "Cabelo grande",
    56: "Voz rouca",
    61: "Cheira a figos",
    62: "Manca",
    63: "Treme",
    64: "Calos nas mãos",
    65: "Marca de chicote",
    66: "Dentes serrados"
};

const ferramentas = [
    "enxada",
    "machadinha",
    "serra",
    "foice de trabalho",
    "cinzel",
    "martelo de pedra",
    "pá curta",
    "corda de trabalho",
    "gancho de bronze",
    "faca de couro"
];

const armasLeves = [
    "adaga(6)",
    "punhal(6)",
    "khopesh curto(6)",
    "espada pequena(6)",
    "faca ritual(6)",
    "faca de osso(6)"
];

const armasMedias = [
    "foice(5+)",
    "maça de bronze(5+)",
    "javelin(5+)",
    "lança curta(5+)",
    "chicote de osso(5+)"
];

const armasGrandes = [
    "machado de pedra(4+)",
    "martelo de batalha(4+)",
    "clava reforçada(4+)",
    "machado de bronze pesado(4+)"
];

const armasMedioAlcance = [
    "funda(6)",
    "estilingue(6)",
    "dardos(6)",
    "zarabatana(6)"
];

const armasLongoAlcance = [
    "arco curto(5+)",
    "arco de caça(5+)",
    "arco e flecha(5+)"
];

// -----------------------------
// Geradores específicos
// -----------------------------

function gerarSexo() {
    const rolagem = rolarDado(6);
    return rolagem <= 3 ? "Homem" : "Mulher";
}

function gerarIdade() {
    const rolagem = rolarDado(6);

    if (rolagem === 1) return "jovem";
    if (rolagem === 6) return "idoso";
    return "adulto";
}

function gerarNome(sexo) {
    if (sexo === "Homem") return escolher(nomesHomensSumerios) + "-" + escolher(sobrenomesHomensSumerios);
    return escolher(nomesMulheresSumerias) + "-" + escolher(sobrenomesMulheresSumerias);
}

function gerarVestes() {
    const material = materiaisVestimenta[rolarDado(6)];
    const cor = coresVestimenta[rolarDado(6)];
    return `${material} ${cor}`;
}

function gerarDetalheFisico() {
    const resultado = rolarD66();
    return detalhesFisicos[resultado];
}

function gerarFerramenta() {
    if (!chance50()) return null;
    return escolher(ferramentas);
}

function gerarArma() {
    if (!chance50()) return null;

    const categoria = rolarDado(6);

    if (categoria <= 2) return escolher(armasLeves);
    if (categoria === 3) return escolher(armasMedias);
    if (categoria === 4) return escolher(armasGrandes);
    if (categoria === 5) return escolher(armasMedioAlcance);
    return escolher(armasLongoAlcance);
}

function gerarArmadura() {
    if (!chance50()) return null;

    const rolagem = rolarDado(6);

    if (rolagem === 1) return "armadura de bronze(4)";
    return "armadura de vime(2)";
}

function gerarEscudo() {
    if (!chance50()) return null;

    const rolagem = rolarDado(6);

    if (rolagem <= 3) return "escudo de vime(1)";
    if (rolagem === 4) return "escudo de madeira(2)";
    if (rolagem === 5) return "escudo de latão(3)";
    return "escudo de bronze(4) ";
}

function gerarObsidio() {
    const rolagem = rolarDado(6);

    if (rolagem === 1) {
        return `${rolarDado(6)} obsídios`;
    }

    return "nenhum obsídio";
}

function gerarEquipamento() {
    const itens = [];

    const ferramenta = gerarFerramenta();
    const arma = gerarArma();
    const armadura = gerarArmadura();
    const escudo = gerarEscudo();

    if (ferramenta) itens.push(ferramenta);
    if (arma) itens.push(arma);
    if (armadura) itens.push(armadura);
    if (escudo) itens.push(escudo);

    if (itens.length === 0) return "nenhum equipamento";

    return itens.join(", ");
}

// -----------------------------
// Gerador principal
// -----------------------------

function gerarPersonagem() {
    const sexo = gerarSexo();
    const idade = gerarIdade();
    const nome = gerarNome(sexo);

    const personagem = {
        nome,
        sexo,
        idade,
        forca: rolar3d6DescartaMenor(),
        destreza: rolar3d6DescartaMenor(),
        vontade: rolar3d6DescartaMenor(),
        pdr: rolarDado(6),
        vestes: gerarVestes(),
        detalheFisico: gerarDetalheFisico(),
        equipamento: gerarEquipamento(),
        tesouro: gerarObsidio()
    };

    personagem.texto = formatarPersonagem(personagem);

    return personagem;
}

function formatarPersonagem(personagem) {
    return `${personagem.nome} — ${personagem.sexo}, ${personagem.idade}
FOR ${personagem.forca} | DES ${personagem.destreza} | VON ${personagem.vontade} | PDR ${personagem.pdr}
Vestes de ${personagem.vestes}
Detalhe físico: ${personagem.detalheFisico}
Equipamento: ${personagem.equipamento}
Tesouro: ${personagem.tesouro}`;
}

const botaoGerar = document.getElementById("gerar");
const resultado = document.getElementById("resultado");

if (botaoGerar && resultado) {
    botaoGerar.addEventListener("click", () => {
        const personagem = gerarPersonagem();
        resultado.textContent = personagem.texto;
    });
}