import React, { useState } from 'react';

function myComponent() {

    const [cars, setCars] = useState([]);

    const [carYear, setCarYear] = useState(new Date().getFullYear());
    const [carMake, setCarMake] = useState("");
    const [carModel, setCarModel] = useState("");

    function handleAddCar() {
        const newCar = {
            year: carYear,
            make: carMake,
            model: carModel
        };
        setCars(c => [...c, newCar]);

        setCarYear(new Date().getFullYear());
        setCarMake("");
        setCarModel("");
    }
    function handleRemoveCar(index) {
        setCars(c => c.filter((_, i) => i !== index));
    }

    function handleYearChange(event) {

        setCarYear(event.target.value);

    }
    function handleMakeChange(event) {
        setCarMake(event.target.value);

    }
    function handleModleChange(event) {
        setCarModel(event.target.value);

    }

    return (<div>
        <h2>List of Car Objects</h2>
        <ul>
            {cars.map((element, index) => <li key={index} onClick={() => { handleRemoveCar(index) }}>{element.year} {element.make} {element.model}</li>)}
        </ul>
        <input type='number' value={carYear} onChange={handleYearChange} /><br />
        <input typeof='text' value={carMake} onChange={handleMakeChange} placeholder='Enter car make' /><br />
        <input type='text' value={carModel} onChange={handleModleChange} placeholder='Enter car model' /><br />
        <button onClick={handleAddCar}>Add Car</button>

    </div>);
}

export default myComponent;