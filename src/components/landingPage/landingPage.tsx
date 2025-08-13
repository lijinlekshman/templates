import React from "react";
import "./landingPage.scss";
import "bootstrap/dist/css/bootstrap.min.css";
import CardCarousel from "../carousel/carousel";

const menus = [
  { name: "Home", link: "#" },
  { name: "About", link: "#" },
  { name: "Services", link: "#" },
  { name: "Contact", link: "#" },
];

function Home() {
  return (
    <header className="header">
      <div className="logo">Welcome to Landing Airways</div>
      <ul className="menu-list">
        {menus.map((menu) => (
          <li key={menu.name} className="menu-item">
            <a href="{menu.link}">{menu.name}</a>
          </li>
        ))}
      </ul>
      <section>
        <div className="container py-5">
          <h1 className="text-center mb-4">Flag Carousel</h1>
          <CardCarousel />
        </div>
      </section>
    </header>
  );
}

export default Home;
