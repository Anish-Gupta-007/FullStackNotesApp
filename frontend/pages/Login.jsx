import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { post } from "../services/apiAndPont";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();

  const [value, setValue] = useState({
    userName: "",
    email: "",
    password: "",
  });
  const hanldeChange = (e) => {
    setValue({
      ...value,
      [e.target.name]: e.target.value,
    });
  };
  const hendleSubmit = async (e) => {
    e.preventDefault();
    try {
      const request = await post("/auth/login", value);
      const response = request.data;
      console.log("res", response);
      console.log(response);
      if (response.success) {
        toast.success(response.message);
        navigate("/");
      }
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message);
      }
      console.log(error);
    }
  };
  return (
    <>
      <div className="container min-vh-100 d-flex justify-content-center align-items-center ">
        <div className="form-container border shadow p-5 rounded-4 bg-white">
          <h2 className="text-center mb-4 fw-bold">Login</h2>
          <form className="d-flex flex-column" onSubmit={hendleSubmit}>
            <div className="form-group mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>

              <input
                type="email"
                // value={value.email}
                onChange={hanldeChange}
                name="email"
                className="form-control"
                placeholder="Email"
                aria-label="Email"
                aria-describedby="basic-addon2"
              />
            </div>

            <div className="form-group mb-3">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                // value={value.password}s
                onChange={hanldeChange}
                name="password"
                className="form-control"
                placeholder="Enter your password"
                id="password"
              />
            </div>

            <button className="btn btn-success w-100 mb-3">Login</button>

            <div className="text-center">
              <p>
                Don't have an account?
                <Link to={"/register"}>Register</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
