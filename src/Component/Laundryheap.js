import './laundryheap.css'
import image22 from '../images/image22.png';
import image23 from '../images/image23.png'
const Laundryheap = () => {
    return ( 
        <div className="laundry">
            <h1 className='n-get'>Get the most out of Laundryheap</h1>
            <div className="image-container" >
                <div className="image-box">
                    <img src={image22} alt="Image 1" className="image"/>
                    <button className="image-button">Send a gift card</button>
                </div>
                <div className="image-box">
                    <img src={image23} alt="Image 2" className="image"/>
                    <button className="image-button">Send a gift card</button>
                </div>
            </div>
            <div className="n-para" style={{display:"flex"}}>
                <p className='n-s'>Satisfied with our service? Send a gift card to someone you love.</p>
                <p className='n-p'>Want to get a discount code? Refer friends and earn.</p>
            </div>
        </div>
     );
}
 
export default Laundryheap;