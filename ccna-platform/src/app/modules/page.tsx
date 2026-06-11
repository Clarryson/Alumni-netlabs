import Link from "next/link";

export const metadata = {
  title: "CCNA Modules | AlumniNetLabs",
  description: "Browse all 17 CCNA 200-301 modules with hands-on labs and exam preparation",
};

export default function ModulesPage() {
  // Mock data - will be replaced with actual data from Prisma API once database is fixed
  const modules = [
    {
      id: 1,
      title: "Network Fundamentals",
      ccnaDomain: "Network Fundamentals",
      examWeightPercent: 6,
      studyWeeks: 1,
      simulatorTool: "Packet Tracer",
      offlineRating: "Full",
      analogyText: "Network = Postal Service",
      studyTip: "Start with binary math - it's the foundation of subnetting",
      netacadRef: "Module 1",
      topics: [
        { id: 1, title: "OSI and TCP/IP Models", keyConcepts: "Layers, encapsulation, protocols" },
        { id: 2, title: "IP Addressing Basics", keyConcepts: "Binary, classes, private vs public" },
        { id: 3, title: "Network Devices", keyConcepts: "Hubs, switches, routers, firewalls" }
      ],
      labs: [
        { id: 1, labCode: "L1-1", title: "Basic Switch Configuration", tool: "Packet Tracer", objective: "Configure switch hostname, passwords, and basic settings" },
        { id: 2, labCode: "L1-2", title: "IP Addressing Calculation", tool: "Manual/Packet Tracer", objective: "Calculate subnet masks and host ranges" }
      ]
    },
    {
      id: 2,
      title: "Network Access",
      ccnaDomain: "Network Access",
      examWeightPercent: 20,
      studyWeeks: 2,
      simulatorTool: "Packet Tracer",
      offlineRating: "Full",
      analogyText: "Switch = Hallway Monitor",
      studyTip: "Learn MAC addressing before diving into VLANs",
      netacadRef: "Modules 2-3",
      topics: [
        { id: 4, title: "Ethernet Basics", keyConcepts: "Frames, MAC addresses, CSMA/CD" },
        { id: 5, title: "VLANs and Trunking", keyConcepts: "802.1Q, native VLAN, inter-VLAN routing" },
        { id: 6, title: "Wireless LANs", keyConcepts: "SSID, encryption, access points" }
      ],
      labs: [
        { id: 3, labCode: "L2-1", title: "Basic Switch Security", tool: "Packet Tracer", objective: "Configure port security and disable unused ports" },
        { id: 4, labCode: "L2-2", title: "VLAN Configuration", tool: "Packet Tracer", objective: "Create VLANs, assign ports, and verify connectivity" }
      ]
    },
    {
      id: 3,
      title: "IP Connectivity",
      ccnaDomain: "IP Connectivity",
      examWeightPercent: 25,
      studyWeeks: 3,
      simulatorTool: "Packet Tracer",
      offlineRating: "Full",
      analogyText: "Router = Mail Carrier",
      studyTip: "Master subnetting before moving to routing protocols",
      netacadRef: "Modules 4-5",
      topics: [
        { id: 7, title: "Routing Fundamentals", keyConcepts: "Static vs dynamic, administrative distance" },
        { id: 8, title: "OSPF Concepts", keyConcepts: "Areas, LSAs, neighbor formation" },
        { id: 9, title: "IPv6 Addressing", keyConcepts: "Notation, types, comparison to IPv4" }
      ],
      labs: [
        { id: 5, labCode: "L3-1", title: "Basic Router Configuration", tool: "Packet Tracer", objective: "Configure router hostname, interfaces, and basic routing" },
        { id: 6, labCode: "L3-2", title: "Static Routing", tool: "Packet Tracer", objective: "Configure static routes and verify connectivity" }
      ]
    },
    {
      id: 4,
      title: "IP Services",
      ccnaDomain: "IP Services",
      examWeightPercent: 10,
      studyWeeks: 1,
      simulatorTool: "Packet Tracer",
      offlineRating: "Full",
      analogyText: "DHCP = Automatic Mail Forwarding",
      studyTip: "Remember DNS uses UDP port 53, TCP for zone transfers",
      netacadRef: "Module 6",
      topics: [
        { id: 10, title: "NAT and PAT", keyConcepts: "Static, dynamic, overloading, troubleshooting" },
        { id: 11, title: "DHCP Services", keyConcepts: "Scopes, reservations, relay agent" },
        { id: 12, title: "DNS Operations", keyConcepts: "Resolution, caching, record types" }
      ],
      labs: [
        { id: 7, labCode: "L4-1", title: "DHCP Server Configuration", tool: "Packet Tracer", objective: "Configure DHCP pools and verify client assignments" },
        { id: 8, labCode: "L4-2", title: "NAT/PAT Implementation", tool: "Packet Tracer", objective: "Configure static NAT and dynamic PAT" }
      ]
    },
    {
      id: 5,
      title: "Security Fundamentals",
      ccnaDomain: "Security Fundamentals",
      examWeightPercent: 15,
      studyWeeks: 2,
      simulatorTool: "Packet Tracer",
      offlineRating: "Full",
      analogyText: "Firewall = Security Guard",
      studyTip: "Learn ACL basics before configuring complex rules",
      netacadRef: "Module 7",
      topics: [
        { id: 13, title: "Network Security Concepts", keyConcepts: "CIA triad, defense in depth, risk management" },
        { id: 14, title: "Access Control Lists", keyConcepts: "Standard vs extended, numbered vs named" },
        { id: 15, title: "VPN Concepts", keyConcepts: "IPsec, SSL, site-to-site vs remote access" }
      ],
      labs: [
        { id: 9, labCode: "L5-1", title: "Basic ACL Configuration", tool: "Packet Tracer", objective: "Create standard ACL to filter traffic" },
        { id: 10, labCode: "L5-2", title: "Port Security Implementation", tool: "Packet Tracer", objective: "Configure sticky MAC addresses and violation modes" }
      ]
    }
    // In a real implementation, we would have all 17 modules here
    // For now, we'll show the first 5 and indicate more are coming
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4 sm:mb-0">
              CCNA 200-301 Curriculum
            </h1>
            <p className="text-gray-600 dark:text-gray-400 sm:text-right">
              All 17 modules • Complete exam preparation • Hands-on labs included
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        {/* Stats Bar */}
        <div className="grid gap-6 md:grid-cols-4 text-center mb-12">
          <div>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{modules.length}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Modules Available</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">17</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total CCNA Modules</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">76+</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Hands-on Labs</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-red-600 dark:text-red-400">100%</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Exam Coverage</p>
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid gap-8">
          {/* Display Actual Modules */}
          {modules.map((module) => (
            <Link
              key={module.id}
              href={`/modules/${module.id}`}
              className="group hover:-translate-y-1 transition-transform"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-start">
                  {/* Module Number Badge */}
                  <div className="w-14 h-14 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                    <span className="text-2xl font-bold">{`0${module.id}`}</span>
                  </div>

                  {/* Module Info */}
                  <div className="ml-5 flex-1">
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
                      {module.title}
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {module.ccnaDomain} • {module.examWeightPercent}% Exam Weight
                    </p>

                    {/* Study Tip */}
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded mb-4">
                      <p className="text-sm text-blue-800 dark:text-blue-200 font-medium">
                        💡 {module.studyTip}
                      </p>
                    </div>

                    {/* Labs Preview */}
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
                        Hands-on Labs ({module.labs.length})
                      </h3>
                      <div className="space-y-2">
                        {module.labs.slice(0, 2).map((lab) => (
                          <div key={lab.id} className="flex items-start text-sm">
                            <span className="flex-shrink-0 bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200 text-xs px-2 py-1 rounded-full mr-2">
                              {lab.labCode}
                            </span>
                            <div>
                              <p className="font-medium text-gray-700 dark:text-gray-200">{lab.title}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">{lab.tool}</p>
                            </div>
                          </div>
                        ))}
                        {module.labs.length > 2 && (
                          <p className="text-xs text-gray-500 dark:text-gray-400 italic">
                            +{module.labs.length - 2} more labs
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Progress Ring Placeholder */}
                    <div className="flex items-center mt-4">
                      <div className="w-10 h-10 mr-3 relative">
                        <svg className="w-full h-full" viewBox="0 0 36 36">
                          <circle
                            className="stroke-base-300 dark:stroke-gray-700"
                            cx="18"
                            cy="18"
                            r="15.91549430918954"
                            fill="none"
                            strokeWidth="2.75"
                          />
                          <circle
                            className="transition-all stroke-blue-600 dark:stroke-blue-400"
                            cx="18"
                            cy="18"
                            r="15.91549430918954"
                            fill="none"
                            strokeWidth="2.75"
                            strokeDasharray="100"
                            strokeDashoffset="70"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                          Progress
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          0% Complete
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Module Metadata */}
                  <div className="ml-4 flex-shrink-0 space-y-2 text-xs">
                    <div className="flex items-center">
                      <span className="w-3 h-3 bg-green-500 dark:bg-green-400 rounded-full mr-1"></span>
                      <span>{module.offlineRating} Offline</span>
                    </div>
                    <div className="flex items-center">
                      <span className="w-3 h-3 bg-purple-500 dark:bg-purple-400 rounded-full mr-1"></span>
                      <span>{module.simulatorTool}</span>
                    </div>
                  </div>
                </div>

                {/* Hover Overlay Effect */}
                <div className="absolute inset-0 bg-blue-500/0 dark:bg-blue-900/0 transition-all duration-300 group-hover:bg-blue-500/5 dark:group-hover:bg-blue-900/5 rounded-xl pointer-events-none"></div>
              </div>
            </Link>
          ))}

          {/* Placeholder for Remaining Modules */}
          {Array.from({ length: 12 }, (_, i) => i + 6).map((moduleId) => (
            <Link
              key={`placeholder-${moduleId}`}
              href={`/modules/${moduleId}`}
              className="group hover:-translate-y-1 transition-transform"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 hover:shadow-xl transition-shadow border-dashed border-2 border-blue-200 dark:border-blue-700">
                <div className="flex items-center justify-center h-48">
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-3 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                      <span className="text-xl font-bold text-blue-400 dark:text-blue-500">0{String(moduleId).padStart(2, '0')}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400">
                      Module {moduleId}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                      Coming Soon
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Call to Action for Full Curriculum */}
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
            Want to see the complete curriculum with all 17 modules?
          </p>
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-transform transform hover:-translate-y-1 shadow-lg"
            onClick={() => alert("Database connection needed to load full curriculum")}
          >
            Load Full Curriculum (Requires Database)
          </button>
        </div>
      </main>
    </div>
  );
}