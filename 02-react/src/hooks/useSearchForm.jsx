let timeoutId = null // Variable externa que persiste entre renders

export function useSearchForm({onSearch, onChangeText, idText, onChangeSalary, idTechnology, idLocation, idExperience}){
    const handleSubmit = (event) => {
        event.preventDefault()

        if(event.target.name==idText){ // Ignorar si el evento viene del input de texto
            return
        }

        const formData = new FormData(event.currentTarget) //event.currentTarget es para el formulario, mientras que event.target es para cada componente dentro del formulario

        const filters = {
            technology: formData.get(idTechnology),
            location: formData.get(idLocation),
            experience: formData.get(idExperience)
        }

        onSearch(filters)
    }

    const handleTextChange = (event) => {
        const text = event.target.value

        if(timeoutId){
            clearTimeout(timeoutId)
        }

        timeoutId = setTimeout(() => {
            onChangeText(text)
        }, 500)
        
    }

    const handleSalaryChange = (event) => {
        const salary = event.target.value
        onChangeSalary(salary)
    }

    return {
        handleSubmit, 
        handleTextChange,
        handleSalaryChange
    }
}