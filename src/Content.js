import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import imageSrc from './images.png';
import Button from 'react-bootstrap/Button';
import './LaundryService.css'; 
import Collect from './Collect';
import Heading from './Heading';
import Heading1 from './Heading1';
import Heading2 from './Heading2';
import Heading3 from './Heading3';
//import Compare from './Compare';
import Rated from './Rated';
import Pick from './Pick';
import Booking from './Booking';
import Teamsection from './Teamsection';
import  Accordion  from './Accordion';
import Cards1 from './Cards1';
import Footer from './Footer';
import Animates from './Animates';
import image0 from './images/image0.png';
import Cards2 from './Cards2';
const Content = () => {
  return (
    <div className="laundry-service-container">
      <div className="landing-wrapper">
        <div className="row content-wrapper">
          <div className="col-md-6 d-flex flex-column align-items-start justify-content-center order-2 order-md-1 mt-3 mt-md-0">
            <div className="content" style={{textAlign:"left",marginTop:"30px",marginLeft:"10px"}}>
              <h1 className="page-title">
                <span id="pageTitleContainer" className="font-normal-size ">Laundry &amp; Dry Cleaning with 48h Delivery</span>
                <br />
                <Animates/>
              </h1>
              <div className="mt-4 mt-md-5">
                <Button
                  variant="light"
                  className="w-100 text-left mb-3 mb-md-4 button-light"
                  style={{ height: '170px',textAlign:"left",fontSize:"18px" }}
                >
                  Schedule your collection in <b style={{fontWeight:"bold"}}>Singapore</b> Change <br /><br />
                  <Button
                    variant="primary"
                    className="w-100 button-primary"
                    style={{ height: '60px',fontWeight:"bold" }}
                  >
                    <img src={image0} style={{marginRight:"5px"}}/>Schedule your pickup
                  </Button>
                </Button>
              </div>
            </div>
          </div>
          <div className="col-md-6 d-flex align-items-end justify-content-center justify-content-md-end order-1 order-md-2">
            <div className="img-container">
              <img src={imageSrc} alt="Laundry and dry cleaning" className="image d-none d-md-block" />
            </div>
          </div>
        </div>
      </div>
      <div className="service">
      <div class="container">
    <div class="row">
        <div class="col-md-5">
            <div class="p-1" style={{color:'white'}}>
            <h1 style={{color:'#FECF6E'}}>Ranked #1 by customers</h1>
        <p style={{fontSize:'18px'}}>in categories Dry cleaner, Laundry service and Laundrette</p>
            </div>
        </div>
        <div class="col-md-3 offset-md-3">
            <div class="p-1">
            <div style={{ display: "flex", gap: "1px",marginTop:"10px" }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="30"  class="bi bi-star-fill" viewBox="0 0 16 16" style={{backgroundColor:'#2FCCC0'}}>
            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" fill="yellow"/>
            </svg> 
            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="30"  class="bi bi-star-fill" viewBox="0 0 16 16" style={{backgroundColor:'#2FCCC0'}}>
            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" fill="yellow"/>
            </svg> 
            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="30"  class="bi bi-star-fill" viewBox="0 0 16 16" style={{backgroundColor:'#2FCCC0'}}>
            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" fill="yellow"/>
            </svg> 
            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="30"  class="bi bi-star-fill" viewBox="0 0 16 16" style={{backgroundColor:'#2FCCC0'}}>
            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" fill="yellow"/>
            </svg> 
            <svg xmlns="http://www.w3.org/2000/svg" width="50" height="30"  class="bi bi-star-fill" viewBox="0 0 16 16" style={{backgroundColor:'#2FCCC0'}}>
            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" fill="yellow"/>
            </svg> </div>
            <p style={{textAlign:'left',color:'#34A5F1'}}>Read more reviews</p>
            </div>
        </div>
    </div>
</div>
</div> 
<Collect/><br />
<Heading/>
<div style={{ marginBottom: '25px', marginTop: '30px' }}>
  <hr style={{ margin: '0 auto', width: '90%' }} />
</div><br />
<Heading1/>
<div style={{ marginBottom: '35px', marginTop: '40px' }}>
  <hr style={{ margin: '0 auto', width: '90%' }} />
</div><br />
<Heading2/><br />
{/* <Cards2/> */}
<Rated/>
<Pick/>
<Booking/>
<Teamsection/><br />
<Heading3/> <br /><hr />
 <Accordion/><br />
 <Booking/><br />
 <Cards1/> 
  <div style={{ marginBottom: '35px', marginTop: '40px' }}>
  <hr style={{ margin: '0 auto', width: '90%' }} />
</div>
<Footer/>
    </div>
  );
};

export default Content;
