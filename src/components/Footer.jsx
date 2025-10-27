import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <div className='row bg-primary p-5'>
            <div className="col-lg-4 text-light">
                <h3 className='text-light'><i class="fa-solid fa-store text-warning"></i>Fashion Store</h3>
                <p className='pt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis dicta, vero voluptatum qui nobis beatae ex maiores sequi  </p>
                <p> code is liscensed by luminar</p>

                <p>currently v5.3.2</p>
            </div>
            <div className="col-lg-2 text-light">
                <h4>Links</h4>
           <div className='mt-4'>
                <Link to='/' className='text-light text-decoration-none'>Home</Link> <br />
                    <Link to='/' className='text-light text-decoration-none'>Cart</Link> <br />
                       <Link to='/' className='text-light text-decoration-none'>Wishlist</Link>
           </div>
            </div>
            
            <div className="col-lg-2 text-light">
                  <h4>Guides</h4>
           <div className='mt-4'>
                <Link to='/' className='text-light text-decoration-none'>React</Link> <br />
                    <Link to='/' className='text-light text-decoration-none'>React Bootstrap</Link> <br />
                       <Link to='/' className='text-light text-decoration-none'>React Router Dom</Link>
           </div>
            </div>
            <div className="col-lg-4 text-light">
                   <h4>Contact Us</h4>
                <div className="mt-4 d-flex align-items-center justify-content-between">
                    <input className="form-control" placeholder="enatr email"/>
                    <button className='ms-2 btn btn-success'><i class="fa-solid fa-arrow-right"></i></button>
                   
                </div>
                 <div className='mt-4 d-flex align-items-center justify-content-between'>
                        <a href=""><i className="fa-brands fa-facebook text-warning fa-xl"></i></a>
                         <a href=""><i className="fa-brands fa-twitter text-warning fa-xl"></i></a>
                          <a href=""><i className="fa-brands fa-instagram text-warning fa-xl"></i></a>
                           <a href=""><i className="fa-brands fa-github text-warning fa-xl"></i></a>
                            <a href=""><i className="fa-brands fa-linkedin text-warning fa-xl"></i></a>
                             <a href=""><i className="fa-solid fa-phone text-warning fa-xl"></i></a>

                    </div>
            </div>
        </div>
    )
}

export default Footer