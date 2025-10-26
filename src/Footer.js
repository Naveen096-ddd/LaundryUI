import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import imageSrcCopy24 from './image copy 24.png';
import imageSrcCopy26 from './image copy 26.png';
import imageSrcCopy29 from './image copy 29.png';
import imageSrcCopy30 from './image copy 30.png';
import imageSrcCopy31 from './image copy 31.png';
import imageSrcCopy32 from './image copy 32.png';
import imageSrcCopy33 from './image copy 33.png';
import imageSrcCopy34 from './image copy 34.png';

const Footer = () => {
  return (
    <>
      <div className="container">
        <div className="row mb-4">
          <div className="col-12">
             </div>
        </div>
      </div>
      <footer className="footer mt-auto py-3">
        <div className="container">
          
          <div className="row">
            <div className="col-md-3 col-sm-6 mb-4">
              <h5>Explore</h5>
              <ul className="list-unstyled">
                <li>How it works</li>
                <li>Prices & Services</li>
                <li>Help Centre</li>
                <li>Support</li>
                <li>
                <button style={{
                  borderRadius:'40px',
                  backgroundColor:'white',
                  color:'#202BAF',
                  
                  height:'40px',
                  textAlign:'left'
                }}> <img  src={imageSrcCopy34}/>Chat with us</button></li>
              </ul>
            </div>
            <div className="col-md-3 col-sm-6 mb-4">
              <h5>Our solutions</h5>
              <ul className="list-unstyled">
                <li>Laundry</li>
                <li>Dry cleaning</li>
                <li>Dry cleaners</li>
                <li>Hotel laundry</li>
                <li>Broken washing machine?</li>
                <li>Student discounts</li>
              </ul>
            </div>
            <div className="col-md-3 col-sm-6 mb-4">
              <h5>Our company</h5>
              <ul className="list-unstyled">
                <li>About Laundryheap</li>
                <li>Blog</li>
                <li>Locations</li>
                <li>Customer reviews</li>
                <li>Sustainability</li>
              </ul>
            </div>
            <div className="col-md-3 col-sm-6 mb-4">
              <h5>Work with us</h5>
              <ul className="list-unstyled">
                <li>Careers</li>
                <li>Partner drivers</li>
                <li>Cleaning partners</li>
                <li>Hotel partnerships</li>
                <li>Brand partnerships</li>
                <li>Laundry for business</li>
              </ul>
            </div>
          </div>
          <div className='Lhello'>
            <div className="row mt-4">
              <div className="col-md-4 mb-4">
                <p className='Lpara'>Powered by</p>
                <img src={imageSrcCopy29} alt="logo" className="footer-logo" style={{ width: '200px', height: '30px' }} />
              </div>
              <div className="col-md-4 mb-4">
                <p className='Lpara'>Download our mobile app</p>
                <div className="d-flex">
                  <img src={imageSrcCopy24} alt="App Store" className="footer-store-icon me-2" style={{ width: '100px', height: '30px' }} />
                  <img src={imageSrcCopy26} alt="Google Play" className="footer-store-icon" style={{ width: '100px', height: '30px' }} />
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <p className='Lpara'>Follow us</p>
                <a href="#facebook" className="me-2"><img src={imageSrcCopy30} alt="Facebook" className="footer-social-icon" /></a>
                <a href="#twitter" className="me-2"><img src={imageSrcCopy31} alt="Twitter" className="footer-social-icon" /></a>
                <a href="#instagram" className="me-2"><img src={imageSrcCopy32} alt="Instagram" className="footer-social-icon" /></a>
                <a href="#linkedin"><img src={imageSrcCopy33} alt="LinkedIn" className="footer-social-icon" /></a>
              </div>
            </div>
          </div>
          
          <div className="row">
            <div className="col-12">
              <hr />
            </div>
          </div>
          
          <div className="row">
            <div className="col-12">
              <small>All rights reserved. © Laundryheap 2024. By visiting this page you agree to our <a href="#privacy-policy">privacy policy</a> and <a href="#terms-conditions">terms and conditions</a>.</small>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
