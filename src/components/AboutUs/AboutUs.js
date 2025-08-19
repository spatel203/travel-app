import "./about_us.css";
import image1 from "./slide1.webp";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import trip1 from "./trip1.jpg";
import trip2 from "./trip2.jpeg";
import trip3 from "./trip3.jpg";
import vimage from "./vimage.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEarthEurope,
  faHotel,
  faTrainSubway,
} from "@fortawesome/free-solid-svg-icons";

function AboutUs() {
  return (
    <>
      <Header />

      <img
        src={image1}
        class="d-block w-100"
        alt="..."
        style={{ height: "680px" }}
      ></img>
      <div class="carousel-caption h-100 text-secondary d-flex flex-column justify-content-center align-items-center">
        <h5 className="fs-1">About us</h5>
        <p className="fs-3">
          Some representative placeholder content for the first slide.
        </p>
      </div>
      <div className="container-fluid bg-secondary text-white py-4">
        <div className="container">
          <div class="row  ">
            <div class="col-md-12 footer ">
              <h4>Where you want to go?</h4>
              <input
                type="text"
                class="form-control w-25 bg-popular text-black"
                id="search"
                placeholder="Where to go?"
              />
              <input type="date" className=" text-secondary p-1 rounded-2"></input>
              <button type="button" class="btn btn-dark">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid d-flex justify-content-center align-items-center "
        style={{
          backgroundImage: `url(${vimage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "700px",
          position: "relative",
        }}
      >
        <a
          href="https://www.youtube.com/watch?v=YOUR_VIDEO_ID"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: "60px",
            color: "white",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            borderRadius: "50%",
            padding: "50px",
            textDecoration: "none",
          }}
        >
        </a>
      </div>

      <div className="container py-5">
        <div className="row">
          <div className="col-md-4 text-center">
            <FontAwesomeIcon className="p-1"
              icon={faEarthEurope}
              style={{ color: "#ff0000" }}
              size="4x"
            />
            <h4 className="p-1">Travel Guide</h4>
            <h5 className="text-muted">
              A wonderful serenity has taken to the possession of my entire
              soul.
            </h5>
          </div>
          <div className="col-md-4 text-center ">
            <FontAwesomeIcon className="p-1"
              icon={faHotel}
              style={{ color: "#ff0000" }}
              size="4x"
            />
            <h4 className="p-1">Luxurious Hotel</h4>
            <h5 className="text-muted">
              A wonderful serenity has taken to the possession of my entire
              soul.
            </h5>
          </div>

          <div className="col-md-4 text-center">
            <FontAwesomeIcon className="p-1"
              icon={faTrainSubway}
              style={{ color: "#ff0000" }}
              size="4x"
            />
            <h4 className="p-1">Comfortable Journey</h4>
            <h5 className="text-muted">
              A wonderful serenity has taken to the possession of my entire
              soul.
            </h5>
          </div>
        </div>
      </div>
      <h3 className="text-center mb-4 mt- bg-secondary py-3 ">Recent Tips</h3>
            <div className="container h-80 py-5">
                    <div className="row g-4 ">
                      <div className="col-md-4">
                        <div className="h-80" style={{ width: "300px" }}>
                          <img
                            src={trip1}
                            className="card-img-top"
                            alt="..."
                            style={{ height: "200px", width: "300px", objectFit: "cover" }}
                          />
                          <div className="card-body p-1">
                            <h5 className=" p-1 card-title text-secondary">
                              {new Date().toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })}
                            </h5>
                            <p className="card-text p-1">
                              Some quick example text to build on the card title and make up
                              the bulk of the card's content.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="h-80" style={{ width: "300px" }}>
                          <img
                            src={trip2}
                            className="card-img-top"
                            alt="..."
                            style={{ height: "200px", width: "300px", objectFit: "cover" }}
                          />
                          <div className="card-body p-1">
                            <h5 className="card-title text-secondary p-1">
                              {new Date().toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })}
                            </h5>
                            <p className="card-text p-1">
                              Some quick example text to build on the card title and make up
                              the bulk of the card's content.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-4">
                        <div className="h-80" style={{ width: "300px" }}>
                          <img
                            src={trip3}
                            className="card-img-top"
                            alt="..."
                            style={{ height: "200px", width: "300px", objectFit: "cover" }}
                          />
                          <div className="card-body p-1">
                            <h5 className="card-title text-secondary p-1">
                              {new Date().toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })}
                            </h5>
                            <p className="card-text p-1">
                              Some quick example text to build on the card title and make up
                              the bulk of the card's content.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
            
      <Footer />
    </>
  );
}

export default AboutUs;
