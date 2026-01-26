import React from "react";
import { Routes, Route } from "react-router-dom";
import { Layout } from "./Layout";
import {Home} from "./pages/Home/Home";
import {AboutPage} from "./pages/About/AboutPage";
import {Community} from "./pages/About/Community";
import {Workshops} from "./pages/About/Workshops";
import {FindUsPage} from "./pages/FindUs/FindUsPage";
import {PrivacyPolicy} from "./pages/Privacy/PrivacyPolicy";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="nosotros" element={<AboutPage />} />
        <Route path="comunidad" element={<Community />} />
        <Route path="talleres" element={<Workshops />} />
        <Route path="findus" element={<FindUsPage />} />
        <Route path="politica-privacidad" element={<PrivacyPolicy />} />
      </Route>
    </Routes>
  );
};

export { App };