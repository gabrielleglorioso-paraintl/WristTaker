import { useState } from 'react'
import HomePage from './pages/HomePage.jsx'
import ProductsPage from './pages/ProductsPage.jsx'

function App() {
  const [showProducts, setShowProducts] = useState(false)

  return showProducts ? (
    <ProductsPage onBackHome={() => setShowProducts(false)} />
  ) : (
    <HomePage onViewProducts={() => setShowProducts(true)} />
  )
}

export default App
