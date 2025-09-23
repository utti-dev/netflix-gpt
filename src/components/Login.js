import React, { useState } from 'react'
import Header from './Header'

const Login = () => {
  const [isSignInForm, setIsSignInForm]=useState(true);
  const toggleSignInForm = ()=>{
    setIsSignInForm(!isSignInForm);
  }
  return (
    <div>
      <Header />
      <div>
        <img
          className="absolute bg-cover bg-center min-h-screen"
          src="https://assets.nflxext.com/ffe/siteui/vlv3/c95abc7a-8124-4630-bb7a-3b160bdc6de3/web/IN-en-20250915-TRIFECTA-perspective_d3d87aa7-58ed-4c6b-98dc-231ed05ba675_large.jpg"
          alt="Logo"
        />
      </div>
      <div className="flex items-center justify-center min-h-screen">
        <form className="bg-black bg-opacity-70 w-6/12 absolute mx-auto my-auto left-0 right-0 text-white p-8 text-lg">
          <h1 className="font-bold colo p-2 m-2">
            {" "}
            {isSignInForm ? "Sign In" : "Sign Up"}
          </h1>
          {!isSignInForm && (
            <input
              type="text"
              placeholder="User Name"
              className="p-2 m-2 w-full rounded-sm"
            />
          )}
          <input
            type="text"
            placeholder="Email Address"
            className="p-2 m-2 w-full rounded-sm"
          />
          <input
            type="password"
            placeholder="Enter Password"
            className="p-2 m-2 w-full rounded-sm"
          />
          <button className="bg-white rounded-sm block bg-red-600 w-full p-2 m-2">
            {isSignInForm ? "Sign In" : "Sign Up"}
          </button>
          <p className="py-4 cursor-pointer" onClick={toggleSignInForm}>
            {isSignInForm
              ? "New to Netflix? Sign Up"
              : "Already Registered. Sign In"}
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login
