// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaAmigos = [];
let numeroMaximo = 10;


function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function agregarAmigo() {

    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if (nombre === '') {
        alert('Por favor, introduce un nombre');
        return;
    }

    if (listaAmigos.length > numeroMaximo){
        asignarTextoElemento('h2', 'Has alcanzado el numero maximo de amigos');
        return;
    }

    listaAmigos.push(nombre);

    const ul = document.getElementById('listaAmigos');
    const li = document.createElement('li');
    li.textContent = nombre;
    ul.appendChild(li);

    input.value = '';
}

function sortearAmigo() {

    if (listaAmigos.length == 0) {
        alert('Lo sentimos, ningun amigo en la lista, agrega uno.'); 
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);

    let amigoSorteado = listaAmigos[indiceAleatorio];

    const resultadoElemnto = document.getElementById('resultado');
    resultadoElemnto.innerHTML = `<li>🎉 Tu amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}