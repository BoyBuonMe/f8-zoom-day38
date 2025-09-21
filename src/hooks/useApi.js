import { useEffect, useState } from "react";

function useApi(url) {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();

  useEffect(() => {
    fetch(url)
      .then((res) => {
        if (!res) throw new Error("Error fetch data");
        return res.json();
      })
      .then((data) => {
        setTimeout(() => {
          setData(data);
          setLoading(false);
        }, 1000);
      })
      .catch((error) => {
        setError(error);
      });
  }, [url, data]);

  const refetch = () => {
    setLoading(true);
    setData(null);
  };

  return { data, loading, error, refetch };
}

export default useApi;
