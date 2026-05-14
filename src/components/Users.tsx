import UserItem from "./UserItem";
import type { UserType } from "../types";

interface UsersProps {
    users: UserType[];
}

const Users = ({ users }: UsersProps) => {
    return (
        <div className="border rounded p-4 shadow-sm">
            <h2 className="mb-4">Users list</h2>
            {users.length === 0
                ? (<p>No users yet.</p>)
                : (
                    <div className="d-flex flex-column gap-3">
                      {users.map((user) => (<UserItem key={user.id} user={user}/>))}
                    </div>
                )
            }
        </div>
    );
};

export default Users;