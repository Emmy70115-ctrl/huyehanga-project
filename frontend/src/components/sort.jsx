import React, { useEffect, useState } from 'react'
import instance from '../api/axios'

function SORT() {
  const [users, setUsers] = useState([])
  const [order, setOrder] = useState("asc") // asc or desc

  // Fetch users
  const fetchUsers = async () => {
    try {
      const res = await instance.get('api/users')
      setUsers(res.data)
    } catch (error) {
      console.error('Error fetching users:', error)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  // Sort users by age
  const sortedUsers = [...users].sort((a, b) => {
    if (order === "asc") {
      return a.age - b.age
    } else {
      return b.age - a.age
    }
  })

  return (
    <div className="max-w-2xl mx-auto mt-6">
      <h1 className="text-2xl text-center underline mb-4">
        Users Sorted by Age
      </h1>

      <div className="flex justify-center mb-4">
        <button
          onClick={() => setOrder("asc")}
          className="bg-blue-500 text-white px-4 py-2 mr-2 rounded hover:bg-blue-700"
        >
          Ascending
        </button>

        <button
          onClick={() => setOrder("desc")}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Descending
        </button>
      </div>

      <table className="table-auto w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">First Name</th>
            <th className="border px-4 py-2">Last Name</th>
            <th className="border px-4 py-2">Age</th>
            <th className="border px-4 py-2">Location</th>
          </tr>
        </thead>
        <tbody>
          {sortedUsers.map((user, index) => (
            <tr key={index}>
              <td className="border px-4 py-2">{user.fname}</td>
              <td className="border px-4 py-2">{user.lname}</td>
              <td className="border px-4 py-2">{user.age}</td>
              <td className="border px-4 py-2">{user.location}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default SORT