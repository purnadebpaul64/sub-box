import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import { FaStar } from "react-icons/fa";
import { SiTicktick } from "react-icons/si";
import { Link, useLoaderData, useParams } from "react-router";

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

  const [review, setReview] = useState("");
  const [rating, setRating] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const review = form.review.value;
    const rat = form.rat.value;
    const numericRating = Number(rat);

    if (review.length === 0) {
      setError("Please enter a review.");
    } else if (!numericRating || numericRating < 1 || numericRating > 5) {
      setError("Rating must be a number between 1 and 5.");
    } else {
      setError("");
      setReview(review);
      setRating(numericRating);
    }
  };

  return (
    <div>
      <Helmet>
        <title>Subscription Details | {name}</title>
      </Helmet>
      <section className="p-2 md:p-8 bg-gradient-to-t from-secondary to-base-100 rounded-2xl text-center border-[1px] border-primary my-5">
        <h1 className="text-primary font-bold text-3xl">{name}</h1>
        <p className="text-sm md:text-base">{description}</p>
      </section>
      <section className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center mt-5 md:mt-15">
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
      </section>
      {/*  */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-12 items-center">
        <div>
          <h3 className="text-xl font-bold pb-4">Leave a Review</h3>

          <form onSubmit={handleSubmit}>
            <textarea
              rows="4"
              placeholder="Write your review..."
              name="review"
              className="w-full p-3 mb-3 border-1 border-"
            />

            <input
              type="number"
              placeholder="Rating (1-5)"
              name="rat"
              className="w-full p-3 mb-3 border-1 border-"
              min="1"
              max="5"
            />

            <button type="submit" className="btn btn-primary">
              Submit Review
            </button>
          </form>

          {error && <p className="text-red-500 mt-3">{error}</p>}
        </div>
        {review && (
          <div className="text-xl font-medium p-2 border-1 border-accent rounded-2xl">
            <div>{review && <p>{review}</p>}</div>
            <div>
              {rating && (
                <div className="flex items-center gap-1 text-yellow-500">
                  {Array.from({ length: rating }, (_, i) => (
                    <FaStar key={i} />
                  ))}
                  <span className="text-accent font-medium ml-2 ">
                    {rating}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default SubsDetails;
