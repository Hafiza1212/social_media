import React from 'react'
import NavBar from '../Components/Common/NavBar'
import Slider from './Common/Slider'
import Banner from './Banner'
import About_me from './Common/About_me'
import Friends_body from './Friends_body'
const Friends = () => {
  return (
    <div className='bg-[#F5F5F5]'>

 <NavBar/>
 <div className="flex gap-[40px]">

  <Slider/>

<div className="">
  <Banner/>
 

<Friends_body/>

</div>
</div>

    </div>
  )
}

export default Friends