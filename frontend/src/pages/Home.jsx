import React from "react";
import Layout from "../layouts/Layout";
import Hero from "../common/Hero";
import PopularCategories from "../common/PopularCategories";
import PopularDishes from "../common/PopularDishes";

const Home = () => {
  return (
    <Layout>
      <Hero />
      <PopularCategories title="Explore Popular Categories" />
      <PopularDishes title="Popular Dishes" />
    </Layout>
  );
};

export default Home;
