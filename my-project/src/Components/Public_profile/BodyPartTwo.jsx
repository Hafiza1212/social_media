import React from 'react'
import Love from "../../Images/love.png";
import Wow from "../../Images/wow.png";
import Like from "../../Images/like.png";
import Comment from "../../Images/comment.png";
import Thumbs from "../../Images/thumbs.png";
import Share from "../../Images/share.png";
import Reacte from "../../Images/react hover.png";
const BodyPartTwo = () => {
  return (
    <div>
    
          <div className="div1 border-[#AFB0C0] border-1 inline-block   mt-[20px] rounded-[10px] relative">
    
            <div className="one ml-[30px] pt-[20px]">
              <div className="flex gap-3.5">
                <div className="bg-[#615DFA] border-[1px] aspect-square border-[#D9D9D9]  p-[20px]
     rounded-full "></div>
                <div className="">
                  <h1 className='font-bold'>A B M Shawon Islam</h1>
                  <p className='text-[#AFB0C0]'>29 minutes ago</p>
                </div>
              </div>
              <p>I have great news to share with you all! I’ve been officially made a game streaming verified partner by Streamy http://lyt.ly/snej25. What does this mean? I’ll be uploading new content every day, improving the quality and I’m gonna have access to games a month before the official release.
    
                This is a dream come true, thanks to all for the support!!!</p>
              <div className="border-b pt-[29px] m-0
    border-[#D9D9D9] w-full"></div>
    
            </div>
    
            <div className=" two flex justify-between pt-[29px]">
    
              <div className="emotion flex">
                <img className="hover:scale-[2.5] ease-in-out duration-500"src={Love} />
                <img className="hover:scale-[2.5] ease-in-out duration-500" src={Wow} />
                <img className="hover:scale-[2.5] ease-in-out duration-500" src={Like} />
    
    
    
    
              </div>



              <div className="four flex -space-x-2">
<div className="w-5 h-5 bg-[#615DFA] rounded-full border-2 border-white">
  
</div>
<div className="w-5 h-5 bg-[#615DFA] rounded-full border-2 border-white">
  
</div>

<div className="w-5 h-5 bg-[#615DFA] rounded-full border-2 border-white">
  
</div>
<div className="w-5 h-5 bg-[#615DFA] rounded-full border-2 border-white">
  
</div>







              </div>
              <h1 className='font-bold'>13 Comments</h1>
    
              <h1 className='font-bold pr-4'>2 Shares</h1>
    
    
    
    
    
            </div>
            <div className="three  ">
    
              <div className=" mx-[9px] border-t mt-[29px] pb-[20px] 
    border-[#D9D9D9] "></div>
              <ul className='flex  justify-between'>
                <li className='flex ml-[15px] gap-4'>
                  <img src={Thumbs} />
                  <h1 className='text-[#D9D9D9]'>Like</h1>
                </li>
                <li className='flex gap-4'>
                  <img  src={Comment} />
                  <h1 className='text-[#D9D9D9] '>Comment</h1>
    
    
                </li>
                <li className='flex gap-4 mr-[15px]'>
                  <img  src={Share} />
                  <h1 className='text-[#D9D9D9]'>Share</h1>
    
                </li>
              </ul>
    
    
            </div>
    
    
          </div>
          <img className='absolute hover:scale-[1.2] ease-in-out ml-[10px] my-[-180px]' src={Reacte}/>
    
    
        </div>
  )
}

export default BodyPartTwo