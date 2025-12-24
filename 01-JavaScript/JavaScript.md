
## **Javascript**
Es uno de los lenguajes mas populares del mundo
Curso en este enlace --> (aprendejavascript.dev)

**Condicional If**

```
if (condición) {
  // código que se ejecuta si la condición es verdadera
}
```

Ejemplo practico:
```
const edad = 17

if (edad >= 18) {
  console.log('Eres mayor de edad')
} else if (edad >= 16) {
  console.log('Eres casi mayor de edad')
} else {
  console.log('Eres menor de edad')
}
```

**Bucles while**
Ejemplo práctico
```
// iniciamos la variable fuera del bucle
let cuentaAtras = 10

// mientras la cuenta atrás sea mayor que 0
while (cuentaAtras > 0) {
  // mostramos el valor de la cuenta atrás en cada iteración
  console.log(cuentaAtras)
  // restamos 1 a la cuenta atrás
  cuentaAtras = cuentaAtras - 1
}

console.log('¡Despegue! 🚀')
```


Tenemos ***break*** and ***continue*** como dos parametros interesantes en el bucle.
Ejemplo con estos parámetros
```
let cuentaAtras = 10

while (cuentaAtras > 0) {
  console.log(cuentaAtras)
  cuentaAtras = cuentaAtras - 1

  // si la cuenta atrás es 5, salimos del bucle
  if (cuentaAtras === 5) {
    break // <---- salimos del bucle
  }
}

let cuentaAtras = 10
while (cuentaAtras > 0){
    cuentaAtras = cuentaAtras - 1
    // si la cuenta atras es un número par ...
    if (cuentaAtras % 2 === 0){
        continue // Saltamos a la siguiente iteración
    }
    console.log(cuentaAtras)
}
console.log("¡Despegue! 🚀")
```

**Bucles con *do while***
Es un bucle que a diferencia del while se ejecuta siempre una vez.
```
do {
  // código que se ejecuta al menos una vez
} while (condición)
```

Vamos a hacer un buble que me pregunte si quiero estar siempre en el bucle

```
let resultado
do{
    respuesta = confirm('¿Quieres seguir en el bucle?')
}while(respuesta)
```

Ahora vamos a ver las **expresiones y declaraciones**
Las declaraciones en JavaScript son sentencias que definen la creación de una variable, función o clase. Podríamos decir que las declaraciones son como las instrucciones que le damos a JavaScript para que haga algo.
Las declaraciones no generan un resultado o valor

Las expresiones en JavaScript son sentencias que producen un valor. Las expresiones pueden ser tan simples como un solo número o una cadena de texto, o tan complejas como el cálculo de una operación matemática, la evaluación de diferentes valores o la llamada a una función.

Ejemplos de declaraciones
```
  let name = 'jhonq'
  const age = 18
```

Expresiones devuelven algo
```
  18 > 25 && 'a' === 'a'
```
En las condiciones if, siempre ponemos expresiones.


**Bucles con for**
La estructura de control for en JavaScript es muy útil para ejecutar una serie de instrucciones un número determinado de veces. A diferencia de while que usa una condición para determinar si se ejecuta o no el bloque de código, for usa un contador que se incrementa en cada iteración hasta que se cumple una condición.

la sintaxis de for es la siguiente
```
for(inicialización; condición; actualización){
  //Código a ejecutar
}
```
Ejemplo de uso

```
for (let number = 1; number <= 10; number++) {
  console.log(number)
}
```

otro ejemplo 
```
for(let i= 10; i>=0; i--){
    if(i===0){
        console.log('¡Despegue 🚀!')
    } else {
        console.log('Faltan ' + i + ' segundos')
    }
}
```

Llevando más alla el bucle for
```
for(let i = 0, j = 5; i < 5; i++, j--){
    console.log(i,j)
}
```

Al igual que en while, for también tiene las palabras reservadas continue y break para controlar el flujo de ejecución del bucle.
Recuerda que continue se usa para saltar a la siguiente iteración del bucle y break para salir del bucle.
Ejemplo con break and coontinue
```
for (let i = 0; i < 10; i++) {
  const esPar = i % 2 === 0
  if (esPar) {
    continue
  }

  // Solo mostramos este consola.log si es impar
  console.log(i)

  // Salimos del bucle al llegar al 7
  if (i === 7) {
    break
  }
}
```
Bucles anidados con for
Ejemplo con las tablas de multiplicar
```
for (let i = 1; i <= 10; i++) {
  for (let j = 1; j <= 10; j++) {
    const resultado = i * j
    console.log(i + ' x ' + j + ' = ' + resultado)
  }
}
```

Condiciones con **Switch**
En JavaScript, la sentencia switch es una estructura de control que nos permite ejecutar diferentes bloques de código dependiendo del valor de una expresión. Esta estructura es útil cuando queremos reallizar diferentes acciones basadas en una única variable.

La sentencia switch evalúa una expresión, comparando el valor con los diferentes casos que le hemos definido. Si hay coincidencia ejecuta el bloque de código asociado. Para ello, se utiliza la sentencia break para separar cada caso y evitar que se sigan evaluando el resto de casos.

```
const dia = 'lunes'

switch (dia) {
  case 'lunes':
    console.log('¡Hoy es lunes! 😢')
    break

  default:
    console.log('No es lunes, YAY! 🚀')
    break
}
```

Un ejemplo más completo:
```
const dia = new Date().getDay()

// segun el dia de la semana, mostramos un mensaje diferente
switch (dia) {
  case 0:
    console.log('¡Hoy es domingo! 😴')
    break
  case 1:
    console.log('¡Nooo, es lunes! 😢')
    break
  case 2:
    console.log('¡Hoy es martes! 🥵')
    break
  case 3:
    console.log('¡Hoy es miércoles! 🤓')
    break
  default:
    console.log('Se acerca el fin de! 🚀')
    break
}
```
No se te olvido poner el break siempre después de cada case.
El patron swtich(true). Esto es, en lugar de evaluar una expresión, evalúa una condición ignorando por completo el valor de la expresión.


### **Tu primera función**
Una función es un bloque de código que se puede ejecutar siempre que se necesite.
```
function saludar(){
  console.log('Hola, Miguel')
}
```

una función realmente util
`Math.random()`
`Math.floor()`

Vamos a crear una función que nos devuelva un número aleatorio entre 0 y 10
```
function getRandomNumber(){
    // recuperamos un número alleatorio entre 0 y 1
    const random = Math.random()

    // lo multtiplicamos por 10 para que esté entre o y 10
    const mult = random * 10

    // redondeamos hacia abajo para que esté entre 0 y 9
    const rounded = Math.floor(mult)

    // le sumamos uno para que esté enre 1 y 10
    const result = rounded + 1

    // devolvemos el resultado
    return result
}
```
<br/>

**Parámetros**

Las funciones pueden manejar parámetros. Los valores que le pasamos a la función cuando la llamamos son los argumentos. Y a los valores que recibe la función, se les llama parámetros.

```
// la función suma tiene dos parámetros: a y b
function sumar(a, b) {
  return a + b
}

// cuando llamamos a la función, le pasamos dos argumentos: 2 y 3
const resultadoSuma = sumar(2, 3)
```
Las funciones son ciudadanos de primera clase en js, se puede asignar a variables. de esta forma se puede hacer lo siguiente:

```
function saludar(nombre) {
  console.log('¡Hola, ' + nombre + '!')
}

function despedir(nombre) {
  console.log('¡Adiós, ' + nombre + '!')
}

// Función que recibe OTRA FUNCIÓN como parámetro
function procesarUsuario(nombre, accion) {
  accion(nombre) // Ejecutamos la función que nos pasaron
}

// Pasamos diferentes funciones como parámetros
procesarUsuario('Ana', saludar)   // ¡Hola, Ana!
procesarUsuario('Luis', despedir) // ¡Adiós, Luis!
```

También se pueden usar funciones sin nombre, es útil para funciones flecha. 
```
// Función anónima pasada directamente
calcular(10, 2, function(a, b) {
  return a / b
})
// El resultado es: 5

// O usando funciones flecha (las veremos más adelante)
calcular(4, 3, (a, b) => a ** b) // El resultado es: 64 (4 elevado a 3)
```

Aquí tenemos otros ejemplo de uso de funciones como una variable
```
function repetirAccion(veces, accion) {
  for (let i = 0; i < veces; i++) {
    accion(i)
  }
}

// Diferentes acciones
repetirAccion(3, function(numero) {
  console.log('Iteración número: ' + numero)
})

repetirAccion(5, function(numero) {
  console.log('⭐'.repeat(numero + 1))
})
```
<br/>

**Function expression**

Existen dos formas más de declarar funciones en JS, function expression y arrow function:

Una function expression es una función que se asigna a una variable. Por ejemplo:
```
// esto es una function expression
const sum = function (a, b) {
  return a + b
}

// esto es una declaración de función
function sum(a, b) {
  return a + b
}
```

El comportamiento es muy similar al de una función declarada con la palabra clave function. Sin embargo, hay una diferencia muy importante entre ambas que debes conocer: el hoisting.

El hoisting es un término que se usa para describir cómo JavaScript parece que mueve las declaraciones funciones al principio del código, de forma que las puedes usar incluso antes de declararlas. Por ejemplo:

```
sum(1, 2) // 3

function sum(a, b) {
  return a + b
}
```

Con las funciones expression no se aplica el hoisting
```
sum(1, 2) // ❌ ReferenceError: sum is not defined

const sum = function (a, b) {
  return a + b
}
```

Esto daría error.
<br/><br/>

**Funciones flecha**

Son una forma mas concisa de crear funciones en javascript, y se han vuelto muy populares. 

Tienen ciertas ventajas cobre las funciones regulares en Javascript.
- Sintaxis más concisa.
- Return implicito
- funciones anónimas más legibles.


Tenemos algunos ejemplos:
```
// Declaración de función regular
function sumar(a, b) {
  return a + b
}

// Función flecha
const sumarFlecha = (a, b) => {
  return a + b
}

// Función flecha con return implícito
const sumarFlecha = (a, b) => a + b
```
<br/>

**Recursividad**

Una función se llama a si misma. Tenemos que poner una condición base para que la función no se llame infinitamente. 

Aquí tenemos dos ejemplos:

```
function sumar(n){
    if (n === 0){
        return 0
    }else {
        return n + sumar(n-1)
    }
}


function fibonacci(n){
    if(n === 0){
        return 0
    } else if (n === 1) {
        return 1
    }else {
        return fibonacci(n - 1) + fibonacci(n - 2)
    }
}
```
<br/><br/>

**Scope(Ámbito)**

El scope (ámbito) es el contexto en el que los valores y las expresiones son "visibles" o pueden ser referenciados.
Si una variable u otra expresión no está en el scope actual, entonces no está disponible para su uso. En el siguiente ejemplo se explica esta situación:

```
let nombre = 'Ana' // Variable global

function saludar() {
  let apellido = 'García' // Variable local
  console.log(nombre + ' ' + apellido) // Puede acceder a ambas
}

saludar() // "Ana García"
console.log(nombre) // "Ana" ✅
console.log(apellido) // ❌ Error: apellido is not defined
```
<br/>

**Cádena de ámbitos**

El ámbito global es el que tenemos en la raíz de nuestro código. Lo importante que debes tener en cuenta es que los ámbitos inferiores pueden acceder a los superiores pero no al revés.

Cuando tenemos múltiples scopes y variables con el mismo nombre, la prioridad es la siguiente:

- Scope local (función actual)
-  Scope de función padre
-  Scope global

Ver ejemplo:

```
let name = 'Global'

function external() {
  let name = 'External'
  
  function internal() {
    let name = 'Internal'
    console.log(name) // "Internal" - prioridad local
  }

  internal()
  console.log(name) // "External" - prioridad local
}

external()
console.log(name) // "Global" - scope global
```

Tenemos tres tipos de scope:
1. Scope global. Variables y funciones declaradas en el nivel más alto del código.
2. Scope de Function. Variables declaradas dentro de una función.
3. Scope de bloque (con let y const). Variables declaradas dentro de {} (if, for, while, etc.).

Importante ver no respeta el scope de bloque, pero let y const sí, igualmente a día de hoy deberías evitar usar var y usar siempre let y const. 
Ver ejemplo:
```
if (true) {
  let dentroDelBloque = 'Solo aquí'
  var fueraDelBloque = 'Disponible fuera'
  
  console.log(dentroDelBloque) // ✅ Funciona
}

// console.log(dentroDelBloque) // ❌ Error
console.log(fueraDelBloque) // ✅ "Disponible fuera"
```
<br/>

**Resumiendo:**

**Scope (Ámbito)**

* **Determina dónde** puedes acceder a variables y funciones
* **Jerarquía:** Los scopes hijos acceden a los padres, pero no al revés
* **Tipos:** Global, Función, Bloque y Módulo

**Cadena de Scope**

* JavaScript busca variables desde el scope local hacia el global
* **Prioridad**: Local → Padre → Global

**Diferencias Importantes**

* `var`: Scope de función (ignora bloques)
* `let/const`: Scope de bloque

**Ventajas del Scope**

* ✅ Encapsulación de datos
* ✅ Prevención de conflictos de nombres
* ✅ Organización del código
* ✅ Seguridad y privacidad

<br/>

**Closures**

Un closure (clausura) es cuando una función "recuerda" las variables de su scope padre, incluso después de que esa función padre haya terminado de ejecutarse.

En otras palabras, un closure te permite acceder al scope de una función externa desde una función interna. Los closures se crean cada vez que se define una función.

Ver ejemplo:
```
function crearContador() {
  let cuenta = 0 // Variable en el scope padre
  
  return function() {
    cuenta++ // La función interna "recuerda" cuenta
    return cuenta
  }
}

const contador = crearContador()

console.log(contador()) // 1
console.log(contador()) // 2
console.log(contador()) // 3

// ¡La variable 'cuenta' sigue existiendo!

```

Un ejemplo práctico es que se pueden usar múltiples contadores de esta función creada
```
const contador1 = crearContador()
const contador2 = crearContador()


console.log(contador1()) // 1
console.log(contador1()) // 2

console.log(contador2()) // 1 (independiente)
console.log(contador1()) // 3
console.log(contador2()) // 2
```

Cada contador tiene su propia copia de la variable `cuenta`, esto es la magia de los closures.
<br/><br/>

**Tambien con parámetros**

No sólo pasa con las variables dentro de la función, también podemos acceder a los parámetros de la función padre.

```
function crearSaludador(saludo) {
  return function(nombre) {
    return saludo + ', ' + nombre + '!'
  }
}

const saludarEnEspanol = crearSaludador('Hola')
const saludarEnIngles = crearSaludador('Hello')
const saludarEnFrances = crearSaludador('Bonjour')

console.log(saludarEnEspanol('Ana'))    // "Hola, Ana!"
console.log(saludarEnIngles('John'))    // "Hello, John!"
console.log(saludarEnFrances('Marie'))  // "Bonjour, Marie!"
```

Una utilidad de los closures es crear datos privador. De forma que no se pueda acceder a ellos desde fuera de la función, pero sí desde dentro. Así podemos devolver un objeto con métodos que nos permitan acceder a los datos prrivador y asegurarnos que no se puedan modificar desde fuera. 

Por ejemplo:
```
function crearPersona(nombreInicial) {
  let nombre = nombreInicial // Variable "privada"
  let edad = 0
  
  return {
    getNombre: function() {
      return nombre
    },
    setNombre: function(nuevoNombre) {
      nombre = nuevoNombre
    },
    getEdad: function() {
      return edad
    },
    cumplirAnos: function() {
      edad++
      return edad
    }
  }
}

const persona = crearPersona('Juan')

console.log(persona.getNombre()) // "Juan"
persona.setNombre('Carlos')
console.log(persona.getNombre()) // "Carlos"
console.log(persona.cumplirAnos()) // 1

// No podemos acceder directamente a las variables privadas
console.log(persona.nombre) // undefined
console.log(persona.edad)   // undefined
```
<br/>


**Closures vs variables globales**

No hay que confundir los closures con las variables globales. Son dos conceptos muy distintos y, de hecho, las closures pueden ser una solución para evitar el uso de variables globales y algunos problemas que pueden surgir con ellas:

<br/>

**Ventajas de los Closures**

**✅ Beneficios**
* **Encasuplación**: datos privados y protegidos
* **Persistencia**: Las variables mantienen su estado
* **Flexibilidad**: Funciones configurables y reutilizables
* **Modularidad**: Código organizado y limpio
* **Memoria**: Cada closure mantiene su propio contexto

