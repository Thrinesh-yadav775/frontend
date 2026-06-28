import { useNavigate } from "react-router-dom";

export default function CreateAccountPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-[#f7f8fa] overflow-y-auto">
      <div className="px-6 pt-8 pb-6">
        <h1 className="text-[26px] font-bold text-[#1a1a2e] leading-tight mb-8">
          Create your
          <br />
          PopX account
        </h1>
        <div className="flex flex-col gap-5">
          <div className="relative border border-gray-300 rounded px-3 pt-4 pb-2 bg-white">
            <span className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-medium text-[#6c3ce1]">
              Full Name<span className="text-[#6c3ce1]">*</span>
            </span>
            <input
              type="text"
              name="fullName"
              placeholder="Marry Doe"
              className="w-full text-sm text-gray-700 outline-none bg-transparent placeholder-gray-400"
            />
          </div>

          <div className="relative border border-gray-300 rounded px-3 pt-4 pb-2 bg-white">
            <span className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-medium text-[#6c3ce1]">
              Phone number<span className="text-[#6c3ce1]">*</span>
            </span>
            <input
              type="tel"
              name="phone"
              placeholder="Marry Doe"
              className="w-full text-sm text-gray-700 outline-none bg-transparent placeholder-gray-400"
            />
          </div>
          <div className="relative border border-gray-300 rounded px-3 pt-4 pb-2 bg-white">
            <span className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-medium text-[#6c3ce1]">
              Email address<span className="text-[#6c3ce1]">*</span>
            </span>
            <input
              type="email"
              name="email"
              placeholder="Marry Doe"
              className="w-full text-sm text-gray-700 outline-none bg-transparent placeholder-gray-400"
            />
          </div>

          <div className="relative border border-gray-300 rounded px-3 pt-4 pb-2 bg-white">
            <span className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-medium text-[#6c3ce1]">
              Password<span className="text-[#6c3ce1]">*</span>
            </span>
            <input
              type="password"
              name="password"
              placeholder="Marry Doe"
              className="w-full text-sm text-gray-700 outline-none bg-transparent placeholder-gray-400"
            />
          </div>

          <div className="relative border border-gray-300 rounded px-3 pt-4 pb-2 bg-white">
            <span className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-medium text-[#6c3ce1]">
              Company name
            </span>
            <input
              type="text"
              name="company"
              placeholder="Marry Doe"
              className="w-full text-sm text-gray-700 outline-none bg-transparent placeholder-gray-400"
            />
          </div>

          <div className="mt-1">
            <p className="text-sm text-[#1a1a2e] font-medium mb-3">
              Are you an Agency?<span className="text-[#6c3ce1]">*</span>
            </p>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  defaultChecked
                  className="accent-[#6c3ce1] w-4 h-4"
                />
                <span className="text-sm text-gray-700">Yes</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  className="accent-[#6c3ce1] w-4 h-4"
                />
                <span className="text-sm text-gray-700">No</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-auto px-6 pb-8">
        <button
          onClick={() => navigate("/account")}
          className="w-full py-3.5 rounded bg-[#6c3ce1] text-white font-semibold text-sm hover:bg-[#5a2fcb] transition-colors"
        >
          Create Account
        </button>
      </div>
    </div>
  );
}
