import { useState } from "react";
import type { ChangeEvent, SubmitEventHandler } from "react";
import type { UserType } from "../types";

interface UserFormProps {
    AddUser: (user: UserType) => void;
}

const UserForm = ({ AddUser }: UserFormProps) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [isActive, setIsActive] = useState(false);
    const [role, setRole] = useState<UserType["role"]>("user");

    const changeName = (e: ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
    };

    const changeEmail = (e: ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
    };

    const changeRole = (e: ChangeEvent<HTMLSelectElement>) => {
        if (e.target.value === "user") {
            setRole("user");
        }

        if (e.target.value === "editor") {
            setRole("editor");
        }

        if (e.target.value === "admin") {
            setRole("admin");
        }
    };

    const changeActive = (e: ChangeEvent<HTMLInputElement>) => {
        setIsActive(e.target.checked);
    };

    const submitForm: SubmitEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault();

        const newUser: UserType = {
            id: Date.now().toString(),
            name,
            email,
            isActive,
            role,
        };

        AddUser(newUser);
        setName("");
        setEmail("");
        setIsActive(false);
        setRole("user");
    };

    return (
        <form onSubmit={submitForm} className="border rounded p-4 shadow-sm">
            <h2 className="mb-4">Create user</h2>
            <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" value={name} onChange={changeName} className="form-control"/>
            </div>
            <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" value={email} onChange={changeEmail} className="form-control" />
            </div>
            <div className="mb-3">
                <label className="form-label">Role</label>
                <select value={role} onChange={changeRole} className="form-select">
                    <option value="user">User</option>
                    <option value="editor">Editor</option>
                    <option value="admin">Admin</option>
                </select>
            </div>
            <div className="form-check mb-4">
                <input
                    type="checkbox"
                    checked={isActive}
                    onChange={changeActive}
                    className="form-check-input"
                    id="active"
                />

                <label
                    htmlFor="active"
                    className="form-check-label"
                >
                    Active
                </label>
            </div>
            <button type="submit" className="btn btn-primary w-100">Add user</button>
        </form>
    );
};

export default UserForm;