**⚠️ Consideraciones**

* **Memoria**: Los closures mantienen referencias a variables, pueden consumir más memoria
* **Complejidad**: Pueden hacer el código más difícil de entender para principiantes

**Los datos clave de las closures**
* Son funciones que "recuerdan" variables de su scope padre
* Se crean automáticamente cuando defines funciones anidadas
* Mantienen acceso a variables incluso después de que la función padre termine

**Características Principales**
* ✅ **Persistencia** de variables
* ✅ **Encapsulación** de datos
* ✅ **Creación** de funciones especializadas
* ✅ **Mantenimiento** de estado privado

**Ventajas**
* ✅ Código más limpio y organizado
* ✅ Datos protegidos de modificaciones externas
* ✅ Funciones reutilizables y configurables
* ✅ Patrones avanzados de programación

<br/><br/>

### **Arrays: Colecciones de elementos**
Los arrays son colecciones de objetos:

```
let array1 = [1,2,3,4,5]
```

Los elementos dentro del array ppueden ser de cualquier tipo. 
Para acceder a los elementos de un array usamos:

```
const numbers = [1, 2, 3, 4, 5]

console.log(numbers[0]) // 1
console.log(numbers[2]) // 3
```

Igualmente se pueden modificar los elementos de un array:
```
const numbers = [1, 2, 3, 4, 5]

numbers[0] = 10
numbers[2] = 30

console.log(numbers) // [10, 2, 30, 4, 5]
```
<br>

**Métodos y propiedades de Array**
longitud --> `length`
Añadir elementos al array --> `array.push(el)`, devuelve la nueva longitud del array.
Para eliminar el último elemeneto --> `array.pop(el)`, nos devuelve el elemento eliminado.
Eliminar el primer elemento --> `array.shift(el)` --> nos devuelve el elemento elminado
Añadir un nuevo elemento al principio del array --> `array.unshift(el)` --> Nos devuelve la longitud del array.
Para añadir varios elementos  --> `array.push('el1', 'el2', 'e l 3')`

Para concatenar arrays usamos `array1.concat(array2)`
Otra forma de concatenar es usando el spreadoperatos `let newarray = [...numbers1, ...numbers2]`


**Iteracción y recorridos de Arrays**

Con while podemos hacer
```
let frutas = ['🍎', '🍌', '🍓']
let i = 0 // lo usaremos como índice

while (i < frutas.length) {
  console.log(frutas[i]) // imprime el elemento en la posición i
  i++ // incrementamos el índice en 1 para la siguiente iteración
}

```

Con for podemos hacer:

```
let frutas = ['🍎', '🍌', '🍓']

for (let i = 0; i < frutas.length; i++) {
  console.log(frutas[i]) // imprime el elemento en la posición i
}
```

**Bucles for ... of**
Ejemplo

```
for (let fruta of frutas){
  console.log(fruta)
}
```

**Método `forEach()`**
El ejemplo sería el siguiente:
```
frutas.forEach((el, index)=>{
  console.log('index: ' + index)
  console.log(el)
})
```

Cada uno de estos métodos tiene sus propios casos de uso. `for` y `while` son más generales y te permiten controlar el índice manualmente, lo que es útil si necesitas saltar a índices específicos, cambiar el orden de iteración o salir del bucle antes de que se complete.

`for...of` es más fácil de usar cuando solo necesitas los valores de un array y no te importa el índice. Es especialmente útil también cuando estás trabajando con iterables que no son arrays, como las cadenas de caracteres o los conjuntos (sets).

Finalmente, `forEach` es una forma muy eficiente y legible de iterar sobre un array si no necesitas break y si no necesitas controlar manualmente el índice.

**Buscar en Arrays**

Existen varios metodos que te permiten buscar,, `indexOf, some, every, find, findIndex` e `includes`.

El método `indexOf` te permite encontrar la posición de un elemento dentro de un Array. Si el elemento no existe, entonces retorna -1.
```
const emojis = ['✨', '🥑', '😍']

const posicionCorazon = emojis.indexOf('😍')

console.log(posicionCorazon) // -> 2

```

El método `includes` determina si un Array incluye un determinado elemento, devolviendo true o false según corresponda.
```
const emojis = ['✨', '🥑', '😍']

const tieneCorazon = emojis.includes('😍')

console.log(tieneCorazon) // -> true
```

El método .includes() también funciona con las cadenas de texto.


El método `some` te permite verificar si al menos uno de los elementos de un Array cumple con una condición. Si al menos uno de los elementos retorna true, entonces el método some retorna true. Si ningunoo de los elementos retorna true, entonces el metodo retorna false. La condición de busqueda de some puede ser más sofisticada.

```
const emojis = ['✨', '🥑', '😍']

const tieneCorazon = emojis.some(emoji => emoji === '😍')
console.log(tieneCorazon) // -> true
```

```
const names = ['Leo', 'Isa', 'Ían', 'Lea']

const tieneNombreLargo = names.some(name => name.length > 3)
console.log(tieneNombreLargo) // -> false
```

Algo importante a tener en cuenta es que el método some deja de iterar sobre el Array en cuanto encuentra un elemento que cumple con la condición.


`every`, todos los elementos cumplen con la condición?, El método `every` te permite verificar si todos los elementos de un Array cumplen con una condición.
Si todos los elementos retornan true, entonces el método every retorna true. Si al menos uno de los elementos retorna false, entonces el método every retorna false.

```
// ¿Todos los emojis son felices?
const emojis = ['😀', '😂', '😍', '😭', '🥺', '😎']
const todosSonFelices = emojis.every(emoji => emoji === '😀')
console.log(todosSonFelices) // -> false

// ¿Todos los números son pares?
const numbers = [2, 4, 7, 10, 12]
const todosSonPares = numbers.every(number => number % 2 === 0)
console.log(todosSonPares) // -> false

// ¿Todos los strings son mayores a 3 caracteres?
const names = ['Miguel', 'Juan', 'Itziar', 'Isabel']
const todosLosNombresSonLargos = names.every(name => name.length > 3)
console.log(todosLosNombresSonLargos) // -> true
```

El método `find` devuelve el primer elemento que cumpple con la condición. Al hacerlo te devuelve el elemento en sí. no un valor booleano. Hay que pasarle una función como argumento. 

```
const numbers = [13, 27, 44, -10, 81]
// encuentra el primer número negativo
const firstNegativeNumber = numbers.find(number => number < 0)

console.log(firstNegativeNumber) // -> -10

```

Si no encuentra ningún elemento, retorna undefined. 

``findIndex` devuelve el ìndice del primer elemento que cumple con la condición
el método findIndex es similar a find. pero en lugar de devolver el elemento que cumple con la condición, devuelve el índice de ese elemento.

```
const numbers = [13, 27, 44, -10, 81]

// encuentra el índice del primer número negativo
const firstNegativeNumberIndex = numbers.findIndex(number => number < 0)

console.log(firstNegativeNumberIndex) // -> 3

// ahora puedes usar el índice para acceder al elemento
console.log(numbers[firstNegativeNumberIndex]) // -> -10
```

Si no encuentra ningún elemento que cumpla con la condición, el método findIndex retorna -1.

Al igual que some, el método every deja de iterar sobre el Array en cuanto encuentra un elemento que no cumple con la condición.


**Ordenamiento de Arrays**

Por ejemplo, para ordenar los números de menor a mayor, puedes usar la siguiente función de comparación:
```
let numeros = [5, 10, 2, 25, 7]

numeros.sort(function(a, b) {
  return a - b
})

console.log(numeros) // [2, 5, 7, 10, 25]
```

Para mayor a menor
```
let numeros = [5, 10, 2, 25, 7]

numeros.sort(function(a, b) {
  return b - a
})

console.log(numeros) // [25, 10, 7, 5, 2]
```

Si quieres obtener un array sin modificar el original puedes usar toSorted()

```
let numeros = [5, 10, 2, 25, 7]

let numerosOrdenados = numeros.toSorted((a, b) => {
  return a - b
})

console.log(numerosOrdenados) // [2, 5, 7, 10, 25]
console.log(numeros) // [5, 10, 2, 25, 7]
```

Otra forma:
```
let numeros = [5, 10, 2, 25, 7]

const copiaNumeros = [...numeros]
// ordenamos la copia y no el original
copiaNumeros.sort((a, b) => a - b)

console.log(copiaNumeros) // [2, 5, 7, 10, 25]
console.log(numeros) // [5, 10, 2, 25, 7]
```

**Transformar arrays**

Con `filter` se puede obtener un nuevo array con los elementos que cumplan una condición. Por ejemplo:
```
const numbers = [1, 2, 3, 4, 5, 6, 7]

const evenNumbers = numbers.filter(function (number) {
  return number % 2 === 0
})

console.log(evenNumbers) // [2, 4, 6]
```

O queremos quedarnos con todas las cadenas de texto que tengan la letra a:

```
const strings = ['hola', 'adiós', 'casa', 'coche', 'perro', 'gato']

// en las cadenas de texto podemos usar el método `includes`
// para saber si una cadena contiene otra:
const stringsWithA = strings.filter(string => string.includes('a'))

console.log(stringsWithA) // ['hola', 'adiós', 'casa', 'gato']
```

`map`--> Un nuevo array con los elementos tranformados. Este método crea un nuevo array de la misma longitud que el original, pero con los elementos transformados por una función que le pasamos como parámetro. 

```
const numbers = [1, 2, 3]

const doubleNumbers = numbers.map((number) => {
  return number * 2
})

console.log(doubleNumbers) // [2, 4, 6]

const strings = ['hola', 'javascript', 'midu', 'programación']

const stringsLength = strings.map((string) => string.length)

console.log(stringsLength) // [4, 10, 4, 12]

```

`map + filter`, En JavaScript podemos crear un encadenamiento de métodos. Imagina que queremos crear un array con el doble de los números y sólo quedarnos con los que sean mayores que 5. se puede hacer así:

```
const numbers = [1, 2, 3, 4, 5, 6, 7]

const numsGreaterThanFive = numbers
  .map(number => number * 2) // [2, 4, 6, 8, 10, 12, 14]
  .filter(number => number > 5) // [6, 8, 10, 12, 14]

console.log(numsGreaterThanFive) // [6, 8, 10, 12, 14]
```

También podríamos hacerlo al revés,

```
const numbers = [1, 2, 3, 4, 5, 6, 7]

const doubleEvenNumbers = numbers
  .filter(number => number % 2 === 0) // [2, 4, 6]
  .map(number => number * 2) // [4, 8, 12]

console.log(doubleEvenNumbers) // [4, 8, 12]
```

`Reduce`, un único valor a partir de un array.
El método reduce es un poco más complejo que los anteriores. Este método te permite crear un único valor a partir de un Array.

```
const numbers = [1, 2, 3]

const sum = numbers.reduce((accumulator, currentNumber) => {
  return accumulator + currentNumber
}, 0) // <- el 0 es el valor inicial

console.log(sum) // 6
```

```
const numbers = [1, 2, 3, 4, 5, 6, 7]

const doubleEvenNumbers = numbers.reduce((accumulator, currentNumber) => {
  const isEven = currentNumber % 2 === 0
  const doubled = currentNumber * 2
  const isGreaterThanFive = doubled > 5

  // si es par y mayor que 5, lo añadimos al array
  if (isEven && isGreaterThanFive) {
    // para ello devolvemos un nuevo array con el valor actual
    return accumulator.concat(doubled)
  } else {
    // si no, devolvemos lo que ya teníamos
    return accumulator
  }
}, []) // <- el array vacío es el valor inicial

console.log(doubleEvenNumbers) // [8, 12]
```

**Matrices**

Una matriz es una colección de elementos dispuestos en filas y columnas. En términos más sencillos y en js, podemos representar una matriz como un array de arrays.

Creación de matrices
```
const matriz = [
  [1, 2, 3],
  [4, 5, 6]
]

let numero = matriz[1][2]
console.log(numero) // -> 6
```

Iteración sobre matrices


```
for (let i = 0; i < matriz.length; i++){
  for(let j = 0; j< matriz.length; j++){
    console.log(matriz[i][j])
  }
}
```

También se puede usar forEach()

```
matriz.forEach((fila, filaIndex) => {
  fila.forEach((elemento, columnaIndex) => {
    console.log('Fila ' + filaIndex)
    console.log('Columna ' + columnaIndex)
    console.log('Elemento ', elemento)
    console.log('')
  })
})

```

El juego de tres en raya es un ejemplo clásico para las matrices

Tenemos la siguiente matriz
```
const tablero = [
  ['X', 'O', 'X'],
  ['O', 'X', 'O'],
  ['O', 'O', 'X']
]

// Verifica las líneas horizontales
for (let i = 0; i < 3; i++) {
  if (
    tablero[i][0] === tablero[i][1] &&
    tablero[i][1] === tablero[i][2]
  ) {
    console.log(`El ganador es: ${tablero[i][0]}`);
  }
}

// Verifica las líneas verticales
for (let i = 0; i < 3; i++) {
  if (
    tablero[0][i] === tablero[1][i] &&
    tablero[1][i] === tablero[2][i]
  ) {
    console.log(`El ganador es: ${tablero[0][i]}`);
  }
}

// Verifica la diagonal de arriba izquierda a derecha abajo
if (
  tablero[0][0] === tablero[1][1] &&
  tablero[1][1] === tablero[2][2]
) {
  console.log(`El ganador es: ${tablero[0][0]}`);
}

// Verifica la diagonal de derecha arriba a izquierda abajo
if (
  tablero[0][2] === tablero[1][1] &&
  tablero[1][1] === tablero[2][0]
) {
  console.log(`El ganador es: ${tablero[0][2]}`);
}

```

**Algoritmos con arrays**

Los algoritmos son una serie de pasos que se dan para resolver un problema. En este caso vamos a ver algunos algoritmos que se pueden realizar con arrays.

Algoritmo para encontrat el número mayor

```
function findMaxAlgorithm(array) {
  let max = array[0] // recuperamos el primer elemento del array

  // recorremos el array desde el segundo elemento
  for (let i = 1; i < array.length; i++) {
    // ¿es el elemento actual mayor que el máximo?
    if (array[i] > max) {
      // si es así, lo guardamos como nuevo máximo
      max = array[i]
    }
  }

  // devolvemos el máximo número que hemos encontrado
  return max;
}
```

En JavaScript podríamos usar el método `Math.max` para encontrar el número mayor de un array. Se usaría así: `Math.max(...array)`.


Complejidad algorítmica

Para calcular la complejidad algorítmica del algoritmoo anterior, tenemos que tener en cuenta el número de operaciones que se realizan. En nuestro ejemplo, para encontrar el mayor número de un array tenemos que recorrer todos los elementos del array. Si el array tiene 10 elementos, tendremos que recorrerlo 10 veces. Si tiene 100 elementos, tendremos que recorrerlo 100 veces. Es decir, **el número de operaciones que se realizan es igual al número de elementos del array.**
Esto sería O(n)


Búsqueda binaria

Imagina que tienes un array de números ordenados de menor a mayor. Por ejemplo [11, 18, 23, 25, 55, 88, 111, 120]
Se puede hacer por búsqueda binaria que nos permite encontrar un elemento en un array ordenado en O(log n). Es decir, el número de operaciones que se realizan es igual al logaritmo del número de elementos del array. Imagina que tenemos un array de 10 elementos. Si aplicamos la búsqueda binaria, el número de operaciones que se realizan es igual a 3. Si tenemos un array de 100 elementos, el número de operaciones que se realizan es igual a 6. Es mucho más rápido

Implementación de la búsqueda binaria

La idea de la búsqueda binaria es ir dividiendo el array en dos mitades. Si el elemento que estamos buscando es mayor que el elemento de la mitad del array, tenemos que buscar en la mitad derecha. Si el elemento que estamos buscando es menor que el elemento de la mitad del array, tenemos que buscar en la mitad izquierda. Y así sucesivamente hasta encontrar el elemento que estamos buscando.

```
function busquedaBinaria(array, elemento) {
  let index = 0 // primer elemento del array
  let final = array.length - 1 // último elemento del array a buscar
  
  // mientras el índice sea menor o igual que el final
  // seguiremos buscando
  while (index <= final) {
    // calculamos la mitad del array
    // como puede ser impar, usamos Math.floor para redondear hacia abajo
    const mitad = Math.floor((index + final) / 2)
    
    // si el elemento de la mitad es igual al elemento que estamos buscando
    // entonces hemos encontrado el elemento
    if (array[mitad] === elemento) {
      return mitad
    } else if (array[mitad] < elemento) {
      // si el elemento de la mitad es menor que
      // el elemento que estamos buscando
      // entonces tenemos que buscar en la mitad derecha
      index = mitad + 1
    } else {
      // si el elemento de la mitad es mayor que
      // el elemento que estamos buscando
      // entonces tenemos que buscar en la mitad izquierda
      final = mitad - 1
    }
  }
  
  // si llegamos hasta aquí, es que no hemos encontrado el elemento
  // devolvemos -1, para indicar que no se ha encontrado
  return -1
}
```

En JavaScript podríamos usar el método Array.prototype.indexOf para encontrar el índice de un elemento en un array. Se usaría así: array.indexOf(elemento). Pero por motivos didácticos, hemos creado nuestro propio algoritmo. Siempre que puedas, te recomiendo usar Array.prototype.indexOf en su lugar.


### **Objetos**
Los objetos en javascript son una colección de propiedades y métodos que definen un elemento através de una clave y un valor.

```
const persona = { 
  name: 'Dani',
  age: 30,
  isWorking: true
}
```

Y, claro, como hemos comentado antes, también podemos tener funciones. Cuando una función es parte de un objeto se le llama método.

```
const persona = {
  name: 'Dani',
  age: 30,
  isWorking: true,
  family: ['Miguel', 'Maria'],
  address: {
    street: 'Calle de la piruleta',
    number: 13,
    city: 'Barcelona'
  },
  walk: function () { // <- método
    console.log('Estoy caminando')
  }
}
```



**Atajos y propiedades 

Trabajar con objetos es muy común en JavaScript. En esta clase vamos a ver algunos atajos que nos permiten trabajar con ellos de forma más cómoda, tanto a la hora de crearlos como a la hora de recuperar sus propiedades.

```
const name = 'Spidey'
const universe = 42

