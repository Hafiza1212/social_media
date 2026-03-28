import React from 'react'
import Layer from '../Images/layer-group.png'
import Align from '../Images/align-center.png'



const BanNer_two = () => {
  return (
    <div className='ml-[20px] mt-[20px] border-1 rounded-[6px] inline-block border-[#D9D9D9]'>
      <div className="flex">
        <div className="flex gap-4 bg-white px-[108px] py-[29px]">
<img src={Align} />
<h1 className='font-bold'>Status</h1>


        </div>
        
<div className="flex gap-4 bg-[#615DFA] px-[108px] py-[29px]">
<img src={Layer} />
<h1 className='font-bold whitespace-nowrap'>Product Upload</h1>


        </div>






      </div>
      <div className="bg-white w-[669px]">
<div className="one px-[22px] pt-[30px] gap-[10px] flex">
<div className="py-[7px] pl-[10px] border-1 border-[#D9D9D9] bg-white pr-[176px] rounded-[5px]">
Product name
</div>

<div className="py-[7px] pl-[10px] border-1 border-[#D9D9D9] bg-white pr-[250px] rounded-[5px]">
$12
</div>
</div>


<div className="two px-[22px] pt-[30px] gap-[10px] flex">
<div className="py-[7px] pl-[10px] border-1 border-[#D9D9D9] bg-white pr-[155px] rounded-[5px]">
Product Categoty
</div>

<div className="py-[7px] pl-[10px] border-1 border-[#D9D9D9] bg-white pr-[176px] rounded-[5px]">
Product Color
</div>
</div>

<div className="three px-[22px] pt-[30px] gap-[10px] flex">
<div className="py-[7px] pl-[10px] border-1 border-[#D9D9D9] bg-white pr-[184px] rounded-[5px]">
Product Size
</div>

<div className="py-[7px] pl-[10px] border-1 border-[#D9D9D9] bg-white pr-[262px] rounded-[5px]">
10
</div>
</div>

<div className="four px-[22px] pt-[30px] gap-[10px] flex">
<div className="py-[7px] px-[92px] text-white bg-[#24234B]  rounded-[5px]">
Image Preview
</div>

<div className="py-[7px] px-[80px] text-white bg-[#1877F2]  rounded-[5px]">
Image Thumbnail
</div>
</div>

<div className="five px-[22px] pt-[30px] gap-[10px] flex">

<div className="h-[131px] w-[285px] bg-[#615DFA]"></div>

<div className="h-[131px] w-[285px] bg-[#24234B]"></div>





</div>

<div className="six rounded-[5px] pt-[10px] pb-[43px] mt-[30px] pl-[10px]  pr-[415px] ml-[22px] mr-[60px] mb-[10px] border-2 border-[#D9D9D9] text-white ">

Product Description


</div>

<h1 className='font-bold text-white ml-[30px]'>Additional Information</h1>

<div className="seven text-[#D9D9D9] px-[22px] pt-[30px] gap-[10px] flex">
<div className="pr-[163px] border-1 border-[#D9D9D9] pl-[10px] py-[7px]  bg-white  rounded-[5px]">
Feature Name
</div>

<div className="pr-[163px] border-1 border-[#D9D9D9] text-[#D9D9D9] pl-[10px] py-[7px]  bg-white  rounded-[5px]">
Feature Value
</div>
</div>


<div className="eight px-[22px] pt-[30px] gap-[10px] flex">
<div className="pr-[163px] border-1 border-[#D9D9D9] text-[#D9D9D9] pl-[10px] py-[7px]  bg-white  rounded-[5px]">
Feature Name
</div>

<div className="pr-[163px] border-1 border-[#D9D9D9] text-[#D9D9D9] pl-[10px] py-[7px]  bg-white  rounded-[5px]">
Feature Value
</div>
</div>


<div className="nine px-[22px] pt-[30px] gap-[10px] flex">
<div className="pr-[163px] border-1 border-[#D9D9D9] text-[#D9D9D9] pl-[10px] py-[7px]  bg-white  rounded-[5px]">
Feature Name
</div>

<div className="pr-[163px] border-1 border-[#D9D9D9] text-[#D9D9D9] pl-[10px] py-[7px]  bg-white rounded-[5px]">
Feature Value
</div>
</div>

<div className="border-t border-[#D9D9D9] mt-[17px] pt-[17px]"></div>




      </div>
      <div className="flex gap-[20px] py-[19px] pl-[297px] pr-[28px]">
<div className="py-[13px] text-white bg-[#181828] px-[38px] rounded-[6px]">Discard</div>
<div className="py-[13px] px-[47px] bg-[#615DFA] text-white px-[38px] rounded-[6px]">Post</div>

        
      </div>




    </div>
  )
}

export default BanNer_two