import { useState } from "react";

interface VehicleDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  vin?: string;
  vehicleData?: VehicleData;
}

interface VehicleData {
  bildDate: string;
  catalogueCode: string;
  vehicleCategory: string;
  year: string;
  paintCodeVO: string;
  interiorTrim: string;
  interiorColor: string;
  minorFeatures: string[];
}

type TabType = "VIN_DETAILS" | "ORDER_INFO" | "PHOTOS_NOTES" | "EVENT_LOG";

export default function VehicleDetailsModal({
  isOpen,
  onClose,
  vin = "1FTYR1ZM7KKA02839",
  vehicleData = {
    bildDate: "09/10/2018",
    catalogueCode: "TTH (Transit 2015)",
    vehicleCategory: "LTT (Light Trucks)",
    year: "2019",
    paintCodeVO: "YZ",
    interiorTrim: "V",
    interiorColor: "K",
    minorFeatures: [
      "CFEAA5: Less Rear Window Wiper/Washer",
      "CFEAA5: Less Rear Window Wiper/Washer",
      "CFEAA5: Less Rear Window Wiper/Washer",
      "CFEAA5: Less Rear Window Wiper/Washer",
      "CFEAA5: Less Rear Window Wiper/Washer",
      "CFEAA5: Less Rear Window Wiper/Washer",
    ],
  },
}: VehicleDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>("VIN_DETAILS");

  if (!isOpen) return null;

  const tabs = [
    { id: "VIN_DETAILS", label: "VIN DETAILS" },
    { id: "ORDER_INFO", label: "ORDER INFO" },
    { id: "PHOTOS_NOTES", label: "PHOTOS & NOTES" },
    { id: "EVENT_LOG", label: "EVENT LOG" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-xl">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-border px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-text-default">
            Vehicle details
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-text-default"
            >
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-border px-6">
          <div className="flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`px-4 py-3 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? "border-navy bg-navy text-white"
                    : "border-transparent text-text-default hover:bg-gray-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === "VIN_DETAILS" && (
            <div className="space-y-6">
              {/* VIN */}
              <div>
                <h3 className="text-2xl font-semibold text-text-default mb-6">
                  VIN: {vin}
                </h3>
              </div>

              {/* Vehicle attributes */}
              <div className="bg-white border border-gray-border rounded-lg p-6">
                <h4 className="text-lg font-semibold text-text-default mb-4">
                  Vehicle attributes
                </h4>
                <div className="space-y-2 text-base">
                  <div>
                    <span className="text-text-subtle">Bild date: </span>
                    <span className="text-text-default">
                      {vehicleData.bildDate}
                    </span>
                  </div>
                  <div>
                    <span className="text-text-subtle">Catalogue code: </span>
                    <span className="text-text-default">
                      {vehicleData.catalogueCode}
                    </span>
                  </div>
                  <div>
                    <span className="text-text-subtle">
                      Vehicle category:{" "}
                    </span>
                    <span className="text-text-default">
                      {vehicleData.vehicleCategory}
                    </span>
                  </div>
                  <div>
                    <span className="text-text-subtle">Year: </span>
                    <span className="text-text-default">
                      {vehicleData.year}
                    </span>
                  </div>
                  <div>
                    <span className="text-text-subtle">Paint code VO: </span>
                    <span className="text-text-default">
                      {vehicleData.paintCodeVO}
                    </span>
                  </div>
                  <div>
                    <span className="text-text-subtle">Interior trim: </span>
                    <span className="text-text-default">
                      {vehicleData.interiorTrim}
                    </span>
                  </div>
                  <div>
                    <span className="text-text-subtle">Interior color: </span>
                    <span className="text-text-default">
                      {vehicleData.interiorColor}
                    </span>
                  </div>
                </div>
              </div>

              {/* Minor features */}
              <div className="bg-white border border-gray-border rounded-lg p-6">
                <h4 className="text-lg font-semibold text-text-default mb-4">
                  Minor features
                </h4>
                <div className="space-y-2">
                  {vehicleData.minorFeatures.map((feature, index) => (
                    <div key={index} className="text-base text-text-default">
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "ORDER_INFO" && (
            <div className="py-8 text-center text-text-subtle">
              <p>Order information will be displayed here</p>
            </div>
          )}

          {activeTab === "PHOTOS_NOTES" && (
            <div className="py-8 text-center text-text-subtle">
              <p>Photos and notes will be displayed here</p>
            </div>
          )}

          {activeTab === "EVENT_LOG" && (
            <div className="py-8 text-center text-text-subtle">
              <p>Event log will be displayed here</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-gray-border px-6 py-4">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-navy text-white rounded hover:bg-navy-light transition-colors font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
