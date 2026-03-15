function Cart({cart,setCart}){

function removeItem(index){

const updated=[...cart]

updated.splice(index,1)

setCart(updated)

}

return(

<div className="cart">

<h1>Your Cart</h1>

{cart.map((item,index)=>(

<div key={index}>

<h3>{item.title}</h3>

<p>${item.price}</p>

<button onClick={()=>removeItem(index)}>
Remove
</button>

</div>

))}

</div>

)

}

export default Cart