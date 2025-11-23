import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '../Auth/Auth';

const AuthProvider = ({children}) => {
   const [user,setUser] = useState(null);
   const [loading, setLoading] = useState(true);

   const createUser = (email, password) => {
      setLoading(true);
     return createUserWithEmailAndPassword(auth, email, password)
   } 

   const signInUser = (email,password) => {
      setLoading(true)
      return signInWithEmailAndPassword(auth, email, password);
   }

   const signOutUser = () => {
      setLoading(true);
      return signOut(auth);
   }

   // User ase ki nai check hosse 
   useEffect(() => {
      const unSubscribe = onAuthStateChanged(auth, currentUser => {
         console.log("useEffect console log", currentUser)
         setUser(currentUser); 
         setLoading(false);
      }) 
      return () => {
         unSubscribe()
      }
   },[])

   const userInfo = {
      loading,
      user,
      createUser,
      signInUser,
      signOutUser
   };

   return (
      <div>
         <AuthContext value={userInfo}>
            {children}
         </AuthContext>
      </div>
   );
};

export default AuthProvider;