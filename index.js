const platillos = [
    { id: 1,nombre: "Mole", precio: 150, calf: 4.5 },
    { id: 2,nombre: "Tamales", precio: 70, calf: 4.0 },
    { id: 3,nombre: "Sopes", precio: 100, calf: 4.2 },
    { id: 4,nombre: "Pozole", precio: 400, calf: 4.8 },
    { id: 5,nombre: "Chilaquiles", precio: 220, calf: 4.3 }
];

const listaplatillos = document.querySelector("#listaPlatillos");

function mostrarPlatillos() {
    listaplatillos.innerHTML = '';
    platillos.forEach(platillo => {
       listaplatillos.innerHTML += `
       <li class="listplatillo"> 
           <h3>${platillo.id}. ${platillo.nombre}</h3>
           <p>Precio: $${platillo.precio}</p>
           <p>Calificación: ${platillo.calf}</p>
       </li>
       `;
    });
}

document.addEventListener('DOMContentLoaded', function() {
    mostrarPlatillos();
});