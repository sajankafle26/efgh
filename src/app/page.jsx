"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

function page() {
  let [data, setData]=useState([])
  useEffect(()=>{
    fetch('https://fakestoreapi.com/products/').then(a=>a.json()).then(b=>setData(b))
  })
  return (
    <div>
      <h1>All Products Page</h1>
      <div className="grid grid-cols-3 gap-4">
        {data.map(a=>(
          <div key={a.id} className='border shadow '>
            <h2>{a.title}</h2>
          <Link href={`/detail/${a.id}`}> <img src={a.image} alt="" /></Link> 
          </div>
        ))}
      </div>
    </div>
  )
}

export default page
