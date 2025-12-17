import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table } from "react-bootstrap";

const UsersData = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        axios
            .get("http://localhost:5000/api/auth/users")
            .then((res) => {
                // console.log("Users data:", res.data);
                setUsers(res.data)
            })
            .catch((err) => console.error(err));
    }, []);

    return (
        <div className="container mt-4">
            <h4 className="mb-3 text-center">User List</h4>

            <Table bordered hover striped responsive className="shadow-sm text-center">
                <thead className="table-primary">
                    <tr>
                        <th>S. No</th>
                        <th>Full Name</th>
                        <th>Email</th>
                        <th>Contact</th>
                        {/* <th>Action</th> */}
                    </tr>
                </thead>
                <tbody>
                    {users.map((u, index) => (
                        <tr key={u._id}>
                            <td>{index + 1}</td>
                            <td>{u.firstName} {u.lastName}</td>
                            <td>{u.email}</td>
                            <td>{u.contact}</td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
};

export default UsersData;
