import { Container, Row, Col, Form, Navbar, Nav } from "react-bootstrap";
import { useState } from "react";
import DepartmentList from "./DepartmentList";
import EmployeeDirectory from "./EmployeeDirectory";

const Home = () => {
    return (
        <Container>
            <Row>
                <Col md={4}>
                    <DepartmentList />
                </Col>
                <Col md={8}>
                    <EmployeeDirectory />
                </Col>
            </Row>
        </Container>
    );
};

export default Home;