import "./WhatsHot.css";
import img1 from "./assets/news.jpg";
import img2 from "./assets/office.jpg";
import img3 from "./assets/bonus.jpg";

function WhatsHot() {
  return (
    <section className="whats-hot">
      <div className="wh-container">
        <h2>What's Hot</h2>

        <div className="hot-cards">
          <div
            className="hot-card"
            style={{ backgroundImage: `url(${img1})` }}
          >
            <div className="overlay">
              <h3>LATEST NEWS</h3>
              <button>DELIGHT DREAMS</button>
              <p>Click here to view ›</p>
            </div>
          </div>

          <div
            className="hot-card"
            style={{ backgroundImage: `url(${img2})` }}
          >
            <div className="overlay">
              <h3>DELIGHT OFFICE</h3>
              <button>DELIGHT DREAMS</button>
              <p>Click here to view ›</p>
            </div>
          </div>

          <div
            className="hot-card"
            style={{ backgroundImage: `url(${img3})` }}
          >
            <div className="overlay">
              <h3>BONUS</h3>
              <button>DELIGHT DREAMS</button>
              <p>Click here to view ›</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhatsHot;
