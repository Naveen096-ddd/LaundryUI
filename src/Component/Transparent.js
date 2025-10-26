import React, { useState, useEffect } from 'react';
import './transparent.css';
import image7 from '../images/image7.png';
import image8 from '../images/image8.png';
import image9 from '../images/image9.png';
const Transparent = () => {
    const [content] = useState({
        title: '3. Wait for our driver',
        description: 'You will receive a notification when our driver is nearby. They will collect your bags and take them to your local cleaning facility.',
        images: [image7, image8, image9],
        captions: ['Regular order updates', 'Live driver tracking']
    });
    return ( 
        <div className="transparent">
            <div className="transparent1">
                <h4 className='tr'>TRANSPARENT</h4>
                <h1 className="transparent-sche" style={{color:"black"}}>{content.title}</h1>
                <p className="transparent-plan" style={{color:"black"}}>{content.description}</p>
                <span className="transparent-span">
                    <img src={content.images[1]} alt="Book online" />
                    <h5>{content.captions[0]}</h5>
                </span><br />
                <span className="transparent-span">
                    <img src={content.images[2]} alt="Weekend slots" />
                    <h5>{content.captions[1]}</h5>
                </span>
            </div>
            <div className="transparent2">
                <img src={content.images[0]} alt="Main" />
            </div><br></br>
        </div>
    );
}

export default Transparent;
