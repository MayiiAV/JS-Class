function abrirModal(){
    document.getElementById("modal").style.display = "flex";
}

function cerrarModal(){
    document.getElementById("modal").style.display = "none";
}

/* Cerrar si hacen click fuera del formulario */
window.onclick = function(event){
    let modal = document.getElementById("modal");

    if(event.target == modal){
        modal.style.display = "none";
    }
}

/*parte de contacto*/ 
document.addEventListener("DOMContentLoaded", function(){

    const form = document.getElementById("formContacto");
    const mensaje = document.getElementById("mensajeExito");

    form.addEventListener("submit", function(e){
        e.preventDefault();
        mensaje.textContent = "¡Mensaje enviado correctamente! ";
        form.reset();
    });

});


