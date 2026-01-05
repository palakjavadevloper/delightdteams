import { useState, useMemo } from "react";

function useLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const isValid = useMemo(() => {
    return email.includes("@") && password.length >= 6;
  }, [email, password]);

  return {
    email,
    password,
    setEmail,
    setPassword,
    isValid
  };
}

export default useLogin;
