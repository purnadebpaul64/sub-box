import React from "react";
import Navbar from "../Components/Navbar";
import HeroSection from "../Components/HeroSection";
import SubscriptionsCardsSection from "../Components/SubscriptionsCardsSection";
import StatsSection from "../Components/StatsSection";
import Faq from "../Components/Faq";

const HomePage = () => {
  return (
    <div>
      <HeroSection></HeroSection>
      <StatsSection></StatsSection>
      <SubscriptionsCardsSection></SubscriptionsCardsSection>
      <Faq></Faq>
    </div>
  );
};

export default HomePage;
