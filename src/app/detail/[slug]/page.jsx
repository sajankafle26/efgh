"use client"
import { useParams } from 'next/navigation'
import React, { useState, useEffect } from 'react'

function page() {
    let {slug}=useParams()
     let [data, setData]=useState([])
      useEffect(()=>{
        fetch(`https://fakestoreapi.com/products/${slug}`).then(a=>a.json()).then(b=>setData(b))
      })
  return (
    <div>
       <div className="container mx-auto">
            <h2>Product Details of {data.title}</h2>
            <img src={data.image} alt="" />
       </div>
    </div>
  )
}

export default page
