import React, { useState} from 'react';
import './pickup.css';
import image21 from '../images/image21.png';
import image0 from '../images/image0.png';
const Pickup = () => {
    const [content] = useState({
        title: 'Do not let your choresdefine who you are',
        description: 'Enter your address and schedule a collection today',
        images: [image21],
    });
    return ( 
        <div className="pickup" style={{backgroundColor:"#2FCCC0"}}>
            <div className="pickup2">
                <img src={content.images[0]} alt="Main" />
            </div>
            <div className="pickup1">
                <h1 className="sche11">{content.title}</h1>
                <p className="plan11">{content.description}</p>
                <button className='btn3'><img src={image0} style={{marginRight:"4px"}}/>Schedule your pickup</button>
            </div>
        </div>
    );
}

export default Pickup;
