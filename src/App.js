import './App.css';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import Home from './Screens/Home';
import Login from './Screens/Login';
import Signup from './Screens/Signup';
import MyOrder from './Screens/MyOrder';
import Navbar from './Components/Navbar';

import '../node_modules/bootstrap-dark-5/dist/css/bootstrap-dark.min.css';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js';
function App() {
  return (
    <>
      <Router>
        <div>
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route exact path="/menu" element={<Navbar />} />
            <Route exact path = "/login" element = {<Login/>} />
            <Route exact path = "/creatuser" element = {<Signup/>} />
            <Route exact path = "/myOrder" element = {<MyOrder/>} />
            <Route exact path="/createuser" element={<Signup />} />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
