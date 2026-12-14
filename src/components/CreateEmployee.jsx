import React, { useState } from 'react';
import { Alert, Button, Container, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { instance } from '../lib/axios';
import { useAppContext } from '../provider/AppProvider';

function CreateEmployee() {
    const { departments, setEmployees } = useAppContext();
    const navigate = useNavigate();

    const [lastName, setLastName] = useState("");
    const [firstName, setFirstName] = useState("");
    const [empSalary, setEmpSalary] = useState("");
    const [empGender, setEmpGender] = useState("Male");
    const [empBirthdate, setEmpBirthdate] = useState("");
    const [depId, setDepId] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!lastName.trim() || !firstName.trim() || !empSalary || !empBirthdate || !depId) {
            setError("Please fill in all required fields.");
            return;
        }

        const newEmployee = {
            empName: {
                firstName: firstName.trim(),
                lastName: lastName.trim(),
            },
            empSalary: Number(empSalary),
            empGender,
            empBirthdate,
            depId: Number(depId),
            supervisorId: null,
            dependents: [],
        };

        try {
            const res = await instance.post("/employees", newEmployee);
            setEmployees((prev) => [...prev, res.data]);
            navigate("/");
        } catch (err) {
            console.log(err);
            setError("Failed to create employee. Please try again.");
        }
    };

    return (
        <Container className="mt-4" style={{ maxWidth: "600px" }}>
            <h2 className="mb-4" style={{ fontWeight: "bold" }}>Create Employee</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="lastName">
                    <Form.Label>Last Name (Họ)</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter last name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="firstName">
                    <Form.Label>First Name (Tên)</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter first name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="empSalary">
                    <Form.Label>Salary (Mức lương)</Form.Label>
                    <Form.Control
                        type="number"
                        min="0"
                        placeholder="Enter salary"
                        value={empSalary}
                        onChange={(e) => setEmpSalary(e.target.value)}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="empGender">
                    <Form.Label>Gender (Giới tính)</Form.Label>
                    <Form.Select
                        value={empGender}
                        onChange={(e) => setEmpGender(e.target.value)}
                    >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3" controlId="empBirthdate">
                    <Form.Label>Birthdate</Form.Label>
                    <Form.Control
                        type="date"
                        value={empBirthdate}
                        onChange={(e) => setEmpBirthdate(e.target.value)}
                    />
                </Form.Group>

                <Form.Group className="mb-4" controlId="depId">
                    <Form.Label>Department (Phòng ban)</Form.Label>
                    <Form.Select
                        value={depId}
                        onChange={(e) => setDepId(e.target.value)}
                    >
                        <option value="">-- Select Department --</option>
                        {departments.map((dep) => (
                            <option key={dep.id} value={dep.id}>
                                {dep.depName}
                            </option>
                        ))}
                    </Form.Select>
                </Form.Group>

                <div className="d-flex gap-2">
                    <Button variant="primary" type="submit">
                        Create Employee
                    </Button>
                    <Button variant="secondary" type="button" onClick={() => navigate("/")}>
                        Cancel
                    </Button>
                </div>
            </Form>
        </Container>
    );
}

export default CreateEmployee;
