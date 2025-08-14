const formulario = document.querySelector("form");
const inputTarea= document.getElementById("input");
const lista= document.querySelector(".lista"); 


formulario.addEventListener("submit",function(evento){
    const tarea=inputTarea.value.trim();
    evento.preventDefault();
    if (tarea !==""){
    const nuevaTarea=document.createElement("li");
    nuevaTarea.textContent= tarea;
    const botonEliminar=document.createElement("button")
    botonEliminar.textContent="X"
    botonEliminar.addEventListener("click",function(){
        lista.removeChild(nuevaTarea)
        
       
    });
     nuevaTarea.appendChild(botonEliminar);
    lista.appendChild(nuevaTarea);
 inputTarea.value="";
    
}
else{
    alert("agregue una tarea")
}

});
