import React from 'react'

function Card({name, job, profileImage}) {
  return (
    <div className="max-w-xs p-6 rounded-2xl shadow-md bg-white mt-2">
        <img
          src={profileImage}
          alt=""
          className="object-cover object-center w-full rounded-xl h-72 bg-gray-500"
        />
        <div className="mt-6 mb-2">
          <span className="block text-xl font-medium font-mono uppercase text-orange-400">
            {name}
          </span>
          <h2 className="text-sm font-semibold tracking-wide text-orange-600">{job}</h2>
        </div>
        <div className='h-1 bg-amber-700'></div>
        <p className="text-black">
          This is our main {job}, that goes with the name {name}. Please, show him some love
        </p>
      </div>
  )
}

export default Card