# Información adicional del curso

Enlace del curso
https://www.jscamp.dev/

enlace con el diseño del proyecto
https://stitch.withgoogle.com/projects/7508115667617706440


## **HTML** (*HyperText Markud language*)
es el lenguaje mas importante que existe en internet
la presentación CSS
La interactividad Javascript

En el header, se pueden poner algunos metadatos importantes
Link fav icon es importante
Un ejemplo importante es `<meta name="description" content="">`

Ver ejemplo de opengraph xyz, para ver como se podría ver en las redes sociales.
En el protocolo de OpenGraph se pueden ver todas las opciones para ver una pagina en forma tarjeta. Especialmente Importante para aplicaciones moviles, o redes sociales.
Se pueden poner etiquetas css en el head
Es importante que tu página sea accesible y tengo una ordenación con las etiquetas.

Las paginas HTML pueden tener un `<header>`, un `<footer>`, y solo un `<main>` que sería el principal, para dividir mejor la pagina podemos tener `<aside>`, `<section>` y `<article>`. Los `<section>` puede contener también `<header>` and `<footer>`.
Existen los atributos role, que en algunos casos pueden ser necesarios.
Existen protocolos especiales para los `<a>` en este caso es diferente que los href normales, como enviar emails, llamadas etc...

- `<a>` es para poner enlaces a otras partes de la app (significa <b>anchor</b>)con una etiqueta se puede cambiar el target, es decir puede abrir el enlace en una nueva pestaña.
- La etiqueta `<form>` es para crear formularios, es una de las etiquetas mas importantes, es un conjunto de campos que el usuario puede rellenar y enviar a la página. Se usan otras etiqutas de forma interna para crear campos del formulario. Las `<label>` siempre tienen que llevar a los `<input>`, se puede hacer con el atributo `for`, o se puede meter el input dentro del label.
- Los formularios contienen otros elementos dentro (`<input>, <button> etc...`)
- input se usa para crear un campo en el formulario
- Los iconos más recomendados son los svg (Scalable Vector Graphis). Tabler icons para los iconos más comunes enlace --> https://tabler.io/icons
- En los formularios usaremos `button type="submit` --> Es el tipo de botón por defecto si es el último o único botón del formulario. En el propio formulario podemos poner validaciones, mediante atributos en las etiquetas de HTML. 
- ¡Eh! ¿Qué es esto? ¿Por qué tenemos un `<header>` y un `<footer>` dentro de una `<section>`?
- Mirar los tag `<summary>` y `<datalist>`, mirar tambien el tag `<detail>`

    Sí, como ves, podemos usar `<header>` y `<footer>` dentro de `<section>`. Esto es útil para estructurar mejor el contenido de nuestra página, ya que las secciones pueden tener un encabezado y un pie. A diferencia de `<main>`, que sólo puede existir un elemento en la página, las etiquetas `<header>` y `<footer>` pueden usarse dentro de otras etiquetas cuando tenga sentido.

Ejemplo básico:

`<a href="https://www.google.com">Ir a Google</a>`

En las etiquetas de enlace `<a  el target = "_blank"` se abre en otra pestaña.
Por seguridad al abrir una página externa debes añadir en `<a>` otros atributos `rel="noopener noreferrer"`.

**El atributo target**

El atributo target indica dónde se abrirá el enlace. Los valores más comunes son:

- `_self`: abre el enlace en la misma pestaña (valor por defecto)
- `_blank`:  abre el enlace en una nueva pestaña o ventana


Enlaces relativos y absolutos

Un enlace absoluto incluye la URL completa, con el protocolo y el dominio, un enlace relativo es relativo a la ubicación actual de la página.

```
<a href="https://www.ejemplo.com/pagina.html">Enlace absoluto</a>

<!-- Enlace a una página en el mismo directorio -->
<a href="contacto.html">Contacto</a>

<!-- Enlace a una página en un subdirectorio -->
<a href="blog/articulo.html">Artículo</a>

<!-- Enlace a una página en el directorio padre -->
<a href="../index.html">Volver al inicio</a>
```

**Enlaces a secciones de la misma página**

