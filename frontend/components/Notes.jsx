import React, { useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
const Notes = ({ title, date, hendleUpdateNote }) => {
  const [show, setShow] = useState(false);

  const hendleShow = () => {
    setShow(!show);
  };
  return (
    <>
      <>
        <div
          className="card  position-relative"
          style={{ width: "18rem", backgroundColor: "#FEC971" }}
        >
          <div className="card-body position-relative">
            <h5 className="card-title">{title}</h5>
            <div className="buttomConttent">
              <div className="date d-flex justify-content-between align-item-center">
                <h5 className="fs-6">{date}</h5>
                {show && (
                  <div className="dropDownn">
                    <FaEdit
                      size={20}
                      cursor={"pointer"}
                      data-bs-toggle="modal"
                      data-bs-target="#updateModal"
                      onClick={hendleUpdateNote}
                    />
                    <MdDelete
                      size={22}
                      cursor={"pointer"}
                      color="red"
                      data-bs-toggle="modal"
                      data-bs-target="#deleteEmployeeModal"
                      onClick={hendleUpdateNote}
                    />
                  </div>
                )}
                <div className="" onClick={hendleShow}>
                  <BsThreeDotsVertical size={22} cursor={"pointer"} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    </>
  );
};

export default Notes;
