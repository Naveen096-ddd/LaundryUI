import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Footer.css';
import fb from '../../assets/fb.png';
import x from '../../assets/x.png';
import insta from '../../assets/insta.png';
import li from '../../assets/li.png';
import play from '../../assets/play.png';
import gpay from '../../assets/gpay.png';
import logo from '../../assets/logo.png';

const Footer = () => {
  return (
    <>
      <hr className="mt-4" />
      <div className="container">
        <div className="row mb-4 home-link-container">
          <div className="col-12">
            <a href="#home" className="home-link">Home</a>
            <span className="arrow"> &gt; </span>
            <span>Prices & Services</span>
          </div>
        </div>
      </div>
      <footer className="footer mt-auto py-3">
        <div className="container">
          {/* First Row */}
          <div className="row">
            <div className="col-md-3 col-sm-6 mb-4">
              <h5>Explore</h5>
              <ul className="list-unstyled">
                <li>How it works</li>
                <li>Prices & Services</li>
                <li>Help Centre</li>
                <li>Support</li>
                <li>Chat with us</li>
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
                <img src={logo} alt="logo" className="footer-logo"  style={{ width: '200px',height:'30px' }}/>
              </div>
              <div className="col-md-4 mb-4">
                <p className='Lpara'>Download our mobile app</p>
                <div className="d-flex">
                  <img src={play} alt="App Store" className="footer-store-icon me-2" style={{ width: '100px',height:'30px' }} />
                  <img src={gpay} alt="Google Play" className="footer-store-icon" style={{ width: '100px',height:'30px' }} />
                </div>
              </div>
              <div className="col-md-4 mb-4">
                <p className='Lpara'>Follow us</p>
                <a href="#facebook" className="me-2"><img src={fb} alt="Facebook" className="footer-social-icon" /></a>
                <a href="#twitter" className="me-2"><img src={x} alt="Twitter" className="footer-social-icon" /></a>
                <a href="#instagram" className="me-2"><img src={insta} alt="Instagram" className="footer-social-icon" /></a>
                <a href="#linkedin"><img src={li} alt="LinkedIn" className="footer-social-icon" /></a>
              </div>
            </div>
          </div>
          {/* Horizontal Line */}
          <div className="row">
            <div className="col-12">
              <hr />
            </div>
          </div>
          {/* Third Row */}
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
