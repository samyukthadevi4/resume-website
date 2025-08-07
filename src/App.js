import logo from './logo.svg';
import './App.css';
import React from 'react';
// import Yourphoto from '.assets/yourphoto.jpg'
import photo from '../src/assets/photo.JPG'
// C:\Users\samyu\OneDrive\Desktop\REACT\resume-website\src\assets\Yourphoto.jpg
function App() {
  return (
    <div style={{textAlign:'rigth'}}>
      
      <img src={photo} alt='My Photo' width="400" style={{borderRadius:'20px'}} 
      />
     
    </div>
  );
}

export default App;
