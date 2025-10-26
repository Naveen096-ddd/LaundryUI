import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import about6 from '../../assets/about6.png';
import './Aboutpic.css';
const Aboutpic = () => {
  return (
    <div className="container my-4">
      <div className="row align-items-center">
        <div className="col-md-5">
          {/* Decrease width and height of the image */}
          <img src={about6} alt="About 6" className="img-fluid1 rounded" style={{ maxWidth: '450px', height: '400px' }} />
        </div>
        <div className="col-md-7">
          <div className="px-md-4" style={{ paddingLeft: '20px' }}> {/* Add padding to move text to the right */}
            <h2 style={{ fontSize: '30px', fontWeight: 'bold', paddingTop: '100px',color:"black",textAlign:"left" }}>Who we are</h2>
            <p style={{ fontSize: '17px', fontWeight: 'bold', paddingTop: '10px' ,color:"black",textAlign:"left" }}>Founded in 2014 in London, Laundryheap is the next generation laundry & dry cleaning company. We offer professional laundry and dry cleaning delivered to your doorstep in as quick as 24 hours.</p>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', paddingTop: '10px',color:"black",textAlign:"left"  }}>We are available globally</h3>
            <p style={{ fontSize: '17px', marginBottom: '10px',color:"black",textAlign:"left"  }}>Since our beginnings in London, we have expanded globally to 13 countries. Our services are available in the following countries: France, Ireland, Kuwait, Bahrain, Qatar, UAE, Singapore, Saudi Arabia, Netherlands, Sweden, United States, United Kingdom, and Denmark.</p>
            <p style={{ fontSize: '17px', color: '#007bff', fontWeight: 'bold', paddingTop: '10px',color:"blue" ,textAlign:"left" }}>See all locations</p>
            <h3 style={{ fontSize: '17px', fontWeight: 'bold', paddingTop: '10px',color:"black",textAlign:"left"  }}>We protect our environment</h3>
            <p style={{ fontSize: '17px', paddingTop: '20px',color:"black",textAlign:"left"  }}>Social and environmental sustainability is at the heart of what we do. We are building the largest fleet of electric delivery vehicles and are committed to reducing water, electricity consumption and the amount of packaging.</p>
            <p style={{ fontSize: '17px', color: '#007bff', fontWeight: 'bold', paddingTop: '10px',color:"black",textAlign:"left" }}>You can read more at our Sustainability page.</p>
          </div>
        </div>
      </div>
      <hr style={{ marginTop: '20px',paddingBottom:'20px' ,paddingTop:'20px'}} /> {/* Horizontal line at the end of the div */}
    </div>
  );
};

export default Aboutpic;
