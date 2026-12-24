import React from "react";
import SEO from "../components/SEO";
import { CONTACT_EMAIL, CONTACT_WHATSAPP_URL } from "../constants/contact";

const RefundPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <SEO
        title="Refund & Cancellation Policy"
        description="Decorom's policy on bespoke custom nameplates, 48-hour WhatsApp photo/video transit-damage replacement guarantee, and cancellations."
        keywords="decorom refund policy, custom nameplate replacement ahmedabad, return policy decorom"
        url="https://www.decorom.in/refund-policy"
      />
      <h1 className="text-3xl font-bold mb-8 text-center">Refund Policy</h1>

      <div className="space-y-6 text-gray-700">
        <section>
          <h2 className="text-xl font-semibold mb-3 text-black">1. Returns</h2>
          <p>
            At Decorom, we strive to provide the best quality products. However,
            please note that{" "}
            <strong>
              since many products are customized (cut to size), we generally do
              not offer returns
            </strong>{" "}
            unless the item is defective or damaged upon arrival.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3 text-black">
            2. Free 48-Hour Transit-Damage Replacement Guarantee
          </h2>
          <p>
            If your nameplate arrives damaged in transit or has a manufacturing defect, you are covered by our{" "}
            <strong>48-hour free transit-damage replacement guarantee</strong>. Please share photo or unboxing video proof within{" "}
            <strong>48 hours of delivery</strong> on{" "}
            <a
              href={CONTACT_WHATSAPP_URL("Hello Decorom! I need help with a transit-damaged order.")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-decorom-bronze font-medium hover:underline"
            >
              WhatsApp
            </a>{" "}
            or email us at{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-decorom-bronze font-medium hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
            , and we will craft and ship a free replacement at no extra cost.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3 text-black">
            3. Refund Process
          </h2>
          <p>
            Once your return is received and inspected, we will send you an
            email to notify you that we have received your returned item. We
            will also notify you of the approval or rejection of your refund.
          </p>
          <p className="mt-2">
            If you are approved, then your refund will be processed, and a
            credit will automatically be applied to your credit card or original
            method of payment.{" "}
            <strong>
              Refunds will be processed to the original payment method within
              5-7 business days.
            </strong>
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-3 text-black">
            4. Cancellations
          </h2>
          <p>
            Orders can only be cancelled before they have been processed for
            shipping. Once an order has been processed or shipped, it cannot be
            cancelled.
          </p>
        </section>
      </div>
    </div>
  );
};

export default RefundPolicy;
