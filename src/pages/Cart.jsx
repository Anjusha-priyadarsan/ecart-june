import React from 'react'
import Hedaer from '../components/Hedaer'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { decrementQuantity, emptyCart, incrementQuantity, removeCartItem } from '../redux/slice/cartSlice'

function Cart() {
  const cart = useSelector(state => state.cart)
  const dispatch=useDispatch()

  const handleDecrement=(pid)=>{

    const existingproduct=cart.find(pro=>pro.id==pid)
    if(existingproduct.quantity>1){
      dispatch(decrementQuantity(pid))
    }
    else{
      dispatch(removeCartItem(pid))
    }



  }

  const checkout=()=>{
    alert("Your Order Placed Successfully...Thank You for shopping with us...")
    dispatch(emptyCart())
  }

  return (
    <>
      <Hedaer />
      <div className="container my-3">
        <h1 className='text-success'>Cart Summary</h1>
        {
          cart?.length > 0 ? <div className="row mt-3">
            <div className="col-lg-8">
              <table className='table'>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Image</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>...</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    cart?.map((pro,index)=>(
                      <tr>
                    <td>{index+1}</td>
                    <td>{pro?.title}</td>
                    <td><img src={pro?.thumbnail} alt="" width={50} /></td>
                    <td>
                      <button className='btn' onClick={()=>handleDecrement(pro?.id)}>-</button>
                      <input type="text" readOnly value={pro?.quantity} style={{ width: "20px" }} />
                      <button className='btn'  onClick={()=>dispatch(incrementQuantity(pro?.id))}>+</button>
                    </td>
                    <td>{pro?.totalPrice}</td>
                    <td><button className='btn' onClick={()=>dispatch(removeCartItem(pro?.id))}><i className="fa-solid fa-trash text-danger"></i></button></td>
                  </tr>
                    ))
                  }
                </tbody>

              </table>
              <button className='btn btn-danger'onClick={()=>dispatch(emptyCart())}>Empty Cart</button>
              <Link to={'/'}> <button className='btn btn-info ms-5'>Shope More</button></Link>

            </div>
            <div className="col-lg-4 text-center">
              <div className="card shadow p-3">
                <h4>Total Items: <span className='text-danger'>{cart?.length}</span></h4>
                <h3>Total Amount: <span className='text-danger'>{Math.ceil(cart?.reduce((sum,p)=>sum+p.totalPrice,0))}</span></h3>
                <button className='btn btn-warning w-100' onClick={checkout}>CHECKOUT</button>

              </div>
            </div>
          </div>
            :
            <div className='text-center'>
              <img src="https://img.freepik.com/premium-vector/vector-cartoon-shopping-cart-icon-comic-style-shop-bag-sign-illustration-pictogram-mall-business-splash-effect-concept_157943-9533.jpg" alt="" className='w-25' />
              <h3 className='text-danger'>Empty Cart</h3>
            </div>
        }
      </div>
    </>
  )
}

export default Cart