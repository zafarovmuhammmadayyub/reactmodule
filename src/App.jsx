import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import Equipment from "./components/Equipment";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import HomeSystems from "./components/HomeSystems";
import HomeClients from "./components/HomeClients";
import ProjectsSection from "./components/ProjectsSection";
import ClientsSection from "./components/ClientsSection";
import Footer from "./components/Footer";
import Banner from "./components/Banner";
import Project1 from "./components/Project1";
import Project2 from "./components/Project2";
import Project3 from "./components/Project3";
import Project4 from "./components/Project4";
import Project5 from "./components/Project5";
import Project6 from "./components/Project6";
import Project7 from "./components/Project7";
import Project8 from "./components/Project8";
import Project9 from "./components/Project9";
import Cart from "./components/Cart";

import AllProjects from "./components/AllProjects";

const App = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <div>


      <Routes>
        <Route
          path="/"
          element={
            <div>
              <Home />
              <Equipment />
              <HomeSystems />
              <HomeClients />
              <Banner />
              <ProjectsSection />
              <ClientsSection />
              <Footer />
            </div>
          }
        />
        <Route path="/projects" element={<ProjectsSection />} />
        <Route path="/clients" element={<ClientsSection />} />
        <Route
          path="/products/:category"
          element={<ProductList addToCart={addToCart} />}
        />
        <Route path="/projects/1" element={<Project1 />} />
        <Route path="/projects/2" element={<Project2 />} />
        <Route path="/projects/3" element={<Project3 />} />
        <Route path="/projects/4" element={<Project4 />} />
        <Route path="/projects/5" element={<Project5 />} />
        <Route path="/projects/6" element={<Project6 />} />
        <Route path="/projects/7" element={<Project7 />} />
        <Route path="/projects/8" element={<Project8 />} />
        <Route path="/projects/9" element={<Project9 />} />
        <Route path="/cart" element={<Cart cart={cart} />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        
<Route path="/" element={<ProjectsSection />} />
        <Route path="/all-projects" element={<AllProjects />} />

      </Routes>
    </div>
  );
};

export default App;
  