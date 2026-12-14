import React from 'react'
import { useAppContext } from '../provider/AppProvider'
import { Container, Form } from 'react-bootstrap';

function DepartmentList() {
    const { departments, selectedDepId, setSelectedDepId } = useAppContext();

    return (
        <Container>
            <h3 style={{ background: "black", color: "white" }}>Department Filter</h3>
            <Form>
                <Form.Check
                    type="radio"
                    id="dep-all"
                    name="department"
                    label="All"
                    value=""
                    checked={selectedDepId === ""}
                    onChange={(e) => setSelectedDepId(e.target.value)}
                />
                {departments.map((dep) => (
                    <Form.Check
                        key={dep.id}
                        type="radio"
                        id={`dep-${dep.id}`}
                        name="department"
                        label={dep.depName}
                        value={dep.id}
                        checked={String(selectedDepId) === String(dep.id)}
                        onChange={(e) => setSelectedDepId(e.target.value)}
                    />
                ))}
            </Form>
        </Container>
    )
}

export default DepartmentList