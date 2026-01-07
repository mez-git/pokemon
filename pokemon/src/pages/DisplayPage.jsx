import { useState,useEffect } from 'react'
import {fetchData} from "../services/api"
import ActionAreaCard from "../components/Card"
import SearchAppBar from "./AppBar"
function Display() {
  
  const [data, setData] = useState(null);
 const [loading ,setLoading] = useState(false)
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData()
      .then(data => {
        setData(data);
         console.log("data from dispaly",data)
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);
  return (
<>
<div>
    
  {data.length > 0 ? (
   
    data.map((d, index) => (

      <ActionAreaCard key={index} cardData={d} /> 
    )) 
  ) : (

    <p>No data found.</p> 
  )}
</div>

</>
  )
}

export default Display
