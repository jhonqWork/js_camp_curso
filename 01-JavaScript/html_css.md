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


## **CSS** (*Cascading Style Sheets*)
Referencias en el video: https://youtu.be/PSwlAuRbv_A?si=qLSqbtvEekeQHPr9
Es el lenguaje que se utiliza para dar estilo a lass páginas web. Hay varias formas de hacerlo
CSS en línea, CSS interno y CSS Externo.

Los css tienen la siguiente forma:
```
selector {
  propiedad1: valor;
  propiedad2: valor;
}
```

**Variables CSS**

CSS permite definir variables reutilizables.

```
:root {
  --background: #101922;
  --text-primary: #fff;
}
```

Luego para usar esta variable:

```
h1 {
  color: var(--text-primary);
  background-color: var(--background);
}
```

<strong>Selecttores avanzados</strong>
El más sencillo y potente * se aplica a todos los elementos. ejemplo: 

```
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box; // hace que el ancho y alto de un elemento incluyan el padding y el borde
}
```

https://midu.link/css --> para ver un video completo con css

Dos recursos para css:
https://lenguajecss.com/css/

mdn CSS --> https://developer.mozilla.org/es/docs/Web/CSS

Ya nuestras páginas web presentas estilos por defecto, estos estilos son a nivel navegador, son los user agent stylesheet. 
La forma más popular para usar colores soon los hexadecimales. 

**Colores en css**

Para poner opacidad se puede hacer con 
`color: rgb (0 0 0 / 50%)`

Como shorcut tenemos `#09f --> #0099ff`

En algunos casos se usa el mismo color para el borde que para el color de la letra
por eso se pone para tenerlo bien claro lo siguiente `border-color: currentColor`

**Selectores clases**

`<a class="link">`
para css sería 
```
.link {
  propieda: valor
}
```
prra los ids:
```
<a id="show">
#show{
  propiedad: valor
}
```

https://codi.link --> herramienta para trabajar html y css

El font-family es una propiedad que se hereda, hasta que no vayamos a un elemento a cambiarlo, seguiría así. 

con el valor `inherit`, se puede heredar los valores del padre
Tenemos varios valores que se pueden usar: `unset, revert etc...`
La herencia es importante en CSS.

**Pseudoclases**

- `:hover` --> cuando se posa encima el ratón
- `:active` --> Cuando se hace click
- `:focus` --> Caudno recibe el focus
- `:disabled` --> 

En herrramientas de desarrollo se pueden simular estos estados

Luego tenemos las pseudoclases: 

`:first-child`, `:last-child` --> primer y último hijo

**Selectores combinado**

Por ejemplo tenemos
```
.primary .bold {
  color: #09f
}

.secondary .bold {
  color: red
}


```
De esta forma podemos acceder a elementos dentro de otros
Cuando se quiere algo solo al primer nivel se pondría de la soiguiente manera:

```
article {
  font-size: 32px;
}

article > p {
  /* se aplican a los hijos directos de los article
  color: blue;
}
```

Diferencia entre `border` y `outline`, con el border da un pequeño salto, el outline se usa sobretodo para `:hover`
Los caracteres + (inmediatamente después) y ~ son para hermanos que vienen después.

**Cascada**
Esto es lo que le da esencia a CSS, el orden de aparición, las que están más abajo tiene prioridad, si se cambia el valor de una propiedad más abajo presenta prioridad sobre las propiedades de arriba del documento. la impportancia de los niveles es: Ids, Clases, attribute and pseudo-clases, Elements and pseudo-elements.

AL poner la exclamación `!important` se salta cualquier tipo de prioridad.

**Unidades**
- px --> pixeles
- % --> Tiene que tener una relación respecto a algo. Es una unidad relativa del contenedor padre.
- vh --> Viewport height, sería un 50% de la altura total del viewport.
- vw --> Viewport width, sería el 50% del ancho. 
- 
**Modelo de la caja**

Normalize css, renderizar todos los elementos de una forma consistente en todos los navegadores sin que se tenga una pérdida de propiedades de ciertos elementos.
Hay elementos que son en línea y otros elementos que hay en bloque. 
Por ejemplo en el `span`, no se puede cambiar el width y el height. Estos elementos son de tipo línea, no tiene ancho ni alto. 

- Tiene por defecto un `display: inline` --> Elemento en línea. 
- `display:block` --> Elemento en bloque.

Referencias en el video: https://youtu.be/PSwlAuRbv_A?si=qLSqbtvEekeQHPr9

