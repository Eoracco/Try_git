// useeffect() = react hook that tells react do some dode when (pick one);
// this component re-renders
// this component mounts
// the state of a calue

// useeffect(function,[dependencies])

//1. useeffect(() => {})   // runs after every re-render
//2. useeffect(( =>)) [value]  // runs on mount + when value changes

// uses
// #1 event listeners
// #2 dom manipulation
// #3 subscriptions (real-time updates)
// #4 fetching data from an api
// #5 Clean up when a component unmounts

import React, { useState, useEffect } from "react";

function myComponent() {

    const [width, setWidth] = useState(window.innerWidth);

    const [height, setHeight] = useState(window.innerHeight);


    useEffect(() => {
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize)
            console.log("event listner removed");
        }
    }, []);

    useEffect(() => {
        document.title = `Size; ${width} X ${height}`;
    }, [width, height]);


    function handleResize() {
        setWidth(window.innerWidth);
        setHeight(window.innerHeight);
    }


    return (<div>
        <p>window width: {width} px</p>
        <p>window Height: {height} px</p>
    </div>)
}

export default myComponent