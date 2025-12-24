# *React*

**¿Que es React?**
React es una biblioteca de JavaScript creada por Facebook (Meta) en 2013 que nos ayuda a construir interfaces de usuario de forma más sencilla, organizada y eficiente.

**¿Por qué migrar DevJobs a React?**
Miremos nuestro código actual de DevJobs. Tenemos:

- ✅ Listado de empleos cargados desde JSON
- ✅ Filtros por ubicación
- ✅ Botones “Aplicar” con estado
- ✅ Renderizado dinámico con fetch


**Con React, todo esto se simplifica**
**Ventajas de React:**

- ✅ Declarativo: Describes QUÉ quieres mostrar, no CÓMO hacerlo
- ✅ Componentes reutilizables: Escribe una vez, usa en cualquier lugar
- ✅ Virtual DOM: React actualiza solo lo que cambia (súper rápido)
- ✅ Estado reactivo: Los datos y la UI se mantienen sincronizados automáticamente
- ✅ Ecosistema enorme: Miles de librerías y herramientas disponibles
- ✅ Comunidad gigante: Usado por Facebook, Instagram, Netflix, Airbnb, etc.

**¿Qué aprenderemos en este módulo?**

En las próximas clases, vamos a:

- Configurar un proyecto React desde cero
- Crear componentes para cada parte de nuestra aplicación
- Migrar DevJobs de JavaScript vanilla a React
- Gestionar el estado de forma reactiva
- Trabajar con props para comunicar componentes
- Manejar eventos de forma declarativa

Al final de este módulo, tendrás DevJobs completamente funcional en React, con un código más limpio, mantenible y escalable.

React solo se enfoca en la capa de vista (la UI). Para otras cosas como:

- Enrutamiento (navegación entre páginas)
- Gestión de estado global
- Peticiones HTTP
- Animaciones


**¿Por qué React es tan popular?**

React es la biblioteca más usada para crear interfaces web. Algunas razones:

- 🚀 Curva de aprendizaje suave - Si sabes JavaScript, aprender React es natural
- 🔄 Reutilización de código - Los componentes se pueden usar en múltiples proyectos
- ⚡ Rendimiento excelente - El Virtual DOM hace actualizaciones súper eficientes
- 📱 React Native - Puedes crear apps móviles nativas con el mismo código
- 💼 Oportunidades laborales - La mayoría de empresas buscan desarrolladores React
- 📚 Documentación excelente - Bien documentado y fácil de aprender
- 🛠️ Herramientas increíbles - DevTools, Create React App, Next.js, etc.


**React no es la única opción**

Aunque React es el más popular, no es la única opción disponible. Existen otras alternativas igual de interesantes como:

- Vue.js - Framework progresivo muy fácil de aprender, popular en Europa
- Angular - Framework completo de Google, usado en grandes empresas
- preact - Biblioteca reactiva ultra ligera con sintaxis similar a React
- Svelte - Compilador moderno que genera código muy optimizado
- Solid.js - Biblioteca reactiva ultra rápida con sintaxis similar a React

## **Primeros pasos con React**

Página oficial --> https://React.dev

Vamos a crear el archivo react.html

En este ejemplo se crea un elemento en React

```
<script type="module">
    import React from 'https://esm.sh/react?dev'
    import ReactDOM from 'https://esm.sh/react-dom/client?dev'

    // Crear un elemento h1 con React.createElement
    const titulo = React.createElement(
    'h1', // Tipo de elemento
    { style: { color: '#09f' } }, // Props (atributos)
    '¡Hola React!' // Contenido (children)
    )

    // Renderizar en el DOM
    const rootEl = document.querySelector('#root')
    const root = ReactDOMClient.createRoot(rootEl)
    root.render(titulo)
</script>
```

**¿Qué está pasando aquí?**
**Se import React desde CDN**

```
import React from 'https://esm.sh/react?dev'
import ReactDOM from 'https://esm.sh/react-dom/client?dev'
```

- Cargamos React y ReactDOM desde el CDN esm.sh
- react es la biblioteca principal con la lógica de componentes
- react-dom/client es el encargado de renderizar React en el navegador
- No necesitamos instalar nada, todo funciona directamente en el navegador
- El ?dev al final activa el modo desarrollo para mejores mensajes de error


Creamos un elemento con `React.createElement`

```
const titulo = React.createElement(
  'h1', // ¿Qué elemento? (h1, div, p, etc.)
  { style: { color: '#09f' } }, // ¿Qué propiedades? (className, style, etc.)
  '¡Hola React!' // ¿Qué contenido?
)
```

Lo renderizamos en el DOM
```
const rootEl = document.querySelector('#root')
const root = ReactDOMClient.createRoot(rootEl)
root.render(titulo)
```

- Seleccionamos el elemento con id="root" donde queremos renderizar
- Creamos un root de React con createRoot()
- Llamamos a render() para mostrar nuestro elemento React en el DOM


**¿Por qué React.createElement es importante?**
Nunca escribirás React.createElement a mano en el futuro, pero es fundamental entenderlo porque:

- 🔍 Más adelante aprenderemos que JSX se convierte en createElement - El JSX es solo azúcar sintáctica
- 🐛 Ayuda a debuguear errores - Entenderás mejor los mensajes de error
- 🧠 Comprendes React más profundamente - Sabes qué pasa por debajo

**Creando elementos más complejos** 

Ahora vamos a crear una estructura más elaborada. Añade este código después del anterior:

```
// Crear una tarjeta de empleo sin JSX
    const tarjetaEmpleo = React.createElement(
    'article',
    { className: 'job-listing-card' },
    React.createElement('h3', null, 'Desarrollador Frontend'),
    React.createElement('small', null, 'TechCorp | Madrid'),
    React.createElement('p', null, 'Buscamos desarrollador con experiencia en React'),
    React.createElement('button', { className: 'button-apply-job' }, 'Aplicar')
    )

    // Renderizar la tarjeta
    root.render(tarjetaEmpleo)
```


En el segundo parámetro de createElement puedes pasar:

```
    null - Si no necesitas props
    {} - Objeto vacío (equivalente a null)
    { className: 'card' } - Props específicas
```

**Propiedades comunes en React**

*className (no class)*

`React.createElement('div', { className: 'container' }, 'Contenido')`

⚠️ Usamos className en lugar de class porque class es una palabra reservada en JavaScript.

*style*

`React.createElement('h1', { style: { color: 'red', fontSize: '24px' } }, 'Título rojo')`

💡 Los estilos se pasan como un objeto JavaScript. Las propiedades CSS en kebab-case (font-size) se convierten a camelCase (fontSize).

*onClick y eventos*

`React.createElement('button', { onClick: () => alert('¡Clic!') }, 'Haz clic')`


**Ventajas de React:**

- ✅ Declarativo - Describes QUÉ quieres, no CÓMO hacerlo
- ✅ Más fácil de mantener - Todo en un solo lugar
- ✅ React gestiona el DOM - Tú solo describes la UI
- ✅ Actualizaciones eficientes - React solo cambia lo necesario

💡 Recuerda: JSX es solo azúcar sintáctica. Al final, todo se convierte en React.createElement.


**Lo que hemos aprendido por ahora…**
En esta clase has aprendido:

- 🎯 Cómo cargar React desde un CDN
- 🏗️ Qué es React.createElement y cómo funciona
- 📦 Cómo renderizar elementos en el DOM con ReactDOM
- 🔑 La diferencia entre className, style y otras props
- 🌳 Cómo crear estructuras de elementos anidados


## **JSX: La Sintaxis de React**
Ahora vamos a conocer JSX, que hace que React sea mucho más fácil de escribir y entender.

**JSX** (JavaScript XML) es una **extensión de sintaxis de JavaScript** que nos permite escribir código que parece HTML dentro de JavaScript.

```
// Con JSX - Parece HTML
const titulo = <h1>¡Hola React!</h1>

// Sin JSX - JavaScript puro
const titulo = React.createElement('h1', null, '¡Hola React!')
```

**¿Por qué JSX?**

- ✅ Más legible - Parece HTML, que ya conoces
- ✅ Menos código - Escribes menos para lograr lo mismo
- ✅ Menos errores - Es más fácil ver la estructura
- ✅ Más intuitivo - Se siente natural


`const titulo = <h1 style={{ color: '#09f' }}>¡Hola React con JSX!</h1>`

En lugar de:

`const titulo = React.createElement('h1', { style: { color: '#09f' } }, '¡Hola React con JSX!')`

Otros Ejemplos:

```
<p>La suma de 2 + 2 es: {2 + 2}</p>
// Se renderiza: "La suma de 2 + 2 es: 4"

<p>La fecha es: {new Date().toLocaleDateString()}</p>
// Se renderiza: "La fecha es: 27/10/2025"

<h1>Bienvenido, {usuario.nombre}</h1>
// Accede a propiedades de objetos

<button>Hay {empleos.length} empleos</button>
// Usa métodos de arrays

// ✅ Correcto
<div className="container">Contenido</div>

// ❌ Incorrecto (aunque funciona, no es recomendado)
<div class="container">Contenido</div>
```

Diferencias con HTML:

- ✅ camelCase en lugar de kebab-case: fontSize en lugar de font-size
- ✅ Valores en strings si tienen unidades: '24px' en lugar de 24px
- ✅ Objeto JavaScript en lugar de string: {{ color: 'red' }} en lugar de "color: red"


**Comparación: Sin JSX vs Con JSX**

Con JSX (limpio y legible)

```
const empleo = {
  titulo: 'Desarrollador Frontend',
  empresa: 'TechCorp',
  ubicacion: 'Madrid',
  descripcion: 'Buscamos desarrollador con experiencia en React',
}

const tarjeta = (
  <article className="job-listing-card">
    <div>
      <h3>{empleo.titulo}</h3>
      <small>
        {empleo.empresa} | {empleo.ubicacion}
      </small>
      <p>{empleo.descripcion}</p>
    </div>
    <button className="button-apply-job">Aplicar</button>
  </article>
)
```

**Reglas importantes de JSX**
1. Todos los elementos deben cerrarse

```
// ✅ Correcto
<img src="logo.png" />
<input type="text" />
<br />
```

2. Un solo elemento raíz

```
// ✅ Correcto
const app = (
  <div>
    <h1>Título</h1>
    <p>Párrafo</p>
  </div>
)

// ❌ Incorrecto
const app = (
  <h1>Título</h1>
  <p>Párrafo</p>
)
```

3. Usa paréntesis para JSX multi-línea

```
// ✅ Bien: con paréntesis
const elemento = (
  <div>
    <h1>Título</h1>
  </div>
)
```

4. JSX es una expresión

```
// Asignar a variable
const titulo = <h1>Hola</h1>

// Pasar como argumento
root.render(<h1>Hola</h1>)

// Retornar de función (componentes)
function Header() {
  return <h1>Hola</h1>
}
```


**Lo que hemos aprendido**

- 🎯 Qué es JSX y por qué hace React más fácil
- 🔧 Cómo usar Babel para transformar JSX a JavaScript
- 📝 Sintaxis de JSX - llaves, className, style, etc.
- 💻 Insertar JavaScript en JSX con {}
- 📦 Reglas de JSX - cerrar tags, un elemento raíz, etc.
- ⚡ Diferencias con HTML - className vs class, estilos como objetos, etc.


## **Componentes en React**

la verdadera potencia de React está en los componentes. Un componente es **una función de JavaScript que retorna JSX**. Es como crear tus propias etiquetas HTML personalizadas y reutilizables.

Un componente es simplemente una función de JavaScript que devuelve JSX:

```
function Saludo() {
  return <h1>¡Hola desde un componente!</h1>
}
```

Y puedes usarlo como si fuera una etiqueta HTML:

`<Saludo />`

**¿Por qué componentes?**

- 🔄 Reutilizables - Escribe una vez, usa en cualquier lugar
- 📦 Organizados - Cada componente tiene su propia lógica
- 🧩 Componibles - Combina componentes para crear UIs complejas
- 🔧 Mantenibles - Más fácil de entender y modificar

**Elemento vs Componente en React**

En React, los elementos son los bloques básicos de la interfaz de usuario. Son lo que se renderizan en el DOM y son representados por etiquetas HTML.

Los componentes son funciones que retornan elementos. Esta es la diferencia fundamental.

**¿Por qué estilos como objeto?**
JSX es JavaScript, no HTML. Por eso:

- ✅ Los estilos son un objeto JavaScript
- ✅ Las propiedades usan camelCase: fontSize en lugar de font-size
- ✅ Los valores son strings: '32px' o números: 32
- ✅ Se pasan con llaves: style={estilos} o style={{ color: 'red' }}


**¡Lo que hemos aprendido de los componentes!**

- 🧩 Qué son los componentes - Funciones que retornan JSX
- 📦 Cómo crear componentes - Nombres con mayúscula, retornar JSX
- 🔑 Qué son las props - Datos que se pasan a los componentes
- 🎨 Estilos en JSX - Objetos JavaScript, camelCase
- 🔄 Reutilización - El mismo componente con diferentes datos
- 🏗️ Composición - Combinar componentes para crear UIs complejas
- ⚡ Ventajas sobre vanilla JS - Código más limpio y mantenible


**Componentes vs Funciones Normales**

Ejemplo

```
// Función normal (helper)
function formatearPrecio(precio) {
  return `${precio}€`
}

// Componente que usa la función
function Producto({ nombre, precio }) {
  const precioFormateado = formatearPrecio(precio) // Llamada normal

  return (
    <div>
      <h3>{nombre}</h3>
      <p>{precioFormateado}</p>
    </div>
  )
}

// Uso del componente
// <Producto nombre="Laptop" precio={999} />
```


**El último repaso:**
- 🎯 Diferencia entre componentes y funciones - Cómo se usan y qué retornan
- 🔤 Por qué PascalCase - React necesita distinguir componentes de HTML
- 📦 Qué puede renderizar React - JSX, strings, números, null, arrays
- ⚠️ Qué NO puede renderizar - Objetos planos
- 🔧 Cuándo usar cada uno - Componentes para UI, funciones para lógica
- 🚫 Errores comunes - Llamar componentes como funciones, usar minúsculas


**Creando JobCard: Nuestro primer componente real**

Vamos a analizar paso a paso cada parte 

1. Componente con múltiples props

```
function JobCard({ titulo, empresa, ubicacion, descripcion }) {
  return (
    <article className="job-listing-card">
      <h3>{titulo}</h3>
      <small>
        {empresa} | {ubicacion}
      </small>
      <p>{descripcion}</p>
      <button>Aplicar</button>
    </article>
  )
}
```

2. Componente App que compone otros componentes

```
function App() {
  return (
    <section>
      <h2>Empleos disponibles</h2>
      <div className="jobs-listings">
        <JobCard
          titulo="Desarrollador Frontend"
          empresa="Tech Solutions Inc."
          ubicacion="Remoto"
          descripcion="..."
        />
        <JobCard
          titulo="Ingeniero de Software Senior"
          empresa="Data Driven Co."
          ubicacion="Ciudad de México"
          descripcion="..."
        />
      </div>
    </section>
  )
}
```

Ventajas de la composición:

- 🔄 Reutilización - El mismo componente, diferentes datos
- 📦 Organización - Cada componente tiene su responsabilidad
- 🧩 Escalabilidad - Fácil añadir más tarjetas


3. Renderizamos el componente principal

`root.render(<App />)`


Ventajas de React:

- ✅ Código limpio y declarativo - Describes qué quieres, no cómo hacerlo
- ✅ Fácil de mantener - Cambias el componente una vez, se actualiza en todos lados
- ✅ React gestiona el DOM - No te preocupas por createElement, appendChild, etc.
- ✅ Reutilizable - Usa el mismo componente con diferentes datos
- ✅ JSX valida la estructura - Errores de sintaxis se detectan inmediatamente
- ✅ Fácil de testear - Puedes testear el componente sin un DOM real


**Lo que hemos aprendido**
- 🎯 Crear un componente real con múltiples props
- 🧩 Composición de componentes - Combinar componentes para crear UIs
- 📊 Comparación con vanilla JS - Las ventajas de usar React
- 🔄 Reutilización - El mismo componente con diferentes datos
- 📦 Organización del código - Cada componente con su responsabilidad
- ✨ Buenas prácticas - Nombres descriptivos, responsabilidad única


## **Eventos en React**

¿Qué son los eventos?
Los eventos son acciones que ocurren en el navegador:

- 👆 Click - El usuario hace clic en un botón
- ⌨️ Input - El usuario escribe en un input
- 📝 Change - El valor de un input cambia
- 📤 Submit - Se envía un formulario
- 🖱️ Hover - El ratón pasa sobre un elemento


**Añadiendo eventos onClick**

Vamos a hacer que el botón “Aplicar” responda a clicks. Todavía sin estado,

`<button onClick={handleAplicar}>Aplicar</button>`
Donde handleAplicar es la declaración de la función. 

```
function JobCard({ titulo, empresa, ubicacion, descripcion }) {
  // Definimos una función que se ejecuta al hacer click
  const handleAplicar = () => {
    console.log('¡Click en el botón!')
    console.log('Aplicando a:', titulo, '-', empresa)
    alert(`Has aplicado a: ${titulo} en ${empresa}`)
  }

  return (
    <article className="job-listing-card">
      {/* ... */}
      <button className="button-apply-job" onClick={handleAplicar}>
        Aplicar
      </button>
    </article>
  )
}
```

**Importante:**

- ✅ Usa camelCase: onClick, no onclick
- ✅ Pasa la referencia a la función: onClick={handleAplicar}
- ❌ NO la llames: onClick={handleAplicar()} ← Esto ejecuta la función inmediatamente


Los manejadores de eventos tienen acceso completo a las props del componente.
Esto es posible gracias a los closures de JavaScript: la función `handleAplicar` “recuerda” las variables del ámbito donde fue creada.

React soporta todos los eventos del navegador. Los más comunes.

En la próxima clase aprenderemos sobre useState, que nos permitirá:

- Cambiar el texto del botón a “¡Aplicado!”
- Desactivar el botón después de aplicar
- Añadir una clase CSS
- ¡Y mucho más!


**Lo que hemos aprendido de los eventos de React**

- 🎯 Qué son los eventos en React
- 👆 Sintaxis de eventos - onClick, onChange, etc.
- 🔧 Crear manejadores - Funciones que responden a eventos
- 📦 Acceso a props - Los manejadores pueden usar las props
- ⚡ Comparación con vanilla JS - Mucho más simple
- 🎨 Diferentes tipos de eventos - Click, change, submit, hover, etc.
- 📝 Objeto evento - Acceder a información del evento
- 🔀 Múltiples eventos - Varios manejadores en un componente


## **Estado con useState**

**¿Qué es el estado?**
El estado es la memoria de un componente. Es donde guardas información que puede cambiar con el tiempo. 

Analogía: El interruptor de luz
Piénsalo así. Imagina un interruptor de luz:

- Tiene un estado: encendido o apagado
- Cuando lo presionas, cambia de estado
- Y la luz se actualiza automáticamente

Lo mismo pasa con los componentes de React:

- Tienen un estado (por ejemplo: aplicado = false)
- Cuando el usuario interactúa, cambias el estado (a aplicado = true)
- React actualiza la interfaz automáticamente


En useState se usa la deestructuración, por ejemplo

```
const numbers = [1,2,3]
const [firstNumber, secondNumber, thirdNumber] = numbers;
console.log(firstNumber ) //1
console.log(secondNumber ) //2
console.log(thirdNumber ) //3
```

Con estado, podemos hacer componentes dinámicos que recuerdan cosas:

```
function Boton() {
  const [clicks, setClicks] = React.useState(0)

  return <button onClick={() => setClicks(clicks + 1)}>Clicks: {clicks}</button>
}
```

Nuestro componente quedaría así:
```
function JobCard({ titulo, empresa, ubicacion, descripcion }) {
  // ¡NOVEDAD! Estado: ¿el usuario aplicó a este empleo?
  const [aplicado, setAplicado] = React.useState(false)

  const handleAplicar = () => {
    setAplicado(true) // Cambiamos el estado a true
  }

  return (
    <article className="job-listing-card">
      <div>
        <h3>{titulo}</h3>
        <small>
          {empresa} | {ubicacion}
        </small>
        <p>{descripcion}</p>
      </div>
      <button
        className={aplicado ? 'button-apply-job is-applied' : 'button-apply-job'}
        onClick={handleAplicar}
        disabled={aplicado}
      >
        {aplicado ? '¡Aplicado!' : 'Aplicar'}
      </button>
    </article>
  )
}
```

**¿Qué significa esto?**

- React.useState(false) - Crea una variable de estado con valor inicial false
- aplicado - Variable que contiene el valor actual del estado
- setAplicado - Función para actualizar el estado


**Tres cosas cambian según el estado:**

- className - Si aplicado es true, añade la clase is-applied
- disabled - Deshabilita el botón cuando aplicado es true
- Texto - Cambia de “Aplicar” a “¡Aplicado!”

```
<button
  className={aplicado ? 'button-apply-job is-applied' : 'button-apply-job'}
  disabled={aplicado}
>
  {aplicado ? '¡Aplicado!' : 'Aplicar'}
</button>
```


Ventajas:

- ✅ No manipulas el DOM manualmente
- ✅ El estado y la UI están sincronizados automáticamente
- ✅ Cada componente tiene su propio estado independiente
- ✅ Fácil de testear
- ✅ Declarativo: describes qué quieres, no cómo hacerlo


Cada componente tiene su propio estado. Porque cada vez que usas `<JobCard />`, React crea una instancia nueva con su propio estado.

**Reglas de useState**

1. Solo en el nivel superior

```
// ✅ Correcto: en el nivel superior del componente
function JobCard() {
  const [aplicado, setAplicado] = React.useState(false)
  return <button>Aplicar</button>
}

// ❌ Incorrecto: dentro de un if
function JobCard() {
  if (algo) {
    const [aplicado, setAplicado] = React.useState(false) // Error!
  }
  return <button>Aplicar</button>
}

// ❌ Incorrecto: dentro de un loop
function JobCard() {
  for (let i = 0; i < 10; i++) {
    const [aplicado, setAplicado] = React.useState(false) // Error!
  }
  return <button>Aplicar</button>
}
```

2. Solo en componentes de React

```
// ✅ Correcto: en un componente
function MiComponente() {
  const [estado, setEstado] = React.useState(0)
}

// ❌ Incorrecto: en una función normal
function miFuncion() {
  const [estado, setEstado] = React.useState(0) // Error!
}
```

3. Nunca modificar el estado directamente

```
const [aplicado, setAplicado] = React.useState(false)

// ❌ Incorrecto: modificar directamente
aplicado = true // No funciona y es un error

// ✅ Correcto: usar la función set
setAplicado(true)
```

**Tipos de valores en useState**

**Booleanos**
```
const [activo, setActivo] = React.useState(false)
const [visible, setVisible] = React.useState(true)
```

**Números**
```
const [contador, setContador] = React.useState(0)
const [edad, setEdad] = React.useState(25)
```


**Strings**
```
const [nombre, setNombre] = React.useState('')
const [mensaje, setMensaje] = React.useState('Hola')
```


**Arrays**
```
const [empleos, setEmpleos] = React.useState([])
const [numeros, setNumeros] = React.useState([1, 2, 3])
```


**Objetos**
```
const [usuario, setUsuario] = React.useState({ nombre: 'Miguel', edad: 25 })
const [config, setConfig] = React.useState({ tema: 'oscuro', idioma: 'es' })
```

**Multiples estados en un componente**

```
function JobCard({ titulo, empresa }) {
  const [aplicado, setAplicado] = React.useState(false)
  const [guardado, setGuardado] = React.useState(false)
  const [likes, setLikes] = React.useState(0)

  return (
    <article>
      <h3>{titulo}</h3>
      <button onClick={() => setAplicado(true)} disabled={aplicado}>
        {aplicado ? '¡Aplicado!' : 'Aplicar'}
      </button>
      <button onClick={() => setGuardado(!guardado)}>
        {guardado ? '❤️ Guardado' : '🤍 Guardar'}
      </button>
      <button onClick={() => setLikes(likes + 1)}>👍 {likes}</button>
    </article>
  )
}
```


**Actualizando estado basado en el valor anterior**

