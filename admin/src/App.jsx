import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { FiHome, FiBox, FiUsers, FiShoppingCart, FiSettings, FiLogOut } from 'react-icons/fi';
import Login from './pages/Login';

const Sidebar = () => (
  <div className="w-64 bg-[#1E2A78] text-white min-h-screen p-6 fixed left-0 top-0">
    <div className="flex items-center gap-2 text-2xl font-poppins font-bold tracking-wider mb-12">
      <span className="text-[#00C8FF]">SPARE</span>.IN
      <span className="text-xs bg-[#00C8FF] text-white px-2 py-0.5 rounded-full ml-1">ADMIN</span>
    </div>
    
    <nav className="space-y-2">
      <Link to="/" className="flex items-center gap-3 px-4 py-3 bg-[#00C8FF] text-white rounded-lg font-medium shadow-[0_0_15px_rgba(0,200,255,0.4)]">
        <FiHome /> Dashboard
      </Link>
      <Link to="#" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-white/10 hover:text-white rounded-lg transition-colors font-medium">
        <FiBox /> Products
      </Link>
      <Link to="#" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-white/10 hover:text-white rounded-lg transition-colors font-medium">
        <FiShoppingCart /> Orders
      </Link>
      <Link to="#" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-white/10 hover:text-white rounded-lg transition-colors font-medium">
        <FiUsers /> Users
      </Link>
      <Link to="#" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-white/10 hover:text-white rounded-lg transition-colors font-medium">
        <FiSettings /> Settings
      </Link>
    </nav>

    <div className="absolute bottom-8 left-6 right-6">
      <button className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-white/20 text-white rounded-lg hover:bg-red-500 hover:border-red-500 transition-all font-medium">
        <FiLogOut /> Logout
      </button>
    </div>
  </div>
);

const DashboardHome = () => (
  <div className="p-8">
    <div className="flex justify-between items-center mb-8">
      <h1 className="text-3xl font-poppins font-bold text-gray-800">Overview</h1>
      <div className="flex items-center gap-4">
        <div className="bg-white px-4 py-2 rounded-lg shadow-sm text-sm font-medium">May 2026</div>
        <img src="https://i.pravatar.cc/150?img=11" alt="Admin" className="w-10 h-10 rounded-full border-2 border-[#00C8FF]" />
      </div>
    </div>

    {/* Stat Cards */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <p className="text-gray-500 text-sm font-medium mb-1">Total Revenue</p>
        <h3 className="text-3xl font-bold text-[#1E2A78]">₹12,45,000</h3>
        <p className="text-green-500 text-sm font-medium mt-2 flex items-center gap-1">↑ 14% vs last month</p>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <p className="text-gray-500 text-sm font-medium mb-1">Total Orders</p>
        <h3 className="text-3xl font-bold text-[#1E2A78]">842</h3>
        <p className="text-green-500 text-sm font-medium mt-2 flex items-center gap-1">↑ 8% vs last month</p>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <p className="text-gray-500 text-sm font-medium mb-1">Total Products</p>
        <h3 className="text-3xl font-bold text-[#1E2A78]">1,240</h3>
        <p className="text-blue-500 text-sm font-medium mt-2 flex items-center gap-1">+45 new this week</p>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <p className="text-gray-500 text-sm font-medium mb-1">Active Users</p>
        <h3 className="text-3xl font-bold text-[#1E2A78]">12.5K</h3>
        <p className="text-green-500 text-sm font-medium mt-2 flex items-center gap-1">↑ 22% vs last month</p>
      </div>
    </div>

    {/* Charts & Tables Mockup */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-96 flex flex-col items-center justify-center relative overflow-hidden">
        <h3 className="absolute top-6 left-6 font-poppins font-bold text-gray-800">Revenue Analytics</h3>
        <div className="w-full h-full flex items-end justify-between px-8 pb-8 pt-20 gap-2 opacity-80">
          {/* Mock bars */}
          {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
            <div key={i} className="w-full bg-[#1E2A78]/10 rounded-t-lg relative group">
              <div className="absolute bottom-0 w-full bg-gradient-to-t from-[#1E2A78] to-[#00C8FF] rounded-t-lg transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(0,200,255,0.6)]" style={{ height: `${h}%` }}></div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <h3 className="font-poppins font-bold text-gray-800 mb-6">Recent Orders</h3>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex justify-between items-center border-b border-gray-50 pb-4 last:border-0">
              <div>
                <p className="font-semibold text-sm text-gray-800">#SPIN-{8000+i}</p>
                <p className="text-xs text-gray-500">2 mins ago</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-[#1E2A78] text-sm">₹{1200 * i}</p>
                <span className="text-[10px] bg-yellow-100 text-yellow-800 px-2 py-1 rounded font-bold">Processing</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// Create a Layout component for the dashboard pages
const DashboardLayout = ({ children }) => (
  <div className="flex min-h-screen bg-gray-50 font-montserrat">
    <Sidebar />
    <main className="ml-64 flex-grow">
      {children}
    </main>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route 
          path="/dashboard" 
          element={
            <DashboardLayout>
              <DashboardHome />
            </DashboardLayout>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;
