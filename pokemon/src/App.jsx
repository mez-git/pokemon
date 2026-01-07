import { useState ,useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Display from './pages/DisplayPage'
import SearchAppBar from "./pages/AppBar"
  import {fetchData} from "../src/services/api"
function App() {
  const [data, setData] = useState(null);
   const [loading ,setLoading] = useState(false)
  const [error, setError] = useState(null);
   useEffect(() => {
     fetchData()
       .then(data => {
         setData(data);
          console.log("data from dispaly",data.length)
         setLoading(false);
       })
       .catch(err => {
         setError(err);
         setLoading(false);
       });
   }, []);

  return (
    <>
    <><ul>
      {data.map((d, index) => (
        <li key={index}>
          {d.name}
        </li>
      ))}
    </ul></>
        <SearchAppBar />
{/* <Display />  */}
    </>
  )
}

export default App
