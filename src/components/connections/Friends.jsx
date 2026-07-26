import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../../utils/constants";
import { addFriends } from "../../utils/friendsSlice";
import { useDispatch, useSelector } from "react-redux";

const Friends = () => {
  const dispatch = useDispatch();
  const friends = useSelector((state) => state.friends);
  useEffect(() => {
    getFriends();
  }, []);

  const getFriends = async () => {
    try {
      await axios
        .get(`${BASE_URL}request/connections`, { withCredentials: true })
        .then((res) => {
          dispatch(addFriends(res.data));
        })
        .catch((err) => {
          const apiMessage = err?.response?.data || "Login failed";
          setError(apiMessage);
          console.log("err login", apiMessage, err);
        });
    } catch (error) {}
  };
  return (
    <div className="flex justify-center my-10">
      <h1 className="text-bold text-2xl">Friends</h1>
      <div>
        {friends &&
          friends.map((con) => {
            const { firstName } = con.fromUserId;
            return <p>{firstName}</p>;
          })}
      </div>
    </div>
  );
};
export default Friends;
