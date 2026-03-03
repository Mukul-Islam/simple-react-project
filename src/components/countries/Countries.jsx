import React, { use, useState } from 'react';
import Country from '../../country/Country';
import './countries.css'

const Countries = ({ countriesList }) => {
    const [visitedCountry, setVisitedCountry] = useState([]);
    const [visitedFlag, setVisitedFlag] = useState([]);
    const countriesListItem = use(countriesList);
    const countries = countriesListItem.countries;

    const handleVisitedCountry = (country) => {
        // console.log('visited country count');

        const updatedVisitedCountry = [...visitedCountry, country];
        setVisitedCountry(updatedVisitedCountry)
    }
    const addFlagList = (flag) => {
        const updateVisitedFlag = [...visitedFlag, flag];
        setVisitedFlag(updateVisitedFlag);
    }
    // console.log(countries.countries)
    return (
        <div>
            <h1>All the Countries:{countries.length} </h1>
            <h3>All Visited Country:{visitedCountry.length} </h3>
            <h4>All visited Flag: {visitedFlag.length}</h4>
            <ol>
                {
                    visitedCountry.map(country => <li>{country.name.common}</li>)
                }
            </ol>
            <div className='visited-flag'>
                {
                    visitedFlag.map(flag => <img src={flag}></img>)
                }
            </div>
            <div className='countries'>
                {
                    countries.map(country => <Country
                        key={country.cca3.cca3} country={country}
                        handleVisitedCountry={handleVisitedCountry}
                        addFlagList={addFlagList}
                    >

                    </Country>)
                }
            </div>



        </div>
    );
};

export default Countries;