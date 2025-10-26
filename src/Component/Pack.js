import React, { useState} from 'react';
import './pack.css';
import image4 from '../images/image4.png';
import image5 from '../images/image5.png';
import image6 from '../images/image6.png';
const Pack = () => {
    const [content, setContent] = useState({
        title: '2. Pack your laundry',
        description: 'Pack your items in a disposable bag. Use one bag per service. Our driver will transfer them to reusable Laundryheap bags which you can keep for your next order.',
        images: [image4, image5, image6],
        captions: ['Pack one bag per service', 'No need to count or weigh your items']
    });
    return ( 
        <div className="pack">
            <div className="pack2">
                <img src={content.images[0]} alt="Main" />
            </div>
            <div className="pack1">
                <h4 className='q'>QUICK & EASY</h4>
                <h1 className="pack-sche" style={{color:"black"}}>{content.title}</h1>
                <p className="pack-plan" style={{color:"black"}}>{content.description}</p>
                <span className="pack-span">
                    <img src={content.images[1]} alt="Book online" />
                    <h5>{content.captions[0]}</h5>
                </span><br />
                <span className="pack-span">
                    <img src={content.images[2]} alt="Weekend slots" />
                    <h5>{content.captions[1]}</h5>
                </span>
            </div>
            
        </div>
    );
}

export default Pack;
