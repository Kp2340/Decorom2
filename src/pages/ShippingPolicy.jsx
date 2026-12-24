import React from "react";
import SEO from "../components/SEO";
import { CONTACT_EMAIL, CONTACT_WHATSAPP_URL } from "../constants/contact";

const ShippingPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <SEO
        title="Shipping & Delivery Policy"
        description="Free delivery on fixed-price designs & orders above ₹2,000 (₹150 flat below ₹2,000), 2-3 business day dispatch, pan-India shipping, and 48-hour transit-damage replacement."
        keywords="decorom shipping policy, nameplate delivery timeline ahmedabad, order processing decorom"
        url="https://www.decorom.in/shipping-policy"
      />
      <h1 className="text-3xl font-bold mb-8 text-center">Shipping Policy</h1>

      <div className="space-y-6 text-gray-700">
        <section>
          <h2 className="text-xl font-semibold mb-3 text-black">
            1. Order Processing
          </h2>
          <p>
            All orders are processed within <strong>2-3 business days</strong>.
            Orders are not shipped or delivered on weekends or holidays. If we
            are experiencing a high volume of orders, shipments may be delayed
            by a few days. Please allow additional days in transit for delivery.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3 text-black">
            2. Shipping Rates & Delivery Estimates
          </h2>
          <p>
            <strong>Free delivery on fixed-price designs &amp; orders above ₹2,000</strong>; ₹150 flat shipping applies on custom-sized orders below ₹2,000.
          </p>
          <p className="mt-2">
            <strong>
              Delivery timeline: Next-day delivery in Ahmedabad; standard 4–6 business days across Gujarat &amp; pan-India.
            </strong>
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3 text-black">
            3. Shipment Confirmation & Order Tracking
          </h2>
          <p>
            You will receive a Shipment Confirmation email once your order has
            shipped containing your tracking number(s). The tracking number will
            be active within 24 hours.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3 text-black">
            4. 48-Hour Transit-Damage Replacement Guarantee
          </h2>
          <p>
            Every Decorom nameplate is packed in shockproof multi-layer thermocol and corrugated protection. In the rare case of transit damage, send photo or video proof within <strong>48 hours of delivery</strong> via{" "}
            <a
              href={CONTACT_WHATSAPP_URL("Hello Decorom! My order arrived with transit damage.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-decorom-bronze font-medium hover:underline"
            >
              WhatsApp
            </a>{" "}
            or{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-decorom-bronze font-medium hover:underline"
            >
              {CONTACT_EMAIL}
            </a>{" "}
            for a <strong>free replacement</strong>.
          </p>
        </section>
      </div>
    </div>
  );
};

export default ShippingPolicy;
