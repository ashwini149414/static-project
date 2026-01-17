// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import Navbar from "./Components/Navbar"
// import MedicineHeader from "./Components/MedicineHeader";
// import BodyPartsCards from "./cards/BodyPartsCards";
// import Cards from "./Components/Cards"
// import FAQSection from "./Components/FAQSection";
// import Footer from "./Components/Footer";
// //import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//        <Navbar/>
//        <MedicineHeader/>
//        {/* <BodyPartsCards/> */}
//        <Cards/>
//        <FAQSection/>
//        <Footer/>
//         </div>
//     </>
//   )
// }

// export default App

import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import MedicineHeader from "./Components/MedicineHeader";
import Cards from "./Components/Cards";
import FAQSection from "./Components/FAQSection";
import Footer from "./Components/Footer";
import FindGeneric from "./Components/FindGeneric";
import MedicineHome from "./pages/MedicineHome";
import BodyParts from "./Components/BodyParts";
function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* HOME PAGE */}
        <Route
        
          path="/"
          element={
            <>
              <MedicineHeader />
              <Cards />
              <FAQSection />
              <BodyParts/>
            </>
          }
        />

        {/* FIND GENERIC PAGE */}
        <Route path="/find-generic" element={<FindGeneric />} />
        <Route path="/" element={<MedicineHome />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