const spiderman = {
  name, // <- automáticamente asigna el valor de la variable name =>   (name: name,)
  universe, // <- automáticamente asigna el valor de la variable universe
  powers: ['web', 'invisibility', 'spider-sense']
}

```

**Destructuracón**

```
const { universe } = spiderman
console.log(universe) // 42
```

es lo mismo que:

```
const universe = spiderman.universe
console.log(universe) // 42
```

A la hora de acceder a las propiedades existe un atajo llamado desestructuración (o destructuring en inglés) muy interesante que nos permite recuperar el valor de una propiedad y guardarlo en una variable de una.

Además, puedes recuperar tantas propiedades como quieras, separándolas por comas.

```
const { universe, name, powers } = spiderman
console.log(universe) // 42
console.log(name) // 'Spidey'
console.log(powers) // ['web', 'invisibility', 'spider-sense']
```

**Renombrar valores y valores por defecto**

```
const { universe: universeNumber } = spiderman
console.log(universeNumber) // 42
```

Si la propiedad no existe, podemos asignarle un valor por defecto:

```
const { name, isAvenger = false } = spiderman
console.log(name) // 'Spidey'
console.log(isAvenger) // false
```



**Objetos anidados y atajo**

Ya sabemos que podemos tener un objeto dentro de otro:

```
const spiderman = {
  name: 'Spidey',
  universe: 42,
  powers: ['web', 'invisibility', 'spider-sense'],
  partner: {
    name: 'Mary Jane',
    universe: 42,
    powers: ['red hair', 'blue eyes']
  }
}

console.log(spiderman.partner.name) // 'Mary Jane'
console.log(spiderman['partner']['name']) // 'Mary Jane'


const { partner } = spiderman
const { name } = partner
console.log(name) // 'Mary Jane'

//Se puede hacer en una sola línea:

const {
  partner: { name }
} = spiderman
console.log(name) // 'Mary Jane'

```

**Transformación a array e iteración**
Para iterar usamos `for  in `

Podemos convertir el objeto en un array
`Object.keys(array)`, `Object.values(array)`, `Object.entries(array)`


No confundas el bucle for...in con el de for...of que vimos en la sección de arrays. 

```
const spiderman = {
  name: 'Spidey',
  universe: 42,
  powers: ['web', 'invisibility', 'spider-sense']
}

const properties = Object.keys(spiderman)

console.log(properties.length) // 3

properties.forEach(property => {
  console.log(property)
})
```

**Operador de encadenamientoo opcional**

Si intentamos acceder a una propiedad de un objeto que no existe... ¡se romperá nuestra aplicación!.

Por suerte, existen formas de evitar que esto ocurra. En esta clase veremos algunas de ellas y presentaremos el operador de Encadenamiento Opcional, también llamado Optional Chaining.

```
const gamesystem = {
  name: 'PS5',
  price: 550,
  specs: {
    cpu: 'AMD Ryzen Zen 2',
    gpu: 'AMD Radeon RDNA 2',
  }
}

console.log(gamesystem.name) // -> PS5

console.log(gamesystem.specifications) // -> undefined

console.log(gamesystem.specifications.ram) 
// ❌ Uncaught TypeError: Cannot read property 'ram' of undefined

```

Evitando el error con un if

```
if (typeof gamesystem.specifications === 'object') {
  console.log(gamesystem.specifications.ram)
} else {
  console.log('No hay especificaciones')
}

```


Otra forma es asegurar con el ooperador `in`

```
if ('specifications' in gamesystem) {
  console.log(gamesystem.specifications.ram)
} else {
  console.log('No hay especificaciones')
}
```

Habría que hacer las siguientes comprobaciones para evitar el error:

```
if (
  'specifications' in gamesystem &&
  gamesystem.specifications !== undefined &&
  gamesystem.specifications !== null) {
  console.log(gamesystem.specifications.ram)
} else {
  console.log('No hay especificaciones')
}
```

Para eso se ha creado el Operator chaining --> Nos permite comprobar en cada paso si una propiedad es undefined`?.`

```
const gamesystem = {
  name: 'PS5',
  price: 550,
  specs: {
    cpu: 'AMD Ryzen Zen 2',
    gpu: 'AMD Radeon RDNA 2',
  }
}

console.log(gamesystem.specifications?.cpu)
// -> undefined
console.log(gamesystem.specs?.cpu)
// -> AMD Ryzen Zen 2
```


Se puede concatenar varias comprobaciones
```
// con Optional Chaining Operator
const email = user?.settings?.notifications?.email
console.log(email) // -> true
```


### Tipos de datos primitivos

#### **Métodos con tipos primitivos**
Una de las características más interesantes de JavaScript es que nos permite trabajar con tipos de datos primitivos como si fueran objetos. Los primitivos también ofrecen métodos que podemos llamar. Los estudiaremos pronto, pero primero veamos cómo trabajan porque, por supuesto, los primitivos no son objetos.

Demostrandos que los primitivos siguen siendo primitivos

```
// 1. Usando typeof
let texto = 'Hola'
console.log(typeof texto) // "string" (no "object")

// 2. Intentando asignar propiedades
texto.nuevaPropiedad = 'valor'
console.log(texto.nuevaPropiedad) // undefined (¡no se guardó!)

// 3. Comparando con objetos reales
let textoObjeto = new String('Hola')
console.log(typeof textoObjeto) // "object"
console.log(texto === textoObjeto) // false
```

Entender cómo funcionan los métodos en primitivos es crucial porque:
- Rendimiento: JavaScript crea y destruye objetos temporalmente
- Comportamiento: Explica por qué no puedes asignar propiedades a primitivos
- Debugging: Te ayuda a entender errores relacionados con tipos

Los tipos primitivos en JavaScript no son objetos, pero JavaScript nos permite trabajar con ellos como si lo fueran mediante object wrappers temporales.

Esta característica hace que el lenguaje sea más fácil de usar, pero es importante entender que:

- Los primitivos siguen siendo primitivos
- Los métodos se ejecutan en objetos temporales
- No puedes agregar propiedades persistentes a primitivos
- null y undefined no tienen object wrappers

#### **String**

El tipo string es uno de los tipos primitivos más utilizados en JavaScript.

```
// Comillas simples
let nombre = 'Miguel'

// Comillas dobles
let apellido = 'Ángel'

```

Templare literals

Hay otra forma moderna de crear cadenas de texto: los template literals. Son especialmente útiles para interpolar variables y strings multilínea.

```
let nombre = 'Ana'
let edad = 25

// Interpolación de variables
let presentacion = `Me llamo ${nombre} y tengo ${edad} años`

// Strings multilínea
let poema = `
  Roses are red,
  Violets are blue,
  JavaScript is awesome,
  And so are you!
`

// Expresiones dentro de template literals
let calculo = `El resultado de 5 + 3 es: ${5 + 3}`
```

**Métodos de búsqueda**

```
const frase = 'JavaScript es genial y JavaScript es potente'

// indexOf - encuentra la primera ocurrencia
console.log(frase.indexOf('JavaScript')) // 0
// -> significa que encontró la primera ocurrencia de 'JavaScript'
//    en la posición 0

console.log(frase.indexOf('a')) // 1
// -> significa que encontró la primera ocurrencia de 'a'
//    en la posición 1

console.log(frase.indexOf('Python')) // -1 (no encontrado)
// -> cuando no encuentra la cadena de texto, devuelve -1

// lastIndexOf - encuentra la última ocurrencia
console.log(frase.lastIndexOf('JavaScript')) // 23
// -> significa que encontró la última ocurrencia de 'JavaScript'
//    en la posición 23 de la cadena

// includes - verifica si contiene un substring
console.log(frase.includes('genial')) // true
console.log(frase.includes('Python')) // false

// startsWith y endsWith
console.log(frase.startsWith('JavaScript')) // true
console.log(frase.endsWith('potente')) // true

console.log(frase.startsWith('Python')) // false
// -> significa que la cadena de texto NO comienza con 'Python'
```

**Métodos de extracción**
Otra operación muy común es extraer una parte de la cadena de texto. Hay varios métodos.

```
const texto = 'Aprende JavaScript'

// slice - extrae una porción
console.log(texto.slice(0, 10)) // "JavaScript"
console.log(texto.slice(11)) // "Programming"
console.log(texto.slice(-11)) // "Programming" (desde el final)

// substring - similar a slice pero no acepta índices negativos
console.log(texto.substring(0, 10)) // "JavaScript"

// substr - extrae desde un índice con una longitud específica
console.log(texto.substr(11, 7)) // "Program"
```

**Métodos de transformación**

```
let texto = '  JavaScript Programming  '

// Cambio de caso
console.log(texto.toLowerCase()) // "  javascript programming  "
console.log(texto.toUpperCase()) // "  JAVASCRIPT PROGRAMMING  "

// Eliminación de espacios
console.log(texto.trim()) // "JavaScript Programming"
console.log(texto.trimStart()) // "JavaScript Programming  "
console.log(texto.trimEnd()) // "  JavaScript Programming"

// Reemplazo
let frase = 'Me gusta Python y Python es genial'
console.log(frase.replace('Python', 'JavaScript'))
// "Me gusta JavaScript y Python es genial"

// replaceAll - reemplaza todas las ocurrencias
console.log(frase.replaceAll('Python', 'JavaScript'))
// "Me gusta JavaScript y JavaScript es genial"
```

**Métodos de división y unión**

```
// split - convierte string en array
let lenguajes = 'JavaScript,Python,Java,C++'
let arrayLenguajes = lenguajes.split(',')
console.log(arrayLenguajes) // ["JavaScript", "Python", "Java", "C++"]

let frase = 'Hola mundo JavaScript'
let palabras = frase.split(' ')
console.log(palabras) // ["Hola", "mundo", "JavaScript"]

// repeat - repite el string
let risa = 'ja'
console.log(risa.repeat(3)) // "jajaja"

// padStart y padEnd - rellena el string
let numero = '5'
console.log(numero.padStart(3, '0')) // "005"
console.log(numero.padEnd(3, '0')) // "500"
```

**Métodos de verificación**

```
let codigo = 'ABC123'

// charAt - obtiene el carácter en una posición
console.log(codigo.charAt(0)) // "A"
console.log(codigo.charAt(3)) // "1"

// charCodeAt - obtiene el código Unicode
console.log(codigo.charCodeAt(0)) // 65 (código de 'A')

// match - busca coincidencias con expresiones regulares
let email = 'usuario@example.com'
let resultado = email.match(/@(.+)\./)
console.log(resultado[1]) // "example"
```

Los Strings son inmutables. Es importante recordar que los strings en JavaScript son inmutables. Esto significa que no puedes cambiar un string existente, siempre crearás uno nuevo. Así que tendrás siempre que asignar el resultado de la operación a una variable nueva.

**Comparación de Strings**

```
// Comparación exacta
console.log('JavaScript' === 'JavaScript') // true (iguales)
console.log('JavaScript' === 'javascript') // false (diferencias entre mayúsculas y minúsculas)

// Comparación sin distinguir mayúsculas/minúsculas
let a = 'JavaScript'
let b = 'javascript'
console.log(a.toLowerCase() === b.toLowerCase()) // true

// Mirar si dos cadenas de texto son diferentes
console.log('JavaScript' !== 'Python') // true
console.log('JavaScript' !== 'javascript') // true (diferencias entre mayúsculas y minúsculas)
console.log('JavaScript' !== 'JavaScript') // false (iguales)

// Orden lexicográfico
console.log('apple' < 'banana') // true
console.log('Apple' < 'apple') // true (mayúsculas van antes)
```

Usar comillas dentro de cadenas de texto

```
// Comillas dentro de strings
let comillas = 'Él dijo: "Hola mundo"'
let comillasSimplesEnDobles = "It's a beautiful day"
let comillasDobles = 'Él dijo: "Hola mundo"'
```

**Caracteres de escape**

```
// Caracteres de escape
let comillas = "Él dijo: \"Hola mundo\""
let comillasSimples = 'It\'s a beautiful day'

console.log(comillas) // "Él dijo: "Hola mundo""
console.log(comillasSimples) // "It's a beautiful day"
```

tabuladores y nuevas líneas:
```
// Tabuladores y nuevas líneas
const tabulador = "Hola\t\tMundo"
const nuevaLinea = 'Hola\nMundo'

console.log(tabulador)
// 'Hola		Mundo'

console.log(nuevaLinea)
// 'Hola
// Mundo'
```

Unicode

```
// Unicode
let emoji = '❤️' // ❤️
let emojiUnicode = '\u2764\uFE0F' // ❤️

let simbolo = '\u00A9' // ©
```

**Conversión a String**

```
// Conversión explícita
let numero = 42
let numeroTexto = String(numero) // "42"
let numeroTexto2 = numero.toString() // "42
```

**Usos comunes**

```
function validarEmail(email) {
  return email.includes('@') && email.includes('.')
}

function validarContrasena(password) {
  return (
    (password.length >= 8 && password.includes('@')) ||
    password.includes('#') ||
    password.includes('$')
  )
}

function formatearNombre(nombre) {
  return nombre
    .trim()
    .toLowerCase()
    .split(' ')
    .map((palabra) => palabra.charAt(0).toUpperCase() + palabra.slice(1))
    .join(' ')
}

console.log(formatearNombre('  MIGUEL ANGEL  ')) // "Miguel Angel"


// Limpiar y procesar datos CSV
let csvData = 'nombre,edad,ciudad\nJuan,25,Madrid\nAna,30,Barcelona'
let lineas = csvData.split('\n')
let headers = lineas[0].split(',')
let datos = lineas.slice(1).map((linea) => linea.split(','))

console.log(headers) // ["nombre", "edad", "ciudad"]
console.log(datos) // [["Juan", "25", "Madrid"], ["Ana", "30", "Barcelona"]]

```

**Para terminar**

Los strings en JavaScript son un tipo de dato que representa una secuencia de caracteres. Son muy útiles para representar texto y son muy fáciles de manipular. Algunas de sus características son:

- Inmutables: Una vez creados, no se pueden modificar, sólo crear nuevos
- Versátiles: Múltiples formas de crearlos y manipularlos
- Ricos en métodos: Gran cantidad de métodos útiles para búsqueda, transformación y manipulación
- Unicode: Soporte completo para caracteres especiales y emojis


#### **Number**

JavaScript usa el estándar IEEE 754 para representar números, lo que significa:

- 64 bits de precisión (double precision)
- Rango aproximado: ±1.7976931348623157 × 10^308
- 15-17 dígitos de precisión decimal
- Incluye valores especiales: Infinity, -Infinity y NaN

```
// Todos estos son tipo 'number'
let entero = 42
let decimal = 3.14159
let negativo = -17
let exponencial = 1.5e10 // 15000000000
let hexadecimal = 0xff // 255
let binario = 0b1010 // 10
let octal = 0o777 // 511

