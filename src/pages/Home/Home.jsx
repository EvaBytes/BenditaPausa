import React from "react";
import { HeroSection } from "../../styles/HeroSectionStyles.jsx";
import { ShopCategoriesSection } from "./ShopCategories.jsx";

const Home = () => {
  return (
    <>
      <HeroSection>
        <h1 className="mainline">
          Descubre <br /> el arte de <br />la pausa
        </h1>
        <h5 className="subheadline">del campo <br />a tus agujas</h5>
      </HeroSection>

      <ShopCategoriesSection />
    </>
  );
};

export { Home };