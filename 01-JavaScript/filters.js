const techSelected = []
const RESULTS_PER_PAGE = 3

function updateResults(iSearch, totalJobs){
    const filterTech = document.querySelector('#results')
    filterTech.textContent = `Mostrando ${iSearch} de ${totalJobs} ofertas`
}


//Filter by tech
const filterTech = document.querySelector('#filter-tech')
if (filterTech !== null){
    filterTech.addEventListener('change', (event)=>{
        const jobs = document.querySelectorAll('.job-listing-card')
        const selectedValue = event.target.value
        let iSearch = 0
        let totalJobs = jobs.length
        jobs.forEach( (job, i) => {
            const tech = job.dataset.technology.split(',') // or job.getAttribute('data-technology')
            const isShown = selectedValue === '' || tech.includes(selectedValue)
            job.classList.toggle('is-hidden', !isShown) // Si isShown is true, no se añade el is-hidden en cambio si isShown es false se añade el la clase is-hidden al classList
            iSearch = isShown ? iSearch + 1 : iSearch
        })
        updateResults(iSearch, totalJobs)
        btnPaginationShown(iSearch)
    })
}

//Filter by mode
const filterUbicacion = document.querySelector('#filter-ubicacion')
if (filterUbicacion !== null){
    filterUbicacion.addEventListener('change', (event)=>{
        const jobs = document.querySelectorAll('.job-listing-card')
        const selectedValue = filterUbicacion.value
        let iSearch = 0
        let totalJobs = jobs.length
        // si el valor seleccionado es vacío o es igual al valor de `data-modalidad` del elemento, mostramos el elemento
        jobs.forEach( job =>{
            const modalidad = job.dataset.modalidad // or job.getAttribute('data-modalidad')
            const isShown = selectedValue === '' || selectedValue === modalidad
            // if (isShown) {
            //     job.classList.remove('is-hidden')
            // } else {
            //     job.classList.add('is-hidden')
            // }
            job.classList.toggle('is-hidden', !isShown) // Si isShown is true, no se añade el is-hidden en cambio si isShown es false se añade el la clase is-hidden al classList
            iSearch = isShown ? iSearch + 1 : iSearch
        })
        updateResults(iSearch, totalJobs)
        btnPaginationShown(iSearch)
    })
}

//Filter by experience
const filterExperience = document.querySelector('#filter-experiencia')
if(filterExperience !== null){
    filterExperience.addEventListener('change', (event) => {
        const jobs = document.querySelectorAll('.job-listing-card')
        const selectedValue = filterExperience.value
        let iSearch = 0
        let totalJobs = jobs.length
        jobs.forEach( job =>{
            const experience = job.dataset.experience
            const isShown = selectedValue === '' || selectedValue === experience
            job.classList.toggle('is-hidden', !isShown) // Si isShown is true, no se añade el is-hidden en cambio si isShown es false se añade el la clase is-hidden al classList
            iSearch = isShown ? iSearch + 1 : iSearch
        })
        updateResults(iSearch, totalJobs)
        btnPaginationShown(iSearch)
    })
}

//Filter by multiple tech
const filterMultTech = document.querySelector('.filter-mult-tech')
if (filterMultTech !== null){
    filterMultTech.addEventListener('click', function(event){
        const element = event.target
        if(element.type === 'checkbox'){
            if (element.checked){
                techSelected.push(element.name)
            }else{
                let i = techSelected.indexOf(element.name)
                techSelected.splice(i, 1)
            }

            const jobs = document.querySelectorAll('.job-listing-card')
            let iSearch = 0
            let totalJobs = jobs.length
            jobs.forEach( job => {
                const tech = job.dataset.technology.split(',') // or job.getAttribute('data-technology')
                const hasSomeTech = techSelected.some((item) => 
                    tech.includes(item))
                const isShown = techSelected.length === 0 || hasSomeTech
                job.classList.toggle('is-hidden', !isShown) // Si isShown is true, no se añade el is-hidden en cambio si isShown es false se añade el la clase is-hidden al classList
                iSearch = isShown ? iSearch + 1 : iSearch
            })
            updateResults(iSearch, totalJobs)
            btnPaginationShown(iSearch)
        }
    })
}

//Filter by title
const jobsInput = document.querySelector('#empleos-search-input')
if (jobsInput !== null){
    jobsInput.addEventListener('input', function(){
        let articleSelectec = 0
        const searchWord = jobsInput.value
        const jobs = document.querySelectorAll('.job-listing-card')
        let iSearch = 0
        let totalJobs = jobs.length
        jobs.forEach( job => {
            const title = job.dataset.title
            const isShown = title.toLowerCase().includes(searchWord.toLowerCase())
            job.classList.toggle('is-hidden', !isShown)
            iSearch = isShown ? iSearch + 1 : iSearch
        })
        updateResults(iSearch, totalJobs)
        btnPaginationShown(iSearch)
    })
}



export function btnPaginationShown(iTotal){
    const totalPages = Math.ceil(iTotal / RESULTS_PER_PAGE)
    const paginationContainer = document.querySelector('.pagination')
    paginationContainer.innerHTML = ''
    //Crear un boton por cada página
    for (let i = 1; i <= totalPages; i++){
        const button = document.createElement('button')
        button.textContent = i
        button.className = 'page-button'
        
        if (i === 1) {
            button.classList.add('active')
        }
        paginationContainer.appendChild(button)
    }
}

 