console.log(typeof entero) // "number"
console.log(typeof decimal) // "number"
```

**Constructor `Number()`**

```
// Crear primitivo
let numero = Number('42') // 42
let decimal = Number('3.14') // 3.14

let string = '42'
let desdeString = Number(string) // 42
console.log(typeof desdeString) // "number"

// ❌ NO hagas esto, ya que con new creas un objeto
let numeroObjeto = new Number(42)
console.log(typeof numeroObjeto) // "object"
```

**Conversión desde otros tipos**

```
// Desde booleanos
let desde_true = Number(true) // 1
let desde_false = Number(false) // 0

// Casos especiales
let desde_null = Number(null) // 0
let desde_undefined = Number(undefined) // NaN
let desde_string_vacia = Number('') // 0
let desde_string_invalida = Number('abc') // NaN

```

**Valores especiales**

```
// Infinity
console.log(1 / 0) // Infinity
console.log(Number.POSITIVE_INFINITY) // Infinity
console.log(Math.pow(10, 1000)) // Infinity

// -Infinity
console.log(-1 / 0) // -Infinity
console.log(Number.NEGATIVE_INFINITY) // -Infinity

// Verificar si es infinito
console.log(Number.isFinite(42)) // true
console.log(Number.isFinite(Infinity)) // false
console.log(isFinite(42)) // true (función global)
```


**NaN (Not a number)**

Ten en cuenta que NaN es un valor de tipo number. Sí, sé que suena contradictorio.

```
// Operaciones que resultan en NaN
console.log(0 / 0) // NaN
console.log(Math.sqrt(-1)) // NaN
console.log(Number('texto')) // NaN
console.log(undefined + 1) // NaN

// NaN es especial: no es igual a sí mismo
console.log(NaN === NaN) // false
console.log(NaN == NaN) // false
```

Además, NaN es el único valor en JavaScript que no es igual a sí mismo.

```
// Valores límite
console.log(Number.MAX_VALUE) // 1.7976931348623157e+308
console.log(Number.MIN_VALUE) // 5e-324 (más pequeño positivo)
console.log(Number.MAX_SAFE_INTEGER) // 9007199254740991
console.log(Number.MIN_SAFE_INTEGER) // -9007199254740991

// Constantes especiales
console.log(Number.POSITIVE_INFINITY) // Infinity
console.log(Number.NEGATIVE_INFINITY) // -Infinity
console.log(Number.NaN) // NaN

// Epsilon (diferencia mínima entre números)
console.log(Number.EPSILON) // 2.220446049250313e-16
```

**Métodos de Number**

```
let numero = 123.456789

// toString - convierte a string
console.log(numero.toString()) // "123.456789"
console.log(numero.toString(2)) // "1111011.0111010..." (binario)
console.log(numero.toString(16)) // "7b.74bc6a7ef9db2" (hexadecimal)

// toFixed - fija decimales
console.log(numero.toFixed(2)) // "123.46"
console.log(numero.toFixed(0)) // "123"

// toPrecision - fija dígitos significativos
console.log(numero.toPrecision(4)) // "123.5"
console.log(numero.toPrecision(2)) // "1.2e+2"

// toExponential - notación científica
console.log(numero.toExponential()) // "1.23456789e+2"
console.log(numero.toExponential(2)) // "1.23e+2"

// isInteger - verifica si es entero
console.log(Number.isInteger(42)) // true
console.log(Number.isInteger(42.0)) // true
console.log(Number.isInteger(42.1)) // false

// isSafeInteger - verifica si está en rango seguro
console.log(Number.isSafeInteger(123)) // true
console.log(Number.isSafeInteger(Math.pow(2, 53))) // false

// isFinite - verifica si es finito
console.log(Number.isFinite(42)) // true
console.log(Number.isFinite(Infinity)) // false

// isNaN - verifica si es NaN
console.log(Number.isNaN(NaN)) // true
console.log(Number.isNaN('texto')) // false

// parseInt - convierte a entero
console.log(Number.parseInt('42')) // 42
console.log(Number.parseInt('42.7')) // 42
console.log(Number.parseInt('42px')) // 42
console.log(Number.parseInt('px42')) // NaN

// Con base específica
console.log(Number.parseInt('FF', 16)) // 255
console.log(Number.parseInt('1010', 2)) // 10

// parseFloat - convierte a decimal
console.log(Number.parseFloat('42.7')) // 42.7
console.log(Number.parseFloat('42.7px')) // 42.7
console.log(Number.parseFloat('px42.7')) // NaN

```

**Operaciones básicas**

```
let a = 10
let b = 3

// Operadores básicos
console.log(a + b) // 13 (suma)
console.log(a - b) // 7 (resta)
console.log(a * b) // 30 (multiplicación)
console.log(a / b) // 3.3333333333333335 (división)
console.log(a % b) // 1 (módulo/resto)
console.log(a ** b) // 1000 (exponenciación)

// Operadores de incremento/decremento
let contador = 5
console.log(++contador) // 6 (pre-incremento)
console.log(contador++) // 6 (post-incremento, luego contador = 7)
console.log(--contador) // 6 (pre-decremento)
console.log(contador--) // 6 (post-decremento, luego contador = 5)
```

**Precisión y problemas comunes**

```
// Problema clásico de punto flotante
console.log(0.1 + 0.2) // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3) // false


// Soluciones
function sumarDecimales(a, b, decimales = 2) {
  return Number((a + b).toFixed(decimales))
}

console.log(sumarDecimales(0.1, 0.2)) // 0.3

// Usando Number.EPSILON para comparaciones
function sonIguales(a, b) {
  return Math.abs(a - b) < Number.EPSILON
}

console.log(sonIguales(0.1 + 0.2, 0.3)) // true

```


**Conversiones automáticas (coerción)**

Uno de los problemas más comunes que se pueden dar es cuando intentamos hacer operaciones con números y uno de ellos es un string. JavaScript intentará convertir el string a número y luego hacer la operación

```
// Conversión implícita en operaciones
console.log('5' + 3) // "53" (concatenación)
console.log('5' - 3) // 2 (resta numérica)
console.log('5' * 3) // 15 (multiplicación)
console.log('5' / 3) // 1.6666... (división)

// Conversión con operador unario +
console.log(+'42') // 42
console.log(+true) // 1
console.log(+false) // 0
console.log(+'') // 0
```

**Palabras finales sobre number**

- Un sólo tipo: number para enteros y decimales
- IEEE 754: Estándar de punto flotante de 64 bits
- Valores especiales: Infinity, -Infinity, y NaN
- Métodos útiles: Para conversión, formateo y validación
- Conversiones: Automáticas en muchas operaciones
- Limitaciones: Problemas de precisión y límites de enteros seguros


#### BigInt

BigInt es un tipo de dato primitivo que fue introducido en ES2020 (ES11) para representar números enteros de tamaño arbitrario. Mientras que el tipo number tiene limitaciones de precisión, BigInt puede manejar enteros tan grandes como la memoria lo permita.

```
// Límite del tipo number
const bigNumber = 30000000000000000
console.log(bigNumber) // 30000000000000000

// Si le sumaramos 1 a este número, el resultado debería ser:
// 30000000000000001

// Pero si lo intentas sumar con JS, el resultado es diferente:
console.log(bigNumber + 1) // 30000000000000000
console.log(bigNumber + 2) // 30000000000000000 (¡igual!)

// Incluso con números grandes, puedes perder precisión
let numeroGrande = 1234567890123456789
console.log(numeroGrande) // 1234567890123456800 (¡redondeado!)


// Con BigInt mantenemos la precisión
let numeroGrandeBigInt = 1234567890123456789n
console.log(numeroGrandeBigInt) // 1234567890123456789n (¡exacto!)
console.log(numeroGrandeBigInt + 1n) // 1234567890123456790n (¡exacto!)
```

Para crear un BigInt, puedes usar el sufijo n al final del número o usar el constructor BigInt(). Además, ten en cuenta que como es un tipo primitivo, el operador typeof te devolverá bigint.


```
// Enteros con sufijo 'n'
let grande1 = 123n
let grande2 = 9007199254740991n
let grande3 = 1234567890123456789012345678901234567890n

console.log(typeof grande1) // "bigint"
```

Constructor BigInt()

```
// Desde número (si está en rango seguro)
let desdeEntero = BigInt(123) // 123n
let desdeEnteroGrande = BigInt(9007199254740991) // 9007199254740991n

// Desde string
let desdeString = BigInt('123456789012345678901234567890')
// 123456789012345678901234567890n

// Desde string hexadecimal
let desdeHex = BigInt('0x1fffffffffffff') // 9007199254740991n

// Desde string binaria
let desdeBin = BigInt('0b11111111111111111111111111111111')

// Desde una variable
let numeroGrandeEnString = '123456789012345678901234567890'
let desdeVariable = BigInt(numeroGrandeEnString) // 123456789012345678901234567890n
```

**Operaciones**

```
let a = 100n
let b = 200n

// Operaciones básicas
console.log(a + b) // 300n
console.log(a - b) // -100n
console.log(a * b) // 20000n
console.log(b / a) // 2n (división entera)
console.log(b % a) // 0n (módulo)
console.log(a ** 2n) // 10000n (exponenciación)

// ¡Ojo! La división siempre es entera, no te da los decimales
console.log(7n / 2n) // 3n (no 3.5)
console.log(10n / 3n) // 3n (no 3.333...)
```


**Comparaciones**

```
let x = 100n
let y = 200n

// Comparaciones funcionan normalmente
console.log(x < y) // true
console.log(x > y) // false
console.log(x === 100n) // true
console.log(x !== y) // true

// Comparación con números regulares
console.log(100n == 100) // true (coerción)
console.log(100n === 100) // false (tipos diferentes)
console.log(100n < 101) // true
console.log(100n > 99) // true
```


**Operaciones bitwise**

```
let bits1 = 0b1010n // 10n
let bits2 = 0b1100n // 12n

// Operadores bitwise
console.log(bits1 & bits2) // 8n (AND)
console.log(bits1 | bits2) // 14n (OR)
console.log(bits1 ^ bits2) // 6n (XOR)
console.log(~bits1) // -11n (NOT)
console.log(bits1 << 2n) // 40n (shift left)
console.log(bits1 >> 1n) // 5n (shift right)
```

Algunas limitaciones

```
let objeto = {
  numero: 42,
  grande: 123n
}

// ❌ JSON.stringify no maneja BigInt
// JSON.stringify(objeto) // TypeError: Do not know how to serialize a BigInt

// ✅ Solución: convertir a string
let objetoSerializable = {
  numero: objeto.numero,
  grande: objeto.grande.toString()
}

console.log(JSON.stringify(objetoSerializable))
// {"numero":42,"grande":"123"}
```


**Conversiones**

```
let grande = 123456789n

// A Number (cuidado con la precisión)
let comoNumber = Number(grande) // 123456789
console.log(typeof comoNumber) // "number"

// A String
let comoString = String(grande) // "123456789"
let comoStringDirect = grande.toString() // "123456789"

// A Boolean
let comoBoolean = Boolean(grande) // true
console.log(Boolean(0n)) // false
```

**Palabras finales sobre BigInt**

BigInt es esencial cuando necesitas precisión en enteros grandes.
- Enteros muy grandes: Más allá de Number.MAX_SAFE_INTEGER
- Precisión exacta: Sin pérdida de precisión en enteros

Limitaciones importantes:

- No se mezcla con Number sin conversión explícita
- No funciona con Math
- No se serializa automáticamente en JSON
- Sólo para enteros (no decimales)
- Soporte limitado en navegadores antiguos



#### Symbol

Un Symbol es un valor primitivo que representa un identificador único. Cada símbolo es único, incluso si se crean con la misma descripción. Los símbolos son útiles para crear propiedades de objetos que no colisionen con otras propiedades, incluso si tienen el mismo nombre.

```
// Symbol sin descripción
let simbolo = Symbol()
console.log(simbolo) // Symbol()

// Symbol con descripción (solo para depurar)
let simboloConDescripcion = Symbol('mi descripcion')
console.log(simboloConDescripcion) // Symbol(mi descripcion)
```

**Uso como propiedades de objetos**
Uno de los casos de uso de los Symbol es que se pueden usar como propiedades de un objeto. Y como son únicos, no hay posibilidad de colisión con otras propiedades.

```
// Símbolos como propiedades únicas
let id = Symbol('id')
let nombre = Symbol('nombre')

let usuario = {
  [id]: 12345,
  [nombre]: 'Juan',
  edad: 30
}

console.log(usuario[id]) // 12345
console.log(usuario[nombre]) // 'Juan'
console.log(usuario.edad) // 30

// No hay conflictos con propiedades string
usuario.id = 'string-id'
usuario.nombre = 'string-nombre'

console.log(usuario[id]) // 12345 (símbolo)
console.log(usuario.id) // 'string-id' (string)
console.log(usuario[nombre]) // 'Juan' (símbolo)
console.log(usuario.nombre) // 'string-nombre' (string)

```


**Resumiento los Symbol()**
Los Symbol son útiles para:

- Identificadores únicos: Cada símbolo es único, incluso con la misma descripción
- Propiedades privadas: Crear propiedades que no aparecen en enumeraciones normales
- Evitar colisiones: Especialmente útil en bibliotecas y frameworks
- Constantes únicas: Para estados, tipos o categorías que deben ser únicos

Características importantes:

- Son primitivos, no objetos
- No se convierten automáticamente a string
- No aparecen en for...in ni Object.keys()
- Symbol.for() usa un registro global

Los símbolos son una herramienta avanzada pero muy poderosa para crear APIs más robustas y evitar conflictos de nombres en JavaScript.

### Referencias y prototipos

#### **Valor vs Referencia en JavaScript**

Una de las características fundamentales y a veces confusas de JavaScript es cómo maneja la asignación de variables y el paso de argumentos a funciones. Dependiendo del tipo de dato, JavaScript usará una estrategia de paso por valor o paso por referencia.

**Tipos primitivos: Paso por Valor**

Cuando asignamos un valor primitivo a una variable o lo pasamos como argumento a una función, JavaScript crea una copia independiente de ese valor.

```
let score = 100
let playerScore = score // Se copia el valor 100 a playerScore

playerScore = 150 // Modificamos la copia

console.log(score) // -> 100 (El valor original no ha cambiado)
console.log(playerScore) // -> 150
```

Como puedes ver, al reasignar playerScore el valor original score permanece intacto. Esto es el paso por valor, ya que ha creado una copia del valor original en la variable playerScore, dejando el valor original intacto.

En este ejemplo también pasa lo mismo:
```
function increaseScore(currentScore) {
  currentScore = currentScore + 10 // Modificamos la copia local de la función
  console.log('Dentro de la función:', currentScore) // -> 110
}

// Creamos el valor original
let initialScore = 100

// Pasamos el valor original a la función y, al ser primitivo
// se crea una copia de ese valor
increaseScore(initialScore)

// El valor original no ha cambiado
console.log('Fuera de la función:', initialScore) // -> 100
```

la variable original initialScore permanece intacta. Esto es el paso por valor.

**Tipos No primitivos: Paso por referencia**

Los tipos de objeto en JavaScript incluyen object, array, function y otros objetos complejos.

Cuando trabajamos con objetos (incluyendo arrays), la asignación o el paso como argumento no crea una copia del objeto. En su lugar, se copia la referencia (la dirección en memoria donde está almacenado el objeto). Esto significa que ambas variables (la original y la nueva, o el parámetro de la función y la variable original) apuntan al mismo objeto en memoria.

```
// Ejemplo de asignación con objetos
let player1 = { name: 'midu', hp: 100 }
let player2 = player1 // player2 ahora apunta al *mismo* objeto que player1

player2.hp = 50 // Modificamos el objeto a través de player2

console.log(player1.hp) // -> 50 (¡El objeto original ha cambiado!)
console.log(player2.hp) // -> 50
```

Con arrays pasa lo mismo:

```
// Ejemplo de asignación con arrays
let team1 = ['midu', 'dani']
let team2 = team1 // team2 apunta al *mismo* array que team1

team2.push('luffy') // Modificamos el array a través de team2

