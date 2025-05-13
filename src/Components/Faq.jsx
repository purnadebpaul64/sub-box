import React from "react";

const Faq = () => {
  return (
    <div className="flex flex-col items-center gap-8 my-12">
      <h2 className="text-2xl md:text-3xl font-semibold text-primary">
        Got Questions? We’ve Got Answers
      </h2>
      <div className="join join-vertical bg-base-100 md:w-9/12 mx-auto">
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" defaultChecked />
          <div className="collapse-title font-semibold">
            How do I subscribe to a box?
          </div>
          <div className="collapse-content text-sm">
            Simply browse our subscription boxes, choose the one you like, and
            select a plan that suits you. Click “Subscribe” and follow the
            checkout steps.
          </div>
        </div>
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" />
          <div className="collapse-title font-semibold">
            Can I cancel my subscription anytime?
          </div>
          <div className="collapse-content text-sm">
            Yes! You can cancel or pause your subscription from your account
            dashboard at any time — no commitments.
          </div>
        </div>
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" />
          <div className="collapse-title font-semibold">
            What is included in each box?
          </div>
          <div className="collapse-content text-sm">
            Each box is curated with premium, hand-picked items tailored to the
            category you choose — tech gadgets, snacks, wellness products, and
            more!
          </div>
        </div>
        <div className="collapse collapse-arrow join-item border-base-300 border">
          <input type="radio" name="my-accordion-4" />
          <div className="collapse-title font-semibold">
            Are the items in the box full-size or samples?
          </div>
          <div className="collapse-content text-sm">
            Most items are full-size. Occasionally, we include exclusive sample
            products for you to try before they hit the market.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
