const contenedorEspera = document.getElementById("espera"); //tomo los div que cree en html y los guardo en variables.
const contenedorProceso = document.getElementById("proceso");
const contenedorFinalizado = document.getElementById("finalizado");
let autosFinalizados=0; //declaro el contador de autos finalizados en 0 


function actualizarContador() {  // creo funcion para actualizar contador 
    document.getElementById("contador").textContent = autosFinalizados;//tomo el id del html y le asigno el valor de la variable autos finalizados
}

function agregarAuto(nombreAuto){ //creo duncion que recibe el nombre del auto como parametro
    let valor=false; 
const auto =document.createElement("div"); //creo un div para cada auto
auto.classList.add("auto"); //le agrego la clase auto para darle estilo en css
auto.textContent = nombreAuto; //le doy el nombre del auto al div creado
const botonProceso=document.createElement("button"); //creo un boton y lo guardo en una variable para pasar a proceso
 botonProceso.textContent = "proceso"; //le doy el texto al boton
const botonFinalizado=document.createElement("button") //creo boton finalizado y lo guardo en una variable para pasar a finalizado
botonFinalizado.textContent = "finalizado"; //le doy el texto al boton
auto.appendChild(botonProceso); // agrego el boton de proceso al div auto
auto.appendChild(botonFinalizado);  // agrego el boton de finalizado al div auto
contenedorEspera.appendChild(auto); // agrego el div auto al contenedor de espera

botonProceso.addEventListener("click", () => { // agrego un evento al boton de proceso
    contenedorProceso.appendChild(auto); // agrego el auto al contenedor de proceso
    });

botonFinalizado.addEventListener("click", () => { // agrego un evento al boton de finalizado
    contenedorFinalizado.appendChild(auto); // agrego el auto al contenedor de finalizado
    if (!valor){
        valor=true;
        botonEliminar = document.createElement("button"); // creo un boton eliminar
    botonEliminar.textContent = "eliminar"; // le doy el texto al boton eliminar
    auto.appendChild(botonEliminar); // agrego el boton eliminar al div auto
    botonEliminar.addEventListener("click", () => { // agrego un evento al boton eliminar
        auto.remove(); //borro el auto del contenedor finalizado
        autosFinalizados++; // incremento el contador de autos finalizados
        actualizarContador();// actualizo el contador
        valor=true
    });
    

    }
    
});
}
const inputAuto = document.getElementById("inputAuto");//tomo el input del html y lo guardo en una variable
const botonAgregar =document.getElementById("botonAgregar");// tomo el boton de agregar del html y lo guardo en una variable

botonAgregar.addEventListener("click",()=>{ // agrego un evento al boton de agregar
    const nombre=inputAuto.value.trim();// obtengo el valor del input y elimino los espacios en blanco al principio y al final
    if(nombre !==""){ // verifico que el nombre no este vacio
        agregarAuto(nombre);// llamo a la funcion agregarAuto y le paso el nombre del auto como parametro
        inputAuto.value="";// limpio el input
        
    }
    else{ // si el nombre esta vacio muestro un mensaje de alerta
        alert("Por favor ingrese un nombre de auto valido");
    }

});



 