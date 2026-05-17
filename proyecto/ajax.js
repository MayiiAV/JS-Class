let contador = 0;
let perroActual = "";

function cargarPerro(){

let imagen = document.getElementById("imagenPerro");

document.getElementById("loading").textContent = "Buscando perrito adorable... 🐾";

imagen.style.opacity = 0;

fetch("https://dog.ceo/api/breeds/image/random")

.then(res => res.json())

.then(data => {

perroActual = data.message;

imagen.src = perroActual;

contador++;

document.getElementById("contador").textContent = "Perritos descubiertos: " + contador;

document.getElementById("loading").textContent = "";

setTimeout(function(){
imagen.style.opacity = 1;
},100);

let frases = [
"¡Este perrito quiere ser tu amigo! 🐶",
"Un perrito para alegrar tu dia 🐾",
"¡Mira que adorable! 💕",
"Este perrito te manda un saludo 🐕",
"Nivel de ternura: 100% 😍"
];

let random = Math.floor(Math.random() * frases.length);

document.getElementById("mensaje").textContent = frases[random];

});

}

function guardarFavorito(){

if(perroActual != ""){
document.getElementById("favorito").textContent = "❤️ Has guardado este perrito como favorito.";
}

}