import React from "react";
import { Helmet } from "react-helmet-async";

const Policy = () => {
  return (
    <div>
      <Helmet>
        <title>Privacy Policy</title>
      </Helmet>
      <div className="my-10">
        <h1 className="text-2xl font-bold text-primary">🔒 Privacy Policy</h1>
        <div className="p-2 border-b-2 border-dashed border-accent"></div>
        <div className="space-y-2 mt-5">
          <p>
            <span className="font-bold">1. Data Collection:</span> We collect
            your name, email, address, and payment info for processing your
            orders.
          </p>
          <p>
            <span className="font-bold">2. Use of Data:</span> Used to deliver
            boxes, process payments, and improve services.
          </p>
          <p>
            <span className="font-bold">3. Sharing:</span> We never sell your
            data. Shared only with payment and delivery partners.
          </p>
          <p>
            <span className="font-bold">4. Cookies:</span> Used for website
            functionality and analytics.
          </p>
          <p>
            <span className="font-bold">5. Your Rights:</span> You can view,
            update, or delete your data anytime.
          </p>
          <p>
            <span className="font-bold">6. Security:</span> We keep your data
            safe with encryption and secure servers.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Policy;
