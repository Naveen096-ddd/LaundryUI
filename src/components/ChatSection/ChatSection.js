import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './ChatSection.css'; // Ensure this file exists or remove if not used
import logo1 from '../../assets/logo1.png'; // Ensure this path is correct

const ChatSection = () => {
  return (
    <div className='one'>
    <div className="container my-4" style={{ height: '200px',  color: '#99fadc', paddingBottom: '300px' }}>
      <div className="row align-items-center  p-3 rounded" style={{backgroundColor:"#93ECE5"}}>
        <div className="col-md-8">
          <h4 style={{ color: 'blue' ,fontSize:'17px',textAlign:"left"}}>Have a question about our services and prices?</h4>
          <p style={{ color: 'blue' ,fontSize:'15px',textAlign:"left"}}>Ask our team! </p>
          <button className="btn btn-outline-primary" style={{ backgroundColor:'white',marginRight:"610px"}}>Start chat</button>
        </div>
        <div className="col-md-4 text-center" style={{  }}>
          <img src={logo1} alt="Logo" className="img-fluid" style={{ width: '80px', height: '80px',marginLeft:"250px"}} />
        </div>
      </div>
      </div>
    </div>
  );
};

export default ChatSection;
