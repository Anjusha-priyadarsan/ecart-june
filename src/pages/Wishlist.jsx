import React from 'react'
import Hedaer from '../components/Hedaer'
import { useDispatch, useSelector } from 'react-redux'
import { removeWishlist } from '../redux/slice/wishlistSlice'
import { addToCart } from '../redux/slice/cartSlice'


function Wishlist() {
  const wishlist = useSelector(state => state.wishlist)
  const cart = useSelector(state => state.cart)

  const dispatch = useDispatch()
  const handleCart = (product) => {

    const existingProduct = cart.find(pro => pro.id == product.id)
    if (existingProduct) {

      alert("product quantity incremented")
      dispatch(addToCart(product))
      dispatch(removeWishlist(product.id))

    }
    else {

      dispatch(addToCart(product))
      dispatch(removeWishlist(product.id))


    }


  }

  return (
    <>
      <Hedaer />
      <div className="container my-5">
        <h1 className='text-success'>Your WishList</h1>
        <div className="row mt-4">
          {
            wishlist.length > 0 ?
              wishlist.map(pro => (
                <div className="col-lg-4">
                  <div className='shadow card text-center p-3'>
                    <img src={pro?.thumbnail} alt="" width={200} />
                    <h3>{pro?.title.slice(0, 13)}...</h3>
                    <div className="mt-3 d-flex algn-items-center justify-content-between">
                      <button onClick={() => dispatch(removeWishlist(pro?.id))} className="btn"><i className="fa-solid fa-heart-circle-xmark fa-xl text-danger"></i></button>
                      <button onClick={() => dispatch(handleCart(pro))} className="btn"><i className="fa-solid fa-cart-plus fa-xl text-success"></i></button>
                    </div>
                  </div>
                </div>
              ))
              :
              <div className='text-center '>
                <img src="https://static.vecteezy.com/system/resources/previews/018/985/237/non_2x/wishlist-icon-in-comic-style-like-document-cartoon-illustration-on-white-isolated-background-favorite-list-splash-effect-business-concept-vector.jpg" alt="" className='w-25' />
                <h2 className='text-danger'>Empty Wishlist</h2>

              </div>
          }
        </div>
      </div>

    </>
  )
}

export default Wishlist