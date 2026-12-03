import { useEffect, useState } from "react";
import API from "../../components/api";

function AdminDashboard() {
    const[userdata, setUserdata] = useState([]);
      useEffect( () => {
    const getdata = async()=>{
        try {
      const response = await API.get("/api/user/getUserbyId");
      if (response.data.success === true) {
        setUserdata(response.data.data);
      } else {
        console.log(response.data.message);
      }
    } catch (error) {
      console.error(error.response.data);
    }
    }
    getdata()
  }, []);

    return (
<div className="text-center">
        <h1>Admin Dashboard</h1>
        <table>
            <thead>
                <tr>
                <th>S.no</th>
                <th>User id</th>
                <th>Name</th>
                <th>email</th>
                <th>rollNumber</th>
                </tr>
            </thead>
            <tbody>
              {userdata.map((user,index)=>(
                <tr key={user._id}>
                        <td>{index+1}</td>
                        <td>{user._id}</td>
                         <td>{user.name}</td>
                         <td>{user.email}</td>
                         <td>{user.rollNumber}</td>
                </tr>
              ))}
            </tbody>
        </table>
        </div>
    );
}

export default AdminDashboard;
