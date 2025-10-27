import UserForm  from "./UserForm";
import UserList from "./UserList";
import {useState} from 'react';

function UserInfo(){

  // user state
  let[users,setUsers]=useState([]);

  // functions to modify state
  const handleCreateUser=async(newUser)=>{
    console.log(newUser)
    let res=await fetch('http://localhost:3000/users',
      {method:"POST",
      headers:{'Content-Type':"application/json"},
      body:JSON.stringify(newUser)

      })
      console.log("res:",res)
      if(res.status==='201'){
        setUsers([...users,newUser])
      }
  };
  const handleDeleteUser=()=>{};
  const handleUpdateUser=()=>{};
  return(
    <div className="row">
      <div className="col-md-6">
        <UserForm handleCreateUser={handleCreateUser} />
      </div>
      <div className="col-md-6">
        <UserList users={users} handleDeleteUser={handleDeleteUser} handleUpdateUser={handleUpdateUser} /></div>
      
      
    </div>
  )
}


export default UserInfo;