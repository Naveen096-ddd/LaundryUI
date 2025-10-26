import './loginpage.css';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import ima from './ima.png';
import im from './im.png';
import google from './google.png';
import apple from './apple.png';
import fb from './fb.png';
import 'bootstrap/dist/css/bootstrap.min.css';
import Nav from 'react-bootstrap/Nav';
import { Envelope } from 'react-bootstrap-icons';
import { ChatDots } from 'react-bootstrap-icons';
function Loginpage() {
  return (
    <div className="login">
        <Navbar expand="lg" className="bg-body-white">
            <Container>
            <Navbar.Brand href="#home" style={{fontSize:"35px",fontWeight:"bold"}}><img src={ima} style={{width:"40px",height:"40px",margin:"10px"}}/>laundryheap</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="me-auto">
                    <button className='butt1'>Place order</button>
                    <button className='butt2'><img src={im}/>Prices & Services</button>
                </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar><hr></hr>
        <div className="login1">
            <h1>Log in to continue</h1>
            <img src={google} />
            <img src={apple} />
            <img src={fb}/>
            <div className="para" style={{color:"black"}}>
                <p className='g'>Google</p>
                <p className='a'>Apple</p>
                <p className='f'>Facebook</p>
            </div>
            <button className='n-btn'><Envelope className="m-2"/>Continue with Email</button>
            <p className='n-p' style={{color:"black"}}>Don't have a Laundryheap account yet?</p>
            <h5 style={{color:"#32A9FE",fontWeight:"bold"}}>Sign up</h5>
        </div>
        <div className="ask">
        <div style={{ display: "flex", gap: "1px" }}>
            <p className='ra' style={{color:"black"}}>Rated Excellent</p>
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30"   class="bi bi-star-fill" viewBox="0 0 16 16" style={{backgroundColor:'#2FCCC0',borderRadius:"5px"}}>
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" fill="yellow"/>
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30"  class="bi bi-star-fill" viewBox="0 0 16 16" style={{backgroundColor:'#2FCCC0',borderRadius:"5px"}}>
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" fill="yellow"/>
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30"  class="bi bi-star-fill" viewBox="0 0 16 16" style={{backgroundColor:'#2FCCC0',borderRadius:"5px"}}>
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" fill="yellow"/>
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30"  class="bi bi-star-fill" viewBox="0 0 16 16" style={{backgroundColor:'#2FCCC0',borderRadius:"5px"}}>
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" fill="yellow"/>
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30"  class="bi bi-star-fill" viewBox="0 0 16 16" style={{backgroundColor:'#2FCCC0',borderRadius:"5px"}}>
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" fill="yellow"/>
                </svg>
            <p className='ra' style={{color:"black"}}>by 500,000+ Users</p>
            <button className='n-ask'><ChatDots className='m-2'/>Ask us a question</button>
            </div><hr></hr>
            <p style={{color:"black"}}>All rights reserved. © Laundryheap 2024. By visiting this page you agree to our privacy policy and terms and conditions.</p>
        </div><br></br>
    </div>
  );
}

export default Loginpage;