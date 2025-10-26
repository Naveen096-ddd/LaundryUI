import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import imageSrcCopy4 from './image copy 4.png';
import { AlignCenter } from 'react-bootstrap-icons';

const Heading = () => {
  return (
    <div className="container">
      <div className="row align-items-center content-wrapper">
        <div className="col-md-6 text-center text-md-left mb-4 mb-md-0">
          <img src={imageSrcCopy4} alt="" className="img-fluid" style={styles.img} />
        </div>
        <div className="col-md-6 content" style={{textAlign:"left"}}>
          <h3 style={styles.h3}>FREEDOM FROM LAUNDRY</h3>
          <h1 style={styles.h1}><b>A laundry service designed for you</b></h1>
          <p style={styles.p}>
          Never worry about staining your favourite shirt. We offer laundry, dry cleaning and ironing at a schedule that fits your lifestyle.
          </p>
          <p style={{color:'#0890F1',fontFamily:'-moz-initial'}}> See how it works</p>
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
