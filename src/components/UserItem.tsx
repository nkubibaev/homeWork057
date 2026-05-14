import type { UserType } from "../types";

interface UserItemProps {
    user: UserType;
}

const UserItem = ({ user }: UserItemProps) => {
    return (
        <div>
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>Role: {user.role}</p>
            <p>Active: {user.isActive ? "Yes" : "No"}</p>
        </div>
    );
};

export default UserItem;