```
function Contador() {
  const [count, setCount] = React.useState(0)

  // ✅ Forma correcta: usando una función
  const incrementar = () => {
    setCount((prevCount) => prevCount + 1)
  }

  // ⚠️ Forma simple: funciona pero puede tener problemas
  const incrementarSimple = () => {
    setCount(count + 1)
  }

  return <button onClick={incrementar}>Incrementar</button>
}
```

**Lo que hemos aprendido**
En esta clase has aprendido:

- 🧠 Qué es el estado - La memoria del componente
- 🎯 Cómo usar useState - Crear y actualizar estado
- 🔄 Flujo de actualización - Cómo React re-renderiza componentes
- 🎨 Estado en JSX - Usar el estado para cambiar la UI
- ⚡ Comparación con vanilla JS - Mucho más simple y automático
- 🔑 Reglas de useState - Dónde y cómo usarlo
- 📊 Tipos de valores - Booleanos, números, strings, arrays, objetos
- 🔢 Múltiples estados - Varios useState en un componente


## **Renderizado y Virtual DOM**


Volver a renderizar, se tiene que volver a ejecutar el cuerpo de la function
No quiere decir que se vuelva a crear toda el componmente, solo aquellas partes del componente que cambian.  

Renderizar es el proceso de ejecutar tu componente (tu función) para generar el JSX que se mostrará en pantalla.

**Re-renderizado: Cuando cambia el estado**
Cuando cambias el estado, React vuelve a ejecutar tu función componente. Veamos esto en acción con nuestro componente JobCard.

**El ciclo de vida del renderizado**

┌─────────────────────────────────────────┐
│  1. Renderizado inicial                 │
│     • React ejecuta el componente       │
│     • useState devuelve valor inicial   │
│     • Se genera JSX                     │
│     • Se muestra en el DOM              │
└─────────────────────────────────────────┘
            ↓
┌─────────────────────────────────────────┐
│  2. Usuario interactúa                  │
│     • Hace click en el botón            │
│     • Se ejecuta handleAplicar          │
│     • Se llama setAplicado(true)        │
└─────────────────────────────────────────┘
            ↓
┌─────────────────────────────────────────┐
│  3. Re-renderizado                      │
│     • React ejecuta el componente otra vez │
│     • useState devuelve el nuevo valor  │
│     • Se genera nuevo JSX               │
│     • React compara con el anterior     │
│     • Actualiza solo lo que cambió      │
└─────────────────────────────────────────┘

Te estarás preguntando: “Si la función se ejecuta de nuevo, ¿por qué aplicado no vuelve a false?”

Buena pregunta. La respuesta es que React guarda el estado fuera del componente.

**Cómo funciona:**

- Primera vez: React crea el estado con el valor inicial (false)
- Siguientes veces: React ignora el valor inicial y te devuelve el estado guardado


**Virtual DOM: La magia de React**

Ahora la gran pregunta: ¿Cómo actualiza React solo lo que cambió?

**El problema sin Virtual DOM**
Si actualizáramos el DOM manualmente cada vez:

```
// Esto es ineficiente
element.innerHTML = '<button>¡Aplicado!</button>' // Recrea todo el elemento
```

Recrear elementos del DOM es lento y puede causar:

- ❌ Pérdida de foco en inputs
- ❌ Pérdida de posición de scroll
- ❌ Animaciones que se reinician
- ❌ Rendimiento pobre

**La solución: Virtual DOM**
React usa un Virtual DOM (DOM Virtual):

- Es una copia ligera del DOM real en JavaScript
- Es solo un objeto en memoria (muy rápido)
- React lo usa para comparar antes y después


**¿Cómo funciona?**
┌──────────────────────────────────────────────┐
│  1. Estado actual                            │
│     Virtual DOM antiguo:                     │
│     <button>Aplicar</button>                 │
└──────────────────────────────────────────────┘
            ↓
┌──────────────────────────────────────────────┐
│  2. Cambio de estado                         │
│     setAplicado(true)                        │
└──────────────────────────────────────────────┘
            ↓
┌──────────────────────────────────────────────┐
│  3. Nuevo Virtual DOM                        │
│     React re-ejecuta el componente           │
│     Genera nuevo Virtual DOM:                │
│     <button disabled>¡Aplicado!</button>     │
└──────────────────────────────────────────────┘
            ↓
┌──────────────────────────────────────────────┐
│  4. Comparación (Diffing)                    │
│     React compara los dos Virtual DOMs       │
│     Encuentra las diferencias:               │
│     • Texto cambió: "Aplicar" → "¡Aplicado!" │
│     • Se añadió atributo: disabled           │
│     • Clase cambió: se añadió "is-applied"   │
└──────────────────────────────────────────────┘
            ↓
┌──────────────────────────────────────────────┐
│  5. Actualización mínima (Reconciliation)    │
│     React actualiza SOLO lo que cambió:      │
│     • element.textContent = '¡Aplicado!'     │
│     • element.disabled = true                │
│     • element.classList.add('is-applied')    │
└──────────────────────────────────────────────┘



**Cuando haces click:**

Virtual DOM antes:          Virtual DOM después:
┌─────────────────┐        ┌─────────────────┐
│ <article>       │        │ <article>       │
│   <h3>Título</h3>│        │   <h3>Título</h3>│  ← Sin cambios
│   <p>Desc...</p>│        │   <p>Desc...</p>│  ← Sin cambios
│   <button>      │        │   <button>      │
│     Aplicar     │   ≠    │     ¡Aplicado!  │  ← ¡CAMBIÓ!
│   </button>     │        │   </button>     │
│ </article>      │        │ </article>      │
└─────────────────┘        └─────────────────┘

React actualiza solo:
→ button.textContent = '¡Aplicado!'


**Ventajas del Virtual DOM**

1. Rendimiento optimizado

```
// Si tienes 100 empleos y cambias uno:
<div>
  <JobCard /> ← No se actualiza
  <JobCard /> ← No se actualiza
  <JobCard /> ← SOLO ESTE se actualiza
  <JobCard /> ← No se actualiza ...97 más
</div>
```

2. Batch Updates (Agrupación de actualizaciones)

React agrupa múltiples cambios de estado:

```
function JobCard() {
  const [aplicado, setAplicado] = React.useState(false)
  const [guardado, setGuardado] = React.useState(false)

  const handleAplicar = () => {
    setAplicado(true)
    setGuardado(true)
    // React agrupa estos dos cambios
    // y hace UN SOLO re-render, no dos
  }
}
```


3. Previene actualizaciones innecesarias

```
const [count, setCount] = React.useState(0)

setCount(0) // Ya es 0
// React detecta que no cambió y NO re-renderiza
```

Con React solo cambia `// Solo cambias el estado setAplicado(true)`


Variables normales se resetean en cada render:

```
function JobCard() {
  let contador = 0
  console.log(contador) // Siempre 0

  const handleClick = () => {
    contador++ // Se incrementa...
    console.log(contador) // ...pero se pierde en el próximo render
  }
}
```

Un componente también se re-renderiza cuando sus props cambiar:



**Lo que hemos aprendido de los renderizados y el Virtual DOM**
- 🔄 Qué es renderizar - Ejecutar el componente para generar JSX
- 🎯 Re-renderizado - Cuando cambia el estado, React vuelve a ejecutar el componente
- 🧠 Estado persistente - React guarda el estado entre renders
- 🌳 Virtual DOM - Copia ligera del DOM en JavaScript
- ⚡ Diffing - React compara Virtual DOMs para encontrar cambios
- 🎨 Reconciliation - React actualiza solo lo que cambió
- 📊 Batch Updates - React agrupa múltiples cambios
- 🔍 Optimización - React previene actualizaciones innecesarias


## **Vite: Empaquetador moderno**

Vite nos permite empaquetar nuestra aplicación web.

Un empaquetador (o bundler en inglés) es una herramienta que toma todos tus archivos (JavaScript, CSS, imágenes, etc.) y los procesa, optimiza y empaqueta para que funcionen perfectamente en el navegador.

Cuando trabajas en una aplicación real, típicamente tienes:

proyecto/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── JobCard.jsx
│   │   └── ... (decenas de componentes)
│   ├── utils/
│   │   ├── api.js
│   │   └── helpers.js
│   ├── styles/
│   │   ├── main.css
│   │   ├── components.css
│   │   └── variables.css
│   └── App.jsx
└── index.html





Problemas sin un empaquetador:

- ❌ Tienes que cargar cada archivo manualmente con `<script>`
- ❌ El orden de los archivos importa (pueden fallar si no están en orden)
- ❌ No puedes usar import/export de ES6 directamente en todos los navegadores
- ❌ El navegador tiene que hacer cientos de peticiones HTTP (muy lento)
- ❌ No hay optimización del código
- ❌ No puedes usar Sass u otras herramientas modernas fácilmente


El empaquetador:

- ✅ Combina múltiples archivos en uno o pocos archivos
- ✅ Transforma código moderno a código compatible con navegadores antiguos
- ✅ Elimina código no utilizado (tree shaking)
- ✅ Minifica el código (lo hace más pequeño)
- ✅ Optimiza imágenes
- ✅ Gestiona dependencias automáticamente


Características principales
🚀 Extremadamente rápido

- Arranca el servidor de desarrollo en milisegundos
- Recarga instantánea al hacer cambios

-⚡ Hot Module Replacement (HMR)

- Cuando cambias el código, solo actualiza lo que cambió
- No recarga toda la página
- El estado de tu aplicación se mantiene

📦 Empaquetado optimizado

- Usa esbuild para el desarrollo (escrito en Go, muy rápido)
- Usa Rollup para producción (mejor optimización)

🔧 Configuración mínima

- Funciona out-of-the-box (sin configuración)
- Soporte para React, Vue y otros frameworks por defecto

🎨 Ecosistema moderno

- Soporte para CSS Modules, PostCSS, Sass
- Importación de imágenes, JSON, etc.
- Plugins para extender funcionalidad



**Build optimizado**
Para producción, Vite te genera:

- ✅ Código minificado
- ✅ Tree shaking (elimina código no usado)
- ✅ Code splitting (divide el código en chunks)
- ✅ Assets optimizados
- ✅ Todo listo para subir a producción


**Arquitectura de Vite**

Vite funciona de manera diferente en desarrollo vs producción:

**En desarrollo**
Navegador solicita index.html
       ↓
Vite envía index.html
       ↓
Navegador pide App.jsx
       ↓
Vite transforma App.jsx on-demand
       ↓
Navegador pide componentes importados
       ↓
Vite transforma solo lo necesario
Copiar
Ventaja: Solo procesa lo que realmente se usa. Arranque instantáneo.


**En producción**
Vite usa Rollup
       ↓
Procesa y optimiza TODO
       ↓
Genera archivos estáticos optimizados
       ↓
dist/
├── index.html
├── assets/
│   ├── index-a1b2c3d4.js  (minificado)
│   └── index-e5f6g7h8.css (minificado)
Copiar
Ventaja: Todo optimizado al máximo para rendimiento.




Repaso final de la clase
- 📦 Qué es un empaquetador - Herramienta que procesa y optimiza tu código
- ⚡ Qué es Vite - Empaquetador moderno extremadamente rápido
- 👨‍💻 Quién creó Vite - Evan You, creador de Vue.js
- 🎯 Por qué Vite es rápido - Usa ES Modules nativos y procesa solo lo necesario
- 📊 Comparación con otros - Webpack (tradicional), esbuild (velocidad), Turbopack (nuevo)
- 🔥 Ventajas para React - Fast Refresh, configuración simple, importaciones naturales
- 🏗️ Arquitectura - Desarrollo sin bundling, producción optimizada


**Instalación de Vite**

**¿Qué son Node.js y npm?**
Antes de instalar Vite, necesitamos entender dos conceptos fundamentales.

**Node.js**
Node.js es un entorno de ejecución de JavaScript que te permite ejecutar JavaScript fuera del navegador, directamente en tu computadora.


Estructura del proyecto
Vite crea esta estructura de carpetas:

devjobs-react/
├── node_modules/       # Dependencias instaladas (no tocar)
├── public/             # Archivos estáticos (imágenes, etc.)
│   └── vite.svg
├── src/                # Tu código fuente
│   ├── assets/         # Recursos (imágenes, CSS, etc.)
│   │   └── react.svg
│   ├── App.css         # Estilos del componente App
│   ├── App.jsx         # Componente principal
│   ├── index.css       # Estilos globales
│   └── main.jsx        # Punto de entrada de la aplicación
├── .gitignore          # Archivos que Git debe ignorar
├── index.html          # HTML principal
├── package.json        # Configuración del proyecto y dependencias
├── package-lock.json   # Versiones exactas de dependencias
└── vite.config.js      # Configuración de Vite


Archivos importantes
Veamos los archivos más importantes y qué hace cada uno.

1. index.html - El HTML principal
2. main.jsx - Punto de entrada de React
  ¿Qué hace?

  Importa React - Desde node_modules/ (no desde CDN)
  Importa ReactDOM - Para renderizar en el navegador
  Importa App - Tu componente principal
  Importa estilos - CSS global
  Renderiza la aplicación - En el <div id="root">

3. App.jsx - Componente principal
  ¿Qué hace?

  Define el componente principal de tu aplicación
  Usa useState (ya no necesitas React.useState)
  Exporta el componente para que main.jsx pueda importarlo

4. package.json - Configuración del proyecto
  Secciones importantes:

  scripts - Comandos que puedes ejecutar:

  npm run dev - Inicia el servidor de desarrollo
  npm run build - Crea la versión de producción
  npm run preview - Vista previa de la build de producción
  dependencies - Librerías que tu app necesita:

  react - La biblioteca de React
  react-dom - Para renderizar en el navegador
  devDependencies - Herramientas de desarrollo:

  vite - El build tool
  @vitejs/plugin-react-swc - Plugin para usar SWC con React


5. vite.config.js - Configuración de Vite
  ¿Qué hace?

  Configura Vite para usar el plugin de React con SWC
  Por ahora no necesitas modificar este archivo

**Comandos útiles**

Desarrollo
`npm run dev`

Inicia el servidor de desarrollo en http://localhost:5173/

Características:

- 🔥 Hot Module Replacement - Los cambios se ven al instante
- ⚡ Rápido - Inicia en menos de 1 segundo
- 🐛 Mensajes de error claros - En el navegador y consola


**Build para producción**
`npm run build`

Crea una versión optimizada en la carpeta dist/:

- 📦 Código minificado - Más pequeño y rápido
- 🗜️ CSS optimizado - Comprimido y sin duplicados
- 🎯 Assets optimizados - Imágenes, fuentes, etc.
- 🔢 Code splitting - Divide el código en chunks


**Vista previa de producción**
`npm run preview`
Sirve la build de producción localmente para probarla antes de desplegar.


**Diferencias clave con el HTML directo**

```
<script src="https://esm.sh/react"></script>
<script src="https://unpkg.com/@babel/standalone"></script>
<script type="text/babel">
  const [count, setCount] = React.useState(0)
  // Todo en un solo archivo
</script>
```

Problemas:

- ❌ Babel en el navegador (lento)
- ❌ Un solo archivo (difícil de mantener)
- ❌ No hay Hot Reload
- ❌ No optimizado


**Ahora (Vite + npm)**
```
// src/App.jsx
import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  // ...
}
```

Ventajas:

- ✅ SWC compila antes (rápido)
- ✅ Múltiples archivos (organizado)
- ✅ Hot Reload instantáneo
- ✅ Optimizado para producción


**Extensiones de archivos: .jsx**
Una cosa importante a entender es por qué usamos la extensión .jsx en lugar de solo .js.

¿Qué significa .jsx?
Los archivos con extensión .jsx indican que contienen código JSX que necesita ser transformado:


**.js vs .jsx**
- App.js   ← JavaScript puro (sin JSX)
- App.jsx  ← JavaScript con JSX


**Resumen de la clase**
- 🎯 Node.js y npm - Qué son y por qué los necesitamos
- ⚡ Vite - Herramienta de desarrollo moderna y rápida
- 🚀 SWC - Compilador ultra rápido para JSX
- 📦 Crear proyecto - Con npm create vite@latest
- 📁 Estructura de carpetas - Qué hace cada archivo
- 🔑 Punto de entrada - index.html y main.jsx
- 📝 Extensión .jsx - Para indicar archivos con JSX
- 🛠️ Comandos útiles - dev, build, preview


**Fast refresh y actualizaciones de estado**

En esta clase vamos a entender dos conceptos importantes: Fast Refresh (una característica que hace que tu desarrollo sea más rápido) y la forma correcta de actualizar el estado cuando depende de su valor anterior.

Fast Refresh es una tecnología específica de React que preserva el estado de tus componentes cuando guardas cambios en el código.

Sin Fast Refresh:

- Has clickeado varias veces, el contador está en 15
- Cambias el texto “Incrementar” por “Sumar”
- Guardas el archivo
- La página se recarga completamente
- ❌ El contador vuelve a 0

Con Fast Refresh:

- Has clickeado varias veces, el contador está en 15
- Cambias el texto “Incrementar” por “Sumar”
- Guardas el archivo
- El componente se actualiza
- ✅ El contador sigue en 15




## **Fast Refresh vs Hot Module Replacement (HMR)**
Aunque parecen lo mismo, hay una diferencia importante:

**Hot Module Replacement (HMR)**
- 🔧 Tecnología genérica para cualquier tipo de código
- 📦 Funciona con JavaScript, CSS, imágenes, etc.
- 🔄 Reemplaza módulos sin recargar la página
- ⚠️ No preserva el estado automáticamente
- 💻 Usado por Vite, Webpack, Parcel, etc.

 HMR: "Cambió el archivo CSS → Actualizo solo el CSS"
 HMR: "Cambió el archivo JS → Actualizo ese módulo"

**Fast Refresh**
- ⚛️ Tecnología específica de React
- 🎯 Solo funciona con componentes de React
- 💾 Preserva el estado de los componentes inteligentemente
- 🔄 Re-renderiza solo los componentes que cambiaron
- ✨ Construido sobre HMR (lo usa por debajo)


**Actualizando estado: Callback vs Valor directo**

```
function Contador() {
  const [count, setCount] = React.useState(0)

  const incrementarTresVeces = () => {
    setCount(count + 1)
    setCount(count + 1)
    setCount(count + 1)
  }

  return (
    <div>
      <p>Contador: {count}</p>
      <button onClick={incrementarTresVeces}>+3</button>
    </div>
  )
}
```

¿El resultado? ❌ Solo suma 1, no 3

La solución: Usar un callback

```
function Contador() {
  const [count, setCount] = React.useState(0)

  const incrementarTresVeces = () => {
    setCount((prevCount) => prevCount + 1)
    setCount((prevCount) => prevCount + 1)
    setCount((prevCount) => prevCount + 1)
  }

  return (
    <div>
      <p>Contador: {count}</p>
      <button onClick={incrementarTresVeces}>+3</button>
    </div>
  )
}
```


**Callback (forma con función)**

Usa esta forma cuando:

- ⚡ El nuevo valor depende del valor anterior
- 🔄 Haces múltiples actualizaciones seguidas
- 🎯 Quieres garantizar que usas el valor más reciente


**Repaso final de la clase**
- 🔥 Fast Refresh - Tecnología de React que preserva el estado al guardar cambios
- 🔄 HMR vs Fast Refresh - HMR es genérico, Fast Refresh es específico de React y preserva estado
- 📝 Callback en setState - Usar función cuando el nuevo valor depende del anterior
- ⚡ Múltiples actualizaciones - El callback garantiza que uses el valor más reciente
- 🎯 Cuándo usar cada forma - Valor directo para independientes, callback para dependientes


**Migrando el Proyecto DevJobs a React**


La estrategia que vamos a seguir es simple:

- Empezar con todo el HTML en un solo componente
- Identificar problemas (como los comentarios HTML)
- Separar en componentes progresivamente

**¿Por qué fallan los comentarios HTML?**

Recuerda que JSX no es HTML, es JavaScript que se transforma a llamadas de React:

```
{
  /* Tu comentario aquí */
}
```

**Separando en componentes: Header y Footer**

```
function Header() {
  return (
    <header>
      <nav>
        <div className="logo">
          <h1>DevJobs</h1>
        </div>

        <ul>
          <li>
            <a href="#jobs">Trabajos</a>
          </li>
          <li>
            <a href="#about">Acerca</a>
          </li>
          <li>
            <a href="#contact">Contacto</a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
```

Pasos que seguimos:

- Crear archivo nuevo - Header.jsx en carpeta components/
- Definir función - function Header() { ... }
- Copiar el HTML - Del `<header>` completo
- Exportar - export default Header


**Creando el componente Footer**

```
function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <p>&copy; 2024 DevJobs. Todos los derechos reservados.</p>

        <div className="social-links">
          <a href="#twitter">Twitter</a>
          <a href="#linkedin">LinkedIn</a>
          <a href="#github">GitHub</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
```

**¿Qué ganamos?**

- ✅ App.jsx más limpio - Menos líneas de código
- ✅ Componentes reutilizables - Puedes usar Header en otras páginas
- ✅ Más fácil de mantener - Cambios al header en un solo lugar
- ✅ Mejor organización - Cada cosa en su archivo


**Estructura de carpetas**
Tu proyecto ahora debería verse así:

src/
├── components/
│   ├── Header.jsx    # ← Nuevo
│   └── Footer.jsx    # ← Nuevo
├── App.jsx           # ← Modificado (usa Header y Footer)
└── main.jsx


**Ventajas de seaprar en componentes**

1. Código más organizado
2. Más fácil de mantener
3. Reutilizable

4. Testeable
```
// tests/Header.test.jsx
test('Header muestra el logo correctamente', () => {
  render(<Header />)
  // ...
})
```


**Patrón de migración**
Este patrón que hemos seguido es muy común al migrar proyectos:

1. Todo en un componente
   └── Verificar que funciona

2. Identificar piezas independientes
   └── Header, Footer, etc.

3. Extraer a componentes
   └── Crear archivos separados

4. Importar y usar
   └── Componer en App.jsx

5. Repetir con piezas más complejas
   └── JobList, JobCard, etc.


**Errores comunes al migrar**

1. Olvidar cambiar class por className
2. No cerrar etiquetas self-closing
3. Olvidar el export
```
// ❌ Sin export - no se puede importar
function Header() {
  return <header>...</header>
}

// ✅ Con export
export function Header() {
  return <header>...</header>
}
```

4. No importar el componente
```
// ❌ Sin import - error
function App() {
  return <Header /> // ← "Header is not defined"
}

// ✅ Con import
import Header from './components/Header'

function App() {
  return <Header />
}
```


**¡Resumiendo que es gerundio!**
- 📋 Migración progresiva - Empezar con todo en un componente
- 💬 Comentarios en JSX - Usar {/* */} en lugar de <!-- -->
- 🧩 Separar componentes - Header y Footer como primeros pasos
- 📁 Organizar archivos - Carpeta components/ para componentes
- ♻️ Reutilización - Componentes que puedes usar múltiples veces
- 🎯 Patrón de migración - Del HTML monolítico a componentes pequeños



**Creando el Componente JobCard**

**¿Qué hace este componente?**

1. Recibe props

```
function JobCard({ job }) {
  // Este componente recibe un objeto 'job' como prop
```

Desestructuración de props: En lugar de escribir props.job.title, desestructuramos y usamos directamente job.title.

```
// ❌ Sin desestructuración (más verboso)
function JobCard(props) {
  return <h3>{props.job.title}</h3>
}

// ✅ Con desestructuración (más limpio)
function JobCard({ job }) {
  return <h3>{job.title}</h3>
}
```


Ahora desestructuramos el objeto job en el componente JobCard.
```
function JobCard({ job }) {
  const { title } = job
  return <h3 className="job-title">{title}</h3>
}
```

2. Renderiza la información del trabajo
```
<h3 className="job-title">{title}</h3>
<p className="job-company">{company}</p>
```



¿Qué pasa aquí?

- Importamos el componente JobCard
- Creamos tres instancias del componente manualmente con sus respectivos datos
- Pasamos la prop job con todos los datos de cada trabajo
- Cada JobCard renderiza la información de su trabajo correspondiente


**¡Resumiendo que es gerundio!**
En esta clase has aprendido:

- 🏷️ Props - Cómo pasar datos de un componente a otro
- 🔑 Prop key - Obligatoria al renderizar listas
- 📦 JobCard - Componente reutilizable para cada trabajo
- 📋 JobList - Componente que renderiza la lista de trabajos
- 🎯 Componentización - Separar en componentes más pequeños
- 💡 Desestructuración de props - { job } en lugar de props.job


