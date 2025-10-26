
import 'bootstrap/dist/css/bootstrap.min.css';
import Quick from '../Component/Quick';
import Flexible from '../Component/Flexible';
import Pack from '../Component/Pack';
import Transparent from '../Component/Transparent';
import Convenient from '../Component/Convenient';
import Solution from '../Component/Solution';
import Cards from '../Component/Cards';
import Pickup from '../Component/Pickup';
import Laundryheap from '../Component/Laundryheap';
import Header from '../Header';
import Footer from '../Footer';
import Cards1 from '../Cards1'
const Howitworks = () => {
    return ( 
        <div className="howit">
            <Header/>
            <Quick/>
            <Flexible/><br></br><hr></hr>
            <Pack/><br></br><hr></hr>
            <Transparent/><br></br><hr></hr>
            <Convenient/><br></br><hr></hr>
            <Solution/>
            <Cards/>
            <Pickup/><br></br>
            <Cards1/>
            <Footer/>
        </div>
     );
}
 
export default Howitworks;