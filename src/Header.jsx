import { use } from "react"
import { Link } from "react-router-dom"
export default function Header() {
  
    return(
         <div className="  flex justify-around p-3.5 gap-1 text-3xl text-white bg-gray-900 fixed w-full  ">
      
        <h1  className="text-yellow-400 font-bold hover:text-yellow-300 "><Link to="/">ShopEasy</Link></h1>
        <h1><Link to="/cart">Cart</Link></h1>
        <h1><Link to="/orders">Orders</Link></h1>




    </div>
    )
}