import styles from '../components/FormContact.module.css'

export function useManageFormContact({onSearch, resetData}){
    
    const handleSubmit = (event) => {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        const fields = {
            name: formData.get('nombre'),
            telefono: formData.get('telefono'),
            email: formData.get('email'),
            message: formData.get('message')
        }
        onSearch(fields)
    }

    const handleFocus = (event) => {
        console.log('Manage Focus')
         const filterElement = event.target
        filterElement.className = styles.isFocus
    }

    const handleLostFocus = (event) => {
        const filterElement = event.target
        filterElement.className = styles.notFocus
    }

    const handleReset = () => {
        console.log('Manage Reset')
        resetData()
    }

    return {
        handleSubmit,
        handleFocus,
        handleLostFocus,
        handleReset
    }
}