import type { UserType } from "../types";

interface UserItemProps {
    user: UserType;
}

const UserItem = ({ user }: UserItemProps) => {
    return (
        <div className="card">
            <div className="card-body">
                <h4 className="card-title">
                    {user.name}
                </h4>

                <p className="card-text mb-2">
                    {user.email}
                </p>

                <p className="mb-1">
                    <strong>Role:</strong>{" "}
                    {user.role}
                </p>

                <p className="mb-0">
                    <strong>Status:</strong>{" "}
                    {user.isActive
                        ? "Active"
                        : "Not active"}
                </p>
            </div>
        </div>
    );
};

export default UserItem;