import Accordion from 'react-bootstrap/Accordion';
import Container from 'react-bootstrap/Container';
import Col from 'react-bootstrap/Col';

function BasicExample() {
  return (
    <Container>
      <h3 className='Squestions'>DO YOU HAVE QUESTIONS?</h3>
      <Col xs={12} md={8} lg={6} style={{ width: '100%' }}>
        <Accordion defaultActiveKey="0" className='Saccordion' style={{ border: 'none' }}>
          <Accordion.Item eventKey="0">
            <Accordion.Header style={{ backgroundColor: 'transparent', color: '#333', borderBottom: 'none' }}>Do you wash my clothes together with other people's clothes?</Accordion.Header>
            <Accordion.Body>
              Absolutely not. Each order is washed separately so no need to worry about that. Your clothes are safe with us!
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="1">
            <Accordion.Header style={{ backgroundColor: 'transparent', color: '#333', borderBottom: 'none' }}>Where do you clean my clothes?</Accordion.Header>
            <Accordion.Body>
              After your items are collected by our driver, they are taken to one of our trusted partner facilities to ensure your items are treated with the utmost care. We take pride in supporting local businesses and minimizing the carbon emissions from transport.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="2">
            <Accordion.Header style={{ backgroundColor: 'transparent', color: '#333', borderBottom: 'none' }}>What is the turnaround time?</Accordion.Header>
            <Accordion.Body>
              You will be happy to know that last month we have delivered 98.7% of all standard laundry and dry cleaning within 48 hours.
            </Accordion.Body>
          </Accordion.Item>
          <Accordion.Item eventKey="3">
            <Accordion.Header style={{ backgroundColor: 'transparent', color: '', borderBottom: 'none' }}>What if I'm not at home during collection or delivery?</Accordion.Header>
            <Accordion.Body>
              Not a problem. If you won't be at home during delivery, you can use our mobile app to simply reschedule or instruct the driver to leave your items in a safe place or at a reception if you have one. You can also always contact our Customer support team to get help.
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </Col><br /><br />
      <h5 style={{ textAlign:'center', color:'#57BFF9' }}>Visit our help centre</h5>
    </Container>
  );
}

export default BasicExample;
