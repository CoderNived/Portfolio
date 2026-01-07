export default function Tabs() {
  const tabs = [
    { name: "Overview", id: "overview" },
    { name: "Projects", id: "projects" },
    { name: "Experience", id: "experience" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <div className="sticky top-0 z-50 bg-black/80 backdrop-blur border-b border-green-500">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex gap-6 py-4 overflow-x-auto">

          {tabs.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              className="px-4 py-2 rounded-lg text-sm font-medium
              text-green-400 border border-transparent
              hover:border-green-500 hover:bg-green-500/10
              transition whitespace-nowrap"
            >
              {tab.name}
            </a>
          ))}

        </div>
      </div>
    </div>
  );
}
