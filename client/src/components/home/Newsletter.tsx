import { MailIcon } from "lucide-react";
import React from "react";

const Newsletter = () => {
  return (
    <section className="bg-white py-18 px-4 sm:px-6 lg:px-8 rounded-3xl mx-auto shadow-xs mt-32 mb-20">
      <div className="max-w-2xl mx-auto text-center">
        <div className="size-16 bg-white rounded-xl flex-center mx-auto mb-6 shadow">
          <MailIcon className="size-8 text-app-green" strokeWidth={1.5} />
        </div>
        <h2 className="text-3xl font-semibold text-app-green mb-4">
          Subscribe to our Newsletter
        </h2>
        <p className="text-app-text-light mb-8 text-base">
          Get the latest updates on new products and upcoming sales. Sign up for
          our newsletter and be the first to know about exclusive offers and
          promotions.
        </p>
        <form onSubmit={(e)=>e.preventDefault} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input type="email" placeholder="Enter you email" className="border border-app-green rounded-lg py-3.5 px-5 focus:outline-none focus:ring-2 focus:ring-app-green" />
          <button type="submit" className="bg-app-green text-white py-3.5 px-5 rounded-lg hover:bg-app-green-hover focus:outline-none focus:ring-2 focus:ring-app-green-300">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
