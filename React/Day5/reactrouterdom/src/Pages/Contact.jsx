import { useNavigate } from 'react-router-dom'

const Contact = () => {

  const navigate = useNavigate()

  return (
    <>
      <h1>Contact Page</h1>

      <button onClick={() => navigate(1)}>
        Next
      </button>

      <button onClick={() => navigate(-1)}>
        Back
      </button>
    </>
  )
}

export default Contact