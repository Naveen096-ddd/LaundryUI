import React, { useState } from 'react';
import imageSrcCopy12 from './image copy 12.png';
import imageSrcCopy13 from './image copy 13.png';
import imageSrcCopy14 from './image copy 14.png';
import imageSrcCopy15 from './image copy 15.png';


const Pickup = () => {
    const [content] = useState({
        title: 'Reinventing the future of laundry and dry cleaning',
        description: 'Enter your address and schedule a collection today',
    });

    return (
        <div className="pickup" style={{ backgroundColor: "#2FCCC0", display: 'flex', width: '100%', height: '600px' }}>
            <style jsx>
                {`
                    .pickup1 {
                        font-family: FoundersGrotesk, sans-serif;
                        text-align: left;
                        margin-left: 50px;
                        margin-right: 30px;
                        padding-top: 30px;
                    }
                    
                    .sche11 {
                        padding-top: 100px;
                        margin-right: 150px;
                        font-size: 35px;
                        color: #202B93;
                        font-weight: bold;
                        font-family:arial;
                        margin-left:110px
                    }
                    .sche12{
                        margin-left:110px;
                    }
                    
                    .plan11 {
                        font-size: 18px;
                        padding-bottom: 10px;
                        color: #202B93;
                    }
                    
                    .pickup2 img {
                        padding-top: 80px;
                        width: 550px;
                        height: 600px;
                        margin-left: 50px;
                        float: left;
                        margin-right: 80px;
                    }
                    
                    .btn3 {
                        width: 230px;
                        height: 50px;
                        background-color: white;
                        color: black;
                        font-weight: bold;
                        border-radius: 10px;
                        border: none;
                    }
                    
                    @media (max-width: 768px) {
                        .pickup {
                            flex-direction: column;
                            align-items: center;
                            height: 800px;
                        }
                        
                        .pickup1 {
                            margin-left: 0px;
                            margin-right: 30px;
                            text-align: left;
                        }
                        
                        .sche11 {
                            padding-top: 10px;
                            margin-right: 0;
                            font-size: 24px;
                            margin-right:30px;
                            margin-left:30px;
                        }
                        .sche12{
                            margin-left:30px;
                        }
                        .plan11 {
                            font-size: 14px;
                        }
                        
                        .pickup2 img {
                            width: 250px;
                            height: auto;
                            margin-left: 0;
                            margin-right: 0;
                            padding-top: 20px;
                        }
                        
                        .btn3 {
                            width: 230px;
                            height: 40px;
                        }
                    
                    }
                `}
            </style>
            <div className="pickup2">
                <img src={imageSrcCopy12} alt="Main" />
            </div>
            <div className="pickup1">
                <h1 className="sche11">{content.title}</h1><br />
                <div className="sche12">
                <img src={imageSrcCopy13} style={{ marginRight: "4px" }} /> Zero-emission delivery vehicles <br /><br />
                <img src={imageSrcCopy14} style={{ marginRight: "4px" }} /> Efficient water use <br /><br />
                <img src={imageSrcCopy15} style={{ marginRight: "4px" }} /> Trustworthy local cleaners <br /><br />
                <button className='btn3'><img src="" style={{ marginRight: "4px" }} />About us</button>
                </div>
            </div>
        </div>
    );
}

export default Pickup;
