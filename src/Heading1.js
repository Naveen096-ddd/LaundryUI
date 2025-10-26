import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import imageSrcCopy5 from './image copy 5.png';
import imageSrcCopy6 from './image copy 6.png';
import imageSrcCopy from './image copy.png';

const NotarizeOnline = () => {
  return (
    <div className="container">
      <div className="row content-wrapper align-items-center">
        <div className="col-12 col-md-6 content mx-auto" style={{textAlign:"left"}}>
          <h3 style={styles.h3}>48H TURNAROUND TIME</h3>
          <h1 style={styles.h1}><b>No need to plan in advance</b></h1>
          <div style={styles.inlineContainer}>
          <img src={imageSrcCopy6} alt="" style={styles.inlineImg} />
            <p style={styles.inlineP}>Schedule a collection today</p>
          </div><br />
          <div style={styles.inlineContainer}> 
            <img src={imageSrcCopy} alt="" style={styles.inlineImg} />
            <p style={styles.inlineP}>Get your laundry back in 48h</p>
            
          </div>
        </div>
        <div className="col-12 col-md-6 text-center text-md-left">
          <img src={imageSrcCopy5} alt="" className="img-fluid" style={styles.img} />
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
  inlineContainer: {
    display: 'flex',
    alignItems: 'center', 
  },
  inlineImg: {
    marginRight: '10px', 
  },
  inlineP: {
    fontSize: '1.1rem',
    fontFamily: 'Arial',
    margin: 0,
    color: 'black',
  }
};

export default NotarizeOnline;
