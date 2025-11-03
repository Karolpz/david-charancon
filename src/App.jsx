import { BrowserRouter } from 'react-router-dom'
import './App.css'
import Router from './Router'
import Header from './layouts/Header'
import Footer from './layouts/Footer'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


function App() {


  return (
    <BrowserRouter basename='/david-charancon/'>
      <Header />
      <main>
        <Router />
      </main>
      <Footer />
    </BrowserRouter>

  )
}

export default App
