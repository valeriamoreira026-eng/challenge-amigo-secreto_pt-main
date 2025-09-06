// Lista de amigos
let listaAmigo = [];
let lista = document.getElementById("listaAmigos");
let resultado = document.getElementById("resultado");
let mensagem = document.getElementById("mensagem");

let indexSorteio = 0;  // Para controlar qual amigo mostrar

// Adiciona amigo na lista
function adicionarAmigo() {
    let amigoInput = document.getElementById("amigo").value.trim();

    if (amigoInput === "") {
        mostrarMensagem("Digite um nome, por favor.");
        return;
    }

    if (listaAmigo.includes(amigoInput)) {
        mostrarMensagem("Esse nome já está na lista.");
        return;
    }

    listaAmigo.push(amigoInput);
    exibirLista();
    limparCampo("amigo");
    limparMensagem();
}

// Exibe a lista de amigos
function exibirLista() {
    lista.innerHTML = "";
    listaAmigo.forEach((amigo) => {
        let novoAmigo = document.createElement("li");
        novoAmigo.textContent = amigo;
        lista.appendChild(novoAmigo);
    });
}

// Limpa o campo input
function limparCampo(campo) {
    document.getElementById(campo).value = "";
}

// Mostra mensagem de erro/aviso na tela
function mostrarMensagem(texto) {
    if (mensagem) {
        mensagem.textContent = texto;
    } else {
        alert(texto);
    }
}

// Limpa mensagem de erro/aviso
function limparMensagem() {
    if (mensagem) {
        mensagem.textContent = "";
    }
}

// Sorteia o amigo secreto para um por vez
function sortearAmigo() {
    if (listaAmigo.length < 2) {
        mostrarMensagem("Adicione pelo menos 2 amigos para sortear.");
        return;
    }

    limparMensagem();

    // Faz um novo sorteio completo só uma vez para guardar os pares
    if (!window.sorteios) {
        let amigosDisponiveis = [...listaAmigo];
        let sorteioCompleto = {};

        for (let amigo of listaAmigo) {
            let possiveis = amigosDisponiveis.filter((a) => a !== amigo);

            if (possiveis.length === 0) {
                // Tenta novamente caso falhe
                return sortearAmigo();
            }

            let escolhido = possiveis[Math.floor(Math.random() * possiveis.length)];
            sorteioCompleto[amigo] = escolhido;
            amigosDisponiveis = amigosDisponiveis.filter((a) => a !== escolhido);
        }

        window.sorteios = sorteioCompleto;
        indexSorteio = 0;
    }

    if (indexSorteio >= listaAmigo.length) {
        mostrarMensagem("Todos os amigos secretos já foram sorteados.");
        return;
    }

    let participante = listaAmigo[indexSorteio];
    let amigoSorteado = window.sorteios[participante];

    resultado.innerHTML = `<p style="color: limegreen; font-weight: bold;">
        O seu amigo secreto sorteado é: <em>${amigoSorteado}</em>
    </p>`;

    dispararConfetes();

    indexSorteio++;
}

// Função simples para disparar confetes
function dispararConfetes() {
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
        });
    }
}


