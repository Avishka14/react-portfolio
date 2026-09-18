import React from "react";
import GridBackground from "../components/GridBackground/GridBackground";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import Introduction from "../components/introduction/Introduction";

function Home() {
  return (
    <>
     <GridBackground>
      <Header />

      <Introduction/>

       <Footer/>  
     </GridBackground>
    </>
  );
}

export default Home;
