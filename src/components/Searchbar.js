import b_search from '../assets/icons8-search-96.png'
import w_search from '../assets/icons8-search-90.png'
import { useState, useEffect } from 'react';
function Searchbar(props){
    let searchIcon = props.origTheme2 === true ? b_search : w_search;

    // const [searchQuery, setsearchQuery] = useState("");

    // function filter(e){
    //     //console.log(e.target.value);
    //     setsearchQuery(e.target.value);
    // }

    // useEffect(()=>{
    //     console.log(props.search1);
    // },[props.search1]);

    // function filter(e){
    //     console.log(e.target.value);
    // }

    

    return(
        <div className="searchbar">
            <div className="search">
                <div className="search-box">
                    <img src={searchIcon} className='search-icon' alt='search-icon'/>
                    <input type="search" className="search-field" placeholder='Search for a country' onInput={props.searchInput} />
                </div>

                <select className="dropfilter" onChange={props.filter1}>
                    <option value="All">Filter By Region</option>
                    <option value="Africa">Africa</option>
                    <option value="Americas">Americas</option>
                    <option value="Asia">Asia</option>
                    <option value="Europe">Europe</option>
                    <option value="Oceania">Oceania</option>
                </select>
            </div>
        </div>
    )

}

export default Searchbar