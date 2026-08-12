import React from "react";
import { useState, useEffect } from "react";
import { API_URL } from "../api";
import { useNavigate } from "react-router-dom";



export default function Employee() {
    const [employee, setEmployee] = useState([]);
    const navigate = useNavigate();

    function loadEmployeeData() {
        fetch(`${API_URL}/`)
            .then((response) => response.json())
            .then((data) => {
                console.log(data);
                setEmployee(data);
            })

    }
    useEffect(() => {
        loadEmployeeData();
    }, []);

    return (
        <>
            <div>
                <button type="button" onClick={() => navigate("/add")}>Add Employee</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Role</th>
                        <th>Salary</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>

                    {employee &&
                        employee.map((e) => (
                            <tr key={e.id}>
                                <td>{e.name}</td>
                                <td>{e.username}</td>
                                <td>{e.email}</td>
                                <td>{e.department}</td>
                                <td>{e.role}</td>
                                <td>{e.salary}</td>
                                <td>
                                    <button
                                        type="button"
                                        onClick={() => navigate(`/edit/${e.id}`, { state: { employee: e } })}
                                    >
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))}
                </tbody>
            </table>
        </>

    )


}