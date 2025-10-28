import { First } from "react-bootstrap/esm/PageItem";
import UserForm  from "./UserForm";
import UserList from "./UserList";
import {useEffect, useState} from 'react';

function UserInfo(){

  // user state
  let[users,setUsers]=useState([]);
  let[error,setError]=useState("");

  // functions to modify state
  const handleCreateUser=async(newUser)=>{
    try{
    let res=await fetch('http://localhost:3000/users',
      {method:"POST",
      headers:{'Content-Type':"application/json"},
      body:JSON.stringify(newUser)

      })
      console.log("res:",res)
      if(res.status===201){
        setUsers([...users,newUser]);
        setError('');
        handleReadUsers()
      }

      if(res.status===404){
        setError(res.statusText)
      }
    }catch(err){
      setError(err.message)
    }

  };

  // delete user

  const handleDeleteUser=async(id)=>{
    let res=await fetch(`http://localhost:3000/users/${id}`,{method:"DELETE"})
    let removedUser=await res.json()
    if(res.status===200){
      handleReadUsers()
    }
  };

  const handleUpdateUser=()=>{};
  const handleReadUsers=async()=>{
    let res=await fetch('http://localhost:3000/users')
    let usersData=await res.json()
    setUsers(usersData)
  }

  useEffect(()=>{
    handleReadUsers()
  },[])

  return(
    <div className="row">
      <div className="col-md-6">
        {error.length !== 0 && <p className="text-danger fs-2 text-center">{error}</p>}
        <UserForm handleCreateUser={handleCreateUser} />
      </div>
      <div className="col-md-6">
        <UserList users={users} handleDeleteUser={handleDeleteUser} handleUpdateUser={handleUpdateUser} /></div>
      
      
    </div>
  )
}


export default UserInfo;