import { useNavigate } from 'react-router-dom'

const Home = () => {

  const navigate = useNavigate()

  return (
    <>
      <h1>Home Page</h1>

      <button onClick={() => navigate(1)}>
        Next
      </button>

      <button onClick={() => navigate(-1)}>
        Back
      </button>
    </>
  )
}

export default Home