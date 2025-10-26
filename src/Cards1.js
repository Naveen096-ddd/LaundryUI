import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import imageSrcCopy27 from './image copy 27.png';
import imageSrcCopy28 from './image copy 28.png';
import { ArrowUpRight } from 'react-bootstrap-icons';

function GroupExample() {
  return (
    <div>
      <h4 style={{ textAlign: 'left', marginLeft: '40px' }}>Get the most out of Laundryheap</h4>
      <CardGroup style={{ padding: '10px', gap: '30px', marginBottom: '20px' }}>
        <Card style={{ border: 'none', position: 'relative' }}>
          <div style={{ position: 'relative' }}>
            <Card.Img variant="top" src={imageSrcCopy27} />
            <button style={{ position: 'absolute', bottom: '20px', left: '20px', backgroundColor: 'white', border: 'none',borderRadius:'5px', color: 'black',height:'40px',width:'160px' }}> <b className='arr'><ArrowUpRight color='#51B2F5' fontWeight={'bold'}/>Send a gift card</b></button>
          </div>
          <Card.Body>
            <Card.Title></Card.Title>
            <Card.Text style={{color:"black",fontSize:"18px",textAlign:"left"}}>
              Satisfied with our service? Send a gift card to someone you love.
            </Card.Text>
          </Card.Body>
        </Card>
        <Card style={{ border: 'none', position: 'relative' }}>
          <div style={{ position: 'relative' }}>
            <Card.Img variant="top" src={imageSrcCopy28} />
            <button style={{ position: 'absolute', bottom: '20px', left: '20px', backgroundColor: 'white', border: 'none',borderRadius:'5px', color: 'black',height:'40px',width:'220px' }}> <b  className='arr'><ArrowUpRight color='#51B2F5' fontWeight={'bold'}/>Refer a friend and earn</b></button>
          </div>
          <Card.Body>
            <Card.Title></Card.Title>
            <Card.Text style={{color:"black",fontSize:"18px"}}>
              Want to get a discount code? Refer friends and earn.
            </Card.Text>
          </Card.Body>
        </Card>
      </CardGroup>
    </div>
  );
}

export default GroupExample;
