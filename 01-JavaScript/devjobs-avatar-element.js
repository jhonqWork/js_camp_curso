// class DevJobsAvatar extends HTMLElement {
//     constructor(){
//         super(); // LLamar al constructor de HTMLElement
//         this.attachShadow({mode: 'open'}) //Un elemento HTML que no afecta a los demás estilos de la página
//     }

//     render(){
//         this.shadowRoot.innerHTML = `
//         <style>
//             img {
//             width: 40px;
//             height: 40px;
//             border-radius: 9999px;
//             }
//         </style>
//         <img src="https://avatars.githubusercontent.com/u/60507236?v=4"
//             alt="Avatar de Example" 
//             class="avatar"
//         />`
//     }// Con shadow DOM
//     //Los estilos que hagamos en este elemento no afectarán a los demás elementos de la página


//     // render(){
//     //     this.innerHTML = `<img src="https://avatars.githubusercontent.com/u/60507236?v=4" alt="Avatar de Example" class="avatar"/>`
//     // }// Sin shadow DOM

//     connectedCallback(){
//         this.render()
//     }
// }

// customElements.define('devjobs-avatar', DevJobsAvatar)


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