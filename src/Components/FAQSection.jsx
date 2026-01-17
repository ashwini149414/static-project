// import React from "react";
// import "./FAQSection.css";

// export default function FAQSection() {
//   return (
//     <div className="faq-container">

//       {/* FAQ Title */}
//       <h2 className="faq-title">Frequently Asked Questions</h2>

//       {/* FAQ Items */}
//       <div className="faq-item">
//         <p className="faq-question">Can I use these products without a prescription?</p>
//         <p className="faq-answer">
//           OTC items don’t need a prescription. Prescription medicines require a valid Rx at checkout.
//         </p>
//       </div>

//       <div className="faq-item">
//         <p className="faq-question">How do I pick the right form (drops, spray, tablet)?</p>
//         <p className="faq-answer">
//           It depends on the body area and diagnosis. Follow your doctor’s guidance and product label.
//         </p>
//       </div>

//       <div className="faq-item">
//         <p className="faq-question">Are generics available?</p>
//         <p className="faq-answer">
//           Yes, many categories include generic equivalents with the same active ingredients.
//         </p>
//       </div>

//       {/* Bottom Netmeds Info */}
//       <div className="netmeds-info-box">
//         <img
//           src="/assets/netmeds-logo.png"
//           alt="netmeds-logo"
//           className="netmeds-logo"
//         />

//         <p className="netmeds-info-text">
//           Netmeds.com is one of India’s most trusted pharmacies, dispensing quality
//           medicines at reasonable prices to millions of happy customers - PAN India.
//         </p>
//       </div>
//     </div>
//   );
// }

import React from "react";
import "./FAQSection.css";

export default function FAQSection() {
  return (
    <div className="faq-container">

      {/* ===================================================
          SECTION 1: Find Medicines by Body Area
      =====================================================*/}
      <div className="body-area-section">

        <h2 className="section-title">Find Medicines by Body Area</h2>

        <p className="section-description">
          Shop by body part to quickly discover relevant products, compare forms
          (drops, sprays, tablets, topicals) and choose trusted brands. Always follow
          medical advice.
        </p>

        <ul className="section-list">
          <li>Covers eyes, ears, nose, oral care, skin, liver, heart, kidney and urinary tract.</li>
          <li>See popular strengths and formats for each area.</li>
          <li>Fast delivery with prescription validation where required.</li>
        </ul>

      </div>

      {/* ===================================================
          SECTION 2: FAQ
      =====================================================*/}
      <h2 className="faq-title">Frequently Asked Questions</h2>

      <div className="faq-item">
        <p className="faq-question">Can I use these products without a prescription?</p>
        <p className="faq-answer">
          OTC items don’t need a prescription. Prescription medicines require a valid Rx at checkout.
        </p>
      </div>

      <div className="faq-item">
        <p className="faq-question">How do I pick the right form (drops, spray, tablet)?</p>
        <p className="faq-answer">
          It depends on the body area and diagnosis. Follow your doctor’s guidance and product label.
        </p>
      </div>

      <div className="faq-item">
        <p className="faq-question">Are generics available?</p>
        <p className="faq-answer">
          Yes, many categories include generic equivalents with the same active ingredients.
        </p>
      </div>

    </div>
  );
}