Puedes crear enlaces que lleven a secciones específicas de la misma página usando el atributo id:

```
<!-- Definir la sección con un id -->
<section id="sobre-nosotros">
  <h2>Sobre nosotros</h2>
  <p>Contenido...</p>
</section>

<!-- Enlace a esa sección -->
<a href="#sobre-nosotros">Ir a Sobre nosotros</a>
```

Otros enlaces:

```
<a href="mailto:contacto@ejemplo.com">Enviar email</a>
<a href="mailto:contacto@ejemplo.com?subject=Consulta&body=Hola, tengo una pregunta">
  Enviar email con asunto
</a>
<a href="tel:+34123456789">Llamar al teléfono</a>
<a href="documento.pdf" download>Descargar PDF</a>
<a href="documento.pdf" download="mi-documento.pdf">Descargar PDF</a>
```

**Buenas prácticas**

- Texto descriptivo: El texto del enlace debe describir claramente hacia dónde lleva
- Accesibilidad: Asegúrate de que los enlaces sean accesibles para todos los usuarios
    
    `<a href="documento.pdf" aria-label="Descargar documento en formato PDF"> Descargar documento </a>`

- Enlaces externos: Indica visualmente cuando un enlace lleva a un sitio externo

    `<a href="https://sitio-externo.com" target="_blank" rel="noopener noreferrer"> Sitio externo ↗ </a>`

#### **Creando múltiples páginas HTML**

Un sitio web típico puede tener la siguiente estructura de archivos:


proyecto/

    ├── index.html        (página principal)

    ├── empleos.html      (página de empleos)

    ├── contacto.html     (página de contacto)

    ├── about.html        (página acerca de)
    
    └── styles.css


Los elementos que se repiten en todas las páginas son:
- `<head>`: Los metadatos, título base, enlaces a CSS, etc.
- `<header>`: La cabecera con el logo y la navegación
- `<footer>`: El pie de página con información de contacto, enlaces, etc.

El elemento que cambia en cada página es `<main>`

La etiqueta <main> es fundamental porque:

- Identifica el contenido principal de la página
- Es el contenido que cambia de una página a otra
- Solo debe haber una etiqueta <main> por página
- No debe contener contenido que se repita (como navegación, logos, footer, etc.)

Enlaces relativos entre páginas:

Si están en la misma ruta:

Desde `index.html` a `empleos.html`:

    `<a href="empleos.html">Empleos</a>`

En subcarpetas:

Desde `index.html` a `empleos.html`:

`<a href="pages/empleos.html">Empleos</a>`

Desde `empleos.html` a `index.html`:

`<a href="../index.html">Inicio</a>`


**Buenas prácticas**

1. Consistencia en la navegación

    Asegúrate de que la navegación sea idéntica en todas las páginas:

    ```
    <!-- Esta navegación debe ser IGUAL en todas las páginas -->
    <nav>
        <a href="index.html">Inicio</a>
        <a href="empleos.html">Empleos</a>
        <a href="contacto.html">Contacto</a>
    </nav>
    ```


2. Indicar la página actual
    Es buena práctica indicar visualmente en qué página está el usuario:


3. Títulos descriptivos
    Cada página debe tener un título único y descriptivo:


4. Reutilizar estilos
    Todas las páginas deben enlazar al mismo archivo CSS:



**pseudo-clases en CSS**


## **JavaScript**

JavaScript es el lenguaje de programación de la web, es el pilar fundamental.

Ver https://gojs.app --> Para prácticar js

en los tag de script, es importante poner `<script type="module"></script>`, también se puede usar el atributo `defer`

Es mejor realizar el evento al elemento padre y que se progpague a sus hijos, esto es bueno ya que funciona siempre, aunque se añadan nuevos elementos que escuchen el evento.

El Event Bubbling (burbujeo de eventos) es un mecanismo del navegador donde los eventos se propagan desde el elemento más específico hacia los elementos padre.

