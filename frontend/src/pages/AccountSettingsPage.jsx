const DEFAULT_AVATAR = `https://randomuser.me/api/portraits/women/44.jpg`;

export default function AccountSettingsPage() {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="px-5 py-4 border-b border-dashed border-gray-300">
        <h2 className="text-base font-semibold text-[#1a1a2e]">
          Account Settings
        </h2>
      </div>
      <div className="px-5 py-5 border-b border-dashed border-gray-300">
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <img
              src={DEFAULT_AVATAR}
              alt="Marry Doe"
              className="w-16 h-16 rounded-full object-cover"
            />
            <input type="file" accept="image/*" className="hidden" />
            <button className="absolute bottom-0 right-0 w-5 h-5 bg-[#6c3ce1] rounded-full flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-3 h-3 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z" />
                <path d="M9 2 7.17 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3.17L15 2H9Zm3 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10Z" />
              </svg>
            </button>
          </div>
          <div>
            <p className="font-semibold text-[#1a1a2e] text-sm">Marry Doe</p>
            <p className="text-xs text-gray-500 mt-0.5">Marry@Gmail.Com</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-gray-600 leading-relaxed">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>
      </div>
    </div>
  );
}
