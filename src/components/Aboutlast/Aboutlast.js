import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import about9 from '../../assets/about9.png';
import vedio from '../../assets/vedio.png'; 

const Aboutlast = () => {
  const [showModal, setShowModal] = useState(false);

  const handleVideoClick = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div className="container" style={{ padding: '50px' }}>
      <div className="row">
        <div className="col-md-6">
          <h3 style={{ fontFamily:'Verdana, Arial, Helvetica, sans-serif', fontSize:'30px', fontStyle:'normal', fontWeight:'bold', padding:'10px',color:"black",textAlign:"left" }}>Growth, sustainability, and expansion are integral to strong customer relationships</h3>
          <p style={{ fontFamily:'Verdana, Arial, Helvetica, sans-serif', fontSize:'20px',color:"black",textAlign:"left" }}>Deyan Dimitrov, CEO of Laundryheap, emphasizes that growth, sustainability, and expansion are vital components of fostering robust customer relationships.</p>
        </div>
        <div className="col-md-6" style={{ position: 'relative' }}>
          <div className="text-center" style={{ position: 'relative' }}>
            <img src={about9} alt="About 10" className="img-fluid" onClick={handleVideoClick} style={{ cursor: 'pointer' }} />
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
              <img src={vedio} alt="Play Video" style={{ width: '80px', height: 'auto' }} />
            </div>
          </div>
        </div>
      </div>
      {showModal && (
        <div className="modal" tabIndex="-1" role="dialog" style={{ display: 'block', backgroundColor: 'rgba(0, 0, 0, 0.5)' }} onClick={closeModal}>
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-body">
                <video controls autoPlay>
                  <source src={vedio} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Aboutlast;
