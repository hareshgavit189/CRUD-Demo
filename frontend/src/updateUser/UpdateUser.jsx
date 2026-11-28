import React, { useEffect, useState } from 'react';
import "./updateUser.css";
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const UpdateUser = () => {

    const users = {
        name: "",
        email: "",
        address: "",
    };

    const [user, setUser] = useState(users);
    const navigate = useNavigate();
    const {id} = useParams();

    const inputHandler = (e) => {
        const {name, value} = e.target;
        //console.log(name, value);

        setUser((prevUser) => ({
            ...prevUser,
            [name]: value
        }));
    }

    useEffect(() => {
        axios.get(`http://localhost:8000/api/user/${id}`)
        .then((response)=>{
            setUser(response.data);
        })
        .catch((error)=>{
            console.log("Error: ", error);
        })

    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.put(`http://localhost:8000/api/update/user/${id}`, user);

            toast.success(response.data.message, {position: "top-right"});

            navigate("/");

        } catch (error) {
            console.log("Error while updating user:", error);

            toast.error(error.response?.data?.message || "Error updating user", {position: "top-right"});
        }
    };

  return (
    <div className="updateUser">
        <Link to="/" type="button" className="btn-solid theme-secondary">
            <i className="fa-solid fa-backward"></i> Back 
        </Link>
        <h3>Update User</h3>

        <form className='updateUserForm' onSubmit={handleSubmit}>
            <div className="inputGroup">
                <label htmlFor="name">Name</label>
                <input 
                    type="text"
                    id="name"
                    value={user.name}
                    onChange={inputHandler}
                    name="name"
                    autoComplete='off' 
                    placeholder='Enter Your Name'
                />
            </div>
            <div className="inputGroup">
                <label htmlFor="email">E-mail</label>
                <input 
                    type="email"
                    id="email"
                    value={user.email}
                    onChange={inputHandler}
                    name="email"
                    autoComplete='off' 
                    placeholder='Enter Your Email'
                />
            </div>
            <div className="inputGroup">
                <label htmlFor="address">Address</label>
                <input 
                    type="text"
                    id="address"
                    value={user.address}
                    onChange={inputHandler}
                    name="address"
                    autoComplete='off' 
                    placeholder='Enter Your Adress'
                />
            </div>

            <div className="inputGroup">
                <button type="submit" className="btn-solid theme-primary">
                    Update
                </button>
            </div>
        </form>
    </div>
  )
}

export default UpdateUser;