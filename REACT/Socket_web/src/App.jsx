import React, { useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:8080");

const App = () => {
  useEffect(() => {
    socket.on("message", (m) => {
      console.log(m);
    });
  }, []);
  return <div>Hello</div>;
};

export default App;
