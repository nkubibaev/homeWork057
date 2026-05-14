import './App.css'
import {useState} from "react";
import type { UserType } from "./types";
import Users from "./components/Users.tsx";

const App = () => {
  const [users, setUsers] = useState<UserType[]>([]);

  return (
    <div>
      <Users users={users} />
    </div>
  )
};

export default App
