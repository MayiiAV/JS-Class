window.addEventListener("DOMContentLoaded", function(){

    const pantalla = document.getElementById("pantalla");

    window.agregar = function(valor){
        pantalla.value += valor;
    }

    window.borrar = function(){
        pantalla.value = "";
    }

    window.calcular = function(){
        try{
            pantalla.value = eval(pantalla.value);
        }catch{
            pantalla.value = "Error";
        }
    }

});