import React from 'react';
import Card1 from './Components/card1';
import './App.css';
import Card2 from './Components/card2';
import Card3 from './Components/card3';

function App(){
  return(
    
    <div className='App'>
      <h1 className='name'>Manasa H V</h1>
      <Card1 title="UI/UX"
      description="Crafting intuitive and visually appealing user experiences by combining design principles with usability testing. Skilled in prototyping, wireframing, and creating responsive layouts that delight users."
      />

      <Card2 title2="Travel Blogging"
      description2="Sharing stories and experiences from different cultures around the world. Documenting journeys through engaging articles, photographs, and tips to inspire others to explore new destinations."
      
      />

      <Card3 title3="Personal Growth"
      description3="Dedicated to continuous self-improvement through mindful habits, learning new skills, and adopting a positive lifestyle. Believes in balancing work, creativity, and well-being for a fulfilled life."/>

    </div>
  )
}
export default App;