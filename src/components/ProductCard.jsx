// import { useEffect } from "react";
// import { getData } from "../context/DataContext"

import { ShoppingCartIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";



const ProductCard = ({ product }) => {
    const navigate = useNavigate();
    const {addToCart} = useCart();

    // const { data, fetchProducts } = getData();
    // useEffect(() => {
    //     fetchProducts();
    // },[fetchProducts])

    return (

        <div className="relative  bg-white flex flex-col items-center justify-between rounded-2xl cursor-pointer shadow-md p-4 hover:shadow-xl transition shadow-gray-600 h-90 text-center mt-9 hover:scale-105 " >
            <img src={product.thumbnail} alt={product.title} className="h-48" onClick={()=>navigate(`/products/${product.id}`)}/>
            <h1 className="line-clamp-2 p-1 font-semibold">{product.title}</h1>
            <p className="my-1 text-lg text-gray-800 font-bold">${product.price}</p>
            <button onClick={()=>addToCart(product)} className="bg-red-500 hover:bg-red-600 hover:ring-2 w-full flex items-center justify-center gap-4 hover:ring-red-700 text-white font-bold rounded-lg text-lg  px-4 py-1 mt-5 cursor-pointer"><ShoppingCartIcon className="w-6 h-6" />Add to Cart</button>
        </div>

    )
}

export default ProductCard

{/* <div className="border  rounded-xl grid grid-cols-1  md:grid-cols-3 lg:grid-cols-4 gap-6 p-6  ">
                {data?.map((product) => {
                    return <div key={product.id} className="flex flex-col items-center justify-between bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition shadow-gray-600">
                        <img src={product.thumbnail} alt={product.title} className="bg-gray-100 aspect-square"/>
                         <p className="text-center">{product.title}</p>
                         <button className="bg-red-500 hover:bg-red-600 hover:ring-2 hover:ring-red-700 text-white font-bold rounded-full px-4 py-1 mt-5">Add to Cart</button>
                    </div>
                })}
            </div> */}