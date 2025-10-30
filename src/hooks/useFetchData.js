import React, { useEffect, useState } from "react";

export function useFetchData(apiUrl) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error("Response not ok");
        }
        const result = await response.json();
        const topFive = result.slice(0, 5);
        console.log(result);
        setData(topFive);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [apiUrl]);

  return { data, loading, error };
}
