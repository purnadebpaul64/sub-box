import React from "react";
import { Helmet } from "react-helmet-async";

const Terms = () => {
  return (
    <div>
      <Helmet>
        <title>Terms & Condition</title>
      </Helmet>
      <div className="my-10">
        <h1 className="text-2xl font-bold text-primary">
          📜 Terms and Conditions (T&C)
        </h1>
        <div className="p-2 border-b-2 border-dashed border-accent"></div>
        <div className="space-y-2 mt-5">
          <p>
            <span className="font-bold">1. Subscription:</span> By subscribing,
            you agree to recurring payments until canceled. You can cancel
            anytime via your account.
          </p>
          <p>
            <span className="font-bold">2. Billing:</span> Payments are billed
            in advance. Prices may change with notice.
          </p>
          <p>
            <span className="font-bold">3. Refunds:</span> Refunds are only
            issued for duplicate payments or faulty deliveries.
          </p>
          <p>
            <span className="font-bold">4. Content:</span> All images, text, and
            branding belong to Subsbox.
          </p>
          <p>
            <span className="font-bold">5. ALiability:</span> We’re not
            responsible for misuse or damage from products.
          </p>
          <p>
            <span className="font-bold">6. Updates:</span> Terms may change.
            Continued use means you accept the changes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