**Props - Comunicación entre Componentes**

**¿Qué son las Props?**
Props (abreviatura de “properties”) son argumentos que se pasan a los componentes de React, similar a cómo pasas argumentos a una función.

**Características de las props:**

- 📦 Son objetos con los datos que le pasas al componente
- ⬇️ Fluyen de padre a hijo (nunca al revés)
- 🔒 Son inmutables (no se pueden modificar dentro del componente)
- 🔄 Hacen que los componentes sean reutilizables


**El flujo es unidireccional:**

App (padre)
  │
  ├─ pasa: title="Frontend Developer"
  ├─ pasa: company="TechCorp"
  │
  ▼
JobCard (hijo)
  │
  └─ usa: {title} y {company} para renderizar


**Tipos de Valores en Props**

Strings (texto)

`<JobCard title="Frontend Developer" location="Madrid" />`

Numbers (números)

`<JobCard salary={45000} experience={3} />`

Booleans (booleanos)

```
;<JobCard isRemote={true} isFeatured={false} />

{
  /* Shorthand para true */
}
;<JobCard isRemote isFeatured />
```

Arrays (listas)

`<JobCard tags={['React', 'TypeScript', 'CSS']} />`

Objects (objetos)

```
<JobCard
  job={{
    title: 'Frontend Developer',
    company: 'TechCorp',
    salary: 45000,
  }}
/>
```

Functions (funciones)

`<JobCard onApply={() => console.log('Aplicando...')} />`

**Desestructuración de Props**

```
function JobCard({ title, company, location }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{company}</p>
      <p>{location}</p>
    </article>
  )
}
```

Ventajas:

- ✅ Código más limpio y legible
- ✅ Ves inmediatamente qué props usa el componente
- ✅ Menos repetición de código


**Desestructuración anidada**

```
// Opción 1: Desestructurar dentro del componente
function JobCard({ job }) {
  const { title, company, location } = job

  return (
    <article>
      <h3>{title}</h3>
      <p>{company}</p>
      <p>{location}</p>
    </article>
  )
}

// Opción 2: Desestructurar en los parámetros
function JobCard({ job: { title, company, location } }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{company}</p>
      <p>{location}</p>
    </article>
  )
}
```

**Props por Defecto**

```
function JobCard({ title, company, location = 'Remoto' }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{company}</p>
      <p>{location}</p>
    </article>
  )
}

```


**Props Condicionales**

```
function JobCard({ title, company, isRemote, isFeatured }) {
  return (
    <article className={isFeatured ? 'job-card featured' : 'job-card'}>
      <h3>{title}</h3>
      <p>{company}</p>

      {isRemote && <span className="badge">🏠 Remoto</span>}
      {isFeatured && <span className="badge">⭐ Destacado</span>}
    </article>
  )
}
```

- Si condición es true, renderiza `<Elemento />`
- Si condición es false, no renderiza nada

Mejor usar las ternarias

`{ isRemote ? <span>Remoto</span> : null }`


**Props: Reglas Importantes**

- Las props fluyen de arriba hacia abajo

```
// ✅ Correcto: Padre → Hijo
function App() {
  return <JobCard title="Frontend Dev" />
}

// ❌ Incorrecto: Un hijo NO puede pasar props a su padre directamente
// (Para esto se usan callbacks, que veremos más adelante)
```

- Siempre desestructura en los parámetros

- Composición de Componentes

```
// Componente simple: Badge
function Badge({ children, type = 'default' }) {
  return <span className={`badge badge-${type}`}>{children}</span>
}

// Componente que usa Badge
function JobCard({ title, isRemote, isFeatured }) {
  return (
    <article>
      <h3>{title}</h3>
      {isRemote && <Badge type="info">🏠 Remoto</Badge>}
      {isFeatured && <Badge type="success">⭐ Destacado</Badge>}
    </article>
  )
}
```

**Ventajas:**

- ♻️ Componentes reutilizables (Badge se puede usar en otros lugares)
- 🧩 Fácil de mantener (cambiar Badge afecta a todos los lugares donde se usa)
- 📖 Código más legible


**Fragments en React**

En React te habrás dado cuenta que no puedes retornar múltiples elementos

```
// ❌ Error: No puedes retornar múltiples elementos
function JobCard() {
  return (
    <h3>Título</h3>
    <p>Descripción</p>
  )
}
```


Solución tradicional: Envolver en un `<div>`:

```
// ✅ Funciona, pero agrega un div innecesario
function JobCard() {
  return (
    <div>
      <h3>Título</h3>
      <p>Descripción</p>
    </div>
  )
}
```

Problema: Este `<div>` extra contamina el HTML y puede romper estilos CSS:

**La solución: React Fragment**

Fragment es un componente especial que agrupa elementos sin agregar nodos al DOM:


```
import { Fragment } from 'react'

function JobCard() {
  return (
    <Fragment>
      <h3>Título</h3>
      <p>Descripción</p>
    </Fragment>
  )
}

<!-- Resultado en el DOM-->
<!-- Sin divs extras! -->
<h3>Título</h3>
<p>Descripción</p>
```

Sintaxis corta: `<></>`

```
function JobCard() {
  return (
    <>
      <h3>Título</h3>
      <p>Descripción</p>
    </>
  )
}
```

Es lo mismo que `<Fragment>` pero más corto y limpio.

**¿Cuándo usar Fragment?**

Caso 1: Retornar múltiples elementos

```
function JobActions() {
  return (
    <>
      <button>Aplicar</button>
      <button>Guardar</button>
      <button>Compartir</button>
    </>
  )
}
```

Caso 2: Renderizar listas sin wrapper

```
function JobTags({ tags }) {
  return (
    <>
      {tags.map((tag) => (
        <span key={tag} className={styles.tag}>
          {tag}
        </span>
      ))}
    </>
  )
}
```

Caso 3: Condicionales que retornan múltiples elementos

```
function JobCard({ job, showDetails }) {
  return (
    <article className={styles.card}>
      <h3>{job.title}</h3>

      {showDetails && (
        <>
          <p>{job.description}</p>
          <p>{job.requirements}</p>
          <p>{job.benefits}</p>
        </>
      )}
    </article>
  )
}
```


**Fragment vs div**
Cuándo usar `<Fragment> / <></>`:

- ✅ No necesitas estilos en el wrapper
- ✅ No quieres alterar la estructura del DOM
- ✅ Usas CSS Grid/Flexbox y un div extra lo rompería
- ✅ Simplemente agrupar elementos lógicamente

**Cuándo usar `<div>`:**

- ✅ Necesitas aplicar estilos al wrapper
- ✅ Necesitas event handlers en el wrapper
- ✅ Necesitas una referencia (ref) al wrapper


**¡Resumiendo que es gerundio!**
En esta clase has aprendido:

- 🎁 Props - Argumentos que se pasan a componentes
- ⬇️ Flujo unidireccional - Las props van de padre a hijo
- 🔓 Desestructuración - Forma limpia de recibir props
- 🎯 Valores por defecto - Props con valores predeterminados
- ❓ Renderizado condicional - Mostrar contenido según props


**Módulos JavaScript - Import y Export**

**Export Default vs Export Named**

1. Export Default (por defecto)
```
// Header.jsx
function Header() {
  return <header>...</header>
}

export default Header


// Puedes usar CUALQUIER nombre al importar
import Header from './components/Header'
import MyHeader from './components/Header' // ✅ También funciona
import Cabecera from './components/Header' // ✅ También funciona
```

Ventajas:

✅ Simple para componentes principales
✅ Puedes renombrar al importar
✅ Menos código


2. Export Named (nombrado)
Múltiples exports por archivo:

```
// Header.jsx
export function Header() {
  return <header>...</header>
}

export function HeaderLogo() {
  return <img src="logo.png" alt="Logo" />
}

export function HeaderNav() {
  return <nav>...</nav>
}
```


Ventajas:

- ✅ Nombres consistentes en toda la aplicación
- ✅ Autocomplete funciona mejor
- ✅ Puedes exportar múltiples cosas
- ✅ Más explícito y claro
- ✅ Mejor para tree-shaking (optimización)


Por qué preferimos Named Exports

1. Consistencia

Con named export (siempre el mismo nombre)


2. Refactoring seguro
Con named exports, si renombras el componente, tu IDE puede actualizar todas las referencias automáticamente.

3. Autocomplete

```
// Con named export, tu IDE sugiere:
import { Header } from './components/Header'
//       ^ Autocomplete del nombre exacto

// Con default export:
import Header from './components/Header'
//     ^ Tienes que recordar/adivinar el nombre
```

4. Múltiples exports

```

// utils.js - Puedes exportar varias funciones
export function formatDate(date) {
  // ...
}

export function formatCurrency(amount) {
  // ...
}

export function formatPhone(phone) {
  // ...
}

// Importar solo lo que necesitas
import { formatDate, formatCurrency } from './utils'
```

**Sintaxis de Named Export**

Forma 1: Export inline (recomendada)

```
// Header.jsx
export function Header() {
  return <header>...</header>
}

export function HeaderLogo() {
  return <img src="logo.png" />
}
```

Forma 2: Export al final**

```
// Header.jsx
function Header() {
  return <header>...</header>
}

function HeaderLogo() {
  return <img src="logo.png" />
}

// Al final del archivo
export { Header, HeaderLogo }
```

**Renombrando imports**

Problema: Colisión de nombres

```
// ❌ Error: Ambos se llaman "Button"
import { Button } from './components/Button'
import { Button } from './ui/Button'

//Solución
// ✅ Renombrar uno de ellos
import { Button } from './components/Button'
import { Button as UIButton } from './ui/Button'

function App() {
  return (
    <div>
      <Button>Componente Button</Button>
      <UIButton>UI Button</UIButton>
    </div>
  )
}


//Otra solución

// ✅ Nombres más descriptivos
import { Button as PrimaryButton } from './components/Button'
import { Button as SecondaryButton } from './ui/Button'

function App() {
  return (
    <div>
      <PrimaryButton>Principal</PrimaryButton>
      <SecondaryButton>Secundario</SecondaryButton>
    </div>
  )
}
```

**Rutas de importación**

```
// Mismo directorio
import { Header } from './Header'

// Subdirectorio
import { Header } from './components/Header'

// Directorio padre
import { Header } from '../Header'

// Dos niveles arriba
import { Header } from '../../Header'
```

**Import de múltiples elementos**

```
// Importar múltiples named exports
import { Header, Footer, Nav } from './components'

// Importar default + named
import App, { config, API_URL } from './App'

// Importar todo como namespace
import * as Utils from './utils'
Utils.formatDate()
Utils.formatCurrency()
```


**¡Resumiendo!**
En esta clase has aprendido:

- 📦 Módulos - Separar código en múltiples archivos
- 📤 Export default - Una exportación principal por archivo
- 📤 Export named - Múltiples exportaciones con nombres específicos
- 📥 Import - Traer código de otros archivos
- 🔄 Renombrar imports - Usar as para evitar colisiones
- 🎯 Named exports preferidos - Más consistentes y mantenibles
- 🗂️ Estructura - Organizar componentes en carpetas


**Paginación - Props y Comunicación Padre-Hijo**

```
// src/components/Pagination.jsx
function Pagination({ currentPage, totalPages }) {
  // Generar array de páginas a mostrar
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  const styleLinkLeft = {
    opacity: currentPage === 1 ? 0.5 : 1,
    cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
  }

  const styleLinkRight = {
    opacity: currentPage === totalPages ? 0.5 : 1,
    cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
  }

  return (
    <nav className="pagination">
      <a href="#" style={styleLinkLeft}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M15 6l-6 6l6 6" />
        </svg>
      </a>

      {pages.map((page) => (
        <a key={page} className={currentPage === page ? 'is-active' : ''} href="#">
          {page}
        </a>
      ))}

      <a href="#" style={styleLinkRight}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M9 6l6 6l-6 6" />
        </svg>
      </a>
    </nav>
  )
}

export default Pagination
```


Cosas a tener en cuenta

Generando el array de páginas
`const pages = Array.from({ length: totalPages }, (_, i) => i + 1)`

¿Qué hace esto?

- Array.from() crea un nuevo array
- { length: totalPages } define la longitud del array
- (_, i) => i + 1 transforma cada índice en un número de página


Renderizando listas con .map()
```
{
  pages.map((page) => (
    <a key={page} className={currentPage === page ? 'is-active' : ''} href="#">
      {page}
    </a>
  ))
}

```

¿Qué hace .map()?

- Recorre cada elemento del array pages
- Por cada page, retorna un elemento
- key={page} es obligatorio para que React identifique cada elemento

**Estilos inline con objetos**

```
const styleLinkLeft = {
  opacity: currentPage === 1 ? 0.5 : 1,
  cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
}
```

Características de estilos inline en React:

- Se pasan como objetos JavaScript
- Las propiedades CSS usan camelCase: background-color → backgroundColor
- Los valores pueden ser dinámicos (cambian según props o estado)

**Prevenir comportamiento por defecto**
```
const handlePrevious = (e) => {
  e.preventDefault() // ← Importante
  // ...
}
```


**¡Resumiendo que es gerundio!**
En esta clase has aprendido:

- 🧩 Componente Pagination - Crear un componente de navegación entre páginas
- 📊 Array.from() - Generar arrays de números
- 🔄 Renderizado de listas - Usar .map() para renderizar elementos (básico)
- 🎯 Props por defecto - Sintaxis { prop = valorDefecto }
- 🎨 Estilos inline - Objetos JavaScript para estilos dinámicos
- 🚫 preventDefault() - Evitar comportamiento por defecto de eventos
- 📛 Convención de nombres - on + Evento para props y handle + Evento para funciones



**Callbacks - Pasar Funciones como Props**

En la clase anterior creamos el componente Pagination que recibe props con datos. Ahora vamos a aprender a pasar funciones como props para que el componente hijo pueda comunicarse con el padre

**Pasando funciones como props**

La solución es que el padre le pase una función al hijo mediante props:

`<Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />`

**¿Qué acabamos de hacer?**

- Creamos una función handlePageChange en el padre
- Pasamos esta función como prop onPageChange={handlePageChange}
- Ahora Pagination tiene acceso a esta función

Convención: Las props que son funciones suelen empezar con `on`:

**Recibiendo y usando la función en el hijo**

`function Pagination({ currentPage = 1, totalPages = 5, onPageChange }) {}`

**¿Qué hace cada función?**

handlePrevious
```
const handlePrevious = (e) => {
  e.preventDefault() // Evita que el <a> navegue
  if (currentPage > 1) {
    onPageChange(currentPage - 1) // Notifica al padre
  }
}
```

- Verifica que no estemos en la primera página
- Llama a onPageChange (la función del padre) con la página anterior


handleNext
```
const handleNext = (e) => {
  e.preventDefault()
  if (currentPage < totalPages) {
    onPageChange(currentPage + 1) // Notifica al padre
  }
}
```

- Verifica que no estemos en la última página
- Llama a onPageChange con la página siguiente

handlePageClick
```
const handlePageClick = (e, page) => {
  e.preventDefault()
  onPageChange(page) // Notifica al padre con la página clickeada
}
```

- Llama a onPageChange con el número de página específico


**¿Qué es un callback?**

Un callback es una función que se pasa como argumento a otra función, y que será llamada más tarde (de ahí el nombre “call back” = “llamar de vuelta”).

```
// onPageChange es un callback
<Pagination onPageChange={handlePageChange} />
```

En este caso:

- El padre (App) pasa handlePageChange como callback
- El hijo (Pagination) guarda este callback en la prop onPageChange
- Cuando el usuario hace click, el hijo “llama de vuelta” al padre ejecutando `onPageChange(page)`

**El flujo de comunicación**

1. Usuario hace click en "Página 3"
   ↓
2. Se dispara handlePageClick(e, 3) en Pagination
   ↓
3. handlePageClick llama a onPageChange(3)
   ↓
4. onPageChange es handlePageChange del padre (App)
   ↓
5. handlePageChange(3) ejecuta console.log('Página cambiada a:', 3)

**Convención de nombres**

Es común usar estas convenciones para funciones:

En el componente padre

```
// Función que se pasa como prop: onAlgo
<Pagination onPageChange={handlePageChange} />
<Button onClick={handleClick} />
<Form onSubmit={handleSubmit} />

// Función que maneja el evento: handleAlgo
const handlePageChange = (page) => { ... }
const handleClick = () => { ... }
const handleSubmit = (data) => { ... }
```

**En el componente hijo**

```
// Recibir: onAlgo
function Pagination({ onPageChange }) {
  // Función interna: handleAlgo
  const handleNext = () => {
    onPageChange(currentPage + 1)
  }
}
```

Patrón:

- on + Evento → props que son funciones
- handle + Evento → funciones que manejan eventos


Validando que la prop sea una función

Es buena práctica validar que las funciones prop realmente sean funciones:

```
function Pagination({ currentPage = 1, totalPages = 5, onPageChange }) {
  // Validar que onPageChange sea una función
  if (!onPageChange || typeof onPageChange !== 'function') {
    console.warn('Pagination: onPageChange debe ser una función')
    onPageChange = () => {} // Función vacía por defecto
  }

  // resto del código...
}

//O podemos usar un valor por defecto:

function Pagination({ currentPage = 1, totalPages = 5, onPageChange = () => {} }) {
  // Si no se pasa onPageChange, usa función vacía
  // ...
}

```


**Otro ejemplo**

```
// Componente Button reutilizable
function Button({ children, onClick, variant = 'primary' }) {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick}>
      {children}
    </button>
  )
}

// Uso en App
function App() {
  const handleDelete = () => {
    console.log('Eliminando...')
  }

  const handleSave = () => {
    console.log('Guardando...')
  }

  return (
    <div>
      <Button onClick={handleSave}>Guardar</Button>
      <Button onClick={handleDelete} variant="danger">
        Eliminar
      </Button>
    </div>
  )
}
```


El patrón es el mismo:

- El padre define funciones (handleSave, handleDelete)
- El padre pasa las funciones como props (onClick={handleSave})
- El hijo recibe y ejecuta las funciones cuando ocurre el evento


**Diferencia: onClick vs onClick()**

Regla:

- onClick={handleClick} → Pasa la referencia a la función
- onClick={handleClick()} → Ejecuta la función inmediatamente (¡no queremos esto!)
- onClick={() => handleClick(arg)} → Crea una nueva función que ejecutará handleClick con argumentos


**¡Resumiendo que es gerundio!**
En esta clase has aprendido:

- 🔄 Callbacks - Funciones pasadas como props
- 📤 Comunicación hijo → padre - El hijo llama a funciones del padre
- 🎯 Convención on/handle - onEvent para props, handleEvent para funciones
- ✅ Validación - Verificar que las props sean funciones
- 🔀 Flujo de comunicación - El hijo notifica al padre mediante callbacks
- ⚡ onClick vs onClick() - Diferencia crucial entre referencia y ejecución
- 📝 Ejemplo práctico - Button reutilizable con onClick
- 🎯 Pasar argumentos - Usar arrow functions para pasar datos


**Estado por Props - Lifting State Up**

Ahora vamos a completar el ciclo: crear estado en el padre y pasarlo como props al hijo, haciendo que todo funcione de forma reactiva.

**Agregando estado con useState**

Para que currentPage pueda cambiar, necesitamos usar estado:

```
const [currentPage, setCurrentPage] = useState(1) // Estado reactivo

const handlePageChange = (page) => {
  setCurrentPage(page) // Actualiza el estado
}
```

Si vemos las veces que se renderiza cada componente, se puede ver que se renderiza dos veces

Esto es porque `<React.StrictMode>` es un componente especial que:

- Solo funciona en desarrollo (no en producción)
- Renderiza los componentes dos veces intencionalmente
- Ayuda a detectar problemas potenciales en tu código
- Verifica que tus componentes sean funciones puras


💡 Recomendación: Deja StrictMode activado en desarrollo. Te ayudará a escribir código más robusto.

Importante: React solo re-renderiza los componentes necesarios. Si tienes otros componentes que no dependen de currentPage, no se re-renderizarán.


**El flujo completo con estado**

Veamos el flujo completo paso a paso:


Montaje inicial (Primera carga)

1. React monta App
   ↓
2. console.log('🔵 App renderizado')
   ↓
3. useState(1) crea el estado currentPage = 1
   ↓
4. App retorna JSX incluyendo `<Pagination currentPage={1} />`
   ↓
5. React monta Pagination
   ↓
6. console.log('🟢 Pagination renderizado', { currentPage: 1 })
   ↓
7. Pagination retorna JSX con botones
   ↓
8. Todo se renderiza en pantalla


Cuando haces click (Actualización)

1. Usuario hace click en "Página 3"
   ↓
2. handlePageClick llama a onPageChange(3)
   ↓
3. handlePageChange llama a setCurrentPage(3)
   ↓
4. React detecta cambio de estado: 1 → 3
   ↓
5. React re-renderiza App
   ↓
6. console.log('🔵 App renderizado')
   ↓
7. App retorna JSX con `<Pagination currentPage={3} />`
   ↓
8. React detecta que Pagination recibió nueva prop
   ↓
9. React re-renderiza Pagination
   ↓
10. console.log('🟢 Pagination renderizado', { currentPage: 3 })
   ↓
11. Pagination retorna JSX con botón "3" activo
   ↓
12. React actualiza el DOM (solo lo que cambió)


**Lifting State Up (Elevar el estado)**

Este patrón se llama “Lifting State Up”

Antes: Cada componente tiene su propio estado aislado
```
function Pagination() {
  const [currentPage, setCurrentPage] = useState(1) // Estado local
  // ...
}

function JobListings() {
  const [currentPage, setCurrentPage] = useState(1) // Estado duplicado!
  // ...
}
```

Problema: Los dos componentes no están sincronizados.

Después: El estado vive en el ancestro común

```
function App() {
  const [currentPage, setCurrentPage] = useState(1) // Estado compartido

  return (
    <>
      <JobListings page={currentPage} />
      <Pagination currentPage={currentPage} onPageChange={setCurrentPage} />
    </>
  )
}

```

Ventajas:

- ✅ Una sola fuente de verdad
- ✅ Los componentes están sincronizados
- ✅ Más fácil de mantener
- ✅ Más fácil de depurar


Pregunta importante: ¿Por qué no poner el estado en Pagination?

Problemas:

- Duplicación: Si JobListings también necesita la página, tendrías dos estados separados
- Sincronización: ¿Qué pasa si el padre quiere cambiar la página desde fuera?
- Single Source of Truth: React recomienda una sola fuente de verdad para cada dato

**Solución correcta**
```
// ✅ Estado en App (correcto)
function App() {
  const [currentPage, setCurrentPage] = useState(1)

  return (
    <>
      {/* Ambos usan el mismo estado */}
      <JobListings page={currentPage} />
      <Pagination currentPage={currentPage} onPageChange={setCurrentPage} />
    </>
  )
}
```


**Componente controlado (recomendado)**

El valor está controlado por el padre mediante props:

Ventajas:

- ✅ El padre tiene control total
- ✅ Más predecible
- ✅ Más fácil de testear


**Componente no controlado**

El valor está controlado por el componente con estado interno:

```
// Pagination es un componente no controlado
function Pagination() {
  const [currentPage, setCurrentPage] = useState(1)
  // Maneja su propio estado
  // ...
}
```

Desventajas:

- ⚠️ El padre no tiene control
- ⚠️ Difícil sincronizar con otros componentes
- ⚠️ Más difícil de depurar


Versión simplificada

`<Pagination onPageChange={setCurrentPage} />`

¿Por qué funciona?

- setCurrentPage ya es una función que acepta un valor
- No necesitamos crear otra función que solo llame a setCurrentPage
- Ambas versiones son equivalentes

**Logs más informativos**

```
function App() {
  const [currentPage, setCurrentPage] = useState(1)

  console.log('🔵 App renderizado', {
    currentPage,
    timestamp: new Date().toLocaleTimeString(),
  })

  // ...
}


function Pagination({ currentPage = 1, totalPages = 5, onPageChange }) {
  console.log('🟢 Pagination renderizado', {
    currentPage,
    totalPages,
    timestamp: new Date().toLocaleTimeString(),
  })

  // ...
}

//Ahora veras

🔵 App renderizado { currentPage: 1, timestamp: '10:30:45' }
🟢 Pagination renderizado { currentPage: 1, totalPages: 5, timestamp: '10:30:45' }
```

Optimización: Evitar renderizados innecesarios

