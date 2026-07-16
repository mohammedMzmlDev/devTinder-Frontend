import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [emailID, setEmailID] = useState("mark@gmail.com");
  const [password, setPassword] = useState("mark@123");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogin = () => {
    try {
      const res = axios.post(
        `${BASE_URL}auth/login`,
        {
          emailID,
          password,
        },
        { withCredentials: true },
      );
      res.then((res) => {
        console.log("res", res);
        dispatch(addUser(res.data.user));
        return navigate("/feed");
      });
    } catch (error) {
      console.log("err", error);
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

          <button className="btn btn-neutral mt-4" onClick={handleLogin}>
            Login
          </button>
        </fieldset>
      </div>
    </>
  );
};

export default Login;
