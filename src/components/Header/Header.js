import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquareInstagram,faGooglePlusG,faLinkedinIn, faFacebook, } from '@fortawesome/free-brands-svg-icons';
import logo from "./logo.png";
import "./header.css";
import { faPhone } from "@fortawesome/free-solid-svg-icons";

function Header() {
  const navigate = useNavigate();

  function handleAbout() {
    navigate("/aboutus");
  }

  function handleDestination() {
    navigate("/Destination");
  }

  function handleBlog(){
    navigate("/Blog");
  }

  function handleContact(){
    navigate("/Contact");
  }

  function handleHome(){
    navigate("/");
  }
  return (
    <nav class="navbar navbar-expand-lg bg-body-tertiary sticky-top ">
      <div class="container-fluid">
        <img src={logo} style={{height:"50px",width:"150px", marginRight:"20px"}}/>
      
        <div class="collapse navbar-collapse" id="navbarTogglerDemo03">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <a class="nav-link active" aria-current="page" onClick={handleHome} href="#">
                Home
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link active" aria-current="page" href="#" onClick={handleAbout}>
                About
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link active" aria-current="page" href="#" onClick={handleDestination}>
                Destination
              </a>
            </li>
            {/* <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#"
                id="pagesDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Pages
              </a>
              <ul class="dropdown-menu" aria-labelledby="pagesDropdown">
                <li><a class="dropdown-item" href="#">Destination Details</a></li>
                <li><a class="dropdown-item" href="#">Elements</a></li>
              </ul>
            </li>
            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#"
                id="pagesDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Blog
              </a>
              <ul class="dropdown-menu" aria-labelledby="pagesDropdown">
                <li><a class="dropdown-item" href="#" onClick={handleBlog}>Blog</a></li>
                <li><a class="dropdown-item" href="#">Single-Blog</a></li>
              </ul>
            </li> */}

            <li class="nav-item">
              <a class="nav-link active" aria-current="page" onClick={handleContact}  href="#">
                Contact
              </a>
            </li>
        </ul>
        </div>
        <div class="collapse navbar-collapse " id="navbarTogglerDemo03">
          <ul class="navbar-nav  ms-auto mb-2 mb-lg-0 ">
              <li class="nav-item">
              <a class="nav-link active text-secondary" aria-current="page" href="#">
                <FontAwesomeIcon icon={faPhone} size="lg"  />10(256)-928 256
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link active text-secondary" aria-current="page" href="https://www.instagram.com">
                <FontAwesomeIcon icon={faSquareInstagram} size="lg"  />
              </a>
            </li>
            <li>
              <a class="nav-link active text-secondary" aria-current="page" href="https://plus.google.com">
                <FontAwesomeIcon icon={faGooglePlusG} size="lg" />
              </a>
            </li>
            <li>
              <a class="nav-link active text-secondary" aria-current="page" href="https://linkedin.com">
                <FontAwesomeIcon icon={faLinkedinIn} size="lg" />
              </a>
            </li>
            <li>
              <a class="nav-link active text-secondary" aria-current="page" href="https://facebook.com">
                <FontAwesomeIcon icon={faFacebook} size="lg" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
