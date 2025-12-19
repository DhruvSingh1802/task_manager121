// import React, { useState } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import { useSocket } from '../context/SocketContext';
// import { Bell, Menu, X, LogOut, User, LayoutDashboard, CheckSquare } from 'lucide-react';

// interface LayoutProps {
//   children: React.ReactNode;
// }

// export const Layout: React.FC<LayoutProps> = ({ children }) => {
//   const { user, logout } = useAuth();
//   const { notifications } = useSocket();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [notificationsOpen, setNotificationsOpen] = useState(false);

//   const handleLogout = async () => {
//     await logout();
//     navigate('/login');
//   };

//   const unreadCount = notifications.filter((n) => !n.read).length;

//   const navigation = [
//     { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
//     { name: 'Tasks', href: '/tasks', icon: CheckSquare },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Navigation */}
//       <nav className="bg-white shadow-sm border-b">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between h-16">
//             <div className="flex">
//               {/* Logo */}
//               <div className="flex-shrink-0 flex items-center">
//                 <Link to="/dashboard" className="text-xl font-bold text-indigo-600">
//                   TaskManager
//                 </Link>
//               </div>

//               {/* Desktop Navigation */}
//               <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
//                 {navigation.map((item) => {
//                   const Icon = item.icon;
//                   const isActive = location.pathname === item.href;
//                   return (
//                     <Link
//                       key={item.name}
//                       to={item.href}
//                       className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
//                         isActive
//                           ? 'border-indigo-500 text-gray-900'
//                           : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
//                       }`}
//                       data-testid={`nav-${item.name.toLowerCase()}`}
//                     >
//                       <Icon className="w-4 h-4 mr-2" />
//                       {item.name}
//                     </Link>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Right side */}
//             <div className="flex items-center space-x-4">
//               {/* Notifications */}
//               <div className="relative">
//                 <button
//                   onClick={() => setNotificationsOpen(!notificationsOpen)}
//                   className="p-2 text-gray-600 hover:text-gray-900 relative"
//                   data-testid="notifications-button"
//                 >
//                   <Bell className="w-5 h-5" />
//                   {unreadCount > 0 && (
//                     <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
//                       {unreadCount}
//                     </span>
//                   )}
//                 </button>

//                 {/* Notifications Dropdown */}
//                 {notificationsOpen && (
//                   <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border z-50">
//                     <div className="p-4 border-b">
//                       <h3 className="text-sm font-semibold">Notifications</h3>
//                     </div>
//                     <div className="max-h-96 overflow-y-auto">
//                       {notifications.length === 0 ? (
//                         <div className="p-4 text-center text-gray-500 text-sm">
//                           No notifications
//                         </div>
//                       ) : (
//                         notifications.slice(0, 10).map((notification) => (
//                           <div
//                             key={notification.id}
//                             className={`p-4 border-b hover:bg-gray-50 cursor-pointer ${
//                               !notification.read ? 'bg-blue-50' : ''
//                             }`}
//                             onClick={() => {
//                               if (notification.taskId) {
//                                 navigate(`/tasks`);
//                                 setNotificationsOpen(false);
//                               }
//                             }}
//                           >
//                             <p className="text-sm text-gray-900">{notification.message}</p>
//                             <p className="text-xs text-gray-500 mt-1">
//                               {new Date(notification.timestamp).toLocaleString()}
//                             </p>
//                           </div>
//                         ))
//                       )}
//                     </div>
//                   </div>
//                 )}
//               </div>

//               {/* User Menu */}
//               <div className="hidden sm:flex sm:items-center sm:space-x-2">
//                 <Link
//                   to="/profile"
//                   className="p-2 text-gray-600 hover:text-gray-900"
//                   data-testid="profile-link"
//                 >
//                   <User className="w-5 h-5" />
//                 </Link>
//                 <button
//                   onClick={handleLogout}
//                   className="p-2 text-gray-600 hover:text-gray-900"
//                   data-testid="logout-button"
//                 >
//                   <LogOut className="w-5 h-5" />
//                 </button>
//                 <span className="text-sm text-gray-700">{user?.name}</span>
//               </div>

