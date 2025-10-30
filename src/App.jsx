import React from "react";
import { Route, Routes } from "react-router-dom";
import Start from "./pages/Start";
import UserLogin from "./pages/UserLogin";
import UserSignUp from "./pages/UserSignUp";
import CaptainLogin from "./pages/CaptainLogin";
import CaptainSignUp from "./pages/CaptainSignUp";
import Home from "./pages/Home";
import UserProtectedWrappper from "./pages/UserProtectedWrappper";
import UserLogout from "./pages/UserLogout";
import CaptainHome from "./pages/CaptainHome";
import CaptainProtectedWrappper from "./pages/CaptainProtectedWrappper";

const App = () => {
  return (
    <div className="">
      <Routes>
        <Route path="/" element={<Start />} />
        <Route
          path="/home"
          element={
            <UserProtectedWrappper>
              <Home />
            </UserProtectedWrappper>
          }
        />
        <Route path="/login" element={<UserLogin />} />
        <Route path="/signup" element={<UserSignUp />} />
        <Route path="/captain/login" element={<CaptainLogin />} />
        <Route path="/captain/signup" element={<CaptainSignUp />} />
        <Route
          path="/user/logout"
          element={
            <UserProtectedWrappper>
              <UserLogout />
            </UserProtectedWrappper>
          }
        />
        <Route
          path="/captain/home"
          element={
            <CaptainProtectedWrappper>
              <CaptainHome />
            </CaptainProtectedWrappper>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
