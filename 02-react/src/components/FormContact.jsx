import styles from './FormContact.module.css'
import {useManageFormContact} from '../hooks/useManageFormContact.jsx'

export function FormContact({onSearch, resetData}){
    const {handleSubmit, handleFocus, handleLostFocus, handleReset} = useManageFormContact({onSearch, resetData})

    return (
        <section className="formInformation">
            <h1>Formulario de contacto</h1>
            <p>Envie cualquier consulta mediante este formulario</p>
            <form role="sent" 
            aria-label="Contact information" 
            className={styles.contactSearchForm} 
            onSubmit={handleSubmit}
            onFocus={handleFocus}
            onBlur={handleLostFocus}
            onReset={handleReset}
            >
                <div className={styles.divContElements}>
                    <div>
                        <label htmlFor="idName">Escribe aquí su nombre:</label>
                        <input id="idName" name ="nombre" type='text' size={70} required placeholder='nombre'></input>
                    </div>
                    <div>
                        <div>
                            <label htmlFor='idTelefono'>Telefono de contacto:</label>
                            <input type='tel' id="idTelefono" name="telefono" pattern="[0-9]{9}" placeholder='000000000'></input>
                        </div>
                        <div>
                            <label htmlFor='idEmail'>Correo Electrónico:</label>
                            <input type='email' id="idEmail" name="email" size={50} placeholder='user@dominio.com'></input>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="idMessage">Escribe aquí tu consulta</label>
                        <textarea id="idMessage" name="message" placeholder='Escribe aquí' required></textarea>
                    </div>
                </div>
                <div className={styles.divBtnSubmit}>
                    <button type="submit">Enviar</button>
                </div>
            </form>
        </section>
    )
}