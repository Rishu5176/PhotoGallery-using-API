import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './Components/Card'

const App = () => {

  const [userData, setUserData] = useState([])

  const [index, setIndex] = useState(1)

  const getData=async()=>{
      const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10 `)
      setUserData(response.data)
  }

  useEffect(()=>{
    getData()
  },[index])

  let printUSerData=<h3 className='text-gray-300 text-2xl font-semibold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>Loading...</h3>



  if(userData.length>0){
    printUSerData=userData.map((elem,idx)=>{
      return <div key={idx}>
        <Card elem={elem}/>
        </div>
    })
  }



  return (
    <div className='bg-black h-screen text-white overflow-auto p-4'>

      <div className='flex h-[82%] flex-wrap gap-4 py-2 px-13 '>
          {printUSerData}
      </div>

      <div className='flex justify-center items-center gap-4 p-4 mt-4'>
        <button 
        style={{opacity:index==1? 0.6:1}}
        onClick={()=>{
          if(index>1){
            setIndex(index-1)
            setUserData('')
          }
        }}
        className='bg-amber-400 text-black rounded px-4 py-2 text-sm cursor-pointer active:scale-95 active:bg-amber-800 font-semibold'
        >Previous</button>
        Page {index}
        <button onClick={()=>{
          setIndex(index+1)
          setUserData('')
        }}
        className='bg-amber-400 text-black rounded px-8 py-2 text-sm cursor-pointer active:scale-95 active:bg-amber-800 font-semibold'
        >Next</button>
      </div>

    </div>
  )
}

export default App




