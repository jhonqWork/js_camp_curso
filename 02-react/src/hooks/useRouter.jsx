import {useState, useEffect} from 'react'

export function useRouter(){
    const [currentPath, setCurrentPath] = useState(window.location.pathname)
    
    useEffect(()=>{
    //Funcion que actualiza el estado con la nueva ruta
    const handleLocationChange = () => {
        setCurrentPath(window.location.pathname)
    }

    //Escuchar el evento popstate
    window.addEventListener('popstate', handleLocationChange)

    //Limpiar el event listener al desmontar
    return () => {
        window.removeEventListener('popstate', handleLocationChange)
    }
    }, [])

    function navigateTo(path){
        //Cambiar la URL sin recargar la página
        window.history.pushState({}, '', path)

        //Emitir un evento para notificar el cambio
        window.dispatchEvent(new PopStateEvent('popstate'))
    }

    return {
        currentPath,
        navigateTo
    }
}