import React, { useEffect, useState } from "react";
import { API_URL } from "../api";
import Swal from "sweetalert2";
import { useLocation, useNavigate, useParams } from "react-router-dom";

export default function AddEmployee() {
    const navigate = useNavigate();
    const location = useLocation();
    const { id } = useParams();
    const employee = location.state?.employee;
    const isEditing = Boolean(id);

    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [department, setDepartment] = useState("");
    const [role, setRole] = useState("");
    const [salary, setSalary] = useState("");

    useEffect(() => {
        if (employee) {
            setName(employee.name || "");
            setUsername(employee.username || "");
            setEmail(employee.email || "");
            setPassword(employee.password || "");
            setDepartment(employee.department || "");
            setRole(employee.role || "");
            setSalary(employee.salary || "");
            return;
        }

        if (isEditing && id) {
            fetch(`${API_URL}/`)
                .then((response) => response.json())
                .then((data) => {
                    const matchedEmployee = data.find((item) => String(item.id) === String(id));
                    if (matchedEmployee) {
                        setName(matchedEmployee.name || "");
                        setUsername(matchedEmployee.username || "");
                        setEmail(matchedEmployee.email || "");
                        setPassword(matchedEmployee.password || "");
                        setDepartment(matchedEmployee.department || "");
                        setRole(matchedEmployee.role || "");
                        setSalary(matchedEmployee.salary || "");
                    }
                })
                .catch((error) => {
                    console.error(error);
                });
        }
    }, [employee]);

    function handleSubmit() {
        const payload = { name, username, email, password, department, role, salary };
        const url = isEditing ? `${API_URL}/${id}` : `${API_URL}/`;
        const method = isEditing ? "PUT" : "POST";

        fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        })
            .then((response) => response.json())
            .then((data) => {
                Swal.fire({
                    icon: "success",
                    title: isEditing ? "Employee updated" : "Employee created",
                    text: data.message || "Saved successfully"
                });
                navigate("/");
            })
            .catch((error) => {
                console.error(error);
                Swal.fire({
                    icon: "error",
                    title: "Request failed",
                    text: error.message
                });
            })

    }


    return (
        <>
            <div>
                <label htmlFor="name">Enter Name:-</label>
                <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
                <label htmlFor="username">Enter Username:-</label>
                <input type="text" id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
            </div>
            <div>
                <label htmlFor="email">Enter Email:-</label>
                <input type="text" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
                <label htmlFor="password">Enter Password:-</label>
                <input type="text" id="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div>
                <label htmlFor="department">Enter Department:-</label>
                <input type="text" id="department" value={department} onChange={(e) => setDepartment(e.target.value)} />
            </div>
            <div>
                <label htmlFor="role">Enter Role:-</label>
                <input type="text" id="role" value={role} onChange={(e) => setRole(e.target.value)} />
            </div>
            <div>
                <label htmlFor="salary">Enter Salary:-</label>
                <input type="text" id="salary" value={salary} onChange={(e) => setSalary(e.target.value)} />
            </div>
            <div>
                <button type="submit" onClick={handleSubmit}>{isEditing ? "Update" : "Submit"}</button>
            </div>
        </>
    )
}
