// useContext() = react hook that allows you to share values
// between multiple levels of components
// without oassing props through each level
import React, { useContext } from "react";
import { UserContext } from "./ComponentA.jsx";
import ComponentD from "./ComponentD.jsx";

function ComponentC() {

    const user = useContext(UserContext)


    return (<div className="box">
        <h1>ComponentC</h1>
        <h2>{`Hello again ${user}`}</h2>
        <ComponentD />
    </div>)
}

export default ComponentC