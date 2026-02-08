import { Link } from "react-router-dom";
import Header from "@/components/Header";
import MainNavigation from "@/components/MainNavigation";
import Sidebar from "@/components/Sidebar";
import { useState } from "react";

type TabType = "ALL" | "OPEN" | "CLOSED";
type StatusType = "New" | "Opened";

interface Transaction {
  id: string;
  orderSource: string;
  status: StatusType;
  payment: boolean;
  submittedBy: string;
  vehicleName: string;
  salesperson: string;
  notes: number;
  photos: number;
  newNotes?: number;
  newPhotos?: number;
  latestMemo: string;
}

export default function Transactions() {
  const [activeTab, setActiveTab] = useState<TabType>("OPEN");
  
  // Sample transaction data
  const transactions: Transaction[] = [
    {
      id: "RLM: 346374",
      orderSource: "RepairLink",
      status: "New",
      payment: true,
      submittedBy: "Name",
      vehicleName: "2024 Hyundai Santa FE / Cart 2323",
      salesperson: "Name",
      notes: 4,
      photos: 5,
      newNotes: 3,
      newPhotos: 3,
      latestMemo: "Name"
    },
    {
      id: "RLM: 346374",
      orderSource: "Partstech",
      status: "New",
      payment: true,
      submittedBy: "Name",
      vehicleName: "2024 Hyundai Santa FE",
      salesperson: "Name",
      notes: 4,
      photos: 5,
      latestMemo: "Name"
    },
    {
      id: "RLM: 346374",
      orderSource: "RepairLink",
      status: "Opened",
      payment: true,
      submittedBy: "Name",
      vehicleName: "2024 Hyundai Santa FE",
      salesperson: "Name",
      notes: 4,
      photos: 5,
      latestMemo: "Name"
    },
    {
      id: "RLM: 346374",
      orderSource: "RepairLink",
      status: "Opened",
      payment: true,
      submittedBy: "Name",
      vehicleName: "2024 Hyundai Santa FE",
      salesperson: "Name",
      notes: 4,
      photos: 5,
      latestMemo: "Name"
    },
    {
      id: "RLM: 346374",
      orderSource: "RepairLink",
      status: "Opened",
      payment: true,
      submittedBy: "Name",
      vehicleName: "2024 Hyundai Santa FE",
      salesperson: "Name",
      notes: 4,
      photos: 5,
      latestMemo: "Name"
    },
    {
      id: "RLM: 346374",
      orderSource: "RepairLink",
      status: "Opened",
      payment: true,
      submittedBy: "Name",
      vehicleName: "2024 Hyundai Santa FE",
      salesperson: "Name",
      notes: 4,
      photos: 5,
      latestMemo: "Name"
    },
    {
      id: "RLM: 346374",
      orderSource: "Partstech",
      status: "Opened",
      payment: true,
      submittedBy: "Name",
      vehicleName: "2024 Hyundai Santa FE",
      salesperson: "Name",
      notes: 4,
      photos: 5,
      latestMemo: "Name"
    },
    {
      id: "RLM: 346374",
      orderSource: "Partstech",
      status: "Opened",
      payment: true,
      submittedBy: "Name",
      vehicleName: "2024 Hyundai Santa FE",
      salesperson: "Name",
      notes: 4,
      photos: 5,
      latestMemo: "Name"
    },
    {
      id: "RLM: 346374",
      orderSource: "Partstech",
      status: "Opened",
      payment: false,
      submittedBy: "Name",
      vehicleName: "2024 Hyundai Santa FE",
      salesperson: "Name",
      notes: 4,
      photos: 5,
      latestMemo: "Name"
    }
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <Header />

      {/* Main Navigation */}
      <MainNavigation />

      {/* Main Content Area */}
      <div className="flex flex-1 relative">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 overflow-auto lg:ml-0">
          {/* Tabs */}
          <div className="flex items-center gap-4 mb-6">
            <Link
              to="/"
              className="flex items-center gap-2 px-3 py-3 bg-white border border-gray-border rounded-lg hover:bg-gray-50"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 19V10C4 9.68333 4.07083 9.38333 4.2125 9.1C4.35417 8.81667 4.55 8.58333 4.8 8.4L10.8 3.9C11.15 3.63333 11.55 3.5 12 3.5C12.45 3.5 12.85 3.63333 13.2 3.9L19.2 8.4C19.45 8.58333 19.6458 8.81667 19.7875 9.1C19.9292 9.38333 20 9.68333 20 10V19C20 19.55 19.8042 20.0208 19.4125 20.4125C19.0208 20.8042 18.55 21 18 21H15C14.7167 21 14.4792 20.9042 14.2875 20.7125C14.0958 20.5208 14 20.2833 14 20V15C14 14.7167 13.9042 14.4792 13.7125 14.2875C13.5208 14.0958 13.2833 14 13 14H11C10.7167 14 10.4792 14.0958 10.2875 14.2875C10.0958 14.4792 10 14.7167 10 15V20C10 20.2833 9.90417 20.5208 9.7125 20.7125C9.52083 20.9042 9.28333 21 9 21H6C5.45 21 4.97917 20.8042 4.5875 20.4125C4.19583 20.0208 4 19.55 4 19Z"
                  fill="#5F6368"
                />
              </svg>
              <span className="text-base text-text-default">Overview</span>
            </Link>
            <button className="flex items-center gap-2 px-3 py-3 bg-light-blue border-2 border-navy rounded-lg">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 20C3.45 20 2.97917 19.8042 2.5875 19.4125C2.19583 19.0208 2 18.55 2 18V6C2 5.45 2.19583 4.97917 2.5875 4.5875C2.97917 4.19583 3.45 4 4 4H20C20.55 4 21.0208 4.19583 21.4125 4.5875C21.8042 4.97917 22 5.45 22 6V18C22 18.55 21.8042 19.0208 21.4125 19.4125C21.0208 19.8042 20.55 20 20 20H4ZM4 12H20V8H4V12Z"
                  fill="#595959"
                />
              </svg>
              <span className="text-base text-text-default font-semibold">Transactions</span>
            </button>
          </div>

          {/* Tab Bar - ALL/OPEN/CLOSED */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center bg-gray-light rounded">
              <button
                onClick={() => setActiveTab("ALL")}
                className={`px-6 py-2 text-sm font-bold ${
                  activeTab === "ALL"
                    ? "bg-white text-text-default"
                    : "bg-transparent text-text-subtle"
                }`}
              >
                ALL
              </button>
              <button
                onClick={() => setActiveTab("OPEN")}
                className={`px-6 py-2 text-sm font-bold ${
                  activeTab === "OPEN"
                    ? "bg-navy text-white"
                    : "bg-transparent text-text-subtle"
                }`}
              >
                OPEN
              </button>
              <button
                onClick={() => setActiveTab("CLOSED")}
                className={`px-6 py-2 text-sm font-bold ${
                  activeTab === "CLOSED"
                    ? "bg-white text-text-default"
                    : "bg-transparent text-text-subtle"
                }`}
              >
                CLOSED
              </button>
            </div>
          </div>

          {/* Filters and Search Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-border rounded-full relative">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 21C11.7167 21 11.4792 20.9042 11.2875 20.7125C11.0958 20.5208 11 20.2833 11 20V16C11 15.7167 11.0958 15.4792 11.2875 15.2875C11.4792 15.0958 11.7167 15 12 15C12.2833 15 12.5208 15.0958 12.7125 15.2875C12.9042 15.4792 13 15.7167 13 16V17H20C20.2833 17 20.5208 17.0958 20.7125 17.2875C20.9042 17.4792 21 17.7167 21 18C21 18.2833 20.9042 18.5208 20.7125 18.7125C20.5208 18.9042 20.2833 19 20 19H13V20C13 20.2833 12.9042 20.5208 12.7125 20.7125C12.5208 20.9042 12.2833 21 12 21ZM4 19C3.71667 19 3.47917 18.9042 3.2875 18.7125C3.09583 18.5208 3 18.2833 3 18C3 17.7167 3.09583 17.4792 3.2875 17.2875C3.47917 17.0958 3.71667 17 4 17H8C8.28333 17 8.52083 17.0958 8.7125 17.2875C8.90417 17.4792 9 17.7167 9 18C9 18.2833 8.90417 18.5208 8.7125 18.7125C8.52083 18.9042 8.28333 19 8 19H4ZM8 15C7.71667 15 7.47917 14.9042 7.2875 14.7125C7.09583 14.5208 7 14.2833 7 14V13H4C3.71667 13 3.47917 12.9042 3.2875 12.7125C3.09583 12.5208 3 12.2833 3 12C3 11.7167 3.09583 11.4792 3.2875 11.2875C3.47917 11.0958 3.71667 11 4 11H7V10C7 9.71667 7.09583 9.47917 7.2875 9.2875C7.47917 9.09583 7.71667 9 8 9C8.28333 9 8.52083 9.09583 8.7125 9.2875C8.90417 9.47917 9 9.71667 9 10V14C9 14.2833 8.90417 14.5208 8.7125 14.7125C8.52083 14.9042 8.28333 15 8 15ZM12 13C11.7167 13 11.4792 12.9042 11.2875 12.7125C11.0958 12.5208 11 12.2833 11 12C11 11.7167 11.0958 11.4792 11.2875 11.2875C11.4792 11.0958 11.7167 11 12 11H20C20.2833 11 20.5208 11.0958 20.7125 11.2875C20.9042 11.4792 21 11.7167 21 12C21 12.2833 20.9042 12.5208 20.7125 12.7125C20.5208 12.9042 20.2833 13 20 13H12ZM16 9C15.7167 9 15.4792 8.90417 15.2875 8.7125C15.0958 8.52083 15 8.28333 15 8V4C15 3.71667 15.0958 3.47917 15.2875 3.2875C15.4792 3.09583 15.7167 3 16 3C16.2833 3 16.5208 3.09583 16.7125 3.2875C16.9042 3.47917 17 3.71667 17 4V5H20C20.2833 5 20.5208 5.09583 20.7125 5.2875C20.9042 5.47917 21 5.71667 21 6C21 6.28333 20.9042 6.52083 20.7125 6.7125C20.5208 6.90417 20.2833 7 20 7H17V8C17 8.28333 16.9042 8.52083 16.7125 8.7125C16.5208 8.90417 16.2833 9 16 9ZM4 7C3.71667 7 3.47917 6.90417 3.2875 6.7125C3.09583 6.52083 3 6.28333 3 6C3 5.71667 3.09583 5.47917 3.2875 5.2875C3.47917 5.09583 3.71667 5 4 5H12C12.2833 5 12.5208 5.09583 12.7125 5.2875C12.9042 5.47917 13 5.71667 13 6C13 6.28333 12.9042 6.52083 12.7125 6.7125C12.5208 6.90417 12.2833 7 12 7H4Z"
                    fill="#5F6368"
                  />
                </svg>
                <span className="text-sm text-text-default">Filters</span>
                <span className="absolute -top-2 -right-2 bg-navy text-white text-xs font-bold px-1.5 py-1 rounded-full border-2 border-white leading-none min-w-[26px] text-center">
                  7
                </span>
              </button>
              <div className="flex items-center gap-2 px-4 py-2 border border-[#9DA3B2] bg-white rounded-lg flex-1 sm:flex-initial sm:min-w-[300px]">
                <input
                  type="text"
                  placeholder="Search transaction"
                  className="flex-1 text-base text-text-default outline-none placeholder:text-text-subtle"
                />
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M18.9 20.3L13.3 14.7C12.8 15.1 12.225 15.4167 11.575 15.65C10.925 15.8833 10.2333 16 9.5 16C7.68333 16 6.14583 15.3708 4.8875 14.1125C3.62917 12.8542 3 11.3167 3 9.5C3 7.68333 3.62917 6.14583 4.8875 4.8875C6.14583 3.62917 7.68333 3 9.5 3C11.3167 3 12.8542 3.62917 14.1125 4.8875C15.3708 6.14583 16 7.68333 16 9.5C16 10.2333 15.8833 10.925 15.65 11.575C15.4167 12.225 15.1 12.8 14.7 13.3L20.325 18.925C20.5083 19.1083 20.6 19.3333 20.6 19.6C20.6 19.8667 20.5 20.1 20.3 20.3C20.1167 20.4833 19.8833 20.575 19.6 20.575C19.3167 20.575 19.0833 20.4833 18.9 20.3ZM9.5 14C10.75 14 11.8125 13.5625 12.6875 12.6875C13.5625 11.8125 14 10.75 14 9.5C14 8.25 13.5625 7.1875 12.6875 6.3125C11.8125 5.4375 10.75 5 9.5 5C8.25 5 7.1875 5.4375 6.3125 6.3125C5.4375 7.1875 5 8.25 5 9.5C5 10.75 5.4375 11.8125 6.3125 12.6875C7.1875 13.5625 8.25 14 9.5 14Z"
                    fill="#595959"
                  />
                </svg>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1 px-3 py-2 text-link-blue hover:text-blue-700">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M10 2.5L6.25 6.25H9.375V12.5H10.625V6.25H13.75L10 2.5ZM4.375 15H15.625V7.5H17.5V15C17.5 15.3315 17.3683 15.6495 17.1339 15.8839C16.8995 16.1183 16.5815 16.25 16.25 16.25H3.75C3.41848 16.25 3.10054 16.1183 2.86612 15.8839C2.6317 15.6495 2.5 15.3315 2.5 15V7.5H4.375V15Z"
                    fill="currentColor"
                  />
                </svg>
                <span className="text-sm font-semibold">Archive</span>
              </button>
              <button className="flex items-center gap-1 px-3 py-2 text-link-blue hover:text-blue-700">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M15.3483 4.6525C14.4867 3.79 13.4708 3.10833 12.3558 2.645C11.2408 2.18167 10.0467 1.94333 8.84083 1.94167C3.96583 1.94167 0.0066654 5.89 0.0066654 10.765C0.0066654 12.4058 0.451665 14.0058 1.28917 15.4108L0 20L4.69917 18.7325C6.05417 19.5025 7.58833 19.9083 8.84083 19.9083C13.7158 19.9083 17.675 15.96 17.675 11.085C17.675 8.71083 16.7708 6.47333 15.3483 4.6525ZM8.84083 18.2458C7.72417 18.2458 6.6275 17.9567 5.66333 17.4042L5.43833 17.2692L2.35417 18.085L3.185 15.0817L3.03417 14.8467C2.42917 13.8417 2.10833 12.7042 2.10833 11.525C2.10833 7.05167 5.73 3.43083 10.2033 3.43083C12.3558 3.43083 14.38 4.275 15.905 5.80083C16.6608 6.55333 17.2608 7.44917 17.6708 8.43667C18.0808 9.42417 18.2925 10.4842 18.2925 11.555C18.2925 16.0283 14.6708 19.6492 10.1975 19.6492L8.84083 18.2458ZM14.9667 13.3192C14.5883 13.13 12.7492 12.2242 12.4183 12.0883C12.0875 11.9733 11.8467 11.9158 11.5683 12.2933C11.29 12.6717 10.5917 13.52 10.35 13.7608C10.1283 14.0017 9.88667 14.0333 9.50833 13.8442C9.13 13.655 7.91417 13.2558 6.47417 11.9733C5.33167 10.9683 4.5575 9.73083 4.33583 9.3525C4.11417 8.97417 4.31417 8.76417 4.50333 8.575C4.67333 8.405 4.88167 8.12333 5.07083 7.90167C5.26 7.68 5.3175 7.515 5.43417 7.27417C5.54917 7.03333 5.49167 6.81167 5.3975 6.6225C5.3175 6.43333 4.5575 4.59583 4.26583 3.83917C3.98917 3.1025 3.6925 3.19833 3.45083 3.18583H2.7225C2.48167 3.18583 2.11 3.28 1.78 3.65833C1.44917 4.03667 0.494165 4.9425 0.494165 6.78C0.494165 8.6175 1.84917 10.3967 2.03833 10.6375C2.2275 10.8783 4.5575 14.47 8.04083 16.0408C8.81583 16.3833 9.41917 16.5867 9.88667 16.7375C10.6617 16.985 11.3758 16.9508 11.9475 16.8567C12.5883 16.7508 14.075 15.975 14.3667 15.1142C14.6583 14.2533 14.6583 13.52 14.5642 13.3617C14.47 13.2033 14.2292 13.1083 13.8508 12.9192L14.9667 13.3192Z"
                    fill="currentColor"
                  />
                </svg>
                <span className="text-sm font-semibold">Refresh</span>
              </button>
            </div>
          </div>

          {/* Transactions Table */}
          <div className="bg-white border border-gray-border rounded-lg overflow-x-auto">
            <table className="w-full min-w-[1200px]">
              <thead className="bg-gray-light border-b border-gray-border">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-text-default">
                    Transaction #
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-text-default">
                    Order Source ↑
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-text-default">
                    Status ↑
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-text-default">
                    Payment ↑
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-text-default">
                    Submitted By ↑
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-text-default">
                    Vehicle & Cart Name
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-text-default">
                    Salesperson ↑
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-text-default">
                    Photos & Notes ↑
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-text-default">
                    Latest Memo
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-text-default">
                    Control
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-border hover:bg-gray-50 cursor-pointer"
                    onClick={() => window.location.href = '/order/346374'}
                  >
                    <td className="px-4 py-3 text-sm text-link-blue hover:underline">
                      <Link to="/order/346374">{transaction.id}</Link>
                    </td>
                    <td className="px-4 py-3 text-sm text-text-default">
                      {transaction.orderSource}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white ${
                          transaction.status === "New"
                            ? "bg-status-positive"
                            : "bg-[#D97706]"
                        }`}
                      >
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {transaction.payment ? (
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          className="text-status-positive"
                        >
                          <circle
                            cx="10"
                            cy="10"
                            r="10"
                            fill="currentColor"
                          />
                          <path
                            d="M8 12.5L5.5 10L4.5 11L8 14.5L15.5 7L14.5 6L8 12.5Z"
                            fill="white"
                          />
                        </svg>
                      ) : (
                        <span className="text-sm text-text-subtle">Unpaid</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-text-default">
                      {transaction.submittedBy}
                    </td>
                    <td className="px-4 py-3 text-sm text-text-default">
                      {transaction.vehicleName}
                    </td>
                    <td className="px-4 py-3 text-sm text-text-default">
                      {transaction.salesperson}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1 text-xs text-text-default">
                        <div className="flex items-center gap-1">
                          <span>Notes: {transaction.notes}</span>
                          {transaction.newNotes && (
                            <span className="text-link-blue">
                              ({transaction.newNotes} new)
                            </span>
                          )}
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            className="text-link-blue"
                          >
                            <path
                              d="M9.33333 2.66667H2.66667V13.3333H13.3333V6.66667"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              fill="none"
                            />
                          </svg>
                        </div>
                        <div className="flex items-center gap-1">
                          <span>Photos: {transaction.photos}</span>
                          {transaction.newPhotos && (
                            <span className="text-link-blue">
                              ({transaction.newPhotos} new)
                            </span>
                          )}
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            className="text-link-blue"
                          >
                            <path
                              d="M9.33333 2.66667H2.66667V13.3333H13.3333V6.66667"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              fill="none"
                            />
                          </svg>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-text-default">
                      {transaction.latestMemo}
                    </td>
                    <td className="px-4 py-3">
                      <button className="p-1 hover:bg-gray-200 rounded">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <circle cx="12" cy="5" r="1.5" fill="#595959" />
                          <circle cx="12" cy="12" r="1.5" fill="#595959" />
                          <circle cx="12" cy="19" r="1.5" fill="#595959" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
