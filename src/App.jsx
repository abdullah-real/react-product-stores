import { useEffect,useState } from "react"
import { BrowserRouter,Routes,Route } from "react-router-dom"

import Home from "./pages/Home"
import Cart from "./pages/Cart"
import ProductDetails from "./pages/ProductDetails"
import Navbar from "./components/Navbar"

function App(){

const [products,setProducts] = useState([])
const [cart,setCart] = useState([])

useEffect(()=>{

fetch("https://fakestoreapi.com/products")
.then(res=>res.json())
.then(data=>setProducts(data))

},[])

function addToCart(product){

setCart([...cart,product])

}

return(

<BrowserRouter>

<Navbar cart={cart}/>

<Routes>

<Route
path="/"
element={<Home products={products} addToCart={addToCart}/>}
/>

<Route
path="/cart"
element={<Cart cart={cart} setCart={setCart}/>}
/>

<Route
path="/product/:id"
element={<ProductDetails/>}
/>

</Routes>

</BrowserRouter>

)

}

export default App