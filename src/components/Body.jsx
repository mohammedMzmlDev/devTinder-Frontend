import { Outlet, useNavigate } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";
import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userSlice";

const Body = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userData = useSelector((state) => state.user);
  const fetchUser = async () => {
    try {
      await axios
        .get(`${BASE_URL}profile/profile`, {
          withCredentials: true,
        })
        .then((res) => {
          dispatch(addUser(res.data));
        });
      console.log("THis is after await");
    } catch (error) {
      navigate("/login");
    }
  };
  useEffect(() => {
    if (!userData) fetchUser();
  }, []);
  return (
    <>
      <NavBar />
      <Outlet />
      <Footer />
    </>
  );
};

export default Body;
