var id = 3;

let visitas = [
    {
        id: 1,
        empresa: "Cerâmica Vale Azul",
        cidade: "Tijucas",
        area: "Produção",
        turma: "DS 2026",
        responsavel: "Ana Ribeiro",
        data: "2026-12-15",
        horario: "08:30",
        vagas: 20,
        observacoes: "Usar calçado fechado."
    },
    {
        id: 2,
        empresa: "Centro Logístico Horizonte",
        cidade: "Itajaí",
        area: "Logística",
        turma: "LOG 2026",
        responsavel: "Marcos Lima",
        data: "2026-12-17",
        horario: "13:45",
        vagas: 16,
        observacoes: ""
    }
];

function limparFormulario() {
    document.getElementById("empresa").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("area").value = "";
    document.getElementById("turma").value = "";
    document.getElementById("responsavel").value = "";
    document.getElementById("data").value = "";
    document.getElementById("horario").value = "";
    document.getElementById("vagas").value = "";
    document.getElementById("observacoes").value = "";
}

function listarVisitas() {
    const listaVisitas = document.getElementById("lista-visitas");

    listaVisitas.innerHTML = "";

    visitas.forEach(visita => {
        listaVisitas.innerHTML += `
            <li>
                <span class="area">${visita.area}</span>
                <h3>${visita.empresa}</h3>
                <p class="detalhes">${visita.cidade} - ${visita.data} às ${visita.horario}</p>
                <p class="detalhes">${visita.vagas} Vagas - Turma ${visita.turma}</p>
                <p class="detalhes">Professor: ${visita.responsavel}</p>
                <p>${visita.observacoes ? visita.observacoes : "-"}</p>
                <button onclick="excluirVisita(${visita.id})" id="bt-excluir">Excluir</button>
            </li>
        `;
    })
}

function cadastrarVisita() {
    var empresa = document.getElementById("empresa").value;
    var cidade = document.getElementById("cidade").value;
    var area = document.getElementById("area").value;
    var turma = document.getElementById("turma").value;
    var responsavel = document.getElementById("responsavel").value;
    var data = document.getElementById("data").value;
    var horario = document.getElementById("horario").value;
    var vagas = document.getElementById("vagas").value;
    var observacoes = document.getElementById("observacoes").value;

    var novaVisita = {
        id: id,
        empresa: empresa,
        cidade: cidade,
        area: area,
        turma: turma,
        responsavel: responsavel,
        data: data,
        horario: horario,
        vagas: vagas,
        observacoes: observacoes,
    };

    if (!empresa || !cidade || !area || !turma || !responsavel || !data || !horario || !vagas) {
        alert("Preencha todos os campos antes de prosseguir! ⚠️");
        return;
    }

    visitas.push(novaVisita);
    id++;

    limparFormulario();
    listarVisitas();
}

function excluirVisita(idVisita) {
    var visita = visitas.find((item) => item.id === idVisita);
    var deletar = confirm("Deseja mesmo deletar o cadastro da visita à empresa " + visita.empresa + "? ⚠️");

    if (!deletar) {
        return;
    }
    visitas = visitas.filter((item) => item.id !== idVisita);
    listarVisitas();
}

listarVisitas();