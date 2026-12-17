export const initialUsers = [
  {
    id: "usr_01",
    name: "Swarali Budruk",
    email: "budrukswarali07@gmail.com",
    role: "ADMIN",
    status: "Active",
    lastActive: "2 mins ago",
  },
  {
    id: "usr_02",
    name: "Aarav Kulkarni",
    email: "aarav.kulkarni@kavyalabs.ai",
    role: "USER",
    status: "Active",
    lastActive: "18 mins ago",
  },
  {
    id: "usr_03",
    name: "Meera Deshmukh",
    email: "meera.d@kavyalabs.ai",
    role: "VIEWER",
    status: "Active",
    lastActive: "1 hour ago",
  },
  {
    id: "usr_04",
    name: "Rohan Joshi",
    email: "rohan.joshi@kavyalabs.ai",
    role: "USER",
    status: "Suspended",
    lastActive: "3 days ago",
  },
  {
    id: "usr_05",
    name: "Ananya Patil",
    email: "ananya.patil@kavyalabs.ai",
    role: "ADMIN",
    status: "Active",
    lastActive: "42 mins ago",
  },
];

export const analyticsByRange = {
  "7D": {
    kpis: [
      { label: "Total Users", value: "1,284", change: "+8.2%" },
      { label: "Active Workflows", value: "342", change: "+14.1%" },
      { label: "Avg. Latency", value: "184 ms", change: "-12.0%" },
      { label: "Success Rate", value: "99.4%", change: "+0.3%" },
    ],
    series: [
      { label: "Mon", value: 48 },
      { label: "Tue", value: 62 },
      { label: "Wed", value: 55 },
      { label: "Thu", value: 78 },
      { label: "Fri", value: 84 },
      { label: "Sat", value: 67 },
      { label: "Sun", value: 73 },
    ],
  },
  "30D": {
    kpis: [
      { label: "Total Users", value: "1,284", change: "+24.6%" },
      { label: "Active Workflows", value: "1,410", change: "+19.3%" },
      { label: "Avg. Latency", value: "196 ms", change: "-8.4%" },
      { label: "Success Rate", value: "99.1%", change: "+0.5%" },
    ],
    series: [
      { label: "Wk 1", value: 52 },
      { label: "Wk 2", value: 68 },
      { label: "Wk 3", value: 79 },
      { label: "Wk 4", value: 92 },
    ],
  },
  "90D": {
    kpis: [
      { label: "Total Users", value: "1,284", change: "+61.0%" },
      { label: "Active Workflows", value: "4,280", change: "+43.2%" },
      { label: "Avg. Latency", value: "212 ms", change: "-15.8%" },
      { label: "Success Rate", value: "98.9%", change: "+1.1%" },
    ],
    series: [
      { label: "Oct", value: 58 },
      { label: "Nov", value: 74 },
      { label: "Dec", value: 94 },
    ],
  },
};
