import React from "react";
import Rubik from '../assets/images/Cast.jpg';
import "./navbar.css";
import Input_ from "postcss/lib/input";

export default function Navbar() {
    return(
        <>
        <nav>
            
            <div className="nav-main">
                <img src={Rubik} alt="Costs"></img>
            </div>

            <div className="search">
                <input className="campo"></input>
            </div>    
            
        </nav>
        


        </>

    

    ); 

}
  