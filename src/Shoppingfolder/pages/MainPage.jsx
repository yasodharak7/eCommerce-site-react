import { useState } from "react";
import Banner from "../components/Banner";
import Collections from "../components/Collections";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { Gents } from "../data";
import { Ladies } from "../data";
import WomenCollection from "../components/WomenCollection";
function MainPage() {
    const[gentsFashion, setGentsFashion]=useState(Gents);
    const[ladiesFashion, setLadiessFashion]=useState(Ladies);
    return ( 
        <div>
            <Header />
            <Banner />
             <Collections gentsFashion={gentsFashion}/>
             <WomenCollection ladiesFashion={ladiesFashion}/>
             <Footer />
        </div>
     );
}

export default MainPage;