/*let calificacion = "F";

switch(calificacion){
case "A":
    console.log("El tipo de calificacion es A");
    break;
case "B":
    console.log("El tipo de calificacion es B");
    break;
case "C":
     console.log("El tipo de calificacion es C");
     break;
default: 
console.log("Nose que tipo de calificacion es");
break;
}

let meses = 6;

switch(meses){
    case 1:
        console.log("El mes es enero");
        break;
    case 9:
        console.log("El mes es septiembre");
    break;
    case 6: 
    console.log("el mes es junio");
    break;
     case 2: 
    console.log("el mes es febrero");
    break;
     case 3: 
    console.log("el mes es marzo");
    break;
     case 4: 
    console.log("el mes es abril");
    break;
     case 5: 
    console.log("el mes es mayo");
    break;
     case 7: 
    console.log("el mes es julio");
    break;
     case 8: 
    console.log("el mes es agosto");
    break;
     case 10: 
    console.log("el mes es octubre");
    break;
     case 11: 
    console.log("el mes es noviembre");
    break;
     case 12: 
    console.log("el mes es diciembre");
    break;
    default:
        console.log("nose cual es el mes");
        break;
}*/


//que imprima los 12 meses del año

let meses = ['Enero' , 'Febrero', 'Marzo', 'Abril', 'Mayo' , 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

// while
let i = 0;
while (i < meses.length) {
    console.log(meses[i]);
    i++;
}

// for
for (let i = 0; i < meses.length; i++) {
    console.log(meses[i]);
}

// do while
do {
    console.log(meses[i]);
    i++;
} while (i < meses.length);
