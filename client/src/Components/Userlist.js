import React, { useState } from "react";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Card from 'react-bootstrap/Card';
import Col from 'react-bootstrap/Col';
import { useCustomContext } from "../Context/MyContext";
import Button from "react-bootstrap/Button";
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import axios from "axios"

function Userlist(){

  const { FilteredUsers, deleteUser } = useCustomContext();
  const [updateId, setUpdateId] = useState("")
  const [firstName, setFirstName] = useState("")
  const [surName, setSurName] = useState("")
  const [userName, setUserName] = useState("")
  const [email, setEmail] = useState("")
  const [dateBirth, setDateBirth] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [showFormUpdate, setShowFormUpdate] = useState(false)


  const editUserForm = async (id) => {
    const response = await axios.get(
      `http://localhost:5000/users/` + id
    );

    setUserName(response.data.Username)
    setFirstName(response.data.Firstname)
    setSurName(response.data.Surname)
    setEmail(response.data.Email)
    setDateBirth(response.data.DateBirth)
    setPhoneNumber(response.data.Phonenumber)
    setUpdateId(id)
    setShowFormUpdate(true) 
  }

  const updateItemForm = async (e) => {
    await axios
      .put(`http://localhost:5000/users/` + updateId, {
          Firstname: firstName,
          Surname: surName,
          Username: userName,
          Email: email,
          DateBirth: dateBirth,
          Phonenumber: phoneNumber
      }).then((response) => {
        setShowFormUpdate(false);
        window.location.reload()
      }).catch(function(error) {
        console.log(error)
      })
  }

  const closeEditUserForm = async () => {
    setShowFormUpdate(false)
  }

  return(
        <Container>
            <Row xs={1} md={2} xl={3}>
            {FilteredUsers.map( 
            (item) => (
              <Col>
                <Card style={{ width: '18rem' }} className="user">
                <Card.Body>
                  <Card.Title className="user-title">{item.Firstname+ " " +item.Surname}</Card.Title>
                  <div className="user-details">
                    <div>Usuario: {item.Username} </div>
                    <div>Correo: {item.Email} </div>
                    <div>Fecha de Nac: {item.DateBirth} </div>
                  </div>
                  <Button variant="primary" onClick={() => { editUserForm(item.Id) }} >
                    Editar
                  </Button>{' '}
                  <Button variant="danger" onClick={() => { deleteUser(item.Id) }}>
                    Eliminar
                  </Button>
                </Card.Body>
              </Card>
              </Col>
            ))}
            </Row>
            <Modal show={showFormUpdate} onHide={() => { closeEditUserForm() }}>
                <Modal.Header closeButton>
                    <Modal.Title>Editar Usuario</Modal.Title>
                </Modal.Header>
                <Form>
                    <Modal.Body>
                            <Form.Group className="mb-3">
                                <Form.Label>Nombre</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="agregue su nombre"
                                    id="firstname"
                                    name="firstname"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Apellido</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="agregue su apellido"
                                    id="surname"
                                    name="surname"
                                    value={surName}
                                    onChange={(e) => setSurName(e.target.value)}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Usuario</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="agregue un nick"
                                    id="username"
                                    name="username"
                                    value={userName}
                                    onChange={(e) => setUserName(e.target.value)}
                                    disabled
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="agregue su correo"
                                    id="email"
                                    name="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Fecha de nacimiento</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="agregue su fecha de nac."
                                    id="datebirth"
                                    name="datebirth"
                                    value={dateBirth}
                                    onChange={(e) => setDateBirth(e.target.value)}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Teléfono</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="agregue su número de cel"
                                    id="phonenumber"
                                    name="phonenumber"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                />
                            </Form.Group>
                        
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => { closeEditUserForm() }}>
                            Cerrar
                        </Button>
                        <Button variant="primary" onClick={updateItemForm}>
                            Guardar
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </Container>
        
  )
}

export default Userlist;