**Propiedades de la caja**
Padding --> Rellleno, espacio alrededor del contenido. `padding: 16px 8px 8px 16px`, el tamaño va a depender del padding. El border también afecta al tamaño de la caja.
margin --> Sería el margen que separa la caja, y no aumenta el ancho ni el alto. `margin: 16px 8px 8px 16px`. El problema de este tamañao es que ppor defecto la caja es `box-sizing: content-box`

Para evitar sumar el border, el contenido y el padding, se realiza lo siguiente `box-sizing: border-box`, toda la caja es el border hacia dentro.

Cajas flexibles
- `flex`, `grid` ---> Otros elementos de caja en bloque. Se vera más adelante.

**Overflow**
Este fallo ocurre bastante por no saber como hacerlo correctamente. El valor por defecto es `overflow: visible`

Otros valores son: 
- `overflow: hidden` --> el contenido que queda fuera no se ve, pero no aparece en la caja
- `overflow: scroll` --> El contenido habilita un scroll.
- `overflow: auto` --> Dependiendo del navegador, nos podría cambiar la propiedad necesaria.

Con `textt-overflow` tenemos la forma de intentar ver la información, al ser texto nos lo indica de alguna manera. `text_overflow: ellipsis`
Por defecto es `text:overflow: clip`, 


**Posiciones**
por defecto es `position: static`, hay diferentes formas de indicar como se deben posicionar nuestros elementos en css.
`position: absolute` indicado en algunos de nuestros hijos. En referencia absoluta, se podría cambiar la posición. 
`position: relative` estamos creando un punto relativo que funciona como referencia.

Ejemplo de como centrar un div
```
.container {
  width: 100px;
  height: 100px;
  background-color: #09f;
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  left: 0;
  margin: auto; /* una forma de centrar un div*/
}
```
`inset: 0` --> es lo mismo que:
```
  right: 0;
  top: 0;
  bottom: 0;
  left: 0;
```

`position: fixed` --> Se queda fijo en la pantalla (viewport), las dimensiones es en relación al viewport en esa posición.

**Diferencia entre  position *fixed y sticky***
Con el *sticky* si tenemos en cuenta los relative. Se queda en el contenedor en el que está hasta que se queda sin dimensiones que mostrar. La diferencia con fixed es al viewport, con sticky es al contenedor. 

**z-index**
Los elementos están apilados por capas, en realidad son en 3D. El contextto se apilamiento se forma de la siguiente manera. Para que los z-index funcionen, se necesita siempre un requisito de posición.

`z-index: 10; /*elemento que quedaría más adelante*/`

De esta forma aseguramos que un elemento está mas adelante que otro, es importante siempre tener controlado esta variable. 

Ver referencia en mdn --> https://developer.mozilla.org/es/docs/Web/CSS/CSS_positioned_layout/Stacking_context


**Flexbox**
con `display: flex` vamos a tener un conteenedor flexible, a diferencia de los `block` e `inline` que tiene comportamientoo de bloque o línea .
Con flex se tiene un elementto flexible se detecta de forma automática el tamaño del viewport.

`flex-direction: row`; por defecto es row, se puede cambiar a columnas. 
Tenemos más opciones:
- `flex-direction: column`
- `flex-direction: row-reverse`
- `flex-direction: column-reverse`

`direction` es la direción de escritura con `direction: rtl` se lee de derecha a izquierda por ejemplo, esta diferencia es clave.
Con `writing-mode`: tenemos la dirección de escritura por ejemplo `writing-mode: vertical-lr` sería escritura en vertical de izquierda a derecha. podría ser útil enn algunos casos.

Con `flex-wrap: nowrap` le estamos indicando que tiene que caber de alguna forma en las dimensiones que le estamos dando, sin hacer cambio de línea. Al poner `flex-wrap: wrap` le estamos dando la posibilidad que si no cabe que haga un salto de línea. 

Con `flex-flow` es una forma abreviadad de indicar la directión y el parámetro wrap

Valores por defecto de las siguientes propiedades, estas propiedades van en el contenedor hijo:

```
flex-grow: 0; /* los elementos NO crecen */
flex-shrink: 1; /* los elementos pueden reducir su tamaño a un tamaño más pequeño que su flex-basis */
flex-basis: 0; /* los elementos tienen un tamaño base en auto */
```

`flex: auto` --> El contenido se va ajustar automáticamente al contenedor. Los elementos en la medida de lo posible ajustando su posición van a mantener sus dimensiones, y cambia de orientación si es necesario.
`flex: 1` --> los elementos pueden crecer, se puede reducir su tamaño y el basis 0. 
Para esto es necesario que el flex-wrap sea: `flex-wrap: wrap`

