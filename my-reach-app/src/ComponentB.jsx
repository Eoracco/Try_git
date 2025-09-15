// useContext() = react hook that allows you to share values
// between multiple levels of components
// without oassing props through each level

import ComponentC from "./ComponentC.jsx";

function ComponentB() {
    return (<div className="box">
        <h1>ComponentB</h1>
        <ComponentC />
    </div>)
}

export default ComponentB