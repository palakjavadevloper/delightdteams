import "./Collection.css";
import { FaChartLine, FaHandsHelping, FaBullseye } from "react-icons/fa";

function Collection() {
  return (
    <>
      <section className="collection">
        <h2 className="collection-title">Our Collection</h2>

        <div className="cards">
          <div className="card">
            <FaChartLine className="icon" />
            <h3>Success</h3>
            <p>
              If you can dream it, then you can achieve it. You will get all you
              wanted in life, if you help enough people get what they wanted.
            </p>
            <span>Read more ›</span>
          </div>

          <div className="card">
            <FaHandsHelping className="icon" />
            <h3>Our Dream</h3>
            <p>
              Delight Dreams is a Global Company, providing technology solutions
              and quality educational programs for all age groups.
            </p>
            <span>Read more ›</span>
          </div>

          <div className="card">
            <FaBullseye className="icon" />
            <h3>Our Mission</h3>
            <p>
              To help you generate substantial income by working right from your
              home or workplace with minimum time investment.
            </p>
            <span>Read more ›</span>
          </div>
        </div>
      </section>

      <section className="welcome">
        <h2>Welcome To Delight Dreams</h2>
        <p>
          Delight Dreams is a Global Company, providing technology solutions and a
          range of quality educational programs for diverse age groups. Our motto
          is to redefine education and transform it through technology, making
          learning easy & fun. Delight Dreams is a networking company which aims
          at providing low cost products directly from manufacturers.
        </p>
      </section>
    </>
  );
}

export default Collection;
