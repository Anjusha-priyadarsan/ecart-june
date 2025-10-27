import React, { useEffect, useState } from 'react'
import Hedaer from '../components/Hedaer'
import { Link } from 'react-router-dom'
import { fetchProducts } from '../redux/slice/productSlice'
import { useDispatch, useSelector } from 'react-redux'
import { Spinner } from 'react-bootstrap'
import Pagination from '../components/Pagination'


function Home() {

  const dispatch = useDispatch()
  const { loading, allProducts, error } = useSelector(state => state.product)
  console.log(loading, allProducts, error);
  const [currentPage, setCurrentPage] = useState(1)
  const productPerPage = 6
  let endingIndex = currentPage * productPerPage
  let startingIndex = endingIndex - productPerPage
  if(startingIndex>allProducts.length){
    setCurrentPage(1)
  }
  let currentProducts = allProducts.slice(startingIndex, endingIndex)

  useEffect(() => {

    dispatch(fetchProducts())

  }, [])

  return (
    <>
      <Hedaer insideHome={true} />
      <div className="container my-5">
        {
          loading ?
            <div className='text-center my-5'>
              <Spinner animation="border" variant="success" />

            </div>
            :
            <div className="row">
              {
                currentProducts?.length > 0 ?
                  currentProducts.map(product => (
                    <div className="col-lg-4 mt-2">
                      <div className='shadow card text-center p-3'>
                        <img src={product?.thumbnail} alt="" width={200} />
                        <h4 className='texy-danger text-success'>{product?.title.slice(0, 13)}...</h4>
                        <Link className='fw-bold' to={`/view/${product.id}`}>View More...</Link>
                      </div>
                    </div>
                  ))
                  :
                  <div className='text-danger my-3 text-danger'>
                    No Products Found
                  </div>
              }
            </div>




        }
      </div>
      {
        currentProducts?.length > 0 &&
        <div className='text-center my-5'> <Pagination totalProducts={allProducts?.length} productPerPage={productPerPage} setCurrentPage={setCurrentPage} currentPage={currentPage}/></div>
      }
    </>
  )
}

export default Home