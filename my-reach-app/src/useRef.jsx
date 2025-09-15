
import React, { useState, useEffect, useRef } from "react";

function MyComponent() {

    const inputref1 = useRef(null);
    const inputref2 = useRef(null);
    const inputref3 = useRef(null);

    useEffect(() => {
        console.log("Component Rendered");
    });

    function handleClick1() {
        inputref1.current.focus();
        inputref1.current.style.backgroundColor = "yellow";
        inputref2.current.style.backgroundColor = "";
        inputref3.current.style.backgroundColor = "";
    };
    function handleClick2() {
        inputref2.current.focus();
        inputref2.current.style.backgroundColor = "yellow";
        inputref1.current.style.backgroundColor = "";
        inputref3.current.style.backgroundColor = "";
    };
    function handleClick3() {
        inputref3.current.focus();
        inputref3.current.style.backgroundColor = "yellow";
        inputref2.current.style.backgroundColor = "";
        inputref1.current.style.backgroundColor = "";
    };

    return (
        <div>
            <button onClick={handleClick1}>
                Click Me1!
            </button>
            <input ref={inputref1} />
            <button onClick={handleClick2}>
                Click Me2!
            </button>
            <input ref={inputref2} />
            <button onClick={handleClick3}>
                Click Me3!
            </button>
            <input ref={inputref3} />
        </div>
    );
}

export default MyComponent;