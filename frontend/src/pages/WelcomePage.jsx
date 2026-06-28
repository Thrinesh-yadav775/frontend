import { useNavigate } from 'react-router-dom'

export default function WelcomePage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col h-full bg-[#f7f8fa] overflow-hidden">
      <div className="flex-1" />

      <div className="bg-white px-6 pt-7 pb-9 flex flex-col gap-3">
        <h1 className="text-[26px] font-bold text-[#1a1a2e] leading-tight">
          Welcome to PopX
        </h1>
        <p className="text-sm text-[#999] leading-relaxed mb-2">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>

        <button
          onClick={function(){
            navigate('/register')
          }}
          className="w-full py-3.5 rounded bg-[#6c3ce1] text-white font-semibold text-sm hover:bg-[#5a2fcb] transition-colors"
        >
          Create Account
        </button>
        <button
          onClick={() => navigate('/login')}
          className="w-full py-3.5 rounded bg-[#d6c9f5] text-[#6c3ce1] font-semibold text-sm hover:bg-[#c9b8f0] transition-colors"
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  )
}
