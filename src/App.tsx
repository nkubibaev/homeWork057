import './App.css'
import {useState} from "react";
import type { UserType } from "./types";
import Users from "./components/Users.tsx";
import UserForm from "./components/UserForm.tsx";

const App = () => {
  const [users, setUsers] = useState<UserType[]>([]);

  const addUser = (user: UserType) => {
        setUsers((prevState) => [...prevState, user]);
  };

  return (
    <div>
        <h1>Some Users</h1>
        <UserForm AddUser={addUser} />
      <Users users={users} />
    </div>
  )
};

export default App
