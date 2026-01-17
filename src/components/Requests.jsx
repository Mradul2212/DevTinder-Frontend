import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addRequests } from "../utils/requestSlice";
import RequestCard from "./RequestCard";

const Requests = () => {
  const dispatch = useDispatch();
  const requests = useSelector((store) => store.request);

  const getRequests = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/requests", {
        withCredentials: true,
      });
      dispatch(addRequests(res?.data?.data));
    } catch (err) {
      if(err.status === 404) dispatch(addRequests([]));
      console.error(err);
    }
  };

  useEffect(() => {
    getRequests();
  }, []);

  if (!requests) return;
  if (!requests.length)
    return (
      <h1 className="font-semibold text-2xl text-center my-8">
        No pending requests !
      </h1>
    );

  return (
    <div className="my-8">
      <h1 className="font-semibold text-3xl text-center mb-8">
        Requests received
      </h1>
      <div className="justify-items-center">
        {requests.map((request) => (
          <RequestCard key={request._id} data={request} />
        ))}
      </div>
    </div>
  );
};

export default Requests;