Ejemplo:
```
<div id="container">
  <button class="button-apply-job">Click aquí</button>
</div>

// ✅ Un solo evento en el padre
const container = document.querySelector('#jobs-list')

container.addEventListener('click', function (event) {
  // Detectamos si el click fue en un botón
  if (event.target.classList.contains('button-apply-job')) {
    // Código aquí
  }
})
```

Cuando ocurre un evento, podemos saber exactamente dónde se hizo click usando 
`event.target`

`event.target` vs `event.currentTarget`

- `event.target`: El elemento exacto donde hiciste click
- `event.currentTarget`: El elemento donde añadiste el addEventListener


**Optional Chaining**

Con optional chaining se puede saber si un elemento es null

```
// Con optional chaining
button?.addEventListener('click', function () {
  console.log('Click')
})
```

**Optional chaining encadenado**

```
const container = document.querySelector('#container')

// Acceder a propiedades anidadas de forma segura
const width = container?.firstChild?.getBoundingClientRect()?.width

console.log(width) // undefined si cualquier parte es null
```

**Filtrado de resultados con Eventos**

Con el evento change, se puede saber cuando el usuario cambia un select


**Otros eventos**

Hay mas eventos en js como `input, blur, submit`
`blur` para cuando se pierde el foco y `submit` para formularios.
Con `preventDefault` en el código del evento submit evitamos que tenga el comportamiento por defecto

El evento `keydown` se ejecuta cuando el usuario presiona una tecla.
El evento nos trae información importante sobre la tecla:

event.key: La tecla presionada.
event.code: El código de la tecla.
event.shiftKey: Si la tecla se está presionando con la tecla Shift.
event.ctrlKey: Si la tecla se está presionando con la tecla Ctrl.
event.altKey: Si la tecla se está presionando con la tecla Alt.
event.metaKey: Si la tecla se está presionando con la tecla Meta



**¿Que son los atributos-data?**

podemos hacer lo siguiente:
`<div data-nombre="Miguel" data-edad="25"></div>`

Para recuperar los datos podemos usar el objeto `dataset` del elemento:
```
const div = document.querySelector('div')
console.log(div.dataset.nombre) // "Miguel"
console.log(div.dataset.edad) // "25"

```

Otra forma es:
```
const div = document.querySelector('div')

console.log(div.getAttribute('data-nombre')) // "Miguel"
console.log(div.getAttribute('data-edad')) // "25"
```

Cuando trabajamos con elementos select que tienen muchas opciones, puede ser útil agruparlas de forma visual para mejorar la experiencia del usuario. HTML nos ofrece dos formas de hacerlo: usando `<optgroup> y <hr>`.


**Aplicando clases CSS dinámicamente**

Sin embargo, esto no es la mejor práctica porque mezcla el estilo con la lógica. Una mejor forma es usar clases CSS que definimos en nuestro archivo de estilos y aplicarlas o quitarlas desde JavaScript.

JavaScript nos ofrece el método toggle() que automáticamente agrega o quita una clase dependiendo de si está presente o no.

**Otros métodos de classList**

```
// Verificar si un elemento tiene una clase
if (job.classList.contains('is-hidden')) {
  console.log('El elemento está oculto')
}

// Reemplazar una clase por otra
job.classList.replace('is-hidden', 'is-visible')

// Agregar múltiples clases a la vez
job.classList.add('featured', 'highlighted', 'premium')

// Quitar múltiples clases a la vez
job.classList.remove('featured', 'highlighted', 'premium')
```

**Introducción a JSON**


JSON (JavaScript Object Notation), JSON es un formato de texto ligero para almacenar y transportar datos. Se inspira en la sintaxis de los objetos de JavaScript.

- Es solo texto plano
- Se puede enviar y recibir entre diferentes lenguajes de programación
- Usa pares clave-valor y colecciones como arreglos y objetos


**Entendiendo fetch desde cero**

Pedir datos a una URL. Permite hacer una petición a cualquier ruta externa o interna.
esta solicitud de información de datos es asíncrona, de esta forma el código se sigue ejecutando mientras se completa la solicitud fetch. 

La función fetch es una promesa. 

`fetch` funciona de manera asíncrona porque tarda un tiempo en recibir la respuesta del servidor.


