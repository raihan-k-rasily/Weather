import { useEffect, useState } from "react";

const useFetch = (url) => {
  const [data, setData] = useState(null);

  useEffect(() => {
    if (!url) return;
    fetch(url)
      .then(res => res.json())
      .then(result => {
        setData(result);
      })
      .catch(err => console.error("Error fetching:", err));
  }, [url]); // ✅ Refetch when URL changes

  return data;
};

export default useFetch;
