import React, { useState } from 'react'
import { Badge, Button, Container, Form, Table } from 'react-bootstrap'
import { useAppContext } from '../provider/AppProvider';

function EmployeeDirectory() {
    const { employees, departments, selectedDepId } = useAppContext();
    const [searchTerm, setSearchTerm] = useState("");
    const findDepartment = (id) => {
        const dept = departments.find((d) => String(d.id) === String(id));
        if (!dept) return "";
        return dept.depName;
    }

    const countDepentdents = (id) => {
        const employee = employees.find((emp) => String(emp.id) === String(id));
        if (!employee) return "";
        return employee.dependents.length;
    }
    const empFullName = (id) => {
        const employee = employees.find((emp) => String(emp.id) === String(id));
        if (!employee) return "";
        return `${employee.empName.lastName} ${employee.empName.firstName}`
    }

    const keyword = searchTerm.trim().toLowerCase();
    const filteredEmployees = employees.filter((emp) => {
        const matchDepartment =
            selectedDepId === "" || String(emp.depId) === String(selectedDepId);
        const fullName = `${emp.empName.firstName} ${emp.empName.lastName}`.toLowerCase();
        const reverseFullName = `${emp.empName.lastName} ${emp.empName.firstName}`.toLowerCase();
        const depName = findDepartment(emp.depId).toLowerCase();
        const matchSearch =
            keyword === "" ||
            fullName.includes(keyword) ||
            reverseFullName.includes(keyword) ||
            String(emp.id).toLowerCase().includes(keyword) ||
            depName.includes(keyword);
        return matchDepartment && matchSearch;
    }).sort((a, b) => Number(b.empSalary) - Number(a.empSalary));
    return (
        <Container>
            <h1 style={{ fontWeight: "bold" }}>Employee Directory</h1>
            <div className="d-flex justify-content-start ">
                <Form.Control
                    type="text"
                    placeholder="Enter title to search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <Table bordered hover responsive>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Full Name</th>
                        <th>Salary</th>
                        <th>Department</th>
                        <th>Dependents</th>
                        <th>Participating Projects (Total Hours)</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredEmployees.map((emp) => {
                        return (
                            <tr key={emp.id}>
                                <td>{emp.id}</td>
                                <td>{empFullName(emp.id)}</td>
                                <td>{emp.empSalary} VNĐ</td>
                                <td>{findDepartment(emp.depId)}</td>
                                <td className='text-center'>
                                    <Badge bg="warning" text="dark">
                                        {countDepentdents(emp.id)}
                                    </Badge></td>
                                <td>Test</td>
                                <td className='d-flex'>
                                    <Button size='sm' variant="success" >Detail</Button>
                                    <Button size='sm' variant="warning">Edit</Button>
                                    <Button size='sm' variant="danger">Delete</Button>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </Table>
        </Container>
    )
}

export default EmployeeDirectory