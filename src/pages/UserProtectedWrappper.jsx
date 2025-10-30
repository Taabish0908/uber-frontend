import React, { useState } from "react";
import { UserDataContext } from "../context/userContext";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";
const UserProtectedWrappper = ({ children }) => {
  //   const { user } = React.useContext(UserDataContext);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const { user, setUser } = React.useContext(UserDataContext);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
    axios
      .get(`${import.meta.env.VITE_BASE_URL}/api/v1/user/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        if (response.status === 200 && response?.data?.data?.role === "user") {
          const data = response.data;
          setUser(data.data);
          setIsLoading(false);
        }
      })
      .catch((error) => {
        console.log("error", error);
        localStorage.removeItem("token");
        navigate("/login");
      });
  }, [token]);
  if (isLoading) {
    return <div>Loading...</div>;
  }
  return <>{children}</>;
};

export default UserProtectedWrappper;
