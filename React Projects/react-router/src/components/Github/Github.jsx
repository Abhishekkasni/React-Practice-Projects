import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router'
function Github() {
    // const [data, setData] = useState([])
    // const [repos,setRepos] = useState([])
    const { user, repos } = useLoaderData()
    // useEffect(() => {
    //     fetch('https://api.github.com/users/Abhishekkasni')
    //     .then(res=> res.json())
    //     .then(data=>{console.log(data)
    //         setData(data)
    //     })

    //     fetch('https://api.github.com/users/Abhishekkasni/repos')
    //     .then(res => res.json())
    //     .then(data => setRepos(data))
    //     .catch(err => console.error(err))
    // }, [])

  return (
    <div className='text-center text-3xl m-5 text-white flex flex-col items-center'>
        <div className='m-10'>
            <img className="bg-green-300 rounded-3xl w-[200px] h-[200px]" src={user.avatar_url} alt="user_profile_pic" />
        </div>
        <div className='mb-10 text-red-600 font-bold'>
            My Github followers : {user.followers}
        </div> 
         <div className='mb-10 text-red-600 font-bold'>
            My Github followers : {user.following}
        </div> 
        <div className='mb-10 text-red-600 font-bold'>
            <ul className="space-y-3">
        {repos.map((repo) => (
          <li
            key={repo.id}
            className="group border-2 border-red-600 p-3 rounded-xl hover:bg-gray-400 transition"
          >
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-600 hover:underline font-semibold"
            >
              {repo.name}
            </a>
            <p className="text-sm text-gray-600 group-hover:text-white">
              {repo.description || "No description"}
            </p>
          </li>
        ))}
      </ul>
        </div> 
    </div>

  )
}

export default Github

export const gitHubInfoLoader = async () => {
    const [userRes, reposRes] = await Promise.all([
    fetch('https://api.github.com/users/Abhishekkasni'),
    fetch('https://api.github.com/users/Abhishekkasni/repos'),
  ])  
  const user = await userRes.json()
  const repos = await reposRes.json()

  return { user, repos }
}
