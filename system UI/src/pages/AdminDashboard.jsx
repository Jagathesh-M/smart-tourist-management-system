import React,{useEffect,useState} from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard(){

    const navigate = useNavigate();
    const [bookings,setBookings] = useState([]);

    useEffect(()=>{
        loadBookings();
    },[]);

    const loadBookings = async ()=>{
        const res = await API.get("/admin/bookings");
        setBookings(res.data);
    }

    return(
        <div className="dashboard-container">

            <h1>Admin Dashboard</h1>

            <button onClick={()=>navigate("/")}>
                Logout
            </button>

            <h2>All User Bookings</h2>

            <table border="1" width="100%">
            <thead>
            <tr>
                <th>Destination</th>
                <th>User Email</th>
                <th>Location</th>
                <th>Date</th>
            </tr>
            </thead>

            <tbody>
            {
            bookings.map(b=>(
                <tr key={b.id}>
                    <td>{b.destinationName}</td>
                    <td>{b.userEmail}</td>
                    <td>{b.location}</td>
                    <td>{b.bookingDate}</td>
                </tr>
            ))
            }
            </tbody>

            </table>

        </div>
    )
}

export default AdminDashboard;