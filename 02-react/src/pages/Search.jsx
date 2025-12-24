// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import {useEffect, useState} from 'react'

//Componentes
import  {JobsListing}  from '../components/JobsListing.jsx'
import  {Pagination}  from '../components/Pagination.jsx'
import  {SearchFormSection}  from '../components/SearchFormSection.jsx'

const RESULTS_PER_PAGE = 3


function useFilters(){

  const [filters, setFilters] = useState(() => {
    return (localStorage.getItem('filtersSaved')
    ? JSON.parse(localStorage.getItem('filtersSaved')) 
    : {technology: '', location: '', experience: ''})
  }
  )

  const [textToFilter, setTextToFilter] = useState('')
  const [salary, setSalary] = useState(0)
  const [currentPage, setCurrenPage] = useState(1)

  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)

  const [error, setError] = useState(null)


  useEffect(() => {
    async function fetchJobs(){
      try{
        setError(null)
        setLoading(true)
        const params = new URLSearchParams()
        if (textToFilter) params.append('text', textToFilter)
        if (filters.technology) params.append('technology', filters.technology)
        if (filters.location) params.append('type', filters.location)
        if (filters.experience) params.append('level', filters.experience)
        
        const offset = (currentPage - 1) * RESULTS_PER_PAGE
        params.append('limit', RESULTS_PER_PAGE)
        params.append('offset', offset)
        const queryParams = params.toString()
        const response = await fetch('https://jscamp-api.vercel.app/api/jobs?'+queryParams)
        if(response.ok === false){
          throw new Error('Error durante el fetching de datos')
        }

        const json = await response.json()
        setJobs(json.data)
        setTotal(json.total)
      }catch(err){
        setError(err.toString())
      } finally {
        setLoading(false)
      }
    }

    fetchJobs()
  }, [textToFilter, filters.technology, filters.location, filters.experience, currentPage])


  useEffect(() => {
    localStorage.setItem('filtersSaved', JSON.stringify(filters))
  }, [filters])

  const initializefilters = {technology: filters.technology, location: filters.location, experience: filters.experience}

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
    localStorage.clear() //En este punto limpiamos el localStorage
  }
  
  const handleTextFilter = (newText) => {
    setTextToFilter(newText)
  }
  
  const handleSalary = (newSalary) => {
    setSalary(newSalary)
  }
  
  const checkfiltersActive = () => {
    let isActive = false
    if(textToFilter !=='' || filters.experience || filters.technology || filters.location){
      isActive = true
    }
    return isActive
  }

  
  return {
    currentPage,
    jobs,
    loading, 
    total,
    handlePageChange,
    handleSearch,
    handleReset,
    handleTextFilter,
    handleSalary,
    checkfiltersActive,
    initializefilters
  }
}


export function SearchPage() {

  const {
    currentPage,
    jobs,
    loading,
    total,
    handlePageChange,
    handleSearch,
    handleReset,
    handleTextFilter,
    handleSalary,
    checkfiltersActive,
    initializefilters
  } = useFilters()
  
  const totalPages = Math.ceil(total / RESULTS_PER_PAGE) //Math.ceil siempre redondea por arriba
  
  // Ya no es necesario
  // const pagedResults = jobs.slice( 
  //   (currentPage - 1) * RESULTS_PER_PAGE,
  //   currentPage * RESULTS_PER_PAGE
  // )

  const messageText = `Se han encontrado ${total} ofertas disponibles`
  const title = `Resultados: ${total}, Página ${currentPage} - DevJobs`

  return (
    <> {/*<Fragment>*/}
      <main>
        <title>{title}</title>
        <SearchFormSection onChangeText={handleTextFilter} onChangeSalary={handleSalary} onSearch={handleSearch} resetData={handleReset} isFilterActive={checkfiltersActive} initValuesFilter={initializefilters}/>
        <section className='jobs-container'>
          <header>
            <h2>Trabajos Disponibles</h2>
            <small>{messageText}</small>
          </header>
          {
            loading ? <div className="loading"><p>Cargando empleos...</p><div className="spinner"></div></div> : <JobsListing jobs={jobs}/>
          } 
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
