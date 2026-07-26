import axios from "axios";
import { useEffect } from "react";
import { BASE_URL } from "../../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequestReceived } from "../../utils/connections";
import Card from "../feed/Card";
import ConnectionCard from "./ConnectionCard";

const Connections = () => {
  const dispatch = useDispatch();
  const receivedConnections = useSelector(
    (state) => state.connections.requestReceived,
  );
  console.log("receivedConnections", receivedConnections);

  useEffect(() => {
    getConnectionsReceived();
  }, []);
  const getConnectionsReceived = async () => {
    try {
      await axios
        .get(`${BASE_URL}user/requests/received`, {
          withCredentials: true,
        })
        .then((res) => dispatch(addRequestReceived(res.data)))
        .catch((err) => {
          const apiMessage = err?.response?.data || "Login failed";
          setError(apiMessage);
          console.log("err login", apiMessage, err);
        });
    } catch (error) {}
  };
  if (receivedConnections?.length == 0) {
    return (
      <div className="flex justify-center my-10">
        <h1 className="text-bold text-2xl">No Connections Found</h1>
      </div>
    );
  }
  return (
    <>
      <div className="flex justify-center my-10">
        <h1 className="text-bold text-2xl">Connections</h1>
        <div>
          {receivedConnections &&
            receivedConnections.map((con) => {
              const { photoURL, firstName, age, gender, about, _id } =
                con.fromUserId;
              return (
                <ConnectionCard
                  _id={_id}
                  key={con._id}
                  photoURL={photoURL}
                  firstName={firstName}
                  age={age}
                  gender={gender}
                  about={about}
                />
              );
            })}
        </div>
      </div>
    </>
  );
};

export default Connections;
