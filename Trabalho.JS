const tarefas = [
    { id: 101, descricao: "Estudar JavaScript", prioridade: 5 },
    { id: 102, descricao: "Fazer exercícios", prioridade: 4 },
    { id: 103, descricao: "Ler um livro", prioridade: 2 },
    { id: 104, descricao: "Organizar arquivos", prioridade: 3 },
    { id: 105, descricao: "Responder e-mails", prioridade: 1 }
];

function listarTarefas(lista) {
    console.log(" TAREFAS PENDENTES");

    lista.forEach(tarefa => {
        console.log(
            `ID: ${tarefa.id} | Descrição: ${tarefa.descricao} | Prioridade: ${tarefa.prioridade}`
        );
    });
}

function ordenarPorPrioridade(lista) {
    for (let i = 0; i < lista.length - 1; i++) {
        let maiorIndice = i;

        for (let j = i + 1; j < lista.length; j++) {
            if (lista[j].prioridade > lista[maiorIndice].prioridade) {
                maiorIndice = j;
            }
        }

        let temp = lista[i];
        lista[i] = lista[maiorIndice];
        lista[maiorIndice] = temp;
    }

    return lista;
}

function ordenarPorId(lista) {
    for (let i = 1; i < lista.length; i++) {
        let atual = lista[i];
        let j = i - 1;

        while (j >= 0 && lista[j].id > atual.id) {
            lista[j + 1] = lista[j];
            j--;
        }

        lista[j + 1] = atual;
    }

    return lista;
}

function buscaBinaria(lista, idProcurado) {
    let inicio = 0;
    let fim = lista.length - 1;

    while (inicio <= fim) {
        let meio = Math.floor((inicio + fim) / 2);

        if (lista[meio].id === idProcurado) {
            return lista[meio];
        }

        if (lista[meio].id < idProcurado) {
            inicio = meio + 1;
        } else {
            fim = meio - 1;
        }
    }

    return null;
}

listarTarefas(tarefas);

console.log("TAREFAS ORDENADAS POR PRIORIDADE");
ordenarPorPrioridade(tarefas);
listarTarefas(tarefas);

const idBusca = 104;

console.log(`BUSCA DA TAREFA ID ${idBusca}`);

ordenarPorId(tarefas);
const resultado = buscaBinaria(tarefas, idBusca);

if (resultado) {
    console.log("Tarefa encontrada:");
    console.log(resultado);
} else {
    console.log("Tarefa não encontrada.");
}
