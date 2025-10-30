import react, { useEffect, useState } from "react";

export function useDebounce(value, delay) {
  const [debounceValue, setdebounceValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setdebounceValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounceValue;
}

// export function useDebounce(fn, delay) {
//   let timer;

//   return function (...arg) {
//     clearTimeout(timer);
//     timer = setTimeout(() => {
//       fn.apply(this, arg);
//     }, delay);
//   };
// }
