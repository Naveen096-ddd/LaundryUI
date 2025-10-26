import React from 'react';
import imageSrcCopy9 from './image copy 9.png';
import imageSrcCopy10 from './image copy 10.png';
import imageSrcCopy11 from './image copy 11.png';
import { StarFill } from 'react-bootstrap-icons';
const images = [
  { src: imageSrcCopy9, alt: "Laundry and dry cleaning", text: "Great prices, excellent service and always on time. Best laundry service in Singapore!", name: "John Doe" },
  { src: imageSrcCopy10, alt: "Laundry and dry cleaning 2", text: "Love the prepaid packs option as I always have lots of shirts for work to dry clean so good option to save some money.", name: "Jane Smith" },
  { src: imageSrcCopy11, alt: "Laundry and dry cleaning 3", text: "Been using Laundryheap on and off for about 18 months and I've always had great experiences with them. The tracking on collection and drop off is really helpful and the app works well.", name: "Alice Johnson" }
];
const Rated = () => {
    return (
        <div>
            <div className="S-container">
                <div className="row justify-content-center" style={{ textAlign: 'center', marginTop: '150px',color:"black" }}>
                    <h1>Our happy customers</h1>
                    <p style={{color:"black"}}>Rated excellent by 500,000+ users</p>
                    <p style={{color:"blue"}}>Read more reviews</p>
                </div>
                <br /><br />
            </div>
            <div className="R-rated">
                <div className="row justify-content-center text-left text-md-left mb-5 mb-md-10">
                    <div className="col-12 col-md-10">
                        <div className="row">
                            {images.map((image, index) => (
                                <div key={index} className="col-12 col-md-4 mb-1 d-flex justify-content-start align-items-center">
                                    <div className="d-flex flex-column align-items-start">
                                        <div className="fw-bold mb-3" style={{fontSize:"18px",padding:"10px"}}>{image.text}</div>
                                        <div className="d-flex align-items-center">
                                            <img src={image.src} alt={image.alt} className="img-fluid" style={{ marginRight: '10px',padding:"10px" }} />
                                            <div>
                                                <p>
                                                    <p style={{ marginBottom: '1px',color:'black',fontSize:"15px" }}>{image.name}</p>
                                                    <StarFill color="#ffc107" fontSize="15px"/>
                                                    <StarFill color="#ffc107" fontSize="15px"/>
                                                    <StarFill color="#ffc107" fontSize="15px"/>
                                                    <StarFill color="#ffc107" fontSize="15px"/>
                                                    <StarFill color="#ffc107" fontSize="15px"/>
                                                </p>
                                            </div>
                                        </div>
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

export default Rated;
