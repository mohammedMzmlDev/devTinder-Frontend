import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../../utils/feedSlice";
import Card from "./Card";

const Feed = () => {
  const feedData = useSelector((state) => state.feed);
  const [users, setUsers] = useState();
  const dispatch = useDispatch();
  console.log("feedData", feedData);

  const getAllUsers = async () => {
    try {
      await axios
        .get(`${BASE_URL}user/requests/feed`, {
          withCredentials: true,
        })
        .then((res) => {
          dispatch(addFeed(res.data));
        })
        .catch((err) => console.log(err));
    } catch (error) {}
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  return (
    <>
      <div className="flex flex-col items-center">
        {feedData &&
          feedData.map((feed) => {
            // console.log("feed", feed);

            return <Card user={feed} />;
          })}
      </div>
    </>
  );
};

export default Feed;
