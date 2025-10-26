import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import about7 from '../../assets/about7.png';
import gpay from '../../assets/gpay.png';
import play from '../../assets/play.png';
import logon from '../../assets/logon.png';
import scaner from '../../assets/scaner.png'; // Assuming you have a scanner image

const Aboutimg = () => {
  return (
    <div className="container my-4">
      <div className="row justify-content-center align-items-center">
        <div className="col-md-8 col-lg-6">
          <h3 style={{ fontSize: '35px', fontWeight: 'bold', paddingLeft: '10px', textAlign: 'left',padding:'10px' ,color:"black"}}>
            Committed to making things easy for you
          </h3>
          <h4 style={{ fontSize: '18px', paddingLeft: '10px', textAlign: 'left',padding:'10px',color:"black" }}>
            Managing your laundry and dry cleaning in the 21st century should be simple and accessible from anywhere.
          </h4>
          <p style={{ fontSize: '18px', paddingLeft: '10px', textAlign: 'left',padding:'10px' ,color:"black"}}>
            We created the app that allows you to schedule an order in less than 2 minutes, whether at home, at the office, or on the go. No need to speak to any representative, you can now manage all your orders with our easy-to-use website or mobile app.
          </p>
          <div style={{ backgroundColor: '#87CEEB', padding: '20px', marginTop: '20px', textAlign: 'left', position: 'relative' }}>
            <p style={{ fontSize: '18px', marginBottom: '10px', textAlign: 'left' }}>
              <img src={logon} alt="Play Store" style={{ width: '50px', marginRight: '20px', verticalAlign: 'middle' }} />
              Get App
            </p>
            <img src={gpay} alt="Google Pay" style={{ width: '100px', marginRight: '20px' }} />
            <img src={play} alt="Play Store" style={{ width: '100px' }} />
            {/* Scanner image */}
            <img src={scaner} alt="Scanner" style={{ width: '100px', position: 'absolute', top: '50%', right: '20px', transform: 'translateY(-50%)' }} />
          </div>
        </div>
        <div className="col-md-4 col-lg-6 text-center">
          <img src={about7} alt="App" className="img-fluid" style={{ maxWidth: '300px', height: 'auto' }} />
        </div>
      </div>
      <hr style={{paddingTop: '0px'}}/> 
    </div>
  );
};

export default Aboutimg;