Si totalPages nunca cambia, podemos hacer que Pagination solo se re-renderice cuando currentPage cambia:

```
import { memo } from 'react'

const Pagination = memo(function Pagination({ currentPage, totalPages, onPageChange }) {
  console.log('🟢 Pagination renderizado', { currentPage })

  // ... resto del código
})

export default Pagination

```


memo:

- Memoriza el resultado del componente
- Solo re-renderiza si las props cambiaron
- Optimización de rendimiento


💡 Nota: No abuses de memo. Úsalo solo cuando tengas problemas de rendimiento reales.


**Patrón completo: Estado → Props → Callback**

Este es el patrón fundamental de React:
```
function App() {
  // 1. Estado vive en el padre
  const [currentPage, setCurrentPage] = useState(1)

  return (
    <Pagination
      // 2. Estado se pasa como prop
      currentPage={currentPage}
      // 3. Setter se pasa como callback
      onPageChange={setCurrentPage}
    />
  )
}

function Pagination({ currentPage, onPageChange }) {
  // 4. Hijo recibe el estado como prop
  // 5. Hijo llama al callback para actualizar
  return <button onClick={() => onPageChange(2)}>Ir a página 2</button>
}
```


**¡Resumiendo que es gerundio!**
En esta clase has aprendido:

- 📊 useState en padre - Crear estado en el componente padre
- ⬇️ Pasar estado como prop - El hijo recibe el estado actualizado
- 🔄 Lifting State Up - Elevar el estado al ancestro común
- 🎭 StrictMode - Renderiza dos veces en desarrollo (es normal)
- 📝 console.log - Observar cuándo se renderiza cada componente
- 🔁 Flujo completo - Estado → Props → Callback → Actualización
- 🎛️ Componentes controlados - El padre controla el valor
- ⚡ Renderizados - React solo actualiza lo que cambió
- 🎯 Single Source of Truth - Una sola fuente de verdad para cada dato


**Keys y Renderizado de Listas**

En esta clase aprenderemos a renderizar listas de datos dinámicamente usando .map(), y entenderemos por qué React necesita que cada elemento tenga una key única.


**El problema: Componentes repetidos manualmente**

Problemas:

- 📝 Repetitivo - Copiar y pegar el mismo HTML
- 🔢 No escala - ¿Y si tienes 100 trabajos?
- 📊 Datos hardcodeados - Los datos están mezclados con la UI
- 🔄 Difícil de actualizar - Cambiar algo requiere tocar múltiples lugares

**Creando el componente JobCard**

```
// src/components/JobCard.jsx
export function JobCard({ job }) {
  return (
    <article
      className="job-listing-card"
      data-modalidad={job.data.modalidad}
      data-nivel={job.data.nivel}
      data-technology={job.data.technology}
    >
      <div>
        <h3>{job.titulo}</h3>
        <small>
          {job.empresa} | {job.ubicacion}
        </small>
        <p>{job.descripcion}</p>
      </div>
      <button>Aplicar</button>
    </article>
  )
}
```

Puntos clave:

- Recibe job como prop
- Accede a las propiedades del objeto: job.title, job.company, etc.

**Renderizando la lista con .map()**

```
// src/components/JobListings.jsx
import { JobCard } from './JobCard'
import jobsData from './data/jobs.json'

export function JobListings() {
  return (
    <div className="jobs-grid">
      {jobsData.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}
```

¿Por qué necesitamos la key?

La prop key es obligatoria cuando renderizas listas. Sin ella, verás este warning:

- ⚠️ Warning: Each child in a list should have a unique "key" prop.

**¿Qué es la key?**

La key es un identificador único que ayuda a React a identificar qué elementos cambiaron, se agregaron o se eliminaron.

```
{
  jobs.map((job) => <JobCard key={job.id} job={job} />)
}
//                           ↑
//  
```

**¿Por qué React necesita keys?**
React necesita saber qué elemento es cuál cuando la lista cambia.

Sin keys: React no sabe qué cambió

```
// Renderizado inicial
[
  <JobCard />,  // Frontend Developer
  <JobCard />,  // Backend Developer
  <JobCard />,  // Full Stack Developer
]

// Agregas uno al inicio
[
  <JobCard />,  // 🆕 DevOps Engineer
  <JobCard />,  // Frontend Developer
  <JobCard />,  // Backend Developer
  <JobCard />,  // Full Stack Developer
]

// React piensa: "¿Todos cambiaron? Re-renderizo todos" 🐌
```

**Con keys: React sabe exactamente qué cambió**

```
// Renderizado inicial
[
  <JobCard key={1} />,  // Frontend Developer
  <JobCard key={2} />,  // Backend Developer
  <JobCard key={3} />,  // Full Stack Developer
]

// Agregas uno al inicio
[
  <JobCard key={4} />,  // 🆕 DevOps Engineer (NUEVO)
  <JobCard key={1} />,  // Frontend Developer (mismo)
  <JobCard key={2} />,  // Backend Developer (mismo)
  <JobCard key={3} />,  // Full Stack Developer (mismo)
]

// React piensa: "Solo key={4} es nuevo, solo renderizo ese" ⚡
```


**Reglas de las keys**

1. Deben ser únicas entre hermanos

2. Deben ser estables
La key no debería cambiar entre renderizados:

3. Preferiblemente, usa IDs del dato

**¿Cuándo usar índices como keys?**

Los índices del array (index) solo son seguros cuando:

- ✅ La lista nunca se reordena
- ✅ La lista nunca cambia (no se agregan/eliminan items)
- ✅ Los items no tienen un ID único

Problema con índices: Ejemplo visual

```
// Lista inicial
;[
  { id: 'a', text: 'Tarea A', completed: false },
  { id: 'b', text: 'Tarea B', completed: true },
  { id: 'c', text: 'Tarea C', completed: false },
]
```


// React piensa: "key={0} cambió de 'Tarea A' a 'Tarea B'"
// Puede causar bugs en el estado o animaciones

Con IDs como key:

// React piensa: "key='a' se eliminó, las demás siguen igual"
// Todo funciona correctamente


**Lo que hemos visto en esta clase**
- 🗂️ Importar JSON - Cargar datos desde archivos externos
- 🧩 Componente JobCard - Mostrar un trabajo individual
- 📋 Componente JobListings - Renderizar lista de trabajos
- 🔄 .map() - Transformar array de datos en array de componentes
- 🔑 Key obligatoria - React necesita identificar elementos únicos
- 🎯 Keys únicas y estables - Usar IDs en lugar de índices
- ⚠️ Problema con índices - Por qué no usar index en listas dinámicas
- 📊 Flujo de datos - JSON → JobListings → JobCard
- 🎭 Renderizado condicional - Mostrar mensaje si lista está vacía


**Terminando la paginación**

Moviendo la importación de datos a App.jsx

Problema: Si los datos están dentro de JobListings, no podemos filtrarlos, paginarlos ni manipularlos desde App.jsx.

Solución: Mover la importación de los datos a App.jsx y pasarlos como prop a JobListings:


Ahora (datos en App):

- ✅ Tenemos control total sobre los datos
- ✅ Podemos aplicar paginación
- ✅ Podemos aplicar filtros
- ✅ Podemos pasar los datos a múltiples componentes


Definimos una constante con el número de resultados que queremos mostrar por página. Usar una constante nos permite:

- ✅ Cambiar fácilmente - Solo modificamos un valor
- ✅ Legibilidad - El código es más claro
- ✅ Evitar valores mágicos - No usamos 5 directamente en varias partes

Entendiendo Math.ceil()
Math.ceil() redondea hacia arriba al número entero más cercano:

**¿Qué hace Array.slice()?**

slice() extrae una porción del array sin modificar el array original:

`array.slice(inicio, fin)`

Importante: slice() no muta el array original:

Calculando los índices para cada página

```
const pagedResults = jobsData.slice(
  (currentPage - 1) * RESULTS_PER_PAGE, // (2-1)*5 = 5 // --> // Pag:1 Índices 0, 1, 2, 3, 4 (5 elementos), // Pag:2 Índices 5, 6, 7, 8, 9 (5 elementos)
  currentPage * RESULTS_PER_PAGE // 2*5 = 10
)
```

Por tanto cuando se hace click en los botones de la paginación

```
// Usuario hace clic en el botón "3"
// Se ejecuta:
handlePageChange(3)
// Que llama a:
setCurrentPage(3)
```

React re-renderiza

```
// currentPage ahora es 3
const pagedResults = jobsData.slice(
  (3 - 1) * 5, // 10
  3 * 5 // 15
)
// pagedResults = [trabajo11, trabajo12, trabajo13, trabajo14, trabajo15]

// Se renderiza de nuevo con los nuevos datos
<JobListings jobs={pagedResults} />
// Muestra los trabajos 11-15

<Pagination currentPage={3} totalPages={5} onPageChange={handlePageChange} />
// Muestra: [<] 1 2 *3* 4 5 [>]
//                 ↑
//            página activa
```


Ventajas de esta implementación

- ✅ Separación de responsabilidades
- ✅ Reutilizable
- ✅ Eficiente
Solo renderizamos los trabajos necesarios
slice() no muta el array original
No cargamos todos los trabajos de golpe

**Lo que hemos visto en esta clase**
- 📊 Paginación completa - Cálculo de páginas y corte de datos
- 🔢 Math.ceil() - Redondear hacia arriba para páginas totales
- 🔍 Math.floor(), Math.round(), Math.ceil() - Diferencias entre las funciones de redondeo
- ✂️ Array.slice() - Extraer porción de array sin mutar
- 🧮 Cálculo de índices - Fórmula: (page-1) * size y page * size
- 📈 Flujo completo - De datos a renderizado y actualización
- ⚡ Optimización - Solo renderizar datos necesarios
- 🎯 Separación de responsabilidades - Cada componente hace una cosa


## **CSS Modules**

 En esta clase aprenderemos a usar CSS Modules, una técnica que nos permite escribir **CSS con ámbito local** para cada componente, evitando conflictos de nombres.


El problema con CSS global

```
/* styles.css */
.button {
  background-color: blue;
  color: white;
}

/* otro-archivo.css */
.button {
  background-color: red; /* ⚠️ Sobreescribe el anterior */
  font-size: 20px;
}
```


Problemas:

- ❌ Colisiones de nombres - Dos clases .button se pisan entre sí
- ❌ Difícil de mantener - No sabes dónde se usa cada clase
- ❌ Miedo a romper algo - Cambiar un estilo puede afectar otros componentes
- ❌ No hay encapsulación - Los estilos de un componente afectan a otros


¿Qué son los CSS Modules?

Los CSS Modules son archivos CSS normales pero con una convención especial: el nombre del archivo termina en `.module.css.`

Característica principal: Las clases CSS tienen ámbito local automáticamente. React (Vite/Webpack) las transforma para que sean únicas.

**Creando el CSS Module para Pagination**

1. Crear el archivo Pagination.module.css
Creamos el archivo junto al componente:

```
src/
  components/
    Pagination.jsx
    Pagination.module.css  ← Nuevo archivo
```

Convención de nombres:

El archivo debe llamarse igual que el componente
Debe tener la extensión .module.css
Se coloca en la misma carpeta que el componente

2. Escribir los estilos



3. Importar y usar el CSS Module
Ahora importamos el CSS Module en nuestro componente:


¿Cómo funcionan los CSS Modules?
Cuando importas un CSS Module, React (Vite/Webpack) transforma los nombres de las clases para hacerlos únicos:

Código que escribes

```
import styles from './Pagination.module.css'
;<nav className={styles.pagination}>
  <a className={styles.isActive}>1</a>
</nav>
```

Lo que se importa

```
styles = {
  pagination: 'Pagination_pagination__a1b2c',
  isActive: 'Pagination_isActive__d3e4f',
}


HTML Generado en el navegador
<nav class="Pagination_pagination__a1b2c">
  <a class="Pagination_isActive__d3e4f">1</a>
</nav>
```

El nombre generado sigue este patrón --> `[Componente]_[clase-original]__[hash-único]`


Comparación: CSS Global vs CSS Modules

CSS Global

```
/* Pagination.css */
.pagination {
  display: flex;
}

.isActive {
  background-color: blue;
}
```

```
// Pagination.jsx
import './Pagination.css'

function Pagination() {
  return (
    <nav className="pagination">
      <a className="isActive">1</a>
    </nav>
  )
}
```

Problemas:

- ⚠️ Si otro componente usa .isActive, pueden colisionar
- ⚠️ Los estilos están disponibles globalmente
- ⚠️ No sabes qué componente usa cada clase


**CSS Modules**

```
/* Pagination.module.css */
.pagination {
  display: flex;
}

.isActive {
  background-color: blue;
}
```

```
// Pagination.jsx
import styles from './Pagination.module.css'

function Pagination() {
  return (
    <nav className={styles.pagination}>
      <a className={styles.isActive}>1</a>
    </nav>
  )
}
```


Ventajas:

- ✅ No hay colisiones: .isActive es único para este componente
- ✅ Los estilos están encapsulados
- ✅ Autocompletado en el editor (puedes ver styles.)
- ✅ Error si usas una clase que no existe

**Ventajas de los CSS Modules**

1. ✅ Sin colisiones de nombres
2. ✅ Encapsulación y mantenibilidad
Los estilos están junto al componente:
- Fácil de encontrar los estilos de un componente
- Si borras el componente, borras sus estilos
- Cambiar un estilo no afecta otros componentes

3. ✅ Autocompletado y detección de errores
Tu editor puede autocompletar las clases:

4. ✅ Eliminación automática de CSS no usado
Las herramientas de build pueden detectar qué clases se usan: --> // Si nunca usas styles.isActive, puede ser eliminado del bundle

5. ✅ Convive con CSS global

```
import styles from './Pagination.module.css'
import './global.css'

/*
<nav className={`${styles.pagination} container`}>
                        ↑ CSS Module     ↑ CSS global
</nav>
*/

```

Aplicando múltiples clases

Opción 1: Template literals
`<a className={`${styles.link} ${styles.active}`}>Link</a>`

Opción 2: Condicionales
`<a className={currentPage === page ? styles.isActive : ''}>{page}</a>`

Opción 3: Combinar módulo y global

```
<nav className={`${styles.pagination} container`}>
  {/*      ↑ CSS Module        ↑ CSS global */}
</nav>
```

Opción 4: Array + join (más legible)
`<a className={[styles.link, isActive && styles.active].filter(Boolean).join(' ')}>Link</a>`

Opción 5: Librería classnames
```
import classNames from 'classnames'

// <a className={classNames(styles.link, { [styles.active]: isActive })}>Link</a>
```

Cuándo usar CSS Modules vs CSS global
Usa CSS Modules para:
- ✅ Estilos de componentes específicos
- ✅ Componentes reutilizables (Button, Card, Modal)
- ✅ Cuando quieres evitar colisiones
- ✅ Proyectos medianos/grandes

Usa CSS global para:
- ✅ Reset CSS / Normalize
- ✅ Variables globales (:root)
- ✅ Estilos del body, html
- ✅ Utilidades genéricas (.container, .text-center)
- ✅ Fuentes y tipografía base


Errores comunes

- ❌ Olvidar .module.css
- ❌ Usar nombres con guiones
- ❌ Tratar de usar clases globalmente

**Escapando al ámbito global: :global()**
A veces necesitas estilos globales dentro de un CSS Module:

```
/* Pagination.module.css */
.pagination {
  /* Este estilo es local */
  display: flex;
}

/* Este estilo será global */
:global(.container) {
  max-width: 1200px;
  margin: 0 auto;
}

/* Afecta a todos los enlaces globalmente */
:global(a) {
  color: blue;
}
```

Uso común: Estilos para librerías externas que inyectan HTML:

**Lo que hemos visto en esta clase**
- 📦 CSS Modules - CSS con ámbito local para componentes
- 🏷️ Convención .module.css - Cómo nombrar los archivos
- 🔒 Encapsulación - Evitar colisiones de nombres
- 🎯 Import y uso - import styles from './Pagination.module.css'
- 🔧 Cómo funcionan - Transformación de nombres a clases únicas
- ✨ Ventajas - Autocompletado, mantenibilidad, sin colisiones
- 🌐 Global vs Modules - Cuándo usar cada uno
- 🎭 :global() - Escapar al ámbito global cuando sea necesario


## **Hook useId()**

En esta clase vamos a mejorar nuestro componente de formulario de búsqueda. Aprenderemos a manejar el evento submit y a usar el hook useId() para generar identificadores únicos que eviten colisiones en nuestros elementos HTML.


Puntos clave:

- onSubmit={handleSubmit} - Ejecuta la función cuando se envía el formulario
- e.preventDefault() - Evita que el formulario recargue la página (comportamiento por defecto)
- console.log() - Para verificar que el evento se está ejecutando


¿Qué es e.preventDefault()?
Cuando un formulario se envía, el navegador por defecto:

- Recarga la página
- Envía los datos a la URL especificada en action
- Pierde todo el estado de React


Tipos de botones:

```
<button type="submit">Buscar</button>
// ✅ Envía el formulario (ejecuta onSubmit)

<button type="button">Cancelar</button>
// ✅ No envía el formulario (solo ejecuta onClick)

<button type="reset">Limpiar</button>
// ✅ Resetea el formulario a sus valores iniciales

<button>Buscar</button>
// ⚠️ Por defecto es type="submit" dentro de un <form>
```

**El problema con IDs manuales**

Actualmente, nuestros IDs están hardcodeados:

```
<label htmlFor="filter-location">Ubicación</label>
<select name="location" id="filter-location">
  {/* ... */}
</select>

<label htmlFor="filter-experience-level">Nivel de experiencia</label>
<select name="experience-level" id="filter-experience-level">
  {/* ... */}
</select>
```

**¿Qué problema hay con esto?**

Problema 1: Colisiones de IDs

```
function App() {
  return (
    <>
      <SearchForm />
      <SearchForm />
    </>
  )
}

//Se ve así
<label htmlFor="filter-location">Ubicación</label>
<select name="location" id="filter-location">
  {/* ... */}
</select>

<label htmlFor="filter-experience-level">Nivel de experiencia</label>
<select name="experience-level" id="filter-experience-level">
  {/* ... */}
</select>
```

Consecuencias:

- ❌ HTML inválido (los IDs deben ser únicos)
- ❌ Al hacer clic en un label, puede enfocarse el elemento incorrecto
- ❌ Problemas con lectores de pantalla (accesibilidad)
- ❌ Errores en herramientas de testing


Problema 2: Difícil de mantener
Si necesitas cambiar el ID, debes actualizarlo en varios lugares:


**La solución: useId()**

React 18 introdujo el hook useId() que genera IDs únicos automáticamente:

```
import { useId } from 'react'

export function SearchForm() {
  const locationId = useId()
  const experienceId = useId()
...


<label htmlFor={locationId}
 <label htmlFor={experienceId}

```


Cambios realizados:

- Importamos useId de React
- Llamamos useId() para cada campo que necesita un ID
- Usamos los IDs generados en htmlFor y id

Nota sobre el atributo name
También podríamos usar useId() para los atributos name en lugar de usar strings hardcodeados:

```
 <label htmlFor={locationId}>Ubicación</label>
 <select name={locationId} id={locationId}>

 <label htmlFor={experienceId}>Nivel de experiencia</label>
 <select name={experienceId} id={experienceId}>
```

**Ventajas de usar useId() para name:**

- ✅ Sin magic strings - No hay valores hardcodeados como "location" o "experience-level"
- ✅ Consistencia - El mismo valor para id y name
- ✅ Refactor seguro - No hay que buscar y reemplazar strings en múltiples lugares


**Cuándo usarlo:**

- ✅ Si los datos son solo para React (filtrado en cliente)
- ✅ Si procesas el formulario con JavaScript (no envías a servidor)


**¿Qué genera useId() en el DOM?**

Características del ID generado:

- :r0:, :r1:, :r2:, etc.
- Formato: :r[número]:
- Los dos puntos (:) son válidos en HTML5
- Únicos en toda la aplicación
- Estables durante el ciclo de vida del componente

¿Por qué este formato?
El formato :r0: es:

- Corto - Reduce el tamaño del HTML
- Único - Garantiza que no haya colisiones
- Estable - No cambia entre renderizados
- Compatible con SSR - Funciona en Server-Side Rendering


**¿Cómo funciona useId()?**

```
const id1 = useId() // ":r0:"
const id2 = useId() // ":r1:"
const id3 = useId() // ":r2:"
```

Características importantes:

1. Único por componente y renderizado

```
function MyComponent() {
  const id1 = useId() // ":r0:"
  const id2 = useId() // ":r1:"

  // Siempre son diferentes entre sí
  console.log(id1 === id2) // false
}
```

2. Estable entre renderizados

```
function MyComponent() {
  const id = useId() // ":r0:"
  const [count, setCount] = useState(0)

  // Aunque el componente se re-renderice, el ID no cambia
  return <div id={id}>Count: {count}</div>
}
```

3. Único entre instancias
```
function App() {
  return (
    <>
      <SearchForm /> {/* locationId: ":r0:", experienceId: ":r1:" */}
      <SearchForm /> {/* locationId: ":r2:", experienceId: ":r3:" */}
    </>
  )
}
```

**Comparación: ID manual vs useId()**

*ID Manual (❌ Problemático)*

Problemas:

- ❌ IDs duplicados si usas el componente múltiples veces
- ❌ HTML inválido
- ❌ Bugs difíciles de detectar
- ❌ Problemas de accesibilidad

useId() (✅ Correcto)


Ventajas:

- ✅ IDs únicos automáticamente
- ✅ HTML válido siempre
- ✅ Sin colisiones
- ✅ Compatible con SSR
- ✅ Accesible por defecto


 **Casos de uso de useId()**

 1. Labels y inputs

```
function TextField({ label }) {
  const id = useId()

  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" />
    </>
  )
}
```

2. ARIA attributes

```
function Tooltip({ children, tip }) {
  const id = useId()

  return (
    <>
      <div aria-describedby={id}>{children}</div>
      <div role="tooltip" id={id}>
        {tip}
      </div>
    </>
  )
}
```

3. Múltiples IDs relacionados

```
function FormField({ label }) {
  const id = useId()

  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="text" aria-describedby={`${id}-help`} />
      <small id={`${id}-help`}>Texto de ayuda</small>
    </>
  )
}
```

Nota: Puedes concatenar strings al ID generado:

```
const baseId = useId() // ":r0:"
const inputId = `${baseId}-input` // ":r0:-input"
const helpId = `${baseId}-help` // ":r0:-help"
```


**Reglas de useId()**

✅ Puedes:

```
// Llamar useId() en el nivel superior del componente
function MyComponent() {
  const id = useId()
  return <div id={id}>...</div>
}

// Llamarlo múltiples veces
function MyComponent() {
  const id1 = useId()
  const id2 = useId()
  const id3 = useId()
  // ...
}

// Concatenar strings al ID
const id = useId()
const inputId = `${id}-input`
const errorId = `${id}-error`

```

❌ No puedes:

```
// ❌ No usar para keys en listas
{
  items.map((item) => <div key={useId()}>{item}</div>)
}
// Usa el ID del item en su lugar:
{
  items.map((item) => <div key={item.id}>{item}</div>)
}

// ❌ No llamar dentro de condiciones
if (condition) {
  const id = useId() // ❌ Error!
}

// ❌ No llamar dentro de loops
for (let i = 0; i < 3; i++) {
  const id = useId() // ❌ Error!
}

// ❌ No llamar dentro de callbacks
const handleClick = () => {
  const id = useId() // ❌ Error!
}

```

**Regla general:** useId() debe llamarse en el nivel superior del componente (como todos los hooks).


**Diferencia entre useId() y otros hooks**

**useId() vs useState()**

- useState() es para datos que cambian. useId() es para identificadores que nunca cambian.
- useRef() es para referencias a elementos DOM. useId() es específicamente para generar IDs únicos.


**useId() vs Math.random()**

Math.random() genera valores diferentes en cada renderizado. useId() es estable.


**Lo que hemos visto en esta clase**
- 📝 handleSubmit - Manejar el evento submit del formulario
- ⛔ e.preventDefault() - Evitar la recarga de página
- 🔘 Botón submit - Tipos de botones en formularios
- 🆔 Problema con IDs manuales - Colisiones y duplicados
- 🎣 Hook useId() - Generar IDs únicos automáticamente
- 🔍 IDs generados - Formato :r0:, :r1:, etc.
- ✅ Ventajas de useId() - Único, estable, compatible con SSR
- 🎯 Casos de uso - Labels, ARIA attributes, formularios
- 📏 Reglas de useId() - Llamar en el nivel superior del componente
- 🔄 Diferencias - useId vs useState, useRef, Math.random


