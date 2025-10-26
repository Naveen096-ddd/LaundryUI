import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import imageSrcCopy7 from './image copy 7.png';
import imageSrcCopy8 from './image copy 8.png';
import Button from 'react-bootstrap/Button';


const Heading = () => {
  return (
    <div className="container">
      <div className="row align-items-center content-wrapper">
        <div className="col-md-6 text-center text-md-left mb-4 mb-md-0">
          <img src={imageSrcCopy7} alt="" className="img-fluid" style={styles.img} />
        </div>
        <div className="col-md-6 content" style={{textAlign:"left"}}>
          <h3 style={styles.h3}>24/7 CUSTOMER SUPPORT</h3>
          <h1 style={styles.h1}><b>We're here for you</b></h1>
          <p style={styles.p}>
          Any change in delivery times or date, or if something goes wrong, we are here. Our online customer support team will assist you day and night.
          </p>
          <button style={{
            borderRadius:'20px',
            width:'150px',
            height:'50px',
            textAlign:'left',
            backgroundColor:'white',
            }}> <img src={imageSrcCopy8} alt="" /> chat with as
            </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  h3: {
    fontSize: '1.4rem',
    fontFamily: 'Arial',
    display: 'block',
    margin: '10px 0',
    color: '#585C62',
  },
  h1: {
    fontSize: '2.4rem',
    fontFamily: 'Arial',
    display: 'block',
    margin: '10px 0',
    color: 'black',
  },
  inlineText: {
    fontSize: '2.4rem',
    fontFamily: 'Arial',
    display: 'block',
    margin: '10px 0',
    color: 'black',
  },
  p: {
    fontSize: '1.1rem',
    fontFamily: 'Arial',
    margin: '10px 0',
    color: 'black',
  },
  img: {
    maxWidth: '100%', 
    height: 'auto',   
    maxHeight: '440px', 
  },
};

export default Heading;