Una vez recibimos la respuesta, podemos decidir en qué formato queremos leerla. El objeto Response que devuelve fetch expone varios métodos útiles:

- response.json() → interpreta el cuerpo como JSON y devuelve otro objeto (es la opción más popular cuando consumimos APIs)
- response.text() → devuelve el contenido como una cadena de texto, útil para HTML, Markdown, etc.
- response.blob() → entrega un Blob, perfecto para trabajar con imágenes o archivos binarios
- response.arrayBuffer() o response.formData() → opciones más avanzadas para casos concretos

Ejemplo de `fetch`

```
fetch('/repo/content/00-initialize-repo/jobs.json')
  .then((response) => response.json())
  .then((jobs) => {
    console.log('Tenemos', jobs.length, 'ofertas disponibles')
  })
  .catch((error) => {
    console.error('No pudimos obtener los datos', error)
  })

```

**Renderizando datos con fetch**

Evitar  inyecciones al pintar HTML dinámico.
Utlizndo el setHTML un método que se usa para evitar que nos inyecten HTML dinámico.

Para evitar esto se hace:

Asignar texto con textContent: evita que el navegador interprete el contenido como HTML.
Crear los nodos necesarios y añadir atributos con setAttribute o dataset en lugar de concatenar cadenas.

- Las inyecciones XSS ocurren cuando datos externos terminan ejecutando código en el navegador.
- InnerHTML facilita el problema porque interpreta la cadena como HTML real
Usa textContent, nodos creados con createElement y atributos con setAttribute


**Separando código en módulos**

Los módulos son archivos independientes de JavaScript que pueden exportar funcionalidades (funciones, objetos, variables) para que otros archivos las importen y utilicen.

Este sistema nos permite:

- Organizar mejor el código separándolo por responsabilidades
- Reutilizar código en diferentes partes de la aplicación
- Mantener el código más fácilmente al tener archivos más pequeños y enfocados
- Evitar contaminar el ámbito global con variables


Usa type="module" en la etiqueta `<script> para habilitar módulos`
Los módulos permiten usar import y export para compartir código entre archivos

### **Creando tu primer Web Component**

Los Web Components son una tecnología nativa del navegador que nos permite crear elementos HTML personalizados y reutilizables.
Sin necesidad de frameworks podemos encapsular HTML, CSS y JavaScript en componentes propios. 

Ete servicio se llama unavatar.io

Los Web Components se basan en tecnologías estándar del navegador:

- Custom Elements: API para definir nuevas etiquetas HTML
- Shadow DOM: Encapsulación de estilos y estructura (lo veremos al final)
- HTML Templates: Plantillas reutilizables (opcional)

Se define la clase del componente

```
class DevJobsAvatar extends HTMLElement {
  // aquí irá la lógica del componente
}
```

Al extender HTMLElement, nuestra clase hereda todas las características de un elemento HTML normal: propiedades, métodos, eventos, etc.


```
class DevJobsAvatar extends HTMLElement {
  constructor() {
    super() // llamar al constructor de HTMLElement
  }
}
```


`super()` es obligatorio y debe ser lo primero que llamemos. Ejecuta el constructor de la clase padre (HTMLElement),

**El método render**

Ahora creamos un método render() que define el contenido de nuestro componente:
```
render() {
  this.innerHTML = `
    <img
      src="https://avatars.githubusercontent.com/u/1561955?v=4"
      alt="Avatar de midudev"
      class="avatar"
    />
  `
}
```

Los Web Component tienesd métodos de ciclo de vida

```connectedCallback() {
  this.render()
}
```

`connectedCallback()` se ejecuta automáticamente cuando el elemento se añade al DOM. Es el momento perfecto para renderizar el contenido inicial.

Otros métodos del ciclo de vida que existen:

- disconnectedCallback(): Se ejecuta cuando el elemento se elimina del DOM
- attributeChangedCallback(): Se ejecuta cuando cambia un atributo observado
- adoptedCallback(): Se ejecuta cuando el elemento se mueve a un nuevo documento

**Registrar el elemento**

El último paso es registrar nuestro componente para que el navegador lo reconozca:

