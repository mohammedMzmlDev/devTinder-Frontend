import axios from "axios";
import { BASE_URL } from "../../utils/constants";
import { modifyFeed } from "../../utils/feedSlice";
import { useDispatch } from "react-redux";

const Card = ({ user, moveNextAction }) => {
  const dispatch = useDispatch();
  const connectHandler = async () => {
    // http://localhost:3000/request/review/Interested/6a56298bf324a1a98a298ec2
    await axios
      .post(
        `${BASE_URL}request/send/Interested/${user._id}`,
        {},
        { withCredentials: true },
      )
      .then((res) => {
        if (res.status == 200) {
          alert("Request sent");
          // moveNextAction();
          dispatch(modifyFeed(user._id));
        } else {
          alert("debug code");
        }
      })
      .catch((err) => {
        console.log("in err", err);

        const apiMessage = err?.response?.data || "Failed to send request";
        alert(apiMessage);
      });
  };
  const passHandler = async () => {
    await axios
      .post(
        `${BASE_URL}request/send/Ignored/${user._id}`,
        {},
        { withCredentials: true },
      )
      .then(() => {
        // alert("Ignored");
      })
      .catch((err) => {
        const apiMessage = err?.response?.data || "Failed to pass request";
        alert(apiMessage);
      });
    moveNextAction();
  };
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img src={user.photoURL} alt="image" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          {user.firstName} | {user.age}
        </h2>
        <p>{user.about}</p>
        <div className="card-actions justify-end">
          <button className="btn btn-primary" onClick={connectHandler}>
            Connect
          </button>
          <button className="btn btn-primary" onClick={passHandler}>
            Pass
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
