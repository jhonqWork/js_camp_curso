//Los evento de click siempre a nivel contenedor
const jobsListingSection = document.querySelector('.jobs-listings')
if (jobsListingSection !== null){
    jobsListingSection.addEventListener('click', function(event){
        const element = event.target
        if (element.classList.contains('button-apply-job')) {
            element.textContent = '¡Aplicado!'
            element.classList.add('is-applied')
            element.disabled = true
        }
    })
}

const jobDetailSection = document.querySelector('.job_detail')
if (jobDetailSection !== null){
    jobDetailSection.addEventListener('click', function(event){
        const element = event.target
        if (element.classList.contains('button-apply-job')) {
            element.textContent = '¡Aplicado!'
            element.classList.add('is-applied')
            element.disabled = true
        }
    })
}
