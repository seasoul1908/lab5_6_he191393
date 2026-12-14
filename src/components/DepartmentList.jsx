import React from 'react'
import { useAppContext } from '../provider/AppProvider'
import { Container, Form } from 'react-bootstrap';

function DepartmentList() {
    const { departments, selectedDepIds, toggleDepParam } = useAppContext();

    return (
        <Container>
            <h3 style={{ background: "black", color: "white" }}>Department Filter</h3>
            <Form>
                {departments.map((dep) => (
                    <Form.Check
                        key={dep.id}
                        type="checkbox"
                        id={`dep-${dep.id}`}
                        label={dep.depName}
                        value={dep.id}
                        checked={selectedDepIds.includes(String(dep.id))}
                        onChange={() => toggleDepParam(dep.id)}
                    />
                ))}
            </Form>
        </Container>
    )
}

export default DepartmentList