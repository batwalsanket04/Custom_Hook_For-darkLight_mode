import React, { useEffect, useState } from 'react'

const Custom_hook = () => {


  //define state
const[isDark,SetisDark]=useState(false)

const ToggleMode=()=>
{
  SetisDark(!isDark);

}

useEffect(()=>
{
  document.body.style.backgroundColor = isDark ? "#222" : "#fff"
  document.body.style.color=isDark ? "#fff" : "#000"
  document.body.style.transition= "all 0.3s ease-in-out"
},[isDark]);


 const styles= {
    backgroundColor: isDark ? "#222" : "#fff",
    color: isDark ? "#fff" : "#000",
    flexDirection: "column",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.3s ease-in-out"
  };




  return {

    ToggleMode,
    styles,
    isDark,

  }
    
  
}

export default Custom_hook
