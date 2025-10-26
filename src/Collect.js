import React from 'react';
import imageSrcCopy from './image copy.png';
import imageSrcCopy2 from './image copy 2.png';
import imageSrcCopy3 from './image copy 3.png';

const images = [
  { src: imageSrcCopy, alt: "Laundry and dry cleaning", text: "48h turnaround time" },
  { src: imageSrcCopy2, alt: "Laundry and dry cleaning 2", text: "Free collection and delivery" },
  { src: imageSrcCopy3, alt: "Laundry and dry cleaning 3", text: "Dedicated 24/7 support" }
];

const Collect = () => {
    return (
        <div>
            <div className="S-container">
                <div className="row justify-content-center" style={{ textAlign: 'center', marginTop: '150px' }}>
                    <h1>We collect, clean, and deliver <br /> your laundry and dry cleaning.</h1>
                </div>
                <br /><br />
            </div>
            <div className="R-container">
                <div className="row justify-content-center text-center mb-5 mb-md-10">
                    <div className="col-12 col-md-10">
                        <div className="row">
                            {images.map((image, index) => (
                                <div key={index} className="col-12 col-md-4 mb-3 d-flex justify-content-center">
                                    <div className="d-flex align-items-center gap-3">
                                        <img src={image.src} alt={image.alt} className="img-fluid" />
                                        <div className="fw-bold">{image.text}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Collect;
