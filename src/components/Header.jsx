import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  HeaderContainer,
  Nav,
  LogoImage,
  MobileLogo,
  DesktopLogo,
  NavLinks,
  StyledNavLink,
  SearchInput,
  SearchContainer,
  BurgerButton,
  MobileMenu,
  MobileTopBar,
  SearchIcon,
  MobileSearchWrapper,
  IconsContainer
} from "./HeaderStyles";

import logoWeb from "/LogoWEB.png";
import { FaSearch, FaTimes, FaBars } from "react-icons/fa";
import { FiUser, FiShoppingCart } from "react-icons/fi";

const Header = () => {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <HeaderContainer>
      <Nav>
        {/* TOP BAR MÓVIL */}
        <MobileTopBar>
          <MobileLogo as={Link} to="/">
            <LogoImage src={logoWeb} alt="Bendita Pausa Logo" />
          </MobileLogo>

          <div style={{ display: "flex", gap: "1rem" }}>
            <SearchIcon onClick={() => setSearchOpen(!searchOpen)}>
              <FaSearch size={20} />
            </SearchIcon>

            <BurgerButton onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </BurgerButton>
          </div>
        </MobileTopBar>

        {/* LOGO DESKTOP */}
        <DesktopLogo as={Link} to="/">
          <LogoImage src={logoWeb} alt="Bendita Pausa Logo" />
        </DesktopLogo>

        {/* BUSCADOR */}
        {searchOpen && (
          <MobileSearchWrapper>
            <SearchInput
              type="search"
              placeholder="¿Qué buscas para tu próximo proyecto?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </MobileSearchWrapper>
        )}

        <SearchContainer>
          <SearchInput
            type="search"
            placeholder="¿Qué buscas para tu próximo proyecto?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </SearchContainer>

        {/* LINKS NAV */}
        <NavLinks>
          <li>
            <StyledNavLink as={Link} to="/" onClick={handleNavClick}>
              Productos
            </StyledNavLink>
          </li>
          <li>
            <StyledNavLink as={Link} to="/nosotros" onClick={handleNavClick}>
              Conócenos
            </StyledNavLink>
          </li>
          <li>
            <StyledNavLink as={Link} to="/talleres" onClick={handleNavClick}>
              Talleres
            </StyledNavLink>
          </li>
          <li>
            <StyledNavLink as={Link} to="/findus" onClick={handleNavClick}>
              Encuéntranos
            </StyledNavLink>
          </li>
        </NavLinks>

        {/* MENÚ MÓVIL */}
        {menuOpen && (
          <MobileMenu>
            <li>
              <StyledNavLink as={Link} to="/" onClick={handleNavClick}>
                Productos
              </StyledNavLink>
            </li>
            <li>
              <StyledNavLink as={Link} to="/nosotros" onClick={handleNavClick}>
                Conócenos
              </StyledNavLink>
            </li>
            <li>
              <StyledNavLink as={Link} to="/talleres" onClick={handleNavClick}>
                Talleres
              </StyledNavLink>
            </li>
            <li>
              <StyledNavLink as={Link} to="/findus" onClick={handleNavClick}>
                Encuéntranos
              </StyledNavLink>
            </li>
          </MobileMenu>
        )}
      </Nav>
    </HeaderContainer>
  );
};

export { Header };
