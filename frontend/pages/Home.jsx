import React, { useEffect, useState } from "react";
import SideBar from "../components/sideBar";
import NavBar from "../components/NavBar";
import Notes from "../components/Notes";
import NoteModal from "../components/NoteModal";
import { dele, get, post, put } from "../services/apiAndPont";
import toast from "react-hot-toast";
import UpdateModal from "../components/UpdateModal";
import DeleteModal from "../components/DeleteModal";
const Home = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [updateNote, setupdateNote] = useState("");
  const [notesID, setNotesID] = useState("");
  const [refresh, setRefresh] = useState(false);
  if (notes) {
    console.log("NOTES", notes);
  }
  useEffect(() => {
    const getNotes = async () => {
      try {
        const request = await get("/notes/getnotes");
        const response = request.data;
        setNotes(response.notes);
        console.log("res", response);
      } catch (err) {
        console.log(err);
      }
    };
    getNotes();
  }, [refresh]);

  const formDate = (dateString) => {
    const option = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, option);
  };
  const hendleCreateNote = async () => {
    try {
      const request = await post("/notes/createnote", { title });
      const response = request.data;
      console.log("createnoteResponse", response);
      if (response.success) {
        toast.success(response.message);
        setRefresh(!refresh);
      }
    } catch (err) {
      if (err.response) {
        toast.error(err.message.data.message);
      }
      console.log(err);
    }
  };
  const hendleUpdateNote = async () => {
    try {
      const request = await put(`/notes/updatenote/${notesID}`, {
        title: updateNote,
      });
      const response = request.data;
      console.log(response);
      if (response.success) {
        toast.success(response.message);
        setRefresh(!refresh);
      }
    } catch (err) {
      if (err.response) {
        toast.error(err.message.data.message);
      }
      console.log(err);
    }
  };
  const handelNotesDelete = async () => {
    try {
      const request = await dele(`/notes/deletenote/${notesID}`);
      const response = request.data;
      console.log(response);
      if (response.success) {
        toast.success(response.message);
        setRefresh(!refresh);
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
      <NoteModal
        title={"Create Note"}
        value={title}
        handleTitleChange={(e) => setTitle(e.target.value)}
        hendleCreateNote={hendleCreateNote}
      />
      <UpdateModal
        title={"update notes"}
        value={updateNote}
        handleTitleChange={(e) => setupdateNote(e.target.value)}
        hendleUpdateNote={hendleUpdateNote}
      />
      <DeleteModal handelNotesDelete={handelNotesDelete} />
      <div className="containre-fluid">
        <div className="row">
          <div className="col-lg-2 col-md-2 min-vh-100 shadow">
            <SideBar></SideBar>
          </div>
          <div className="col-lg-10 col-md-10">
            <NavBar />
            <div className="mt-3 mx-5">
              <h1 className="fs-2 fw-bold">NOTES</h1>
            </div>

            <div className="row mt-4 mx-5">
              {notes &&
                notes.map((ele) => {
                  return (
                    <div className="col-md-4 mb-5 col-lg-4">
                      <h1>
                        <Notes
                          date={formDate(ele.createdAt)}
                          title={ele.title}
                          hendleUpdateNote={() => setNotesID(ele._id)}
                        />
                      </h1>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
