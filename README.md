# Práctica: Manipulación del DOM con JavaScript

## 0) Preparación del laboratorio
**¿Qué es el DOM y por qué se manipula con JavaScript?**
El DOM (Document Object Model) es una representación en forma de árbol y estructurada del documento HTML, donde cada elemento, atributo y texto es un nodo. Se manipula con JavaScript para crear experiencias web dinámicas e interactivas; esto permite modificar el contenido, la estructura y los estilos de la página en tiempo real sin necesidad de recargarla, respondiendo así a eventos o acciones del usuario.

## 1) Parte A — Leer y actualizar contenido/atributos

### Evidencias de la Parte A (3 botones)
*Video demostrativo de los botones "Cambiar título", "Alternar destacado" y "Cambiar imagen":*
![Video Parte A](file:///C:/Users/crash/.gemini/antigravity/brain/81e8c274-6877-43bf-873c-2de1a688c0d0/parte_a_evidencia_1772759520482.webp)

*Captura de pantalla (Feedback tras botón cambiar imagen):*
![Captura Parte A](file:///C:/Users/crash/.gemini/antigravity/brain/81e8c274-6877-43bf-873c-2de1a688c0d0/.system_generated/click_feedback/click_feedback_1772759897835.png)

### Investigación Guiada - Parte A
1. **Diferencia entre `textContent` e `innerHTML`:**
   - `textContent` obtiene o establece solo texto plano del elemento y todos sus descendientes. Es seguro porque no interpreta etiquetas HTML, previniendo ataques XSS.
   - `innerHTML` obtiene o establece todo el contenido HTML en formato de cadena tridimensional. Si le pasamos etiquetas, el navegador las renderizará, lo que lo hace vulnerable a inyecciones de código si se usan datos no validados.
2. **¿Qué hace `classList.toggle()`?**
   Agrega una clase al elemento si esta no existe, o la elimina si ya está presente. Es un interruptor (on/off) muy útil para cambiar estados visuales (ej. destacar/no destacar) de forma limpia sin usar `if/else`.
3. **¿Qué es `dataset` y para qué sirve?**
   Es una propiedad que permite leer y escribir atributos de datos personalizados (aquellos que empiezan con `data-` en HTML). Sirve para almacenar información extra (como IDs internos o metadatos) directamente en los elementos del DOM, manteniéndola accesible desde JavaScript.

## 2) Parte B — Agregar y eliminar elementos del DOM

### Evidencias de la Parte B (agregar, destacar, eliminar)
*Video demostrativo de agregar una noticia, destacarla y eliminarla:*
![Video Parte B](file:///C:/Users/crash/.gemini/antigravity/brain/81e8c274-6877-43bf-873c-2de1a688c0d0/parte_b_evidencia_1772759921350.webp)

*Captura de pantalla (Feedback al interactar con el administrador):*
![Captura Parte B](file:///C:/Users/crash/.gemini/antigravity/brain/81e8c274-6877-43bf-873c-2de1a688c0d0/.system_generated/click_feedback/click_feedback_1772760811959.png)

### Investigación Guiada - Parte B
1. **Diferencia entre `append`, `prepend`, `appendChild`:**
   - `append`: Agrega uno o varios nodos (o cadenas de texto) como los últimos hijos del elemento padre.
   - `prepend`: Agrega uno o varios nodos (o cadenas de texto) como los primeros hijos del elemento padre.
   - `appendChild`: Es más antiguo y estricto. Solo permite agregar un único objeto tipo *Nodo* al final de la lista de hijos (no acepta texto plano directamente).
2. **¿Qué es “delegación de eventos” y por qué mejora el rendimiento?**
   La delegación de eventos consiste en asignar un solo `EventListener` a un elemento padre en lugar de asignar múltiples listeners a cada uno de sus hijos actuales o futuros. Funciona gracias a la propagación ("bubbling") de eventos. Mejora el rendimiento porque consume menos memoria (1 listener vs 100 listeners) y permite gestionar eventos dinámicamente en elementos que aún no existen en el DOM al cargar la página (como los ítems de nuestra lista dinámica).

## 3) Parte C — Investigación aplicada (Opción 2: Persistencia Simple)
Para el "mini reto real", elegí aplicar la **Persistencia Simple con `localStorage`**.
El código JavaScript (`app.js`) fue adaptado para que, antes de renderizar la lista de noticias, revise si existe el arreglo `"noticiasData"` almacenado en la memoria del navegador. Cada vez que el usuario usa el formulario para registrar un ítem nuevo, o presiona el botón de 'Eliminar' o el de 'Destacar', actualizamos nuestro estado en memoria (`itemsData`), serializamos la información con `JSON.stringify` y la guardamos usando `localStorage.setItem()`. Esto permite que la ventana se pueda recargar sin perder la lista actual de noticias ni su estado de destacada, emulando el comportamiento de un CMS real robusto.

---
**Enlaces consultados:**
- [DOM Standard (WHATWG)](https://dom.spec.whatwg.org/)
- [MDN DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)
- [Chrome DevTools](https://developer.chrome.com/docs/devtools/)
- [MDN textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent)
- [MDN innerHTML](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML)
- [MDN classList](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList)
- [MDN dataset](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset)
- [MDN append](https://developer.mozilla.org/en-US/docs/Web/API/Element/append)
- [MDN appendChild](https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild)
- [MDN Event bubbling](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events)
- [MDN localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
