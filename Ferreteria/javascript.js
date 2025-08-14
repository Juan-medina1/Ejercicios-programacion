const contenedor=document.querySelector('.contenedor');  

function nuevaHerramienta(nombre, precio,img) {
return `<div class="producto">
    <img src="${img}" alt="${nombre}">
    <h2>${nombre}</h2>
    <p>Precio: $${precio}</p>
    </div>`  
}
imagenes=["img/destornillador.png", "img/martillo.png", "img/sierra.png", "img/taladro.jpg",
    "img/llave_inglesa.png", "img/alicate.jpg","img/lija.jpg","img/metro.jpg","img/pulidora.jpg","img/brocha.jpg","img/palustre.jpg"  ];
herramientas=["Destornillador", "Martillo", "Sierra", "Taladro", 
    "Llave inglesa", "Alicate","lija","Metro","Pulidora","Brocha","Palustre" ];

     for (let i=0; i<herramientas.length;i++)
      { let img=imagenes[i];
        let nombre=herramientas[i];
        let precio=Math.floor(Math.random() * 1000)
        let herramienta=nuevaHerramienta(nombre,precio,img)
        contenedor.innerHTML += herramienta;

     }