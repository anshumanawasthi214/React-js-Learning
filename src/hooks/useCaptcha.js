import { useState } from "react";

export function useCaptcha() {
  const [code, setCode] = useState(generateRandomCode());

  // helper function to generate a new code
  function generateRandomCode() {
    let nums = [];
    for (let i = 0; i < 6; i++) {
      nums.push(Math.floor(Math.random() * 10)); // random 0-9
    }
    return nums.join(" "); // e.g., "1 4 0 6 7 3"
  }

  // function to refresh the captcha
  function refreshCaptcha() {
    setCode(generateRandomCode());
  }

  return { code, refreshCaptcha };
}
