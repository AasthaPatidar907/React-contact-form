import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Homepage/homepage";
import Contact from "./pages/Contactpage/contactpage";
import Login from "./pages/Loginpage/login";
import Register from "./pages/Registerpage/registerpage";
import About from "./pages/Contactpage/Aboutpage/about";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/about' element={<About/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;