`customElements.define('devjobs-avatar', DevJobsAvatar)`

A partir de este momento, podemos usar `<devjobs-avatar>` en cualquier parte de nuestro HTML.


El código completo hasta ahora
```
class DevJobsAvatar extends HTMLElement {
  constructor() {
    super() // llamar al constructor de HTMLElement
  }

  render() {
    this.innerHTML = `
      <img
        src="https://avatars.githubusercontent.com/u/60507236?v=4"
        alt="Avatar de midudev"
        class="avatar"
      />
    `
  }

  connectedCallback() {
    this.render()
  }
}

customElements.define('devjobs-avatar', DevJobsAvatar)
```


**Mejorando con shadow DOM**

Hasta ahora hemos usado this.innerHTML que funciona, pero tiene una limitación importante: si añadimos estilos CSS a nuestro componente, esos estilos pueden verse afectados por los estilos globales de la página (y viceversa).

Para solucionar esto, podemos usar Shadow DOM, que crea un árbol DOM encapsulado:

```
class DevJobsAvatar extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' }) // Creamos Shadow DOM
  }

  render() {
    // Ahora usamos shadowRoot en lugar de innerHTML
    this.shadowRoot.innerHTML = `
      <style>
        img {
          width: 40px;
          height: 40px;
          border-radius: 9999px;
        }
      </style>

      <img
        src="https://avatars.githubusercontent.com/u/60507236?v=4"
        alt="Avatar de midudev"
        class="avatar"
      />
    `
  }

  connectedCallback() {
    this.render()
  }
}

customElements.define('devjobs-avatar', DevJobsAvatar)
```

**Resumen hasta ahora**

- Los Web Components permiten crear elementos HTML personalizados con JavaScript puro
- Se crean extendiendo la clase HTMLElement
- El nombre del componente debe contener al menos un guion (-)
- super() debe llamarse primero en el constructor
- this se refiere a la instancia del elemento que estamos creando
- connectedCallback() se ejecuta cuando el elemento se añade al DOM
- customElements.define() registra el componente para poder usarlo
- Shadow DOM permite encapsular estilos y evitar conflictos con el CSS global


**Iterando nuestra web component con atributos**

```
<!-- Avatar de diferentes usuarios -->
<devjobs-avatar username="midudev"></devjobs-avatar>
<devjobs-avatar username="pepe"></devjobs-avatar>

<!-- Avatares de diferentes servicios -->
<devjobs-avatar service="twitter" username="midudev"></devjobs-avatar>
<devjobs-avatar service="youtube" username="midudev"></devjobs-avatar>

<!-- Con diferentes tamaños -->
<devjobs-avatar username="midudev" size="80"></devjobs-avatar>

```

```
render() {
  const username = this.getAttribute('username')
  console.log(username) // 'midudev' si usamos <devjobs-avatar username="midudev">
}
```

Si el atributo no existe, getAttribute() devuelve null. Podemos usar el operador de fusión nula (`??`) para establecer valores por defecto:

```
const username = this.getAttribute('username') ?? 'midudev'
const service = this.getAttribute('service') ?? 'github'
const size = this.getAttribute('size') ?? '40'
```

Ahora juntamos todo

```
render() {
  // 1. Leemos los atributos con valores por defecto
  const service = this.getAttribute('service') ?? 'github'
  const username = this.getAttribute('username') ?? 'midudev'
  const size = this.getAttribute('size') ?? '40'

  // 2. Generamos la URL usando nuestro método auxiliar
  const url = this.createUrl(service, username)

  // 3. Renderizamos con los valores dinámicos
  this.shadowRoot.innerHTML = `
    <style>
      img {
        width: ${size}px;
        height: ${size}px;
        border-radius: 9999px;
      }
    </style>

    <img
      src="${url}"
      alt="Avatar de ${username}"
      class="avatar"
    />
  `
}
```


El código completo con la clase

