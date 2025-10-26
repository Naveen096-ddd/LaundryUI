import './quick.css';
import image0 from '../images/image0.png';
const Quick = () => {
    return ( 
        <div className="page" style={{marginTop:"70px"}}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1240 320">
                <path fill="#EDFAFF" fill-opacity="1" d="M0,96L120,112C240,128,480,160,720,154.7C960,149,1200,107,1320,85.3L1440,64L1440,0L1320,0C1200,0,960,0,720,0C480,0,240,0,120,0L0,0Z"></path>
            </svg>
            <div className="content-n">
                <h1>Quick. Clean. Fresh.</h1>
                <p>Your laundry delivered in 48h</p>
                <button className='btn3'><img src={image0} style={{marginRight:"3px"}}/>Schedule your pickup</button>
            </div>
        </div>
     );
}
 
export default Quick;