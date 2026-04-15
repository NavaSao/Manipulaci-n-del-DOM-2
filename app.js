// 1) Selección de elementos (herramientas DOM)
const titulo = document.querySelector("#titulo");
const nota = document.querySelector("#nota");
const texto = document.querySelector(".nota__texto");
const idInterno = document.querySelector("#idInterno");
const imgNota = document.querySelector("#imgNota");

const btnCambiarTitulo = document.querySelector("#btnCambiarTitulo");
const btnToggleDestacado = document.querySelector("#btnToggleDestacado");
const btnCambiarImagen = document.querySelector("#btnCambiarImagen");

// 2) Leer contenido y atributos
idInterno.textContent = nota.dataset.id; // lee data-id
console.log("Título actual:", titulo.textContent);
console.log("Clase actual nota:", nota.className);

// 3) Actualizar contenido
btnCambiarTitulo.addEventListener("click", () => {
    titulo.textContent = "Panel de Noticias (Actualizado)";
});

// 4) Actualizar características (clases/atributos/estilos)
btnToggleDestacado.addEventListener("click", () => {
    nota.classList.toggle("destacada");
});

// 5) Cambiar atributo src (ejemplo real)
btnCambiarImagen.addEventListener("click", () => {
    const nueva = "https://upload.wikimedia.org/wikipedia/commons/4/43/The_Earth_seen_from_Apollo_17_with_transparent_background.png";
    imgNota.setAttribute("src", nueva);
    texto.textContent = "La imagen y el texto fueron actualizados desde el DOM.";
});

// --- Parte B y C: Agregar y eliminar elementos del DOM con LocalStorage ---
const formAdd = document.querySelector("#formAdd");
const inpTitulo = document.querySelector("#inpTitulo");
const inpTag = document.querySelector("#inpTag");
const lista = document.querySelector("#lista");

// Cargar la lista desde LocalStorage (Parte C - Opción 2)
let itemsData = JSON.parse(localStorage.getItem("noticiasData")) || [];

function saveToLocalStorage() {
    localStorage.setItem("noticiasData", JSON.stringify(itemsData));
}

function renderLista() {
    lista.innerHTML = "";
    itemsData.forEach(data => {
        const item = crearItem(data.id, data.titulo, data.tag, data.fecha, data.destacada);
        lista.prepend(item); // agrega al inicio visualmente
    });
}

// Crear elemento de lista (agregar nodos)
function crearItem(id, titulo, tag, fecha, destacada) {
    const li = document.createElement("li");
    li.className = "item";
    if (destacada) {
        li.classList.add("destacada");
    }
    li.dataset.id = id;
    li.innerHTML = `
    <div>
      <strong class="item__title"></strong>
      <div class="item__meta">
        <span class="pill"></span>
        <span class="muted"></span>
      </div>
    </div>
    <div class="actions">
      <button data-action="toggle">Destacar</button>
      <button data-action="delete">Eliminar</button>
    </div>
  `;

    // Asignación segura con textContent para evitar inyecciones XSS
    li.querySelector(".item__title").textContent = titulo;
    li.querySelector(".pill").textContent = tag;
    li.querySelector(".muted").textContent = `Creado: ${fecha}`;

    return li;
}

// Evento submit (agregar)
formAdd.addEventListener("submit", (e) => {
    e.preventDefault();

    const tituloVal = inpTitulo.value.trim();
    const tagVal = inpTag.value.trim();

    if (!tituloVal || !tagVal) return;

    const newItemData = {
        id: Date.now().toString(),
        titulo: tituloVal,
        tag: tagVal,
        fecha: new Date().toLocaleString(),
        destacada: false
    };

    itemsData.push(newItemData);
    saveToLocalStorage();
    renderLista();

    formAdd.reset();
    inpTitulo.focus();
});

// Delegación de eventos (eliminar y toggle sin agregar listeners por item)
lista.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const li = e.target.closest(".item");
    const action = btn.dataset.action;
    const itemId = li.dataset.id;

    if (action === "delete") {
        itemsData = itemsData.filter(item => item.id !== itemId);
        saveToLocalStorage();
        renderLista();
    }

    if (action === "toggle") {
        const itemData = itemsData.find(item => item.id === itemId);
        if (itemData) {
            itemData.destacada = !itemData.destacada;
            saveToLocalStorage();
            renderLista();
        }
    }
});

// Inicializar lista al cargar la página
renderLista();
