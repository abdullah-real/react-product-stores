import { Link } from "react-router-dom"

function Navbar({cart}){

return(

<div style={{
display:"flex",
justifyContent:"space-between",
padding:"20px",
background:"#222",
color:"white"
}}>

<h2>React Store</h2>

<div>

<Link to="/" style={{color:"white",marginRight:"20px"}}>
Home
</Link>

<Link to="/cart" style={{color:"white"}}>
Cart ({cart.length})
</Link>

</div>

</div>

)

}

export default Navbar