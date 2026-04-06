import React from 'react'

const Photos = () => {
  return (
    
    <div className=' mb-[20px] ml-[50px] rounded-[15px] bg-white'>
        <h1 className='font-bold'>Photos <span className='text-[#23D2E2] font-bold'>37</span></h1>
        <div className="grid grid-cols-1 main">

<div className="one grid  grid-cols-2 ml-[33px]  flex">
<div className="pl-[29px] rounded-[15px] aspect-square bg-[#615DFA] mr-[45px] pt-[54px] pb-[35px]  "></div>
<div className="pt-[54px] rounded-[15px] mr-[29px]  bg-[#24234B]"></div>

</div>

<div className="two object-contain grid mt-[15px] grid-cols-2 ml-[33px]  flex">
<div className="pl-[29px] aspect-square  rounded-[15px] bg-[#615DFA] mr-[45px] pt-[54px] pb-[35px]  "></div>
<div className="pt-[54px] aspect-square  rounded-[15px] mr-[29px]  bg-[#24234B]"></div>

</div>


<div className="three  grid mt-[15px] grid-cols-2 ml-[33px] mb-[25px]  flex">
<div className="pl-[29px] aspect-square  rounded-[15px]  bg-[#615DFA] mr-[45px] pt-[54px] pb-[35px]  "></div>
<div className="pt-[54px] aspect-square rounded-[15px] mr-[29px]  bg-[#41EFFF] text-white font-bold text-center justify-center ">32+</div>

</div>














</div>



</div>

    
  )
}

export default Photos