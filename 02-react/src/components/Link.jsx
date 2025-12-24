import {useRouter} from '../hooks/useRouter.jsx'
import styles from './Link.module.css'

export function Link({href, children, ...restofProps}) {
    const { currentPath, navigateTo } = useRouter()
    const handleClick = (event) => {
        // 1. Prevenir el comportamiento por defecto (no recargar)
        event.preventDefault()
        navigateTo(href)
    }
    
    const isActive =  currentPath === href ? styles.isActive : ''

    return (
        <a 
            className={isActive}
            aria-current={isActive ? 'page' :  ''}
            href={href} 
            onClick={handleClick} 
            {...restofProps}>
            {children}
        </a>
    )
}