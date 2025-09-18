import React, {useState} from "react";

function ColorPicker(){
    
    const [color, setColor] = useState("#FFFFFF");

    function handleColorChange(event) {
        setColor(event.target.value);
    }

    return (
        <div className="color-picker">
            <h1>
                Pick Your Color
            </h1>
            <div className="color-container" style={{backgroundColor: color}}>
                <p>Color: {color}</p>
            </div>
            <input type="color" value={color}
            onChange={handleColorChange}/>
            <p>{color}</p>
        </div>
    )
}
export default ColorPicker