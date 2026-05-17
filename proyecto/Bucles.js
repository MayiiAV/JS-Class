//Imprimir numeros del 1 al 10
console.log("Imprimir del 1 al 10: ")
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

//suma de los primeros 5 numeros
let suma = 0;

for (let i = 1; i <= 5; i++) {
    suma += i;
}

console.log("La suma es: " + suma);

//numeros pares 
let numero = 2;
console.log("Los numeros pares son:")
while (numero <= 10) {
    console.log(numero);
    numero += 2;

}

//contar del 1 al 5
let contador = 1;
console.log("Contar del 1 al 5: ")
while (contador <= 5) {
    console.log(contador);
    contador++;
}

//contar regresivamente 
let nu = 5;
console.log("conteo regresivo:")
do {
    console.log(nu);
    nu--;
} while (nu >= 1);

//hola tres veces
let veces = 1;

do {
    console.log(veces, "Hola");
    veces++;
} while (veces <= 3); 

/*function getPerritosXML(){

let xhr = new XMLHttpRequest();
xhr.open("GET", "https://dog.ceo/api/breeds/image/random", true);
xhr.onreadystatechange = function() {
if (xhr.readyState == 4 && xhr.status == 200) {
    console.log(xhr.responseText);
    data = JSON.parse(xhr.responseText)
    console.log(data);
    let img = document.getElementById('imgPerritos');
    img.setAttribute('src', data.message);
}

}
xhr.send();
}

function getPerritosXML(){
    fetch ("https://dog.ceo/api/breeds/image/random")
    .them(response => response.JSON())
    
}*/