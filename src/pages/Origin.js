import Navbar from "../components/Navbar";
import { useState } from "react"
import { useEffect } from "react";
import Searchbar from "../components/Searchbar";
import Countrycard from "../components/Countrycard";

function Origin() {
  //API DATA STATE
  const [countries, setcountries] = useState([]);
  //FILTERED LIST DATA STATE
  const [filteredList, setfilteredList] = useState([]);
  //SEARCH QUERY INPUT STATE
  const [searchQuery, setsearchQuery] = useState("");
  
  //SEARCH BAR
  //Search funtionality
  // function searching(e){
  //   let value = e.target.value.toLowerCase();
  //   setsearchQuery(value);
  //   console.log(value);
  // }

  //API Data Fetch Request
  
  useEffect(()=>{
    const fetchCountries = async()=>{
      try{
        const request = await fetch("https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region");
        const countryData = await request.json();
        setcountries(countryData);
      } catch (error){
        console.error("Error fetching country data:", error);
      }
    };

    fetchCountries();
  }, []);

  //End Of Data fetch

  useEffect(()=>{
    setfilteredList(Array.isArray(countries) ? countries : [])
  }, [countries])

  //SEARCH BAR
  //Search funtionality
  function searching(e){
    let value = e.target.value.toLowerCase();
    setsearchQuery(value);
    console.log(value);
  }

  //Filter
  function filter(e){
    fiterByregion(e.target.value);
  }


  //Filterfunctionality
  function fiterByregion(countryRegion){
    setfilteredList(
      countries.filter((c)=>{
        if(countryRegion === "All"){
          return c
        }
        else {
          return c.region === countryRegion
        }
      })
    )
  }

  //COUNTRY CARD LIST
  const countryCardArray = filteredList.map((carddata)=>{
    return(
      // original : carddata.name.common.toLowerCase().startsWith(searchQuery) && <Countrycard
      // recommended: carddata.name.common.toLowerCase().includes(searchQuery)
      // testing to population search see : carddata.population.toString().includes(searchQuery)
      // testing region search to see : carddata.region.toLowerCase().includes(searchQuery)
      // testing to capital search to see : carddata.capital?.[0]?.toLowerCase().includes(searchQuery) && <Countrycard
      (carddata.name.common.toLowerCase().includes(searchQuery) || carddata.population.toString().includes(searchQuery) ||
      carddata.region.toLowerCase().includes(searchQuery) || carddata.capital?.[0]?.toLowerCase().includes(searchQuery)) 
      && <Countrycard
      key={carddata.name.common}
      data={carddata}
      />
    )
  });



  // Theme function 

  const [theme, settheme] = useState(true)
  
  function setTheme(){
    document.body.classList.toggle('theme-1')
    settheme((icon)=>{
      if(icon === true){
          return false
      }else{
          return true
      }
    });
  }


  return (
    <div className='app'>
      <Navbar changeTheme={setTheme} origTheme={theme}/>
      <Searchbar origTheme2={theme} searchInput={searching} search1={searchQuery} filter1={filter}/>
      <section className="grid-section">
        <div className="grid-container">
          {countryCardArray}
        </div>
      </section>
    </div>
  );
}

export default Origin;