console.log(team1) // -> ['midu', 'dani', 'luffy'] (¡El array original ha cambiado!)
console.log(team2) // -> ['midu', 'dani', 'luffy']

```

Haciendo referencia en funciones pasa igual:

```
function addMember(teamArray, member) {
  teamArray.push(member) // Modificamos el array original a través de su referencia
  console.log('Dentro de la función:', teamArray)
}

let myTeam = ['SpiderMan', 'IronMan']

addMember(myTeam, 'Hulk') // ['SpiderMan', 'IronMan', 'Hulk']

console.log('Fuera de la función:', myTeam)
// -> ['SpiderMan', 'IronMan', 'Hulk'] (¡El array original ha cambiado!)
```

JavaScript evita crear copias de estructuras de datos potencialmente grandes es muy eficiente, ya que compartes la misma referencia en memoria constantemente. 



**Tipos primitivos dentro de objetos**

Otro error muy común es no considerar que los tipos primitivos dentro de un objeto son independientes. Por lo tanto, siempre que pases un tipo primitivo a una función, se crea una copia del valor original, independientemente que fuese una propiedad de un objeto.

Aunque level es una propiedad del objeto character, no deja de ser un tipo primitivo y, por lo tanto, al pasarlo a la función se está pasando como valor.
Mira estos dos ejemplos:

```
let character = { name: 'Hero', level: 5 }

function updateLevel(level) {
  // actualizamos el valor de level
  // y lo devolvemos
  level = level + 1
  return level
}

updateLevel(character.level)

console.log('Fuera de la función:', character.level)
// -> 5 (¡El valor original no ha cambiado!)


function updateCharacter(character) {
  character.level = character.level + 1
  return character.level
}

updateCharacter(character)

console.log('Fuera de la función:', character)
// -> { name: 'Hero', level: 6, status: 'active' }
```

#### Prototipos en Javascript

Los prototipos son una característica fundamental de JavaScript que permite la herencia entre objetos.

Proceso de búsqueda: Cuando intentas acceder a una propiedad, JavaScript:

- Busca en el objeto mismo
- Si no la encuentra, busca en su prototipo
- Si no la encuentra, busca en el prototipo del prototipo
- Continúa hasta llegar a null


**Ejemplo básico**

```
// Objeto padre (prototipo)
const animal = {
  tipo: 'Mamífero',
  respirar() {
    console.log('Respirando...')
  }
}

// Creamos un objeto que hereda de animal
const perro = Object.create(animal)
perro.raza = 'Labrador'
perro.ladrar = function () {
  console.log('¡Guau!')
}

// Propiedades propias vs heredadas
console.log(perro.raza) // "Labrador" (propio)
console.log(perro.tipo) // "Mamífero" (heredado)

perro.ladrar() // "¡Guau!" (propio)
perro.respirar() // "Respirando..." (heredado)
```


**Object.create() - la forma moderna**

Object.create() es la manera recomendada de crear herencia. Le pasaríamos como primer parámetro el prototipo del objeto que queremos crear.

**Object prototype - el prototipo por defecto**

```
// Cuando creas un objeto con {} automáticamente hereda de Object.prototype
const objeto = {}
console.log(objeto.toString()) // [object Object] (heredado)

// Para crear un objeto sin prototipo
const sinPrototipo = Object.create(null)
console.log(sinPrototipo.toString()) // TypeError: sinPrototipo.toString is not a function
```

**La propiedad _proto_**

Al crear un objeto así { name: 'Ana' } si inspeccionamos el objeto en las herramientas de desarrollo de Chrome, vamos a ver un montón de métodos y propiedades que tiene:

```
[[Prototype]]: Object
- constructor: ƒ Object()
- hasOwnProperty: ƒ hasOwnProperty()
- isPrototypeOf: ƒ isPrototypeOf()
- propertyIsEnumerable: ƒ propertyIsEnumerable()
- toLocaleString: ƒ toLocaleString()
- toString: ƒ toString()
- valueOf: ƒ valueOf()
- __defineGetter__: ƒ __defineGetter__()
- __defineSetter__: ƒ __defineSetter__()
- __lookupGetter__: ƒ __lookupGetter__()
- __lookupSetter__: ƒ __lookupSetter__()
- __proto__: Object
- get __proto__: ƒ __proto__()
- set __proto__: ƒ __proto__()
```

**`Object.getPrototypeOf()` y `Object.setPrototypeOf()`**

Con `Object.getPrototypeOf()` podemos obtener el prototipo de un objeto.

```
const objeto = { nombre: 'Ana' }
console.log(Object.getPrototypeOf(objeto)) // Object.prototype

const perro = Object.create(animal)
console.log(Object.getPrototypeOf(perro)) // animal

const vacio = Object.create(null)
console.log(Object.getPrototypeOf(vacio)) // null
```

Con `Object.setPrototypeOf()` podemos modificar el prototipo de un objeto.

```
const persona = { nombre: 'Ana' }
Object.setPrototypeOf(persona, null)

// ahora persona no hereda de Object.prototype
console.log(Object.getPrototypeOf(persona)) // null

const perro = Object.create(persona)
console.log(Object.getPrototypeOf(perro)) // persona

// ¡nos hemos equivocado! Vamos a cambiarlo
Object.setPrototypeOf(perro, animal)
console.log(Object.getPrototypeOf(perro)) // animal
```

Los prototipos:

- JavaScript usa prototipos para la herencia.
- Todos los objetos en JS tienen un prototipo, excepto si los creas con Object.create(null).
- Object.create() es la forma moderna de crear objetos con un prototipo específico.
- Usa Object.getPrototypeOf() y Object.setPrototypeOf() en lugar de __proto__.


#### **Funciones constructoras**

Las funciones constructoras son funciones especiales que se usan para crear múltiples objetos con la misma estructura. Se llaman con la palabra clave new y crean instancias (copias) del objeto.
```
// Función constructora (se escribe con mayúscula por convención)
function Persona(nombre, edad) {
  this.nombre = nombre
  this.edad = edad
}

// Creamos instancias
const ana = new Persona('Ana', 25)
const carlos = new Persona('Carlos', 30)

console.log(ana.nombre) // "Ana"
console.log(carlos.nombre) // "Carlos"
console.log(ana.edad) // 25
console.log(carlos.edad) // 30
```

`this` se refiere a la instancia de la persona que se está creando.

Cuando usas `new` con una función constructora, JavaScript hace 4 cosas automáticamente:

```
   new Persona('Ana')
            ↓
   1. this = {}
   2. this.__proto__ = Persona.prototype
   3. this.nombre = 'Ana'
   4. return this
            ↓
        Objeto ana
```

**La propiedad *prototype***

Todas las funciones constructoras tienen una propiedad especial llamada prototype. Aquí es donde ponemos los métodos que queremos que compartan todas las instancias.

```
function Coche(marca, modelo) {
  this.marca = marca
  this.modelo = modelo
}

// Añadimos métodos al prototype
Coche.prototype.acelerar = function () {
  console.log(`${this.marca} ${this.modelo} está acelerando`)
}

Coche.prototype.frenar = function () {
  console.log(`${this.marca} ${this.modelo} está frenando`)
}

// Creamos instancias
const coche1 = new Coche('Toyota', 'Corolla')
const coche2 = new Coche('Honda', 'Civic')

// Ambos pueden usar los métodos del prototype
coche1.acelerar() // "Toyota Corolla está acelerando"
coche2.frenar() // "Honda Civic está frenando"
```

¿Qué diferencia hay entre prototype y __proto__? ¡Es muy importante y uno de los errores más comunes en JavaScript!

prototype (solo en funciones constructoras)
- Es una propiedad de las funciones constructoras
- Nos ayuda a definir qué métodos tendrán las instancias

__proto__ (en todos los objetos):
- Es una propiedad de las instancias
- Apunta al prototype de la función constructora


**Propiedades vs Métodos**

Buena práctica: Las propiedades específicas van en la función constructora, los métodos compartidos van en el prototype.

```
function Persona(nombre, edad) {
  // Propiedades específicas de cada instancia
  this.nombre = nombre
  this.edad = edad
}

// Métodos compartidos en el prototype
Persona.prototype.saludar = function () {
  console.log(`Hola, soy ${this.nombre}`)
}

Persona.prototype.cumplirAnios = function () {
  this.edad++
  console.log(`¡Feliz cumpleaños! Ahora tengo ${this.edad} años`)
}

const ana = new Persona('Ana', 25)
const carlos = new Persona('Carlos', 30)

ana.saludar() // "Hola, soy Ana"
carlos.saludar() // "Hola, soy Carlos"
ana.cumplirAnios() // "¡Feliz cumpleaños! Ahora tengo 26 años"
```

**¿Por qué usar prototype?**

Eficiencia de memoria
Sin prototype, cada instancia tendría su propia copia del método:

```
// ❌ Ineficiente - cada instancia tiene su propia función
function PersonaMala(nombre) {
  this.nombre = nombre
  this.saludar = function () {
    console.log(`Hola, soy ${this.nombre}`)
  }
}

// ✅ Eficiente - todas las instancias comparten la misma función
function PersonaBuena(nombre) {
  this.nombre = nombre
}

PersonaBuena.prototype.saludar = function () {
  console.log(`Hola, soy ${this.nombre}`)
}
```

**Verificar instancias**

JavaScript nos da herramientas para verificar si un objeto es instancia de una constructor function:

```
function Vehiculo(tipo) {
  this.tipo = tipo
}

const coche = new Vehiculo('automóvil')
const moto = new Vehiculo('motocicleta')

// instanceof - verifica si un objeto es instancia de una función
console.log(coche instanceof Vehiculo) // true
console.log(moto instanceof Vehiculo) // true
console.log(coche instanceof Array) // false

// constructor - referencia a la función que creó el objeto
console.log(coche.constructor === Vehiculo) // true
console.log(moto.constructor === Vehiculo) // true
```

**Hereda con constructor Functions**

Puedes crear jerarquías de herencia combinando constructor functions:

```
// Constructor padre
function Animal(nombre) {
  this.nombre = nombre
}

Animal.prototype.respirar = function () {
  console.log(`${this.nombre} está respirando`)
}

// Constructor hijo
function Perro(nombre, raza) {
  Animal.call(this, nombre) // Llama al constructor padre
  this.raza = raza
}

// Establecemos la herencia
Perro.prototype = Object.create(Animal.prototype)
Perro.prototype.constructor = Perro

// Añadimos métodos específicos
Perro.prototype.ladrar = function () {
  console.log(`${this.nombre} está ladrando: ¡Guau!`)
}

const rex = new Perro('Rex', 'Labrador')
rex.respirar() // "Rex está respirando" (heredado)
rex.ladrar() // "Rex está ladrando: ¡Guau!" (propio)
```

rex → Perro.prototype → Animal.prototype → Object.prototype → null

**Para que quede claro...**

Funciones constructoras:

- Se escriben con mayúscula por convención
- Se llaman con new para crear instancias
- this se refiere a la nueva instancia

La propiedad prototype:

- Solo existe en las funciones
- Define métodos compartidos por todas las instancias
- Es más eficiente que definir métodos en cada instancia

Instancias (objetos):

- Son objetos creados con new
- Tienen acceso a métodos del prototype
- Su __proto__ apunta al prototype de la función

Ventajas de usar funciones constructoras:

- ✅ Reutilización de código
- ✅ Eficiencia de memoria
- ✅ Herencia estructurada
- ✅ Verificación de tipos con instanceof


#### **Clases**

Las clases en JavaScript son azúcar sintáctico (syntactic sugar) sobre las funciones constructoras que hemos visto en la clase anterior. No añaden nueva funcionalidad, solo hacen que el código sea más limpio y fácil de leer.

Sintaxis anterior:

```
function Persona(nombre, edad) {
  this.nombre = nombre
  this.edad = edad
}

Persona.prototype.saludar = function () {
  console.log(`Hola, soy ${this.nombre}`)
}
```

Clases (nueva sintaxis)

```
class Persona {
  constructor(nombre, edad) {
    this.nombre = nombre
    this.edad = edad
  }

  saludar() {
    console.log(`Hola, soy ${this.nombre}`)
  }
}
```

**El constructor**

El constructor es un método especial que se ejecuta automáticamente cada vez que se crea una nueva instancia de la clase. Recibe los parámetros que se pasan al crear la instancia y se encarga de inicializar el objeto.

```
class Persona {
  constructor(nombre, edad) {
    this.nombre = nombre
    this.edad = edad
    console.log(`-> Nueva persona: ${nombre} de ${edad} años`)
  }
}

const ana = new Persona('Ana', 25)
// -> Nueva persona: Ana de 25 años

const carlos = new Persona('Carlos', 30)
// -> Nueva persona: Carlos de 30 años
```

**Propiedades y métodos estáticos**

A veces, queremos que cierta información o métodos, puedan ser accesibles sin necesidad de crear una instancia de la clase. Para ello, usamos la palabra clave static.

```
class Matematicas {
  static PI = 3.14159

  static sumar(a, b) {
    return a + b
  }

  static calcularArea(radio) {
    return this.PI * radio * radio
  }

  static esPar(numero) {
    return numero % 2 === 0
  }
}

// Se llaman en la clase, no en instancias
console.log(Matematicas.sumar(5, 3)) // 8
console.log(Matematicas.calcularArea(10)) // 314.159
console.log(Matematicas.esPar(4)) // true

// No funcionan en instancias
const mat = new Matematicas()
// mat.sumar(1, 2)  // ❌ Error: mat.sumar is not a function
```


**Getters and Setters**

Los getters y setters son métodos especiales que se usan para obtener y establecer el valor de una propiedad. Son muy útiles para controlar el acceso a las propiedades y para añadir lógica a la hora de obtener o establecer un valor, sin necesidad de crear un método para ello.

```
class Temperatura {
  constructor(celsius = 0) {
    this._celsius = celsius // Convención: _ para propiedades "privadas"
  }

  // Getter - se usa como propiedad
  get fahrenheit() {
    return (this._celsius * 9) / 5 + 32
  }

  // Setter - se usa como asignación
  set fahrenheit(valor) {
    this._celsius = ((valor - 32) * 5) / 9
  }

  get celsius() {
    return this._celsius
  }

  set celsius(valor) {
    if (valor < -273.15) {
      throw new Error('Temperatura no puede ser menor a -273.15°C')
    }
    this._celsius = valor
  }
}

const temp = new Temperatura(25)

// usando los getters, fíjate que no usamos paréntesis
console.log(temp.celsius) // 25
console.log(temp.fahrenheit) // 77

// usando los setters, como si fuera una asignación
temp.fahrenheit = 100 // Usando el setter
console.log(temp.celsius) // 37.777...

// los setters ejecutan la lógica que hay dentro de ellos
temp.celsius = -300 // Error: Temperatura no puede ser menor a -273.15°C
```

**Propiedades y métodos privados**

Podemos tener propiedades y métodos privados en las clases. Esto significa que no se pueden acceder ni modificar desde fuera de la clase.

```
class CuentaBancaria {
  #saldo = 0 // Propiedad privada
  #numeroCuenta // Propiedad privada

  constructor(numeroCuenta, saldoInicial = 0) {
    this.#numeroCuenta = numeroCuenta
    this.#saldo = saldoInicial
  }

  // Método privado
  #validarOperacion(cantidad) {
    return cantidad > 0 && cantidad <= this.#saldo
  }

  depositar(cantidad) {
    if (cantidad > 0) {
      this.#saldo += cantidad
      console.log(`Depositado: $${cantidad}`)
    }
  }

  retirar(cantidad) {
    // ✅ aquí sí podemos acceder a los métodos y propiedades privados
    if (this.#validarOperacion(cantidad)) {
      this.#saldo -= cantidad
      console.log(`Retirado: $${cantidad}`)
    } else {
      console.log('Operación no válida')
    }
  }

  get saldo() {
    return this.#saldo
  }
}

