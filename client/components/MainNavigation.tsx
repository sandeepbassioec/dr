export default function MainNavigation() {
  const navItems = [
    { name: "OEC Home", color: "#5EB3DF" },
    { name: "LinkIQ", color: "#367B70" },
    { name: "D2DLink", color: "#BF612B" },
    { name: "D2D Express", color: "#BF612B" },
    { name: "CollisionLink", color: "#B02B40" },
    { name: "MyPriceLink", color: "#DB4733" },
    { name: "RepairLink", color: "#7B5DCC", active: true },
    { name: "MarketplaceDirect", color: "#7B5DCC" },
    { name: "ConsumerLink", color: "#2E853F" },
    { name: "DeliverNow", color: "#2E853F" },
    { name: "Payments", color: "#2E853F" },
    { name: "PastBrokerDirect", color: "#2E853F" },
  ];

  return (
    <div className="bg-[#16233D] flex items-start overflow-x-auto">
      {navItems.map((item, index) => (
        <div key={item.name} className="flex items-start">
          {index > 0 && (
            <div className="w-px h-[35px] bg-[#6A81AC]" />
          )}
          <div
            className={`px-2 py-1 flex justify-center items-center ${
              item.active ? "bg-[#16233D]" : "bg-[#16233D]"
            }`}
            style={{
              borderBottom: `3px solid ${item.color}`,
            }}
          >
            <span className="text-white font-bold text-base whitespace-nowrap">
              {item.name}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
