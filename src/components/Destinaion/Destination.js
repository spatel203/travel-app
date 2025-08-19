import "./Destination.css";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import image1 from "./POP4.jpg";
import london from "./London.jpg";
import maldives from "./maldives.jpg";
import miami from "./Miami Beach.jpg";
import california from "./California.jpeg";
import trip1 from "../Home/trip1.jpg";
import trip2 from "../Home/trip2.jpeg";
import trip3 from "../Home/trip3.jpg";
import { useState } from "react";

function Destination() {
  
  const [minPrice, setMinPrice] = useState(100);
  const [maxPrice, setMaxPrice] = useState(1000);

  const handleMinChange = (e) => {
    setMinPrice(e.target.value);
  };

  const handleMaxChange = (e) => {
    setMaxPrice(e.target.value);
  };

  return (
    <>
      <Header />
      <div className="container-fluid p-0">
        <img
          src={image1}
          className="img-fluid  w-100"
          style={{
            height: "700px",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
      </div>
      <div className="container-fluid bg-dark text-white py-4">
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
      <div className="container m-5 " >
        <div className="row ">
          <div className="col-md-4 mb-2 ">
            <h4 className="text-center">Filter Result</h4>
            <div className="border p-5">
              <input
                type="text"
                class="form-control dropdown-toggle p-3"
                data-bs-toggle="dropdown"
                placeholder="Country"
              />
              <ul class="dropdown-menu p-3  ">
                <li>
                  <a class="dropdown-item" href="#">
                    Australlia
                  </a>
                </li>
                <li>
                  <a class="dropdown-item" href="#">
                    Canada
                  </a>
                </li>
                <li>
                  <a class="dropdown-item" href="#">
                    USA
                  </a>
                </li>
              </ul>
              <input
                type="text"
                class="form-control dropdown-toggle p-3 mt-3"
                data-bs-toggle="dropdown"
                placeholder="Travel type"
              />
              <ul class="dropdown-menu">
                <li>
                  <a class="dropdown-item" href="#">
                    Advance
                  </a>
                </li>
                <li>
                  <a class="dropdown-item" href="#">
                    Advance
                  </a>
                </li>
                <li>
                  <a class="dropdown-item" href="#">
                    Premium
                  </a>
                </li>
              </ul>
              <div className="container mt-4">
                <h4 className="mb-3">Price Range Filter</h4>

                <div className="row align-items-center">
                  <div className="col-md-4">
                    <label className="form-label">Min Price</label>
                    <input
                      type="number"
                      className="form-control"
                      value={minPrice}
                      onChange={handleMinChange}
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Max Price</label>
                    <input
                      type="number"
                      className="form-control"
                      value={maxPrice}
                      onChange={handleMaxChange}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="form-label">Select Price Range</label>
                  <input
                    type="range"
                    className="form-range"
                    min="0"
                    max="5000"
                    step="50"
                    value={minPrice}
                    onChange={handleMinChange}
                  />
                  <input
                    type="range"
                    className="form-range"
                    min="0"
                    max="5000"
                    step="50"
                    value={maxPrice}
                    onChange={handleMaxChange}
                  />
                </div>

                <div className="mt-3">
                  <h6>
                    Selected Range: ₹{minPrice} - ₹{maxPrice}
                  </h6>
                </div>
              </div>
              <button className=" mt-3 bg-secondary text-white" style={{height:"50px",width:"100px"}}>Reset</button>
            </div>
          </div>

          <div className="col-md-8">
            <div className="container my-4">
              <div className="row g-4">
                <div className="col-md-6">
                  <div className="card h-100 d-flex flex-column ">
                    <img
                      src={london}
                      className="card-img-top"
                      alt="Italy"
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                    <div className="card-body h-80 d-flex flex-column">
                      <h5 className="card-title">London</h5>
                      <p className="card-text mt-auto text-secondary">
                        United State of America
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="card h-100 d-flex flex-column">
                    <img
                      src={maldives}
                      className="card-img-top"
                      alt="Indonesia"
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title">Maldives</h5>
                      <p className="card-text mt-auto text-secondary">
                        United State of America
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="container my-4">
                <div className="row g-4">
                  <div className="col-md-6">
                    <div className="card h-100 d-flex flex-column">
                      <img
                        src={california}
                        className="card-img-top"
                        alt="Italy"
                        style={{ height: "200px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5 className="card-title">California</h5>
                        <p className="card-text text-secondary">
                          United State of America
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="card h-100  d-flex flex-column">
                      <img
                        src={miami}
                        className="card-img-top"
                        alt="Indonesia"
                        style={{ height: "200px", objectFit: "cover" }}
                      />
                      <div className="card-body">
                        <h5 className="card-title">Miami Beach</h5>
                        <p className="card-text text-secondary">
                          United State of America
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
export default Destination;
