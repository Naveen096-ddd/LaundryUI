import React, { useState} from 'react';
import './flexible.css';
import image1 from '../images/image1.png';
import image2 from '../images/image2.png';
import image3 from '../images/image3.png';
const Flexible = () => {
    const [content] = useState({
        title: '1. Schedule your collection',
        description: 'Plan your day with ease. Choose a collection and delivery time at your convenience.',
        images: [image1, image2, image3],
        captions: ['Book online or with our mobile app', 'Weekend and evening slots available']
    });
    return ( 
        <div className="flexi">
            <div className="flexi1">
                <h4 className='fl'>FLEXIBLE</h4>
                <h1 className="sche" style={{color:"black"}}>{content.title}</h1>
                <p className="f-plan" style={{color:"black"}}>{content.description}</p>
                <span className="span">
                    <img src={content.images[1]} alt="Book online" />
                    <h5 className='f1'>{content.captions[0]}</h5>
                </span><br />
                <span className="span">
                    <img src={content.images[2]} alt="Weekend slots" />
                    <h5 className='f1'>{content.captions[1]}</h5>
                </span>
            </div>
            <div className="flexi2">
                <img src={content.images[0]} alt="Main" />
            </div><br></br>
        </div>
    );
}

export default Flexible;
