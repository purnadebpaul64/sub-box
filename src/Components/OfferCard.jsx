import React, { useEffect, useState } from "react";

const OfferCard = ({ singleData }) => {
  console.log(singleData);

  const { offer_price, price, thumbnail, name, tech_category, frequency } =
    singleData;
  return (
    <div className="p-4 border-[1px] border-primary rounded-xl space-y-5">
      <img className="rounded-xl" src={thumbnail} alt="" />
      <div className="badge badge-soft badge-success font-medium">
        {tech_category}
      </div>
      <h3 className="text-2xl font-semibold">{name}</h3>
      <div className="flex gap-2 items-center">
        <p className="text-2xl font-bold text-red-500 line-through ">{price}</p>
        <p className="text-2xl font-bold text-primary">{offer_price}</p>
        <p className="font-semibold">
          {" / "}
          {frequency}
        </p>
      </div>
      <div>
        <button className="btn btn-primary w-full mt-3 md:mt-0">
          Get You Subscription
        </button>
      </div>
    </div>
  );
};

export default OfferCard;
