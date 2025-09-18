import React, {useState} from "react";

function MyUpdateList(){

    const [fruits, setFruits] = useState(["apple", "banana", "Orange"]);

    function addFruits() {
        const obj = document.getElementById("food");
        const food = obj.value;
        obj.value = "";

        setFruits(f => [...f, food]);
    }

    function remFruits(index) {
        
        setFruits(f => f.filter((_, i) => i !== index));
    }

    return (
        <div>
            <p>List of fruits:</p>
            <ul>
                {fruits.map((food, index) => 
                <li key={index} onClick={() => remFruits(index)}>{food}</li>)}
            </ul>
            <input type="text" id="food" placeholder="Enter the food"/>
            <button onClick={() => addFruits()}>Add</button>
        </div>
    )
}
export default MyUpdateList