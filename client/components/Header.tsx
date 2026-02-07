export default function Header() {
  return (
    <div className="w-full">
      {/* Top dark header bar */}
      <div className="bg-[#16233D] px-6 py-3 flex justify-end items-center">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-white font-bold text-base">CollisionLink</span>
            <span className="bg-status-negative text-white text-xs font-bold px-1.5 py-1 rounded-full leading-none">
              32
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white font-bold text-base">RepairLink</span>
            <span className="bg-status-negative text-white text-xs font-bold px-1.5 py-1 rounded-full leading-none">
              65
            </span>
          </div>
        </div>
      </div>

      {/* Search container */}
      <div className="bg-white px-4 md:px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b">
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/c6557f5d84e006dd09074bd90dd4889a071c7ac0?width=604"
          alt="OEC RepairLink"
          className="h-8 md:h-10"
        />
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search to locate a part"
            className="flex-1 sm:w-auto md:w-[300px] lg:w-[367px] px-2 py-1.5 border border-[#9DA3B2] bg-white text-base italic text-gray-600 placeholder:text-gray-600"
          />
          <div className="relative">
            <select className="w-full sm:w-40 px-2 py-1.5 border border-[#9DA3B2] bg-white text-base text-[#3C3C3C] appearance-none pr-8">
              <option>Hyundai</option>
            </select>
            <svg
              className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M11.588 15.563C11.4547 15.563 11.3297 15.5422 11.213 15.5005C11.0964 15.4589 10.988 15.388 10.888 15.288L6.26304 10.663C6.07971 10.4797 5.99221 10.2505 6.00054 9.97554C6.00888 9.70054 6.10471 9.47138 6.28804 9.28804C6.47138 9.10471 6.70471 9.01304 6.98804 9.01304C7.27138 9.01304 7.50471 9.10471 7.68804 9.28804L11.588 13.188L15.513 9.26304C15.6964 9.07971 15.9255 8.99221 16.2005 9.00054C16.4755 9.00888 16.7047 9.10471 16.888 9.28804C17.0714 9.47138 17.163 9.70471 17.163 9.98804C17.163 10.2714 17.0714 10.5047 16.888 10.688L12.288 15.288C12.188 15.388 12.0797 15.4589 11.963 15.5005C11.8464 15.5422 11.7214 15.563 11.588 15.563Z"
                fill="#595959"
              />
            </svg>
          </div>
          <button className="px-2.5 py-1.5 bg-[#3376C3] text-white text-base whitespace-nowrap">
            Locate
          </button>
        </div>
      </div>
    </div>
  );
}
