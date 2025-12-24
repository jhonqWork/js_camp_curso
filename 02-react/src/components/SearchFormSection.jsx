import {useId, useEffect} from 'react'
import styles from './SearchFormSection.module.css'
import {useSearchForm} from '../hooks/useSearchForm.jsx'

export function SearchFormSection({onChangeText, onChangeSalary, onSearch, resetData, isFilterActive, initValuesFilter}){
    const idText = useId()
    const idTechnology = useId()
    const idLocation = useId()
    const idExperience = useId()
    //const idMultTech = useId()
    const idSalary = useId()
    let classNameBtnReset = false


    useEffect(()=>{
        document.getElementById(idTechnology).value = initValuesFilter.technology
        document.getElementById(idLocation).value = initValuesFilter.location
        document.getElementById(idExperience).value = initValuesFilter.experience
        
    }, [initValuesFilter, idTechnology, idLocation, idExperience])


    const {handleSubmit, handleTextChange, handleSalaryChange} = useSearchForm({
        onSearch, onChangeText, idText, onChangeSalary, idTechnology, idLocation, idExperience})


    const handleFocus = (event) => {
        //setIsFocused(changeFocus)
        const filterElement = event.target
        filterElement.className = styles.isFocus
        
        // const sFilter = event.target
        // sFilter.className = style.isFocus
        // console.log(sFilter)
    }

    const handleLostFocus=(event)=>{
        const filterElement = event.target
        filterElement.className = styles.notFocus
    }

    const handleReset = () => {
        console.log('Aplicando reset')
        resetData()
    }

    classNameBtnReset = styles.clearBtn + ' ' + (isFilterActive() ? styles.isShown : styles.isHidden)
   
   

    //const filterStyleFocus = isFocused ? styles.isFocus : styles.notFocus

    return (
        <section className="jobs_search">
            <h1>Encuentra tu próximo trabajo</h1>
            <p>Explora miles de oportunidades en el sector tecnológico</p>
            <form role="search"
                onChange={handleSubmit}
                id="empleos-search-form"
                className={styles.empleoSearchForm}
                onReset={handleReset}
            >
                <div>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"
                        className="icon icon-tabler icons-tabler-outline icon-tabler-search">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
                        <path d="M21 21l-6 -6" />
                    </svg>
                    <input id={idText} name={idText}
                    type="text" placeholder="Buscar trabajos ..."
                    onChange={handleTextChange}
                    onFocus={handleFocus}
                    onBlur={handleLostFocus}
                    />
                    
                </div>
                <div className={styles.filterSection}>
                    <label htmlFor={idSalary}>Salario Mínimo</label>
                    <input type="number" 
                    onChange={handleSalaryChange} 
                    onFocus={handleFocus}
                    onBlur={handleLostFocus}
                    name={idSalary} 
                    id={idSalary} 
                    placeholder="30000" min="0" step="1000" max={100000}/>
                    <select name={idLocation} id={idLocation} className={styles.selectFilters}>
                        <option value="">Todas las ubicaciones</option>
                        <optgroup label="España">
                            <option value="madrid">Madrid</option>
                            <option value="barcelona">Barcelona</option>
                            <option value="valencia">Valencia</option>
                        </optgroup>

                        <optgroup label="México">
                            <option value="cdmx">Ciudad de México</option>
                            <option value="monterrey">Monterrey</option>
                            <option value="guadalajara">Guadalajara</option>
                        </optgroup>

                        <hr />

                        <option value="remoto">🌍 Remoto</option>
                    </select>

                    <select name={idExperience} id={idExperience} className={styles.selectFilters}>
                        <option value="">Nivel de experiencia</option>
                        <option value="junior">Junior</option>
                        <option value="mid-level">Medio</option>
                        <option value="senior">Senior</option>
                    </select>
                </div>
                <div className={styles.filterSection}>

                    <select name={idTechnology} id={idTechnology} className={styles.selectFilters}>
                        <option value="">Todas las tecnologías</option>
                        <optgroup label="Frontend">
                            <option value="html">HTML</option>
                            <option value="css">CSS</option>
                            <option value="javascript">JavaScript</option>
                            <option value="react">React</option>
                            <option value="vue">Vue</option>
                        </optgroup>

                        <optgroup label="Backend">
                            <option value="node">Node.js</option>
                            <option value="python">Python</option>
                            <option value="php">PHP</option>
                            <option value="java">Java</option>
                        </optgroup>

                        <optgroup label="Base de datos">
                            <option value="mysql">MySQL</option>
                            <option value="mongodb">MongoDB</option>
                            <option value="postgresql">PostgreSQL</option>
                        </optgroup>
                        <optgroup label="Lenguaje para aplicaciónes Móviles">
                            <option value="mobile">Kotlin</option>
                        </optgroup>
                    </select>
                    
                    <div className={styles.divBtnClear}><button className={classNameBtnReset} type="reset">Clear</button></div>
                    
                    {/*<div className={styles.filterMultTech}>
                        <div>Elegir multiple tecnologías</div>
                        <div><input type="checkbox" id={`${idMultTech}-scales_html`} value="html" name={`${idMultTech}-scales_html`} /><label htmlFor={`${idMultTech}-scales_html`}>HTML</label></div>
                        <div><input type="checkbox" id="scales_css" value="css" name="css" /><label htmlFor="scales_css">CSS</label></div>
                        <div><input type="checkbox" id="scales_javascript" value="javascript" name="javascript" /><label htmlFor="scales_javascript">JavaScript</label></div>
                        <div><input type="checkbox" id="scales_react" value="react" name="react" /><label htmlFor="scales_react">React</label></div>
                        <div><input type="checkbox" id="scales_vue" value="vue" name="vue" /><label htmlFor="scales_vue">Vue</label></div>
                        <div><input type="checkbox" id="scales_python" value="python" name="python" /><label htmlFor="scales_python">Python</label></div>
                        <div><input type="checkbox" id="scales_mobile" value="mobile" name="mobile" /><label htmlFor="scales_mobile">Kotlin</label></div>
                        <div><input type="checkbox" id="scales_java" value="java" name="java" /><label htmlFor="scales_java">Java</label></div>
                        <div><input type="checkbox" id="scales_node" value="node" name="node" /><label htmlFor="scales_node">Node.js</label></div>
                    </div>
                    <div className={styles.divBtnClear}><button className={styles.clearBtn} type="reset">Clear</button></div>*/}
                </div>
            </form>
        </section>
    )
}

// export default SearchFormSection