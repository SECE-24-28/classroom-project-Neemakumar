import React, { useEffect, useState } from "react";
import axios from "axios";
import LoadingSpinner from "../loading-spinner/loading-spinner-component";
const UseEffectPracticeThree = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fun1 = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setData(response.data);
        console.log("Fetched data:", response.data);
      } catch (err) {
        console.log("Error while fetching data:", err);
      }
      setLoading(false);
    };
    fun1();
    console.log("the data:", data);
  }, []);
  //   if (loading) {
  //     return <LoadingSpinner />;
  //   }
  return (
    <div>
      <h1>useEffect practice</h1>
      {loading ? (
        <LoadingSpinner />
      ) : (
        data.map((item) => (
          <div key={item.id} style={{ marginBottom: "20px", padding: "15px", border: "1px solid #ddd", borderRadius: "5px" }}>
            <h3 style={{ color: "#333" }}>{item.name}</h3>
            <p style={{ color: "#666" }}>Email: {item.email}</p>
            <p style={{ color: "#666" }}>Phone: {item.phone}</p>
            <p style={{ color: "#666" }}>Website: {item.website}</p>
          </div>
        ))
      )}
    </div>
  );
};
export default UseEffectPracticeThree;