con `flex: n` --> es una referencia relativa de cuanto espacio debe tomar con respecto al padre. llos diferentes hijo pueden ajustar siempre al contenedor de forma relativa controlado esta propiedad

Con `order: n` --> puedes cambiar el orden de cada elemento dentro del container.

Hacer juego para practicar el flex --> flexbox froggy --> https://[www.flexfroggy.com](https://flexboxfroggy.com/)

Como distribuimos nuestros elementos en el eje principal (aquel que hemos indicado con flex-direction), se puede hacer con justify-content

Tenemos lass siguientes opciones:
```
justify-content: center
justify-content: space-around
justify-content: space-between
justify-content: space-evenly
justify-content: flex-start
justify-content: flex-left ...
```

Para separarlos un poco y tener contro sobre esta dimensión usamos `gap` --> `gap: 16px`

Esta sería la distribución del espacio en el eje. Para el eje cruzado tenemos.

Con `align-content: center` --> Me alinea para varias elementos en el eje cruzado. funciona para varias lineas. 
Con `alig-self: flex-start` , podemos alinear elementos dentro del padre que tenga diferente propiedad a los otros elementos.

**Grid**
Es algo muy potente en el estilizado de las páginas. Grid es bidimensional, son filas y columnas. 
Grid basicamente es un sistema de mquetación bidimensional. 

ver enlaces --> [mandz.dev Grid](https://lenguajecss.com/css/grid/que-es-grid/)
Para hacer ejercicios --> https://cssgridgarden.com/

Los elementos pueden tener tamaños fijos o continuos.  Grid nos permite trabajar con dos ejes. 
1 sola dimension --> Flex
Dos dimensiones --> Grid

```
display: grid;
grid-template-columns: auto 100px 200px;
```
Con esta propiedad estamos indicando el número de columnas, al ponerlo en auto, el navegador elige el espacio que se va a usar y el contenido. 

```
grid-template-columns: 50% 100px auto 10vw;
```
Podemos poner diferentes dimensiones para indcar el ancho de la columna. Hay una unidad especial y específica que se utiliza en grid `fr`

1 fr -->  por defecto es el dedicado a cada fracción que se ponga. 

```
grid-template-columns: 1fr 1fr 1fr;
grid-template-columns: 1fr 2fr;
grid-template-columns: 4fr 2fr 1fr; /* 100 / 7  --> 1fr*/
grid-template-columns: 50% 50%; /* 1fr 1fr */
```

Al igual que con las columnas, las filas se les puede indicar todo tipo de dimensiones 
```
grid-template-rows: 100px 50px 30px 100px;
```
Si el número de files es muy alto se pueden crear cuadriculas vacias. Se puede crear cuadrículas aunque nno hayan elementos dentro.
Tenemos otras formas de indicar el número de filas. 
```
grid-auto-rows: 100px;
```

The grid-auto-flow CSS property controls how the auto-placement algorithm works, specifying exactly how auto-placed items get flowed into the grid.
```
grid-auto-flow: row /* Valor por defecto */ 
```

con el método repeat podemos pponer lo siguiente:
```
grid-template-columns: repeat(3, 1fr);
grid-template-rows: repeat(3, 100px);
```

Otros ejemplos:
```
grid-template-columns: 25px repeat(3, 1fr) 25px;
grid-template-columns: repeat(3, 25px 50px);
```

Se pude hacer un ejemplo con grid --> Un spreadsheet. De esta forma se podría realizar una oja de cálculo.
Para poner valores relativos dentro de la propia cada grid. se pueden poner anchos mínimos etc...
Se puede hacer así:
```
grid-template-columns: minmax(100px, 1fr) 1fr 1fr;
```

Para separación entre filas y columnas (olvidate de margin y padding)
tenemos 
```
column-gap: 16px;
row-gap: 16px;
```

Para abreviar 

```
gap: 32px 16px; /* row column */
```

Con este ejemplo tenemos el caso correcto para un grid con diferenter ancho dependiente del ancho de la pantalla

```
div{
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}


img{
  width: 100%;
  height: auto;
}

```
La clave está con el `auto-fill`, me genera tantas columnas como sean necesarias pero siempre tenemos el `minmax(200px, 1fr)`
La diferencia entre `auto-fill y auto-fit`,  con fit se ajusta, con fill lo está rellenando
Aquí se ve la potencia que tiene grid, lo facíl que sería en pocas líneas de código se podría hacer esto.

Los bentogrids se hacen de está manera. 

```
.container div:first-child{
  background-color: lightgreen;
  border: 2px solid green;
  grid-column-start: 1;
  grid-column-end: 3;
}

```
Podemos indicar el valor de doonde queremos que empiece cada uno de nuestros elementos. para las columnas `grid-column-start: 1;
  grid-column-end: 3;`

```
.container div:first-child{
  background-color: lightgreen;
  border: 2px solid green;
  grid-row-start: 1;
  grid-row-end: 3;
}

````

Para las filas `grid-row-start: 1; grid-row-end: 3;`

También se puede indicar de la siguiente manera `grid-row-start: span 2;` , forma equivalente. Ocupa dos espacios de la fila, igual para la columna
`grid-column-start: span 2;`


Otra formas más corta se puede hacer `grid-row: 1/3`, `grid-column: 1/3`; esto también sirve para posicionar los elementos en otro lugar que no sea establecido ppor ell html.
También puede haber número negativos

Ver detenidamente este ejemplo

```
<section class="container">
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
  <div>7</div>
  <div>8</div>
</section>

.container {
  background: lightsalmon;
  border: 3px solid black;
  border-radius: 10px;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-auto-rows: 80px;
  gap: 4px;
  padding: 8px;
}

.container div {
  background: lightblue;
  border: 2px solid #09f;
  border-radius: 6px;
}


.container div:first-child{
  background-color: lightgreen;
  border: 2px solid green;
  grid-column: 2/3;
  grid-row: 3/4;
}


.container div:last-child{
  background-color: lightslategray;
  border: 2px solid grey;
  grid-column: 1/2;
  grid-row: 1/3; /* == grid-row-start: span 2 == l grid-row-start: 1; grid-row-end: 3; */
}

```

También se pueden poner valores negativos, los negativos van de abajo hacia arriba. 
Para usar todo el ancho por ejemplo `grid-column: 1 / -1`

Esto es la clave para hacer layouts.




con grid-area: --> podemos nombrar cada uno de nuestros elementos. 


Tenemos este layout
```
<section class="container">
  <header>Header</header>
  <aside>Aside</aside>
  <main>Main</main>
  <footer>Footer</footer>
</section>
```
Con este ejemplo de css podemos conseguir el tíìco layout que se usa en las páginas

```
.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: 35px 1fr 100px;
  min-height: 100vh;
}

