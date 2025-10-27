import React from 'react'
import { Badge } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useDispatch, useSelector } from 'react-redux';
import { serarchProducts } from '../redux/slice/productSlice';
import { Link } from 'react-router-dom';


function Hedaer({ insideHome }) {
  const wishlist = useSelector(state => state.wishlist)
      const cart=useSelector(state=>state.cart)
  

  const dispatch = useDispatch()
  return (
    <Navbar expand="lg" className="bg-primary">
      <Container>
        <Link to={'/'}>
          <Navbar.Brand className='text-light fw-bold fs-3 '><i class="fa-solid fa-store text-warning"></i>Fashion Store</Navbar.Brand>

        </Link>        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        {
          insideHome &&
          <input onChange={(e) => dispatch(serarchProducts(e.target.value.toLowerCase()))} type="text" className='form-control w-50 ms-5' placeholder='search by product name' name="" id="" />
        }
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">

            <Link to={'/wishlist'} style={{ color: "brown" }}>
              <i className="fa-solid fa-heart fa-xl"></i>
              <Badge bg="warning">{wishlist?.length}</Badge>
            </Link>


            <Link to={'/cart'}>
              <i className="fa-solid fa-cart-shopping fa-xl text-success"></i>
              <Badge bg="warning">{cart?.length}</Badge>
            </Link>


          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Hedaer