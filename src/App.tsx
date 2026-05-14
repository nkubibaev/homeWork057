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
      <div className="container py-5">
        <h1 className="mb-4 text-center"style={{marginLeft: "-150px"}}>Some Users</h1>
          <div className="row g-4">
              <div className="col-md-5">
                  <UserForm AddUser={addUser} />
              </div>

              <div className="col-md-7">
                  <Users users={users} />
              </div>
          </div>
    </div>
  )
};

export default App
