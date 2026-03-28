import React from 'react'
import Logo from '../../Images/Logo.png'
import Bars from '../../Images/bars.png'
import Search from '../../Images/search.png'
import Line from '../../Images/line2.png'
import Cart from '../../Images/cart.png'
import Sms from '../../Images/sms.png'
import Bel from '../../Images/bell.png'
import Tool from '../../Images/tools.png'
import { Link } from 'react-router-dom'



const NavBar = () => {
    return (
        <div className='pb-32px flex items-center bg-[#615DFA]'>
<Link to= "/">
            <div className="flex items-center gap-4 text-[12px] ">
                <img className='py-[20px] pl-[24px]' src={Logo} />
                <h2 className='font-poppins font-bold text-white'>MERNIAN</h2>
            </div>
</Link>
            <div className="2nd flex items-center  pl-[174px]">
                <img src={Bars} />
                <ul className='text-[14px] pl-[48px] flex gap-[48px] font-poppins text-white'>
                    <li>Careers</li>

<Link to ="/Store">

                    <li>Store</li>

        </Link>            
                    <li>FAQ</li>


                </ul>


            </div>
            <div className="third px-[73px]">
<input className='px-[73px] relative py-[14px] text-[#6965E0] bg-[#4E4AC8] rounded-[11px]' placeholder='Search here ....' type="text"/>
<img className='bg-[#4E4AC8] absolute mt-[-30px]
 ml-[300px] ' src={Search}/>

            </div>

            <div className="four gap-[33px] flex ml-[271px]">
                <img  src={Line}/>
                 <img className='object-contain' src={Cart}/>
        <img className='object-contain' src={Sms}/>
         <img className='object-contain' src={Bel}/>

            </div>
            <div className='pl-[67px] gap-[33px] flex'>
                <img className='object-contain' src={Line}/>
    <img className='object-contain' src={Tool}/>

</div>

        </div>
    )
}

export default NavBar


