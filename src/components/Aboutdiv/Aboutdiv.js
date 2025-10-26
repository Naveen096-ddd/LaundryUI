import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Aboutdiv = () => {
  return (
    <div className="containerl" style={{backgroundColor: '#F7FAFC', padding: '20px',textAlign:"left"}}>
      <h4 style={{marginBottom:"20px",textAlign:"left"}}>Want to work with us?</h4>
      {/* First Row */}
      <div className="row">
        <div className="col-md-3 col-sm-6">
          <div className="mb-4">
            <ul className="list-unstyled">
              <li>Careers</li>
              <li>Check open positions</li>
              <li style={{color: 'blue'}}>Learn more</li>
            </ul>
          </div>
        </div>
        <div className="col-md-3 col-sm-6">
          <div className="mb-4">
            <ul className="list-unstyled">
              <li>Cleaning partners</li>
              <li>Want to grow your customer base completely hassle free?</li>
              <li style={{color: 'blue'}}>Learn more</li>
            </ul>
          </div>
        </div>
        <div className="col-md-3 col-sm-6">
          <div className="mb-4">
            <ul className="list-unstyled">
              <li>Partner drivers</li>
              <li>Get flexible slots and fair, competitive fees.</li>
              <li style={{color: 'blue'}}>Learn more</li>
            </ul>
          </div>
        </div>
        <div className="col-md-3 col-sm-6">
          <div className="mb-4">
            <ul className="list-unstyled">
              <li>Hotel partnerships</li>
              <li>Offer laundry, ironing & dry cleaning services to your guests.</li>
              <li style={{color: 'blue'}}>Learn more</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Aboutdiv;
