import "./App.css";
import React, { useEffect } from 'react';
import { BrowserRouter } from "react-router-dom";
import Pages from "./pages/pages";
import 'aos/dist/aos.css';  
import AOS from 'aos';       

function App() {
    useEffect(() => {
        AOS.init({
          duration: 1000,  // Duration of animation
          easing: 'ease-in-out',  // Easing function
          once: true,  // Animation only happens once
        });
      }, []);
    return (
        <>
            <BrowserRouter>
                <Pages></Pages>
            </BrowserRouter>
        </>
    );
}
export default App;
