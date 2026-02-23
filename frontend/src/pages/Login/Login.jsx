/* eslint-disable react/no-unescaped-entities */

import { useState } from "react";
import { Link } from "react-router-dom";
import UseLogin from "../../hooks/UseLogin";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { loading, login } = UseLogin();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // console.log(username, password, " login ");
    await login(username, password);
  };

  return (
    <div className="flex flex-col items-center justify-center min-w-96 mx-auto ">
      <div className=" h-full w-full rounded-md bg-clip-padding backdrop-filter backdrop-blue-none bg-opacity-40 border border-gray-10  shadow-md bg-white-500 p-5 ">
        <h1 className="text-2xl font-semibold text-center text-white-500 ">
          {" "}
          Login
          <span className="text-blue-500"> ChatApp</span>
        </h1>

        <form onSubmit={handleSubmit}>
          <div>
            <label className="label p-2">
              <span className=" text-base label-text"> username : </span>{" "}
            </label>
            <input
              type="text"
              placeholder="enter your user name"
              className="w-full input file-input-bordered h-10"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <label className="label p-2">
              <span className=" text-base label-text"> password : </span>{" "}
            </label>
            <input
              type="password"
              placeholder="enter your password"
              className="w-full input file-input-bordered h-10"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div>
            <Link
              to={"/signup"}
              className="text-md hover:underLine hover:text-blue-500 mt-2 inline-block  "
            >
              {"Don't"} have an account?
            </Link>
          </div>
          <div>
            <button className="btn btn-block btn-md mt-2 " disabled={loading}>
              {" "}
              {loading ? (
                <span className="loading loading-spinner"></span>
              ) : (
                "   Login   "
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
