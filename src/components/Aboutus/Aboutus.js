import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import about1 from '../../assets/about1.png';

const Aboutus = () => {
  return (
    <div className="container my-4" >
      <div className="row align-items-center" style={{marginTop:"120px"}}>
        <div className="col-md-6">
        <h2 style={{ fontFamily: 'Helvetica Neue, Arial, sans-serif', fontSize: '40px', fontWeight: 'bold',padding:'10px',color:"black",textAlign:"left" }}>Reinventing the future of laundry and dry cleaning</h2>
          <h5 style={{padding:'10px',textAlign:"left" }}>
            Laundryheap delivers the quickest, easiest to use, and most reliable professional laundry and dry cleaning service that completely adjusts to your needs.
          </h5>
          <p style={{padding:'10px',textAlign:"left",color:"black",fontSize:"18px"}}>
            We collect, clean, and deliver your laundry to your doorstep. When and where you need us, we will be there. 98.7% of all standard laundry and dry cleaning is delivered the next day.
          </p>
        </div>
        <div className="col-md-6">
          <img src={about1} alt="Laundry" className="img-fluid" />
        </div>
      </div>
    </div>
  );
};

export default Aboutus;
