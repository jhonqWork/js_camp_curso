import {useState} from 'react'

import {FormContact} from '../components/FormContact.jsx'
import {SocialMedia} from '../components/SocialMedia.jsx'


export function Contact(){
    const [fields, setFields] = useState({
        name: '',
        telefono: '',
        email: '',
        message: ''
    })

    const handleSearch = (newFields) => {
        setFields({
            name: newFields.name,
            telefono: newFields.telefono,
            email: newFields.email,
            message: newFields.message
        })
        console.log('Using Handle Search in Contact nombre: ' + fields.name + ' message: ' + fields.message)
    }

    const handleReset = () => {
        console.log('Using Handle Reset in Contact')
    }

    return (
        <main>
            <title>Dev Jobs - Contacts</title>
            <FormContact onSearch={handleSearch} resetData={handleReset}/>
            <SocialMedia />
        </main>
    )
}