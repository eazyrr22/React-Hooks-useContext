import React, { useEffect } from "react";
import type { User } from "./App";

type UserProps = {
  setUser: React.Dispatch<React.SetStateAction<User>>;
  user: User;
};

export default function UserName({ user, setUser }: UserProps) {
  useEffect(() => {
    setUser((prev) => ({ ...prev, name: "eazy" }));
  }, []);

  return (
    <div>
      <p>user name - {user.name}</p>
      <p>user age - {user.age} </p>
    </div>
  );
}
