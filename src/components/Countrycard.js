import { Link } from "react-router-dom";
import flag from "../assets/flag.png"
function Countrycard({data}){
    // let word = 'hello';
    // console.log(data.region);
    return(
        <div className="card">
            <Link to={`/country/${data.cca3}`} className="card-link" /*key={data.cca3}*/>
                <img src={data.flags.png} className="card-image" alt={`${data.name.common} flag`}/>
                <div className="card-details">
                    <h3>{data.name.common}</h3>
                    <p><span>Population:</span> {data.population}</p>
                    <p><span>Region:</span> {data.region}</p>
                    <p className="lst"><span>Capital:</span> {data.capital}</p>
                </div>
            </Link>
        </div>
    )
}

export default Countrycard