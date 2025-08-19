import "./footer.css";
import image1 from "./footer1.jpeg";
import image2 from "./footer2.jpeg";
import image3 from "./footer3.jpeg";
import image4 from "./Switzerland.jpg"
import image5 from "./italy.webp"
import image6 from "./indonesia.jpg"
import logo from "./logo.png";
function Footer(){
    return(
        <div class="container-fluid bg-dark text-white p-4 ">
            <div className="container">
                <div class="row">
                    
                    <div class="col-md-3">
                        <div class="col-md-9">  
                            <img src={logo} style={{height:"70px"}}></img>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <h5>Company</h5>
                        <ul className="list-unstyled">
                            <li>Pricing</li>
                            <li>About</li>
                            <li>Gallery</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                    <div class="col-md-3">
                        <h5>Popular Destination</h5>
                        <div className="row">
                            <div class="col-md-6">
                                <ul className="list-unstyled">
                                    <li>Indonesia</li>
                                    <li>India</li>
                                    <li>Italy</li>
                                    <li>Franch</li>
                                </ul>
                            </div>
                            <div class="col-md-6">
                                <ul className="list-unstyled">
                                    <li>America</li>
                                    <li>Switzerland</li>
                                    <li>Canada</li>
                                    <li>England</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-3">
                        <h5>Instagram</h5>
                        <div className="row" style={{display:"flex",flexDirection:"row" ,justifyContent:"space-around" }}>
                            <div class="col-md-4">
                                <img src={image1} style={{ height: "70px", width: "70px",margin: "3px"}}/>
                            </div>
                            <div class="col-md-4">
                                <img src={image2} style={{height: "70px", width: "70px" ,margin: "3px"}}/>
                            </div>
                            <div class="col-md-4">
                                <img src={image3} style={{height: "70px", width: "70px",margin: "3px" }}/>
                            </div>
                        </div>
                        <div className="row" style={{display:"flex",flexDirection:"row" ,justifyContent:"space-around" }}>
                            <div class="col-md-4">
                                <img src={image4} style={{height: "70px", width: "70px" }}/>
                            </div>
                            <div class="col-md-4">
                                <img src={image5} style={{height: "70px", width: "70px" }}/>
                            </div>
                            <div class="col-md-4">
                                <img src={image6} style={{height: "70px", width: "70px"}}/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer;