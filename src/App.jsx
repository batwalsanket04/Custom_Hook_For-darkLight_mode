import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Custom_hook from './Custom_hook'


function App() {

  const{isDark,ToggleMode,styles}=Custom_hook();
 
  return (
  
    <div style={styles}>

     <h1>{ isDark ? "Dark Mode":"Light Mode"}</h1>

     <button onClick={ToggleMode}>Change Theme</button>
    
    </div>
  )
}

export default App
