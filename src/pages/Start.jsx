import React from "react";
import { Link } from "react-router-dom";

const Start = () => {
  return (
    <div className="">
      <div className="h-screen pt-8 flex justify-between flex-col w-full lg:w-1/4 bg-cover bg-center  bg-[url(https://images.unsplash.com/photo-1619059558110-c45be64b73ae?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dHJhZmZpYyUyMGxpZ2h0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600)]">
        <img
          className="w-16 ml-8"
          src="https://freelogopng.com/images/all_img/1659768779uber-logo-white.png"
          alt=""
        />
        <div className="bg-white py-5 px-5 pb-7">
          <h2 className="text-3xl font-bold lg:flex justify-center">Get Started with Uber</h2>
          <Link to='/login' className="flex justify-center w-full bg-black text-white py-3 rounded mt-5 lg:justify-center ">Continue</Link>
        </div>
      </div>
    </div>
  );
};

export default Start;
