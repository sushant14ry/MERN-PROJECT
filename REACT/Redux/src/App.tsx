import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './Components/Home'
import Student from './Components/Student'
import NotFound from './Components/NotFound'
import Products from './Components/Products'
import ProductDetails from './Components/ProductDetails'
import Counter from './Components/Counter'

const App = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/student" element={<Student />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:slug" element={<ProductDetails />} />
            <Route path="/counter" element={<Counter />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </BrowserRouter>
  )
}

export default App