.container header{
  background-color: blue;
  grid-column: 1 / -1;

}
.container aside{
  background-color: yellow;
  
}
.container main{
  background-color: red;
  grid-column: span 2;
  
}
.container footer{
  background-color: gray;
  grid-column: 1 / -1;
  
}

```

Existe una forma mucho mejor de hacerlo con `grid-areas`

```
.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: 35px 1fr 100px;
  grid-template-areas:
    "header header header" --> "header header ." /* el punto no pone nada en ese espacio*/
    "sidebar content content"
    "footer footer footer";
  min-height: 100vh;
}

.container header{
  background-color: blue;
  grid-area: header;
  

}
.container aside{
  background-color: yellow;
  grid-area: sidebar;
  
}
.container main{
  background-color: red;
  grid-area: content;
  
  
}
.container footer{
  background-color: gray;
  grid-area: footer;
  
}
```
De esta forma tienes mucha mejor configuración de los elementos necesarios. 

El `justify-items` allinea en linea los elementos dentro de esa columna. Se puede cambiar cada elemento por separado con `justify-self`, sería necesario para layouts ppor ejemplo.

`align-items` se puede alinear en bloque en filas. Con `strech` se estira se usa todo el espacio del elemento. 

Para alinear toda la cuadrícula, 


Con estas propiedades podemos centrar la cuadrícula
```
justify-content: center;
align-content: center;
```
Estos es lo mismo que decir 
```
  place-content: center;
```

El contenido es toda la cuadrícula, los items es cada uno de los elementos. 


```
<section class="container">
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
  <div>7</div>
  <div>8</div>
  <div>9</div>
</section>

.container {
  border: 2px solid #000;
  background-color: lightsalmon;
  height: 450px;
  display: grid;
  grid-template-columns: 100px 100px 100px;
  grid-template-rows: 100px 100px 100px;
  gap: 4px;
  padding: 8px;
  justify-items: center;
  align-items: center;
  justify-content: center;
  align-content: center;
}

.container div{
  border: 1px solid black;
  background-color: lightblue;
  border-radius: 8px;
  height: 50px;
  width: 50px;
}

.container div:first-child{
  background-color: lightgreen;
}

.container div:last-child{
  background-color: lightgray;
}
```

Ejemplo con el uso de grid y justify, align tanto para content como par items.


Ver enlace https://www.codember.dev