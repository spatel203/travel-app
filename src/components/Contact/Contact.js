import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import "./Contact.css";
import slide from "./slide1.jpg";

function Contact() {
    return (
        <>
        <Header />
        <img
            src={slide}
            class="d-block w-100"
            alt="..."
            style={{ height: "700px" }}
        ></img>
        <div class="carousel-caption h-100 text-white d-flex flex-column justify-content-center align-items-center">
            <h5 className="fs-1">Contact</h5>
            <p className="fs-3">
                Pixel perfect design with awesome contents
            </p>
        </div>
       
        <div className="container-fluid">
            <div className="row g-4"> {/* g-4 adds spacing between columns */}
                
                {/* Left side - Form */}
                <div className="col-md-7 p-4 border">
                <h4><b>GET IN TOUCH</b></h4>
                <div className="p-4 border">
                    <textarea className="form-control mb-3" placeholder="Enter Message"/>
                    
                    <div className="row g-3 mb-3">
                    <div className="col-md-6">
                        <input className="form-control" placeholder="Enter your name"/>
                    </div>
                    <div className="col-md-6">
                        <input className="form-control" placeholder="Enter your email"/>
                    </div>
                    </div>

                    <input className="form-control mb-3" placeholder="Enter Subject"/>
                    
                    <button className="btn btn-secondary">Send</button>
                </div>
                </div>

                {/* Right side - Contact Info */}
                <div className="col-md-5 p-4 border">
                <h4><b>CONTACT INFORMATION</b></h4>
                <iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.4340344918573!2d72.56771617477091!3d23.044543915508875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xf9c5a8e6670804f%3A0xd56885365812e5e5!2sTech%20Amdavad%20LLP!5e0!3m2!1sen!2sin!4v1755594982332!5m2!1sen!2sin"
  width="600"
  height="450"
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>

                </div>
                
            </div>
</div>

        
        <Footer />
        </>
    )
}
export default Contact;