import React, {useState} from "react";

function MyUpdateObj(){
    
    const [car, setCar] = useState({
        year: 2025,
        make: "Tata",
        model: "punch"
    });

    function updateCarYear(event){
        setCar(c => ({...c, year: event.target.value}));
    }

    function updateCarMake(event){
        setCar(c => ({...c, make: event.target.value}));
    }

    function updateCarModel(event){
        setCar(c => ({...c, model: event.target.value}));
    }

    return (
        <div>
            <p>
                I have a {car.year} {car.make} {car.model}
            </p>
            <input type="text" value={car.year} onChange={updateCarYear}/>
            <input type="text" value={car.make} onChange={updateCarMake}/>
            <input type="text" value={car.model} onChange={updateCarModel}/>
        </div>
    )
}
export default MyUpdateObj