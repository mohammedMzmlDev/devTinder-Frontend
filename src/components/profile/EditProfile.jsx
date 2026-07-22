import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from "../../utils/constants";
import Card from "../feed/Card";
import { addUser } from "../../utils/userSlice";

const EditProfile = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState();
  const [gender, setGender] = useState("");
  const [about, setAbout] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [error, setError] = useState("");

  const data = useSelector((state) => state.user);
  const dispatch = useDispatch();
  useEffect(() => {
    setError("");

    setFirstName(data.firstName);
    setLastName(data.lastName);
    setAge(data.age);
    setGender(data.gender);
    setAbout(data.about);
    setPhotoURL(data.photoURL);
  }, []);

  const updateUser = () => {
    try {
      if (!firstName || !lastName || !age || !gender)
        throw new Error("Missing details");
      axios
        .patch(
          `${BASE_URL}profile/user/${data._id}`,
          {
            age,
            gender,
            photoURL,
          },
          { withCredentials: true },
        )
        .then((res) => {
          if (res.status == 200) alert("update successful");
          dispatch(addUser(res.data));
        })
        .catch((err) => {
          const apiMessage = err?.response?.data || "Login failed";
          setError(apiMessage);
        });
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <>
      <div className="flex justift-conter my-10">
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 mx-auto">
          <legend className="fieldset-legend">Profile Page</legend>

          <label className="label">First Name</label>
          <input
            type="text"
            className="input"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            disabled
          />

          <label className="label">Last Name</label>
          <input
            type="text"
            className="input"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            disabled
          />
          <label className="label">Age</label>
          <input
            type="number"
            className="input"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <label className="label">Gender</label>
          <input
            type="text"
            className="input"
            placeholder="Last Name"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          />
          <label className="label">About</label>
          <input
            type="text"
            className="input"
            placeholder="Age"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
          />
          <label className="label">Photo URL</label>
          <input
            type="text"
            className="input"
            placeholder="Age"
            value={photoURL}
            onChange={(e) => setPhotoURL(e.target.value)}
          />
          <p className="text-red-500">
            {error && "Error :"} {error}
          </p>
          <button className="btn btn-neutral mt-4" onClick={updateUser}>
            Update
          </button>
        </fieldset>
        <Card user={{ firstName, age, photoURL }} />
      </div>
    </>
  );
};

export default EditProfile;
