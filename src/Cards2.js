import React from 'react';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col } from 'react-bootstrap';
import imageSrcCopy35 from './image copy 35.png';
import imageSrcCopy36 from './image copy 36.png';
import imageSrcCopy37 from './image copy 37.png';
import imageSrcCopy38 from './image copy 38.png';
import imageSrcCopy39 from './image copy 39.png';
import imageSrcCopy40 from './image copy 40.png';
 
function Cards2() {
 
  const cardContents = [
    {
      text: "<br/><br/><br/>What is included <br /> <br/> Typically included items <br /><br /> Service time <br /><br /> Pricing <br /><br /> Delivery <br /><br /> Items returned <br /><br /> Eco friendly",
    },
    {
      title: "WASH + TUMBLE-DRY",
      text: "<br/><span style='color: black;'>Shirts, t-shirts, suits, trousers and bedsheets.<br/><br/>48h <br/><br/> Price per Weight <br/><br/><span style='color:#BABCBF';>Price per item</span> from $34.90 / 6kg</span> <br/><br/><span style='color: blue;',textalign:'center';>See price list</span><br/> <br/><span style='color: black;'> FREE <br/><br/> <img src='https://prod-cdn.laundryheap.com/assets/service_comparison/bag-cccb5c740befcbb36d1b7a7b20cd0cd54bb162bd77f9d419d1df473733252a5d.svg' alt='Your Alt Text'/> <br/><br/> IN A LAUNDRYHEAP BAG <br/><img src='https://prod-cdn.laundryheap.com/assets/service_comparison/eco-fe07d4fe9dd7288b9c20df6efaacf6c088f0eec1a90be3182870855d2784baa8.svg'/> </span>",
      image: imageSrcCopy35,
      button: {
        color: 'blue',
        text: 'Book Now'
      }
    },
    {
      title: "WASH/DRY CLEANING + IRONING",
      text: "<br/><span style='color: black;'>Shirts, t-shirts, suits, trousers and bedsheets.<br/><br/>48h <br/><br/> Price per Weight <br/><br/><span style='color:#BABCBF';>Price per item</span> from $2.90 / 6kg</span> <br/><br/><span style='color: blue;',textalign:'center';>See price list</span><br/> <br/><span style='color: black;'> FREE <br/><br/> <img src='https://prod-cdn.laundryheap.com/assets/service_comparison/hanger-7d143081dde4c1a20d8870880d2113302f8b728156823958351089adda01c41b.svg' alt='Your Alt Text'/> <br/><br/> ON HANGERS <br/><br/><img src='https://prod-cdn.laundryheap.com/assets/service_comparison/eco-fe07d4fe9dd7288b9c20df6efaacf6c088f0eec1a90be3182870855d2784baa8.svg'/></span>",
      image: imageSrcCopy36,
      button: {
        color: 'blue',
        text: 'Book Now'
      }
    },
    {
      title: "IRONING",
      text: "<br/><span style='color: black;'>Shirts, t-shirts and bedsheets.<br/><br/>48h <br/><br/> Price per Weight <br/><br/><span style='color:#BABCBF';>Price per item</span> from $3.50 / 6kg</span> <br/><br/><span style='color: blue;',textalign:'center';>See price list</span><br/> <br/><span style='color: black;'> FREE <br/><br/> <img src='https://prod-cdn.laundryheap.com/assets/service_comparison/hanger-7d143081dde4c1a20d8870880d2113302f8b728156823958351089adda01c41b.svg' alt='Your Alt Text'/> <br/><br/> ON HANGERS <br/><br/><br/><br/><img src='https://prod-cdn.laundryheap.com/assets/service_comparison/eco-fe07d4fe9dd7288b9c20df6efaacf6c088f0eec1a90be3182870855d2784baa8.svg'/> </span>",
      image: imageSrcCopy37,
      button: {
        color: 'blue',
        text: 'Book Now'
      }
    },
    {
      title: "CUSTOM CLEANING",
      text: "<br/><span style='color: black;'>Duvets, pillows and blankets.<br/><br/>up to 3days <br/><br/> Price per Weight <br/><br/><span style='color:#BABCBF';>Price per item</span> from $15 / 6kg</span> <br/><br/><span style='color: blue;',textalign:'center';>See price list</span><br/> <br/><span style='color: black;'> FREE <br/><br/> <img src='https://prod-cdn.laundryheap.com/assets/service_comparison/bag-cccb5c740befcbb36d1b7a7b20cd0cd54bb162bd77f9d419d1df473733252a5d.svg' alt='Your Alt Text'/> <br/><br/> IN A LAUNDRYHEAP BAG <br/><br/><img src='https://prod-cdn.laundryheap.com/assets/service_comparison/eco-fe07d4fe9dd7288b9c20df6efaacf6c088f0eec1a90be3182870855d2784baa8.svg'/></span>",
      image: imageSrcCopy38,
      button: {
        color: 'blue',
        text: 'Book Now'
      }
    },
    {
      title: "CUSTOM CLEANING",
      text: "<br/><span style='color: black;'>Day or night/blackout curtains.<br/><br/>Up to 7days <br/><br/> Price per Weight <br/><br/><span style='color:#BABCBF';>Price per item</span> from $9 / 6kg</span> <br/><br/><span style='color: blue;'>See price list</span><br/> <br/><span style='color: black;'> FREE <br/><br/> <img src='https://prod-cdn.laundryheap.com/assets/service_comparison/bag-cccb5c740befcbb36d1b7a7b20cd0cd54bb162bd77f9d419d1df473733252a5d.svg' alt='Your Alt Text'/> <br/><br/> IN A LAUNDRYHEAP BAG <br/><br/><img src='https://prod-cdn.laundryheap.com/assets/service_comparison/eco-fe07d4fe9dd7288b9c20df6efaacf6c088f0eec1a90be3182870855d2784baa8.svg'/></span>",
      image: imageSrcCopy39,
      button: {
        color: 'blue',
        text: 'Book Now'
      }
    }
  ];
 
  return (  
    <Container fluid className='Scompare'>
      <h2 style={{textAlign: 'center', marginBottom: '30px', padding: '60px', color: 'white'}}>
        Compare our services
      </h2>
      <style jsx>
        {`
          .compare-row {
            display: flex;
            flex-wrap: wrap;
            position: relative;
          }
 
          .compare-col {
            flex: 0 0 auto;
            width: 90%;
            margin-right: 0px;
            position: sticky;
            top: 0;
            z-index: 1;
          }
 
          @media (min-width: 576px) {
            .compare-col {
              width: 30%;
            }
          }
 
          @media (min-width: 992px) {
            .compare-col {
              width: 15%;
            }
          }
        `}
      </style>
      <Row className="compare-row" style={{marginLeft:'40px'}}>
        {cardContents.map((content, idx) => (
          <Col key={idx} className="compare-col">
            <Card style={{height:"900px", gap:'0px'}}>
              <Card.Img variant="top" src={content.image} style={{width: '40%', maxHeight: '200px', backgroundColor:'#F3F3F3', margin: '0 auto',marginTop:'20px' }} />
              <Card.Body>
                <Card.Title style={{fontSize:'15px'}}>{content.title}</Card.Title>
                <Card.Text style={{color:'black', fontSize:'18px', textAlign: 'left', color:'blue'}}>
                  <div dangerouslySetInnerHTML={{ __html: content.text }} />
                </Card.Text>
                <Card.Text style={{color:'black', fontSize:'18px', textAlign: 'left'}}>
                  {content.imageName}
                </Card.Text>
              </Card.Body>
              {content.button && (
                <Card.Footer>
                  <button style={{ color: 'white',backgroundColor:'#32A9FE',border:'none',borderRadius:'10px',width:'150px',height:'50px' }}>{content.button.text}</button>
                </Card.Footer>
              )}
            </Card>
          </Col>
        ))}
      </Row>
      <h2 style={{textAlign: 'center', marginBottom: '30px', padding: '60px', color: 'white',fontSize:'40px'}}>
        Our minimum order value is $40. <br />*In most locations.
      </h2>
     
      <div style={{ textAlign: 'center' }}>
  <button style={{ backgroundColor: '#93ECE5', width: '650px', height: '150px', textAlign: 'left', borderRadius: '5px', border: 'none', position: 'relative' }}>
    <img src={imageSrcCopy40} alt="" style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)' }} />
    <div style={{ padding: '20px' }}>
      <p style={{ color: 'black', fontSize: '20px' }}>Have a question about our services and prices?</p>
      <p style={{ color: 'black', fontSize: '20px' }}>Ask our team!</p>
    </div>
    <button style={{ position: 'absolute', bottom: '20px', left: '20px', border: 'none', borderRadius: '5px', width: '130px' }}>Start chat</button>
  </button>
</div>
    </Container>
  );
}
 
export default Cards2;