**Gestión de Formularios y Filtros**

**Capturando los datos del formulario con FormData**

Vamos a mejorar nuestro handleSubmit para capturar los valores del formulario:

**Puntos clave**
- Creamos un useId() para cada campo del formulario
- Usamos esos IDs como valores para name e id
- En el handleSubmit, usamos FormData para obtener los valores


**¿Qué es FormData?**

FormData es una API nativa del navegador que permite acceder fácilmente a los datos de un formulario.

**Obtener valores con .get()**

```
const formData = new FormData(event.target)

// Obtener el valor de un campo por su atributo "name"
const value = formData.get('nombre-del-campo')
```

Ventajas de FormData
- ✅ Simple - Una línea de código para acceder al formulario
- ✅ Nativo - No necesitas librerías externas
- ✅ Funciona con cualquier input - text, select, checkbox, radio, file, etc.
- ✅ No necesitas estado - Los valores están en el DOM



**Levantando el estado al padre**

Los filtros deben estar en el componente App porque:

- App tiene los datos de trabajos (jobsData)
- App necesita filtrar los trabajos antes de paginarlos
- Múltiples componentes pueden necesitar acceder a los filtros


Paso 1: Añadir estado en App.jsx

```
// src/App.jsx
function App() {
  const [filters, setFilters] = useState({
    technology: '',
    location: '',
    experienceLevel: '',
  })
  const [currentPage, setCurrentPage] = useState(1)

  // Por ahora solo log
  const handleSearch = (newFilters) => {
    console.log('Filtros recibidos:', newFilters)
  }

  /* ... resto del código */
}

export default App
```


Estados añadidos:

- filters - Filtros de los selects (technology, location, experienceLevel)
- textToFilter - Texto del input de búsqueda (filtro en tiempo real)
- currentPage - Página actual (ya lo teníamos)


Paso 2: Pasar onSearch a SearchForm

```
// src/components/SearchForm.jsx
export function SearchForm({ onSearch }) {
  // ... useId's

  const handleSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.target)

    const filters = {
      search: formData.get(idText),
      technology: formData.get(idTechnology),
      location: formData.get(idLocation),
      experienceLevel: formData.get(idExperienceLevel),
    }

    // Llamar a la función del padre
    onSearch(filters)
  }

  // ... return
}
```

Flujos de datos

```
Usuario hace submit
       ↓
handleSubmit captura valores con FormData
       ↓
onSearch(filters) llama a la función del padre
       ↓
App recibe los filtros y actualiza el estado
```

Ahora vamos a filtrar los trabajos antes de paginarlos:


**Filtrando los trabajos**

**Orden de operaciones:**

jobsData (todos los trabajos)
    ↓
1. Filtrar por technology, location, experienceLevel
    ↓
jobsFilteredByFilters
    ↓
    ↓
2. Calcular páginas totales
    ↓
3. Aplicar paginación
    ↓
pagedResults (solo los trabajos de la página actual)


**Entendiendo el filtro por selects**

```
const jobsFilteredByFilters = jobsData.filter((job) => {
  return (
    (filters.technology === '' || job.data.technology === filters.technology) &&
    (filters.location === '' || job.data.modalidad === filters.location) &&
    (filters.experienceLevel === '' || job.data.nivel === filters.experienceLevel)
  )
})
```


**Filtro de texto en tiempo real**

Ver bien este ejemplo en los documentos

**Flujo del filtro en tiempo real:**

Usuario escribe en el input
       ↓
onChange dispara handleChangeText
       ↓
onChangeText(value) llama a la función del padre
       ↓
App actualiza textToFilter con setTextToFilter
       ↓
jobsWithTextFilter se recalcula automáticamente
       ↓
Los trabajos filtrados se muestran inmediatamente



**Orden completo de estados y filtrado**
```

function App() {
  // 1. Estados
  const [filters, setFilters] = useState({
    technology: '',
    location: '',
    experienceLevel: '',
  })
  const [textToFilter, setTextToFilter] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  // 2. Handlers
  const handleSearch = (newFilters) => {
    setFilters({
      technology: newFilters.technology,
      location: newFilters.location,
      experienceLevel: newFilters.experienceLevel,
    })
    setTextToFilter(newFilters.search)
  }

  const handleChangeText = (text) => {
    setTextToFilter(text)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  // 3. Filtrado en cascada
  // Paso 1: Filtrar por selects
  const jobsFilteredByFilters = jobsData.filter((job) => {
    return (
      (filters.technology === '' || job.data.technology === filters.technology) &&
      (filters.location === '' || job.data.modalidad === filters.location) &&
      (filters.experienceLevel === '' || job.data.nivel === filters.experienceLevel)
    )
  })

  // Paso 2: Filtrar por texto
  const jobsWithTextFilter =
    textToFilter === ''
      ? jobsFilteredByFilters
      : jobsFilteredByFilters.filter((job) => {
          return job.titulo.toLowerCase().includes(textToFilter.toLowerCase())
        })

  // 4. Paginación
  const totalPages = Math.ceil(jobsWithTextFilter.length / RESULTS_PER_PAGE)

  const pagedResults = jobsWithTextFilter.slice(
    (currentPage - 1) * RESULTS_PER_PAGE,
    currentPage * RESULTS_PER_PAGE
  )

  // 5. Render
  return (
    <>
      <Header />
      <main>
        <SearchForm onSearch={handleSearch} onChangeText={handleChangeText} />
        <JobListings jobs={pagedResults} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </main>
      <Footer />
    </>
  )
}
```

Diagrama del flujo de datos

╔════════════════════════════════════╗
║         Estados en App             ║
║  - filters (technology, location)  ║
║  - textToFilter                    ║
║  - currentPage                     ║
╚════════════════════════════════════╝
              ↓
╔════════════════════════════════════╗
║         jobsData (todos)           ║
╚════════════════════════════════════╝
              ↓
       Filtro 1: Selects
              ↓
╔════════════════════════════════════╗
║      jobsFilteredByFilters         ║
╚════════════════════════════════════╝
              ↓
       Filtro 2: Texto
              ↓
╔════════════════════════════════════╗
║       jobsWithTextFilter           ║
╚════════════════════════════════════╝
              ↓
      Calcular totalPages
              ↓
        Aplicar slice()
              ↓
╔════════════════════════════════════╗
║         pagedResults               ║
║      (5 trabajos máximo)           ║
╚════════════════════════════════════╝
              ↓
    ┌─────────────────┐
    │   JobListings   │
    │  Renderiza los  │
    │  5 trabajos     │
    └─────────────────┘


**Diferencia entre submit y onChange**

Submit (botón “Buscar”)

- Se ejecuta al hacer clic en “Buscar”
- Se ejecuta al presionar Enter en cualquier input
- Actualiza todos los filtros a la vez
- Útil para filtros que no necesitan actualizarse constantemente


onChange (tiempo real)

`<input type="text" onChange={handleChangeText} />`

- Se ejecuta cada vez que cambia el valor
- Actualiza en tiempo real mientras escribes
- Útil para búsquedas de texto donde quieres ver resultados inmediatamente


Ventajas de esta arquitectura

1. ✅ Estado centralizado

App (tiene todos los estados)
 ↓
 ├─→ SearchForm (recibe onSearch y onChangeText)
 ├─→ JobListings (recibe trabajos ya filtrados)
 └─→ Pagination (recibe totalPages calculadas)

- El estado está en un solo lugar
- Fácil de debuggear
- Los componentes hijos son más simples


2. ✅ Componentes reutilizables

```
// SearchForm solo se preocupa de capturar datos
<SearchForm onSearch={handleSearch} onChangeText={handleChangeText} />

// JobListings solo se preocupa de renderizar
<JobListings jobs={pagedResults} />

// Pagination solo se preocupa de la navegación
<Pagination currentPage={currentPage} totalPages={totalPages} />
```

3. ✅ Filtrado en cascada

Datos → Filtro 1 → Filtro 2 → Paginación → Render

- Cada paso procesa el resultado del anterior
- Fácil de añadir más filtros
- Fácil de cambiar el orden

4. ✅ Reactividad automática

Cuando cambias cualquier estado, React automáticamente:

- Recalcula jobsFilteredByFilters
- Recalcula jobsWithTextFilter
- Recalcula totalPages
- Recalcula pagedResults
- Re-renderiza JobListings y Pagination


**Lo que hemos visto en esta clase**
- 📝 FormData - API nativa para acceder a datos de formularios
- 🔄 Levantar estado - Mover el estado al componente padre
- 🎯 Props de callback - Pasar funciones a componentes hijos
- 🔍 Filtrado en cascada - Aplicar múltiples filtros secuencialmente
- ⚡ Filtro en tiempo real - Con onChange para búsqueda instantánea
- 📊 Orden de operaciones - Filtrar primero, paginar después
- 🏗️ Arquitectura limpia - Estado centralizado, componentes reutilizables
- 🎨 Flujo de datos - De padre a hijo con props, de hijo a padre con callbacks


**Ejercicios Formularios y Eventos**

En esta clase vamos a practicar todo lo que hemos aprendido sobre gestión de formularios, filtros y eventos en React

**Objetivo de los ejercicios**
Los ejercicios de esta clase se centran en mejorar la experiencia de usuario del formulario de búsqueda:

- Implementar el resto de filtros - Añadir filtros adicionales que aún no hemos implementado
- Usar onFocus y onBlur - Mejorar la UX con feedback visual al interactuar con los inputs
- Pasar eventos a tiempo real o usar submit - Decidir qué filtros se aplican instantáneamente y cuáles al hacer submit


**Ejercicio 1: Implementar el resto de filtros**
En la clase anterior implementamos filtros básicos, pero aún nos faltan algunos. Vamos a completar todos los filtros disponibles en el formulario.

Filtros a implementar
Si tu formulario tiene estos campos pero no están funcionando todavía, es hora de implementarlos:

1. Filtro por tecnología

```
// src/App.jsx
const jobsFilteredByFilters = jobsData.filter((job) => {
  return (
    (filters.technology === '' || job.data.technology === filters.technology) &&
    (filters.location === '' || job.data.modalidad === filters.location) &&
    (filters.experienceLevel === '' || job.data.nivel === filters.experienceLevel)
  )
})
```


Si aún no lo tienes implementado:

- Añade un select con las tecnologías disponibles (React, Node, Python, etc.)
- Asegúrate de que el campo tenga un name con useId()
- Captura el valor en handleSubmit con FormData
- Añade la tecnología al estado filters

2. Filtro por salario

```
// src/components/SearchForm.jsx
const idSalary = useId()

return (
  <form className="search-form" onSubmit={handleSubmit}>
    {/* ... otros campos ... */}

    <div className="form-group">
      <label htmlFor={idSalary}>Salario mínimo</label>
      <input type="number" name={idSalary} id={idSalary} placeholder="30000" min="0" step="1000" />
    </div>

    <button type="submit">Buscar</button>
  </form>
)
```


3. Filtro por tipo de contrato

```
// src/components/SearchForm.jsx
const idContractType = useId()

<div className="form-group">
  <label htmlFor={idContractType}>Tipo de contrato</label>
  <select name={idContractType} id={idContractType}>
    <option value="">Todos</option>
    <option value="full-time">Full Time</option>
    <option value="part-time">Part Time</option>
    <option value="freelance">Freelance</option>
    <option value="internship">Prácticas</option>
  </select>
</div>
```


**Checklist del Ejercicio 1**
 - Todos los selects del formulario tienen su filtro correspondiente
 - Los filtros se capturan correctamente con FormData
 - El estado filters en App.jsx incluye todos los campos
 - La función jobsFilteredByFilters aplica todos los filtros correctamente
 - Los resultados se filtran correctamente cuando cambias cada select


Ejercicio 2: Usar onFocus y onBlur

Los eventos onFocus y onBlur mejoran la experiencia de usuario dando feedback visual cuando el usuario interactúa con los campos del formulario.

¿Qué son onFocus y onBlur?

onFocus - Se ejecuta cuando el usuario hace clic en el input (o usa Tab para llegar a él)
onBlur - Se ejecuta cuando el usuario sale del input (hace clic fuera o presiona Tab)

Implementación con estado local
Vamos a añadir un borde de color cuando un campo está activo:


**Checklist del Ejercicio 2**
 - Los inputs tienen eventos onFocus y onBlur
 - Hay estado local para saber qué campo está activo
 - Los campos activos muestran feedback visual (borde de color, outline, etc.)
 - Opcionalmente: Muestra hints o mensajes de ayuda cuando un campo está activo
 - El feedback visual se elimina cuando el usuario sale del campo



Ejercicio 3: Pasar eventos a tiempo real o usar submit

Opción A: Todo en tiempo real (onChange)
Opción B: Solo submit (onSubmit)

Opción C: Híbrido, una parte con change, y otra parte con submit. 


Checklist del Ejercicio 3
 - Has decidido qué filtros van en tiempo real y cuáles con submit
 - El input de búsqueda de texto funciona en tiempo real (onChange)
 - Los selects se aplican al hacer submit del formulario
 - Cuando cambias filtros, la página se resetea a 1
 - El botón de submit dice algo descriptivo como “Aplicar filtros” o “Buscar”
 - La UX es fluida y los filtros funcionan como esperas


**Desafío extra: Botón de limpiar filtros**
Añade un botón para limpiar todos los filtros y volver al estado inicial:

**Desafío extra 2: Contador de resultados**
Muestra cuántos trabajos se encontraron con los filtros actuales:

**Lo que has practicado en estos ejercicios**
- 🎯 Implementar filtros completos - Todos los campos del formulario filtran correctamente
- 👁️ Eventos onFocus y onBlur - Feedback visual al interactuar con inputs
- ⚡ Estrategias de filtrado - Tiempo real vs submit, y enfoque híbrido
- 🔄 Reset de página - Volver a página 1 al cambiar filtros
- 🧹 Limpiar filtros - Botón para resetear todos los filtros
- 📊 Contador de resultados - Mostrar cuántos trabajos se encontraron
- 🎨 UX mejorada - Hints, feedback visual y mejor usabilidad


**Recap de conceptos clave**

FormData

```
const formData = new FormData(event.target)
const value = formData.get('field-name')
```

onFocus y onBlur

`<input onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />`

onChange para tiempo real

`<input onChange={(e) => handleChange(e.target.value)} />`

onSubmit para formularios

```
<form onSubmit={(e) => {
  e.preventDefault()
  handleSubmit()
}}>
```

Reset de formulario

```
// Con DOM API
document.querySelector('form').reset()

// Con ref
formRef.current.reset()
```


**Siguientes pasos**
Ahora que dominas la gestión de formularios en React, en las próximas clases aprenderemos:

- 🎣 Custom Hooks - Crear hooks reutilizables para lógica de formularios
- 📝 Validación de formularios - Validar datos antes de enviarlos
- 🚀 Optimización de rendimiento - useMemo y useCallback para formularios


## **Filtros automáticos y Routing básico**

En esta clase vamos a mejorar significativamente la experiencia de usuario de nuestra aplicación eliminando el botón de búsqueda para que los filtros funcionen automáticamente

**event.target vs event.currentTarget**

Este es uno de los errores más comunes al trabajar con formularios en React. Es crucial entender la diferencia:

**event.target**

event.target es el elemento que lanzó el evento. En nuestro caso:

- Si haces clic en el input → event.target es el `<input>`
- Si cambias el select → event.target es el `<select>`


event.currentTarget
event.currentTarget es el elemento que tiene el listener del evento. En nuestro caso, siempre es el `<form>`:

```
const handleChange = (event) => {
  console.log(event.currentTarget) // Siempre <form>
}
```

¿Por qué necesitamos currentTarget?
Cuando creamos un FormData, necesitamos pasarle el formulario completo, no solo el campo que cambió.


Ventajas de este enfoque
- ✅ Resultados instantáneos - El usuario ve los cambios inmediatamente 
- ✅ Menos clics - No necesita hacer clic en “Buscar” 
- ✅ Más intuitivo - El comportamiento es más natural 
- ✅ Unifica la experiencia - Texto y filtros funcionan de la misma manera


### **Necesidad de tener varias páginas**

Hasta ahora, nuestra aplicación solo tiene una página. Pero una aplicación real necesita múltiples páginas:

- Home (/) - Página principal con información del proyecto
- Search (/search) - Página de búsqueda de trabajos
- 404 - Página de error para rutas no encontradas

Actualmente, todo el contenido está en *App.jsx*:


**Reorganización del App y separación de layout**

Vamos a reorganizar la estructura de la aplicación para que sea más modular:

**Estructura de carpetas**

src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── SearchForm.jsx
│   ├── JobListings.jsx
│   └── Pagination.jsx
└── pages/
    ├── Home.jsx
    ├── Search.jsx
    └── NotFound.jsx


Mover la lógica de búsqueda a Search.jsx

**Nuevo App.jsx simplificado**

Ahora App.jsx solo contiene el layout (Header y Footer) y decide qué página mostrar:

**Creando la página 404**

Cuando el usuario intenta acceder a una ruta que no existe, mostramos una página de error:

**Importando la Home original**

Ahora vamos a recuperar el contenido original de la página Home que teníamos en la primera clase del curso.

**Mejorando navegación dentro del Header**

```
// src/components/Header.jsx
export function Header() {
  return (
    <header className="header">
      <div className="header-container">
        {/* Logo clicable que lleva a Home */}
        <a href="/" className="logo-link">
          <img src="/logo.png" alt="DevJobs" className="logo" />
          <h1>DevJobs</h1>
        </a>

        {/* Navegación */}
        <nav className="nav">
          <a href="/" className="nav-link">
            Inicio
          </a>
          <a href="/search" className="nav-link">
            Buscar trabajos
          </a>
        </nav>
      </div>
    </header>
  )
}
```


**Problema con el routing manual**

Nuestro router funciona, pero tiene un problema importante: cuando haces clic en los enlaces, la página se recarga completamente.

Los enlaces HTML normales (`<a href="...">`) hacen que el navegador recargue la página completa. Esto:

- ❌ Es lento
- ❌ Pierde el estado de React
- ❌ No se siente como una SPA (Single Page Application)

**Solución temporal**
Por ahora, nuestro router manual funciona así. En futuras clases aprenderemos a:

- Usar React Router - La solución profesional para routing en React
- Prevenir recargas - Mantener el estado sin recargar la página
- Sincronizar con la URL - Compartir URLs con filtros aplicados

**Preparando la base para sincronizar filtros con la URL**

Una característica avanzada que implementaremos más adelante es sincronizar los filtros con la URL:

`http://localhost:5173/search?technology=react&location=remoto`

Esto permite:

- ✅ Compartir búsquedas - Envía un enlace con filtros aplicados
- ✅ Marcar como favorito - Guarda búsquedas frecuentes
- ✅ Historial del navegador - Vuelve a búsquedas anteriores con el botón “Atrás”
- ✅ SEO friendly - Los motores de búsqueda pueden indexar las búsquedas


**Comparación: Router manual vs React Router**

Característica	          **Router manual	**            **React Router**
Recarga la página	          ❌ Sí	                    ✅ No
Mantiene el estado	        ❌ No	                    ✅ Sí
Parámetros de URL	          ❌ Manual	                ✅ Automático
Rutas dinámicas	            ❌ Difícil	                ✅ Fácil
Navegación programática	    ❌ Limitada	              ✅ Completa
Historial del navegador	    ⚠️ Básico	                 ✅ Completo
Producción	                ❌ No recomendado	        ✅ Recomendado



## **Hook useEffect: Efectos secundarios en React**

El hook useEffect es uno de los hooks más importantes de React. Te permite ejecutar efectos secundarios en tus componentes, es decir, operaciones que afectan algo fuera del componente como llamadas a APIs, manipulación del DOM, suscripciones a eventos, etc.

**¿Qué son los efectos secundarios?**

Un efecto secundario es cualquier operación que afecta algo fuera del scope del componente:

- 🌐 Llamadas a APIs externas
- 📝 Modificar el DOM directamente (document.title, localStorage, etc.)
- 🔔 Suscribirse a eventos del navegador
- ⏱️ Configurar timers o intervals
- 📡 Conectarse a WebSockets

```
import { useEffect } from 'react'

function MyComponent() {
  useEffect(() => {
    // Código del efecto
    console.log('El efecto se ejecutó')
  })

  return <div>Mi componente</div>
}
```

**¿Cuándo se ejecuta useEffect?**

Si no pasas un segundo parámetro, el efecto se ejecuta en cada render del componente:

```
function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log('El componente se renderizó')
  })

  return (
    <div>
      <p>Contador: {count}</p>
      <button onClick={() => setCount(count + 1)}>Incrementar</button>
    </div>
  )
}
```

Cada vez que haces clic en el botón:
1. El estado count cambia
2. El componente se re-renderiza
3. useEffect se ejecuta
4. Se imprime "El componente se renderizó"


**El array de dependencias**

El segundo parámetro de useEffect es un array de dependencias que controla cuándo se ejecuta el efecto:

```
useEffect(() => {
  // Código del efecto
}, [dependencia1, dependencia2])
```


**Array vacío: Solo en el primer render**

Si pasas un array vacío [], el efecto se ejecuta solo una vez cuando el componente se monta:


```
function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log('Solo se ejecuta al montar el componente')
  }, [])
  //En este caso solo se ejecuta una vez al principio

  return (
    <div>
      <p>Contador: {count}</p>
      <button onClick={() => setCount(count + 1)}>Incrementar</button>
    </div>
  )
}
```

**Con dependencias: Solo cuando cambian**
Si pasas dependencias específicas, el efecto se ejecuta:

- En el primer render
- Cada vez que alguna dependencia cambia

```
 useEffect(() => {
    console.log('El contador cambió:', count)
  }, [count])
```


**Múltiples dependencias**

```
  useEffect(() => {
    console.log('Página o filtro cambiaron')
    console.log('Página:', currentPage)
    console.log('Filtro:', textToFilter)
  }, [currentPage, textToFilter])
```

El efecto se ejecuta cuando:

- ✅ Cambias el texto del filtro
- ✅ Cambias de página
- ✅ El componente se monta por primera vez


**Evitar bucles infinitos**

Uno de los errores más comunes con useEffect es crear bucles infinitos. Esto ocurre cuando el efecto modifica una de sus propias dependencias:

```
function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    // 🚨 ¡BUCLE INFINITO!
    setCount(count + 1)
  }, [count])

  return <div>Contador: {count}</div>
}
```

¿Qué pasa?

1. El componente se monta → useEffect se ejecuta
2. setCount(count + 1) → count cambia
3. count cambió y es una dependencia → useEffect se ejecuta
4. setCount(count + 1) → count cambia
5. count cambió y es una dependencia → useEffect se ejecuta
6. ... infinito


**Ejemplo práctico: Actualizar el título del documento**

```
// Efecto para actualizar el título
  useEffect(() => {
    const jobCount = jobsFiltered.length

    if (textToFilter === '') {
      document.title = `DevJobs - Página ${currentPage}`
    } else {
      document.title = `${jobCount} trabajos de "${textToFilter}" - Página ${currentPage}`
    }
  }, [jobsFiltered.length, currentPage, textToFilter])
```

Ahora, cuando:

- 🔍 Escribes en el filtro → el título se actualiza con el número de resultados
- 📄 Cambias de página → el título muestra la página actual
- 🧹 Borras el filtro → el título vuelve a mostrar solo la página


**Reglas importantes de useEffect**

1. Siempre se ejecuta al menos una vez
2. Las dependencias deben incluir todo lo que uses
3. No uses objetos o arrays como dependencias directamente
```
const filters = { technology: 'react', location: 'remote' }

// ❌ Mal: filters es un objeto nuevo en cada render
useEffect(() => {
  console.log('Filtros:', filters)
}, [filters])
```

Solución: Usa las propiedades individuales como dependencias:

```
// ✅ Bien: usamos las propiedades
useEffect(() => {
  console.log('Filtros:', filters.technology, filters.location)
}, [filters.technology, filters.location])
```

4. Evita modificar las dependencias dentro del efecto

Esto puede causar bucles infinitos

```

// ❌ Mal: modifica su propia dependencia
useEffect(() => {
  setCount(count + 1)
}, [count])

// ✅ Bien: no modifica sus dependencias
useEffect(() => {
  console.log('Count:', count)
}, [count])
```


