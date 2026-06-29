// 1. Tus datos iniciales
const videojuegos = [
    { titulo: "Five Nights at Freddy's", genero: "Terror", completado: true },
    { titulo: "Friday Night Funkin'", genero: "Ritmo", completado: false },
    { titulo: "Minecraft", genero: "Sandbox", completado: true },
];

// 2. Referencias al DOM
const contenedor = document.getElementById("contenedor-juegos");
const btnTodos = document.getElementById("btn-todos");
const btnCompletados = document.getElementById("btn-completados");

// 3. PASO 1: El molde (Devuelve un string de HTML)
const crearTarjetaJuego = (juego) => {
    // Usa un operador ternario para mostrar "Sí" o "No" si está completado
    const estado = juego.completado ? "Completado" : "Pendiente";
    
    // RETO: Retorna el string con etiquetas HTML (usa las comillas invertidas ``)
    // Debe mostrar el título (h2), el género (p) y el estado (p).
    return `
        <div class="tarjeta-juego">
            <h2>${juego.titulo}</h2>
            <p>Género: ${juego.genero}</p>
            <p>Estado: ${estado}</p>
        </div>
    `;
};

// 4. PASO 2 y 3: La línea de producción e inyección
const renderizarJuegos = (listaDeJuegos) => {
    // RETO A: Usa .map() para transformar la listaDeJuegos en un arreglo de strings HTML
    const listaHtml = listaDeJuegos.map((juego) => {
        return crearTarjetaJuego(juego);
    });

    // RETO B: Junta el arreglo con .join("") e inyéctalo en el 'contenedor' usando .innerHTML
    contenedor.innerHTML = listaHtml.join("");
};

// 5. Eventos
btnTodos.addEventListener("click", () => {
    // RETO: Llama a renderizarJuegos pasándole todo el arreglo original
    renderizarJuegos(videojuegos);
});

btnCompletados.addEventListener("click", () => {
    // RETO: Usa .filter() para obtener solo los juegos donde juego.completado === true
    // Luego, pasa ese nuevo arreglo filtrado a renderizarJuegos()
    const completados = videojuegos.filter(juego => juego.completado === true);
    renderizarJuegos(completados);
});

// 6. Carga inicial
// RETO: Haz que la lista se muestre apenas abra la página
renderizarJuegos(videojuegos);