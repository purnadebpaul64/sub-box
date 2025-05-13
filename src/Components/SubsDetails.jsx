import React from "react";
import { FaStar } from "react-icons/fa";
import { SiTicktick } from "react-icons/si";
import { useLoaderData, useParams } from "react-router";

const SubsDetails = () => {
  const { id } = useParams();
  const boxData = useLoaderData();
  const idData = boxData.find((data) => data.id == id);
  const {
    name,
    thumbnail,
    frequency,
    price,
    description,
    tech_category,
    features,
    subscription_benefits,
    ratings,
    number_of_reviews,
  } = idData;

  return (
    <div>
      <div className="p-2 md:p-8 bg-gradient-to-t from-secondary to-base-100 rounded-2xl text-center border-[1px] border-primary my-5">
        <h1 className="text-primary font-bold text-3xl">{name}</h1>
        <p className="text-sm md:text-base">{description}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center mt-5 md:mt-15">
        <div className="md:col-span-5">
          <img className="rounded-2xl" src={thumbnail} alt="" />
        </div>
        <div className="md:col-span-7">
          <div className="md:flex justify-between items-center">
            <div className="flex items-center">
              <p className="text-3xl font-bold text-primary">{price}</p>
              <p className="text-2xl">/{frequency}</p>
            </div>
            <div className="flex gap-3">
              <p>
                <span className="font-bold ">Category : </span>
              </p>
              <div className="badge badge-soft badge-primary font-semibold">
                {tech_category}
              </div>
            </div>
          </div>
          <div className="my-2 border-b-[1px] border-dashed border-accent"></div>
          <div className="md:flex justify-between">
            <div>
              <h3 className="text-lg font-bold">Features</h3>
              {features.map((feature) => (
                <div className="flex gap-2 items-center text-sm">
                  <SiTicktick color="#10B981" />
                  <p>{feature}</p>
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-lg font-bold">Subscription Benefits</h3>
              {subscription_benefits.map((benefit) => (
                <div className="flex gap-2 items-center text-sm">
                  <SiTicktick color="#10B981" />
                  <p>{benefit}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="my-4 border-b-[1px] border-dashed border-accent"></div>
          <div className="md:grid grid-cols-2">
            <div className="flex items-center gap-1 text-yellow-500">
              {Array.from({ length: ratings }, (_, i) => (
                <FaStar key={i} />
              ))}
              <span className="text-accent font-medium ml-2 ">{ratings}</span>
              <span className="text-accent">({number_of_reviews})</span>
            </div>
            <div>
              <button className="btn btn-primary w-full mt-3 md:mt-0">
                Get You Subscription
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubsDetails;
