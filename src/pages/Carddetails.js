import { useParams, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import Bback from "../assets/back.png"
import Wback from "../assets/back-white.png"
import { useMemo } from "react"
import { Link } from "react-router-dom"


function Carddetails(props){

    let back = props.theme === true ? Bback : Wback;

    const {code} = useParams();
    const [country, setcountry] = useState([]);
    const [allCountries, setallCountries] = useState([]);

    useEffect(()=>{
        const fetchDetails = async()=>{
            try{
                const requestCountry = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
                const countryDetails = await requestCountry.json();
                setcountry(countryDetails[0]);
                //console.log(countryDetails);
                //console.log(country);
            } catch (error){
                console.error("Error fetching country data:", error);
            }
        }
        
        fetchDetails();
    }, [code]);


    useEffect(()=>{
        const fetchCountries = async ()=>{
            try{
                const Countriesdata = await fetch("https://restcountries.com/v3.1/all?fields=name,cioc,cca3");
                const countryResponse = await Countriesdata.json();
                setallCountries(countryResponse);
            } catch (error){
                console.error("error with full county" + error);
            }
        }
        fetchCountries();
    },[])


    let borderCountry = useMemo(()=>{
        if(country?.borders&& allCountries.length>0){
            return allCountries.filter((c)=>{
                return country.borders.includes(c.cioc);
            })
        }
        return []
    }, [country, allCountries])

    console.log(borderCountry);

    const navigate = useNavigate();
    //{country?.currencies?.VND?.name}

    return(
        <div>

            <div className="back-section">
                <div className="back-section-bar">
                    <button className="back-button" onClick={()=> navigate(-1)} type="button">
                        <span className="back-image-span">
                            <img src={back} className="back-image"/>
                        </span>
                        Back
                    </button>
                </div>
            </div>

            <section className="card-details-section">
                <div className="card-details-container">
                    <div className="card-image-detail-box">
                        <img src={country?.flags?.svg} alt={country?.name?.common} className="image-detail"/>
                    </div>
                    <div className="card-detail-info">
                        <h1>{country?.name?.common}</h1>
                        <div className="card-info-box">
                            <div className="card-info-1">
                                <p>
                                    <strong>Native Name: </strong>
                                    {country?.name?.nativeName ? new Intl.ListFormat('en', {
                                    style: 'narrow',
                                    type: 'conjunction'})
                                    .format(Object.values(country?.name?.nativeName).map((c)=> c.common))
                                    :"N/A"}
                                </p>
                                <p><strong>Population:</strong> {country?.population}</p>
                                <p><strong>Region:</strong> {country?.region}</p>
                                <p><strong>Sub Region:</strong> {country?.subregion}</p>
                                <p><strong>Capital:</strong> {country?.capital}</p>
                            </div>
                            <div className="card-info-2">
                                <p><strong>Top Level Domain:</strong> {country?.tld?.[0]}</p>
                                <p>
                                    <strong>Currencies: </strong> 
                                    {country?.currencies ? new Intl.ListFormat('en', {
                                    style: 'narrow',
                                    type: 'conjunction'})
                                    .format(Object.values(country?.currencies).map((c)=> c.name))
                                    :"N/A"}
                                </p>
                                <p>
                                    <strong>Languages: </strong> 
                                    {country?.languages ? new Intl.ListFormat('en', {
                                    style: 'narrow',
                                    type: 'conjunction'})
                                    .format(Object.values(country?.languages))
                                    :"N/A"}
                                </p>
                            </div>
                        </div>
                        <div className="card-info-end">
                            <div className="card-end-1">
                                <p><strong>Border Countries:</strong></p>
                            </div>
                            <div className="card-end-2">
                                {
                                    borderCountry.length > 0 ?
                                        borderCountry.map((c)=>{
                                            return(
                                                <Link to={`/country/${c.cca3}`} className="card-link">
                                                    <div className="bdr-cty">{c.name.common}</div>
                                                </Link>
                                            )
                                        })
                                    : <div className="bdr-cty">{`N/A`}</div>
                                }
                                
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Carddetails


{/* <div className="bdr-cty">{country?.borders?.[0] ? country?.borders?.[0] : "N/A"}</div>
                                <div className="bdr-cty">{country?.borders?.[1] ? country?.borders?.[1] : "N/A"}</div>
                                <div className="bdr-cty">{country?.borders?.[2] ? country?.borders?.[2] : "N/A"}</div> */}