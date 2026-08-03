import { useEffect, useState } from "react"
import apiClient from "../../utils/api-client"

const Sellers = () => {
    const [users,setUsers] = useState([])
    const [loading,setLoading] = useState(false)
    const [error,setError] = useState(null)
    const [name,setName] = useState("")

    const fetchUser=async()=>{
        try {
            setLoading(true)
           const res = await apiClient.get('/users')
           setUsers(res.data) 
           setLoading(false)
        } catch (error) {
            console.log(error)
            setError(error)
        }
    }

    useEffect(()=>{
        fetchUser()
    },[]) 

    const addUser=()=>{
        const newUser={
            name,
            id:name.length+1
        }
        setUsers([newUser,...users])
        apiClient.post('/users',newUser).then((res)=>{
            setUsers([res.data,...users])
        }).catch((err)=>{
            setUsers(users)
            setError(err.message)
        })
    }


    const deleteUser=(id)=>{
        setUsers(users.filter((user)=>user.id !== id))

        apiClient.delete(`/users/${id}`).catch((err)=>{
            setError(err.message)
            setUsers(users)
        })
    }

    const updateUser=(user)=>{
        const updateuser={
            ...user,
            name:user.name + " updated"
        }
        setUsers(users.map((u)=> u.id === user.id ? updateuser : u))
    }

  return (
    <div>
      <h1>Sellers page</h1>
      <input type="text" placeholder="Enter name.." value={name} onChange={(e)=>setName(e.target.value)} />
      <button onClick={addUser}>AddUser</button>
      {
        loading && <p>...loading</p>
      }
      {
        error && <em>{error.message}</em>
      }
       <table>
        <tbody>
        {
        users.map((user)=>(
          <tr key={user.id}>
            <td>
               <p key={user.id}>{user.name}</p>
            </td> 
            <td>
                <button onClick={()=>deleteUser(user.id)}>DeleteUser</button>
            </td>
            <td>
                <button onClick={()=>updateUser(user)}>UpdateUser</button>
            </td>
          </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Sellers
