import { useNavigate, useParams } from "react-router-dom"

const SingleProduct = () => {
   const {id} = useParams()
   const navigate = useNavigate()
   const handleClick=()=>{
    navigate('/products')
   }
  return (
    <div>
      <h1>SingleProduct - {id}</h1>
      <button onClick={handleClick}>Go back</button>
    </div>
  )
}

export default SingleProduct
