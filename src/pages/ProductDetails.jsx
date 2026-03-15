import { useParams } from "react-router-dom"
import { useEffect,useState } from "react"

function ProductDetails(){

const {id} = useParams()

const [product,setProduct] = useState(null)

useEffect(()=>{

fetch(`https://fakestoreapi.com/products/${id}`)
.then(res=>res.json())
.then(data=>setProduct(data))

},[id])

if(!product) return <h2>Loading...</h2>

return(

<div className="details">

<img src={product.image} />

<div>

<h2>{product.title}</h2>

<p>{product.description}</p>

<h3>${product.price}</h3>

</div>

</div>

)

}

export default ProductDetails