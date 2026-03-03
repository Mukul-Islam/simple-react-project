import React, { useState } from 'react';
import './country.css'
const Country = ({country,handleVisitedCountry,addFlagList}) => {
    // console.log(country.flags.flags.alt)
    const [visited,setVisited] =  useState(false);
    const visitedCountry = ()=>
    {
        // if(visited)
        // {
        //     setVisited(false);
        // }
        // else
        // {
        //     setVisited(true)
        // }
        
        setVisited(visited ? false : true) 
        handleVisitedCountry(country);
    }
    
    return (
        <div className={`country ${visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <p>Name: {country.name.common} </p>
            <p>Population: {country.population.population} {country.population.population>300000 ? "Big country": "Small Country"}</p>
            <p>Count: {visited}</p>
            <button onClick={visitedCountry}>
                {visited ? 'visited' : 'not visited'}
            </button>
            <button onClick={()=>{addFlagList(country.flags.flags.png)}}>Add Flag list</button>
        </div>
    );
};

export default Country;
