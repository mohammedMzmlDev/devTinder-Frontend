import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../../utils/constants";
import { addFriends } from "../../utils/friendsSlice";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

const Friends = () => {
  const dispatch = useDispatch();
  const navigation = useNavigate();
  const friends = useSelector((state) => state.friends);
  const currentUser = useSelector((state) => state.user);
  useEffect(() => {
    getFriends();
  }, []);

  const getFriends = async () => {
    try {
      await axios
        .get(`${BASE_URL}request/connections`, { withCredentials: true })
        .then((res) => {
          dispatch(addFriends(res.data));
          console.log("friends", friends);
        })
        .catch((err) => {
          const apiMessage = err?.response?.data || "Login failed";
          setError(apiMessage);
          console.log("err login", apiMessage, err);
        });
    } catch (error) {}
  };

  const friendsCard = (user) => {
    return (
      <div className="card w-96 bg-base-100 card-xs shadow-sm">
        <div className="card-body">
          <h2 className="card-title">
            {user.firstName}&nbsp;&nbsp;
            {user.lastName}
          </h2>

          <div className="justify-end card-actions">
            <Link to={`/chat/${user._id}`}>
              <button className="btn btn-primary">Chat Now</button>
            </Link>
            <button
              className="btn btn-primary"
              onClick={() => navigation(`/chat/${user._id}`)}
            >
              Chat Now
            </button>
          </div>
        </div>
      </div>
    );
  };
  return (
    <>
      <h1 className="text-bold text-2xl">Friends</h1>
      <div className="flex justify-center my-10">
        <div>
          {friends &&
            friends.map((con) => {
              const { firstName } =
                con.fromUserId._id == currentUser._id
                  ? con.toUserId
                  : con.fromUserId;
              return friendsCard(
                con.fromUserId._id == currentUser._id
                  ? con.toUserId
                  : con.fromUserId,
              );
            })}
        </div>
      </div>
    </>
  );
};
export default Friends;
