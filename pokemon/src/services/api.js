import axios from 'axios';

export async function fetchData() {
  try {
    const response = await axios.get('http://localhost:5000/v3/pokemon');
    console.log(response.data.data)
    return response.data.data
   
  } catch (error) {
    console.error(error);
  }
}