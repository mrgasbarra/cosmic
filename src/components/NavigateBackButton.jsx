import { useNavigate } from 'react-router-dom'

export default function NavigateBackButton() {
  const navigate = useNavigate()

  return (
    <button
      className="back-btn"
      onClick={() => navigate(-1)}
    >
      Go Back
    </button>
  )
}