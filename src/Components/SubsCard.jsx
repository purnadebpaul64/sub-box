import React from "react";
import { Link } from "react-router";

const SubsCard = ({ singleData }) => {
  const { id, name, thumbnail, tech_category, price, frequency } = singleData;
  return (
    <div className="p-3.5 border-[1px] border-primary rounded-2xl space-y-3 text-center">
      <img className="rounded-xl" src={thumbnail} alt="" />
      <div class="badge badge-soft badge-success font-semibold">
        {tech_category}
      </div>
      <h2 className="text-3xl font-semibold text-accent">{name}</h2>
      <div className="flex gap-1 justify-center items-center">
        <h3 className="text-2xl font-bold text-primary">{price}</h3>
        <p className="font-semibold">/ {frequency}</p>
      </div>
      <div className="p-1 border-b-[2px] border-dashed border-primary"></div>
      <Link
        to={`subscription/${id}`}
        className="btn btn-primary w-full font-bold text-base-100"
      >
        View Details
      </Link>
    </div>
  );
};

export default SubsCard;
