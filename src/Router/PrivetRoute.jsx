import React, { use } from 'react';
import { AuthContext } from '../Context/AuthContext';
import { Navigate, useLocation } from 'react-router-dom';
import { ClipLoader } from 'react-spinners';

const PrivetRoute = ({children}) => {
   const {user,loading} = use(AuthContext);
   const location = useLocation();
   if(loading){
      return <div className='h-screen flex justify-center items-center'><ClipLoader color='blue' size={100}></ClipLoader></div>
   }
   if(!user){
      return <Navigate state={location?.pathname} to="/login"></Navigate>
   }else{
      return children
   }
  
};

export default PrivetRoute;