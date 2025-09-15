
import React, { useState } from 'react';

function MyComponent() {
    const [name, setName] = useState("guest");
    const [age, setAge] = useState(0);
    const [isEmployed, setIsEmployed] = useState("unknown");

    const updateName = () => {
        setName("Chase");
    };

    const incrementAge = () => {
        setAge(age + 1);
    };
    const toggleEmplyedStatus = () => {
        setIsEmployed(!isEmployed);
    };

    return (
        <div>
            <p>Name:{name}</p>
            <p>Age:{age}</p>
            <button onClick={updateName}>set name</button>
            <button onClick={incrementAge}>Increment Age</button>
            <p>Is employed:{isEmployed ? "yes" : "No"}</p>
            <button onClick={toggleEmplyedStatus}>employed?</button>
        </div>
    );
}

export default MyComponent