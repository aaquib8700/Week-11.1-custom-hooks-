 import { useState,useEffect} from "react";

//  export function usePostTitle(){
//   const [post,setPost]=useState({});

//   async function getPosts(){
//     const response=await fetch("https://jsonplaceholder.typicode.com/posts/2");
//     const json=await response.json();
//     setPost(json);
//   }

//   useEffect(function(){
//     getPosts();
//   },[])
  
//   return post.title;
//  }

 export function useFetch(url){
    const[finalData,setfinalData]=useState({});
    const [loading, setloading] = useState(true)
    console.log(url);

    async function getDetails(){
        setloading(true);
        const response=await fetch(url);
        const json=await response.json();
        setfinalData(json);
        setloading(false);
    }

    useEffect(function(){
        getDetails();
    },[url])

    useEffect(()=>{
        setInterval(getDetails,10*1000);
    },[])


    return {
        finalData,
        loading
    }
 }