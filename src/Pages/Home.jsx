import React, { useState,useEffect } from 'react'
import Banner from '../Components/Banner';


const Home = () => {
  const [Data,SetData]=useState([
    {
      Image: "https://www.airpartner.com/media/ntdfglmp/king-air-305i-meta-1200-x-628-3.png",
      Name: "Beechcraft King Air 350i",
      Price: "25M",
      Description: "The Beechcraft King ",
    },
    {
      Image: "http://t2.gstatic.com/licensed-image?q=tbn:ANd9GcSe-Slvduq_s_UfGhJrDQfE3LZJBuupZNqsuyQktVZKDxw5pZ0zspRNP1Q1w4a8_7HRbcSfZpvrTZrwUT9CQ2w",
      Name: "Beechcraft King Air 350i",
      Price: "25M",
      Description: "r its exceptional operating performance",
    },
    {
      Image: "http://t2.gstatic.com/licensed-image?q=tbn:ANd9GcQUZogHvYXrRMFoazcQE7PO6n2NxbIRrZL3HOAVQPKr9CwSBzXRW8lAV-LZdwD5tRb_ous1iBK_fgHvQt4zQcE",
      Name: "Beechcraft King Air 350i",
      Price: "25M",
      Description: " It is well-known for its exceptional operating performance, reliability, and comfort.  ",
    },
    {
      Image: "https://www.lockheedmartin.com/content/dam/lockheed-martin/au/photo/2023/news/F35-LMA-800.jpg",
      Name: "F-35 Lightning",
      Price: "100M",
      Description: "   It requires a minimum of 3000 feet of runway.",
    },
    {
      Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQErQxoNSxbopi87M45F1evBDnuCJAdgrJTFg&s",
      Name: " F-16 ",
      Price: "45M",
      Description: " It is well-known for its exceptional operating performance, reliability, and comfort.  ",
    },
    {
      Image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDPfs-BllJ_cqc_WDmzn3zmRRGsp8CjHoW7g&s",
      Name: "Beechcraft King Air 350i",
      Price: "82M",
      Description: " typically lasting between 30 minutes and 2 hours, especially to destinations with smaller airpo",
    },
  ]);
  const [count,setCount]=useState(0);
  const [message,setMessage]=useState("");
  useEffect(()=>{
    setMessage(`Buy ${count} aircraft`)
  },[count]);
  return (
    <div>
         <section>
           {/* Banner */}
         <Banner/>
         </section>
          <hr />
          <br />
          <br />
          <br />
         <section>
            <ul className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap sm:gap-4 md:gap-4 lg:gap-6  bg-blue-100">
              {
              Data.map((data,index)=>(
                  <div key={index}  >
                   <img className="h-44" src={data.Image} alt="" />
                   <div className="text-3xl text-blue-700 border-2 font-bold">
                      <h1>{data.Name}</h1>
                      <h1 className="text-black">{`Price : ${data.Price}` }</h1>
                   </div>
                   <p className="text-gray-950 ">{data.Description}</p>
                   <button onClick={() => setCount(count+1)} className="px-10 py-3 bg-blue-500 rounded">Buy</button>
                   <p>{message}</p>
                  </div>
))};
            </ul>
            <h1>Test</h1>
         </section>
         
    </div>
  )
}

export default Home