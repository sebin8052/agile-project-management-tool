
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
  Settings,
  UserPlus,
  FolderPlus,
  MoreHorizontal,
  ArrowLeft
} from 'lucide-react';
import Layout from '../../components/layout/Layout';
import { clearWorkspaceSelection } from '../../store/slices/workspaceSlice';

const WorkspaceDashboard = () => {
  const { selectedWorkspace, workspaces } = useSelector((state) => state.workspace);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  // ?? Redirect to user dashboard if no workspace selected
  useEffect(() => {
    if (!selectedWorkspace) {
      navigate('/dashboard');
    }
  }, [selectedWorkspace, navigate]);

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // ?? REMOVED - Dummy data as requested
  const recentProjects = [];
  const teamActivity = [];

  const handleBackToUserDashboard = () => {
    dispatch(clearWorkspaceSelection());
    navigate('/dashboard');
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'In Progress': return 'text-blue-600 bg-blue-100';
      case 'Planning': return 'text-yellow-600 bg-yellow-100';
      case 'Completed': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (!selectedWorkspace) {
    return null; // Will redirect in useEffect
  }

  return (
    <Layout>
      <div className="space-y-8">
        {/* ?? Workspace Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleBackToUserDashboard}
              className="flex items-center text-gray-500 hover:text-gray-700"
            >
              <ArrowLeft className="w-5 h-5 mr-1" />
              Back to Overview
            </button>
            <div className="h-8 border-l border-gray-300"></div>
            <div>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{selectedWorkspace.name}</h1>
                  <p className="text-gray-600">{selectedWorkspace.type} Workspace • Admin</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Settings className="w-4 h-4 mr-2 inline" />
              Settings
            </button>
            <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
              <UserPlus className="w-4 h-4 mr-2 inline" />
              Invite Members
            </button>
          </div>
        </div>

        {/* ?? Workspace Description */}
        {selectedWorkspace.description && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-gray-700">{selectedWorkspace.description}</p>
          </div>
        )}

        {/* ?? REMOVED - Stats cards as requested */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ?? Recent Projects */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Recent Projects</h2>
              <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">
                View All Projects
              </button>
            </div>
            
            {/* ?? EMPTY STATE - No dummy data as requested */}
            {recentProjects.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500 mb-2">No recent projects</p>
                <p className="text-sm text-gray-400">Projects will appear here once you create them</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentProjects.map((project) => (
                  <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{project.name}</h3>
                        <div className="flex items-center space-x-3 mt-1">
                          <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(project.status)}`}>
                            {project.status}
                          </span>
                          <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(project.priority)}`}>
                            {project.priority}
                          </span>
                        </div>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <div className="mb-3">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{project.members.join(', ')}</span>
                      </div>
                      <div className="flex items-center text-gray-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>Due {new Date(project.dueDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ?? Team Activity */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Team Activity</h2>
              <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">
                View All
              </button>
            </div>
            
            {/* ?? EMPTY STATE - No dummy data as requested */}
            {teamActivity.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-gray-400" />
                </div>
                <p className="text-gray-500 mb-2">No team activity</p>
                <p className="text-sm text-gray-400">Activity will appear here when team members start working</p>
              </div>
            ) : (
              <div className="space-y-4">
                {teamActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-semibold text-purple-600">
                        {activity.avatar}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">
                        <span className="font-medium">{activity.user}</span>
                        {' '}{activity.action}{' '}
                        <span className="font-medium">{activity.target}</span>
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ?? Workspace Quick Actions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-purple-300 hover:border-purple-400 hover:bg-purple-50 transition-colors group">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-purple-200">
                <FolderPlus className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-purple-600">New Project</span>
            </button>

            <button className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-green-300 hover:border-green-400 hover:bg-green-50 transition-colors group">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-green-200">
                <UserPlus className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-green-600">Invite Member</span>
            </button>

            <button className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-blue-300 hover:border-blue-400 hover:bg-blue-50 transition-colors group">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-blue-200">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">Analytics</span>
            </button>

            <button className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-colors group">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-gray-200">
                <Settings className="w-6 h-6 text-gray-600" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-600">Settings</span>
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default WorkspaceDashboard;
















// // File: src/pages/workspace/WorkspaceDashboard.jsx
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
//   Settings,
//   UserPlus,
//   FolderPlus,
//   MoreHorizontal,
//   ArrowLeft
// } from 'lucide-react';
// import Layout from '../../components/layout/Layout';
// import { clearWorkspaceSelection } from '../../store/slices/workspaceSlice';

// const WorkspaceDashboard = () => {
//   const { selectedWorkspace, workspaces } = useSelector((state) => state.workspace);
//   const { user } = useSelector((state) => state.auth);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const [currentTime, setCurrentTime] = useState(new Date());

//   // ?? Redirect to user dashboard if no workspace selected
//   useEffect(() => {
//     if (!selectedWorkspace) {
//       navigate('/dashboard');
//     }
//   }, [selectedWorkspace, navigate]);

//   // Update current time every minute
//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 60000);
//     return () => clearInterval(timer);
//   }, []);

//   // ?? Mock data for workspace-specific information (will be replaced with API calls)
//   const workspaceStats = {
//     totalProjects: 12,
//     activeProjects: 8,
//     totalMembers: 15,
//     completedTasks: 245,
//     pendingTasks: 18,
//     upcomingDeadlines: 5
//   };

//   const recentProjects = [
//     {
//       id: 1,
//       name: "Mobile App Redesign",
//       status: "In Progress",
//       progress: 65,
//       dueDate: "2025-02-15",
//       members: ["John Doe", "Jane Smith"],
//       priority: "High"
//     },
//     {
//       id: 2,
//       name: "API Integration",
//       status: "Planning",
//       progress: 20,
//       dueDate: "2025-03-01",
//       members: ["Mike Johnson"],
//       priority: "Medium"
//     },
//     {
//       id: 3,
//       name: "Dashboard Analytics",
//       status: "In Progress",
//       progress: 80,
//       dueDate: "2025-01-30",
//       members: ["Sarah Wilson", "Tom Brown"],
//       priority: "Low"
//     }
//   ];

//   const teamActivity = [
//     {
//       id: 1,
//       user: "John Doe",
//       action: "completed task",
//       target: "User Authentication",
//       time: "2 hours ago",
//       avatar: "JD"
//     },
//     {
//       id: 2,
//       user: "Jane Smith",
//       action: "created project",
//       target: "New Landing Page",
//       time: "4 hours ago",
//       avatar: "JS"
//     },
//     {
//       id: 3,
//       user: "Mike Johnson",
//       action: "updated status",
//       target: "API Documentation",
//       time: "6 hours ago",
//       avatar: "MJ"
//     }
//   ];

//   const handleBackToUserDashboard = () => {
//     dispatch(clearWorkspaceSelection());
//     navigate('/dashboard');
//   };

//   const getPriorityColor = (priority) => {
//     switch (priority) {
//       case 'High': return 'bg-red-100 text-red-800';
//       case 'Medium': return 'bg-yellow-100 text-yellow-800';
//       case 'Low': return 'bg-green-100 text-green-800';
//       default: return 'bg-gray-100 text-gray-800';
//     }
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'In Progress': return 'text-blue-600 bg-blue-100';
//       case 'Planning': return 'text-yellow-600 bg-yellow-100';
//       case 'Completed': return 'text-green-600 bg-green-100';
//       default: return 'text-gray-600 bg-gray-100';
//     }
//   };

//   if (!selectedWorkspace) {
//     return null; // Will redirect in useEffect
//   }

//   return (
//     <Layout>
//       <div className="space-y-8">
//         {/* ?? Workspace Header */}
//         <div className="flex items-center justify-between">
//           <div className="flex items-center space-x-4">
//             <button
//               onClick={handleBackToUserDashboard}
//               className="flex items-center text-gray-500 hover:text-gray-700"
//             >
//               <ArrowLeft className="w-5 h-5 mr-1" />
//               Back to Overview
//             </button>
//             <div className="h-8 border-l border-gray-300"></div>
//             <div>
//               <div className="flex items-center space-x-3">
//                 <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
//                   <Building2 className="w-6 h-6 text-purple-600" />
//                 </div>
//                 <div>
//                   <h1 className="text-2xl font-bold text-gray-900">{selectedWorkspace.name}</h1>
//                   <p className="text-gray-600">{selectedWorkspace.type} Workspace • Admin</p>
//                 </div>
//               </div>
//             </div>
//           </div>
          
//           <div className="flex items-center space-x-3">
//             <button className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">
//               <Settings className="w-4 h-4 mr-2 inline" />
//               Settings
//             </button>
//             <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
//               <UserPlus className="w-4 h-4 mr-2 inline" />
//               Invite Members
//             </button>
//           </div>
//         </div>

//         {/* ?? Workspace Description */}
//         {selectedWorkspace.description && (
//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <p className="text-gray-700">{selectedWorkspace.description}</p>
//           </div>
//         )}

//         {/* ?? Workspace Statistics Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
//                 <BarChart3 className="w-6 h-6 text-blue-600" />
//               </div>
//               <span className="text-green-600 text-sm font-medium">+2 this month</span>
//             </div>
//             <p className="text-2xl font-bold text-gray-900">{workspaceStats.totalProjects}</p>
//             <p className="text-gray-600 text-sm">Total Projects</p>
//             <div className="mt-2 text-xs text-gray-500">
//               {workspaceStats.activeProjects} active
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
//                 <Users className="w-6 h-6 text-green-600" />
//               </div>
//               <span className="text-green-600 text-sm font-medium">+3 this week</span>
//             </div>
//             <p className="text-2xl font-bold text-gray-900">{workspaceStats.totalMembers}</p>
//             <p className="text-gray-600 text-sm">Team Members</p>
//             <div className="mt-2 text-xs text-gray-500">
//               {workspaceStats.totalMembers} active members
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
//                 <CheckCircle2 className="w-6 h-6 text-purple-600" />
//               </div>
//               <span className="text-green-600 text-sm font-medium">+12 today</span>
//             </div>
//             <p className="text-2xl font-bold text-gray-900">{workspaceStats.completedTasks}</p>
//             <p className="text-gray-600 text-sm">Tasks Completed</p>
//             <div className="mt-2 text-xs text-gray-500">
//               {workspaceStats.pendingTasks} pending
//             </div>
//           </div>

//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center justify-between mb-4">
//               <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
//                 <Calendar className="w-6 h-6 text-orange-600" />
//               </div>
//               <span className="text-orange-600 text-sm font-medium">2 urgent</span>
//             </div>
//             <p className="text-2xl font-bold text-gray-900">{workspaceStats.upcomingDeadlines}</p>
//             <p className="text-gray-600 text-sm">Upcoming Deadlines</p>
//             <div className="mt-2 text-xs text-gray-500">
//               Next 7 days
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* ?? Recent Projects */}
//           <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center justify-between mb-6">
//               <h2 className="text-xl font-semibold text-gray-900">Recent Projects</h2>
//               <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">
//                 View All Projects
//               </button>
//             </div>
            
//             <div className="space-y-4">
//               {recentProjects.map((project) => (
//                 <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
//                   <div className="flex items-center justify-between mb-3">
//                     <div>
//                       <h3 className="font-semibold text-gray-900">{project.name}</h3>
//                       <div className="flex items-center space-x-3 mt-1">
//                         <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(project.status)}`}>
//                           {project.status}
//                         </span>
//                         <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(project.priority)}`}>
//                           {project.priority}
//                         </span>
//                       </div>
//                     </div>
//                     <button className="text-gray-400 hover:text-gray-600">
//                       <MoreHorizontal className="w-5 h-5" />
//                     </button>
//                   </div>
                  
//                   <div className="mb-3">
//                     <div className="flex justify-between text-sm text-gray-600 mb-1">
//                       <span>Progress</span>
//                       <span>{project.progress}%</span>
//                     </div>
//                     <div className="w-full bg-gray-200 rounded-full h-2">
//                       <div 
//                         className="bg-purple-600 h-2 rounded-full transition-all duration-300"
//                         style={{ width: `${project.progress}%` }}
//                       ></div>
//                     </div>
//                   </div>
                  
//                   <div className="flex items-center justify-between text-sm">
//                     <div className="flex items-center space-x-2">
//                       <Users className="w-4 h-4 text-gray-400" />
//                       <span className="text-gray-600">{project.members.join(', ')}</span>
//                     </div>
//                     <div className="flex items-center text-gray-500">
//                       <Calendar className="w-4 h-4 mr-1" />
//                       <span>Due {new Date(project.dueDate).toLocaleDateString()}</span>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* ?? Team Activity */}
//           <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//             <div className="flex items-center justify-between mb-6">
//               <h2 className="text-xl font-semibold text-gray-900">Team Activity</h2>
//               <button className="text-purple-600 hover:text-purple-700 font-medium text-sm">
//                 View All
//               </button>
//             </div>
            
//             <div className="space-y-4">
//               {teamActivity.map((activity) => (
//                 <div key={activity.id} className="flex items-start space-x-3">
//                   <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
//                     <span className="text-xs font-semibold text-purple-600">
//                       {activity.avatar}
//                     </span>
//                   </div>
//                   <div className="flex-1 min-w-0">
//                     <p className="text-sm text-gray-900">
//                       <span className="font-medium">{activity.user}</span>
//                       {' '}{activity.action}{' '}
//                       <span className="font-medium">{activity.target}</span>
//                     </p>
//                     <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* ?? Workspace Quick Actions */}
//         <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
//           <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//             <button className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-purple-300 hover:border-purple-400 hover:bg-purple-50 transition-colors group">
//               <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-purple-200">
//                 <FolderPlus className="w-6 h-6 text-purple-600" />
//               </div>
//               <span className="text-sm font-medium text-gray-700 group-hover:text-purple-600">New Project</span>
//             </button>

//             <button className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-green-300 hover:border-green-400 hover:bg-green-50 transition-colors group">
//               <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-green-200">
//                 <UserPlus className="w-6 h-6 text-green-600" />
//               </div>
//               <span className="text-sm font-medium text-gray-700 group-hover:text-green-600">Invite Member</span>
//             </button>

//             <button className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-blue-300 hover:border-blue-400 hover:bg-blue-50 transition-colors group">
//               <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-blue-200">
//                 <TrendingUp className="w-6 h-6 text-blue-600" />
//               </div>
//               <span className="text-sm font-medium text-gray-700 group-hover:text-blue-600">Analytics</span>
//             </button>

//             <button className="flex flex-col items-center p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-colors group">
//               <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2 group-hover:bg-gray-200">
//                 <Settings className="w-6 h-6 text-gray-600" />
//               </div>
//               <span className="text-sm font-medium text-gray-700 group-hover:text-gray-600">Settings</span>
//             </button>
//           </div>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default WorkspaceDashboard;