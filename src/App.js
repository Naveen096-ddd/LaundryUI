import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter,Route,Routes} from 'react-router-dom';
import Howitworks from './Component/Howitworks';
import TopNav from './TopNav'
import Pricesl from './Pricesl';
import Aboutll from './Aboutll';
import Loginpage from './Login/Loginpage';
function App() {
  const routes = [
    { path: '/', element: <TopNav/> },
    { path: '/TopNav', element: <TopNav/> },
    { path: '/Howitworks', element: <Howitworks/> },
    { path: '/Prices', element: <Pricesl/> },
    { path: '/About', element: <Aboutll/> },
    { path: '/login', element: <Loginpage/> },
  ];
  return (
    <BrowserRouter>
      <div className='App'>
        <Routes>
          {routes.map((route, index) => (
            <Route key={index} path={route.path} element={route.element} />
          ))}
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
