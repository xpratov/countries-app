

async function fetchData() {
  try {
    const response = await fetch("/data.json")
    const data=await response.json()
    return data
    
  } catch (error) {
    console.log("Xatolik: ",error);
    
  }
}

export default fetchData