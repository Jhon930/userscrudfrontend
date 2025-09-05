import { useState, useContext, createContext, useEffect } from "react";
import toast from 'react-hot-toast'

const MyContext = createContext("");

export const useCustomContext = () => {
    return useContext(MyContext);
}

const CustomContextProvider = ({ children }) => {

    const API_BASE= 'http://localhost:5000/users';

    const [items, setItems] = useState([]);
    const [showA, setShowA] = useState(false);
    const [FilteredUsers, setFilteredUsers] = useState([]);
    const [show, setShow] = useState(false);
    const [showEdit, setShowEdit] = useState(false);
    const [form, setForm] = useState({title: "", description: ""});

    const handleClose = () =>setShow(false); 
    const handleShow = () => setShow(true);
    const handleShowEdit = () => setShowEdit(true);
    const handleCloseEdit = () => setShowEdit(false); 
    const notify = () => toast.success('Has agregado un usuario');
    const notify2 = () => toast.success('Usuario ya no se encuentra');

    useEffect(() => {
        getUsers();
    }, []);

    const addTaskModal = async (form) => {
        await fetch(API_BASE, {
            method: "POST",
            headers: {
                "content-type" : "application/json"
            },
            body: JSON.stringify({Firstname: form.firstname, Surname: form.surname, Username: form.username, Email: form.email, DateBirth: form.datebirth, Phonenumber: form.phonenumber})
        }).then(res => res.json())
    }

    const handleChange = (e) => {
        console.log(e)
        setForm((prevFormData) => ({...prevFormData, [e.target.name]: e.target.value}));
    }


    const handleSubmit = async (e) => {
        e.preventDefault();
        await addTaskModal(form)
        setForm('');
        handleClose();
        getUsers();
        getFilteredUsers("todo");
        notify();
    }

    const getUsers = () => {
        fetch(API_BASE)
        .then(res => res.json())
        .then(data => { setFilteredUsers(data) })
        .catch(err => console.error(err))
      }
    
    const getUser = (userId) => {
        fetch(API_BASE + '/' + userId)
        .then(res => res.json())
        .then(data => { setFilteredUsers(data) })
        .catch(err => console.error(err))
    }
    
    const getFilteredUsers = () => {
        fetch(API_BASE)
        .then(res => res.json())
        .catch(err => console.error(err))
      }
    
    const handleFilterClick = (status) => {
        if(status === "all") {
            getUsers();
        } else if(status === "todo" || status === "done") {
            getFilteredUsers(status);
        } else {
            setFilteredUsers(items);
        }
    }

    const editUserStatus = async (taskId) => {
        await fetch(API_BASE + '/' + taskId, {
          method: "PUT",
          headers: {
            "content-type" : "application/json"
          },
          body: JSON.stringify({status: 'done', color: 'success'})
        })
        getFilteredUsers("done");
    }

    const deleteUser = async (userId) => {
        await fetch(API_BASE + '/' + userId, {
          method: "DELETE"
        })
        notify2();
        getUsers();
    }
    

    return (
        <MyContext.Provider value = {{items, showA, FilteredUsers, show, showEdit, form, handleClose, handleShow, addTaskModal, handleChange, handleSubmit, handleFilterClick, editUserStatus, deleteUser, handleShowEdit, handleCloseEdit, getUser  }}>
            {children}
        </MyContext.Provider>
    )

}


export { MyContext, CustomContextProvider }