import React from 'react';
import imageSrcCopy16 from './image copy 16.png';

const BookingComponent = () => {
  return (
    <div className='Smile' style={{ textAlign: 'center' }}>
      <br />
      <br />
      <h1 style={{ color:'#202B93', fontSize: '36px' }}>Book now. Smile away. Everyday.</h1>
      <button className='btn3'><img src="" style={{ marginRight: "4px" }} /><img src={imageSrcCopy16} alt="" /> Schedule your pickup</button>
    </div>
  );
}

export default BookingComponent;
