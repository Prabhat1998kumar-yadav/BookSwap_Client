import React, { useEffect, useState } from "react";
import axiosClient from "../../utils/axiosClient";

function Request() {
  const [requests, setRequests] = useState([]);
  
  useEffect(() => {
    axiosClient.get("/request/my").then((res) => {
      
      setRequests(res.data);
    });
  }, []);

  const updateStatus = async (id, status) => {
    await axiosClient.put(`/request/${id}`, { status });
    setRequests((prev) =>
      prev.map((r) => (r._id === id ? { ...r, status } : r))
    );
  };
  return (
    <div>
      <h2>Requests for my books</h2>
      {requests.map(
        (r) =>
          r.book && (
            <div key={r._id}>
              <h3>
                {r.book.title} - {r.requester.name}
              </h3>
              <p>Status: {r.status}</p>
              <button onClick={() => updateStatus(r._id, "accepted")}>
                Accept
              </button>
              <button onClick={() => updateStatus(r._id, "declined")}>
                Decline
              </button>
            </div>
          )
      )}
    </div>
  );
}

export default Request;
