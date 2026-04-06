import React from 'react'
import NavBar from '../Components/Common/NavBar'
import Slider from './Common/Slider'
import Banner from './Banner'
import About_me from './Common/About_me'
import Body from './Body'
import Photos from './Common/Photos'
import Videos from './Common/Videos'
import BodyPartTwo from './Public_profile/BodyPartTwo'
import BodyPartThree from './Public_profile/BodyPartThree'
const PublicProfile = () => {
  return (
    <div className='bg-[#F5F5F5]'>
   <NavBar/>
   <div className="flex" >
   
      <Slider/>
  
    
      <div className="w-[75%]">
        <div>
        <Banner />
        </div>
    
      <div className="flex mt-5 gap-5">
        <div className=" w-[30%] ">
          <About_me/>
          <Photos/>
          <Videos/>

        </div>
        <div className="w-[55%]  ">
          <Body/>
          <BodyPartTwo/>
           <BodyPartThree/>       
        </div>
      </div>
    </div>
   
</div>
</div>

    
  )
}

export default PublicProfile