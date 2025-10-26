import Aboutus from './components/Aboutus/Aboutus';
import Aboutimg from './components/Aboutimg/Aboutimg';
import AboutCards from'./components/AboutCards/AboutCards';
import Aboutpic from './components/Aboutpic/Aboutpic';
import Aboutdiv from './components/Aboutdiv/Aboutdiv';
import Aboutlast from './components/Aboutlast/Aboutlast';
import QuoteSection from './components/QuoteSection/QuoteSection';
import QualitySection from './components/QualitySection/QualitySection';
import Pickup from './Component/Pickup';
import Laundryheap from './Component/Laundryheap';
import Header from './Header';
import Footer from './Footer';
import TeamSection from './Teamsection';
import Cards1 from './Cards1';
const Aboutll = () => {
    return ( 
        <div className="aboutll">
            <Header/>
            <Aboutus/>
            {/* <AboutCards/> */}
            <Aboutpic/>
            <QuoteSection/>
            <TeamSection/>
            <Aboutimg/>
            <QualitySection/>
            <Aboutdiv/>
            <Aboutlast/>
            <Pickup/><br></br>
            <Cards1/>
            <Footer/>
        </div>
     );
}
 
export default Aboutll;