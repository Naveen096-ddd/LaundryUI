import './solution.css'
import image14 from '../images/image14.png';
import image15 from '../images/image15.png';
import image16 from '../images/image16.png';
import image17 from '../images/image17.png';
import React, { useState } from 'react';
const Solution =()=>{
    const [content] = useState({
        description: 'Plan your day with ease. Choose a collection and delivery time at your convenience.',
        images: [image14, image15, image16,image17],
        captions: ['Zero-emission delivery vehicles', 'Efficient water use','Trustworthy local cleaners']
    });
    return(
           <div className="solution">
            <div className="solution1">
                <h1 className="plan1">{content.description}</h1>
                <span className="span1">
                    <img src={content.images[1]} alt="Book online" />
                    <h5>{content.captions[0]}</h5>
                </span><br />
                <span className="span1">
                    <img src={content.images[2]} alt="Weekend slots" />
                    <h5>{content.captions[1]}</h5>
                </span><br/>
                <span className="span1">
                    <img src={content.images[3]} alt="Weekend slots" />
                    <h5>{content.captions[2]}</h5>
                </span><br/>
                <button type='button' className='btn1'>About us</button>
            </div>
            <div className="solution2">
                <img src={content.images[0]} alt="Main" />
            </div><br></br>
        </div>
    );
}
export default Solution;