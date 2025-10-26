import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import imageSrcCopy20 from './image copy 20.png';
import imageSrcCopy21 from './image copy 21.png';
import imageSrcCopy22 from './image copy 22.png';
import imageSrcCopy23 from './image copy 23.png';
import imageSrcCopy3 from './image copy 3.png';
import gpay from './assets/gpay.png';
import play from './assets/play.png';
import logon from './assets/logon.png';
import scaner from './scaner.png';
const Heading3 = () => {
  return (
    <div className="container">
      <div className="row content-wrapper align-items-center">
        <div className="col-12 col-md-6 content mx-auto" style={{textAlign:"left"}}>
          <h3 style={styles.h3}></h3>
          <h1 style={styles.h1}><b>Your Laundry and Dry cleaning solution just a click away</b></h1>
          <div style={styles.inlineContainer}>
            <img src={imageSrcCopy21} alt="" style={styles.inlineImg} />
            <p style={styles.inlineP}>Cashless Payments</p>
          </div><br />
          <div style={styles.inlineContainer}>
            <img src={imageSrcCopy22} alt="" style={styles.inlineImg} />
            <p style={styles.inlineP}>Contactless collection and delivery</p>
          </div><br />
          <div style={styles.inlineContainer}>
            <img src={imageSrcCopy23} alt="" style={styles.inlineImg} />
            <p style={styles.inlineP}>Real-time order updates</p>
          </div><br />
          <div style={styles.inlineContainer}>
            <img src={imageSrcCopy3} alt="" style={styles.inlineImg} />
            <p style={styles.inlineP}>Dedicated 24/7 support</p>
          </div><br /><br />
          {/* <button style={styles.button}>
            <div style={styles.flexContainer}>
              <img src={imageSrcCopy17} alt="App Icon" style={styles.appIcon} />
              <p style={styles.getAppText}>Get the app</p>
            </div>
            <div style={styles.storeIcons}>
              <img src={imageSrcCopy24} alt="App Store" style={styles.storeIcon} />
              <img src={imageSrcCopy26} alt="Play Store" style={styles.storeIcon} />
              <img src={scaner} alt="Play Store" style={styles.storeIcon1}/>
            </div>
          </button> */}
          <div style={{ backgroundColor: '#87CEEB', padding: '20px', marginTop: '20px', textAlign: 'left', position: 'relative' }}>
            <p style={{ fontSize: '18px', marginBottom: '10px', textAlign: 'left' }}>
              <img src={logon} alt="Play Store" style={{ width: '50px', marginRight: '20px', verticalAlign: 'middle' }} />
              Get App
            </p>
            <img src={gpay} alt="Google Pay" style={{ width: '100px', marginRight: '20px' }} />
            <img src={play} alt="Play Store" style={{ width: '100px' }} />
            <img src={scaner} alt="Scanner" style={{ width: '100px', position: 'absolute', top: '50%', right: '20px', transform: 'translateY(-50%)' }} />
          </div>
        </div>
        <div className="col-12 col-md-6 text-center text-md-left">
          <img src={imageSrcCopy20} alt="" className="img-fluid" style={styles.img} />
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
  },
  button: {
    backgroundColor: '#BAEBFF',
    width: '100%',
    maxWidth: '500px',
    textAlign: 'left',
    marginTop: '10px',
    border: 'none',
    padding: '10px',
    boxSizing: 'border-box',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    height:'180px',
  },
  flexContainer: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '10px',
  },
  appIcon: {
    marginRight: '10px',
  },
  getAppText: {
    margin: '0',
  },
  storeIcons: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: '10px',
  },
  storeIcon: {
    width: '120px',
    marginRight: '10px',
  },
  storeIcon1: {
    width: '120px',
    height:'100px',
    marginLeft: '70px',
  },
  '@media (min-width: 600px)': {
    button: {
      height: '140px',
      width:'200px',
      flexDirection: 'row',
      alignItems: 'center',
    },
    storeIcons: {
      marginLeft: '20px',
    },
    storeIcon: {
      width: '10px',
      marginRight: '0px',
    },
  },
};

export default Heading3;
