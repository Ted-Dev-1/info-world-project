import Home from "./pages/Home";
import Carddetails from "./pages/Carddetails";
import { useState } from "react";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";


function App() {


  // Theme function 

  const [theme, settheme] = useState(true)
  
  function setTheme(){
    document.body.classList.toggle('theme-1')
    settheme((icon)=>{
      if(icon === true){
          return false
      }else{
          return true
      }
    });
  }

  return(
    <div className='app'>
      <Navbar changeTheme={setTheme} origTheme={theme}/>
      <main>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home theme={theme}/>}/>
            <Route path="/country/:code" element={<Carddetails theme={theme}/>}/>
          </Routes>
        </BrowserRouter>
      </main>
      
    </div>
  );
}

export default App