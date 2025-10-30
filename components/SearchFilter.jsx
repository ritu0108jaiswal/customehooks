import React, { useState, useEffect } from "react";
import { useDebounce } from "../src/hooks/useDebounce";

function SearchFilter() {
  const [text, setText] = useState("");
  const useSerachdebounce = useDebounce(text, 3000);

  useEffect(() => {
    console.log("Searcing for text:", useSerachdebounce);
  }, [useSerachdebounce]);

  return (
    <div>
      <input onChange={(e) => setText(e.target.value)} />
    </div>
  );
}

export default SearchFilter;
