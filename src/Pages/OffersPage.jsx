import React from "react";
import { useLoaderData } from "react-router";
import OfferCard from "../Components/OfferCard";
import { Helmet } from "react-helmet-async";

const OffersPage = () => {
  const data = useLoaderData();
  const offerData = data.filter((offer) => offer.offers == true);

  return (
    <div className="space-y-5 my-12">
      <Helmet>
        <title>Offers</title>
      </Helmet>
      <div className="flex justify-center">
        <h1 className="text-3xl font-semibold text-primary">
          Todays Exciting Offers
        </h1>
      </div>
      <div className="border-b-2 border-dashed border-accent p-1"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {offerData.map((singleData) => (
          <OfferCard key={singleData.id} singleData={singleData}></OfferCard>
        ))}
      </div>
    </div>
  );
};

export default OffersPage;
