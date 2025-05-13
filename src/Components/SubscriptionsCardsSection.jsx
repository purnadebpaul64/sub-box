import React from "react";
import SubsCard from "./SubsCard";
import { useLoaderData } from "react-router";

const SubscriptionsCardsSection = () => {
  const boxData = useLoaderData();
  return (
    <div className="py-12">
      <div className="lg:w-4/6 mx-auto text-center space-y-3 pb-10">
        <h2 className="text-2xl lg:text-3xl font-semibold text-primary">
          Explore Our Curated Subscription Boxes
        </h2>
        <p>
          From smart home tech to tasty treats and kids' learning kits — choose
          the box that matches your lifestyle.
        </p>
      </div>
      <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {boxData.map((singleData) => (
          <SubsCard key={singleData.id} singleData={singleData}></SubsCard>
        ))}
      </div>
    </div>
  );
};

export default SubscriptionsCardsSection;
