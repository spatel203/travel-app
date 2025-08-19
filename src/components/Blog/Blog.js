import "./Blog.css";
import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import image1 from "./indonesia.jpg";

function Blog() {
    return (
        <>
            <Header />
            <div className="container-fluid p-0">
                <img src={image1} className="img-fluid  w-100"  style={{height: "500px",objectFit: "cover",objectPosition: "center" }}/>
            </div>
            <Footer/>
        </>
    )
};
export default Blog;



