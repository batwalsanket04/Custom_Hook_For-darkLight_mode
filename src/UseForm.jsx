import React, { useRef, useState } from 'react'

const UseForm = () => {

const Clearform=useRef(null)


const [data,setData]=useState({username:'',useremail:'',userrpass:'',userskill:'',userprofile:''})

const formHandle=(e)=>
{
    const {name,value,type,files}=e.target;
    
    setData({...data,[name]:type===files? files[0]:value})

    console.log(e.target.value);

}

const saveForm=(e)=>
{
 e.preventDefault();
 window.confirm("Form Submitted Successfully..");
 console.log(data);
 setData({username:'',useremail:'',userrpass:'',userskill:'',userprofile:''})
}


if(Clearform.current)
{
    Clearform.current.value='';
   
}



  return { data,formHandle,saveForm,Clearform}
}

export default UseForm
