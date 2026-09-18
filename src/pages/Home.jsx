import React from "react";
import GridBackground from "../components/GridBackground/GridBackground";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import Introduction from "../components/introduction/Introduction";
import About from "../components/About/About";

function Home() {
  return (
    <>
     <GridBackground>
      <Header />

      <Introduction/>
      <About/>

       <Footer/>  
     </GridBackground>
    </>
  );
}

export default Home;
