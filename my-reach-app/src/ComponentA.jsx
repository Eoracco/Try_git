// useContext() = react hook that allows you to share values
// between multiple levels of components
// without oassing props through each level
import React, { useState, createContext } from "react";
import ComponentB from './ComponentB.jsx';


export const UserContext = createContext();


function ComponentA() {
    const [user, setUser] = useState("Chase");
    return (<div className="box">
        <h1>ComponentA</h1>
        <h2>{`Hello ${user}`}</h2>
        <UserContext.Provider value={user}>
            <ComponentB user={user} />
        </UserContext.Provider>

    </div>)
}

export default ComponentA