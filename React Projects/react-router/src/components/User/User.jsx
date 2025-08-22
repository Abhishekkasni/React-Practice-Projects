import React from 'react'
import { useParams } from 'react-router'

function User() {
    const {userID} = useParams()
  return (
    <div className='text-white text-white text-center text-3xl bg-gray-600'>User : {userID}</div>
  )
}

export default User