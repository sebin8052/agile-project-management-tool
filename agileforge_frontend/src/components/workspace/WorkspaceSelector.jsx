
import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ChevronDown, Building2, Plus, Check } from 'lucide-react';
import { 
  selectWorkspace, 
  clearWorkspaceSelection, 
  showCreateWorkspaceModal,
  fetchUserWorkspaces 
} from '../../store/slices/workspaceSlice';

const WorkspaceSelector = () => {
  const dispatch = useDispatch();
  const { workspaces, selectedWorkspace, isLoading } = useSelector((state) => state.workspace);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Fetch workspaces on component mount
  useEffect(() => {
    if (workspaces.length === 0) {
      dispatch(fetchUserWorkspaces());
    }
  }, [dispatch, workspaces.length]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleWorkspaceSelect = (workspace) => {
    dispatch(selectWorkspace(workspace));
    setIsOpen(false);
  };

  const handleBackToUserDashboard = () => {
    dispatch(clearWorkspaceSelection());
    setIsOpen(false);
  };

  const handleCreateWorkspace = () => {
    dispatch(showCreateWorkspaceModal());
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full max-w-xs px-4 py-2 text-left bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500"
        disabled={isLoading}
      >
        <div className="flex items-center min-w-0 flex-1">
          <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3 flex-shrink-0">
            <Building2 className="w-4 h-4 text-purple-600" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-gray-900 truncate">
              {selectedWorkspace ? selectedWorkspace.name : 'Select Workspace'}
            </p>
            {selectedWorkspace && (
              <p className="text-xs text-gray-500 truncate">
                {selectedWorkspace.type} • Admin
              </p>
            )}
          </div>
        </div>
        <ChevronDown 
          className={`w-4 h-4 text-gray-400 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
          {/* User Dashboard Option */}
          <button
            onClick={handleBackToUserDashboard}
            className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center border-b border-gray-100"
          >
            <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
              <span className="text-gray-600 text-sm font-semibold">U</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Personal Overview</p>
              <p className="text-xs text-gray-500">View all your workspaces</p>
            </div>
            {!selectedWorkspace && (
              <Check className="w-4 h-4 text-purple-600" />
            )}
          </button>

          {/* Workspace List */}
          <div className="py-2">
            {workspaces.length === 0 && !isLoading ? (
              <div className="px-4 py-6 text-center">
                <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500 mb-2">No workspaces yet</p>
                <p className="text-xs text-gray-400">Create your first workspace to get started</p>
              </div>
            ) : (
              workspaces.map((workspace) => (
                <button
                  key={workspace.id}
                  onClick={() => handleWorkspaceSelect(workspace)}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center"
                >
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-purple-600 text-xs font-semibold">
                      {workspace.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {workspace.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {workspace.type} • Admin
                    </p>
                  </div>
                  {selectedWorkspace && selectedWorkspace.id === workspace.id && (
                    <Check className="w-4 h-4 text-purple-600" />
                  )}
                </button>
              ))
            )}
          </div>

          {/* Create Workspace Button */}
          <div className="border-t border-gray-100">
            <button
              onClick={handleCreateWorkspace}
              className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center text-purple-600"
            >
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                <Plus className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Create Workspace</p>
                <p className="text-xs opacity-75">Set up a new workspace</p>
              </div>
            </button>
          </div>

          {isLoading && (
            <div className="px-4 py-3 text-center">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600 mx-auto"></div>
              <p className="text-xs text-gray-500 mt-2">Loading workspaces...</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default WorkspaceSelector;