import { ElementMedia} from "./ElementMedia"

export function SocialMedia(){

    return (
        <section>
            <header>
                <h2>Mis Redes Sociales</h2>
                <p>En esta sección podrás encontrar el enlace a todas mis redes sociales</p>
            </header>
            <footer>
                <ElementMedia label="Linkedin"/>
                <ElementMedia label="Instagram"/>
                <ElementMedia label="Twitter"/>
                <ElementMedia label="Youtube"/>
            </footer>
        </section>
    )
}