```
class DevJobsAvatar extends HTMLElement {
  constructor() {
    super() // llamar al constructor de HTMLElement

    this.attachShadow({ mode: 'open' })
  }

  createUrl(service, username) {
    return `https://unavatar.io/${service}/${username}`
  }

  render() {
    const service = this.getAttribute('service') ?? 'github'
    const username = this.getAttribute('username') ?? 'midudev'
    const size = this.getAttribute('size') ?? '40'

    const url = this.createUrl(service, username)

    this.shadowRoot.innerHTML = `
      <style>
        img {
          width: ${size}px;
          height: ${size}px;
          border-radius: 9999px;
        }
      </style>

      <img
        src="${url}"
        alt="Avatar de ${username}"
        class="avatar"
      />
    `
  }

  connectedCallback() {
    this.render()
  }
}

customElements.define('devjobs-avatar', DevJobsAvatar)
```


**Ventajas**


Reutilización
El mismo componente se puede usar de muchas formas diferentes simplemente cambiando los atributos HTML.

Encapsulación
Gracias al Shadow DOM:

Los estilos del componente no afectan al resto de la página
Los estilos globales no afectan al componente
Cada instancia tiene su propio árbol DOM aislado
Simplicidad de uso
Una vez definido el componente, usarlo es tan simple como escribir HTML:

Lo que hemos aprendido
- Usamos getAttribute() para leer atributos HTML del componente
- El operador ?? nos permite establecer valores por defecto cuando los atributos no existen
- Podemos crear métodos auxiliares como createUrl() para organizar mejor el código
- Los template strings permiten insertar valores dinámicos en el HTML y CSS
- El Shadow DOM garantiza que los estilos estén encapsulados
- Un mismo componente puede usarse múltiples veces con diferentes configuraciones
- Los Web Components funcionan de forma declarativa, como cualquier elemento HTML


**Ejercicios para JavaScript**

Ejercicio 1: Implementar el buscador por título
Hacer funcionar el input de búsqueda para que filtre las ofertas de empleo en tiempo real mientras el usuario escribe.


Ejercicio 2: Añadir más filtros
Implementar filtros adicionales para nivel de experiencia y tecnologías.
Añade un `<select>` con opciones como: “Junior”, “Mid”, “Senior”
Captura el cambio con el evento change
Filtra las ofertas por el campo data.nivel

Filtro por tecnología (nivel avanzado) 🔥
Aquí viene el desafío real: ¿Cómo harías si el usuario pudiera seleccionar múltiples tecnologías?


Ejercicio 3: Paginación dinámica


### **Despliegue a producción**

Un despliegue (o deploy en inglés) es el proceso de tomar tu código que funciona en tu ordenador local y publicarlo en un servidor para que esté disponible en Internet.

Cuando desarrollas una página web en tu ordenador, solo tú puedes verla abriendo los archivos HTML en tu navegador. Pero para que otras personas puedan acceder a tu web, necesitas:

- Subir los archivos a un servidor - Un ordenador que esté conectado a Internet 24/7
- Obtener una URL pública - Una dirección web que cualquiera pueda visitar
- Servir los archivos - El servidor entrega tu página cuando alguien visita la URL

ve a https://app.netlify.com/drop

**Archivos estáticos vs contenido dinámico**

Antes de hacer un despliegue, es importante entender la diferencia entre dos tipos de archivos web:

Archivos estáticos
Son archivos que no cambian y se sirven tal cual están en el servidor:

- HTML - La estructura de tu página
- CSS - Los estilos
- JavaScript - El código que se ejecuta en el navegador
- Imágenes - JPG, PNG, SVG, etc.
- Fuentes - Archivos de tipografías
- Videos y audios


**Contenido dinámico**

Son archivos que se generan o procesan en el servidor antes de enviarse al navegador:

- Páginas que consultan una base de datos - Para mostrar usuarios, productos, etc.
- APIs - Endpoints que devuelven datos en JSON
- Autenticación - Sistemas de login y sesiones
- Contenido personalizado - Páginas que cambian según el usuario

🗂️ Archivos estáticos:
Cliente solicita → Servidor envía el archivo → Cliente recibe y muestra

🔄 Contenido dinámico:
Cliente solicita → Servidor procesa/consulta DB → Genera respuesta → Cliente recibe

