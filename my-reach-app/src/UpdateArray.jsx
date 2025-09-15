import React, { useState } from 'react';

function UpdateArray() {

    const [foods, setFoods] = useState(["appple", "orange", "banana"]);

    function handlevAddFood() {
        const newFoods = document.getElementById("foodinput").value;
        document.getElementById("foodinput").value = "";
        setFoods(f => [...f, newFoods]);

    }

    function handleRemoveFood(index) {
        setFoods(foods.filter((_, i) => i !== index)); //保留索引不等于目标索引的项
    }


    return (<div>
        <h2>List of Foods</h2>
        <ul>
            {foods.map((food, index) => <li key={index} onClick={() => handleRemoveFood(index)}>{food}</li>)}
        </ul>
        <input type='text' id="foodinput" placeholder='Add food Here' />
        <button onClick={handlevAddFood}>ADD</button><br></br>
    </div>);
}

export default UpdateArray