**Dependencias	¿Cuándo se ejecuta el efecto?**
Sin segundo parámetro	En cada render
[] (array vacío)	--> Solo una vez (al montar)
[dep1]	--> Al montar + cada vez que dep1 cambie
[dep1, dep2]	--> Al montar + cada vez que dep1 o dep2 cambien


**Conclusión**
El hook useEffect es esencial para ejecutar efectos secundarios en React:

- 🎯 Controla cuándo se ejecuta con el array de dependencias
- 🔄 Evita bucles infinitos no modificando las dependencias dentro del efecto
- 🧹 Haz cleanup cuando sea necesario
- 📦 Domina la matriz de dependencias para evitar bugs


Cuándo usar useEffect

**¿Cuándo NO necesitas useEffect?**

❌ No lo uses para transformar datos
❌ No lo uses para calcular valores derivados
❌ No lo uses para inicializar estado
  Si solo necesitas inicializar un estado una vez, usa el valor inicial de useState.


✅ Cuándo SÍ debes usar useEffect
Usa useEffect cuando necesites hacer algo que no puede ejecutarse durante el render porque afecta algo externo al componente.

1. Fetching de datos
Uno de los casos más comunes es hacer peticiones a APIs:

```
 useEffect(() => {
    setLoading(true)
    setError(null)

    fetch(`https://api.example.com/users/${userId}`)
      .then((response) => {
        if (!response.ok) throw new Error('Error al cargar usuario')
        return response.json()
      })
      .then((data) => {
        setUser(data)
        setLoading(false)
      })
      .catch((error) => {
        setError(error.message)
        setLoading(false)
      })
  }, [userId])
```

**¿Por qué necesitamos useEffect aquí?**
- No podemos hacer fetch durante el render porque es asíncrono
- El fetch afecta algo externo (la red)
- Queremos ejecutarlo cuando cambia userId


2. Modificar el DOM directamente
Cuando necesitas interactuar con APIs del navegador como document:

```
function DocumentTitle({ title }) {
  useEffect(() => {
    // Cambiar el título de la pestaña
    document.title = title
  }, [title])

  return <div>La página ahora se llama: {title}</div>
}
```


3. Suscripciones a eventos
Este es uno de los casos más importantes y donde necesitarás la función de limpieza.
Ejemplo: Detectar el tamaño de la ventana
Vamos a crear un componente que muestra el ancho de la ventana en tiempo real:

```
import { useState, useEffect } from 'react'

function WindowSize() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)

  useEffect(() => {
    // Handler que se ejecuta cuando la ventana cambia de tamaño
    const handleResize = () => {
      setWindowWidth(window.innerWidth)
    }

    // Suscribirse al evento resize
    window.addEventListener('resize', handleResize)

    // Función de limpieza: desuscribirse cuando el componente se desmonte
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <div>
      <h2>Ancho de la ventana: {windowWidth}px</h2>
      <p>Intenta redimensionar la ventana y verás el valor actualizarse</p>
    </div>
  )
}
```

¿Qué está pasando aquí?

- Cuando el componente se monta, useEffect se ejecuta
- Añadimos un listener al evento resize de la ventana
- Cada vez que redimensionas la ventana, se ejecuta handleResize
- handleResize actualiza el estado con el nuevo ancho
- Cuando el componente se desmonta, la función de limpieza elimina el listener


**La función de limpieza (cleanup function)**

La función de limpieza es el return dentro de useEffect. Es esencial para evitar memory leaks y bugs.
Problema: Si el componente se desmonta, el interval seguirá ejecutándose en segundo plano, intentando actualizar un componente que ya no existe. Esto es un memory leak.

```
function LiveCounter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => prev + 1)
    }, 1000)

    // ❌ SIN LIMPIEZA: El interval seguirá ejecutándose aunque el componente se desmonte
  }, [])

  return <div>Contador: {count}</div>
}
```

✅ Solución: Limpiar el interval

```
function LiveCounter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => prev + 1)
    }, 1000)

    // ✅ CON LIMPIEZA: Detener el interval cuando el componente se desmonte
    return () => {
      clearInterval(interval)
    }
  }, [])

  return <div>Contador: {count}</div>
}
```


Si cambias el delay de 1000ms a 500ms:
1. Se ejecuta la función de limpieza (clearInterval del anterior)
2. Se ejecuta el nuevo efecto (nuevo setInterval con 500ms)


**Múltiples efectos en un componente**

Un componente puede (y debería) tener múltiples efectos si hacen cosas diferentes.

¿Por qué separarlos?

- ✅ Cada efecto tiene sus propias dependencias
- ✅ Es más fácil de leer y mantener
- ✅ Las limpiezas no se mezclan
- ✅ Puedes desactivar/modificar efectos independientemente


**Casos de uso comunes de limpieza**

1. Event listeners

```
useEffect(() => {
  const handleClick = () => console.log('Click!')
  document.addEventListener('click', handleClick)

  return () => document.removeEventListener('click', handleClick)
}, [])
```

2. Intervals y Timeouts

```
useEffect(() => {
  const interval = setInterval(() => {
    console.log('Tick')
  }, 1000)

  return () => clearInterval(interval)
}, [])
```


3. Suscripciones a WebSockets
```
useEffect(() => {
  const ws = new WebSocket('ws://example.com')

  ws.onmessage = (event) => {
    console.log('Mensaje:', event.data)
  }

  return () => ws.close()
}, [])
```

4. Librerías externas
```
useEffect(() => {
  const chart = initializeChart('#chart')

  return () => chart.destroy()
}, [])
```

**Nuevas alternativas a useEffect para fetching**

En el video mencioné que existen nuevas formas de hacer fetching sin useEffect. Estas son algunas:

1. React Server Components

En frameworks modernos como Next.js 13+, puedes hacer fetching directamente en el componente:
```
// Componente de servidor (Next.js)
async function UserProfile({ userId }) {
  const user = await fetch(`/api/users/${userId}`).then((res) => res.json())

  return <div>{user.name}</div>
}
```

2. use Hook (React 19)
React 19 introduce el hook use para leer promesas:

```
import { use } from 'react'

function UserProfile({ userPromise }) {
  const user = use(userPromise)

  return <div>{user.name}</div>
}
```

3. Librerías especializadas
- React Query / TanStack Query: Gestión avanzada de estado asíncrono
- SWR: Librería de fetching de Vercel
- RTK Query: Solución de Redux Toolkit
- Estas librerías manejan automáticamente:

Caché
Revalidación
Loading states
Error handling
Refetching



Reglas importantes
- **Un efecto, una responsabilidad**: Si un efecto hace múltiples cosas sin relación, divídelo
- **Siempre limpia lo que creas**: Event listeners, intervals, suscripciones
- **Piensa si realmente necesitas un efecto**: Muchas veces puedes evitarlo
- **Las dependencias deben estar completas**: Incluye todo lo que uses dentro del efecto
- **La limpieza debe deshacer lo que hizo el efecto**: Desuscribirse, cancelar, cerrar


**Conclusión**
useEffect es una herramienta poderosa, pero no debes usarla para todo. Úsala cuando realmente necesites:

- 🌐 Comunicarte con sistemas externos (APIs, navegador)
- 🔔 Suscribirte a eventos que necesitan limpieza
- ⏱️ Crear timers o conexiones persistentes

**Recuerda:** si puedes hacerlo sin useEffect, no uses useEffect.


## **Creando una Single Page Application (SPA) desde cero con React**

Una Single Page Application (SPA) es una aplicación web que no recarga la página al navegar entre diferentes rutas. En lugar de solicitar nuevas páginas al servidor, la SPA carga todo el código necesario al inicio y luego renderiza contenido dinámicamente según la URL.

**Navegación tradicional (Multi-Page Application)**
En una web tradicional, cada vez que haces clic en un enlace:

1. Se hace una petición al servidor
2. El servidor devuelve un HTML completo
3. El navegador descarga de nuevo CSS, JavaScript, imágenes, fuentes...
4. Se pierde el estado de la aplicación
5. Hay un "parpadeo" mientras carga la nueva página


**Navegación SPA**
En una SPA, cuando haces clic:

1. Se previene la recarga de la página
2. Se cambia la URL del navegador
3. React re-renderiza el contenido correspondiente
4. NO se vuelven a descargar recursos
5. Navegación instantánea y fluida


Ventajas:

- ⚡ Navegación instantánea: no se recargan recursos
- 💾 Mantiene el estado: las variables y datos persisten
- 🎨 Mejor UX: transiciones suaves, sin parpadeos
- 📦 Menos datos: solo se descarga contenido nuevo

**El problema: Los enlaces recargan la página**


Por defecto, cuando haces clic en un `<a>`:
```
function Header() {
  return (
    <header>
      <a href="/">Inicio</a>
      <a href="/about">Acerca de</a>
      <a href="/contact">Contacto</a>
    </header>
  )
}
```

**Solución: Crear un componente Link personalizado**

Vamos a crear nuestro propio componente `<Link>` que intercepta los clics y evita la recarga:

```
function Link({ href, children, ...props }) {
  const handleClick = (event) => {
    // 1. Prevenir el comportamiento por defecto (no recargar)
    event.preventDefault()

    // 2. Cambiar la URL sin recargar la página
    window.history.pushState({}, '', href)

    // 3. Emitir un evento para notificar el cambio
    const navigationEvent = new PopStateEvent('popstate')
    window.dispatchEvent(navigationEvent)
  }

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  )
}
```

1. preventDefault()
Evita que el navegador haga el comportamiento por defecto, que es navegar al enlace.

`event.preventDefault()`


2. pushState()

Cambia la URL del navegador sin recargar la página:

`window.history.pushState({}, '', href)`

- Primer parámetro: objeto de estado (lo dejamos vacío)
- Segundo parámetro: título (obsoleto, lo dejamos vacío)
- Tercer parámetro: la nueva URL


3. Emitir evento popstate

Para que React se entere del cambio de URL, emitimos manualmente un evento `popstate`:

```
const navigationEvent = new PopStateEvent('popstate')
window.dispatchEvent(navigationEvent)
```


**Reemplazar los enlaces tradicionales**

Ahora sustituimos todos los `<a>` por nuestro componente `<Link>`:
```
function Header() {
  return (
    <header>
      <Link href="/">Inicio</Link>
      <Link href="/about">Acerca de</Link>
      <Link href="/contact">Contacto</Link>
    </header>
  )
}
```


¡Genial! Ahora al hacer clic:

- ✅ La URL cambia
- ✅ No se recarga la página
- ❌ Pero… el contenido no cambia


Necesitamos:

- Escuchar cambios en la URL
- Actualizar un estado de React con la nueva ruta
- Renderizar el contenido correspondiente según esa ruta

**Solución: Mantener la ruta en el estado**

Vamos a crear un estado que contenga la ruta actual:

```
import { useState, useEffect } from 'react'

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)

  return (
    <div>
      <Header />
      <main>
        <h1>Ruta actual: {currentPath}</h1>
      </main>
    </div>
  )
}
```

**Escuchar cambios de URL con useEffect**

```
  useEffect(() => {
    // Función que actualiza el estado con la nueva ruta
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname)
    }

    // Escuchar el evento popstate
    window.addEventListener('popstate', handleLocationChange)

    // Limpiar el event listener al desmontar
    return () => {
      window.removeEventListener('popstate', handleLocationChange)
    }
  }, [])
```


Importante: Usamos la misma referencia de función (handleLocationChange) para añadir y eliminar el listener. Si usáramos funciones anónimas diferentes, no se limpiaría correctamente.

**¿Por qué el array vacío []?**

Queremos que el listener se añada solo una vez cuando el componente se monta, no en cada render. Por eso usamos un array vacío como dependencia.

**Renderizar contenido según la ruta**

Ahora que tenemos currentPath actualizado, podemos renderizar contenido diferente según la ruta:

```
function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname)

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname)
    }

    window.addEventListener('popstate', handleLocationChange)

    return () => {
      window.removeEventListener('popstate', handleLocationChange)
    }
  }, [])

  return (
    <div>
      <Header />
      <main>
        {currentPath === '/' && <HomePage />}
        {currentPath === '/search' && <SearchPage />}
      </main>
    </div>
  )
}
```


**El flujo completo**

Cuando el usuario hace clic en un `<Link>`:

1. Link captura el clic → event.preventDefault()
2. Cambia la URL → window.history.pushState({}, '', href)
3. Emite el evento → window.dispatchEvent(new PopStateEvent('popstate'))
4. useEffect detecta el evento → handleLocationChange()
5. Actualiza el estado → setCurrentPath(window.location.pathname)
6. React re-renderiza → muestra el componente correspondiente

Para comprobarlo en el Dev tools --> Abre las DevTools del navegador → pestaña Network (Red):

**Soportar botones Atrás/Adelante del navegador**

Nuestra SPA ya soporta los botones de navegación del navegador sin código adicional porque:

- Cuando el usuario hace clic en “Atrás” o “Adelante”
- El navegador emite automáticamente el evento popstate
- Nuestro useEffect lo detecta y actualiza el estado
- React re-renderiza el contenido correspondiente
- ¡Todo funciona! 🎉

**¿Y React Router?**

Ahora que entiendes cómo funciona una SPA por dentro, en las próximas clases usaremos React Router, que es una librería profesional que:

- ✅ Maneja rutas dinámicas (/user/:id)
- ✅ Permite rutas anidadas
- ✅ Facilita la navegación programática
- ✅ Soporta lazy loading de componentes
- ✅ Incluye hooks como useNavigate, useParams, etc.

Pero es importante entender qué hace React Router por dentro antes de usarlo. ¡Ahora ya lo sabes!

**Resumen**
En esta clase aprendiste a crear una SPA desde cero:

- 🔗 Crear un componente Link que intercepta clics
- 🚫 Usar preventDefault() para evitar recargas
- 🌐 Cambiar la URL con window.history.pushState
- 📢 Emitir eventos popstate para notificar cambios
- 👂 Escuchar cambios con useEffect y event listeners
- 🔄 Mantener la ruta en estado para re-renderizar componentes
- ⚡ Navegación instantánea sin descargar recursos de nuevo

Ventajas de las SPAs
- ⚡ Rendimiento: navegación instantánea
- 💾 Estado persistente: no se pierde información al navegar
- 🎨 Mejores transiciones: animaciones fluidas entre páginas
- 📦 Menos datos: solo se descarga contenido nuevo
- 🚀 Experiencia de usuario: se siente como una app nativa

**Recuerda:** React Router hace todo esto (y más) por ti, pero ahora entiendes cómo funciona por dentro. ¡En la próxima clase veremos React Router!


**Custom Hooks: Reutilizar lógica en React**

Los custom hooks son una de las características más poderosas de React. Te permiten extraer lógica de componentes y reutilizarla en múltiples lugares de tu aplicación, mejorando la organización, mantenibilidad y composición del código.

Un custom hook es una función de JavaScript que:

- Su nombre empieza con use (convención obligatoria)
- Puede usar otros hooks de React dentro
- Encapsula lógica que quieres reutilizar
- Retorna valores que otros componentes pueden usar

```
// Ejemplo básico de un custom hook
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth)

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return width
}
```

**¿Por qué crear custom hooks?**

Problema: Lógica duplicada
Imagina que tienes varios componentes que necesitan detectar el ancho de la ventana:

❌ Problemas:

- Código duplicado en múltiples componentes
- Si necesitas cambiar la lógica, debes actualizarla en todos lados
- Los componentes mezclan UI y lógica de estado
- Difícil de testear la lógica de forma aislada


**Solución: Custom hook**

```
// hooks/useWindowWidth.js
function useWindowWidth() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return windowWidth
}

// Componentes
function Header() {
  const windowWidth = useWindowWidth()
  return <header>{windowWidth < 768 ? 'Móvil' : 'Escritorio'}</header>
}

function Sidebar() {
  const windowWidth = useWindowWidth()
  return windowWidth < 768 ? null : <aside>Sidebar</aside>
}
```


✅ Ventajas:

- ✨ Reutilización: La lógica está en un solo lugar
- 🧹 Separación de responsabilidades: Componentes se enfocan en UI
- 🔧 Mantenibilidad: Cambios en un solo lugar
- 🧪 Testing: Puedes testear el hook de forma aislada
- 🔄 Composición: Un hook puede usar otros hooks


**Ejemplo práctico: Creando useRouter**

Antes: Componente con lógica mezclada

Problemas:

- El componente App mezcla lógica de routing con UI
- No podemos reutilizar esta lógica en otros componentes
- Difícil de mantener y testear


**Paso 1: Extraer la lógica a un custom hook**

Vamos a crear un archivo hooks/useRouter.js:
```
// hooks/useRouter.js
import { useState, useEffect } from 'react'

export function useRouter() {
  // Estado para la ruta actual
  const [currentPath, setCurrentPath] = useState(window.location.pathname)

  // Efecto para detectar cambios de navegación
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname)
    }

    // Escuchar cambios en el historial (botón atrás/adelante)
    window.addEventListener('popstate', handleLocationChange)

    // Cleanup: remover el listener al desmontar
    return () => {
      window.removeEventListener('popstate', handleLocationChange)
    }
  }, [])

  // Función para navegar programáticamente
  const navigateTo = (path) => {
    window.history.pushState({}, '', path)
    setCurrentPath(path)
  }

  // Retornar la API del hook
  return {
    currentPath,
    navigateTo,
  }
}
```

**Anatomía de un custom hook**

Un custom hook típico tiene esta estructura:


Más ejemplos de custom hooks

1. useLocalStorage
Un hook para sincronizar estado con localStorage:

```
import { useState, useEffect } from 'react'

export function useLocalStorage(key, initialValue) {
  // Obtener valor inicial del localStorage
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(error)
      return initialValue
    }
  })

  // Actualizar localStorage cuando cambia el valor
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(error)
    }
  }, [key, value])

  return [value, setValue]
}
```


2. useFetch
Un hook para hacer peticiones HTTP:

```
import { useState, useEffect } from 'react'

export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error('Error en la petición')
        return response.json()
      })
      .then((data) => {
        setData(data)
        setLoading(false)
      })
      .catch((error) => {
        setError(error.message)
        setLoading(false)
      })
  }, [url])

  return { data, loading, error }
}

Uso

function UserProfile({ userId }) {
  const { data: user, loading, error } = useFetch(`/api/users/${userId}`)

  if (loading) return <div>Cargando...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  )
}

```


3. useToggle
Un hook simple para manejar valores booleanos:

```
import { useState } from 'react'

export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue)

  const toggle = () => setValue((prev) => !prev)
  const setTrue = () => setValue(true)
  const setFalse = () => setValue(false)

  return {
    value,
    toggle,
    setTrue,
    setFalse,
  }
}
```



**Composición de hooks**

Una de las mayores ventajas de los custom hooks es que pueden usar otros hooks, incluidos otros custom hooks:

```
// Hook base: useLocalStorage
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const item = window.localStorage.getItem(key)
    return item ? JSON.parse(item) : initialValue
  })

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}

// Hook compuesto: useDarkMode (usa useLocalStorage)
function useDarkMode() {
  const [isDark, setIsDark] = useLocalStorage('darkMode', false)

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark')
    } else {
      document.body.classList.remove('dark')
    }
  }, [isDark])

  const toggle = () => setIsDark((prev) => !prev)

  return { isDark, toggle }
}

Uso

function App() {
  const { isDark, toggle } = useDarkMode()

  return (
    <div>
      <button onClick={toggle}>{isDark ? '☀️ Modo claro' : '🌙 Modo oscuro'}</button>
      <p>El tema actual es: {isDark ? 'oscuro' : 'claro'}</p>
    </div>
  )
}
```


Reglas de los custom hooks

1. El nombre DEBE empezar con “use”

```
// ✅ Bien
function useCounter() {}
function useAuth() {}
function useApi() {}

// ❌ Mal
function counter() {}
function getAuth() {}
function apiHook() {}
```
¿Por qué? React necesita identificar los hooks para aplicar sus reglas internas.

2. Solo llamar hooks en el nivel superior

No puedes llamar hooks dentro de condiciones, loops o funciones anidadas:
```
// ❌ Mal
function MyComponent() {
  if (condition) {
    const value = useMyHook() // ¡Error!
  }

  for (let i = 0; i < 10; i++) {
    useEffect(() => {}) // ¡Error!
  }
}
```


3. Solo llamar hooks desde componentes o custom hooks

```
// ✅ Bien: Desde un componente
function MyComponent() {
  const value = useMyHook()
}

// ✅ Bien: Desde otro custom hook
function useCustomHook() {
  const value = useMyHook()
}

// ❌ Mal: Desde una función normal
function helperFunction() {
  const value = useMyHook() // ¡Error!
}
```

**Cuándo crear un custom hook**
Crea un custom hook cuando:

- ✅ Tienes lógica duplicada en múltiples componentes 
- ✅ La lógica usa hooks de React 
- ✅ Quieres separar lógica de UI para mejor organización 
- ✅ Necesitas testear la lógica de forma aislada 
- ✅ Quieres compartir lógica entre componentes

NO crees un custom hook si:

- ❌ Solo usas la lógica en un componente 
- ❌ La lógica es muy simple (una línea) 
- ❌ No usa ningún hook de React 
- ❌ Es solo una función helper normal



src/
├── components/
│   ├── Header.jsx
│   ├── Sidebar.jsx
│   └── Navigation.jsx
├── hooks/
│   ├── useRouter.js
│   ├── useLocalStorage.js
│   ├── useFetch.js
│   ├── useDebounce.js
│   └── useToggle.js
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   └── Contact.jsx
└── App.jsx


Ventajas de los custom hooks
Ventaja	Descripción
🔄 Reutilización	--> Usa la misma lógica en múltiples componentes
🧹 Separación	--> Separa lógica de UI para mejor organización
🔧 Mantenibilidad	--> Cambios en un solo lugar
🧪 Testing	--> Testea la lógica de forma aislada
🎯 Composición	--> Combina múltiples hooks para crear funcionalidad compleja
📖 Legibilidad	--> Código más limpio y fácil de entender


**Conclusión**
Los custom hooks son una herramienta fundamental en React moderno:

- 🎯 Extraen lógica reutilizable de los componentes
- 🧩 Mejoran la composición del código
- 🧹 Separan responsabilidades entre UI y lógica
- 🔧 Facilitan el mantenimiento al centralizar la lógica
- 🧪 Permiten testing de forma aislada


**Integrando navegación con formulario de búsqueda**

En esta clase aprenderás a conectar un formulario de búsqueda con el router de tu aplicación SPA

El problema inicial
Actualmente en la Home tenemos un formulario con un input y un botón de búsqueda, pero no hace nada. El objetivo es hacerlo funcionar para que al enviar el formulario navegue a la página de búsqueda con el texto introducido como parámetro.

**¿Por qué event.preventDefault()?**
En una aplicación web tradicional, cuando envías un formulario, el navegador:

Recarga la página completa
Pierde todo el estado de JavaScript
Hace una petición al servidor

Con formData extraemos la informacion del input name ="search", FormData (menos código)

✅ FormData es más simple cuando:

- Solo necesitas el valor al enviar el formulario
- No necesitas validación en tiempo real
- Tienes múltiples campos


✅ useState es mejor cuando:

- Necesitas validación mientras el usuario escribe
- Quieres mostrar el valor en otros componentes
- Necesitas deshabilitar el botón si el campo está vacío

Ejemplos de URLs generadas:

Usuario escribe “programador” → /search?text=programador
Usuario escribe “React de Dev” → /search?text=React de Dev
Usuario deja vacío → /search


Necesitamos codificar la URL:

Ahora sí funciona correctamente:

- “React de Dev” → /search?text=React%20de%20Dev ✅
- “C++” → /search?text=C%2B%2B ✅
- “¿Qué es React?” → /search?text=%C2%BFQu%C3%A9%20es%20React%3F ✅

¿Qué hace encodeURIComponent?

Convierte caracteres especiales a su representación segura para URLs:


**Reutilizando navigateTo del custom hook useRouter**

En lugar de usar directamente window.history.pushState, vamos a reutilizar el custom hook useRouter que creamos en la clase anterior.


Problemas:

- ❌ La URL cambia, pero la vista no se actualiza
- ❌ Los listeners del router no se disparan
- ❌ El estado del componente no cambia
- ❌ Código duplicado de la lógica del router


Solución: Usar el hook useRouter

En la clase anterior creamos el custom hook useRouter que encapsula toda la lógica del router:


Este hook nos proporciona la función navigateTo que:

- ✅ Actualiza la URL en el navegador
- ✅ Actualiza el estado del componente
- ✅ Dispara el re-render necesario
- ✅ Mantiene la lógica del router en un solo lugar


**Ventajas de usar el hook:**

- ✅ Reutilización: Cualquier componente puede usar useRouter
- ✅ Separación de responsabilidades: La lógica del router está encapsulada
- ✅ Consistencia: Todos los componentes navegan de la misma manera
- ✅ Mantenibilidad: Cambios en el router solo en un lugar


**Próximos pasos**
En las siguientes clases veremos:

- Sincronizar filtros con la URL: Los filtros de la página de búsqueda también actualizarán los query params
- Leer query params: Extraer ?text=programador de la URL para mostrar los resultados
- Filtrado dinámico: Aplicar los filtros de búsqueda a los cursos
- Mantener estado en la URL: Para que los usuarios puedan compartir búsquedas específicas

Conceptos clave aprendidos

encodeURIComponent	--> Codifica texto para que sea seguro en URLs
Query params	--> Parámetros en la URL: `?text=valor&filtro=otro`
navigateTo	--> Reutilizar lógica del router en lugar de duplicar
Atributo name	--> Identifica inputs para poder extraer sus valores
JSX attributes	--> Usar camelCase en lugar de kebab-case para SVG/HTML


**Conclusión**
En esta clase has aprendido a:

- ✅ Corregir atributos SVG para que funcionen con JSX
- ✅ Manejar el evento submit de formularios
- ✅ Usar event.preventDefault() para controlar el comportamiento
- ✅ Extraer valores de formularios con FormData
- ✅ Construir URLs dinámicas con query params
- ✅ Codificar texto para URLs con encodeURIComponent
- ✅ Reutilizar la función navigateTo del router
- ✅ Integrar formularios con navegación SPA



**Creando un componente `<Route>` declarativo**

En esta clase aprenderás a transformar un router con lógica imperativa (basado en if y switch) en un sistema declarativo usando un componente `<Route>`. Este cambio mejorará drásticamente la legibilidad, escalabilidad y mantenibilidad de tu aplicación.


**El problema: Lógica imperativa en el componente principal**

Actualmente, nuestro router funciona con condicionales en el componente principal:

```
// ❌ Problema: Lógica imperativa con if
  if (currentPath === '/') {
    return <Home />
  }

  if (currentPath === '/search') {
    return <Search />
  }

  if (currentPath === '/about') {
    return <About />
  }

  return <NotFound />
