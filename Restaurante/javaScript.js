const contenedorPedido =document.getElementById("pedidos");
const contenedorPreparacion=document.getElementById("preparando");
const contenedorlisto =document.getElementById("listo");


function agregarPedido(nombrePedido){
const plato=document.createElement("div");
plato.classList.add("plato"); 
plato.textContent = nombrePedido; 
const botonPreparar=document.createElement("button");
 botonPreparar.textContent = "Preparar";
const botonListo=document.createElement("button");
botonListo.textContent = "Listo";
plato.appendChild(botonPreparar);
plato.appendChild(botonListo);
 contenedorPedido.appendChild(plato);
 
 botonPreparar.addEventListener("click",()=> {
contenedorPreparacion.appendChild(plato);

 }); 
 botonListo.addEventListener("click",()=> {
 contenedorlisto.appendChild(plato);
 

 }); 



 }
 const inputPlato=document.getElementById("inputPlato")
 const botonAgregar=document.getElementById("botonAgregar")

    botonAgregar.addEventListener("click", () => {
        const nombre = inputPlato.value.trim();
        if (nombre !== "") {
            agregarPedido(nombre);
            inputPlato.value = "";
        } else {
            alert("Por favor ingrese un nombre de plato válido");
        }
    });

