import React from "react";
import Header from "./pages/Header/Header";
import Catalog from "./pages/Catalog/Catalog";
import Gallery from "./pages/Gallery/Gallery";
import Footer from "./pages/Footer/Footer";

const App: React.FC = () => {
  return (
    <>
      <Header />
      <Catalog />
      <Gallery />
      <Footer />
    </>
  );
};

export default App;
