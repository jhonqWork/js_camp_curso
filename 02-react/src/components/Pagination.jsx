import styles from './Pagination.module.css'

export function Pagination({currentPage = 1, totalPages = 10, onPageChange}){
    //Generar un array de páginas a mostrar
    const pages = Array.from({ length: totalPages}, (_, i) => i + 1) //Function que me crea un Array con el número de indices mostrado

    const firstPage = currentPage === 1
    const lastPage = currentPage === totalPages

    const styleLinkLeft = {
        opacity: firstPage ? 0.5 : 1,
        cursor: firstPage ? 'not-allowed': 'pointer'
    }

    const styleLinkRight = {
        opacity: lastPage ? 0.5 : 1,
        cursor: lastPage ? 'not-allowed' : 'pointer',
    }

    const handlePrevClick = (e) => {
        e.preventDefault()
        if (firstPage === false ){
            onPageChange(currentPage - 1)
        }
    }

    const handleNextClick = (e) => {
        e.preventDefault()
        if (lastPage === false ){
            onPageChange(currentPage + 1)
        }
    }


    // const handlePageChange = (e, page) => {
    //     e.preventDefault()
    //     onPageChange(page) //
    // }
    // Then --> onClick={(e) => handlePageChange(e, page)}

    const handlePageChange = (event) => {
        event.preventDefault()
        const page = Number(event.target.dataset.page)
        if (page !== currentPage){
            onPageChange(page)
        }
         //
    }
    // Then --> onClick={handlePageChange}

    return (
        <nav className={styles.pagination}>
            <a  href="#" style={styleLinkLeft} onClick={handlePrevClick}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
                viewBox="0 0 24 24" fill="none" stroke="currentColor" 
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
                className="icon icon-tabler icons-tabler-outline icon-tabler-chevron-left">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 6l-6 6l6 6" />
                </svg>
            </a>

            {pages.map(page => (
                <a 
                    key={page}
                    className={page === currentPage ? styles.isActive: ''} 
                    href="#"
                    data-page={page}
                    //onClick={(e) => handlePageChange(e, page)} //Dos formas de hacerlo
                    onClick={handlePageChange}
                >
                  {page}
                </a>
            ))}

            <a href="#" style={styleLinkRight} onClick={handleNextClick}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" 
                    height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" 
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
                    className="icon icon-tabler icons-tabler-outline icon-tabler-chevron-right">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9 6l6 6l-6 6" />
                </svg>
            </a>
        </nav>
    )
}

// export default Pagination