import { useState } from "react"
import ProductCard from "../components/ProductCard"

function Home({products,addToCart}){

const [search,setSearch] = useState("")
const [category,setCategory] = useState("all")

const filteredProducts = products.filter(product=>{

const matchSearch = product.title.toLowerCase().includes(search.toLowerCase())

const matchCategory = category === "all" || product.category === category

return matchSearch && matchCategory

})

return(

<div>

<div className="controls">

<input
placeholder="Search products..."
onChange={(e)=>setSearch(e.target.value)}
/>

<select onChange={(e)=>setCategory(e.target.value)}>

<option value="all">All</option>
<option value="men's clothing">Men</option>
<option value="women's clothing">Women</option>
<option value="electronics">Electronics</option>
<option value="jewelery">Jewelry</option>

</select>

</div>

<div className="grid">

{filteredProducts.map(product=>(

<ProductCard
key={product.id}
product={product}
addToCart={addToCart}
/>

))}

</div>

</div>

)

}

export default Home