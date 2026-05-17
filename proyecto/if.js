//Numero positivo o negativo
let num = 8

if (num > 0) {
    console.log("El numero es positivo");
} else if (num < 0) {
    console.log("El numero es negativo");
} else {
    console.log("El numero es cero");
}

//Mayor de edad
let edad = 15

if (edad >= 18){
    console.log("Eres mayor de edad");
} else{
    console.log("No eres mayor de edad");
}

//Par o impar
let num1 = 27 

if( num1 % 2 == 0 ){
    console.log("Es un numero par");
}else{
    console.log("Es un numero impar");
}

//calificacion
let calificacion = 71

if(calificacion >= 60){
    console.log("Calificacion aprobatoria");
}else{
    console.log("Calificacion reprobatoria");
}

//Dia de la semana
let dia = 3

if (dia === 1) {
  console.log("Lunes");
} else if (dia === 2) {
  console.log("Martes");
} else if (dia === 3) {
  console.log("Miercoles");
} else if (dia === 4) {
  console.log("Jueves");
} else if (dia === 5) {
  console.log("Viernes");
} else if (dia === 6) {
  console.log("Sabado");
} else if (dia === 7) {
  console.log("Domingo");
} else {
  console.log("Numero inválido");
}

//mayor
let  n1 = 19
let n2 = 3

if(n1 > n2){
    console.log("El numero mayor es: " +n1 );
}else if(n2 > n1){
    console.log("el numero menor es: " + n2);
}else{
    console.log("son iguales");
}

//Hora
let hora = 14

if(hora >= 0 && hora <= 11 ){
    console.log("Es de mañana");
}else if(hora >= 12 && hora <=18){
    console.log("Es de tarde");
}else if(hora >=19 && hora <= 24){
    console.log("Es de noche");
}else{
    console.log("La hora es invalida");
}

//rango
let valor = 200

if(valor  >= 1 && valor <= 100){
console.log("El numero esta en el rango del 1-100");
}else{
    console.log("El numero esta fuera de rango");
}

//meses
let mes = 6

if(mes == 1){
console.log("Enero");
}else if(mes == 2){
console.log("Febrero");
}else if(mes == 3){
console.log("Marzo");
}else if(mes ==4){
console.log("Abril");
}else if(mes == 5){
    consoles.log("Mayo");
}else if(mes == 6){
    console.log("Junio");
}else if(mes == 7){
    console.log("Julio");
}else if(mes == 8){
    console.log("Agosto");
}else if(mes == 9){
    console.log("Septiembre");
}else if(mes == 10){
    console.log("Octubre");
}else if(mes == 11){
    console.log("Noviembre");
}else if(mes == 12){
    console.log("Diciembre");
}else{
    console.log("No se que mes del año es")
}

//multiplicacion
let mul1 = 100
let mul2 = 90
let producto = mul1 * mul2

if(producto > 100 ){
console.log("El producto es: " + producto);
}else{
    console.log("El producto es menor o igual a 100");
}


