import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CaptainDataContext } from "../context/CaptainContext";
import axios from "axios";

const CaptainProtectedWrappper = ({ children }) => {
  //   const { user } = React.useContext(UserDataContext);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const { captain, setCaptain } = React.useContext(CaptainDataContext);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    if (!token) {
      navigate("/captain/login");
    }

    axios
    .get(`${import.meta.env.VITE_BASE_URL}/api/v1/user/profile`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      if (
        response.status === 200 &&
        response?.data?.data?.role === "captain"
      ) {
        const data = response.data;
        setCaptain(data.data);
        setIsLoading(false);
      }
    }).catch((error)=>{
      console.log("error", error);
      localStorage.removeItem("token");
      navigate("/captain/login");
    })
  }, [token]);

  if (isLoading) {
    return <div>Loading...</div>;
  }
  return <>{children}</>;
};

export default CaptainProtectedWrappper;
