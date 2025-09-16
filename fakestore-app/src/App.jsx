import './App.css'
import Home from './components/Home.jsx'
import NavigationBar from './components/NavigationBar.jsx'
import ProductList from './components/ProductList.jsx'
import ProductDetails from './components/ProductDetails.jsx'
import AddProduct from './components/AddProduct.jsx'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import EditProduct from './components/EditProduct.jsx'

function App() {
  

  return (
    <Router>
      <>
        <NavigationBar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/products' element={<ProductList />} />
          <Route path='/products/:id' element={<ProductDetails />} />
          <Route path='/add-product' element={<AddProduct />} />
          <Route path='/edit-product/:id' element={<EditProduct />} />
        </Routes>
      </>
    </Router>
  )
}

export default App
