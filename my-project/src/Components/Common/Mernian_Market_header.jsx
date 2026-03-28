import React from 'react'
import Store from '../../Images/store 1.png'
const Mernian_Market_header = () => {
  return (
    <div className='mt-[36px] ml-[30px]  rounded-[14px] bg-[#615DFA]'>
        
<div className="flex items-center">
<img src={Store}/>
<div className="pl-[36px]">
   <h1 className='text-[36px] text-white font-bold font-poppins'>MERNIAN Marketplace</h1> 
   <p className='text-[15px] text-white'>The best place for the community to buy and sell!</p>
</div>


</div>


    </div>
  )
}

export default Mernian_Market_header