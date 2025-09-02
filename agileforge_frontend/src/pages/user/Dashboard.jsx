
import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart3, 
  Users, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Building2,
  Plus,
  TrendingUp,
  Bell
} from 'lucide-react';
import Layout from '../../components/layout/Layout';
import WorkspaceSelector from '../../components/workspace/WorkspaceSelector';
import CreateWorkspaceModal from '../../components/workspace/CreateWorkspaceModal';
import { fetchUserWorkspaces, showCreateWorkspaceModal } from '../../store/slices/workspaceSlice';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const { workspaces, selectedWorkspace, dashboardMode } = useSelector((state) => state.workspace);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // Fetch user's workspaces on mount
  useEffect(() => {
    dispatch(fetchUserWorkspaces());
  }, [dispatch]);

  // Redirect to workspace dashboard if workspace is selected
  useEffect(() => {
    if (selectedWorkspace && dashboardMode === 'workspace') {
      navigate('/workspace');
    }
  }, [selectedWorkspace, dashboardMode, navigate]);

  // ?? UPDATED - Personal stats with no dummy data for pending tasks and productivity score
  const personalStats = {
    totalWorkspaces: workspaces.length,
    totalProjects: workspaces.reduce((acc, workspace) => acc + (workspace.projectsCount || 0), 0),
    pendingTasks: 0, // ?? REMOVED dummy data
    notifications: 0  // ?? REMOVED dummy data
  };

  // Recent workspaces instead of projects
  const recentWorkspaces = workspaces.slice(0, 3).map(workspace => ({
    ...workspace,
    lastAccessed: new Date(workspace.updatedAt).toLocaleDateString(),
    projectsCount: workspace.projectsCount || 0,
    membersCount: workspace.membersCount || 1
  }));

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header with Workspace Selection */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {getGreeting()}, {user?.name || 'User'}!
            </h1>
            <p className="text-gray-600">
              Welcome to your personal dashboard. Select a workspace to get started.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            {/* Workspace Selector */}
            <WorkspaceSelector />
            
            {/* Notifications */}
            <button className="relative p-2 text-gray-400 hover:text-gray-500">
              <Bell className="w-6 h-6" />
              {personalStats.notifications > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {personalStats.notifications}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Personal Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-green-600 text-sm font-medium">+12% this month</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{personalStats.totalWorkspaces}</p>
            <p className="text-gray-600 text-sm">Total Workspaces</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-green-600 text-sm font-medium">+8% this month</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{personalStats.totalProjects}</p>
            <p className="text-gray-600 text-sm">Total Projects</p>
          </div>

          {/* ?? UPDATED - Pending Tasks card with no dummy data */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-gray-500 text-sm font-medium">No data</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{personalStats.pendingTasks}</p>
            <p className="text-gray-600 text-sm">Pending Tasks</p>
          </div>

          {/* ?? UPDATED - Productivity Score card with no dummy data */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-gray-500 text-sm font-medium">No data</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">--</p>
            <p className="text-gray-600 text-sm">Productivity Score</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Workspaces instead of Projects */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Recent Workspaces</h2>
              <button 
                onClick={() => dispatch(showCreateWorkspaceModal())}
                className="text-purple-600 hover:text-purple-700 font-medium text-sm"
              >
                Create New
              </button>
            </div>
            
            {recentWorkspaces.length === 0 ? (
              <div className="text-center py-8">
                <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 mb-2">No workspaces yet</p>
                <button
                  onClick={() => dispatch(showCreateWorkspaceModal())}
                  className="text-purple-600 hover:text-purple-700 font-medium text-sm"
                >
                  Create your first workspace
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {recentWorkspaces.map((workspace) => (
                  <div key={workspace.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                          <span className="text-purple-600 font-semibold text-sm">
                            {workspace.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{workspace.name}</h3>
                          <p className="text-sm text-gray-500">{workspace.type} Workspace</p>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">
                        Last accessed: {workspace.lastAccessed}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <BarChart3 className="w-4 h-4 mr-1" />
                          <span>{workspace.projectsCount} projects</span>
                        </div>
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1" />
                          <span>{workspace.membersCount} members</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ?? UPDATED - Personal Task Summary with no dummy data */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Personal Task Summary</h2>
              <button 
                onClick={() => navigate('/tasks')}
                className="text-purple-600 hover:text-purple-700 font-medium text-sm"
              >
                View All
              </button>
            </div>
            
            {/* ?? EMPTY STATE - No dummy data as requested */}
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500 mb-2">No task data available</p>
              <p className="text-sm text-gray-400">Tasks will appear here when you start working on projects</p>
            </div>
          </div>
        </div>

        {/* Personal Quick Actions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button 
              onClick={() => dispatch(showCreateWorkspaceModal())}
              className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-purple-300 hover:border-purple-400 hover:bg-purple-50 transition-colors group"
            >
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-purple-200">
                <Plus className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-purple-600">Create Workspace</span>
            </button>

            <button 
              onClick={() => navigate('/join-workspace')}
              className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50 transition-colors group"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-blue-200">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">Join Workspace</span>
            </button>

            <button 
              onClick={() => navigate('/profile')}
              className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-green-400 hover:bg-green-50 transition-colors group"
            >
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-green-200">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-green-600">My Profile</span>
            </button>

            <button 
              onClick={() => navigate('/analytics')}
              className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-pink-400 hover:bg-pink-50 transition-colors group"
            >
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-pink-200">
                <BarChart3 className="w-6 h-6 text-pink-600" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-pink-600">Personal Analytics</span>
            </button>
          </div>
        </div>

        {/* Create Workspace Modal */}
        <CreateWorkspaceModal />
      </div>
    </Layout>
  );
};

export default Dashboard;






















// // File: src/pages/user/Dashboard.jsx  
// // ** [NOTE]: MODIFIED - Converted to User Dashboard (Pre-Workspace Selection) **
// import React, { useState, useEffect } from 'react';
// import { useSelector, useDispatch } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { 
//   BarChart3, 
//   Users, 
//   Calendar, 
//   CheckCircle2, 
//   Clock, 
//   Building2,
//   Plus,
//   TrendingUp,
//   Bell
// } from 'lucide-react';
// import Layout from '../../components/layout/Layout';
// import WorkspaceSelector from '../../components/workspace/WorkspaceSelector';
// import CreateWorkspaceModal from '../../components/workspace/CreateWorkspaceModal';
// import { fetchUserWorkspaces, showCreateWorkspaceModal } from '../../store/slices/workspaceSlice';

// const Dashboard = () => {
//   const { user } = useSelector((state) => state.auth);
//   const { workspaces, selectedWorkspace, dashboardMode } = useSelector((state) => state.workspace);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const [currentTime, setCurrentTime] = useState(new Date());

//   // Update current time every minute
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 60000);

//     return () => clearInterval(timer);
//   }, []);

//   // Fetch user's workspaces on mount
//   useEffect(() => {
//     dispatch(fetchUserWorkspaces());
//   }, [dispatch]);

//   // Redirect to workspace dashboard if workspace is selected
//   useEffect(() => {
//     if (selectedWorkspace && dashboardMode === 'workspace') {
//       navigate('/workspace');
//     }
//   }, [selectedWorkspace, dashboardMode, navigate]);

//   // ** [CHANGED]: User-level stats across ALL workspaces **
//   const personalStats = {
//     totalWorkspaces: workspaces.length,
//     totalProjects: workspaces.reduce((acc, workspace) => acc + (workspace.projectsCount || 0), 0),
//     pendingTasks: 8, // ** [TODO]: Calculate from all workspaces **
//     notifications: 3
//   };

//   // ** [CHANGED]: Recent workspaces instead of projects **
//   const recentWorkspaces = workspaces.slice(0, 3).map(workspace => ({
//     ...workspace,
//     lastAccessed: new Date(workspace.updatedAt).toLocaleDateString(),
//     projectsCount: workspace.projectsCount || 0,
//     membersCount: workspace.membersCount || 1
//   }));

//   const getGreeting = () => {
//     const hour = currentTime.getHours();
//     if (hour < 12) return "Good morning";
//     if (hour < 17) return "Good afternoon";
//     return "Good evening";
//   };

//   const getPriorityColor = (priority) => {
//     switch (priority) {
//       case 'High': return 'bg-red-100 text-red-800';
//       case 'Medium': return 'bg-yellow-100 text-yellow-800';
//       case 'Low': return 'bg-green-100 text-green-800';
//       default: return 'bg-gray-100 text-gray-800';
//     }
//   };

//   return (
//     <Layout>
//       <div className="space-y-8">
//         {/* ** [CHANGED]: Header with Workspace Selection ** */}
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">
//               {getGreeting()}, {user?.name || 'User'}!
//             </h1>
//             <p className="text-gray-600">
//               Welcome to your personal dashboard. Select a workspace to get started.
//             </p>
//           </div>
//           <div className="flex items-center space-x-4">
//             {/* Workspace Selector */}
//             <WorkspaceSelector />
            
//             {/* Notifications */}
//             <button className="relative p-2 text-gray-400 hover:text-gray-500">
//               <Bell className="w-6 h-6" />
//               {personalStats.notifications > 0 && (
//                 <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
//                   {personalStats.notifications}
//                 </span>
//               )}
//             </button>
//           </div>
//         </div>

//         {/* ** [CHANGED]: Personal Statistics Cards ** */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
//                 <Building2 className="w-6 h-6 text-purple-600" />
//               </div>
//               <span className="text-green-600 text-sm font-medium">+12% this month</span>
//             </div>
//             <p className="text-2xl font-bold text-gray-900">{personalStats.totalWorkspaces}</p>
//             <p className="text-gray-600 text-sm">Total Workspaces</p>
//           </div>

//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
//                 <BarChart3 className="w-6 h-6 text-blue-600" />
//               </div>
//               <span className="text-green-600 text-sm font-medium">+8% this month</span>
//             </div>
//             <p className="text-2xl font-bold text-gray-900">{personalStats.totalProjects}</p>
//             <p className="text-gray-600 text-sm">Total Projects</p>
//           </div>

//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
//                 <Clock className="w-6 h-6 text-orange-600" />
//               </div>
//               <span className="text-orange-600 text-sm font-medium">3 urgent</span>
//             </div>
//             <p className="text-2xl font-bold text-gray-900">{personalStats.pendingTasks}</p>
//             <p className="text-gray-600 text-sm">Pending Tasks</p>
//           </div>

//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
//                 <TrendingUp className="w-6 h-6 text-green-600" />
//               </div>
//               <span className="text-green-600 text-sm font-medium">85% this week</span>
//             </div>
//             <p className="text-2xl font-bold text-gray-900">92%</p>
//             <p className="text-gray-600 text-sm">Productivity Score</p>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* ** [CHANGED]: Recent Workspaces instead of Projects ** */}
//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center justify-between mb-6">
//               <h2 className="text-xl font-semibold text-gray-900">Recent Workspaces</h2>
//               <button 
//                 onClick={() => dispatch(showCreateWorkspaceModal())}
//                 className="text-purple-600 hover:text-purple-700 font-medium text-sm"
//               >
//                 Create New
//               </button>
//             </div>
            
//             {recentWorkspaces.length === 0 ? (
//               <div className="text-center py-8">
//                 <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
//                 <p className="text-gray-500 mb-2">No workspaces yet</p>
//                 <button
//                   onClick={() => dispatch(showCreateWorkspaceModal())}
//                   className="text-purple-600 hover:text-purple-700 font-medium text-sm"
//                 >
//                   Create your first workspace
//                 </button>
//               </div>
//             ) : (
//               <div className="space-y-4">
//                 {recentWorkspaces.map((workspace) => (
//                   <div key={workspace.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
//                     <div className="flex items-center justify-between mb-3">
//                       <div className="flex items-center">
//                         <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
//                           <span className="text-purple-600 font-semibold text-sm">
//                             {workspace.name.charAt(0).toUpperCase()}
//                           </span>
//                         </div>
//                         <div>
//                           <h3 className="font-semibold text-gray-900">{workspace.name}</h3>
//                           <p className="text-sm text-gray-500">{workspace.type} Workspace</p>
//                         </div>
//                       </div>
//                       <span className="text-xs text-gray-500">
//                         Last accessed: {workspace.lastAccessed}
//                       </span>
//                     </div>
//                     <div className="flex items-center justify-between text-sm text-gray-600">
//                       <div className="flex items-center space-x-4">
//                         <div className="flex items-center">
//                           <BarChart3 className="w-4 h-4 mr-1" />
//                           <span>{workspace.projectsCount} projects</span>
//                         </div>
//                         <div className="flex items-center">
//                           <Users className="w-4 h-4 mr-1" />
//                           <span>{workspace.membersCount} members</span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* ** [CHANGED]: Personal Task Summary ** */}
//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center justify-between mb-6">
//               <h2 className="text-xl font-semibold text-gray-900">Personal Task Summary</h2>
//               <button 
//                 onClick={() => navigate('/tasks')}
//                 className="text-purple-600 hover:text-purple-700 font-medium text-sm"
//               >
//                 View All
//               </button>
//             </div>
            
//             <div className="space-y-3">
//               <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
//                 <div className="flex items-center">
//                   <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
//                   <span className="text-sm font-medium text-gray-700">Tasks due today</span>
//                 </div>
//                 <span className="text-yellow-700 font-semibold">3</span>
//               </div>
              
//               <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
//                 <div className="flex items-center">
//                   <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
//                   <span className="text-sm font-medium text-gray-700">In progress</span>
//                 </div>
//                 <span className="text-blue-700 font-semibold">5</span>
//               </div>
              
//               <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
//                 <div className="flex items-center">
//                   <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
//                   <span className="text-sm font-medium text-gray-700">Completed this week</span>
//                 </div>
//                 <span className="text-green-700 font-semibold">12</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ** [CHANGED]: Personal Quick Actions ** */}
//         <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//           <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             <button 
//               onClick={() => dispatch(showCreateWorkspaceModal())}
//               className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-purple-300 hover:border-purple-400 hover:bg-purple-50 transition-colors group"
//             >
//               <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-purple-200">
//                 <Plus className="w-6 h-6 text-purple-600" />
//               </div>
//               <span className="text-sm font-medium text-gray-700 group-hover:text-purple-600">Create Workspace</span>
//             </button>

//             <button 
//               onClick={() => navigate('/join-workspace')}
//               className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50 transition-colors group"
//             >
//               <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-blue-200">
//                 <Users className="w-6 h-6 text-blue-600" />
//               </div>
//               <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">Join Workspace</span>
//             </button>

//             <button 
//               onClick={() => navigate('/profile')}
//               className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-green-400 hover:bg-green-50 transition-colors group"
//             >
//               <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-green-200">
//                 <CheckCircle2 className="w-6 h-6 text-green-600" />
//               </div>
//               <span className="text-sm font-medium text-gray-700 group-hover:text-green-600">My Profile</span>
//             </button>

//             <button 
//               onClick={() => navigate('/analytics')}
//               className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-pink-400 hover:bg-pink-50 transition-colors group"
//             >
//               <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-pink-200">
//                 <BarChart3 className="w-6 h-6 text-pink-600" />
//               </div>
//               <span className="text-sm font-medium text-gray-700 group-hover:text-pink-600">Personal Analytics</span>
//             </button>
//           </div>
//         </div>

//         {/* Create Workspace Modal */}
//         <CreateWorkspaceModal />
//       </div>
//     </Layout>
//   );
// };

// export default Dashboard;




// // // File: src/pages/user/Dashboard.jsx
// // import React, { useState, useEffect } from 'react';
// // import { useSelector } from 'react-redux'; //useDispatch 
// // import { useNavigate } from 'react-router-dom';
// // import { 
// //   BarChart3, 
// //   Users, 
// //   Calendar, 
// //   CheckCircle2, 
// //   Clock, 
// //   AlertCircle,
// //   TrendingUp,
// //   Plus
// // } from 'lucide-react';
// // import Layout from '../../components/layout/Layout';

// // const Dashboard = () => {
// //   const { user } = useSelector((state) => state.auth);
// //   const navigate = useNavigate();
// //   const [currentTime, setCurrentTime] = useState(new Date());

// //   // Update current time every minute
// //   useEffect(() => {
// //     const timer = setInterval(() => {
// //       setCurrentTime(new Date());
// //     }, 60000);

// //     return () => clearInterval(timer);
// //   }, []);

// //   // Mock data - replace with real data from your backend
// //   const dashboardStats = {
// //     totalProjects: 8,
// //     completedTasks: 24,
// //     inProgressTasks: 12,
// //     teamMembers: 6,
// //     todayTasks: 5
// //   };

// //   const recentProjects = [
// //     {
// //       id: 1,
// //       name: "E-commerce Platform",
// //       progress: 85,
// //       status: "In Progress",
// //       dueDate: "2024-09-15",
// //       team: 4
// //     },
// //     {
// //       id: 2,
// //       name: "Mobile App Design",
// //       progress: 60,
// //       status: "In Progress",
// //       dueDate: "2024-09-20",
// //       team: 3
// //     },
// //     {
// //       id: 3,
// //       name: "Marketing Campaign",
// //       progress: 100,
// //       status: "Completed",
// //       dueDate: "2024-08-30",
// //       team: 5
// //     }
// //   ];

// //   const upcomingTasks = [
// //     {
// //       id: 1,
// //       title: "Review design mockups",
// //       project: "E-commerce Platform",
// //       priority: "High",
// //       dueTime: "10:00 AM"
// //     },
// //     {
// //       id: 2,
// //       title: "Team standup meeting",
// //       project: "Mobile App Design",
// //       priority: "Medium",
// //       dueTime: "2:00 PM"
// //     },
// //     {
// //       id: 3,
// //       title: "Update project documentation",
// //       project: "Marketing Campaign",
// //       priority: "Low",
// //       dueTime: "4:30 PM"
// //     }
// //   ];

// //   const getGreeting = () => {
// //     const hour = currentTime.getHours();
// //     if (hour < 12) return "Good morning";
// //     if (hour < 17) return "Good afternoon";
// //     return "Good evening";
// //   };

// //   const getPriorityColor = (priority) => {
// //     switch (priority.toLowerCase()) {
// //       case 'high': return 'text-red-600 bg-red-100';
// //       case 'medium': return 'text-yellow-600 bg-yellow-100';
// //       case 'low': return 'text-green-600 bg-green-100';
// //       default: return 'text-gray-600 bg-gray-100';
// //     }
// //   };

// //   const getStatusColor = (status) => {
// //     switch (status.toLowerCase()) {
// //       case 'completed': return 'text-green-600 bg-green-100';
// //       case 'in progress': return 'text-blue-600 bg-blue-100';
// //       case 'pending': return 'text-yellow-600 bg-yellow-100';
// //       default: return 'text-gray-600 bg-gray-100';
// //     }
// //   };

// //   return (
// //     <Layout>
// //       <div className="space-y-6">
// //         {/* Welcome Header */}
// //         <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white animate-fadeInUp">
// //           <div className="flex items-center justify-between">
// //             <div>
// //               <h1 className="text-3xl font-bold mb-2">
// //                 {getGreeting()}, {user?.name || 'User'}! 👋
// //               </h1>
// //               <p className="text-purple-100 text-lg">
// //                 Ready to make today productive? You have {dashboardStats.todayTasks} tasks scheduled for today.
// //               </p>
// //             </div>
// //             <div className="hidden md:block">
// //               <div className="text-right">
// //                 <p className="text-purple-100 text-sm">Today</p>
// //                 <p className="text-2xl font-semibold">
// //                   {currentTime.toLocaleDateString('en-US', { 
// //                     weekday: 'long',
// //                     month: 'short',
// //                     day: 'numeric'
// //                   })}
// //                 </p>
// //               </div>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Stats Cards */}
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
// //           <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-fadeInUp animation-delay-200">
// //             <div className="flex items-center justify-between">
// //               <div>
// //                 <p className="text-gray-600 text-sm font-medium">Total Projects</p>
// //                 <p className="text-3xl font-bold text-gray-900">{dashboardStats.totalProjects}</p>
// //               </div>
// //               <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
// //                 <BarChart3 className="w-6 h-6 text-purple-600" />
// //               </div>
// //             </div>
// //             <div className="mt-4 flex items-center text-sm">
// //               <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
// //               <span className="text-green-500 font-medium">+12%</span>
// //               <span className="text-gray-500 ml-1">from last month</span>
// //             </div>
// //           </div>

// //           <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-fadeInUp animation-delay-300">
// //             <div className="flex items-center justify-between">
// //               <div>
// //                 <p className="text-gray-600 text-sm font-medium">Completed Tasks</p>
// //                 <p className="text-3xl font-bold text-gray-900">{dashboardStats.completedTasks}</p>
// //               </div>
// //               <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
// //                 <CheckCircle2 className="w-6 h-6 text-green-600" />
// //               </div>
// //             </div>
// //             <div className="mt-4 flex items-center text-sm">
// //               <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
// //               <span className="text-green-500 font-medium">+8%</span>
// //               <span className="text-gray-500 ml-1">from last week</span>
// //             </div>
// //           </div>

// //           <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-fadeInUp animation-delay-400">
// //             <div className="flex items-center justify-between">
// //               <div>
// //                 <p className="text-gray-600 text-sm font-medium">In Progress</p>
// //                 <p className="text-3xl font-bold text-gray-900">{dashboardStats.inProgressTasks}</p>
// //               </div>
// //               <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
// //                 <Clock className="w-6 h-6 text-blue-600" />
// //               </div>
// //             </div>
// //             <div className="mt-4 flex items-center text-sm">
// //               <AlertCircle className="w-4 h-4 text-yellow-500 mr-1" />
// //               <span className="text-yellow-500 font-medium">3 urgent</span>
// //               <span className="text-gray-500 ml-1">need attention</span>
// //             </div>
// //           </div>

// //           <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow animate-fadeInUp animation-delay-500">
// //             <div className="flex items-center justify-between">
// //               <div>
// //                 <p className="text-gray-600 text-sm font-medium">Team Members</p>
// //                 <p className="text-3xl font-bold text-gray-900">{dashboardStats.teamMembers}</p>
// //               </div>
// //               <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
// //                 <Users className="w-6 h-6 text-pink-600" />
// //               </div>
// //             </div>
// //             <div className="mt-4 flex items-center text-sm">
// //               <Plus className="w-4 h-4 text-blue-500 mr-1" />
// //               <span className="text-blue-500 font-medium">2 new</span>
// //               <span className="text-gray-500 ml-1">this week</span>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Main Content Grid */}
// //         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
// //           {/* Recent Projects */}
// //           <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6 animate-fadeInUp animation-delay-600">
// //             <div className="flex items-center justify-between mb-6">
// //               <h2 className="text-xl font-semibold text-gray-900">Recent Projects</h2>
// //               <button 
// //                 onClick={() => navigate('/projects')}
// //                 className="text-purple-600 hover:text-purple-700 font-medium text-sm"
// //               >
// //                 View All
// //               </button>
// //             </div>
// //             <div className="space-y-4">
// //               {recentProjects.map((project) => (
// //                 <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
// //                   <div className="flex items-center justify-between mb-3">
// //                     <h3 className="font-semibold text-gray-900">{project.name}</h3>
// //                     <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
// //                       {project.status}
// //                     </span>
// //                   </div>
// //                   <div className="flex items-center justify-between mb-3">
// //                     <div className="flex-1 mr-4">
// //                       <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
// //                         <span>Progress</span>
// //                         <span>{project.progress}%</span>
// //                       </div>
// //                       <div className="w-full bg-gray-200 rounded-full h-2">
// //                         <div 
// //                           className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-300"
// //                           style={{ width: `${project.progress}%` }}
// //                         ></div>
// //                       </div>
// //                     </div>
// //                   </div>
// //                   <div className="flex items-center justify-between text-sm text-gray-600">
// //                     <div className="flex items-center">
// //                       <Calendar className="w-4 h-4 mr-1" />
// //                       <span>Due: {new Date(project.dueDate).toLocaleDateString()}</span>
// //                     </div>
// //                     <div className="flex items-center">
// //                       <Users className="w-4 h-4 mr-1" />
// //                       <span>{project.team} members</span>
// //                     </div>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>

// //           {/* Upcoming Tasks */}
// //           <div className="bg-white rounded-xl shadow-lg p-6 animate-fadeInUp animation-delay-700">
// //             <div className="flex items-center justify-between mb-6">
// //               <h2 className="text-xl font-semibold text-gray-900">Today's Tasks</h2>
// //               <button 
// //                 onClick={() => navigate('/tasks')}
// //                 className="text-purple-600 hover:text-purple-700 font-medium text-sm"
// //               >
// //                 View All
// //               </button>
// //             </div>
// //             <div className="space-y-3">
// //               {upcomingTasks.map((task) => (
// //                 <div key={task.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
// //                   <div className="flex items-start justify-between mb-2">
// //                     <h4 className="font-medium text-gray-900 text-sm">{task.title}</h4>
// //                     <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
// //                       {task.priority}
// //                     </span>
// //                   </div>
// //                   <p className="text-gray-600 text-xs mb-2">{task.project}</p>
// //                   <div className="flex items-center text-xs text-gray-500">
// //                     <Clock className="w-3 h-3 mr-1" />
// //                     <span>{task.dueTime}</span>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //             <button 
// //               onClick={() => navigate('/tasks/new')}
// //               className="w-full mt-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-purple-400 hover:text-purple-600 transition-colors text-sm font-medium"
// //             >
// //               + Add New Task
// //             </button>
// //           </div>
// //         </div>

// //         {/* Quick Actions */}
// //         <div className="bg-white rounded-xl shadow-lg p-6 animate-fadeInUp animation-delay-800">
// //           <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
// //           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// //             <button 
// //               onClick={() => navigate('/projects/new')}
// //               className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-purple-400 hover:bg-purple-50 transition-colors group"
// //             >
// //               <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-purple-200">
// //                 <Plus className="w-6 h-6 text-purple-600" />
// //               </div>
// //               <span className="text-sm font-medium text-gray-700 group-hover:text-purple-600">New Project</span>
// //             </button>

// //             <button 
// //               onClick={() => navigate('/tasks/new')}
// //               className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-green-400 hover:bg-green-50 transition-colors group"
// //             >
// //               <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-green-200">
// //                 <CheckCircle2 className="w-6 h-6 text-green-600" />
// //               </div>
// //               <span className="text-sm font-medium text-gray-700 group-hover:text-green-600">New Task</span>
// //             </button>

// //             <button 
// //               onClick={() => navigate('/team')}
// //               className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50 transition-colors group"
// //             >
// //               <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-blue-200">
// //                 <Users className="w-6 h-6 text-blue-600" />
// //               </div>
// //               <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">Invite Team</span>
// //             </button>

// //             <button 
// //               onClick={() => navigate('/analytics')}
// //               className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-pink-400 hover:bg-pink-50 transition-colors group"
// //             >
// //               <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-pink-200">
// //                 <BarChart3 className="w-6 h-6 text-pink-600" />
// //               </div>
// //               <span className="text-sm font-medium text-gray-700 group-hover:text-pink-600">Analytics</span>
// //             </button>
// //           </div>
// //         </div>
// //       </div>
// //     </Layout>
// //   );
// // };

// // export default Dashboard;