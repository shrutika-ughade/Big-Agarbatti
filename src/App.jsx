import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from "./Pages/HomePage"
import ProductsPage from "./Pages/ProductsPage"


function App() {
  

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage/>}/>
    </Routes>

    <Routes>
      <Route path="/products" element={<ProductsPage/>}/>
    </Routes>
     {/* <HomePage/> */}
    </BrowserRouter>
  )
}

export default App