const cuenta = new CuentaBancaria('123456', 1000)
cuenta.depositar(500)
console.log(cuenta.saldo) // 1500
```

**¿Cuando usar clases?**

Usa clases cuando:

- ✅ Necesites herencia (mucho más simple)
- ✅ Vengas de otros lenguajes orientados a objetos
- ✅ Quieras sintaxis moderna y limpia

Las funciones constructoras siguen siendo válidas aunque menos recomnedadas:

- 📝 Si necesitas compatibilidad con código antiguo
- 📝 Casos muy específicos donde necesites control total


Para que quede claro...
Las clases ES6 son azúcar sintáctico que hace más fácil trabajar con:

- ✅ Métodos estáticos con static
- ✅ Propiedades privadas con #
- ✅ Getters y setters más claros
- ✅ Herencia (que veremos en la siguiente clase)
Lo importante: Por debajo siguen siendo constructor functions y prototipos. JavaScript no cambió, solo la forma de escribirlo.

¿Usar clases o constructor functions? Las clases son generalmente preferibles por su sintaxis más clara. Las constructor functions siguen siendo válidas para compatibilidad o casos específicos.

Las clases hacen que JavaScript sea más familiar para desarrolladores de otros lenguajes, sin perder la flexibilidad de los prototipos. 🎉

Otro ejemplo:
```
class Producto{
    constructor (nombre, precio, categoria){
        this.nombre = nombre
        this._precio = precio
        this.categoria = categoria
    }

    get precioConIVA(){
        return 1.21 * this.precio 
    }

    set precio(valor){
        if (valor < 0){
            throw new Error('El precio no puede ser negativo')
        }
        this._precio = valor
    }

    get precio(){
        return this._precio
    }

    aplicarDescuento(porcentaje){
        this._precio =  this._precio * (1 - porcentaje/100)
    }

    static compararPrecios(producto1, producto2){
        if (producto1.precio > producto2.precio){
            return producto2
        }else{
            return producto1
        }
    }
}
```


#### **Herencia en clases**

Las clases en JavaScript permiten hereda propiedades y métodos de una clase padre.

**extends**

La principal ventaja de las clases es que simplifican enormemente la herencia de objetos gracias a la palabra clave extends. 

```
class Animal {
  constructor(nombre) {
    this.nombre = nombre
  }

  dormir() {
    console.log(`${this.nombre} está durmiendo`)
  }
}

class Perro extends Animal {
  constructor(nombre, raza) {
    super(nombre) // Llama al constructor del padre
    this.raza = raza
  }

  ladrar() {
    console.log(`${this.nombre} dice: ¡Guau!`)
  }
}

const rex = new Perro('Rex', 'Labrador')
rex.dormir() // "Rex está durmiendo" (heredado)
rex.ladrar() // "Rex dice: ¡Guau!" (propio)
```

`super` --> Esta función se usa para llamar al constructor de la clase padre y también nos permite acceder a los métodos y propiedades de la clase padre.

```
class Vehiculo {
  acelerar() {
    console.log('Acelerando...')
  }
}

class Moto extends Vehiculo {
  acelerar() {
    super.acelerar() // Llama al método del padre
    console.log('¡Haciendo caballito!') // Añade funcionalidad
  }
}

const moto = new Moto()
moto.acelerar()
// "Acelerando..."
// "¡Haciendo caballito!"
```

Ejemplo práctico

```
class Empleado {
  constructor(nombre, salario) {
    this.nombre = nombre
    this.salario = salario
  }

  trabajar() {
    console.log(`${this.nombre} está trabajando`)
  }

  cobrar() {
    console.log(`${this.nombre} cobra ${this.salario}€`)
  }
}

class Programador extends Empleado {
  constructor(nombre, salario, lenguaje) {
    super(nombre, salario) // Llama al constructor padre
    this.lenguaje = lenguaje
  }

  // Sobrescribe el método del padre
  trabajar() {
    super.trabajar() // Llama al método padre
    console.log(`Programando en ${this.lenguaje}`)
  }

  // Método propio
  programar() {
    console.log(`${this.nombre} está programando en ${this.lenguaje}`)
  }
}

class Manager extends Empleado {
  constructor(nombre, salario, equipo) {
    super(nombre, salario)
    this.equipo = equipo
  }

  trabajar() {
    super.trabajar()
    console.log(`Gestionando un equipo de ${this.equipo.length} personas`)
  }

  dirigir() {
    console.log(`${this.nombre} está dirigiendo el equipo`)
  }
}

const dev = new Programador('Ana', 45000, 'JavaScript')
const jefe = new Manager('Carlos', 60000, ['Ana', 'Luis', 'María'])

dev.trabajar()
// "Ana está trabajando"
// "Programando en JavaScript"

jefe.trabajar()
// "Carlos está trabajando"
// "Gestionando un equipo de 3 personas"

dev.cobrar() // "Ana cobra 45000€" (heredado)
jefe.dirigir() // "Carlos está dirigiendo el equipo" (propio)
```


**Cadenas de herencia**

```
class SerVivo {
  constructor(nombre) {
    this.nombre = nombre
    this.vivo = true
  }

  respirar() {
    console.log(`${this.nombre} está respirando`)
  }
}

class Animal extends SerVivo {
  constructor(nombre, especie) {
    super(nombre)
    this.especie = especie
  }

  moverse() {
    console.log(`${this.nombre} se está moviendo`)
  }
}

class Mamifero extends Animal {
  constructor(nombre, especie, pelaje) {
    super(nombre, especie)
    this.pelaje = pelaje
  }

  amamantar() {
    console.log(`${this.nombre} está amamantando`)
  }
}

class Gato extends Mamifero {
  constructor(nombre, raza) {
    super(nombre, 'Felino', true)
    this.raza = raza
  }

  maullar() {
    console.log(`${this.nombre} dice: ¡Miau!`)
  }
}

const michi = new Gato('Michi', 'Persa')

// Puede usar métodos de todas las clases padre
michi.respirar()    // De SerVivo
michi.moverse()     // De Animal
michi.amamantar()   // De Mamifero
michi.maullar()     // Propio de Gato
```

**Ventajas de la herencia con clases**

Comparado con funciones constructoras:

- ✅ Sintaxis más clara: extends vs configuración manual de prototipos
- ✅ Super simplificado: super() vs Parent.call(this)
- ✅ Menos propenso a errores: JavaScript maneja la cadena de prototipos automáticamente
- ✅ Más legible: El código expresa claramente las relaciones de herencia

Lo importante recordar:

- Las clases son azúcar sintáctico sobre prototipos
- La herencia sigue funcionando igual por debajo
- `super()` debe llamarse antes de usar this en el constructor hijo
- Los métodos se heredan automáticamente a través de la cadena de prototipos

La herencia con clases hace que JavaScript sea más accesible para desarrolladores de otros lenguajes, manteniendo toda la potencia de los prototipos. 🚀


### **Try/Catch**

Los errores son inevitables en la programación. Cuando ocurre un error en JavaScript y no lo controlas, el programa se detiene por completo.

Existen diferentes tipos de errores en JavaScript, como ReferenceError, TypeError, SyntaxError... Más adelante veremos algunos de ellos al detalle y cómo puedes crear incluso tus propios errores.

La sintaxis

```
try {
  // Código que podría generar un error
  console.log("Intentando ejecutar código...")
  console.log(variableQueNoExiste) // ❌ ReferenceError: variableQueNoExiste is not defined
} catch (error) {
  // Código que se ejecuta si hay un error
  console.log("¡Ocurrió un error!", error.message)
}

console.log("El programa continúa ejecutándose") // ✅ Esta línea sí se ejecuta
```

**¿Cómo funciona?**

- try: JavaScript intenta ejecutar el código dentro del bloque try
- Si no hay errores, el bloque catch se omite
- Si hay un error, JavaScript inmediatamente salta al bloque catch
- El programa continúa después del bloque catch

Catch sin parámetro

```
try {
  console.log(variableQueNoExiste) // ❌ ReferenceError: variableQueNoExiste is not defined
} catch {
  console.log("¡Ocurrió un error!")
}
```

¡No abuses de try/catch!

Si puedes usar un `if` o el operados de encadenamiento opcional `?.` es mejor para intentar capturar las excepciones. 

A veces las validaciones que hay que hacer son demasiado complejas. ¿Se pueden hacer? Es posible. Pero el trabajo de validación puede ser extenso y complicado de entender.

Ejemplo:

```
const jsonString = '{"nombre": "Juan", "edad": 30}'
const jsonInvalido = '{"nombre": "Juan", "edad":}'

try {
  const objeto = JSON.parse(jsonString)
  console.log("JSON válido:", objeto)
} catch (error) {
  console.log("Error al parsear JSON:", error.message)
}

try {
  const objeto2 = JSON.parse(jsonInvalido)
  console.log("Este mensaje no se mostrará")
} catch (error) {
  console.log("JSON inválido detectado:", error.message)
  }
```

**Propiedades principales del objeto Error**

- error.name: Tipo de error (ReferenceError, TypeError, etc.)
- error.message: Descripción del error
- error.stack: Rastro de la pila de llamadas (útil para debugging)

**Tipos de errores comunes**

- ReferenceError --> Estos errores se producen cuando se intenta acceder a una variable que no existe.
- TypeError --> Ocurre cuando intentas hacer una operación no permitida sobre un tipo de dato. 
- SyntaxError --> Cuando la sintaxis de tu código es incorrecto o no lo comprende el motor de JavaScript,


**Así que... ¿Cuándo usar try/catch?**
Usa try/catch cuando:

- Trabajas con APIs externas
- Parseas JSON
- Accedes a propiedades que podrían no existir
- Realizas operaciones que pueden fallar por factores externos

No uses try/catch para:

- Controlar el flujo normal de tu programa
- Validaciones simples que puedes hacer con if/else
- Errores que puedes prevenir fácilmente


#### **finally**

En la lección anterior aprendimos sobre try/catch. Ahora vamos a conocer finally, un bloque adicional que siempre se ejecuta.

Finally es un bloque opcional que se puede añadir después de try/catch. Su código siempre se ejecuta, independientemente de si:

- El código en try se ejecuta correctamente
- Ocurre un error y se ejecuta catch
- Se usa return dentro de try o catch


```
try {
  // Código que puede fallar
  console.log("Ejecutando código...")
} catch (error) {
  // Manejo de errores
  console.log("Error:", error.message)
} finally {
  // ✅ Este código SIEMPRE se ejecuta
  console.log("Limpieza completada")
}
```

**Finally desde return**

Una característica importante de finally es que se ejecuta incluso cuando hay un return

```
function conReturn() {
  try {
    console.log("1. En try")
    return "Desde try"
  } finally {
    console.log("2. En finally")
  }
  console.log("3. Después de try/finally") // ❌ Nunca se ejecuta
}

console.log("Resultado:", conReturn())
// Salida:
// "1. En try"
// "2. En finally"
// "Resultado: Desde try"
```


**Try/finally sin catch**

Puedes usar finally sin catch cuando solo necesites ejecutar código de limpieza:

```
function soloFinally() {
  try {
    console.log("Ejecutando operación...")
    operacionRiesgosa()
  } finally {
    console.log("Limpieza ejecutada")
  }
}
```


**Los puntos clave de finally**
- finally siempre se ejecuta, sin importar si hay errores o returns
- Es perfecto para código de limpieza y liberación de recursos
- Se puede usar con o sin catch
- Ten cuidado con los returns dentro de finally
- Mantén el código de finally simple y enfocado en limpieza


**Errores personalizados**

Hasta ahora hemos visto cómo capturar errores con try/catch. Pero también podemos crear y lanzar nuestros propios errores usando `throw` y `new Error()`.

Los errores personalizados son errores que nosotros creamos y lanzamos intencionalmente cuando detectamos que algo no está bien en nuestro código.

```
// En lugar de dejar que esto cause un error genérico:
function dividir(a, b) {
  return a / b // Si b es 0, devuelve Infinity (no es útil)
}

// Podemos lanzar un error personalizado:
function dividir(a, b) {
  if (b === 0) {
    throw new Error("No se puede dividir por cero")
  }
  return a / b
}
```


```
function validarEdad(edad) {
  if (edad < 0) {
    throw new Error("La edad no puede ser negativa")
  }
  
  if (edad > 150) {
    throw new Error("La edad parece incorrecta")
  }
  
  return edad
}

try {
  console.log(validarEdad(25))  // 25
  console.log(validarEdad(-5))  // ❌ Error: La edad no puede ser negativa
  console.log(validarEdad(200)) // Esta línea nunca se ejecuta
} catch (error) {
  console.log("Error:", error.message)
}
```



*+Ejemplo prácticos**

```
function crearUsuario(datos) {
  // Validar que se proporcionen los datos
  if (!datos) {
    throw new Error("Los datos del usuario son requeridos")
  }
  
  // Validar email
  if (!datos.email || !datos.email.includes("@")) {
    throw new Error("Se requiere un email válido")
  }
  
  return {
    id: Date.now(),
    nombre: datos.nombre,
    email: datos.email,
    edad: datos.edad
  }
}

// Uso con manejo de errores
try {
  crearUsuario({
    nombre: "midu",
    email: "correo-inválido",
    edad: 16
  })
} catch (error) {
  console.log("Error creando usuario:", error.message)
}
```

Tipos de errores

```
// Error genérico
throw new Error("Error general")

// TypeError para errores de tipos
throw new TypeError("Se esperaba un string, se recibió un number")

// RangeError para valores fuera de rango
throw new RangeError("El valor debe estar entre 1 y 100")

// ReferenceError para referencias inválidas
throw new ReferenceError("La variable no está definida")
```

**Creando clases de error personalizados**

```
class ErrorValidacion extends Error {
  constructor(campo, valor) {
    super(`Error de validación en el campo '${campo}': ${valor}`)
    this.name = "ErrorValidacion"
    this.campo = campo
    this.valor = valor
  }
}

class ErrorAutenticacion extends Error {
  constructor(mensaje) {
    super(mensaje)
    this.name = "ErrorAutenticacion"
  }
}

// Uso
function validarUsuario(datos) {
  if (!datos.email) {
    throw new ErrorValidacion("email", "es requerido")
  }
  
  if (!datos.password) {
    throw new ErrorValidacion("password", "es requerido")
  }
}

function autenticarUsuario(email, password) {
  if (password !== "123456") {
    throw new ErrorAutenticacion("Credenciales incorrectas")
  }
}


// Manejo específico por tipo de error
try {
  validarUsuario({ email: "", password: "123" })
  autenticarUsuario("user@test.com", "wrong")
} catch (error) {
  if (error instanceof ErrorValidacion) {
    console.log(`Error de validación en ${error.campo}: ${error.valor}`)
  } else if (error instanceof ErrorAutenticacion) {
    console.log(`Error de autenticación: ${error.message}`)
  } else {
    console.log(`Error desconocido: ${error.message}`)
  }
}
```

**Para terminar con los errores personalizados**
- throw permite lanzar errores personalizados
- new Error() crea objetos de error con mensajes descriptivos
- Los errores personalizados hacen el código más robusto y fácil de debuggear
- Usa mensajes específicos que incluyan contexto y sugerencias
- Lanza errores para validaciones y estados inconsistentes, no para flujo normal
- Puedes crear clases de error personalizadas para casos complejos



### **Callbacks**

Hasta ahora hemos trabajado con código síncrono, donde cada línea se ejecuta una después de la otra. Pero en el mundo real, muchas operaciones toman tiempo: descargar archivos, hacer peticiones a servidores, leer archivos, etc.

Los callbacks son la base de la programación asíncrona en JavaScript y te permitirán manejar operaciones que no sabemos cuándo van a terminar.

Un callback es simplemente una función que se pasa como parámetro a otra función, para que sea ejecutada en un momento específico (normalmente cuando algo termina de ejecutarse).


**Ejemplo Básico de Callback**

Tenemos una función procesarUsuario que recibe como parámetro una función (como vimos en la clase de Parámetros de Funciones, esto es posible en JavaScript).

A esta función le pasamos dos parámetros: el nombre del usuario y la función callback. La función callback se ejecuta cuando el usuario se ha procesado.

En este ejemplo:

- saludar y despedir son callbacks
- procesarUsuario recibe un callback y lo ejecuta después de procesar el usuario
- Podemos cambiar el comportamiento pasando diferentes callbacks

¡Sí! Un callback es una función que se pasa como parámetro a otra función y se ejecuta después de que la función principal termine.


**Callbacks en Acción: setTimeout**

La función más común para entender callbacks es setTimeout(), que ejecuta una función después de un tiempo determinado en milisegundos.

De esta forma vemos que el setTimeout es una función que recibe como parámetro una función callback y se ejecuta después de un tiempo determinado.

```
function miFuncion() {
  console.log('¡Han pasado 2 segundos!')
}

console.log('Inicio')
setTimeout(miFuncion, 2000) // 2000ms = 2 segundos
console.log('Fin?')

// Salida:
// "Inicio"
// "Fin?"
// (2 segundos después) "¡Han pasado 2 segundos!"
```

**Con función flecha**

```
console.log('Inicio del programa')

