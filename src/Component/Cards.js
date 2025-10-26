import 'bootstrap/dist/css/bootstrap.min.css';
import './card.css'
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import image18 from '../images/image18.png';
import image19 from '../images/image19.png';
import image20 from '../images/image20.png';
const Cards = () => {
    return ( 
        <div className="cards" style={{backgroundColor:"#FFD06D"}}>
            <h1 className='meet'>Meet Laundryheap customers</h1>
            <CardGroup className='group' style={{}}>
                        <Card style={{}} className='card1'>
                         <Card.Img variant="top" src={image18}className='image1'/> 
                            <Card.Body style={{height:"50px"}} className='cardbody'>
                            <Card.Title className='title'><h1 style={{fontSize:"28px",textAlign:"left",fontWeight:"bold"}}>Daniel's story</h1></Card.Title>
                            <Card.Text className='text' style={{color:"black"}}>
                            <h4>SAVING TIME</h4>
                            <h4>REPEAT ORDERS</h4>
                            <h5>DOOR-2-DOOR DELIVERY</h5>
                            <p style={{color:"black"}}>Too busy for your clothing care needs? See how to cut the hassle and time in half with Laundryheap.</p>
                            <button className='n-btn2'>See more</button>
                            </Card.Text>
                            </Card.Body>
                        </Card>
                        <Card style={{}} className='card1'>
                            <Card.Img variant="top" src={image19} className='image1'/>
                            <Card.Body style={{height:"50px"}}>
                            <Card.Title><h1 style={{fontSize:"28px",textAlign:"left",fontWeight:"bold"}}>Angela’s Story</h1></Card.Title>
                            <Card.Text className='text' style={{color:"black"}}>
                                <h4>SIMPLE APP</h4>
                                <h4>TOP QUALITY</h4>
                                <h5 style={{width:"170px"}}>AFFORDABLE PRICES</h5>
                            <p style={{color:"black"}}>Check out how taking care of large amounts of laundry in a household with teenagers looks like</p>
                            <button className='a-btn2'>See more</button>
                            </Card.Text>
                            </Card.Body>
                        </Card>
                        <Card style={{}}className='card1'>
                            <Card.Img variant="top" src={image20} className='image1'/>
                            <Card.Body style={{height:"50px"}}>
                            <Card.Title><h1 style={{fontSize:"26px",textAlign:"left",fontWeight:"bold"}}>Sarah’s Story</h1></Card.Title>
                            <Card.Text className='text' style={{color:"black"}}>
                                <h4>QUICK BOOKING</h4>
                                <h4 style={{width:"160px"}}>NEXT-DAY DELIVERY</h4>
                                <h5 style={{width:"160px"}}>ORDER TRACKING</h5>
                            <p style={{color:"black"}}>No one likes having piles of laundry lying around. See how to solve that problem in no time.</p>
                            <button className='v-btn2'>See more</button>
                            </Card.Text>
                            </Card.Body>
                        </Card>
                    </CardGroup>
        </div>
     );
}
 
export default Cards;