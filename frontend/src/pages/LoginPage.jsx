import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col h-full bg-[#f7f8fa] px-6 pt-8">
      <h1 className="text-[26px] font-bold text-[#1a1a2e] leading-tight mb-3">
        Signin to your<br />PopX account
      </h1>
      <p className="text-sm text-[#999] leading-relaxed mb-8">
        Lorem ipsum dolor sit amet,<br />
        consectetur adipiscing elit,
      </p>

      <div className="flex flex-col gap-5">

        <div className="relative border border-gray-300 rounded px-3 pt-4 pb-2 bg-white">
          <span className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-medium text-[#6c3ce1]">
            Email Address
          </span>
          <input
            type="email"
            placeholder="Enter email address"
            className="w-full text-sm text-gray-700 outline-none bg-transparent placeholder-gray-400"
          />
        </div>

        <div className="relative border border-gray-300 rounded px-3 pt-4 pb-2 bg-white">
          <span className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-medium text-[#6c3ce1]">
            Password
          </span>
          <input
            type="password"
            placeholder="Enter password"
            className="w-full text-sm text-gray-700 outline-none bg-transparent placeholder-gray-400"
          />
        </div>

        <button
          onClick={() => navigate('/account')}
          className="w-full py-3.5 rounded bg-[#6c3ce1] text-white font-semibold text-sm mt-2 hover:bg-[#5a2fcb] transition-colors"
        >
          Login
        </button>

      </div>
    </div>
  )
}
