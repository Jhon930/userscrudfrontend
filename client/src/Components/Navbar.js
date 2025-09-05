import React from 'react';
import './Navbar.css';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { useCustomContext } from '../Context/MyContext';
import {Toaster} from 'react-hot-toast'

function Navbars () {

    const { show, form, handleShow, handleClose, handleSubmit, handleChange } = useCustomContext();

    return (
        <Navbar bg="dark" data-bs-theme="dark">
            <Container>
                <Navbar.Brand>UsersManager</Navbar.Brand>
                <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                <Navbar.Collapse id="responsive-navbar-nav">
                <Nav className="me-auto"></Nav>
                <Nav>
                   <Button variant="primary" onClick={handleShow}>Crear</Button>
                    <Modal show={show} onHide={handleClose}>
                        <Modal.Header closeButton>
                            <Modal.Title>Agregar Usuario</Modal.Title>
                        </Modal.Header>
                        <Form onSubmit={handleSubmit}>
                            <Modal.Body>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Nombre</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="agregue su nombre"
                                            id="firstname"
                                            name="firstname"
                                            value={form.Firstname}
                                            onChange={handleChange}
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Apellido</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="agregue su apellido"
                                            id="surname"
                                            name="surname"
                                            value={form.Surname}
                                            onChange={handleChange}
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Usuario</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="agregue un nick"
                                            id="username"
                                            name="username"
                                            value={form.Username}
                                            onChange={handleChange}
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Email</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="agregue su correo"
                                            id="email"
                                            name="email"
                                            value={form.Email}
                                            onChange={handleChange}
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Fecha de nacimiento</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="agregue su fecha de nac."
                                            id="datebirth"
                                            name="datebirth"
                                            value={form.DateBirth}
                                            onChange={handleChange}
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Teléfono</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="agregue su número de cel"
                                            id="phonenumber"
                                            name="phonenumber"
                                            value={form.Phonenumber}
                                            onChange={handleChange}
                                        />
                                    </Form.Group>
                                
                            </Modal.Body>
                            <Modal.Footer>
                                <Button variant="secondary" onClick={handleClose}>
                                    Cerrar
                                </Button>
                                <Button variant="primary" type="submit">
                                    Agregar
                                </Button>
                            </Modal.Footer>
                        </Form>
                    </Modal>
                </Nav>
                </Navbar.Collapse>
                <Toaster
                    position="top-right"
                    gutter={8}  
                    toastOptions={
                        {
                        style: {
                            background: '#fff',
                            color: 'black',
                        },
                        success: {
                            duration: 2000,
                            iconTheme: {
                            primary: 'green',
                            secondary: 'black',
                            },
                        }
                        }
                    }
                />
            </Container>
        </Navbar>
    )
}

export default Navbars
