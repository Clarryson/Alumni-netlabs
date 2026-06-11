import Link from "next/link";
import { useParams } from "next/navigation";

export const generateMetadata = async ({ params }: { params: { id: string } }) => {
  const moduleId = parseInt(params.id);
  const moduleNames: Record<number, string> = {
    1: "Network Fundamentals",
    2: "Network Access",
    3: "IP Connectivity",
    4: "IP Services",
    5: "Security Fundamentals",
    6: "IP Connectivity (continued)",
    7: "Security Fundamentals (continued)",
    8: "Automation and Programmability",
    // Add more as needed
  };

  return {
    title: `Module ${moduleId}: ${moduleNames[moduleId] || "CCNA Module"} | AlumniNetLabs`,
    description: `Study Module ${moduleId} of the CCNA 200-301 curriculum with hands-on labs and exam preparation`,
  };
};

export default function ModuleDetailPage() {
  const { id } = useParams();
  const moduleId = parseInt(id);

  // Mock module data - in reality this would come from API/database
  const modulesData: Record<number, any> = {
    1: {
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
        {
          id: 1,
          title: "OSI and TCP/IP Models",
          keyConcepts: "7 layers vs 4 layers, encapsulation, PDUs, common protocols at each layer",
          resources: "NetAcad Module 1 • YouTube: 'OSI Model Explained' • OCG Chapter 1",
          examTopicRef: "1.1"
        },
        {
          id: 2,
          title: "IP Addressing Basics",
          keyConcepts: "Binary numbering, IP classes, public vs private addresses, subnet masks",
          resources: "NetAcad Module 2 • YouTube: 'Subnetting Made Easy' • OCG Chapter 2",
          examTopicRef: "1.2"
        },
        {
          id: 3,
          title: "Network Devices and Their Functions",
          keyConcepts: "Hubs (Layer 1), Switches (Layer 2), Routers (Layer 3), Firewalls",
          resources: "NetAcad Module 3 • YouTube: 'Network Devices Explained' • OCG Chapter 3",
          examTopicRef: "1.3"
        }
      ],
      labs: [
        {
          id: 1,
          labCode: "L1-1",
          title: "Basic Switch Configuration",
          tool: "Packet Tracer",
          objective: "Configure switch hostname, passwords, enable interfaces, and save configuration",
          source: "Packet Tracer",
          cliCommandsFocus: "hostname\nenable secret\nline console 0\npassword\nline vty 0 15\nlogin\ninterface range fa0/1 - 24\nshutdown\nno shutdown\nend\nwrite memory",
          offlineCapable: true
        },
        {
          id: 2,
          labCode: "L1-2",
          title: "IP Addressing and Subnetting",
          tool: "Manual Calculation/Packet Tracer",
          objective: "Calculate subnet masks, network addresses, broadcast addresses, and host ranges",
          source: "Manual/Packet Tracer",
          cliCommandsFocus: "# Manual calculation - no CLI commands needed\n# Example: 192.168.10.0/24\n# Network: 192.168.10.0\n# First Host: 192.168.10.1\n# Last Host: 192.168.10.254\n# Broadcast: 192.168.10.255",
          offlineCapable: true
        },
        {
          id: 3,
          labCode: "L1-3",
          title: "Network Topology Creation",
          tool: "Packet Tracer",
          objective: "Create a network topology with PCs, switches, and routers",
          source: "Packet Tracer",
          cliCommandsFocus: "# Topology creation in Packet Tracer GUI\n# No CLI commands needed for drag-and-drop interface",
          offlineCapable: true
        }
      ]
    },
    2: {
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
        {
          id: 4,
          title: "Ethernet Fundamentals",
          keyConcepts: "MAC addresses, frame format, CSMA/CD, duplex modes",
          resources: "NetAcad Module 4 • YouTube: 'Ethernet Explained' • OCG Chapter 4",
          examTopicRef: "2.1"
        },
        {
          id: 5,
          title: "VLANs and Trunking",
          keyConcepts: "802.1Q tagging, native VLAN, inter-VLAN routing, VTP",
          resources: "NetAcad Module 5 • YouTube: 'VLANs Made Easy' • OCG Chapter 5",
          examTopicRef: "2.2"
        },
        {
          id: 6,
          title: "Wireless LANs",
          keyConcepts: "SSID, BSSID, encryption types (WEP/WPA/WPA2), channels",
          resources: "NetAcad Module 6 • YouTube: 'WiFi Basics' • OCG Chapter 6",
          examTopicRef: "2.3"
        }
      ],
      labs: [
        {
          id: 4,
          labCode: "L2-1",
          title: "Basic Switch Security Configuration",
          tool: "Packet Tracer",
          objective: "Secure switch access with passwords, disable unused ports, and configure port security",
          source: "Packet Tracer",
          cliCommandsFocus: "hostname\nenable secret\nno ip http server\nip http secure-server\nline console 0\npassword\nlogin\nline vty 0 15\npassword\nlogin\ntransport input ssh\ninterface range fa0/1 - 24\nshutdown\ninterface fa0/1\nswitchport mode access\nswitchport port-security\nswitchport port-security maximum 2\nswitchport port-security mac-address sticky\nswitchport port-security violation shutdown\nend\nwrite memory",
          offlineCapable: true
        },
        {
          id: 5,
          labCode: "L2-2",
          title: "VLAN Creation and Assignment",
          tool: "Packet Tracer",
          objective: "Create VLANs, assign switchports to VLANs, and verify VLAN configuration",
          source: "Packet Tracer",
          cliCommandsFocus: "vlan 10\nname SALES\nvlan 20\nname ENGINEERING\ninterface range fa0/1 - 8\nswitchport mode access\nswitchport access vlan 10\ninterface range fa0/9 - 16\nswitchport mode access\nswitchport access vlan 20\ninterface fa0/24\nswitchport mode trunk\nswitchport trunk allowed vlan 10,20\nswitchport trunk native vlan 99\nend\nwrite memory",
          offlineCapable: true
        },
        {
          id: 6,
          labCode: "L2-3",
          title: "Inter-VLAN Routing with Router on a Stick",
          tool: "Packet Tracer",
          objective: "Configure inter-VLAN routing using a router interface with subinterfaces",
          source: "Packet Tracer",
          cliCommandsFocus: "interface fa0/0\nno shutdown\ninterface fa0/0.10\nencapsulation dot1q 10\nip address 192.168.10.1 255.255.255.0\ninterface fa0/0.20\nencapsulation dot1q 20\nip address 192.168.20.1 255.255.255.0\nend\nwrite memory",
          offlineCapable: true
        }
      ]
    }
    // In a full implementation, we would have data for all 17 modules
  };

  const module = modulesData[moduleId] || {
    id: moduleId,
    title: `Module ${moduleId}`,
    ccnaDomain: "To be announced",
    examWeightPercent: 0,
    studyWeeks: 0,
    simulatorTool: "TBD",
    offlineRating: "TBD",
    analogyText: "Coming soon...",
    studyTip: "Check back for updates",
    netacadRef: "TBD",
    topics: [],
    labs: []
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Breadcrumbs and Navigation */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-6 py-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
              ← AlumniNetLabs Home
            </Link>
            <div className="flex sm:hidden mt-2">
              <Link href="/modules" className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-500 dark:hover:text-gray-300">
                All Modules →
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Module Header */}
      <section className="bg-white dark:bg-gray-800">
        <div className="container mx-auto px-6 py-12">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-blue-600 dark:bg-blue-500 rounded-full flex items-center justify-center text-white mb-4">
                <span className="text-3xl font-bold">0{String(moduleId).padStart(2, '0')}</span>
              </div>
              <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">
                Module {moduleId}: {module.title}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
                {module.ccnaDomain} • {module.examWeightPercent}% Exam Weight
              </p>
            </div>

            <div className="hidden sm:block sm:flex-1 sm:flex-col sm:items-end sm:text-right mt-6 sm:mt-0">
              <div className="space-x-4">
                <span className="inline-flex items-center px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs rounded-full">
                  ● {module.offlineRating} Offline
                </span>
                <span className="inline-flex items-center px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-xs rounded-full">
                  ● {module.simulatorTool}
                </span>
                <span className="inline-flex items-center px-3 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs rounded-full">
                  ● {module.studyWeeks} Week(s)
                </span>
              </div>

              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="text-sm text-blue-800 dark:text-blue-200 font-medium">
                  💡 {module.studyTip}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Module Content Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <div className="space-y-8">
            {/* Analogy Section */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
                Zero-Jargon Analogy
              </p>
              <div className="border-l-4 border-purple-500 dark:border-purple-400 pl-4 italic text-lg">
                "{module.analogyText}"
              </div>
              <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                This analogy helps you understand complex networking concepts using everyday objects and scenarios.
              </p>
            </div>

            {/* Topics Accordion */}
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
                Topics Covered
              </p>
              <div className="space-y-2">
                {module.topics.map((topic) => (
                  <div key={topic.id} className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-gray-700 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors" onClick={() => {}}>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 dark:text-gray-100">{topic.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{topic.examTopicRef}</p>
                      </div>
                      <div className="w-8 h-8 flex items-center justify-center transition-transform duration-200">
                        <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLineJoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                        </svg>
                      </div>
                    </div>
                    <div className="hidden px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                      <p><strong>Key Concepts:</strong> {topic.keyConcepts}</p>
                      <p><strong>Resources:</strong> {topic.resources}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Labs Checklist */}
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
                Hands-on Labs ({module.labs.length} Total)
              </p>
              <div className="space-y-3">
                {module.labs.map((lab) => (
                  <div key={lab.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 w-10 h-10 bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200 text-xs flex-items-center justify-center rounded-full mr-3">
                        {lab.labCode}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 dark:text-gray-100">{lab.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {lab.objective}
                        </p>

                        {/* Lab Meta Info */}
                        <div className="mt-2 flex flex-wrap gap-2 text-xs">
                          <span className="inline-flex items-center px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                            {lab.tool}
                          </span>
                          <span className={lab.offlineCapable ?
                            "inline-flex items-center px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full" :
                            "inline-flex items-center px-2 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-full"
                          }>
                            {lab.offlineCapable ? "Offline Capable" : "Requires Online"}
                          </span>
                          <span className="inline-flex items-center px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
                            Source: {lab.source}
                          </span>
                        </div>

                        {/* CLI Commands */}
                        <div className="mt-3">
                          <p className="text-sm font-medium text-gray-800 dark:text-gray-100 mb-1">
                            CLI Commands Focus:
                          </p>
                          <pre className="bg-gray-50 dark:bg-gray-700 p-3 rounded overflow-x-auto text-xs font-mono">
                            {lab.cliCommandsFocus}
                          </pre>
                        </div>

                        {/* Completion Checkbox (would be connected to user progress in real implementation) */}
                        <div className="mt-3 flex items-start">
                          <div className="flex-shrink-0 mr-3">
                            <input
                              type="checkbox"
                              id={`lab-${lab.id}`}
                              className="h-4 w-4 text-blue-600 dark:text-blue-400 focus:ring-blue-500 dark:focus:ring-blue-300"
                              defaultChecked={false}
                            />
                          </div>
                          <div>
                            <label htmlFor={`lab-${lab.id}`} className="text-sm text-gray-700 dark:text-gray-300">
                              Mark lab as complete
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Module Completion Button */}
              <div className="mt-6">
                <button
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-transform transform hover:-translate-y-1 shadow-lg"
                  onClick={() => alert("Mark module complete functionality requires user authentication and database connection")}
                >
                  Mark Module Complete (+50 XP)
                </button>
              </div>
            </div>

            {/* Study Tip Callout */}
            <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border-l-4 border-blue-500 dark:border-blue-400">
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                💡 {module.studyTip}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation between modules */}
      <section className="bg-white dark:bg-gray-800">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <Link
              href={`/modules/${Math.max(1, moduleId - 1)}`}
              className="flex items-center text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
            >
              {moduleId > 1 && (
                <>
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLineJoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
                  </svg>
                  Previous Module
                </>
              )}
              {moduleId === 1 && (
                <>
                  <svg className="w-4 h-4 mr-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLineJoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
                  </svg>
                  Previous Module
                </>
              )}
            </Link>

            <span className="hidden sm:inline-flex sm:items-center sm:justify-center sm:flex-1">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Module {moduleId} of 17
              </span>
            </span>

            <Link
              href={`/modules/${Math.min(17, moduleId + 1)}`}
              className="flex items-center text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
            >
              Next Module
              {moduleId < 17 && (
                <>
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLineJoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                  </svg>
                </>
              )}
              {moduleId === 17 && (
                <>
                  <svg className="w-4 h-4 ml-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLineJoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                  </svg>
                  Next Module
                </>
              )}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}