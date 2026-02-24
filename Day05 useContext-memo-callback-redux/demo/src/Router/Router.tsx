import { Link, Route, Routes } from "react-router-dom";
import About from "../components/Pages/About";
import Login from "../components/Pages/Login";
import Contact from "../components/Pages/Contact";

const RouterComponent = () => {
  return (
    <div>
      <Link to="/home">Home</Link>
      <hr />
      <Link to="/about">About</Link>
  
      <hr />
      <Link to="/contact">Contact</Link>
      <hr />
      <Routes>
        <Route path="/contact" element={<Contact></Contact>}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/home"></Route>
      </Routes>
    </div>
  );
};

export default RouterComponent;
