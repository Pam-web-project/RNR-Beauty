import React from "react";
import { useEffect } from "react";
import { useState } from "react";

function ProductFetch() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products");
      const result = await response.json();
      console.log(result.products);
      setData(result.products);
    } catch (err) {
      console.log(err, "something went wrong");
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div>
      <div className="flex  flex-wrap justi">
        {data.map((item, index) => {
          return (
            <ul className="bg-red-200 p-3 border-2 " key={index}>
              <li>{item.title}</li>
              <li>
                <img src={item.thumbnail} />
              </li>
              <li>{item.price}</li>
              <li>{item.description}</li>
            </ul>
          );
        })}
      </div>
    </div>
  );
}

export default ProductFetch;
