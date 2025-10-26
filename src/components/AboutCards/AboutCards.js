import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import about3 from '../../assets/about3.png';
import about2 from '../../assets/about2.png';
import about4 from '../../assets/about4.png';
import about5 from '../../assets/about5.png';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';

const AboutCards = () => {
  return (
    <div className="container my-4">
      <Row>
        <Col xs={6} sm={3} md={3} lg={3}>
          <Card>
            <Card.Img variant="top" src={about3} alt="About 3" style={{ width: '70px', height: '70px' }} />
          </Card>
        </Col>
        <Col xs={6} sm={3} md={3} lg={3}>
          <Card>
            <Card.Img variant="top" src={about2} alt="About 2" style={{ width: '70px', height: '70px' }} />
          </Card>
        </Col>
        <Col xs={6} sm={3} md={3} lg={3}>
          <Card>
            <Card.Img variant="top" src={about4} alt="About 4" style={{ width: '70px', height: '70px' }} />
          </Card>
        </Col>
        <Col xs={6} sm={3} md={3} lg={3}>
          <Card>
            <Card.Img variant="top" src={about5} alt="About 5" style={{ width: '70px', height: '70px' }} />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AboutCards;
