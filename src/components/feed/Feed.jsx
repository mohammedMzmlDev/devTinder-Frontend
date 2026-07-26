import axios from "axios";
import { useEffect, useState } from "react";
import { BASE_URL } from "../../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addFeed } from "../../utils/feedSlice";
import Card from "./Card";

const Feed = () => {
  const feedData = useSelector((state) => state.feed);
  // console.log("feedData", feedData[0]);

  const [users, setUsers] = useState();
  const [cardIndex, setCardIndex] = useState(0);
  const dispatch = useDispatch();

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

  const moveToNextCardHandler = () => {
    setCardIndex(cardIndex + 1);
  };

  return (
    <>
      <div className="flex flex-col items-center">
        {cardIndex > feedData?.length - 1 ? (
          <h1>You've reached the limit</h1>
        ) : (
          feedData && (
            /* feedData.map((feed) => {
            // console.log("feed", feed);

            return <Card user={feed} />;
          }) */
            <Card
              user={feedData[cardIndex]}
              moveNextAction={moveToNextCardHandler}
            />
          )
        )}
      </div>
    </>
  );
};

export default Feed;