```

Alternativa con switch (tampoco es ideal)
Alguien podría sugerir usar switch para mejorar el código:

```
// App.jsx - Versión con switch
function App() {
  const { currentPath } = useRouter()

  // ❌ Sigue siendo imperativo
  switch (currentPath) {
    case '/':
      return <Home />
    case '/search':
      return <Search />
    case '/about':
      return <About />
    default:
      return <NotFound />
  }
}
```

**¿Por qué no es ideal?**

Aunque switch está mejor que múltiples if, ambos enfoques tienen problemas:

- ❌ Lógica imperativa: Describes cómo funciona el routing, no qué debe hacer 
- ❌ No escala bien: Añadir rutas significa modificar la lógica del componente 
- ❌ Difícil de leer: No es evidente qué rutas existen de un vistazo 
- ❌ No es declarativo: No expresa la intención claramente 
- ❌ Lógica acoplada: El componente principal conoce los detalles del routing


La solución: Componente `<Route>` declarativo

**Ventajas del enfoque declarativo**
- ✅ Expresa intención: Cada ruta es clara y autoexplicativa
- ✅ Fácil de leer: Ves todas las rutas de un vistazo
- ✅ Escalable: Añadir rutas es solo añadir más `<Route> `
- ✅ Separación de responsabilidades: Cada `<Route>` gestiona su propia lógica 
- ✅ Sin condicionales: El componente principal queda limpio


**Desglosando el código**

2. Decisión de renderizado

```
if (currentPath !== path) {
  return null
}
```

Este es el patrón de renderizado condicional en React:

- Si la ruta actual NO coincide con la ruta del componente → no renderiza nada (null)
- Si coinciden → renderiza el componente

3. Prop component con destructuring

```
export function Route({ path, component: Component }) {
  return <Component />
}
```

**Usamos destructuring con renaming:**

- component: Component → Recibimos component pero lo renombramos a Component (con mayúscula)
- ¿Por qué? En JSX, los componentes deben empezar con mayúscula
- Esto nos permite hacer `<Component />` en lugar de `<component />`

¿Qué cambió?
✅ Sin condicionales: Nada de if, switch o ternarios 
✅ Declarativo: Cada línea declara una ruta claramente 
✅ Auto-gestionado: Cada `<Route> ` decide si debe renderizarse 
✅ Escalable: Añadir rutas es solo añadir más `<Route>`
✅ Legible: Ves todas las rutas de un vistazo


**Cómo funciona internamente**

Si estamos en /
Primera ruta (path="/")

currentPath === "/" → ✅ Coincide
Renderiza `<Home />`
Segunda ruta (path="/search")

currentPath !== "/search" → ❌ No coincide
Retorna null (no renderiza nada)
Tercera ruta (path="/about")

currentPath !== "/about" → ❌ No coincide
Retorna null (no renderiza nada)
Resultado final: Solo se renderiza `<Home />`

Si estamos en /search
Primera ruta (path="/")

currentPath !== "/" → ❌ No coincide
Retorna null
Segunda ruta (path="/search")

currentPath === "/search" → ✅ Coincide
Renderiza `<Search />`
Tercera ruta (path="/about")

currentPath !== "/about" → ❌ No coincide
Retorna null
Resultado final: Solo se renderiza `<Search />`


Ventajas:

- ✅ Limpio: No ensucia el DOM con elementos vacíos
- ✅ Performante: React optimiza el renderizado de null
- ✅ Idiomático: Es el estándar en React para “no renderizar nada”



**Comparación: Imperativo vs Declarativo**

❌ Desventajas:

- Lógica imperativa (“si esto, entonces aquello”)
- El componente principal conoce todos los detalles
- No es fácilmente extensible
- Difícil de testear cada ruta independientemente

✅ Ventajas:

- Declarativo (“en esta ruta, este componente”)
- Cada ruta es autónoma
- Fácil añadir/quitar rutas
- Fácil de testear cada <Route> independientemente


**Próximos pasos**
Con este patrón declarativo, hemos sentado las bases para un router profesional. En las próximas clases aprenderemos:

- Rutas dinámicas: /users/:id
- Rutas anidadas: Rutas dentro de rutas
- Protección de rutas: Rutas privadas que requieren autenticación
- Navegación programática: Navegar desde eventos
- React Router: Migrar a la librería oficial


**Conceptos clave aprendidos**

Retornar null	--> Patrón para indicar “no renderizar nada”
Props con renaming	--> `component: Component` para usar mayúsculas


**Conclusión**

En esta clase has aprendido a:

- ✅ Identificar problemas de código imperativo con if y switch
- ✅ Crear un componente `<Route>` declarativo y reutilizable
- ✅ Reutilizar el custom hook useRouter() en diferentes componentes
- ✅ Usar el patrón de renderizado condicional con null
- ✅ Aplicar programación declarativa en React
- ✅ Entender cómo funciona internamente el routing declarativo
- ✅ Crear una base sólida para un sistema de routing escalable


**Creando custom hook para formulario**

Introducción del problema
Ahora mismo tenemos un componente principal que gestiona toda la lógica de búsqueda, y eso lo hace demasiado complejo. El componente tiene mezclado:

- handleSubmit
- handleTextChange
- La lógica de búsqueda (search)
- IDs como tecnología, localización, experiencia, etc.


Todo esto junto hace que el componente sea difícil de leer y mantener. Vamos a separar responsabilidades usando un custom hook.

Cuando un componente tiene demasiadas responsabilidades, es señal de que necesitamos refactorizar.


**Creando useSearchForm**

Los custom hooks, a diferencia de hooks como el router que vimos en el vídeo anterior, pueden recibir parámetros igual que funciones normales.


Parámetros del hook
Nuestro hook necesita recibir:

- onSearch: función que se ejecuta al buscar
- onTextFilter: función para filtrar por texto
- IDs necesarias para los filtros:
    - IDTechnology
    - IDLocation
    - IDExperienceLevel

Cualquier otra ID que use el componente

```
function useSearchForm({ onSearch, onTextFilter, IDTechnology, IDLocation, IDExperienceLevel }) {
  // Lógica del hook aquí
}
```


**Añadiendo estado interno**

El texto de búsqueda necesita estar en un estado. Lo añadimos dentro del custom hook:


```
function useSearchForm({ onSearch, onTextFilter, IDTechnology, IDLocation, IDExperienceLevel }) {
  const [searchText, setSearchText] = useState('')

  // Este estado:
  // - guarda el texto introducido por el usuario
  // - se actualiza en handleChange
  // - será devuelto al componente para mostrarlo en el input
}
```

**Implementando los handlers**

```
function useSearchForm({ onSearch, onTextFilter, IDTechnology, IDLocation, IDExperienceLevel }) {
  const [searchText, setSearchText] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.target)

    const filters = {
      text: formData.get('search'),
      technology: formData.get('technology'),
      location: formData.get('location'),
      experience: formData.get('experience'),
    }

    onSearch(filters)
  }

  const handleChange = (event) => {
    const text = event.target.value
    setSearchText(text)
    onTextFilter(text)
  }

  // Devolvemos lo que el componente necesita
  return {
    searchText,
    handleSubmit,
    handleChange,
  }
}
```

**Usando el hook en el componente**

```
function SearchComponent() {
  const { searchText, handleSubmit, handleChange } = useSearchForm({
    onSearch: performSearch,
    onTextFilter: filterByText,
    IDTechnology: 'tech',
    IDLocation: 'loc',
    IDExperienceLevel: 'exp',
  })

  return (
    <form onSubmit={handleSubmit}>
      <input value={searchText} onChange={handleChange} name="search" />
      {/* Resto del formulario */}
    </form>
  )
}
```

El componente ya no implementa la lógica, solo consume las funciones y valores del hook.

Ventajas de esta refactorización

- ✅ Código más limpio: el componente se enfoca en renderizar
- ✅ Lógica reutilizable: el hook puede usarse en otros componentes
- ✅ Más fácil de testear: podemos probar el hook independientemente
- ✅ Mejor organización: separación clara de responsabilidades


**Reglas importantes sobre custom hooks**

1. Llamar solo en el nivel superior

Los custom hooks deben llamarse solo en el nivel superior del componente o de otro custom hook.

❌ NO dentro de:

- Callbacks (handleClick, handleSubmit, etc.)
- Condicionales (if)
- Loops (for, while)
- useEffect ni otros hooks

2. Deben empezar con el prefijo “use”

Como useState, useEffect, etc.

Esto no es solo una convención: React confía en ese nombre para validar reglas internas.

```
// ✅ BIEN
function useSearchForm() {}
function useUserData() {}
function useAuthentication() {}

// ❌ MAL
function searchFormHook() {} // No empieza con "use"
function getSearchForm() {} // No es un hook
```

3. Solo se pueden usar en componentes o custom hooks

Los custom hooks solo se pueden usar en:

- Componentes de React
- Otros custom hooks


```
// ❌ MAL - función normal
function calculateTotal() {
  const { data } = useData() // ERROR
  return data.total
}

// ✅ BIEN - componente
function Component() {
  const { data } = useData()
  return <div>{data.total}</div>
}

// ✅ BIEN - otro custom hook
function useCalculateTotal() {
  const { data } = useData()
  return data.total
}
```


**Conclusión**
Extraer la lógica a custom hooks es una práctica esencial en React moderno:

- El componente se enfoca en renderizar
- La lógica vive en un sitio reutilizable
- El desarrollo se vuelve más escalable


Esta técnica mantiene tu código:

- ✅ Limpio
- ✅ Modular
- ✅ Fácil de testear
- ✅ Mantenible a largo plazo

<br/>

## **Ejercicios prácticos: Router y Formularios**

**Ejercicio 1: Crear una nueva ruta**

¿Qué debes hacer?

- Crear una nueva ruta en tu aplicación
- Crear un nuevo componente que se renderice en esa ruta
- Añadir un enlace en la navegación para acceder a ella


Ejemplo sugerido: Página de Contacto

Puedes crear una página de Contacto, o cualquier otra que se te ocurra:

- /contact → Página de contacto
- /services → Página de servicios
- /portfolio → Página de portafolio
- /team → Página del equipo


Verificación
Comprueba que:

✅ La ruta /xxxxx funciona correctamente
✅ El enlace en la navegación lleva a la página correcta
✅ No se recarga la página al navegar
✅ Los botones atrás/adelante del navegador funcionan



**Ejercicio 2: Página de Contacto con formulario**

Objetivo

Practicar el manejo de formularios en React utilizando estado, validaciones, efectos y custom hooks.

¿Qué debes hacer?

Dentro de la página de Contacto que creaste en el ejercicio anterior, implementa un formulario completo con:

- Manejo del estado con useState
- Un custom hook para encapsular la lógica
- Validaciones básicas de los campos
- Mensaje de confirmación tras el envío

Conceptos a practicar

- 📦 Estado: Guardar valores del formulario
- 🎣 Custom hooks: Extraer lógica reutilizable
- ✅ Validación: Comprobar campos requeridos
- 🎯 Efectos: Mostrar mensajes o limpiar formulario
- 📤 Submit: Manejar el envío del formulario
- 🪝 Custom hooks: Extraer lógica reutilizable

✅ Verificación

Comprueba que tu formulario:

- ✅ Valida los campos antes de enviar
- ✅ Muestra errores específicos para cada campo
- ✅ Limpia los errores cuando el usuario escribe
- ✅ Muestra un mensaje de confirmación tras el envío
- ✅ Limpia el formulario después de enviar
- ✅ (Opcional) Deshabilita el botón mientras se envía


💡 Mejoras opcionales
Si quieres ir más allá, puedes añadir:

- 🎨 Estilos mejorados: CSS para que el formulario se vea mejor
- ⏱️ Validación en tiempo real: Validar mientras el usuario escribe
- 📧 Integración con API: Enviar datos a un backend real
- 🔄 Loading state: Mostrar spinner mientras se envía
- 📱 Responsive design: Que funcione bien en móviles


**🎯 Ejercicio 3: Mejorar el componente Link**

Objetivo
Aprovechar la información de la ruta actual para mejorar la experiencia de usuario, añadiendo automáticamente una clase CSS al enlace activo.

¿Qué debes hacer?
Modificar el componente Link para que:

- Detecte si su href coincide con la ruta actual
- Añada automáticamente una clase active cuando esté activo
- Funcione sin que el desarrollador tenga que hacer nada especial


Por qué es útil
En muchas aplicaciones, el enlace de la página actual se resalta visualmente:

✅ Verificación
Comprueba que:

- ✅ El enlace de la página actual tiene la clase active
- ✅ Los demás enlaces no tienen la clase active
- ✅ Al navegar, el enlace activo cambia automáticamente
- ✅ Puedes añadir otras clases CSS sin problemas
- ✅ Los estilos se aplican correctamente


💡 Mejoras opcionales
Si quieres ir más allá:

- 🎨 Animaciones: Transiciones suaves al cambiar de enlace activo
- 🔍 Matching parcial: Activar si la URL contiene el href (útil para rutas anidadas)
- 📱 Estilos responsivos: Diferentes estilos en móvil vs desktop
- ♿ Accesibilidad: Añadir aria-current="page" al enlace activo


**Conceptos practicados**
Al completar estos ejercicios habrás practicado:

Concepto	--> Dónde lo usaste
Routing	--> Crear y configurar nuevas rutas
Componentes	--> Crear páginas y componentes reutilizables
Estado con useState	--> Manejar datos del formulario y errores
Custom hooks	--> Extraer lógica del formulario
Validaciones	--> Validar campos del formulario
Efectos con useEffect	(Opcional) --> Limpiar mensajes después de un tiempo
Manejo de eventos	--> Capturar submit, change, etc.
Renderizado condicional	--> Mostrar/ocultar mensajes y errores
Props	--> Pasar datos entre componentes
Composición	--> Combinar componentes para crear UI
Reutilización de hooks	--> Usar useRouter() en múltiples lugares
Accesibilidad	--> Atributos aria-current, labels, etc.



**Resumen**

En esta clase te propuse tres ejercicios prácticos:

Ejercicio 1: Crear nueva ruta
- ✅ Añadir ruta en App
- ✅ Crear componente de página
- ✅ Añadir enlace en navegación

Ejercicio 2: Formulario con validación
- ✅ Manejar estado del formulario
- ✅ Crear custom hook para la lógica
- ✅ Validar campos requeridos --> DONE
- ✅ Mostrar mensajes de error --> DONE
- ✅ Mensaje de confirmación tras envío

Ejercicio 3: Mejorar Link
- ✅ Detectar ruta actual
- ✅ Añadir clase active automáticamente
- ✅ Soportar clases personalizadas
- ✅ (Opcional) Matching parcial


**💪 Desafío extra**

Si terminaste todos los ejercicios y quieres más práctica:

- Página 404 personalizada: Crea una página bonita para rutas no encontradas
- Breadcrumbs: Muestra el camino de navegación actual
- Formulario multi-paso: Divide el formulario en varios pasos
- Tema claro/oscuro: Añade un botón para cambiar el tema
- Animaciones de transición: Anima el cambio entre páginas



## **Llamada a la API: Consumiendo datos reales con fetch**

Hasta ahora hemos trabajado con datos estáticos almacenados en archivos locales. En esta clase aprenderás a consumir una API real

**El problema: Datos estáticos vs datos dinámicos**

Hasta ahora, nuestros datos venían de un archivo:

❌ Problemas con datos estáticos:

- Los datos nunca cambian (no reflejan la realidad)
- No se pueden filtrar en el backend
- No hay paginación real
- No escala para grandes volúmenes de datos
- No representa cómo funcionan las aplicaciones reales


**Datos dinámicos desde una API**
En aplicaciones reales, los datos vienen de un servidor:

```
function App() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/jobs')
      .then((response) => response.json())
      .then((data) => {
        setJobs(data)
        setLoading(false)
      })
  }, [])

  if (loading) return <div>Cargando empleos...</div>

  return (
    <div>
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}
```

✅ Ventajas:

- ✨ Datos actualizados en tiempo real
- 🔍 Filtros procesados en el servidor
- 📄 Paginación eficiente
- 🚀 Escalable para cualquier cantidad de datos
- 💼 Refleja aplicaciones profesionales

**Revisión: ¿Cuál era el custom hook correcto?**

El hook correcto: useFilters

El custom hook que realmente debimos crear es useFilters, porque contiene la lógica pesada del componente:


```
// ✅ Este es el hook correcto
function useFilters() {
  const [filters, setFilters] = useState({
    text: '',
    type: '',
    location: '',
  })
  const [page, setPage] = useState(1)
  const [limit] = useState(10)

  const updateFilter = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }))
  }

  const nextPage = () => setPage((prev) => prev + 1)
  const prevPage = () => setPage((prev) => Math.max(1, prev - 1))

  return {
    filters,
    updateFilter,
    page,
    nextPage,
    prevPage,
    limit,
  }
}
```

Hacer

```
function useFilters() {
  // Todo relacionado con filtros
}

function useDocumentTitle(title) {
  // Todo relacionado con el título del documento
  useEffect(() => {
    document.title = title
  }, [title])
}

```

### **Presentación de la API**

En este módulo usaremos una API real de empleos que ya está creada y desplegada:

`GET https://jscamp-api.vercel.app/api/jobs`


Características de la API

Parámetro	Tipo	Descripción	Ejemplo
limit	--> number	--> Cantidad de resultados por página	10
offset	--> number	--> Desde qué resultado empezar	0, 10, 20
text	--> string	--> Búsqueda por texto libre	"react"
technology	--> string	--> Filtrar por tecnología	"react", "node"
type	--> string	--> Filtrar por modalidad/ubicación	"remoto", "madrid"
level	--> string	--> Filtrar por nivel de experiencia	"junior", "senior"

Estructura de la respuesta:

- total: Total de empleos disponibles (34 en este caso)
- limit: Cuántos empleos se devuelven por página (10)
- offset: Desde qué posición se empieza (0)
- results: Cantidad de resultados en esta respuesta (10)
- data: Array con los empleos


Estructura de cada empleo:

- id: Identificador único (UUID)
- titulo: Título del puesto
- empresa: Nombre de la empresa
- ubicacion: Ubicación del trabajo
- descripcion: Descripción detallada del puesto
- data: Objeto con metadata
- technology: Array de tecnologías requeridas
- modalidad: Modalidad de trabajo (remoto, presencial, híbrido)
- nivel: Nivel de experiencia requerido


**Preparando el estado para la API**

Antes de hacer la llamada, necesitamos preparar varios estados:

```
function JobSearch() {
  // Estado para los empleos (inicialmente vacío)
  const [jobs, setJobs] = useState([])

  // Estado para indicar que estamos cargando
  const [loading, setLoading] = useState(true)

  // Estado para el total de resultados
  const [total, setTotal] = useState(0)

  return (
    <div>{loading ? <div>Cargando empleos...</div> : <JobListing jobs={jobs} total={total} />}</div>
  )
}
```

¿Por qué tres estados?
1. jobs → Array con los empleos

Inicialmente vacío []
Se llena cuando la API responde

2. loading → Booleano para estado de carga

true mientras esperamos la respuesta
false cuando ya tenemos los datos
Mejora la UX mostrando un indicador de carga

3. total → Número total de resultados

Necesario para la paginación
Permite calcular cuántas páginas hay


**¿Por qué NO podemos hacer fetch directamente en el render?**

Podrías pensar: “¿Por qué no hacer fetch() directamente en el cuerpo del componente?”

El problema del render
React ejecuta el cuerpo del componente en cada render:

1. Componente se renderiza
2. fetch() se ejecuta
3. Respuesta llega → setJobs()
4. setJobs() causa un re-render
5. Volvemos al paso 1 → ¡Loop infinito!


La solución: useEffect
Para efectos secundarios (como llamadas a APIs) siempre usa useEffect:

```

function JobSearch() {
  const [jobs, setJobs] = useState([])

  useEffect(() => {
    // Esto solo se ejecuta cuando lo indiquen las dependencias
    fetch('https://jscamp-api.vercel.app/api/jobs')
      .then((response) => response.json())
      .then((data) => setJobs(data))
  }, []) // Array vacío = solo al montar el componente

  return <JobListing jobs={jobs} />
}
```

**Implementando el fetch en un efecto**

Vamos a implementar correctamente la llamada a la API:

```
function JobSearch() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    // Función asíncrona dentro del efecto
    async function fetchJobs() {
      try {
        // 1. Indicar que estamos cargando
        setLoading(true)

        // 2. Hacer la petición
        const response = await fetch('https://jscamp-api.vercel.app/api/jobs')
        const json = await response.json()

        // 3. Guardar los datos
        setJobs(json.data)
        setTotal(json.total)
      } catch (error) {
        // 4. Manejar errores
        console.error('Error al cargar empleos:', error)
      } finally {
        // 5. Indicar que terminamos de cargar
        setLoading(false)
      }
    }

    // Llamar a la función
    fetchJobs()
  }, []) // Dependencias vacías = solo al montar

  if (loading) return <div>Cargando empleos...</div>

  return <JobListing jobs={jobs} total={total} />
}
```

**Desglosando el código**

1. Función fetchJobs dentro del efecto

```
async function fetchJobs() {
  // Lógica de fetch aquí
}
```

Copiar
¿Por qué definir la función dentro del efecto?

- ✅ Mantiene la lógica cerca de donde se usa
- ✅ Evita que sea accesible desde otros lugares
- ✅ Tiene acceso directo a los estados del componente
- ✅ Es más fácil de leer y mantener

2. Estados de carga

```
setLoading(true) // Al inicio
// ... hacer fetch
setLoading(false) // Al terminar
```

3. Manejo de la respuesta

```
const response = await fetch('/api/jobs')
const json = await response.json()

setJobs(json.data) // Solo el array de empleos
setTotal(json.total) // El total de resultados
```

La API devuelve un objeto con { data, total, limit, offset }, pero solo necesitamos data y total.