//               {/* Mobile menu button */}
//               <button
//                 onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//                 className="sm:hidden p-2 text-gray-600"
//                 data-testid="mobile-menu-button"
//               >
//                 {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Mobile menu */}
//         {mobileMenuOpen && (
//           <div className="sm:hidden border-t">
//             <div className="pt-2 pb-3 space-y-1">
//               {navigation.map((item) => {
//                 const Icon = item.icon;
//                 const isActive = location.pathname === item.href;
//                 return (
//                   <Link
//                     key={item.name}
//                     to={item.href}
//                     className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
//                       isActive
//                         ? 'bg-indigo-50 border-indigo-500 text-indigo-700'
//                         : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800'
//                     }`}
//                     onClick={() => setMobileMenuOpen(false)}
//                   >
//                     <div className="flex items-center">
//                       <Icon className="w-4 h-4 mr-3" />
//                       {item.name}
//                     </div>
//                   </Link>
//                 );
//               })}
//               <Link
//                 to="/profile"
//                 className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800"
//                 onClick={() => setMobileMenuOpen(false)}
//               >
//                 <div className="flex items-center">
//                   <User className="w-4 h-4 mr-3" />
//                   Profile
//                 </div>
//               </Link>
//               <button
//                 onClick={handleLogout}
//                 className="w-full text-left block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800"
//               >
//                 <div className="flex items-center">
//                   <LogOut className="w-4 h-4 mr-3" />
//                   Logout
//                 </div>
//               </button>
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* Main Content */}
//       <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
//         <div className="px-4 sm:px-0">{children}</div>
//       </main>
//     </div>
//   );
// };
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { Bell, Menu, X, LogOut, User, LayoutDashboard, CheckSquare } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const { notifications } = useSocket();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Tasks', href: '/tasks', icon: CheckSquare },
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="bg-neutral-900 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              {/* Logo */}
              <div className="flex-shrink-0 flex items-center">
                <Link to="/dashboard" className="text-xl font-bold text-indigo-400">
                  TaskManager
                </Link>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                        isActive
                          ? 'border-indigo-400 text-white'
                          : 'border-transparent text-gray-300 hover:border-gray-600 hover:text-white'
                      }`}
                      data-testid={`nav-${item.name.toLowerCase()}`}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  className="p-2 text-gray-300 hover:text-white relative"
                  data-testid="notifications-button"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* Notifications Dropdown */}
                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-neutral-900 rounded-lg shadow-lg border border-neutral-700 z-50">
                    <div className="p-4 border-b border-neutral-700">
                      <h3 className="text-sm font-semibold text-white">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-4 text-center text-gray-400 text-sm">
                          No notifications
                        </div>
                      ) : (
                        notifications.slice(0, 10).map((notification) => (
                          <div
                            key={notification.id}
                            className={`p-4 border-b border-neutral-800 hover:bg-neutral-800 cursor-pointer ${
                              !notification.read ? 'bg-blue-950' : ''
                            }`}
                            onClick={() => {
                              if (notification.taskId) {
                                navigate(`/tasks`);
                                setNotificationsOpen(false);
                              }
                            }}
                          >
                            <p className="text-sm text-white">{notification.message}</p>
                            <p className="text-xs text-gray-400 mt-1">
                              {new Date(notification.timestamp).toLocaleString()}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* User Menu */}
              <div className="hidden sm:flex sm:items-center sm:space-x-2">
                <Link
                  to="/profile"
                  className="p-2 text-gray-300 hover:text-white"
                  data-testid="profile-link"
                >
                  <User className="w-5 h-5" />
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 text-gray-300 hover:text-white"
                  data-testid="logout-button"
                >
                  <LogOut className="w-5 h-5" />
                </button>
                <span className="text-sm text-gray-300">{user?.name}</span>
              </div>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="sm:hidden p-2 text-gray-300"
                data-testid="mobile-menu-button"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-neutral-800 bg-neutral-950">
            <div className="pt-2 pb-3 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${
                      isActive
                        ? 'bg-indigo-950 border-indigo-500 text-indigo-300'
                        : 'border-transparent text-gray-300 hover:bg-neutral-900 hover:border-neutral-700 hover:text-white'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <div className="flex items-center">
                      <Icon className="w-4 h-4 mr-3" />
                      {item.name}
                    </div>
                  </Link>
                );
              })}
              <Link
                to="/profile"
                className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-300 hover:bg-neutral-900 hover:border-neutral-700 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                <div className="flex items-center">
                  <User className="w-4 h-4 mr-3" />
                  Profile
                </div>
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-300 hover:bg-neutral-900 hover:border-neutral-700 hover:text-white"
              >
                <div className="flex items-center">
                  <LogOut className="w-4 h-4 mr-3" />
                  Logout
                </div>
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 sm:px-0">{children}</div>
      </main>
    </div>
  );
};
