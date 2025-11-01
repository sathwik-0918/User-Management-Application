import { First } from "react-bootstrap/esm/PageItem";
import UserForm from "./UserForm";
import UserList from "./UserList";
import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { useForm } from "react-hook-form";

function UserInfo() {
  let { register, handleSubmit, setValue } = useForm();

  // user state
  let [users, setUsers] = useState([]);
  let [error, setError] = useState("");

  // to deal with modal
  let [show, setShow] = useState(false);
  const handleShow = () => {
    setShow(true);
  };
  const handleClose = () => {
    setShow(false);
  };

  // functions to modify state
  const handleCreateUser = async (newUser) => {
    try {
      let res = await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });
      console.log("res:", res);
      if (res.status === 201) {
        setUsers([...users, newUser]);
        setError("");
        handleReadUsers();
      }

      if (res.status === 404) {
        setError(res.statusText);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  // delete user

  const handleDeleteUser = async (id) => {
    let res = await fetch(`http://localhost:3000/users/${id}`, {
      method: "DELETE",
    });
    let removedUser = await res.json();
    console.log(removedUser);
    if (res.status === 200) {
      handleReadUsers();
    }
  };

  const handleUpdateUser = (userObjectToEdit) => {
    console.log(userObjectToEdit);
    // open modal
    handleShow();
    // display data of existing user in edit form
    setValue("id", userObjectToEdit.id);
    setValue("username", userObjectToEdit.username);
    setValue("dob", userObjectToEdit.dob);
    setValue("email", userObjectToEdit.email);
  };
  const handleReadUsers = async () => {
    let res = await fetch("http://localhost:3000/users");
    let usersData = await res.json();
    setUsers(usersData);
  };

  const saveModifiedUser = async (modifiedUserObj) => {
    // console.log(modifiedUserObj);
    handleClose();
    // update existing user in json-server with modified user object(HTTP PUT)
    let res = await fetch(`http://localhost:3000/users/${modifiedUserObj.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(modifiedUserObj),
    });
    console.log(res);
    if (res.status === 200) {
      // read latest details
      handleReadUsers();
    }
  };

  useEffect(() => {
    handleReadUsers();
  }, []);

  return (
    <div className="row">
      <div className="col-md-6">
        {error.length !== 0 && (
          <p className="text-danger fs-2 text-center">{error}</p>
        )}
        <UserForm handleCreateUser={handleCreateUser} />
      </div>
      <div className="col-md-6">
        <UserList
          users={users}
          handleDeleteUser={handleDeleteUser}
          handleUpdateUser={handleUpdateUser}
        />
      </div>
      {/* modal to update user resource */}
      <Modal show={show}>
        <Modal.Dialog>
          <Modal.Header closeButton>
            <Modal.Title>Update User info</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <form onSubmit={handleSubmit(saveModifiedUser)}>
              {/* input elements */}
              <input
                disabled
                type="text"
                {...register("id")}
                id=""
                className="form-control mb-3"
                placeholder="ID"
              />
              <input
                type="text"
                {...register("username")}
                id=""
                className="form-control mb-3"
                placeholder="User Name"
              />
              <input
                type="date"
                id=""
                {...register("dob")}
                className="form-control mb-3"
              />
              <input
                type="email"
                {...register("email")}
                id=""
                className="form-control mb-3"
                placeholder="Email"
              />
              <button className="btn btn-success" type="submit">
                Save
              </button>
            </form>
          </Modal.Body>
        </Modal.Dialog>
      </Modal>
    </div>
  );
}

export default UserInfo;
