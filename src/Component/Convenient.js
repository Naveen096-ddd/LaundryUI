import React, { useState, useEffect } from 'react';
import './convenient.css';
import image10 from '../images/image10.png';
import image11 from '../images/image11.png';
import image12 from '../images/image12.png';
import image13 from '../images/image13.png';
const Convenient = () => {
    const [content] = useState({
        title: '4. Relax while we take care of your laundry',
        description: 'Your local partner facility will clean your items with utmost care. Our driver will then deliver them back to you whenever you like. You are in full control of your delivery and can always reschedule if not at home.',
        images: [image10, image11, image12,image13],
        captions: ['48h turnaround time', 'Real-time order status','Easy to reschedule']
    });
    return ( 
        <div className="convenient">
            <div className="convenient3">
                <img src={content.images[0]} alt="Main" />
            </div>
            <div className="convenient1">
                <h4 className='con'>CONVENIENT</h4>
                <h1 className="convenient-sche" style={{color:"black"}}>{content.title}</h1>
                <p className="convenient-plan" style={{color:"black"}}>{content.description}</p>
                <span className="convenient-span">
                    <img src={content.images[1]} alt="Book online" />
                    <h5>{content.captions[0]}</h5>
                </span><br />
                <span className="convenient-span">
                    <img src={content.images[2]} alt="Weekend slots" />
                    <h5>{content.captions[1]}</h5>
                </span><br />
                <span className="convenient-span">
                    <img src={content.images[3]} alt="Weekend slots" />
                    <h5>{content.captions[2]}</h5>
                </span>
            </div>
            
        </div>
    );
}

export default Convenient;
