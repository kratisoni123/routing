import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar/Navbar"
import Home from "./components/Home/Home"
import Articles from "./components/Articles/Articles"
import Admin from "./components/Admin/Admin"
import Contact from "./components/Contact/Contact"
import Products from "./components/Products/Products"
import NotFound from "./components/NotFound/NotFound"
import SingleProduct from "./components/Products/SingleProduct"
import Sellers from "./components/Admin/Sellers"
import Sales from "./components/Admin/Sales"

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/admin" element={<Admin />}>
        <Route path="sellers" element={<Sellers />} />
        <Route path="sales" element={<Sales />} />
        </Route>
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<SingleProduct />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App
