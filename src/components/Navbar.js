//import { useState } from "react"
//import moon from "../assets/icons8-moon-50.png"
import moon from "../assets/dmoon.png"
import sun from "../assets/icons8-sun-50.png"
function Navbar(props){
    /*const [theme, settheme] = useState(true)

    function setTheme(){
        document.body.classList.toggle('theme-1')
        settheme((icon)=>{
            if(icon === true){
                return false
            }else{
                return true
            }
        });
    }*/

    let icon = props.origTheme === true ? moon : sun;
    let ioconText = props.origTheme === true ? "Dark Mode" : "Light Mode";

    return(
        <div className="navbar">
            <div className="nav">
                <h2 onClick={()=> window.location.reload()}>Where in the world?</h2>
                <div className="theme">
                    <img src={icon} onClick={props.changeTheme} className="icon" alt="moon/sun icon"/>
                    <h3>{ioconText}</h3>
                </div>
            </div>
        </div>
    )
}

export default Navbar