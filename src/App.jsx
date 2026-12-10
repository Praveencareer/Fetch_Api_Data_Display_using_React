import { useEffect, useState } from "react";
import "./App.css";
import Card from "./components/card/Card";

const App = () => {
  
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errordata, setErrorData] = useState("");

  useEffect(()=>{
    async function fetchUsers(){
      setIsLoading(true);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      console.log(data);
      setUsers(data);
    } catch (error) {
      console.log(error);
      setErrorData("Error Loading Data......")
    }
    finally{
      setIsLoading(false);
    }
  }
  fetchUsers();
  },[])
  
  if(isLoading){
    return <p id="loader">Loading</p>
  }

  return (
    <>
    <h1 id="heading">User List</h1>
     <p className="errorData">{errordata}</p>
    <div id="errorshow">

    </div>
    <div id="container">

      {
        users.map((user)=>{
         return <Card key={user.id} user={user}/>
        })
      }

    </div>

    
    </>
  )
}

export default App
