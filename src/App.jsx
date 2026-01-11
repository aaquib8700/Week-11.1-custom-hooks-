import React, { useEffect } from 'react'
import { useState } from 'react'
import { useFetch} from './hooks/useFetch'
import usePrev from './hooks/usePrev';



const App = () => {

  // useFetch hook
  const[currentPost,setcurrentPost]=useState(1);

  const {finalData,loading}=useFetch("https://jsonplaceholder.typicode.com/posts/"+currentPost);

  if(loading){
    return <div>
      Loading...
    </div>
  }
  return (
    <div>
      <button onClick={()=>setcurrentPost(1)}>1</button>
      <button onClick={()=>setcurrentPost(2)}>2</button>
      <button onClick={()=>setcurrentPost(3)}>3</button>
      {JSON.stringify(finalData)}
    </div>
  )  


  // usePrev Hook
  // const[value,setValue]=useState(0);
  // const prev=usePrev(value)

  // return(
  //   <div>
  //     <h1>{value}</h1>
  //     <button onClick={()=>setValue(prev=>prev+1)}>Click Me</button>
  //     <p>the previous value was:{prev}</p>
  //   </div>
  // )


  // useDebounce Hook
   

}


export default App  