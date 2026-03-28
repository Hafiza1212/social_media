import React from 'react'
import Circle from "../../Images/circle.png";
import Ash from '../../Images/Ash.png'
import Facebook from '../../Images/facebook.png'
import Insta from '../../Images/insta.png'
import Twitter from '../../Images/twitter.png'
import Youtube from '../../Images/youtube.png'
import algolia from '../../Images/algolia.png'
import newspaper from '../../Images/newspaper.png'
import gopuram from '../../Images/gopuram.png'
import layer from '../../Images/layer-group.png'
import sign from '../../Images/sign.png'
import hand from '../../Images/hand.png'
import friend from '../../Images/user-friends.png'
import { Link } from 'react-router-dom';





const Slider = () => {
    return (
        <div className=" relative bg-amber-50 mt-[.5px]  w-1/5">
<div className="  bg-[#45437F] pt-[90px]">
   
</div>
  <img className='z-10 -top-[-5px] absolute px-[90px] mb-[90px]' src={Circle}/>

<div className="mt-[95px]">
<h1 className='font-bold text-center'>A B M Shawon Islam</h1>
<p className='text-center text-[#AFB0C0]'>www.abm.com</p>

</div>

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

<div className="one flex hover:bg-[#23D2E2] pl-[20px] pr-[150px] py-[15px] gap-[29px] rounded-[10px]">

 <Link to="/Newsfeed" >    
    <div className='flex gap-[30px]'>
<img src={newspaper}/>
<p className='text-[#AFB0C0]'>Newsfeed</p>
</div>

</Link>


</div>
<div className="two hover:bg-[#23D2E2] rounded-[10px] pl-[20px] pr-[150px] py-[15px] gap-[29px] flex">
<img src={gopuram}/>
<p className='text-[#AFB0C0]'>Videos</p>

</div>

<div className="three hover:bg-[#23D2E2] rounded-[10px] pl-[20px] pr-[150px] py-[14px] gap-[29px] flex">
<img src={layer} />
<p className='text-[#AFB0C0]'>Groups</p>

</div>

<div className="four hover:bg-[#23D2E2] rounded-[10px] flex pl-[20px] pr-[150px] py-[14px] gap-[29px]">
<img src={algolia}/>
<p className='text-[#AFB0C0]'>Photos</p>

</div>
<Link to="/Friends" > 
<div className="five hover:bg-[#23D2E2] rounded-[10px]  rounded-[10px]
  flex pl-[20px] pr-[150px] py-[14px] gap-[29px]">
<img src={friend}/>
<p className='text-[#AFB0C0]'>Friends</p>

</div>
</Link>

<div className="six hover:bg-[#23D2E2] flex rounded-[10px] pl-[20px] pr-[150px] py-[14px] gap-[29px]">
<img src={hand} />
<p className='text-[#AFB0C0]'>Friends Request</p>

</div>

<div className=" hover:bg-[#23D2E2] rounded-[10px] seven flex pl-[20px] pr-[150px] py-[14px] gap-[29px]">
<img src={sign}/>
<p className='text-[#AFB0C0]'>Logout</p>

</div>



    

    


</div>

         





            
                  






    )
    }
    export default Slider