import React, { useState } from 'react'
import Banner from '../Components/Banner'

const Home = () => {
  const [Data,SetData]=useState([
    {
      Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS0q6hCuCsWtRLTdTUiKzXvgHMUmm_rOkAng&s",
      Name: "Beechcraft King Air 350i",
      Price: "25M",
      Description: "The Beechcraft King Air 350i is a versatile and popular twin-turboprop aircraft within the King Air series. It is well-known for its exceptional operating performance, reliability, and comfort. This aircraft features a pressurized cabin, impressive speed, and substantial range, making it an ideal choice for private flights. The King Air 350i is well-suited for short to medium trips, typically lasting between 30 minutes and 2 hours, especially to destinations with smaller airports that may not be serviced by commercial airlines. It requires a minimum of 3000 feet of runway.",
    }
  ])
  return (
    <div>
         <section>
           {/* Banner */}
           <Banner/>
         </section>

         <section>
          <img src={Data.Image} alt="" />
          <h2>{Data.Name}</h2>
          <h1>{Data.Price}</h1>
          <p>{Data.Description}</p>
         </section>
    </div>
  )
}

export default Home