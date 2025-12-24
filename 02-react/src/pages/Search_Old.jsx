// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import {useEffect, useState} from 'react'

//Componentes
import  {JobsListing}  from '../components/JobsListing.jsx'
import  {Pagination}  from '../components/Pagination.jsx'
import  {SearchFormSection}  from '../components/SearchFormSection.jsx'

import jobs from '../components/data.json'

const RESULTS_PER_PAGE = 3

export function SearchPage() {
  const [filters, setFilters] = useState({
    technology: '',
    location: '',
    experience: ''
  })

  const [textToFilter, setTextToFilter] = useState('')
  const [salary, setSalary] = useState(0)
  const [currentPage, setCurrenPage] = useState(1)

  const handlePageChange = (page) => {
    console.log('Pagina cambiada a: ', page)
    setCurrenPage(page)
  }

  const handleSearch = (newFilters) => {

    setFilters({
      technology: newFilters.technology,
      location: newFilters.location,
      experience: newFilters.experience
    })

    setCurrenPage(1) // Volver a la página 1
  }

  const handleReset = () => {
    setFilters({
        technology: '',
        location: '',
        experience: ''
      })
    setSalary(0)
    setTextToFilter('')
    setCurrenPage(1)
  }

  const handleTextFilter = (newText) => {
    setTextToFilter(newText)
  }

  const handleSalary = (newSalary) => {
    setSalary(newSalary)
  }

  const jobsFilteredByFilters = jobs.filter((job) => {
    return (filters.experience === '' || job.data.nivel === filters.experience)  &&
      (filters.location === '' || job.data.modalidad === filters.location) && (salary <= job.data.salary)
  })

 
  let jobsWithTextFilter = textToFilter === '' 
    ? jobsFilteredByFilters 
    : jobsFilteredByFilters.filter(job => {
      return job.titulo.toLowerCase().includes(textToFilter.toLowerCase())
    })
  
  const totalPages = Math.ceil(jobsWithTextFilter.length / RESULTS_PER_PAGE) //Math.ceil siempre redondea por arriba
  
  const pagedResults = jobsWithTextFilter.slice(
    (currentPage - 1) * RESULTS_PER_PAGE,
    currentPage * RESULTS_PER_PAGE
  )

  const messageText = `Se han encontrado ${jobsWithTextFilter.length} ofertas disponibles de un total de ${jobs.length}`

  useEffect(()=>{
    document.title = `Resultados: ${jobsWithTextFilter.length}, Página ${currentPage} - DevJobs`
  }, [jobsWithTextFilter, currentPage])

  return (
    <> {/*<Fragment>*/}
      <main>
        <SearchFormSection onChangeText={handleTextFilter} onChangeSalary={handleSalary} onSearch={handleSearch} resetData={handleReset}/>
        <section className='jobs-container'>
          <header>
            <h2>Trabajos Disponibles</h2>
            <small>{messageText}</small>
          </header>
          <JobsListing jobs={pagedResults}/>
        </section>
        <Pagination
          currentPage={currentPage} 
          totalPages={totalPages} 
          onPageChange={handlePageChange}
        />
      </main>
    </>
  )
}
