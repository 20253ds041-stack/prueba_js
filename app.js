const btnVermas =document.getElementById("btn-verMas");
const contenedor = document.getElementById("contenedor");
const inputName =document.getElementById("nombre");
const inputApellido = document.getElementById("apellidos");
const inputEdad =document.getElementById("edad");
const inputEstado =document.getElementById("estado");
const btnSave =document.getElementById("save");
let datos=[];
// 1. Creamos el interruptor. Al principio, las tarjetas NO se están mostrando.
let tarjetasVisibles = false;

// BOTÓN "VER MÁS" / "OCULTAR"
btnVermas.addEventListener("click", () => {
    // Invertimos el valor del interruptor (si era false pasa a true, y viceversa)
    tarjetasVisibles = !tarjetasVisibles;

    if (tarjetasVisibles) {
        renderizarDatos(datos);
        btnVermas.textContent = "Ocultar"; // Opcional: cambia el texto del botón
    } else {
        contenedor.innerHTML = "";
        btnVermas.textContent = "Ver más";
    }
});

const TarjetaBiografia = (datos) => {
  return `
        <div class="col-md-5">
            <div class="card shadow-sm text-start">
                <div class="card-body">
                    <h5 class="card-title text-primary">${datos.nombre} ${datos.apellido}</h5>
                    <p class="card-text mb-1"><strong>Edad:</strong> ${datos.edad} años</p>
                    <p class="card-text"><strong>Estado:</strong> ${datos.viveEn}</p>
                </div>
            </div>
        </div>
    `;
};
const renderizarDatos= (listaDatos)=>{ // es para pasar el js a ser visible en html

    const listaHtml = listaDatos.map((date) => {
        return TarjetaBiografia(date);
    });
    contenedor.innerHTML = listaHtml.join(""); //inyectamos al html
};

btnSave.addEventListener("click", (e) => {
    e.preventDefault(); //hara que la tarjeta no se vaya y se pierda la info
    const nombreUsuario = inputName.value;
    const apellidoUsuario = inputApellido.value;
    const edadUser = parseInt(inputEdad.value);
    const estadoUser = inputEstado.value;

    console.log("Datos capturados:", nombreUsuario, apellidoUsuario, edadUser, estadoUser);

    if (nombreUsuario.trim() !== "") {
        datos.push({
            nombre: nombreUsuario,
            apellido: apellidoUsuario, 
            edad: edadUser,
            viveEn: estadoUser
        });

        console.log("Arreglo actual de datos:", datos); // Esto te dirá si el arreglo se está llenando

        inputName.value = "";
        inputEdad.value = "";
        inputApellido.value = "";
        inputEstado.value = "";

        if (tarjetasVisibles) {
            renderizarDatos(datos);
        }
    } else {
        alert("¡Por favor escribe un nombre!");
    }
});