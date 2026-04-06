import React from 'react'
import NavBar from './NavBar.jsx'
import Slider from './Slider.jsx'
import Mernian_Market_header from './Mernian_Market_header.jsx'
import Mernian_Market_Body from '../Mernian_Market_Body.jsx'



const MarketPlace = () => {
  return (
    <div>
<NavBar/>
<div className="flex">
<Slider/>
<div className="w-[78%]">
<Mernian_Market_header/>
<Mernian_Market_Body/>

</div>


</div>


    </div>
  )
}

export default MarketPlace