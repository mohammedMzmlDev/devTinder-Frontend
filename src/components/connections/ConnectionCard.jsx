import axios from "axios";
import { BASE_URL } from "../../utils/constants";
import { removeRequestReceived } from "../../utils/connections";
import { useDispatch } from "react-redux";

const ConnectionCard = ({ photoURL, firstName, age, gender, about, _id }) => {
  const dispatch = useDispatch();
  const acceptConnection = async () => {
    try {
      await axios
        .post(
          `${BASE_URL}request/review/Accepted/${_id}`,
          {},
          { withCredentials: true },
        )
        .then((res) => {
          if (res.status) {
            alert("Request Accpted");
            dispatch(removeRequestReceived(_id));
          }
        })
        .catch((err) => {
          alert("Something went wrong! Please try again");
        });
    } catch (error) {
      alert("Something went wrong! Please try again");
    }
  };
  const rejectConnection = async () => {
    // Rejected
    try {
      await axios.post;
    } catch (error) {
      alert("Something went wrong! Please try again");
    }
  };
  return (
    <>
      <div className="flex justify-between items-center m-4 p-4 rounded-lg bg-base-300 w-2/3 mx-auto">
        <div>
          <img
            src={photoURL}
            alt="Photo"
            className="w-20 h-20 rounded-b-full"
          />
        </div>
        <div className="text-left mx-4 w-[44%]">
          <h2 className="font-bold text-xl">{firstName}</h2>
          {age && gender && <p>{age + " " + gender}</p>}
          {about && <p>{about}</p>}
        </div>
        <div>
          <button className="btn btn-primary mx-2">Reject</button>
          <button className="btn btn-secondary mx-2" onClick={acceptConnection}>
            Accept
          </button>
        </div>
      </div>
    </>
  );
};

export default ConnectionCard;
