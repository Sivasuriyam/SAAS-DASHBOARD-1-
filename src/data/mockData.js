// Central mock data for the dashboard. In a real app this would come from an API.

// Realistic photo-style avatars (Pravatar serves real headshot photography),
// matching the look of the original design's profile pictures. Falls back to
// initials automatically via the Avatar component if the image can't load.
const avatar = (seed) => `https://i.pravatar.cc/150?u=${encodeURIComponent(seed)}`;

export const currentUser = {
  name: "Easin Arafat",
  role: "Free Account",
  avatar: avatar("easin-arafat-profile"),
};

export const statCards = [
  { id: "save", label: "Save Products", value: "178+", icon: "Heart", tint: "info" },
  { id: "stock", label: "Stock Products", value: "20+", icon: "Wallet", tint: "accentYellow" },
  { id: "sales", label: "Sales Products", value: "190+", icon: "Bag", tint: "accentOrange" },
  { id: "jobs", label: "Job Application", value: "12+", icon: "Briefcase", tint: "accentPurple" },
];

export const reportsSeries = [
  { time: "10am", value: 42 }, { time: "11am", value: 63 }, { time: "12am", value: 38 },
  { time: "01am", value: 45 }, { time: "02am", value: 60 }, { time: "03am", value: 27 },
  { time: "04am", value: 41 }, { time: "05am", value: 38 }, { time: "06am", value: 74 },
  { time: "07am", value: 66 }, { time: "08am", value: 80 },
];

export const analyticsBreakdown = [
  { name: "Sale", value: 45, color: "#5B93FF" },
  { name: "Distribute", value: 30, color: "#FFC632" },
  { name: "Return", value: 25, color: "#FF8F6B" },
];

export const recentOrders = [
  { id: "#876364", product: "Camera Lens", price: 178, orders: 325, total: 146660, tint: "info" },
  { id: "#876368", product: "Black Sleep Dress", price: 14, orders: 53, total: 46660, tint: "danger" },
  { id: "#876412", product: "Argan Oil", price: 21, orders: 78, total: 346676, tint: "accentYellow" },
  { id: "#876621", product: "EAU DE Parfum", price: 32, orders: 98, total: 346981, tint: "accentOrange" },
  { id: "#876733", product: "Wireless Mouse", price: 24, orders: 142, total: 226880, tint: "info" },
];

export const topSellingProducts = [
  { id: 1, name: "NIKE Shoes Black Pattern", price: 87, rating: 4, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80" },
  { id: 2, name: "iPhone 12", price: 987, rating: 4, image: "https://images.unsplash.com/photo-1592286927505-1def25115481?w=200&q=80" },
  { id: 3, name: "Apple Watch Series 6", price: 399, rating: 5, image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=200&q=80" },
];

const names = [
  "John Deo", "Shelby Goode", "Robert Bacins", "John Carilo", "Adriene Watson",
  "Jhon Deo", "Mark Ruffalo", "Bethany Jackson", "Christine Huston", "Anne Jacob",
  "James Mullican", "Arrora Gaur",
];

export const customers = names.map((name, i) => ({
  id: i + 1,
  name,
  email: `${name.toLowerCase().replace(/\s/g, "")}${i}@gmail.com`,
  phone: `+3375${700000 + i * 37}`,
  gender: i % 3 === 0 ? "Female" : "Male",
  role: ["UI/UX Designer", "Frontend Developer", "Product Manager", "Marketing Lead"][i % 4],
  address: "2239 Hog Camp Road, Schaumburg",
  avatar: avatar(name, ["b6e3f4", "ffd5dc", "c0f2d8", "ffe9b8"][i % 4]),
  performance: [
    { month: "Jan", value: 40 }, { month: "Feb", value: 70 }, { month: "Mar", value: 35 },
    { month: "Apr", value: 55 }, { month: "May", value: 80 }, { month: "Jun", value: 95 },
  ],
}));

const invoiceNames = [
  "Arrora gaur", "James Mullican", "Robert Bacins", "Bethany Jackson", "Anne Jacob",
  "Bethany jackson", "James Mullican", "Jhon Deo", "Bethany jackson", "James Mullican",
];
const statuses = ["Complete", "Pending", "Cancel"];

export const invoices = invoiceNames.map((name, i) => ({
  id: `#87${6000 + i * 111}`,
  name,
  email: `${name.toLowerCase().replace(/\s/g, "")}@gmail.com`,
  date: `${(i % 28) + 1} Dec, 2020`,
  status: statuses[i % statuses.length],
  starred: i % 3 === 0,
  avatar: avatar(name, ["b6e3f4", "ffd5dc", "c0f2d8", "ffe9b8"][i % 4]),
}));

export const revenueByCategory = [
  { label: "Electronics", value: 42000 },
  { label: "Fashion", value: 28500 },
  { label: "Beauty", value: 19800 },
  { label: "Home", value: 24200 },
  { label: "Sports", value: 15600 },
  { label: "Toys", value: 11200 },
];

export const trafficSources = [
  { name: "Organic Search", value: 42, color: "#5B93FF" },
  { name: "Social Media", value: 28, color: "#FFC632" },
  { name: "Direct", value: 18, color: "#FF8F6B" },
  { name: "Referral", value: 12, color: "#ADAAFF" },
];

export const analyticsStats = [
  { id: "visitors", label: "Total Visitors", value: "24.8K", change: "+12.4%", up: true },
  { id: "conversion", label: "Conversion Rate", value: "3.42%", change: "+0.8%", up: true },
  { id: "aov", label: "Avg. Order Value", value: "$86.20", change: "-2.1%", up: false },
  { id: "bounce", label: "Bounce Rate", value: "38.6%", change: "-4.3%", up: true },
];

export const scheduleTags = [
  { id: 1, day: 2, label: "Free day", color: "bg-info" },
  { id: 2, day: 2, label: "Party Time", color: "bg-pink-500" },
  { id: 3, day: 9, label: "Team Sync", color: "bg-primary" },
  { id: 4, day: 16, label: "Victory day", color: "bg-accentOrange" },
  { id: 5, day: 21, label: "Invited by friends", color: "bg-pink-500" },
  { id: 6, day: 25, label: "Christmas Day", color: "bg-info" },
];

export const scheduleContacts = [
  { id: 1, name: "Eddie Lobanovskiy", email: "eddielobanovskiy@gmail.com" },
  { id: 2, name: "Alexey Stave", email: "alexeystave@gmail.com" },
  { id: 3, name: "Anton Tkacheve", email: "antontkacheve@gmail.com" },
].map((p) => ({ ...p, avatar: avatar(p.name, "b6e3f4") }));

export const notifications = [
  { id: 1, title: "New order received", detail: "Order #876364 just came in from Arrora Gaur.", time: "5m ago", unread: true },
  { id: 2, title: "Invoice overdue", detail: "Invoice #876123 is 3 days overdue.", time: "1h ago", unread: true },
  { id: 3, title: "Product back in stock", detail: "iPhone 12 is back in stock.", time: "3h ago", unread: false },
  { id: 4, title: "New customer", detail: "Shelby Goode just signed up.", time: "1d ago", unread: false },
];

export const messages = [
  { id: 1, name: "Eddie Lobanovskiy", preview: "Sounds good, I'll send the files over.", time: "09:41", unread: 2 },
  { id: 2, name: "Alexey Stave", preview: "Can we push the meeting to 3pm?", time: "08:15", unread: 0 },
  { id: 3, name: "Anton Tkacheve", preview: "Thanks for the update!", time: "Yesterday", unread: 0 },
];
