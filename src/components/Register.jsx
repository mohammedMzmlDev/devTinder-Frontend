import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import { validator } from "react-validation";

const Register = () => {
  const [firstName, setFirstName] = useState();
  const [lastName, setLastName] = useState();
  const [age, setAge] = useState();
  const [gender, setGender] = useState();
  const [photoURL, setPhotoURL] = useState();
  const [emailID, setEmailID] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogin = async () => {
    try {
      if (!emailID || !password)
        throw new Error("EmailId and Password required");
      /* if (!validator.isEmail(emailID)) {
        throw new Error(`${value} is not a valid email.`);
      } */
      await axios
        .post(
          `${BASE_URL}auth/signup`,
          {
            firstName,
            lastName,
            emailID,
            password,
            age,
            gender,
          },
          { withCredentials: true },
        )
        .then((res) => {
          console.log("res", res);
          dispatch(addUser(res.data.user));
          return navigate("/profile");
        })
        .catch((err) => {
          const apiMessage = err?.response?.data?.message || "Login failed";
          setError(apiMessage);
        });
    } catch (error) {
      setError(error.message ? error.message : "Login failed");
    }
  };
  return (
    <>
      <div className="flex justift-conter my-10">
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 mx-auto">
          <legend className="fieldset-legend">Login</legend>

          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            placeholder="Email"
            value={emailID}
            onChange={(e) => setEmailID(e.target.value)}
          />

          <label className="label">Password</label>
          <input
            type="password"
            className="input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <label className="label">First Name</label>
          <input
            type="text"
            className="input"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <label className="label">Last Name</label>
          <input
            type="text"
            className="input"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
          <label className="label">Age</label>
          <input
            type="number"
            className="input"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn m-1">
              {gender ? gender : "Select Gender"}
            </div>
            <ul
              tabIndex="-1"
              className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
            >
              <li onClick={(e) => setGender("Male")}>Male</li>
              <li onClick={(e) => setGender("Female")}>Female</li>
            </ul>
          </div>
          <p className="text-red-500">
            {error && "Error :"} {error}
          </p>
          <button className="btn btn-neutral mt-4" onClick={handleLogin}>
            Create Account
          </button>
          <button
            className="btn btn-neutral mt-4"
            onClick={() => navigate("/login")}
          >
            Already have an account? Login
          </button>
        </fieldset>
      </div>
    </>
  );
};

export default Register;
