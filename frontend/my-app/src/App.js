import Navbar from "./Navbar";
import Collection from "./Collection";
import WhatsHot from "./WhatsHot";   // ✅ ADD
import Footer from "./Footer";
import "./App.css";
import banner from "./assets/banner.png";

function App() {
  return (
    <>
      <Navbar />

      {/* Banner */}
      <div className="banner">
        <img src={banner} alt="Style Products" />

        <div className="banner-content">
          <h1>
            Style <span>-Products-</span>
          </h1>
          <p>Best quality lifestyle products for your family</p>

          <div className="banner-buttons">
            <button className="btn-primary">View Products</button>
            <button className="btn-secondary">Join Now</button>
          </div>
        </div>
      </div>

      {/* Collection Section */}
      <Collection />

      {/* What's Hot Section 🔥 */}
      <WhatsHot />
      <Footer />
    </>
  );
}

export default App;
