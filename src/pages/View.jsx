import React, { useEffect, useState } from 'react'
import Hedaer from '../components/Hedaer'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToWishlist } from '../redux/slice/wishlistSlice'
import { addToCart } from '../redux/slice/cartSlice'

function View() {

  const { id } = useParams()
  console.log(id);
  const [product, setProduct] = useState({})
  console.log(product);
  const wishlist=useSelector(state=>state.wishlist)
    const cart=useSelector(state=>state.cart)
    const dispatch=useDispatch()

 useEffect(() => {

    if (localStorage.getItem("allProducts")) {
      const allProducts = JSON.parse(localStorage.getItem("allProducts"))
      setProduct(allProducts.find(pro => pro.id == id))

    }

  }, [])

  const handleWishlist=(product)=>{

    const existingProduct=wishlist.find(pro=>pro.id==product.id)

    if(existingProduct){
      alert("product already added ...please add another one")
    }
    else{
      dispatch(addToWishlist(product))
    }

  }
const handleCart=(product)=>{
const existingProduct=cart.find(pro=>pro.id==product.id)
  if(existingProduct){

    alert("product quantity incremented")
    dispatch(addToCart(product))
}
  else{
    
    dispatch(addToCart(product))

  }


}

  return (
    <>
      <Hedaer />
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <img src={product?.thumbnail} alt="" />
          </div>
          <div className="col-lg-6 p-5">
            <h3 className=''>{product?.title}</h3>
            <h4 className='text-success'>{product?.price}</h4>
            <p className=''>{product?.description}</p>
            <div className="d-flex align-items-center justify-content-between">
              <button className='btn ' onClick={()=>handleWishlist(product)}><i className="fa-solid fa-heart-circle-plus text-danger fa-xl"></i></button>
              <button className='btn ' onClick={()=>handleCart(product)}><i className="fa-solid fa-cart-plus text-success fa-xl"></i></button>

            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default View