import {btnPaginationShown} from './filters.js'


const container = document.querySelector('.jobs-listings')
const loading = document.querySelector('#jobs-loading')

if (container !== null){const RESULTS_PER_PAGE = 3
    fetch('./data.json')
        .then((response) => {
            return response.json();
        })
        .then((jobs) => {
            if (loading) loading.remove()
            if (jobs.length === 0) {
            container.innerHTML = '<p>No hay empleos disponibles por ahora.</p>'
            return
            }
            
            jobs.forEach((job, i) => {
                const article = document.createElement('article')
                article.className = 'job-listing-card'
                article.dataset.modalidad = job.data.modalidad
                article.dataset.technology = job.data.technology
                article.dataset.experience = job.data.nivel
                article.dataset.title = job.titulo
                article.dataset.page = i + 1
                // article.innerHTML = `<div>
                //     <h3>${job.titulo}</h3>
                //     <small>${job.empresa} | ${job.ubicacion}</small>
                //     <p>${job.descripcion}</p>
                //     </div>
                //     <button class="button-apply-job">Aplicar</button>`
                // container.appendChild(article)
                const wrapper = document.createElement('div')
                const title = document.createElement('h3')
                title.textContent = job.titulo
                const meta = document.createElement('small')
                meta.textContent = `${job.empresa} | ${job.ubicacion}`
                const description = document.createElement('p')
                description.textContent = job.descripcion
                const button = document.createElement('button')
                button.className = 'button-apply-job'
                button.textContent = 'Aplicar'
                wrapper.appendChild(title)
                wrapper.appendChild(meta)
                wrapper.appendChild(description)
                article.appendChild(wrapper)
                article.appendChild(button)
                container.appendChild(article)
            })
            btnPaginationShown(jobs.length)
        })
        .catch((error) => {
            if (loading) loading.textContent = 'No se pudieron cargar los empleos'
            console.error(error)
        })
}
