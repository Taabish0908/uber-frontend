import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const UserLogout =  () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  console.log("token", token);

    axios
      .get(`${import.meta.env.VITE_BASE_URL}/api/v1/user/logout`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        if (response.status === 200) {
          localStorage.removeItem("token");
          navigate("/login");
        }
      });
//   try {
//     const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/v1/user/logout`, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     })
//     if (response.status === 200) {
//       localStorage.removeItem("token");
//       navigate("/login");
//     }
//   } catch (error) {
//     throw error;
//   }
  return <div>UserLogout</div>;
};

export default UserLogout;
