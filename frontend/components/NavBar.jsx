import React from "react";
import { post } from "../services/apiAndPont";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const NavBar = () => {
  const Navigate = useNavigate();
  const handlelogOut = async () => {
    try {
      const request = await post("/auth/logOut");
      const response = request.data;
      console.log(response);
      if (response.success) {
        toast.success(response.message);
        Navigate("/login");
      }
    } catch (err) {
      console.log(err);
      if (err.response) {
        toast.error(err.message.data.message);
      }
    }
  };
  return (
    <>
      <nav className="navbar">
        <div className="container-fluid p-5">
          <input
            type="text"
            name=""
            id=""
            placeholder="Search notes..."
            className="mx-3 searchinput"
          />
          <button
            className="btn bg-dark text-white mx-3"
            onClick={handlelogOut}
          >
            LogOut
          </button>
        </div>
      </nav>
    </>
  );
};

export default NavBar;
