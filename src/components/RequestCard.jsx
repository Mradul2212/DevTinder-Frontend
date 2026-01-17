import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useState } from "react";

const RequestCard = ({ data }) => {
  const { _id, senderId } = data;
  const { firstName, lastName, age, gender, photoUrl, about } = senderId;

  const [showButton, setShowButton] = useState(0);

  const reviewRequest = async (status) => {
    try {
      const res = await axios.post(
        BASE_URL + "/request/review/" + status + "/" + _id,
        {},
        { withCredentials: true }
      );
      setShowButton(status === "accepted" ? 1 : 2);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="card card-side bg-base-300 shadow-sm w-1/2 my-4">
      <figure>
        <img src={photoUrl} alt="User" className="w-40" />
      </figure>
      <div className="card-body">
        <h2 className="card-title font-medium text-xl">
          {firstName + " " + lastName}
        </h2>
        {age && gender && <p>{age + ", " + gender}</p>}
        <p>{about}</p>
        <div className="card-actions justify-end">
          {(showButton === 0 || showButton === 1) && (
            <button
              className={`btn ${showButton ? "btn-disabled" : "btn-secondary"}`}
              onClick={() => reviewRequest("accepted")}
            >
              {"Accept" + (showButton === 1 ? "ed" : "")}
            </button>
          )}
          {(showButton === 0 || showButton === 2) && (
            <button
              className={`btn ${showButton ? "btn-disabled" : "btn-primary"}`}
              onClick={() => reviewRequest("rejected")}
            >
              {"Reject" + (showButton === 2 ? "ed" : "")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequestCard;
