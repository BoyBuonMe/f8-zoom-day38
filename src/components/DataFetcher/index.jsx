import { useEffect, useState } from "react";

function DataFetcher({ url, children }) {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(url)
      .then((res) => {
        if (!res) throw new Error("Not data");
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
  }, [url]);

  return children({ data, loading, error });
}

export default DataFetcher;
