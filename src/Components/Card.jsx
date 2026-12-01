import React from 'react'

const Card = (props) => {
  return (
    <div>
        <a href={props.elem.url} target='_blank'>
          <div className='h-50 w-65 overflow-hidden bg-gray-300 rounded-xl mt-4'>
            <img className='h-full w-full object-cover  ' src={props.elem.download_url} alt="" />
           </div>
            <h2 className='font-semibold '>{props.elem.author}</h2>
        </a>
    </div>
  )
}

export default Card