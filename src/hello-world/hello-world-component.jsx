import React from "react";
import { Outlet } from "react-router-dom";
import { HelloWorldStyle } from "./hello-world-style";

const HelloWorldComponent = () => {
  return (
    <HelloWorldStyle>
      <h1 className="element">Hello World</h1>
      <Outlet />
    </HelloWorldStyle>
  );
};

export default HelloWorldComponent;