4. Try-catch para errores

```
try {
  // Intentar hacer fetch
} catch (error) {
  console.error('Error:', error)
}
```

Siempre maneja posibles errores en llamadas asíncronas.

5. Finally para cleanup

```
finally {
  setLoading(false)
}
```

Sin importar si hubo éxito o error, siempre indicamos que terminamos de cargar.

Ahora:

jobs es un array → puede usar .map()
total es un número → podemos usarlo para paginación

**Verificando que los datos vienen de la API**

Una vez implementado, puedes verificar que todo funciona:

1. Abrir DevTools → Network
Haz clic en la pestaña Network (Red)
Recarga la página
Verás una petición a /api/jobs

2. Inspeccionar la petición

Tiene esta pinta

Request URL: https://jscamp-api.vercel.app/api/jobs
Request Method: GET
Status Code: 200 OK
Response:
{
  "total": 143,
  "limit": 10,
  "offset": 0,
  "data": [...]
}

3. Verificar los datos en pantalla
Los empleos mostrados ahora vienen de la API, no del archivo estático:

- ✅ Si actualizas la base de datos, los cambios se reflejan
- ✅ Los filtros se procesarán en el backend (próxima clase)
- ✅ La paginación será real, no solo frontend


**Simulando una conexión lenta**

**Opción 2: Delay artificial en código**

```
// Delay artificial de 5 segundos
      await new Promise((resolve) => setTimeout(resolve, 5000))
```

añadimos este delay para ver el funcionamiento del loading

Ahora verás claramente:

Pantalla muestra “Cargando empleos…” durante 5 segundos
Luego aparecen los datos

**Después (con indicador)**

Añadimos este indicador de carga

```
if (loading) {
    return (
      <div className="loading">
        <p>Cargando empleos...</p>
        <div className="spinner" />
      </div>
    )
  }
```


**El ciclo completo de carga**

1. Componente se monta
   └─> loading = true
   └─> jobs = []

2. useEffect se ejecuta
   └─> Llama a fetchJobs()

3. fetchJobs() hace la petición
   └─> Usuario ve: "Cargando empleos..."
   └─> Esperando respuesta del servidor...

4. API responde
   └─> setJobs(data.data)
   └─> setTotal(data.total)
   └─> setLoading(false)

5. React re-renderiza
   └─> loading ahora es false
   └─> Se renderiza JobListing con los empleos


**Conceptos clave aprendidos**

Concepto	Descripción

Fetch en useEffect	--> Las llamadas asíncronas deben estar dentro de useEffect, nunca en el render directo
Estado de carga	-->  Usar loading para mostrar feedback mientras esperamos la respuesta
Separación de datos	-->  Distinguir entre el objeto completo de la API y los datos que necesitamos
Gestión de errores	-->  Siempre usar try-catch en operaciones asíncronas
Dependencias vacías	-->  [] en useEffect = ejecutar solo al montar el componente
UX durante carga	-->  Nunca dejar al usuario con una pantalla en blanco


**Buenas prácticas**

- ✅ Siempre usa try-catch en llamadas asíncronas
- ✅ Gestiona el estado de carga para feedback al usuario
- ✅ Maneja errores apropiadamente con estados y mensajes
- ✅ Usa loading/finally para garantizar que el estado se actualice
- ✅ Separa responsabilidades entre diferentes hooks cuando sea necesario
- ❌ NUNCA hagas fetch directamente en el render
- ❌ NO mezcles lógicas no relacionadas en un mismo hook
- ❌ NO ignores los errores de las peticiones


**Conclusión**

En esta clase has aprendido a:

- ✅ Consumir una API real usando fetch
- ✅ Gestionar estados de carga con loading
- ✅ Manejar errores en peticiones asíncronas
- ✅ Entender por qué usar useEffect para llamadas a APIs
- ✅ Separar correctamente los datos de la respuesta
- ✅ Mejorar la UX mostrando indicadores de carga
- ✅ Evitar loops infinitos en llamadas asíncronas
- ✅ Identificar qué lógica debe ir en qué custom hook


### **integrando filtros en la petición HTTP**

En esta clase vamos a integrar correctamente los filtros dentro del flujo de búsqueda de ofertas de trabajo.

Aunque la aplicación ya hace una llamada HTTP a la API, hay un problema: no está usando los filtros seleccionados por el usuario.

Los filtros se actualizan en el estado correctamente, pero esa información no se envía en la petición a la API.

Objetivo
Cuando alguien escribe “JavaScript” o cambia cualquier filtro, la app debe volver a consultar la API, enviando esos filtros como parámetros.


**Estado de los filtros**

El estado de los filtros ya existe y funciona correctamente:

- Se pasa al formulario de búsqueda
- Se actualiza cuando el usuario interactúa con los filtros
- No hace falta tocar esa parte

**Cómo enviar filtros a la API**

La API acepta filtros en la URL mediante query params, por ejemplo:

`?text=react&limit=10&offset=0`

La API responde correctamente a parámetros como:

- text - Búsqueda por texto
- technology - Filtro por tecnología (javascript, python, etc.)
- type - Filtro por tipo/ubicación de trabajo (remote, onsite, hybrid)
- level - Filtro por nivel de experiencia (junior, mid, senior)


**Construcción de los query params**

Para construir los parámetros de la URL, utilizamos URLSearchParams, que forma parte del estándar de la plataforma web.


```
const params = new URLSearchParams()

// Si existe texto de búsqueda
if (textToFilter) {
  params.append('text', textToFilter)
}

// Si existe filtro de tecnología
if (filters.technology) {
  params.append('technology', filters.technology)
}

// Si existe filtro de ubicación/tipo
if (filters.location) {
  params.append('type', filters.location)
}

// Si existe filtro de nivel de experiencia
if (filters.experienceLevel) {
  params.append('level', filters.experienceLevel)
}

// Convertir a string y concatenar a la URL
const queryParams = params.toString()
const url = `https://jscamp-api.vercel.app/api/jobs?${queryParams}`
```

Ventaja de este enfoque
Si no hay filtros activos, searchParams.toString() devuelve una cadena vacía, y la URL queda simplemente con un ? al final, lo cual funciona perfectamente.

**La solución correcta**

Las dependencias que deben hacer que el efecto se ejecute son:

- textToFilter - El texto de búsqueda
- filters.technology - Filtro de tecnología
- filters.location - Filtro de ubicación/tipo
- filters.experienceLevel - Filtro de nivel de experiencia


**Resumen final**
En esta clase has aprendido a:

- ✅ Identificar por qué los filtros no funcionaban inicialmente
- ✅ Usar URLSearchParams para construir query params dinámicamente
- ✅ Añadir dependencias correctas al useEffect
- ✅ Integrar los filtros en la petición HTTP
- ✅ Manejar el caso de búsquedas sin resultados
- ✅ Probar que todo funciona con múltiples combinaciones de filtros


### **Arreglando filtros con limit y offset**

**El problema inicial**
Aunque ya tenemos los filtros funcionando, hay un problema con la paginación: no se refleja en la URL y no está integrada con la API.

Actualmente:

- Los filtros se envían correctamente a la API ✅
- La paginación existe en el frontend ✅
- Pero la paginación no funciona con la API ❌


**¿Cómo funcionan las APIs de paginación?**
La mayoría de APIs no usan un parámetro page. En su lugar, utilizan dos parámetros fundamentales:

limit y offset

Ejemplos de uso

Página 1:

`?limit=10&offset=0`

Página 2:

`?limit=10&offset=10`


**Puntos clave**
- Calculamos el offset antes de hacer la petición
- Añadimos limit y offset a los parámetros de la URL
- Incluimos currentPage en las dependencias del useEffect para que se ejecute cuando cambie la página

**La solución correcta**
Usa el campo total que devuelve la API:

```
// ✅ Correcto: usar el total real de la API
const totalPages = Math.ceil(total / RESULTS_PER_PAGE)
```


**Errores comunes y cómo evitarlos**

*Error 1: Loop infinito*
```
// ❌ Error: incluir el objeto filters completo
useEffect(() => {
  // ...
}, [filters]) // Esto causa loop porque filters es un objeto nuevo en cada render

Solución: Incluir solo las propiedades que necesitas:

// ✅ Correcto
useEffect(() => {
  // ...
}, [filters.technology, filters.location, filters.experienceLevel])

```



*Error 2: Usar jobs.length en lugar de total*

```
// ❌ Error: jobs.length es solo la página actual
const totalPages = Math.ceil(jobs.length / RESULTS_PER_PAGE)

Solución:

// ✅ Correcto: total viene de la API
const totalPages = Math.ceil(total / RESULTS_PER_PAGE)


```


*Error 3: No reiniciar la paginación al filtrar*

```

// ❌ Problema: el usuario puede quedar en página 10 de algo que solo tiene 2 páginas

Solución:

// ✅ Reiniciar al cambiar filtros
useEffect(() => {
  setCurrentPage(1)
}, [textToFilter, filters.technology, filters.location, filters.experienceLevel])

```



Error 4: No incluir currentPage en las dependencias

```
// ❌ Error: el fetch no se ejecuta al cambiar de página
useEffect(() => {
  fetchJobs()
}, [textToFilter, filters.technology]) // Falta currentPage


Solución:

// ✅ Incluir currentPage
useEffect(() => {
  fetchJobs()
}, [textToFilter, filters.technology, filters.location, filters.experienceLevel, currentPage])

```


**Resumen**
En esta clase has aprendido a:

- ✅ Entender cómo funcionan limit y offset en las APIs
- ✅ Calcular el offset a partir del número de página: (page - 1) × limit
- ✅ Corregir el error de usar jobs.length en lugar de total
- ✅ Reiniciar la paginación cuando cambian los filtros
- ✅ Incluir las dependencias correctas en useEffect
- ✅ Probar la paginación en las DevTools
- ✅ Evitar errores comunes (loops infinitos, cálculos incorrectos)


**Próximos pasos**

En las siguientes clases aprenderemos:

- Sincronizar paginación con la URL: Para que la página actual se refleje en la URL
- Debouncing en búsqueda: Evitar hacer peticiones en cada tecla
- Skeleton loading: Mejorar la UX mientras se cargan los datos



## **Ejercicios**

**Ejercicio 1: Botón de “Limpiar filtros”** --> OK

Descripción

Añade un botón que permita limpiar todos los filtros aplicados de una sola vez.

Requisitos

1. El botón solo debe aparecer cuando hay filtros activos

El botón no debe mostrarse si no hay ningún filtro aplicado. Esto significa que debes:

Crear una función o helper que determine si hay filtros activos
Usar renderizado condicional para mostrar/ocultar el botón
Pista: Necesitas crear una función que verifique si alguna propiedad del objeto filters no está vacía. Piensa en usar operadores lógicos (||) o métodos como Object.values().

2. Implementar handleClearFilters

Debes crear una función que:

Limpie todos los filtros
Resetee el estado a los valores iniciales
Opcionalmente, también podría resetear la paginación
Pista: Esta función debe llamar a setFilters con un objeto que tenga todas las propiedades vacías. Considera si también quieres resetear otros estados como la página actual.

3. Mostrar el botón solo cuando corresponda

El botón solo debe aparecer en el DOM cuando realmente haya filtros activos.

Pista: Usa el operador && para renderizado condicional: {condicion && <Componente />}


**Ejercicio 2: Mostrar un spinner de carga**

Descripción
Mejora la experiencia de carga sustituyendo el texto simple por un spinner visual más atractivo.

Requisitos
1. Crear un componente Spinner

Pista: Crea un componente que devuelva un div con una clase CSS. Para la animación:

- Usa border-radius: 50% para hacer un círculo
- Usa border con diferentes colores (uno diferente para el borde superior)
- Crea una animación @keyframes que rote de 0 a 360 grados
- Aplica la animación con animation: nombre-animacion duración linear infinite


2. Reemplazar el texto de carga

Pista: En lugar de mostrar solo texto cuando loading es true, devuelve un contenedor que incluya:

- Tu componente `<Spinner />`
- Un mensaje de texto descriptivo
- Estilos CSS para centrarlo en la página

Conceptos implicados
- Componentes reutilizables
- Animaciones CSS
- Mejora de UX
- Feedback visual


Pistas
- Puedes encontrar muchos ejemplos de spinners CSS en internet
- También puedes usar una librería como react-spinners
- Asegúrate de que el spinner esté centrado y sea visible


**Ejercicio 3: Guardar filtros en LocalStorage**

Descripción
Persiste los filtros del usuario usando localStorage, de forma que cuando recargue la página, los filtros se mantengan.

¿Qué es LocalStorage?
localStorage es una API del navegador que permite guardar datos de forma persistente. Los métodos principales son:

- localStorage.setItem(clave, valor) - Guardar datos
- localStorage.getItem(clave) - Leer datos
- localStorage.removeItem(clave) - Eliminar datos
- localStorage.clear() - Limpiar todo

Importante: localStorage solo acepta strings, así que necesitas:

- Usar JSON.stringify(objeto) antes de guardar
- Usar JSON.parse(string) después de leer

Requisitos
1. Guardar filtros cada vez que cambien

Pista: Usa un useEffect con filters como dependencia. Dentro del efecto:

- Convierte el objeto filters a string con JSON.stringify()
- Guárdalo en localStorage con una clave descriptiva (ej: ‘jobFilters’)

2. Leer filtros al cargar la app

Pista: Usa la inicialización “lazy” de useState pasándole una función:

- useState(() => { ... }) - La función solo se ejecuta una vez al montar
- Dentro, intenta leer de localStorage con getItem()
- Si existe, usa JSON.parse() para convertirlo de string a objeto
- Si no existe, devuelve el objeto inicial con valores vacíos

3. Limpiar el localStorage al limpiar filtros

Pista: En tu función handleClearFilters, además de resetear el estado, usa localStorage.removeItem() con la misma clave que usaste para guardar.

Conceptos implicados
- Persistencia de datos
- API del navegador
- useEffect con dependencias
- Lazy initialization del estado
- Serialización/deserialización de datos

Pistas adicionales
- Usa la forma de función en useState para la inicialización
- Recuerda que localStorage.getItem() devuelve null si no existe la clave
- Importante: Envuelve todo en try-catch - JSON.parse() puede fallar si los datos están corruptos
- Considera guardar también la página actual si quieres una experiencia más completa
- Puedes crear un custom hook usePersistedFilters para encapsular toda esta lógica


**Ejercicio 4: Manejo de errores**

Descripción
Actualmente la aplicación no gestiona adecuadamente los errores que pueden ocurrir al hacer peticiones a la API. Es momento de mejorar esto.

Requisitos
1. Añadir estado para errores

Pista: Crea un nuevo estado con useState inicializado en null para almacenar los mensajes de error.

2. Capturar errores en el fetch

Pista: En tu useEffect donde haces el fetch:

- Envuelve todo en un bloque try-catch-finally
- En el try:
    - Resetea el error a null al inicio
    - Verifica response.ok - si es false, lanza un error con throw new Error()
- Procesa la respuesta normalmente
- En el catch: guarda el mensaje de error en el estado
- En el finally: actualiza el estado de loading a false (se ejecuta siempre)


3. Mostrar mensajes de error al usuario

Pista: Usa renderizado condicional para mostrar un mensaje cuando error no sea null:

- Muestra un título descriptivo
- Muestra el mensaje de error del estado
- Incluye un botón para reintentar (puede recargar la página con window.location.reload() o resetear el estado)


4. Diferentes tipos de errores (Bonus)

Pista: Para una mejor experiencia, crea una función helper que devuelva mensajes personalizados según el tipo de error:

- Usa navigator.onLine para detectar si hay conexión a internet
- Verifica el código de estado HTTP (404, 500, etc.) en el mensaje de error
- Devuelve mensajes claros y accionables para el usuario
- Ten un mensaje genérico como fallback

Conceptos implicados
- Manejo de errores asíncronos
- Try-catch
- Estados de error
- Feedback al usuario
UX-  en casos de error


Pistas
- Siempre verifica response.ok antes de procesar la respuesta
- Proporciona mensajes de error claros y útiles
- Ofrece una forma de recuperarse del error (botón de reintentar)
- Considera usar ErrorBoundary para errores de React



**Consejos finales**

**Para el botón de limpiar filtros**

- Piensa en dónde colocarlo visualmente (junto a los filtros, en la barra de búsqueda, etc.)
- Considera añadir un contador de filtros activos (“3 filtros aplicados”)

**Para el spinner**

- No abuses de las animaciones (pueden distraer)
- Asegúrate de que sea accesible (añade aria-label)
- Considera diferentes estados (cargando, éxito, error)

**Para localStorage**

- Ten cuidado con el tamaño de los datos (localStorage tiene límites)
- Siempre maneja el caso de que el usuario tenga localStorage deshabilitado
- Considera usar un prefijo para las claves (jobApp_filters en lugar de solo filters)

**Para el manejo de errores**

- Sé específico en los mensajes de error
- Proporciona acciones claras al usuario
- No muestres errores técnicos al usuario final
- Registra los errores en la consola para debugging


## **Problemas con la etiqueta title**

**El problema con useEffect**

Es habitual ver código que actualiza el título de la página usando useEffect:


```
useEffect(() => {
  document.title = 'Mi aplicación React'
}, [])

```

Si bien esto funciona, no es la forma más limpia de hacerlo en React. Existe una alternativa más elegante y declarativa.

**La solución: usar `<title>` directamente**

React permite usar etiquetas de SEO como `<title>` o `<meta>` directamente dentro del JSX, sin necesidad de manipular el DOM manualmente.

En lugar de usar useEffect, puedes simplemente renderizar la etiqueta:

Ventajas de este enfoque

- ✅ Más declarativo - El título es parte del render
- ✅ Menos código - No necesitas un hook adicional
- ✅ Más React - Todo está en el JSX
- ✅ Actualización automática - Se actualiza con cada render


**El problema oculto: duplicación del título**

Sin embargo, al implementar esta solución, aparece un problema inesperado. Si inspeccionas el DOM en las DevTools del navegador, verás que aparecen dos etiquetas `<title>` en el `<head>`.


## **Técnica de debounce en el buscador**

Ya tenemos varios filtros implementados: custom hooks, paginación, loading, y más. Pero falta uno clave: el filtro por texto en tiempo real.

El problema es que actualmente, cada tecla que el usuario escribe dispara una llamada a la API. Si escribes “React”, se generan 5 peticiones diferentes (una por cada letra), cuando en realidad solo necesitamos una al final.

**¿Por qué es un problema?**

1. Consumo innecesario de recursos

Cada petición consume:

- Ancho de banda
- Procesamiento del servidor
- Tiempo de respuesta


2. Peticiones duplicadas

3. Race conditions

Las peticiones pueden llegar en diferente orden al que se enviaron. Esto puede causar que:

- La respuesta de “Re” llegue después de “React”
- Se muestren resultados incorrectos
- La UI se actualice con datos obsoletos


**¿Qué es debounce?**

Debounce es una técnica que retrasa la ejecución de una función hasta que el usuario deja de escribir durante un tiempo específico.

El debounce funciona igual:

- Usuario escribe una letra → temporizador empieza (500ms)
- Usuario escribe otra letra → temporizador se reinicia (500ms)
- Usuario para de escribir → después de 500ms se ejecuta la búsqueda


Necesitamos cambiar el comportamiento para que:

✅ Actualice el input al momento (para que el usuario vea lo que escribe)

✅ Pero espere antes de llamar a la API (usando debounce)


**¿Dónde guardar el ID del timeout?**

Para implementar debounce necesitamos guardar el ID del timeout. Pero ¿dónde lo guardamos?


**Implementación del debounce**

```
let timeoutId = null // Variable externa que persiste entre renders

const useSearchForm 
```


**Flujo de ejecución**

Usuario escribe “React”:

1. Escribe 'R'
   - setSearchText('R') ✅ input muestra "R"
   - clearTimeout() (no hay timeout previo)
   - setTimeout → espera 500ms

2. Escribe 'e' (han pasado 100ms)
   - setSearchText('Re') ✅ input muestra "Re"
   - clearTimeout() ❌ CANCELA el timeout de 'R'
   - setTimeout → espera 500ms

3. Escribe 'a' (han pasado 200ms)
   - setSearchText('Rea') ✅ input muestra "Rea"
   - clearTimeout() ❌ CANCELA el timeout de 'Re'
   - setTimeout → espera 500ms

4. Escribe 'c' (han pasado 300ms)
   - setSearchText('Reac') ✅ input muestra "Reac"
   - clearTimeout() ❌ CANCELA el timeout de 'Rea'
   - setTimeout → espera 500ms

5. Escribe 't' (han pasado 400ms)
   - setSearchText('React') ✅ input muestra "React"
   - clearTimeout() ❌ CANCELA el timeout de 'Reac'
   - setTimeout → espera 500ms

6. Usuario para de escribir
   - Pasan 500ms...
   - ✅ SE EJECUTA onTextFilter('React')
   - ✅ Una sola petición a la API


**¿Qué pasaría sin clearTimeout?**
Si no cancelamos los timeouts anteriores:

Las llamadas se retrasan el tiempo del timeout, pero sigue sucediendo todas.

**Detalles importantes de la implementación**

1. La comprobación if (timeoutId)

```
if (timeoutId) {
  clearTimeout(timeoutId)
}

```

2. Evitar que el formulario dispare llamadas duplicadas

Observa esta parte del handleSubmit:

```
const handleSubmit = (event) => {
  event.preventDefault()

  // Ignorar si el evento viene del input de texto
  if (event.target.name === idText) {
    return
  }

  // ... resto del código
}
```

¿Por qué necesitamos esta validación? Porque el input de texto está dentro de un formulario, y en algunos casos el formulario podría disparar un submit al cambiar el input.

se hace lo siguiente:

```
const handleSubmit = (event) => {
  event.preventDefault()

  // Ignorar si el evento viene del input de texto
  if (event.target.name === idText) {
    return
  }

  // ... resto del código
}
```


3. Uso de event.currentTarget vs event.target

Usamos event.currentTarget en lugar de event.target porque:

- event.target: El elemento que disparó el evento (puede ser un input interno)
- event.currentTarget: El elemento al que está adjunto el listener (el formulario completo)


**Recomendaciones sobre el tiempo de debounce**

El tiempo de espera ideal depende del caso de uso:

⚡ Demasiado corto (< 200ms)

- Aún genera demasiadas peticiones
- Usuario típico escribe una letra cada 200-300ms
- No hay suficiente mejora

🐌 Demasiado largo (> 1000ms)

- Se siente lento y poco responsive
- El usuario piensa que la app no funciona
- Mala experiencia de usuario


✅ Tiempo ideal: 300-500ms

`setTimeout(() => onTextFilter(text), 500) // ✅ Equilibrado`

- Balance perfecto entre rendimiento y UX
- Usuario promedio escribe una palabra completa
- Se siente instantáneo pero optimizado


Resumen
En esta clase has aprendido:

- ✅ Qué es debounce y por qué es necesario para optimizar peticiones
- ✅ Diferencia entre variables internas y externas en React
- ✅ Por qué las variables internas se reinician en cada render
- ✅ Cómo usar variables externas para mantener valores entre renders
- ✅ Cómo implementar debounce usando setTimeout y clearTimeout
- ✅ Por qué es crucial usar clearTimeout para cancelar timeouts anteriores
- ✅ Diferencia entre event.target y event.currentTarget
- ✅ Cómo prevenir llamadas duplicadas desde el formulario
- ✅ Tiempos ideales de debounce según el caso de uso


**Ventajas finales**

La implementación de debounce proporciona:

- 🚀 Mejor rendimiento: Menos peticiones a la API
- 💰 Ahorro de recursos: Menor consumo de ancho de banda
- ⚡ Mejor UX: Evita lag por múltiples peticiones
- 🐛 Sin race conditions: Una sola petición final
- 🎯 Búsquedas más precisas: El usuario termina de escribir antes de buscar


## **Hook useRef: referencias y valores que persisten entre renders**

tenemos un pequeño apaño que hay que corregir: estamos usando una variable global para guardar el timeoutId del debounce. Ha llegado el momento de usar useRef para hacerlo bien.

**Contexto: cómo estaba el proyecto**

Recordatorio rápido de lo que ya teníamos:

- Home con un buscador de ofertas
- Navegación a la página de resultados
- Paginación funcionando
- Filtros por tecnología, ubicación, experiencia
- Un buscador por texto con debounce para evitar hacer una petición por cada letra