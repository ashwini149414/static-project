import "./InfoCards.css";
import prescription from "../assets/prescription.png";
//

function InfoCards() {
  return (
    <div className="info-cards">
      
      {/* Card 1 */}
      <div className="info-card">
        <img src={prescription} alt="Prescription" />
        <h3>Order using prescription</h3>
        <p>
          Upload prescription and we will help place order on your behalf.
        </p>
        <button>Upload Prescription</button>
      </div>

      {/* Card 2 */}
      <div className="info-card">
        <h3>No prescription?</h3>
        <p>
          Search, add medicines & select FREE doctor consultation at checkout.
        </p>
      </div>

      {/* Card 3 */}
      <div className="info-card">
        <img src={phone} alt="Call" />
        <h3>Call to order</h3>
        <p>
          Directly call our customer support to place your order.
        </p>
      </div>

    </div>
  );
}

export default InfoCards;
