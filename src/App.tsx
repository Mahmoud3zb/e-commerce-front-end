import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { sampleProducts } from './data'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header className="App-header">
        TS Amazon 
      </header>

      <main>
        
        {
          sampleProducts.map((product) => (
            <div key={product.slug}>

              <h2>{product.name}</h2>
              <img src={product.image} alt={product.name} />
              
            </div>
          ))
        }
      </main>
      <footer>
        all right reserved @2024
      </footer>
    </>
  )
}

export default App
