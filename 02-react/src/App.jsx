// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'

//Componentes
import  {Header}  from './components/Header.jsx'
import  {Footer}  from './components/Footer.jsx'
import  {HomePage}  from './pages/Home.jsx'
import  {SearchPage}  from './pages/Search.jsx'
import  {Service}  from './pages/Service.jsx'
import  {Contact}  from './pages/Contact.jsx'
import  {Portfolio}  from './pages/Portfolio.jsx'
import  {Team}  from './pages/Team.jsx'
import  {NotFoundPage}  from './pages/NotFound.jsx'
import {Route} from './components/Route.jsx'

function App() {
  
  return (
    <> {/*<Fragment>*/}
      <Header/>
      <Route path="/" component={HomePage} />
      <Route path="/search" component={SearchPage} />
      <Route path="/services" component={Service} />
      <Route path="/contacts" component={Contact} />
      <Route path="/about" component={Portfolio} />
      <Route path="/team" component={Team} />
      <Route path="/404" component={NotFoundPage} />
      <Footer />
    </>
  )
}

export default App

