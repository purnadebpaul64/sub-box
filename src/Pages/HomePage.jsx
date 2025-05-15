import React from "react";
import Navbar from "../Components/Navbar";
import HeroSection from "../Components/HeroSection";
import SubscriptionsCardsSection from "../Components/SubscriptionsCardsSection";
import StatsSection from "../Components/StatsSection";
import Faq from "../Components/Faq";
import { Helmet } from "react-helmet-async";

const HomePage = () => {
  return (
    <div>
      <Helmet>
        <title>SubBox | Home</title>
      </Helmet>
      <HeroSection></HeroSection>
      <StatsSection></StatsSection>
      <SubscriptionsCardsSection></SubscriptionsCardsSection>
      <Faq></Faq>
    </div>
  );
};

export default HomePage;
