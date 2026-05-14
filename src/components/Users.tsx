import UserItem from "./UserItem";
import type { UserType } from "../types";

interface UsersProps {
    users: UserType[];
}

const Users = ({ users }: UsersProps) => {
    return (
        <div>
            <h2>Users list</h2>
            {users.length === 0
                ? (<p>No users yet.</p>)
                : (users.map((user) => <UserItem key={user.id} user={user} />)
            )}
        </div>
    );
};

export default Users;