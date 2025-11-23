import React, { useState, useEffect } from 'react';
import { X, User, FileText, MessageSquare, Calendar, CheckCircle, Clock, XCircle } from 'lucide-react';
import { db } from '../lib/database';
import { DBUser, DBApplication } from '../lib/database';

interface UserDashboardProps {
  user: DBUser;
  onClose: () => void;
  onLogout: () => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user, onClose, onLogout }) => {
  const [applications, setApplications] = useState<DBApplication[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'applications' | 'messages' | 'profile'>('overview');

  useEffect(() => {
    const userApps = db.getApplications(user.userId);
    setApplications(userApps);
  }, [user.userId]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-50';
      case 'rejected': return 'text-red-600 bg-red-50';
      default: return 'text-yellow-600 bg-yellow-50';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle size={16} />;
      case 'rejected': return <XCircle size={16} />;
      default: return <Clock size={16} />;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">Welcome, {user.name}!</h2>
            <p className="text-blue-100 text-sm mt-1">{user.email} • {user.role.toUpperCase()}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onLogout}
              className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-semibold transition-colors"
            >
              Logout
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-slate-200 flex gap-1 px-6 bg-slate-50">
          {[
            { id: 'overview', label: 'Overview', icon: User },
            { id: 'applications', label: 'Applications', icon: FileText },
            { id: 'messages', label: 'Messages', icon: MessageSquare },
            { id: 'profile', label: 'Profile', icon: User }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-3 font-medium text-sm flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-blue-50 p-4 rounded-xl">
                  <div className="text-2xl font-bold text-blue-600">{applications.length}</div>
                  <div className="text-sm text-slate-600 mt-1">Total Applications</div>
                </div>
                <div className="bg-green-50 p-4 rounded-xl">
                  <div className="text-2xl font-bold text-green-600">
                    {applications.filter(a => a.status === 'approved').length}
                  </div>
                  <div className="text-sm text-slate-600 mt-1">Approved</div>
                </div>
                <div className="bg-yellow-50 p-4 rounded-xl">
                  <div className="text-2xl font-bold text-yellow-600">
                    {applications.filter(a => a.status === 'pending').length}
                  </div>
                  <div className="text-sm text-slate-600 mt-1">Pending</div>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl">
                <h3 className="font-bold text-lg mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-4 bg-white rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-colors text-left">
                    <div className="font-semibold text-slate-900">📚 View Courses</div>
                    <div className="text-sm text-slate-500 mt-1">Browse available programs</div>
                  </button>
                  <button className="p-4 bg-white rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-colors text-left">
                    <div className="font-semibold text-slate-900">💬 Chat with AI</div>
                    <div className="text-sm text-slate-500 mt-1">Get help anytime</div>
                  </button>
                  <button className="p-4 bg-white rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-colors text-left">
                    <div className="font-semibold text-slate-900">🎓 AR/VR Labs</div>
                    <div className="text-sm text-slate-500 mt-1">Practice with simulations</div>
                  </button>
                  <button 
                    onClick={() => {
                      // This will be handled by parent component
                      window.dispatchEvent(new CustomEvent('openPDFUpload'));
                    }}
                    className="p-4 bg-white rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50 transition-colors text-left"
                  >
                    <div className="font-semibold text-slate-900">📄 Upload PDFs</div>
                    <div className="text-sm text-slate-500 mt-1">Add learning materials</div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="space-y-4">
              <h3 className="font-bold text-lg">Your Applications</h3>
              {applications.length === 0 ? (
                <div className="text-center py-12 text-slate-500">
                  <FileText size={48} className="mx-auto mb-4 text-slate-300" />
                  <p>No applications yet</p>
                  <p className="text-sm mt-2">Submit an application to get started!</p>
                </div>
              ) : (
                applications.map(app => (
                  <div key={app.applicationId} className="border border-slate-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-bold text-slate-900 capitalize">{app.type} Application</h4>
                        <p className="text-sm text-slate-500">ID: {app.applicationId}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${getStatusColor(app.status)}`}>
                        {getStatusIcon(app.status)}
                        {app.status}
                      </span>
                    </div>
                    <div className="mt-3 text-sm text-slate-600">
                      <p><strong>Submitted:</strong> {new Date(app.createdAt).toLocaleDateString()}</p>
                      {app.data && Object.keys(app.data).length > 0 && (
                        <div className="mt-2">
                          <strong>Details:</strong>
                          <ul className="list-disc list-inside ml-2 mt-1">
                            {Object.entries(app.data).slice(0, 3).map(([key, value]) => (
                              <li key={key}>{key}: {String(value)}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'messages' && (
            <div className="space-y-4">
              <h3 className="font-bold text-lg">Chat History</h3>
              <div className="text-center py-12 text-slate-500">
                <MessageSquare size={48} className="mx-auto mb-4 text-slate-300" />
                <p>Open the chat widget to start a conversation!</p>
                <p className="text-sm mt-2">Your chat history will appear here.</p>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h3 className="font-bold text-lg">Profile Information</h3>
              <div className="bg-slate-50 p-6 rounded-xl space-y-4">
                <div>
                  <label className="text-sm font-semibold text-slate-500">Name</label>
                  <div className="mt-1 text-lg text-slate-900">{user.name}</div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-500">Email</label>
                  <div className="mt-1 text-lg text-slate-900">{user.email}</div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-500">Role</label>
                  <div className="mt-1">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold capitalize">
                      {user.role}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-slate-500">Member Since</label>
                  <div className="mt-1 text-slate-900">{new Date(user.createdAt).toLocaleDateString()}</div>
                </div>
                {user.lastLogin && (
                  <div>
                    <label className="text-sm font-semibold text-slate-500">Last Login</label>
                    <div className="mt-1 text-slate-900">{new Date(user.lastLogin).toLocaleString()}</div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;