setTimeout(() => {
  console.log('Han pasado 3 segundos')
}, 3000)

console.log('El programa continúa...')
```

**¿Por qué es asíncrono?**

Observa que el código no se detiene esperando a que termine setTimeout. Esto es programación asíncrona:

**Callbacks con parámetros**

```
function esperarUnSegundo(callback) {
  setTimeout(() => {
    const mensaje = "¡Ya pasó 1 segundo!";
    callback(mensaje); // Le pasamos un parámetro al callback
  }, 1000);
}

function mostrarMensaje(texto) {
  console.log(texto);
}

// Aquí llamamos a la función y le pasamos el callback
esperarUnSegundo(mostrarMensaje);
```

**setInterval: Callbacks Repetitivos**

setInterval() ejecuta un callback repetidamente cada cierto tiempo. Imagina que quieres contar cuántos segundos han pasado hasta que llegamos a 5 segundos:

```
let segundos = 0

const intervalo = setInterval(() => {
  segundos++
  console.log('Han pasado', segundos, 'segundos')
  
  if (segundos >= 5) {
    clearInterval(intervalo) // Detenemos el intervalo
    console.log('¡Tiempo terminado!')
  }
}, 1000) // Cada 1 segundo (1000ms)
```


**El callback hell**

El Callback Hell es el nombre que se le da al código que tiene muchos callbacks anidados.


**En definitiva... ¿qué son los callbacks?**

- Son **funciones que se pasan como parámetros a otras funciones
- Se ejecutan cuando algo termina (de ahí "llamar de vuelta")
- Base fundamental de la programación asíncrona

**Características importantes**
- ✅ No bloquean el hilo principal
- ✅ Permiten operaciones asíncronas
- ✅ Flexibles y reutilizables
- ⚠️ Pueden crear "Callback Hell"

**Último repaso a setTimeout y setInterval**
- setTimeout(callback, ms) - ejecuta una vez después de X tiempo
- setInterval(callback, ms) - ejecuta repetidamente cada X tiempo
- clearInterval(id) - detiene un intervalo

#### **Promises (Promesas) - Conceptos básicos**

En JavaScript, una Promise funciona exactamente igual: es un objeto que representa un valor futuro que aún no conocemos, pero que eventualmente estará disponible.

**¿Por qué son importantes las Promises?**

Las Promises resuelven tres problemas fundamentales de los callbacks:

- 📚 Callback Hell: Ya no necesitas anidar funciones infinitamente
- 🎯 Manejo de errores centralizado: Un solo .catch() captura todos los errores
- 🔗 Composición elegante: Puedes encadenar operaciones de forma legible

Una Promise siempre está en uno de estos tres estados:

- ⏳ Pending (Pendiente): Estado inicial, la operación aún no ha terminado
- ✅ Fulfilled (Cumplida): La operación se completó exitosamente
- ❌ Rejected (Rechazada): La operación falló


**Creando tu primera promise**

Vamos a crear una Promise desde cero para entender cómo funciona internamente. Para ello usaremos el constructor de Promises de JavaScript.

```
const miPromesa = new Promise((resolve, reject) => {
  // Simulamos una operación que toma tiempo
  console.log('🔄 La Promise está pendiente...')
  
  setTimeout(() => {
    const exito = true // Cambia esto a false para ver el rechazo
    
    if (exito) {
      console.log('✅ Resolviendo la Promise...')
      resolve('¡Operación exitosa!') // Cumplimos la promesa
    } else {
      console.log('❌ Rechazando la Promise...')
      reject('Algo salió mal') // Rechazamos la promesa
    }
  }, 2000)
})

console.log('Promise creada:', miPromesa)

// Consumir la Promise
miPromesa
  .then(resultado => console.log('Resultado:', resultado))
  .catch(error => console.log('Error:', error))
```


```
const promesa = new Promise((resolve, reject) => {
  // 🎯 resolve: función para cumplir la promesa con un valor
  // ❌ reject: función para rechazar la promesa con un error
  
  // Tu código asíncrono aquí...
})
```

**¿Qué está pasando aquí?**

- new Promise() crea un nuevo objeto Promise
- El ejecutor (la función que pasamos) se ejecuta inmediatamente
- resolve y reject son funciones que JavaScript nos proporciona
- Llamar a resolve(valor) cambia el estado a fulfilled con ese valor
- Llamar a reject(error) cambia el estado a rejected con ese error

```
const promesa = new Promise((resolve, reject) => {
  resolve('¡Operación exitosa!')
  reject('Algo salió mal') // Ignorado por que ya se llamó a resolve
})
```


**Encadenamiento de promises**

Cada .then() devuelve una nueva Promise, lo que te permite crear pipelines de transformación de datos.

```
// Encadenamiento elegante - línea de producción de papas fritas
agarrarPapaCruda() // devuelve una promesa con la papa cruda
  .then(papaCruda => pelarYCortar(papaCruda)) // pela y corta la papa
  .then(papaCortada => freir(papaCortada)) // fríe las papas cortadas
  .then(papasFritas => añadirSal(papasFritas)) // añade sal a las papas fritas
  .then(papasConSal => empaquetar(papasConSal)) // empaqueta el producto final
  .then(productoFinal => {
    console.log('🎉 ¡Papas fritas listas!:', productoFinal)
    // -> 🎉 ¡Papas fritas listas!: "📦 Papas fritas empaquetadas"
  })
  .catch(error => {
    console.log('❌ Error en la línea de producción:', error)
    // Si cualquier paso falla, se ejecuta este catch
  })
```


Como podemos pasar las funciones como parámetros... ¡podemos pasar directamente las funciones que queremos ejecutar en cada paso!

```
agarrarPapaCruda() // devuelve una promesa con la papa cruda
  .then(pelarYCortar) // pela y corta la papa
  .then(freir) // fríe las papas cortadas
  .then(añadirSal) // añade sal a las papas fritas
  .then(empaquetar) // empaqueta el producto final
  .then(productoFinal => {
    console.log('🎉 ¡Papas fritas listas!:', productoFinal)
    // -> 🎉 ¡Papas fritas listas!: "📦 Papas fritas empaquetadas"
  })
  .catch(error => {
    console.log('❌ Error en la línea de producción:', error)
    // Si cualquier paso falla, se ejecuta este catch
  })
```

El callback hell queda más limpio con `.then()`

```
// Misma funcionalidad pero con Promises - ¡Mucho más limpio!
obtenerUsuario(1)
  .then(usuario => {
    console.log('Usuario:', usuario.nombre)
    return obtenerPedidos(usuario.id) // Devolvemos la siguiente Promise
  })
  .then(pedidos => {
    console.log('Pedidos:', pedidos)
    return obtenerDetalles(pedidos[0].id) // Devolvemos la siguiente Promise
  })
  .then(detalles => {
    console.log('Detalles:', detalles)
    return calcularTotal(detalles) // Devolvemos la siguiente Promise
  })
  .then(total => {
    console.log('Total:', total)
    // ¡Terminamos! Sin pirámides, sin anidamiento
  })
  .catch(error => {
    // Un solo .catch() maneja TODOS los errores de toda la cadena
    console.log('❌ Error en cualquier paso:', error)
  })
```


- ✅ Código lineal - se lee de arriba hacia abajo
- ✅ Un solo .catch() - maneja todos los errores
- ✅ Reutilizable - cada función puede usarse independientemente
- ✅ Fácil de debuggear - cada paso está claramente separado
- ✅ Escalable - agregar más pasos es trivial


**Resumiendo lo aprendido sobre Promesas**
¿
Qué son las Promises?

- 📦 Objetos que representan un valor futuro
- 🔄 Tienen tres estados: pending → fulfilled/rejected
- 🎭 Son inmutables una vez resueltas

¿Cómo crearlas?

- 🏗️ new Promise((resolve, reject) => { ... })
- ✅ resolve(valor) para éxito
- ❌ reject(error) para fallos


¿Cómo consumirlas?

- 🎯 .then() para manejar el éxito
- 🛡️ .catch() para manejar errores
- 🔗 Encadenamiento para transformar datos

💡 Ventajas clave sobre callbacks

- 📖 Código más legible: Flujo lineal vs pirámide
- 🎯 Errores centralizados: Un solo .catch()
- 🔗 Encadenamiento elegante: Pipeline de transformaciones
- ♻️ Reutilización: Las Promises se pueden pasar y componer


#### **Promesas Técnicas Avanzadas**

**Promise.resolve() y promise.reject()**

Estas son funciones de conveniencia para crear Promises que se resuelven o rechazan inmediatamente.

```
// Promise que se resuelve inmediatamente
const promesaExitosa = Promise.resolve('¡Éxito inmediato!')

promesaExitosa.then(resultado => {
  console.log(resultado) // "¡Éxito inmediato!"
})

// Promise que se rechaza inmediatamente
const promesaFallida = Promise.reject('Error inmediato')

promesaFallida.catch(error => {
  console.log('Error:', error) // "Error: Error inmediato"
})

// Útil para normalizar valores
function procesarDatos(datos) {
  // Si ya tienes los datos, los conviertes en Promise
  if (datos) {
    return Promise.resolve(datos)
  }
  
  // Si no, haces una llamada asíncrona
  return fetch('/api/datos').then(response => response.json())
}
```

**Métodos útiles de promise**

**Promise.all(): Todas o ninguna**

¿Cuándo usarlo? Cuando necesitas que TODAS las operaciones se completen exitosamente.

Características:

- ✅ Espera a que todas las Promises se resuelvan
- ❌ Si una sola falla, toda la operación falla
- 🚀 Las ejecuta en paralelo (no secuencial)
- 📦 Devuelve un array con todos los resultados en el mismo orden

```
function descargarArchivo(nombre, tiempo) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`📁 ${nombre} descargado`)
      resolve(`Contenido de ${nombre}`)
    }, tiempo)
  })
}

const promesas = [
  descargarArchivo('imagen1.jpg', 1000),
  descargarArchivo('imagen2.jpg', 1500),
  descargarArchivo('imagen3.jpg', 800)
]

Promise.all(promesas)
  .then((resultados) => {
    console.log('🎉 Todas las descargas completadas:')
    console.log(resultados)
    // ['Contenido de imagen1.jpg', 'Contenido de imagen2.jpg', 'Contenido de imagen3.jpg']
  })
  .catch((error) => {
    console.log('❌ Alguna descarga falló:', error)
  })
```

**Promise.race(): La Primera que Termine**

¿Cuándo usarlo? Cuando solo necesitas el resultado más rápido. Es como una carrera: el primero que cruza la meta gana, no importan los demás.

Características:

- 🏃 Se resuelve con la primera Promise que termine (exitosa o fallida)
- ⚡ Útil para timeouts y límites de tiempo
- 🎯 Perfecto para redundancia (múltiples servidores)
- ⏱️ Los demás resultados se ignoran (pero las Promises siguen ejecutándose)


```
function servidor(nombre, tiempo) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Respuesta del ${nombre}`)
    }, tiempo)
  })
}

const servidores = [
  servidor('Servidor A', 2000),
  servidor('Servidor B', 1000), // Este será el más rápido
  servidor('Servidor C', 3000)
]

Promise.race(servidores)
  .then((respuesta) => {
    console.log('🏆 Primer servidor en responder:', respuesta)
    // "Respuesta del Servidor B" (después de 1 segundo)
  })

// Ejemplo práctico: Timeout
function operacionConTimeout(promesa, tiempoLimite) {
  const timeout = new Promise((_, reject) => {
    setTimeout(() => {
      reject('⏰ Operación expirada')
    }, tiempoLimite)
  })
  
  return Promise.race([promesa, timeout])
}
```

**Promise.allSettled(): Todas, sin importar el resultado**

¿Cuándo usarlo? Cuando quieres todos los resultados, sin importar si algunos fallan. Es como hacer un reporte de estado: necesitas saber qué funcionó y qué no.

Características:

- ✅ Espera a que todas terminen (exitosas o fallidas)
- 📊 Nunca se rechaza - siempre obtienes todos los resultados
- 📋 Devuelve un array con objetos {status, value/reason}
- 🎯 Perfecto para operaciones independientes donde algunos fallos son aceptables

```
function operacion(nombre, exito, tiempo) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (exito) {
        resolve(`${nombre} exitoso`)
      } else {
        reject(`${nombre} falló`)
      }
    }, tiempo)
  })
}

const operaciones = [
  operacion('Operación A', true, 1000),
  operacion('Operación B', false, 800),  // Esta falla
  operacion('Operación C', true, 1200)
]

Promise.allSettled(operaciones)
  .then((resultados) => {
    console.log('📊 Resultados de todas las operaciones:')
    resultados.forEach((resultado, indice) => {
      if (resultado.status === 'fulfilled') {
        console.log(`✅ ${indice + 1}: ${resultado.value}`)
      } else {
        console.log(`❌ ${indice + 1}: ${resultado.reason}`)
      }
    })
    // ✅ 1: Operación A exitoso
    // ❌ 2: Operación B falló  
    // ✅ 3: Operación C exitoso
  })
```

**Promise.allSettled(): Todas, sin importar el resultado**

¿Cuándo usarlo? Cuando quieres todos los resultados, sin importar si algunos fallan. Es como hacer un reporte de estado: necesitas saber qué funcionó y qué no.

Características:

- ✅ Espera a que todas terminen (exitosas o fallidas)
- 📊 Nunca se rechaza - siempre obtienes todos los resultados
- 📋 Devuelve un array con objetos {status, value/reason}
- 🎯 Perfecto para operaciones independientes donde algunos fallos son aceptables


```
function operacion(nombre, exito, tiempo) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (exito) {
        resolve(`${nombre} exitoso`)
      } else {
        reject(`${nombre} falló`)
      }
    }, tiempo)
  })
}

const operaciones = [
  operacion('Operación A', true, 1000),
  operacion('Operación B', false, 800),  // Esta falla
  operacion('Operación C', true, 1200)
]

Promise.allSettled(operaciones)
  .then((resultados) => {
    console.log('📊 Resultados de todas las operaciones:')
    resultados.forEach((resultado, indice) => {
      if (resultado.status === 'fulfilled') {
        console.log(`✅ ${indice + 1}: ${resultado.value}`)
      } else {
        console.log(`❌ ${indice + 1}: ${resultado.reason}`)
      }
    })
    // ✅ 1: Operación A exitoso
    // ❌ 2: Operación B falló  
    // ✅ 3: Operación C exitoso
  })
```


**Manejo de errores avanzado**

**.finally(): Siempre se ejecuta**


Características:

- 🔄 Se ejecuta siempre, haya éxito o error
- 🧹 Perfecto para limpiar recursos (cerrar conexiones, ocultar loaders)
- ➡️ No recibe argumentos y no puede cambiar el valor de la Promise
- 🔗 Permite continuar la cadena después


```
function operacionImportante(exito) {
  return new Promise((resolve, reject) => {
    console.log('🔄 Iniciando operación...')
    
    setTimeout(() => {
      if (exito) {
        resolve('Operación completada')
      } else {
        reject('Operación falló')
      }
    }, 2000)
  })
}

// Ejemplo práctico: Mostrar/ocultar loader
function mostrarLoader() {
  console.log('⏳ Mostrando loader...')
}

function ocultarLoader() {
  console.log('✅ Ocultando loader...')
}

mostrarLoader()

operacionImportante(true) // Cambia a false para probar el error
  .then((resultado) => {
    console.log('✅ Éxito:', resultado)
  })
  .catch((error) => {
    console.log('❌ Error:', error)
  })
  .finally(() => {
    ocultarLoader() // Siempre se ejecuta
    console.log('🏁 Operación terminada')
  })
```

**Multiples .catch(): Manejo granular de errores**

```
function paso1() {
  return Promise.reject('Error específico del paso 1')
}

function paso2() {
  return Promise.resolve('Paso 2 OK')
}

paso1()
  .catch((error) => {
    console.log('🔧 Recuperándose del error:', error)
    return 'Valor de recuperación' // Continuamos la cadena
  })
  .then((resultado) => {
    console.log('➡️ Continuando con:', resultado)
    return paso2()
  })
  .then((resultado) => {
    console.log('🎉 Final exitoso:', resultado)
  })
  .catch((error) => {
    console.log('💥 Error no recuperable:', error)
  })
```


**¿Por qué son mejores las Promises?**

