import React from 'react'
import Circle from '../Images/circle.png'
import Ash from '../Images/Ash.png'
import Facebook from '../Images/facebook.png'
import Insta from '../Images/insta.png'
import Twitter from '../Images/twitter.png'
import Youtube from '../Images/youtube.png'





const Banner = () => {
  return (
    <div className=' pl-[20px] mt-[48px] 
      '>
        
 

        
  <div className="both  ">     
<div className=" h-[300px] rounded-tl-[15px] relative bg-[#45437F] rounded-tr-[15px] ">
    <img className=" absolute left-1/2 -translate-x-1/2 -bottom-[70px]"src={Circle}/>
             
   <div className="absolute space-x-3 -bottom-[20px] right-2">     
<button className='px-[52px] py-[14px] bg-[#615DFA] rounded-[10px] text-white'>Add Friend</button>

<button className='px-[52px] py-[14px] bg-[#23D2E2] rounded-[10px] text-white'>Add Friend</button>

</div>
    
     </div>
<div className="bg-white flex gap-[200px] rounded-bl-[15px] 
rounded-br-[15px]   ">

<div className="one flex pl-[65px] pt-[65px] pb-[22px] ">
                    <div className="">
                        <h1 className='font-bold font-poppins '>930</h1>
                        <p className='text-[#AFB0C0]'>Friends</p>




                    </div>
                    <img className='pl-[24px]' src={Ash} />

                    <div className=" pl-[24px]">
                        <h1 className='font-bold font-poppins '>87</h1>
                        <p className='text-[#AFB0C0]'>Posts</p>




                    </div>
                    <img className='pl-[24px]' src={Ash} />




                    <div className="pl-[24px]">
                        <h1 className='font-bold font-poppins '>1k</h1>
                        <p className='text-[#AFB0C0]'>Followers</p>




                    </div>



                </div>

<div className="-mt-[65px]">
<h1 className='font-bold text-center'>A B M Shawon Islam</h1>
<p className='text-center text-[#AFB0C0]'>www.abm.com</p>

</div>
<div className=" absolute ml-[300px] float-end">
<div className="flex gap-4 pl-[405px]  mt-[65px] pb-[22px]">
<img src={Facebook}/>
<img src={Insta}/>
<img src={Twitter}/>
<img src={Youtube}/>
</div>


</div>





</div>

</div> 

    </div>



  )
}

export default Banner





