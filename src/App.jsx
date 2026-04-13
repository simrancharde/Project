 import { useState } from 'react'
 const Card =({title}) => {

  const[hasLiked,setHasLiked] = useState(false);
  return(
    <div className="card">
      <h2>{title}</h2>
      <button onClick={()=>setHasLiked(true)}>
        {hasLiked ? "Liked" : "Like"}
      </button>
    </div>
  )
}

import './App.css'

const App =()=>{
  return(


    <div className='card-container'>

    <Card  title ="Starwars"/>
    
    <Card  title ="Avatar"/>
    
    <Card  title ="Titanic"/>
    
    <Card  title ="Inception"/>
    </div>
  )
}
 export default App