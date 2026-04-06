import { useState } from 'react'
//import BanNer_two from './Components/BanNer_two'

import './App.css'
//import About_page_Interest from './Components/Common/About_page_Interest'
//import AboutPage_PersonalInfo from './Components/Common/AboutPage_PersonalInfo'
//import Friends_body from './Components/Friends_body'
//import NavBar from './Components/Common/NavBar'
//import Slider from './Components/Common/Slider'
//import Banner from './Components/Banner'
import NewsFeed from './Components/NewsFeed.jsx'
import PublicProfile from './Components/PublicProfile.jsx' 
import {  Routes, Route ,Link} from 'react-router-dom'
import Friends from './Components/Friends.jsx'
// import Mernian_Market_header from './Components/Common/Mernian_Market_header.jsx'
import MarketPlace from './Components/Common/MarketPlace.jsx';

//import Newsfeed from './Components/Newsfeed'

//import Body from './Components/Body'
//import BodyPartTwo from './Components/Public_profile/BodyPartTwo'
//import Mernian_Market_Body from './Components/Mernian_Market_Body';
//import BodyPartThree from './Components/Public_profile/BodyPartThree.jsx'

function App() {
  return (
    <div>
     {/* {/* এখানে কোনো <BrowserRouter> থাকবে না */}
      <Routes>
        {/* // হোম পেজে কি দেখতে চান সেটি এখানে দিন */}
        <Route path="/" element={<PublicProfile />} /> 
        
        {/* নির্দিষ্ট ইউআরএল পাথ */}
        
        <Route path='/Newsfeed' element={<NewsFeed />} /> 
        <Route path='/Friends' element={<Friends />} /> 
         <Route path='/Store' element={<MarketPlace />} />


      </Routes>
{/* <Mernian_Market_header/> */}
{/* <Mernian_Market_Body/> */}
{/* <MarketPlace/> */}
    </div>  
    
    

  )
}







    




 
 export default App;

    
   


