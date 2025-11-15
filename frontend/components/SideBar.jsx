import React from "react";
import { FaPlus } from "react-icons/fa";

const sideBar = () => {
  return (
    <div className="mt-5 mx-5">
      <h1 className="fs-3 fw-bold">LOGO</h1>
      <div
        className="d-flex justify-content-center align-items-center  rounded-circle mt-5 mx-2 "
        style={{
          backgroundColor: "black",
          height: "50px",
          width: "50px",
          cursor: "pointer",
        }}
        data-bs-toggle="modal"
        data-bs-target="#exampleModal"
      >
        <FaPlus size={30} className="text-white" />
      </div>
    </div>
  );
};

export default sideBar;
