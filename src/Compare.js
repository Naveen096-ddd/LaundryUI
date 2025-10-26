import React from 'react';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col } from 'react-bootstrap';

function Compare() {
  return (  
      <Container fluid className='Scompare'>
      <h2 style={{textAlign: 'center', marginBottom: '30px', padding: '60px', color: 'white'}}>
        Compare our services
      </h2>
        <style jsx>
          {`
            .compare-row {
              display: flex;
              flex-wrap: nowrap;
              overflow-x: auto;
              position: relative;
            }

            .compare-col {
              flex: 0 0 auto;
              width: 90%;
              margin-right: 10px;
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
        <Row className="compare-row">
          {Array.from({ length: 6 }).map((_, idx) => (
            <Col key={idx} className="compare-col">
              <Card>
                <Card.Img variant="top" src={`https://via.placeholder.com/150?text=Image+${idx + 1}`} />
                <Card.Body>
                  <Card.Title>Card title {idx + 1}</Card.Title>
                  <Card.Text>
                    This is card {idx + 1} with supporting text below as a natural lead-in
                    to additional content. This content is a little bit longer.
                  </Card.Text>
                </Card.Body>
                <Card.Footer>
                  <small className="text-muted">Last updated 3 mins ago</small>
                </Card.Footer>
              </Card>
            </Col>
          ))}
        </Row>
        <h2 style={{textAlign: 'center', marginBottom: '30px', padding: '60px', color: 'white'}}>
          Our minimum order value is $40. <br />*In most locations.
        </h2>
        <div style={{textAlign: 'center'}}>
          <button>
            Have a question about our services and prices?<br />
            Ask our team! <br />
            <button>Start chat</button>
          </button>
        </div>
    
      </Container>
  );
}

export default Compare;
