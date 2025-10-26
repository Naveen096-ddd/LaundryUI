import React, { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import './App.css'; 
import Content from './Content';
import {Link} from 'react-router-dom';
function TopNav() {
  const [isTop, setIsTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY < 50;
      if (scrolled !== isTop) {
        setIsTop(scrolled);
      }
    };

    document.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('scroll', handleScroll);
    };
  }, [isTop]);

  return (
    <div>
      {/* style={{position:"sticky",top:"0px",zIndex: "1000",backgroundColor:"#0890F1"}} */}
      <Navbar collapseOnSelect expand="lg" className={isTop ? 'navbar-dark fixed-top' : 'navbar-light fixed-top'} style={{ backgroundColor: isTop ? '#0890F1' : 'white' }}>
        <Container>
          <Navbar.Brand href="#" style={{ color: isTop ? 'white' : 'black', fontSize: '30px', fontFamily: '-moz-initial', }}>
            <Link to="/TopNav" style={{color: isTop ? 'white' : 'black',textDecoration:"none"}}><svg xmlns="http://www.w3.org/2000/svg" width="35" height="40" viewBox="0 0 32 32" fill="#FFD06D">
              <path d="M1.87927 3.50891C0.742539 4.3123 0.065918 5.62262 0.065918 7.02057V15.9498C0.065918 17.9088 1.04509 19.7364 2.6714 20.8128L13.0621 27.6902C14.484 28.6314 16.3258 28.6314 17.7477 27.6902L28.1384 20.8128C29.7647 19.7364 30.7439 17.9088 30.7439 15.9498V7.02057C30.7439 5.62262 30.0672 4.3123 28.9305 3.50891L26.27 1.62854C24.6761 0.502087 22.5265 0.605744 21.0469 1.88039L18.1776 4.35243C16.5816 5.72744 14.2282 5.72744 12.6322 4.35243L9.76283 1.88039C8.28331 0.605742 6.13364 0.502088 4.53981 1.62854L1.87927 3.50891Z" />
            </svg> laundryheap</Link>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav" />
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#" style={{ color: isTop ? 'white' : 'black', marginRight: '20px', fontSize: '18px' }}><Link to="/Howitworks" style={{color: isTop ? 'white' : 'black',textDecoration:"none"}}>How it works</Link></Nav.Link>
              <Nav.Link href="#pricing" style={{ color: isTop ? 'white' : 'black', marginRight: '20px', fontSize: '18px' }}><Link to="/Prices" style={{color: isTop ? 'white' : 'black',textDecoration:"none"}}>Prices & Services</Link></Nav.Link>
              <Nav.Link href="#pricing" style={{ color: isTop ? 'white' : 'black', marginRight: '20px', fontSize: '18px' }}><Link to="/About" style={{color: isTop ? 'white' : 'black',textDecoration:"none"}}>About us</Link></Nav.Link>
              <Nav.Link href="#pricing" style={{ color: isTop ? 'white' : 'black', marginRight: '20px', fontSize: '18px' }}>FAQ</Nav.Link>
            </Nav>
            <Nav>
              <Nav.Link href="#deets" style={{ color: isTop ? 'white' : 'black', marginRight: '20px', fontSize: '18px' }}><Link to="/login" style={{color: isTop ? 'white' : 'black',textDecoration:"none"}}>Log in</Link></Nav.Link>
              <Button variant={isTop ? "light" : "dark"} style={{ height: '40px' }}><b>Book now</b></Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Content/>
    </div>
  );
}

export default TopNav;
