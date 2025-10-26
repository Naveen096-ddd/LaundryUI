import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import about8 from '../../assets/about8.png'; // Assuming you have an image named about8.png

const QualitySection = () => {
  return (
    <div className="container my-4">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <img src={about8} alt="Quality" className="img-fluid" style={{ maxWidth: '500px', height: 'auto' }} />
        </div>
        <div className="col-lg-6">
          <h3 style={{ fontSize:'30px',fontStyle:'italic', fontWeight:'bold',padding:'10px'}}>Quality without compromise</h3>
          <h5 style={{ fontSize:'17px',padding:'10px',color:"black",textAlign:"left" }}>We partner with carefully-selected local cleaning and delivery partners to ensure your items are treated with the utmost care.</h5>
          <p style={{ fontSize:'16px',padding:'10px',color:"black",textAlign:"left" }}>We never compromise when it comes to quality and speed. We compensate our partner drivers fairly and are proud to work with dozens of reliable local cleaning facilities to keep transport to a minimum.</p>
        </div>
      </div>
    </div>
  );
};

export default QualitySection;
