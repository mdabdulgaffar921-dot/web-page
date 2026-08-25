import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Counter from './Component/Counter'
import Product from './Component/Product'
import Formtext from './Component/Formtext'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <h1>Shimmer</h1>
   <Formtext/>
   <Counter/>
   <Product/>
   </>
  )
}

export default App
