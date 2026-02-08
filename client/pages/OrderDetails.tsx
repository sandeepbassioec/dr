import { Link } from "react-router-dom";
import { useState } from "react";
import Header from "@/components/Header";
import MainNavigation from "@/components/MainNavigation";
import Sidebar from "@/components/Sidebar";
import VehicleDetailsModal from "@/components/VehicleDetailsModal";

interface OrderItem {
  eps: string;
  partNumber: string;
  invoice: string;
  status: string;
  program: string;
  description: string;
  requested: number;
  onHand: number;
  revisedPart: string;
  deliveryOption: string;
  availDate: string;
  availTime: string;
  reimb: string;
  netBuyerCost: string;
}

export default function OrderDetails() {
  const [showVinModal, setShowVinModal] = useState(false);

  const orderItems: OrderItem[] = [
    {
      eps: "3645364",
      partNumber: "136523",
      invoice: "Invoiced",
      status: "New",
      program: "",
      description: "Air bag control module",
      requested: 1,
      onHand: 0,
      revisedPart: "374637463",
      deliveryOption: "Standard",
      availDate: "10/16/25",
      availTime: "Am",
      reimb: "$0.00",
      netBuyerCost: "$100.00",
    },
    {
      eps: "3645364",
      partNumber: "136523",
      invoice: "Invoiced",
      status: "New",
      program: "",
      description: "Air bag control module",
      requested: 1,
      onHand: 0,
      revisedPart: "Name",
      deliveryOption: "Standard",
      availDate: "10/16/25",
      availTime: "Am",
      reimb: "$0.00",
      netBuyerCost: "$100.00",
    },
    {
      eps: "3645364",
      partNumber: "136523",
      invoice: "Invoiced",
      status: "New",
      program: "",
      description: "Air bag control module",
      requested: 1,
      onHand: 0,
      revisedPart: "Name",
      deliveryOption: "Standard",
      availDate: "10/16/25",
      availTime: "Am",
      reimb: "$0.00",
      netBuyerCost: "$100.00",
    },
    {
      eps: "3645364",
      partNumber: "136523",
      invoice: "Invoiced",
      status: "New",
      program: "",
      description: "Air bag control module",
      requested: 1,
      onHand: 0,
      revisedPart: "Name",
      deliveryOption: "Standard",
      availDate: "10/16/25",
      availTime: "Am",
      reimb: "$0.00",
      netBuyerCost: "$100.00",
    },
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
        <main className="flex-1 p-4 md:p-6 overflow-auto lg:ml-0 bg-white">
          {/* Back Button */}
          <Link
            to="/transactions"
            className="flex items-center gap-2 text-text-default hover:text-link-blue mb-6"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M15.41 7.41L14 6L8 12L14 18L15.41 16.59L10.83 12L15.41 7.41Z"
                fill="currentColor"
              />
            </svg>
            <span className="text-base font-semibold">Back</span>
          </Link>

          {/* Order Details Header */}
          <div className="mb-6">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-2xl font-semibold text-text-default">
                Order Details
              </h1>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1 px-3 py-2 text-link-blue border border-link-blue rounded hover:bg-light-blue">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M10 2.5L6.25 6.25H9.375V12.5H10.625V6.25H13.75L10 2.5ZM4.375 15H15.625V7.5H17.5V15C17.5 15.3315 17.3683 15.6495 17.1339 15.8839C16.8995 16.1183 16.5815 16.25 16.25 16.25H3.75C3.41848 16.25 3.10054 16.1183 2.86612 15.8839C2.6317 15.6495 2.5 15.3315 2.5 15V7.5H4.375V15Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="text-sm font-semibold">Archive</span>
                </button>
                <button className="flex items-center gap-1 px-3 py-2 text-link-blue border border-link-blue rounded hover:bg-light-blue">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M15 2.5H5C4.17157 2.5 3.5 3.17157 3.5 4V16C3.5 16.8284 4.17157 17.5 5 17.5H15C15.8284 17.5 16.5 16.8284 16.5 16V4C16.5 3.17157 15.8284 2.5 15 2.5Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      fill="none"
                    />
                  </svg>
                  <span className="text-sm font-semibold">Print</span>
                </button>
              </div>
            </div>

            {/* Transaction Status */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold text-text-default">
                  Transaction Status:
                </span>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white bg-status-positive">
                  New
                </span>
              </div>
              <Link
                to="#"
                className="text-link-blue text-sm font-semibold hover:underline"
              >
                View more details →
              </Link>
            </div>

            {/* Info Note */}
            <div className="flex items-start gap-2 p-3 bg-gray-100 rounded mb-4">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className="mt-0.5"
              >
                <circle
                  cx="10"
                  cy="10"
                  r="9"
                  stroke="#595959"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M10 6V10M10 14H10.01"
                  stroke="#595959"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <p className="text-sm text-text-subtle">
                Buyer asked to use their saved payment method for the charge
              </p>
            </div>

            {/* Payment and Vehicle Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4 text-sm">
              <div>
                <span className="text-text-subtle">Payment status:</span>
                <span className="ml-2 font-semibold">Unpaid</span>
              </div>
              <div>
                <span className="text-text-subtle">VIN:</span>
                <button
                  onClick={() => setShowVinModal(true)}
                  className="ml-2 font-semibold text-link-blue hover:underline"
                >
                  1FTYR1ZM7GK402839
                </button>
              </div>
              <div>
                <span className="text-text-subtle">Buyer:</span>
                <span className="ml-2 font-semibold">Test account</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-text-subtle">Photos:</span>
                <span className="ml-1 font-semibold text-link-blue">
                  5 (3 new)
                </span>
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
              <div>
                <span className="text-text-subtle">YMM:</span>
                <span className="ml-2 font-semibold">
                  2019 Ford Transit-250
                </span>
              </div>
              <div>
                <span className="text-text-subtle">DMS Cart #:</span>
                <span className="ml-2"></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-text-subtle">Notes:</span>
                <span className="ml-1 font-semibold text-link-blue">
                  4 (3 new)
                </span>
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

            <div className="text-sm text-text-subtle mb-6">
              OOH was last updated: 06:52 AM ET on 10/08/2025{" "}
              <button className="text-link-blue hover:underline ml-2">
                ↻ Refresh
              </button>
            </div>
          </div>

          {/* Action Buttons Row */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <button className="px-4 py-2 bg-white border border-gray-border rounded hover:bg-gray-50 flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 2C5.58 2 2 5.58 2 10C2 14.42 5.58 18 10 18C14.42 18 18 14.42 18 10C18 5.58 14.42 2 10 2Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>
              <span className="text-sm">Locate Part</span>
            </button>
            <button className="px-4 py-2 bg-navy text-white rounded hover:bg-navy-light flex items-center gap-2">
              <span className="text-lg">+</span>
              <span className="text-sm font-semibold">Add part</span>
            </button>
          </div>

          {/* Parts Table */}
          <div className="bg-white border border-gray-border rounded-lg overflow-x-auto mb-6">
            <table className="w-full min-w-[1400px]">
              <thead className="bg-gray-light border-b border-gray-border">
                <tr>
                  <th className="px-3 py-3 text-left text-sm font-semibold text-text-default">
                    EPS
                  </th>
                  <th className="px-3 py-3 text-left text-sm font-semibold text-text-default">
                    Part #
                  </th>
                  <th className="px-3 py-3 text-left text-sm font-semibold text-text-default">
                    Invoice # ⇅
                  </th>
                  <th className="px-3 py-3 text-left text-sm font-semibold text-text-default">
                    Status
                  </th>
                  <th className="px-3 py-3 text-left text-sm font-semibold text-text-default">
                    Program ↑
                  </th>
                  <th className="px-3 py-3 text-left text-sm font-semibold text-text-default">
                    Description
                  </th>
                  <th className="px-3 py-3 text-left text-sm font-semibold text-text-default">
                    Requested
                  </th>
                  <th className="px-3 py-3 text-left text-sm font-semibold text-text-default">
                    On Hand
                  </th>
                  <th className="px-3 py-3 text-left text-sm font-semibold text-text-default">
                    Revised Part #
                  </th>
                  <th className="px-3 py-3 text-left text-sm font-semibold text-text-default">
                    Delivery Option
                  </th>
                  <th className="px-3 py-3 text-left text-sm font-semibold text-text-default">
                    Avail date
                  </th>
                  <th className="px-3 py-3 text-left text-sm font-semibold text-text-default">
                    Avail time
                  </th>
                  <th className="px-3 py-3 text-left text-sm font-semibold text-text-default">
                    Reimb
                  </th>
                  <th className="px-3 py-3 text-left text-sm font-semibold text-text-default">
                    Net Buyer Cost 🛈
                  </th>
                </tr>
              </thead>
              <tbody>
                {orderItems.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-border hover:bg-gray-50"
                  >
                    <td className="px-3 py-3">
                      <button className="text-link-blue hover:underline text-sm">
                        {item.eps}
                      </button>
                    </td>
                    <td className="px-3 py-3 text-sm text-text-default">
                      {item.partNumber}
                    </td>
                    <td className="px-3 py-3">
                      <select className="text-sm border border-gray-border rounded px-2 py-1">
                        <option>{item.invoice}</option>
                      </select>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1">
                        <div className="w-5 h-5 rounded-full bg-status-positive flex items-center justify-center">
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                          >
                            <path
                              d="M5 9L2 6L3 5L5 7L9 3L10 4L5 9Z"
                              fill="white"
                            />
                          </svg>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-sm text-text-default">
                      {item.program}
                    </td>
                    <td className="px-3 py-3 text-sm text-text-default">
                      {item.description}
                    </td>
                    <td className="px-3 py-3 text-sm text-text-default text-center">
                      {item.requested}
                    </td>
                    <td className="px-3 py-3 text-sm text-text-default text-center">
                      {item.onHand}
                    </td>
                    <td className="px-3 py-3 text-sm text-text-default">
                      {item.revisedPart}
                    </td>
                    <td className="px-3 py-3">
                      <select className="text-sm border border-gray-border rounded px-2 py-1">
                        <option>{item.deliveryOption}</option>
                      </select>
                    </td>
                    <td className="px-3 py-3 text-sm text-text-default">
                      {item.availDate}
                    </td>
                    <td className="px-3 py-3">
                      <select className="text-sm border border-gray-border rounded px-2 py-1">
                        <option>{item.availTime}</option>
                      </select>
                    </td>
                    <td className="px-3 py-3 text-sm text-text-default">
                      {item.reimb}
                    </td>
                    <td className="px-3 py-3 text-sm text-text-default font-semibold">
                      {item.netBuyerCost}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Action Links and Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Left Column - Action Links */}
            <div className="flex flex-col gap-3">
              <button className="flex items-center gap-2 px-4 py-2 text-link-blue hover:underline text-sm font-semibold">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M10 2L6.5 5.5H9V11H11V5.5H13.5L10 2Z"
                    fill="currentColor"
                  />
                  <rect
                    x="4"
                    y="13"
                    width="12"
                    height="5"
                    rx="1"
                    stroke="currentColor"
                    fill="none"
                  />
                </svg>
                Use Deliver Now
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-link-blue hover:underline text-sm font-semibold">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect
                    x="3"
                    y="3"
                    width="14"
                    height="14"
                    rx="1"
                    stroke="currentColor"
                    fill="none"
                  />
                </svg>
                Create DMS Quote
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-link-blue hover:underline text-sm font-semibold">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M15 5L8 12L5 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
                Save Changes
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-status-negative hover:underline text-sm font-semibold">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <circle
                    cx="10"
                    cy="10"
                    r="8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <path
                    d="M7 7L13 13M13 7L7 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
                Cancel Order
              </button>
            </div>

            {/* Right Column - Order Summary */}
            <div className="bg-white border border-gray-border rounded-lg p-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-subtle">Subtotal:</span>
                  <span className="font-semibold">$400.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-subtle">Total Core Price</span>
                  <span className="font-semibold">$0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-subtle">Taxes/Fees</span>
                  <span className="font-semibold">$6.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1">
                    <span className="text-text-subtle">Transaction Fee:</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle
                        cx="7"
                        cy="7"
                        r="6"
                        stroke="#595959"
                        fill="none"
                      />
                      <text
                        x="7"
                        y="10"
                        fontSize="10"
                        textAnchor="middle"
                        fill="#595959"
                      >
                        i
                      </text>
                    </svg>
                  </div>
                  <span className="font-semibold">$3.00</span>
                </div>
                <div className="flex justify-between items-center pb-2 border-b border-gray-border">
                  <div className="flex items-center gap-1">
                    <span className="text-status-negative">Surcharge Fee:</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle
                        cx="7"
                        cy="7"
                        r="6"
                        stroke="#595959"
                        fill="none"
                      />
                      <text
                        x="7"
                        y="10"
                        fontSize="10"
                        textAnchor="middle"
                        fill="#595959"
                      >
                        i
                      </text>
                    </svg>
                  </div>
                  <span className="font-semibold text-status-negative">
                    $2.00
                  </span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-lg font-bold">Total:</span>
                  <span className="text-lg font-bold">$417.00</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-subtle">Total Reimbursement:</span>
                  <span>$0.00</span>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <button className="w-full px-4 py-2 bg-white border border-navy text-navy rounded hover:bg-light-blue font-semibold">
                  Process Payment
                </button>
                <button className="w-full px-4 py-2 bg-white border border-gray-border text-text-default rounded hover:bg-gray-50">
                  See Payment Details
                </button>
                <button className="w-full px-4 py-3 bg-navy text-white rounded hover:bg-navy-light font-semibold">
                  Submit
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Vehicle Details Modal */}
      <VehicleDetailsModal
        isOpen={showVinModal}
        onClose={() => setShowVinModal(false)}
        vin="1FTYR1ZM7KKA02839"
      />
    </div>
  );
}
