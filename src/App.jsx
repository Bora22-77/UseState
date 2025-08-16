import React from 'react'
import Navbar from './Components/Navbar'
import Banner from './Components/Banner'
import Home from './Pages/Home'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div>
      <nav>
        <Navbar/>
      </nav>
      <main>
          <Home/>
      </main>
      <footer>
          <Footer/>
      </footer>
    </div>
  )
}

export default App