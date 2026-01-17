import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionSlice";
import ConnectionCard from "./ConnectionCard";

const Connections = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.connection);

  const getConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      dispatch(addConnections(res?.data?.data));
    } catch (err) {
      if(err.status === 404) dispatch(addConnections([]));
      console.error(err);
    }
  };

  useEffect(() => {
    getConnections();
  }, []);

  if (!connections) return;
  if (connections.length === 0)
    return (
      <h1 className="font-semibold text-2xl text-center my-8">
        No connections found !
      </h1>
    );

  return (
    <div className="my-8">
      <h1 className="font-semibold text-3xl text-center mb-8">
        Your connections
      </h1>
      <div className="justify-items-center">
        {connections.map((connection) => (
          <ConnectionCard key={connection._id} data={connection} />
        ))}
      </div>
    </div>
  );
};

export default Connections;
