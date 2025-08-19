import "./signup.css";
import Header from "../Header/Header";

function Signup() {
  return (
    <>
    <form className="container w-25 mt-5 alignitem-center bg-secondary " >
        <h1 className="text-center">Signup</h1>
        <h6>First Name:</h6>
        <input type="text"></input>
        <h6>Last Name:</h6>
        <input type="text"></input>
        <h6>Email:</h6>
        <input type="email"></input>
        <h6>Password:</h6>
        <input type="password"></input>
        <button type="submit">Signup</button>
    </form>
    </>
  );
}

export default Signup;
