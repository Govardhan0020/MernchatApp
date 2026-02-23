import { Link } from 'react-router-dom'
import GenderCheckbox from './GenderCheckbox'
import { useState } from 'react'
import useSignUp from "../../hooks/useSignUp"

function Signup() {
  const[inputs,setInputs] = useState({
    fullName : "",
    username : "",
    password : "",
    confirmPassword : "",
    gender : ""
  })
const handleCheckBox = (gender) => {
  setInputs({...inputs,gender})
}

const { loasing , signup } = useSignUp();

const handleSubmit = async (e) => {
  e.preventDefault();
  console.log(inputs, " inputs ")
  await signup(inputs);

}

  return (
    <div className="flex flex-col items-center justify-center min-w-96 mx-auto ">
    <div className=" h-full w-full rounded-md bg-clip-padding backdrop-filter backdrop-blue-none bg-opacity-40 border border-gray-10  shadow-md bg-white-500 p-5 ">
      <h1 className="text-2xl font-semibold text-center text-white-500 ">
        {" "}
        SignUp
        <span className="text-blue-500"> ChatApp</span>
      </h1>

      <form onSubmit={handleSubmit}>
      <div>
          <label className="label p-2">
            <span className=" text-base label-text"> full name : </span>{" "}
          </label>
          <input
            type="text"
            placeholder="enter your full name"
            className="w-full input file-input-bordered h-10"
            value={inputs.fullName}
            onChange={(e) => setInputs({ ...inputs, fullName : e.target.value})}
          />
        </div>
        <div>
          <label className="label p-2">
            <span className=" text-base label-text"> username : </span>{" "}
          </label>
          <input
            type="text"
            placeholder="enter your user name"
            className="w-full input file-input-bordered h-10"
            value={inputs.username}
            onChange={(e) => setInputs({ ...inputs, username : e.target.value})}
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
            value={inputs.password}
            onChange={(e) => setInputs({ ...inputs, password : e.target.value})}
          />
        </div>
        <div>
          <label className="label p-2">
            <span className=" text-base label-text"> confirm password : </span>{" "}
          </label>
          <input
            type="password"
            placeholder="enter your confirm password"
            className="w-full input file-input-bordered h-10"
            value={inputs.confirmPassword}
            onChange={(e) => setInputs({ ...inputs, confirmPassword : e.target.value})}
          />
        </div>
        <div>
          <GenderCheckbox onCheckboxChange={handleCheckBox} selectedGender={inputs.gender} />
        </div>
        <div>
          <Link
            to={"/login"}
            className="text-md hover:underLine hover:text-blue-500 mt-2 inline-block "
          >
            {" "}
           Already have an account?{" "}
          </Link>
        </div>
        <div>
          <button className="btn btn-block btn-md" 
           disabled={loasing}
          > 
          { loasing ? <span className='loading loading-spinner'> </span>: " Sign Up " }
        </button>
        </div>
      </form>
    </div>
  </div>  )
}

export default Signup