import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Topvisit.css';
import image1 from '../../assets/image1.png';
import image2 from '../../assets/image2.png';
import image3 from '../../assets/image3.png';
import Iconcards from '../Iconcards/Iconcards';
import Footer from '../Footer/Footer';
import ChatSection from '../ChatSection/ChatSection';

const Topvisit = () => {
  return (
    <div className="container-fluid text-center py-0" style={{marginTop:"75px"}}>
      <div className="row justify-content-center">
        <div className="col-12  text-white py-5" style={{backgroundColor:"#0890F1"}}>
          <div className="container">
            <div className="row">
              <div className="col-12">
                <h2>Simple pricing</h2>
                <p>No hidden fees.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-12 bg-dark-blue text-white py-5">
          <div className="row justify-content-center">
            <div className="col-12 col-md-10 col-lg-8">
              <div className="row">
                <div className="col-12 col-sm-6 col-md-4 d-flex align-items-center justify-content-center mb-3">
                  <img src={image1} alt="Free 48h delivery" className="icon me-3" />
                  <h5 className="mb-0">Free 48h delivery</h5>
                </div>
                <div className="col-12 col-sm-6 col-md-4 d-flex align-items-center justify-content-center mb-3">
                  <img src={image2} alt="$40 minimum order" className="icon me-3" />
                  <h5 className="mb-0">$40 minimum order</h5>
                </div>
                <div className="col-12 col-sm-6 col-md-4 d-flex align-items-center justify-content-center mb-3">
                  <img src={image3} alt="Service fee from $4.95" className="icon me-3" />
                  <h5 className="mb-0">Service fee from $4.95</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div><br></br><br></br>
      <Iconcards/>
      <ChatSection/>
      <Footer/>
    </div>
  );
};

export default Topvisit;
