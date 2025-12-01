import Home from "./Home/Home";
import Tournament from "./Tournament/Tournament";
import Aboutus from "./Aboutus/Aboutus";
import Glitchpop from "./Glitchpop/Glitchpop";
import { Routes, Route } from "react-router-dom";
// import Glitchpop from "./Glitchpop/Glitchpop";

export default function Pages() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tournaments" element={<Tournament />} />
            <Route path="/aboutus" element={<Aboutus />} />
            {/* <Route path="/glitchpop" element={<Glitchpop />} /> */}
        </Routes>
    );
}
