import { useState } from "react";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "RepairLink", active: true, hasDropdown: false },
    { name: "RepairLink Tools", hasDropdown: true },
    { name: "Program Settlement" },
    { name: "View Archive" },
    { name: "Promotion Setup" },
    { name: "Return Parts" },
    { name: "Setup", hasDropdown: true, muted: true },
    { name: "Applications Setup" },
  ];

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-[180px] left-4 z-50 p-2 bg-navy text-white rounded-md"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 18V16H21V18H3ZM3 13V11H21V13H3ZM3 8V6H21V8H3Z"
            fill="white"
          />
        </svg>
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static inset-y-0 left-0 z-40 w-52 bg-navy h-full flex flex-col border-r border-sidebar-border transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {menuItems.map((item) => (
          <div
            key={item.name}
            className={`px-4 py-2 border-b border-[#6A81AC]/50 flex items-center justify-between ${
              item.active ? "bg-navy" : ""
            }`}
          >
            <span
              className={`text-sm ${
                item.muted ? "text-[#869BC4]" : "text-white"
              }`}
            >
              {item.name}
            </span>
            {item.hasDropdown && (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M11.588 15.563C11.4547 15.563 11.3297 15.5422 11.213 15.5005C11.0964 15.4589 10.988 15.388 10.888 15.288L6.26304 10.663C6.07971 10.4797 5.99221 10.2505 6.00054 9.97554C6.00888 9.70054 6.10471 9.47138 6.28804 9.28804C6.47138 9.10471 6.70471 9.01304 6.98804 9.01304C7.27138 9.01304 7.50471 9.10471 7.68804 9.28804L11.588 13.188L15.513 9.26304C15.6964 9.07971 15.9255 8.99221 16.2005 9.00054C16.4755 9.00888 16.7047 9.10471 16.888 9.28804C17.0714 9.47138 17.163 9.70471 17.163 9.98804C17.163 10.2714 17.0714 10.5047 16.888 10.688L12.288 15.288C12.188 15.388 12.0797 15.4589 11.963 15.5005C11.8464 15.5422 11.7214 15.563 11.588 15.563Z"
                  fill="#869BC4"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
