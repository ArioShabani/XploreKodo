import React, { useState, useEffect } from 'react';
import { Database, FileJson, Table, Shield, Download, LogOut, LayoutDashboard, RefreshCw, AlertTriangle, Cloud, HardDrive } from 'lucide-react';
import { db } from '../lib/database.ts';
import { DBUser, DBSessionLog } from '../types';

interface DatabaseViewProps {
  onClose: () => void;
}

const DatabaseView: React.FC<DatabaseViewProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'logs' | 'users' | 'settings'>('overview');
  const [stats, setStats] = useState<any>(null);
  const [logs, setLogs] = useState<DBSessionLog[]>([]);
  const [users, setUsers] = useState<DBUser[]>([]);
  const [currentUser, setCurrentUser] = useState<DBUser | null>(null);

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    const cur = db.getCurrentUser();
    setCurrentUser(cur);
    if (cur && cur.role === 'admin') {
      setStats(db.getStats());
      setLogs(db.getAllLogs());
      setUsers(db.getAllUsers());
    }
  };

  const handleExport = () => {
    db.exportDatabase();
  };

  const handleTypeChange = (type: 'local' | 'google_sheets') => {
    try {
        db.setDatabaseType(type);
        refreshData();
        if(type === 'google_sheets') {
            alert("Google Sheets integration mode enabled. In a production environment, this would now prompt for OAuth authentication to sync data.");
        }
    } catch(e) {
        alert("Failed to change database type.");
    }
  };

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="p-8 text-center text-red-600 bg-white h-full flex flex-col items-center justify-center">
        <AlertTriangle className="mb-4" size={48} />
        <h2 className="text-2xl font-bold">Access Denied</h2>
        <p>You must be an administrator to view the database.</p>
        <button onClick={onClose} className="mt-4 px-4 py-2 bg-slate-900 text-white rounded">Close</button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-3">
          <Database className="text-blue-400" size={24} />
          <div>
            <h2 className="text-xl font-bold">XploreKōdo Database Manager</h2>
            <p className="text-xs text-slate-400">System Administrator Access • Read/Write</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
           <button onClick={refreshData} className="p-2 hover:bg-slate-800 rounded-full" title="Refresh Data">
             <RefreshCw size={20} />
           </button>
           <button onClick={handleExport} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg font-medium text-sm transition-colors">
             <Download size={16} /> Export JSON
           </button>
           <button onClick={onClose} className="p-2 hover:bg-slate-800 rounded-full">
             <LogOut size={20} />
           </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-slate-200 p-4 flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-3 p-3 rounded-lg font-medium transition-all ${activeTab === 'overview' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <LayoutDashboard size={18} /> Overview
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-3 p-3 rounded-lg font-medium transition-all ${activeTab === 'users' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Shield size={18} /> Users
          </button>
           <button 
            onClick={() => setActiveTab('logs')}
            className={`flex items-center gap-3 p-3 rounded-lg font-medium transition-all ${activeTab === 'logs' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Table size={18} /> Session Logs
          </button>
           <button 
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-3 p-3 rounded-lg font-medium transition-all ${activeTab === 'settings' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Database size={18} /> DB Settings
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && stats && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-800">System Status</h3>
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                   <div className="text-slate-500 text-sm font-medium uppercase mb-2">Total Users</div>
                   <div className="text-4xl font-bold text-slate-900">{stats.userCount}</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                   <div className="text-slate-500 text-sm font-medium uppercase mb-2">Session Logs</div>
                   <div className="text-4xl font-bold text-blue-600">{stats.logCount}</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                   <div className="text-slate-500 text-sm font-medium uppercase mb-2">Messages Stored</div>
                   <div className="text-4xl font-bold text-purple-600">{stats.messageCount}</div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mt-8">
                  <h4 className="font-bold mb-4 text-slate-800">Current Configuration</h4>
                  <div className="flex items-center gap-2 text-sm">
                      <span className="text-slate-500">Storage Engine:</span>
                      <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${stats.dbType === 'local' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {stats.dbType === 'local' ? 'Local Storage (IndexedDB Wrapper)' : 'Google Sheets API'}
                      </span>
                  </div>
              </div>
            </div>
          )}

          {/* USERS TAB */}
          {activeTab === 'users' && (
             <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Role</th>
                            <th className="p-4">User ID (PK)</th>
                            <th className="p-4">Created At</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u.userId} className="border-b border-slate-100 hover:bg-slate-50">
                                <td className="p-4 font-bold text-slate-900">{u.name}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                                        u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                                    }`}>{u.role}</span>
                                </td>
                                <td className="p-4 text-slate-500 font-mono">{u.userId}</td>
                                <td className="p-4 text-slate-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
          )}

          {/* LOGS TAB */}
          {activeTab === 'logs' && (
             <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                        <tr>
                            <th className="p-4">Timestamp</th>
                            <th className="p-4">User</th>
                            <th className="p-4">Action</th>
                            <th className="p-4">Session ID (PK)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {logs.map(l => (
                            <tr key={l.sessionId} className="border-b border-slate-100 hover:bg-slate-50">
                                <td className="p-4 text-slate-500">{new Date(l.timestamp).toLocaleString()}</td>
                                <td className="p-4 font-medium">{l.userId}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                                        l.action === 'LOGIN' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'
                                    }`}>
                                        {l.action}
                                    </span>
                                </td>
                                <td className="p-4 text-slate-400 font-mono text-xs">{l.sessionId}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
             </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
              <div className="max-w-2xl">
                  <h3 className="text-2xl font-bold text-slate-800 mb-6">Database Connection</h3>
                  
                  <div className="grid gap-4">
                      <button 
                        onClick={() => handleTypeChange('local')}
                        className={`p-6 rounded-xl border-2 text-left transition-all flex items-start gap-4 ${
                            stats?.dbType === 'local' 
                            ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600' 
                            : 'border-slate-200 bg-white hover:border-blue-300'
                        }`}
                      >
                          <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-100">
                              <HardDrive size={24} className="text-blue-600"/>
                          </div>
                          <div>
                              <h4 className="font-bold text-slate-900">Local Database (Simulated File)</h4>
                              <p className="text-sm text-slate-500 mt-1">
                                  Data is stored in the user's local environment using IndexedDB/LocalStorage. Fast, private, and works offline. Use the "Export" button to save to a physical file.
                              </p>
                          </div>
                      </button>

                      <button 
                         onClick={() => handleTypeChange('google_sheets')}
                         className={`p-6 rounded-xl border-2 text-left transition-all flex items-start gap-4 ${
                            stats?.dbType === 'google_sheets' 
                            ? 'border-green-600 bg-green-50 ring-1 ring-green-600' 
                            : 'border-slate-200 bg-white hover:border-green-300'
                        }`}
                      >
                          <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-100">
                              <Cloud size={24} className="text-green-600"/>
                          </div>
                          <div>
                              <h4 className="font-bold text-slate-900">Google Sheets (Cloud)</h4>
                              <p className="text-sm text-slate-500 mt-1">
                                  Seamlessly migrate data to a Google Sheet. Requires API configuration. Allows for centralized management and remote access.
                              </p>
                          </div>
                      </button>
                  </div>

                  <div className="mt-8 p-4 bg-yellow-50 border border-yellow-100 rounded-lg text-sm text-yellow-800 flex gap-3">
                      <AlertTriangle className="shrink-0" size={20} />
                      <p>
                          <strong>Note:</strong> Switching database types may require a data migration step. Ensure you have exported a backup before changing the primary storage engine.
                      </p>
                  </div>
              </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default DatabaseView;