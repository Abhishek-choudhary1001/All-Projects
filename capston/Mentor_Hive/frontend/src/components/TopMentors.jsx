import React, { useEffect, useState } from 'react';
import useMentorStore from '../store/mentors';
import mentorApi from '../apiManager/mentor';
import MentorCard from './MentorCard';
import {Button, Spin} from "antd";

const TopMentors = () => {
  const[topMentors,setTopMentors]=useState([]);
  const[loading,setLoading]=useState(false);
  const{setMentorsData}=useMentorStore();
  console.log("from mentor component");
  const selectTopMentor=(mentors)=>{
    const topselectedMentors=[];
    const totalMentors=mentors.length;

    while(topselectedMentors.length<4 && topselectedMentors.length<totalMentors){
      const randomIndex=Math.floor(Math.random()*totalMentors);
      const randomMentor=mentors[randomIndex];
      if (!topselectedMentors.some((m) => m._id === randomMentor._id)) {
        topselectedMentors.push(randomMentor)
      }
      
    }
    return topselectedMentors;

  }

  const fetchAllMentors=async()=>{
    try{
      console.log("inside");
      
      const response=await mentorApi.getAllMentors();
      console.log("getting data from mentors api");
      console.log(response);           
      const allMentors=response?.data?.mentors || [];
      setMentorsData(allMentors);
      setTopMentors(selectTopMentor(allMentors))

    }
    catch(e){
      console.log(e);
      
    }
  }
  useEffect(()=>{
    console.log("useefdect");
    
    fetchAllMentors();
  },[])
  return (
   <>
<div className="p-6">
  <h1 className="text-2xl font-bold mb-4">Top Mentors</h1>
  
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {topMentors.map((mentor) => (
    <div
    key={mentor._id}
    className="w-40 h-40 rounded-full shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 hover:bg-blue-500 cursor-pointer flex items-center justify-center text-center overflow-hidden relative bg-emerald-500"
  >
    {mentor.photoUrl ? (
      <img
        src={mentor.photoUrl}
        alt={mentor.name}
        className="w-full h-full object-cover"
      />
    ) : (
      <div className="text-white text-3xl font-bold">
        {mentor.name?.charAt(0).toUpperCase()}
      </div>
    )}
  
    {/* Optional overlay content */}
    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-white bg-opacity-80 text-xs text-gray-800 px-2 py-0.5 rounded-full">
      {mentor.name}
    </div>
  </div>
  
   
    ))}
  </div>
</div>

   </>
  )
}

export default TopMentors