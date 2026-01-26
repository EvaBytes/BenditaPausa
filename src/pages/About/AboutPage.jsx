import React from "react";
import { Link } from "react-router-dom";
import { AboutUsSection, BoxesContainer, Box } from "../../styles/AboutUsStyles";

const ABOUT_BOXES = [
  { title: "NOSOTROS", image: "/About.png", link: "/nosotros" },
  { title: "COMUNIDAD", image: "/Community.png", link: "/comunidad" },
  { title: "TALLERES", image: "/Workshops.png", link: "/talleres" }
];

export const AboutPage = () => {
  return (
    <AboutUsSection>
      <h2>Conócenos</h2>
      <h3>
        Soy <strong>Gisela</strong>. La cara visible de Bendita Pausa.
        <br />
        Desde siempre me ha gustado crear, tejer. Soy autodidacta, aprendí a 
        tejer con tan solo 5 o 6 añitos, estuve siempre rodeada de lanas, 
        viendo a mi madre tejer y a mi abuela por supuesto!!
      </h3>

      <BoxesContainer>
        {ABOUT_BOXES.map((item) => (
          <Box as={Link} to={item.link} key={item.title}>
            <img src={item.image} alt={item.title} />
            <div className="overlay" />
            <p>{item.title}</p>
          </Box>
        ))}
      </BoxesContainer>
    </AboutUsSection>
  );
};
