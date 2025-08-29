import { useState } from "react";
import axios from "axios";

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3000/users/signup",
        formData
      );
      setMessage(res.data.message);
      window.location.href = "/login"; // redirect to login page
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="col-10 d-flex align-items-center w-80 mx-auto my-5">
        <div className="mt-5">
          <img
            className="w-100 "
            src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.svg"
            alt="Phone image"
          />
        </div>

        <div className="w-50 mx-5 d-flex flex-column mt-5">
          <h2 className="fw-bold fs-2 align-self-center mb-4">Welcome Back</h2>
          <input
            className="form-control my-3 mb-2 py-2 px-3 fs-6"
            type="name"
            name="name"
            placeholder="Enter your full name"
            onChange={handleChange}
          />
          <input
            className="form-control my-3 mb-2 py-2 px-3 fs-6"
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />
          <input
            className="form-control my-3 py-2 px-3 fs-6"
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
          />
          {message && (
            <p style={{ color: "red", fontSize: "12px" }}>{"*" + message}</p>
          )}
          <button className="btn btn-dark mt-4 py-2 fs-6 mb-4" type="submit">
            Signup
          </button>
          <hr />
          <button className="btn btn-dark mt-4 py-2 fs-6 mb-4" type="submit">
            <i class="fa-brands fa-google"></i> Continue with Google
          </button>
        </div>
      </div>
    </form>
  );
}
