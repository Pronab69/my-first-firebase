import React, { useState } from 'react';

import { GoogleAuthProvider,signInWithPopup, FacebookAuthProvider} from "firebase/auth";
import { auth } from './firebase.init';

import { signOut } from "firebase/auth";
import { GithubAuthProvider } from "firebase/auth";

const  gitprovider= new GithubAuthProvider()
const provider = new GoogleAuthProvider();

const App = () => {

  const [user,setuer]=useState(null)

const logwithGogle=()=>{
signInWithPopup(auth, provider)

.then((result) => {

    console.log(result)
    setuer(result.user)

  }).catch((error) => {
   
    console.log(error)
    
  });
}



const withgit=()=>{
signInWithPopup(auth, gitprovider)
  .then((result) => {
  setuer(result.user)
  }).catch((error) => {
  console.log(error);
  });


}
const logwithFb=()=>{

signOut(auth).then(() => {
  setuer(null)
  
}).catch((error) => {
  console.log(error);
});
}
  return (
    <div>
      {
        user?   <button onClick={logwithFb}>    <h1>

        Sign out
      </h1></button>: <><button onClick={logwithGogle}>    <h1>

        sighn in
      </h1></button>
      <button onClick={withgit}>with github</button></>   
      }
  


   

      <div>

      <h2>
      {user?.displayName}
      </h2>
      {
        user?  <img  src={user?.photoURL} alt="" />:<img  src="vite.svg "alt="" />
      }
    
      </div>
  
    </div>
  );
};

export default App;