- 📖 Código más legible: El flujo es lineal, no anidado
- 🎯 Errores centralizados: Un solo lugar para manejar todos los errores
- 🔧 Herramientas poderosas: Promise.all(), .race(), .allSettled()
- ♻️ Reutilización: Las Promises se pueden pasar y reutilizar
- 🔗 Composición: Fácil de combinar y transformar resultados

**Herramientas que ahora dominas**

Métodos de instancia:

- `.then()` → Maneja el éxito y transforma valores
- `.catch()` → Captura errores en cualquier punto
- `.finally()` → Limpieza y código que siempre se ejecuta

**Métodos estáticos:**

- `Promise.all()` → Todas deben completarse (paralelo)
- `Promise.race()` → La más rápida gana
- `Promise.allSettled()` → Reporte completo de todas
- `Promise.resolve()` → Crear Promise resuelta instantáneamente
- `Promise.reject()` → Crear Promise rechazada instantáneamente

**🎯 Mejores prácticas profesionales**

- Siempre retorna en los .then() para mantener la cadena
- Un solo .catch() al final para errores no manejados
- Usa Promise.all() para operaciones paralelas independientes
- .finally() para limpieza de recursos (cerrar conexiones, ocultar loaders)
- Maneja errores específicos con múltiples .catch()
- Usa Promise.allSettled() cuando algunos fallos son aceptables


#### **Fetch API**

La Fetch API es la forma moderna y elegante de hacer peticiones HTTP para comunicarse con servidores, APIs y servicios web.

**¿Qué es una Fetch API?**

Fetch es una API moderna del navegador que permite hacer peticiones HTTP de forma sencilla y está basado completamente en Promises.

**¿Para qué sirve Fetch?**
- 🌐 Comunicarse con APIs REST
- 📊 Obtener datos de servidores
- 📤 Enviar información al servidor
- 📁 Descargar archivos
- 🔄 Actualizar contenido dinámicamente


Imagínate que fetch es como un mensajero súper eficiente 📬. Le das una dirección (URL) y te trae de vuelta lo que encuentre allí. La magia está en que este mensajero trabaja de forma asíncrona: no te hace esperar parado, si no que te avisa cuando tiene lista la respuesta.

```
fetch(url, opciones)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error))
```

**¿Qué está pasando en esta sintaxis?**

- `fetch(url)` - Le decimos al mensajero: "Ve a esta dirección"
- `.then(response =>...)` - "Cuando vuelvas, dame lo que encontraste"
- `.json()` - "Y por favor, tradúcelo a un formato que pueda entender"
- `.then(data =>...)` - "Cuando esté traducido, úsalo"
- `.catch(error =>...)` - "Si algo sale mal, avísame"


**Tu primera petición con fetch**

Usaremos JSONPlaceholder, que es como un "servidor de mentira" perfecto para practicar. La URL de la API es: https://jsonplaceholder.typicode.com

```
fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then(response => {
    console.log('✅ Respuesta recibida:', response.status)
    return response.json() // Convertir a JSON
  })
  .then(data => {
    console.log('📄 Datos obtenidos:')
    console.log('Título:', data.title)
    console.log('Contenido:', data.body)
  })
  .catch(error => {
    console.log('❌ Error:', error)
  })
```

**El objeto response: Tu inspector de paquetes**

```
fetch('https://jsonplaceholder.typicode.com/users/1')
  .then(response => {
    console.log('📊 Información de la respuesta:')
    console.log('Estado:', response.status)      // 200, 404, 500, etc.
    console.log('OK:', response.ok)              // true si status 200-299
    console.log('URL:', response.url)
    console.log('Headers:', response.headers)
    
    // Verificar si la respuesta es exitosa
    if (response.ok) {
      return response.json()
    } else {
      throw new Error(`Error HTTP: ${response.status}`)
    }
  })
  .then(user => {
    console.log('👤 Usuario:', user.name)
    console.log('📧 Email:', user.email)
  })
  .catch(error => {
    console.log('❌ Error:', error.message)
  })
```

**Diferentes formas de abrir el paquete**

- `.json()` 📊 Cuando esperas datos estructurados (APIs)
- `.text()` 📝 Para HTML, CSS, texto simple
- `.blob()`  🖼️ Imágenes, videos, archivos
- `.arrayBuffer()` 🔧 Manipulación avanzada de archivos
- `.formData()` 📋 Datos de formularios HTML

**Tipos de Peticiones HTTP**

Imagina que HTTP es como un idioma universal de internet, y cada tipo de petición es como una frase con un propósito específico. Es como tener diferentes formas de hablar con un camarero en un restaurante:

- GET: "¿Qué hay en el menú?" (solo quiero leer)
- POST: "Quiero ordenar esto" (crear algo nuevo)
- PUT: "Cambia mi orden completa por esta nueva" (reemplazar todo)
- PATCH: "Solo cambia las papas por ensalada" (modificar una parte)
- DELETE: "Cancela mi orden" (eliminar)

**GET - Obtener Datos**

GET es el método más común. Es como asomarse por la ventana sin tocar nada. Solo observa y trae información, nunca modifica nada en el servidor.

// Obtener lista de usuarios
fetch('https://jsonplaceholder.typicode.com/users')
  .then(response => {
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`)
    }
    return response.json()
  })
  .then(usuarios => {
    console.log('👥 Usuarios obtenidos:', usuarios.length)
    usuarios.slice(0, 3).forEach(user => {
      console.log(`- ${user.name} (${user.email})`)
    })
  })
  .catch(error => {
    console.log('❌ Error obteniendo usuarios:', error.message)
  })


  **El segundo parámetro de fetch**

  En él podremos cambiar el método de la petición (que por defecto es GET), enviar cabeceras personalizadas o enviar datos en el cuerpo de la petición para ser procesados por el servidor.

```
  fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  body: JSON.stringify({
    title: 'Mi primer post con Fetch',
    body: 'Este es el contenido de mi post creado con JavaScript',
    userId: 1
  })
})
```

**POST - Enviar Datos**

POST es el método para crear recursos nuevos en el servidor. Es perfecto para:

- ✅ Crear nuevos usuarios
- ✅ Publicar nuevos posts
- ✅ Enviar formularios
- ✅ Subir archivos

```
// Crear un nuevo post
function crearPost() {
  const nuevoPost = {
    title: 'Mi primer post con Fetch',
    body: 'Este es el contenido de mi post creado con JavaScript',
    userId: 1
  }

  return fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(nuevoPost)
  })
  .then(response => {
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`)
    }
    return response.json()
  })
  .then(postCreado => {
    console.log('✅ Post creado exitosamente:')
    console.log('ID:', postCreado.id)
    console.log('Título:', postCreado.title)
  })
  .catch(error => {
    console.log('❌ Error creando post:', error.message)
  })
}

crearPost()
```

**PUT Actualizar Completamente**

PUT es el método para reemplazar completamente un recurso existente en el servidor. Es como reformar una casa: derrumbas todo y construyes desde cero.

```
// Actualizar un post completo
function actualizarPost(id) {
  const postActualizado = {
    id: id,
    title: 'Post actualizado con PUT',
    body: 'Este contenido ha sido completamente reemplazado',
    userId: 1
  }
  
  return fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(postActualizado)
  })
  .then(response => {
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`)
    }
    return response.json()
  })
  .then(postActualizado => {
    console.log('🔄 Post actualizado:', postActualizado.title)
  })
  .catch(error => {
    console.log('❌ Error actualizando:', error.message)
  })
}

actualizarPost(1)
```

**PATCH - Actualización parcial**

PATCH es el método "editor selectivo". Es como ser un cirujano que opera solo la parte que necesita arreglo, sin tocar el resto del cuerpo.

```
// Actualizar solo el título
function actualizarTitulo(id, nuevoTitulo) {
  return fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: nuevoTitulo
    })
  })
  .then(response => {
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`)
    }
    return response.json()
  })
  .then(resultado => {
    console.log('📝 Título actualizado:', resultado.title)
    return resultado
  })
  .catch(error => {
    console.log('❌ Error:', error.message)
  })
}

actualizarTitulo(1, 'Nuevo título con PATCH')
```


**DELETE - Eliminar el recurso**

DELETE es el método para eliminar un recurso existente en el servidor.

```
// Eliminar un post
function eliminarPost(id) {
  return fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    method: 'DELETE'
  }).then(response => {
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`)
    }
    
    // DELETE generalmente no devuelve contenido útil
    if (response.status === 200) {
      console.log(`🗑️ Post ${id} eliminado exitosamente`)
    }
    
    return response
  })
  .catch(error => {
    console.log('❌ Error:', error.message)
  })
}

eliminarPost(1)
```


**Manejo de Errores Avanzado:**

Aquí viene una de las partes MÁS IMPORTANTES de trabajar con fetch. Los errores van a pasar (es inevitable), pero la diferencia entre un programador principiante y uno experto está en cómo manejas esos errores. ¡Dato curioso! 🤯 Fetch tiene una peculiaridad: NO considera los códigos 4xx y 5xx como errores. 


**Verificación de Estados HTTP: Tu Sistema de Alarmas 🚨**

Los códigos de estado HTTP son como semáforos de internet:

- 2xx (200-299): 🟢 "¡Todo perfecto!"
- 3xx (300-399): 🟡 "Te redirigí a otro lugar"
- 4xx (400-499): 🔴 "Tú hiciste algo mal"
- 5xx (500-599): 💥 "Yo (el servidor) hice algo mal"


```
function peticionConManejorDeErrores(url) {
  return fetch(url)
    .then(response => {
      // Fetch NO rechaza la promesa para códigos 4xx o 5xx
      // Pero si puedes verificar si todo salió bien con response.ok
      if (!response.ok) {
        // Manejar diferentes tipos de error
        switch (response.status) {
          case 404:
            throw new Error('🔍 Recurso no encontrado')
          case 401:
            throw new Error('🔐 No autorizado')
          case 403:
            throw new Error('🚫 Acceso prohibido')
          case 500:
            throw new Error('💥 Error interno del servidor')
          default:
            throw new Error(`❌ Error HTTP: ${response.status}`)
        }
      }
      
      return response.json()
    })
    .then(data => {
      console.log('✅ Datos obtenidos:', data)
      return data
    })
    .catch(error => {
      if (error.name === 'TypeError') {
        console.log('🌐 Error de conexión:', error.message)
      } else {
        console.log('Error:', error.message)
      }
    })
}

// Probar con URL que no existe
peticionConManejorDeErrores('https://jsonplaceholder.typicode.com/posts/999999')
```


**Resumen**

**¿Qué es fetch?**

API moderna para hacer peticiones HTTP
Basada en Promises - perfecta para async/await

**Características Principales**
- ✅ Sintaxis limpia y moderna
- ✅ Compatible con Promises y async/await
- ✅ Flexible - soporta todos los métodos HTTP
- ✅ Streaming de datos
- ✅ Headers personalizables

**Métodos HTTP Comunes**
- GET - obtener datos
- POST - crear recursos
- PUT - actualizar completo
- PATCH - actualizar parcial
- DELETE - eliminar recursos

**Puntos Importantes**
- ⚠️ fetch() NO rechaza para códigos 4xx/5xx
- ✅ Siempre verificar response.ok
- ✅ Manejar errores apropiadamente
- ✅ Usar async/await para código más limpio

<br>

#### Async/Await

async/await es la forma más moderna y elegante de trabajar con código asíncrono en JavaScript. Si las Promises resolvieron el problema del "Callback Hell", async/await hace que trabajar con asincronía sea tan natural como escribir código normal.


**¿Qué son async/await?**
- async - declara que una función es asíncrona
- await - pausa la ejecución hasta que una Promise se resuelva

Cuando decimos que await 'pausa la ejecución', es una simplificación muy útil. Lo que realmente sucede es más fascinante y es la clave del rendimiento de JavaScript. En lugar de bloquear todo el programa, await le dice al motor de JavaScript: "Ok, esta tarea va a tardar. Mientras espero, puedes salir de esta función y seguir ejecutando otro código".

```
// ❌ Con Promises (funcional pero verboso)
function obtenerDatos() {
  return fetch('/api/datos')
    .then(response => response.json())
    .then(datos => {
      console.log(datos)
      return datos
    })
    .catch(error => {
      console.log('Error:', error)
    })
}

// ✅ Con async/await (mucho más limpio)
async function obtenerDatos() {
  try {
    const response = await fetch('/api/datos')
    const datos = await response.json()
    console.log(datos)
    return datos
  } catch (error) {
    console.log('Error:', error)
  }
}
```


La estrategia para convertir una función con Promises a async/await es muy sencilla:

- async declara la función como asíncrona
- await pausa la ejecución hasta que la Promise se resuelva
- try/catch maneja los errores


**Características Importantes**

- Una función async siempre devuelve una Promise

```
async function miFuncion() {
  return 42;
}

console.log(miFuncion()) // Promise { <pending> }

miFuncion().then(resultado => {
  console.log(resultado)
}) // 42

// o con await
const resultado = await miFuncion()
console.log(resultado) // 42
```


- Solo puedes usar await dentro de funciones async

```
function miFuncion() {
  await new Promise(resolve => setTimeout(resolve, 1000))
  return 42
}

miFuncion() // SyntaxError: await is only valid in async functions
```

- await pausa la ejecución hasta que la Promise se resuelva

```
async function miFuncion() {
  await new Promise(resolve => setTimeout(resolve, 1000))
  // hasta que no pasa un segundo,
  // no se ejecuta la siguiente línea
  return 42
}

console.time('miFuncion')
miFuncion() // 42
console.timeEnd('miFuncion')

// miFuncion: 1000.004ms (1 segundo)
```

**Cuidado con las operaciones en paralelo**

Un error muy común cuando empiezas con async/await es hacer que todo sea secuencial cuando podría ser paralelo.

- ❌ Secuencial més lento

```
async function cargarPerfilSecuencial(userId) {
  console.time('Perfil Lento');

  // 1. Pido los datos del usuario y espero...
  const usuario = await api.getUsuario(userId); // tarda 1 segundo
  // 2. Cuando terminan, pido sus amigos y espero...
  const amigos = await api.getAmigos(userId); // tarda 1 segundo
  // 3. Cuando terminan, pido sus posts y espero...
  const posts = await api.getPosts(userId); // tarda 2 segundos
  
  console.timeEnd('Perfil Lento'); // Suma el tiempo de las 3 llamadas
  // Tiempo total: 4 segundos
  console.log('Datos cargados secuencialmente:', { usuario, amigos, posts });
}
```

- ✅ Paralelo más rápido

Para eso, podemos usar Promise.all, que nos permite ejecutar varias Promises al mismo tiempo y esperar a que todas terminen.

```
async function cargarPerfilParalelo(userId) {
  console.time('Perfil más rápido')
  
  // Iniciamos todas las operaciones al mismo tiempo
  // y esperamos a que todas terminen
  const [usuario, amigos, publicaciones] = await Promise.all([
    obtenerInfoBasica(userId), // tarda 1 segundo
    obtenerAmigos(userId),  // tarda 1 segundo
    obtenerPublicaciones(userId) // tarda 2 segundos
  ])
  
  console.timeEnd('Perfil más rápido')
  // Tiempo total: 2 segundos
  
  return {
    usuario,
    amigos,
    publicaciones
  }
}

cargarPerfilParalelo(123).then(perfil => {
  console.log('✅ Perfil cargado:', perfil.usuario.nombre)
  console.log('👥 Amigos:', perfil.amigos.length)
  console.log('📝 Publicaciones:', perfil.publicaciones.length)
})
```

**Un último repaso rápido a async/await**

**¿Qué es async/await?**

- Sintaxis moderna para trabajar con código asíncrono
- Azúcar sintáctico sobre las Promises
- Hace que el código asíncrono parezca síncrono

**Reglas Importantes**
- async declara una función asíncrona (siempre devuelve Promise)
- await pausa la ejecución hasta que la Promise se resuelva
- Solo puedes usar await dentro de funciones async

**Ventajas sobre Promises**
- ✅ Código más legible y natural
- ✅ try/catch funciona perfectamente
- ✅ Debugging más fácil
- ✅ Menos anidamiento

**Mejores Prácticas**
- ✅ Usa Promise.all() para operaciones paralelas
- ✅ Maneja errores con try/catch
- ✅ Considera timeouts para operaciones críticas
- ✅ Usa reintentos para operaciones inestables


**Evolución completa:**

Callbacks → Promises → async/await

   ↓           ↓          ↓
   
Callback      Más      Excelente
  Hell      legible   legibilidad




#### **Creando tu primer Web Component**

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