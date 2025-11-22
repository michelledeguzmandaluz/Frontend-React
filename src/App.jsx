import { useState } from "react";
import Header from "./components/Header.jsx";
import UserCards from "./components/UserCards.jsx";

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [users, setUsers] = useState([]);

  const handleSubmit = (e) =>{
    e.preventDefault();

    const user = {name, email, password};
    

    setUsers([...users, user]);
    setName('');
    setEmail('');
    setPassword('');
    console.log(users);

    
  }
  
  /*let name = "Mitch";

  const changeName = () => {
    name = "Hazel";
    console.log(name);
  }*/

  return (
    <>
    <form onSubmit={handleSubmit}
    className="grid grid-cols-1 gap-2 items-start">

      <Header name = {"Michelle Daluz"} 
      course={"Bachelor of Science in Information Technology"}/>
    <div className="m-5 flex flex-col items-center justify-center space-y-3 items-start">
      <input 
        placeholder="Enter your name."
        type="text" 
        name="name" 
        id=""
        className="border-2 bg-pink-100 p-2 mb-4"
        onChange={(e) => setName(e.target.value)}
      />
    
    

      <input 
        placeholder="Enter your email."
        type="text" 
        name="email" 
        id=""
        className="border-2 bg-pink-100 p-2 mb-4"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input 
        placeholder="Enter your password."
        type="text" 
        name="password" 
        id=""
        className="border-2 bg-pink-100 p-2 mb-4"
        onChange={(e) => setPassword(e.target.value)}
      />

      <h3 className="hover:bg-pink-700 font-bold text-2xl font-mono">Name: {name}</h3>
      <h3 className="hover:bg-pink-700 font-bold text-2xl font-mono">Email: {email}</h3>
      <h3 className="hover:bg-pink-700 font-bold text-2xl font-mono">Password: {password}</h3>
      <button type="submit"className="border-2">Save</button>
      </div>
      </form>
      <UserCards users= {users}/>
    </>
  )
}

export default App
