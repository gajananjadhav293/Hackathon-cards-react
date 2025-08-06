import React from 'react';

import Mapslo from "./../assest/map.png"
import {CalendarDays,Timer } from 'lucide-react';
import Button from '../components/Button';
import  Heading  from './../components/Heading';
import "./../view/index.css"
import CARDS from '../config/cards';



function Hackathon( ) {
  const upcomingEvents =CARDS .slice(0, 6);
  
  const pastEvents = CARDS.slice(6, 10);

  const renderCards = (cards) => (
  <div className="flex flex-wrap gap-y-6 gap-x-6 justify-center px-4">
    {cards.map((card, index) => (
      <div
        key={index}
        className="w-full sm:w-[48%] lg:w-[31%] h-auto rounded-[20px] border-2 border-green-500 
                   text-left bg-white shadow-sm p-4 transition-transform duration-300 transform 
                   hover:scale-105 hover:shadow-xl hover:border-green-600"
      >
        <div className="font-bold">
          <h1 className="text-[#485129] text-2xl">{card.name}</h1>
          <p className="font-extralight">Hackathon</p>
        </div>

        <div className="flex items-center gap-2 pt-2">
          <img className="h-[10px] w-[20px]" src={Mapslo} alt="location icon" />
          <span className="text-sm text-gray-600">{card.location}</span>
        </div>

        <p className="text-sm text-gray-700 mt-1">{card.city}</p>
        <p className="text-sm text-gray-700">Organizer: {card.organizer}</p>
        <p className="text-[#28e317] mt-2">{card.description}</p>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 bg-amber-300 p-3 rounded-md mt-4">
          <p className="text-sm flex items-center gap-1">
            <CalendarDays /> Start: {card.date}
          </p>
          <p className="cards-info text-sm flex items-center gap-1">
            <Timer /> {card.time}
          </p>
          <Button BtnTitle="Apply Now" />
        </div>
      </div>
    ))}
  </div>
);

  return (
    <div>
      
      
      
      
      <div className="bg-gray-100 p-8">
        <h1 className="text-3xl font-bold mb-6 text-center text-[#485129]"></h1>
        <Heading headingTitle=" Upcoming Hackathon Events"/>
        {renderCards(upcomingEvents)}
      </div>

      <div>
        <Heading headingTitle=" past Hackathon Events"/>
        {renderCards(pastEvents)}
      </div>
      
    </div>
  );
}
export default Hackathon;