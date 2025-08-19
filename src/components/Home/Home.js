import image1 from "./slide3.jpg";
import image2 from "./slide2.jpg";
import image3 from "./slide.jpg";
import nepal from "./nepal.webp";
import italy from "./italy.webp";
import brazil from "./brazil.webp";
import america from "./america.jpg";
import maldives from "./maldives.jpg";
import indonesia from "./indonesia.jpg";
import pop1 from "./POP1.jpg";
import pop2 from "./POP2.jpg";
import pop3 from "./POP3.jpg";
import pop4 from "./POP4.jpg";
import pop5 from "./POP5.jpg";
import pop6 from "./POP6.jpeg";
import trip1 from "./trip1.jpg";
import trip2 from "./trip2.jpeg";
import trip3 from "./trip3.jpg";
import "./home.css";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEarthEurope,
  faHotel,
  faTrainSubway,
} from "@fortawesome/free-solid-svg-icons";

function Home() {
  return (
    <>
      <Header />

      <div
        id="carouselExampleDark"
        className="carousel carousel-dark slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleDark"
            data-bs-slide-to="0"
            class="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleDark"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleDark"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>
        <div class="carousel-inner ">
          <div class="carousel-item active" data-bs-interval="10000">
            <img
              src={image1}
              class="d-block w-100"
              alt="..."
              style={{ height: "700px" }}
            ></img>
            <div class="carousel-caption h-100 text-white d-flex flex-column justify-content-center align-items-center">
              <h5 className="fs-1">Indonesia</h5>
              <p className="fs-3">
                Some representative placeholder content for the first slide.
              </p>
            </div>
          </div>
          <div class="carousel-item" data-bs-interval="10000">
            <img
              src={image2}
              class="d-block w-100"
              alt="..."
              style={{ height: "700px" }}
            ></img>
            <div class="carousel-caption h-100 text-white d-flex flex-column justify-content-center align-items-center">
              <h5 className="fs-1">Australlia</h5>
              <p className="fs-3">
                Some representative placeholder content for the second slide.
              </p>
            </div>
          </div>
          <div class="carousel-item">
            <img
              src={image3}
              class="d-block w-100"
              alt="..."
              style={{ height: "700px" }}
            ></img>
            <div class="carousel-caption h-100 text-white d-flex flex-column justify-content-center align-items-center">
              <h5 className="fs-1">Switzerland</h5>
              <p className="fs-3">
                Some representative placeholder content for the third slide.
              </p>
            </div>
          </div>
        </div>
        <button
          class="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleDark"
          data-bs-slide="prev"
        >
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button
          class="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleDark"
          data-bs-slide="next"
        >
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
      <div className="container-fluid bg-dark text-white py-5">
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
              <button type="button" class="btn btn-secondary">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid bg-light popular py-5">
        <h3 className="p-1">Popular Destination</h3>
        <h5>
          Suffered alteration in some form, by injected humour or good day
          <br></br> randomised booth anim 8-bit hella wolf moon beard words.
        </h5>
      </div>
      <div className="container my-4">
        <div className="row g-3">
          {/* Image 1 */}
          <div className="col-md-4 position-relative">
            <img
              src={italy}
              alt="Italy"
              className="img-fluid"
              style={{ height: "300px", width: "100%", objectFit: "cover" }}
            />
            <button className="btn btn-warning position-absolute bottom-0 start-50 translate-middle-x mb-2">
              Explore
            </button>
          </div>

          {/* Image 2 */}
          <div className="col-md-4 position-relative">
            <img
              src={brazil}
              alt="Brazil"
              className="img-fluid"
              style={{ height: "300px", width: "100%", objectFit: "cover" }}
            />
            <button className="btn btn-warning position-absolute bottom-0 start-50 translate-middle-x mb-2">
              Explore
            </button>
          </div>

          {/* Image 3 */}
          <div className="col-md-4 position-relative">
            <img
              src={america}
              alt="America"
              className="img-fluid"
              style={{ height: "300px", width: "100%", objectFit: "cover" }}
            />
            <button className="btn btn-warning position-absolute bottom-0 start-50 translate-middle-x mb-2">
              Explore
            </button>
          </div>

          {/* Image 4 */}
          <div className="col-md-4 position-relative">
            <img
              src={nepal}
              alt="Nepal"
              className="img-fluid"
              style={{ height: "300px", width: "100%", objectFit: "cover" }}
            />
            <button className="btn btn-warning position-absolute bottom-0 start-50 translate-middle-x mb-2">
              Explore
            </button>
          </div>

          {/* Image 5 */}
          <div className="col-md-4 position-relative">
            <img
              src={maldives}
              alt="Maldives"
              className="img-fluid"
              style={{ height: "300px", width: "100%", objectFit: "cover" }}
            />
            <button className="btn btn-warning position-absolute bottom-0 start-50 translate-middle-x mb-2">
              Explore
            </button>
          </div>

          {/* Image 6 */}
          <div className="col-md-4 position-relative">
            <img
              src={indonesia}
              alt="Indonesia"
              className="img-fluid"
              style={{ height: "300px", width: "100%", objectFit: "cover" }}
            />
            <button className="btn btn-warning position-absolute bottom-0 start-50 translate-middle-x mb-2">
              Explore
            </button>
          </div>
        </div>
      </div>

      <div
        className="container-fluid bg-dark text-white py-5 "
        style={{
          justifyContent: "space-around",
          display: "flex",
          alignItems: "center",
          flexDirection: "row",
        }}
      >
        <div className="col-md-6 ms-5  ">
          <h4>Subscribe Our Newsletter</h4>
          <h6 className="p-1">
            Subscribe newsletter to get offers and about new places to discover.
          </h6>
        </div>
        <div
          className="col-md-6 d-flex justify-content-center"
          style={{
            display: "flex",
            flexDirection: "row",
            marginTop: "20px",
            alignItems: "center",
          }}
        >
          <input
            type="email"
            class="form-control-sm w-25 me-3"
            placeholder="Your mail "
            id="exampleInputEmail1"
          ></input>
          <button type="button" class="btn btn-secondary">
            Subscribe
          </button>
        </div>
      </div>
      <div
        className="py-5"
        style={{
          justifyContent: "space-around",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <h3 className="pt-3">Popular Places</h3>
        <h6>
          Suffered alteration in some form, by injected humour or good day
          randomised booth anim 8-bit hella wolf moon beard words.
        </h6>
      </div>
      <div className="container my-4">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-80">
              <img
                src={pop1}
                className="card-img-top"
                alt="Italy"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">Italy</h5>
                <p className="card-text">
                  Explore beautiful cities and history.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-80">
              <img
                src={pop2}
                className="card-img-top"
                alt="Indonesia"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">Indonesia</h5>
                <p className="card-text">Enjoy tropical islands and culture.</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-80">
              <img
                src={pop3}
                className="card-img-top"
                alt="Maldives"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">Maldives</h5>
                <p className="card-text">Relax by the ocean in paradise.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="container my-4">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-80">
                <img
                  src={pop4}
                  className="card-img-top"
                  alt="Italy"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">Italy</h5>
                  <p className="card-text">
                    Explore beautiful cities and history.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-80">
                <img
                  src={pop5}
                  className="card-img-top"
                  alt="Indonesia"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">Indonesia</h5>
                  <p className="card-text">
                    Enjoy tropical islands and culture.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-80">
                <img
                  src={pop6}
                  className="card-img-top"
                  alt="Maldives"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">Maldives</h5>
                  <p className="card-text">Relax by the ocean in paradise.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          alignItems: "center",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-around",
        }}
      >
        <button className="btn btn-secondary">More place</button>
      </div>
      {/* <div className="video-container">
        <video autoPlay loop muted playsInline className="video-bg">
          <source src="/videos/background.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div> */}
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

export default Home;
