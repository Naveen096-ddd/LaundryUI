import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Iconcards.css'; // You can define custom styles in this file
import Ts1 from '../../assets/Ts1.jpg';
import Ts2 from '../../assets/Ts2.jpg';
import Ts3 from '../../assets/Ts3.jpg';
import Ts4 from '../../assets/Ts4.jpg';
import Ts5 from '../../assets/Ts5.jpg';

const Iconcards = () => {
  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-4 mb-4">
          <div className="card h-100 d-flex flex-column align-items-center justify-content-center">
            <img src={Ts1} className="card-img-top" alt="..." style={{ width: '30%', margin: '30px auto' }} />
            <div className="card-body text-center">
              <h5 className="card-title">Wash</h5>
              <p className="card-text light-black">For everyday laundry, bedsheets and towels.</p>
              <h6 className='para'>wash + tumble-dry + in a bag</h6>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100 d-flex flex-column align-items-center justify-content-center">
            <img src={Ts2} className="card-img-top" alt="..." style={{ width: '30%', margin: '30px auto' }} />
            <div className="card-body text-center">
              <h5 className="card-title">Clean & Iron</h5>
              <p className="card-text light-black">For everyday laundry that requires ironing after washing, or for dry cleaning.</p>
              <h6 className='para'>wash/dry cleaning + ironing + on hangers</h6>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100 d-flex flex-column align-items-center justify-content-center">
            <img src={Ts3} className="card-img-top" alt="..." style={{ width: '30%', margin: '30px auto' }} />
            <div className="card-body text-center">
              <h5 className="card-title">Ironing</h5>
              <p className="card-text light-black">For items that are already clean.</p>
              <h6 className='para'>ironing + on hangers</h6>
            </div>
          </div>
        </div>
      </div>
      <div className="row justify-content-center">
        <div className="col-md-4 mb-4">
          <div className="card h-100 d-flex flex-column align-items-center justify-content-center">
            <img src={Ts4} className="card-img-top" alt="..." style={{ width: '30%', margin: '30px auto' }} />
            <div className="card-body text-center">
              <h5 className="card-title">Duvets & Bulky Items</h5>
              <p className="card-text light-black">For larger items that require extra care.</p>
              <h6 className='para'>custom cleaning</h6>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100 d-flex flex-column align-items-center justify-content-center">
            <img src={Ts5} className="card-img-top" alt="..." style={{ width: '30%', margin: '30px auto' }} />
            <div className="card-body text-center">
              <h5 className="card-title">Curtains Cleaning</h5>
              <p className="card-text light-black">Professional curtains cleaning.</p>
              <h6 className='para'>custom cleaning</h6>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
        </div>
      </div>
    </div>
  );
};

export default Iconcards;
