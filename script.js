document.getElementById("iniciar-sesion").addEventListener("click", function() {
    iniciarSesion();
});

function iniciarSesion() {
    var botonSesion = document.querySelector("#iniciar-sesion");
    botonSesion.innerHTML = "Cerrar sesión";
}


let botonEliminar = document.querySelectorAll("#eliminarBoton");

for(let i = 0; i < botonEliminar.length; i ++){
    botonEliminar[i].addEventListener("click", function(event){
        event.target.closest("#eliminarBoton").remove();
    });
}


const botones = document.querySelectorAll(".like-button");


botones.forEach(boton => {
    boton.addEventListener("click", function() {
        const tarjeta = this.closest(".tarjeta"); 
        const titulo = tarjeta.querySelector("h2").innerText; 

        alert(`${titulo} was liked`)
});
});