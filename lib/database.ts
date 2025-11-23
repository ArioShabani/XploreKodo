// Enhanced LocalStorage-based database for XploreKōdo
// Provides persistence for users, sessions, messages, applications, and job demands
// Includes proper initialization, connection lifecycle, and table structure

export interface DBUser {
  userId: string;
  name: string;
  email: string;
  role: 'admin' | 'student' | 'worker' | 'employer';
  createdAt: string;
  lastLogin?: string;
}

export interface DBSessionLog {
  sessionId: string;
  userId: string;
  action: string;
  timestamp: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface DBMessage {
  messageId: string;
  userId: string;
  sender: 'user' | 'ai';
  content: string;
  translation?: string;
  timestamp: string;
  attachment?: string;
}

export interface DBApplication {
  applicationId: string;
  type: 'student' | 'worker' | 'employer';
  userId?: string;
  data: Record<string, any>;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt?: string;
}

export interface DBKnowledge {
  id: string;
  content: string;
  source: string;
  metadata: Record<string, any>;
  createdAt: string;
}

const STORAGE_KEYS = {
  USERS: 'xk_users',
  SESSIONS: 'xk_sessions',
  MESSAGES: 'xk_messages',
  APPLICATIONS: 'xk_applications',
  CURRENT_USER: 'xk_current_user',
  DB_TYPE: 'xk_db_type',
  KNOWLEDGE_BASE: 'xk_knowledge_base',
  DB_VERSION: 'xk_db_version',
  DB_INITIALIZED: 'xk_db_initialized',
  DB_CONNECTED: 'xk_db_connected'
};

const DB_VERSION = '1.0.0';
let isConnected = false;

// Initialize storage with proper schema
const initStorage = () => {
  if (typeof window === 'undefined') return;
  
  const initialized = localStorage.getItem(STORAGE_KEYS.DB_INITIALIZED);
  if (initialized === DB_VERSION) {
    // Already initialized with current version
    return;
  }

  // Initialize all tables with empty arrays
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.SESSIONS)) {
    localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.MESSAGES)) {
    localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.APPLICATIONS)) {
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.KNOWLEDGE_BASE)) {
    localStorage.setItem(STORAGE_KEYS.KNOWLEDGE_BASE, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.DB_TYPE)) {
    localStorage.setItem(STORAGE_KEYS.DB_TYPE, 'local');
  }

  // Mark as initialized
  localStorage.setItem(STORAGE_KEYS.DB_VERSION, DB_VERSION);
  localStorage.setItem(STORAGE_KEYS.DB_INITIALIZED, DB_VERSION);
  
  console.log('✅ Database initialized with version', DB_VERSION);
};

// Initialize on module load
initStorage();

// Helper functions
const getStorage = <T>(key: string): T[] => {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const setStorage = <T>(key: string, data: T[]): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(data));
};

const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const db = {
  // Connection Management
  connect: (): boolean => {
    if (typeof window === 'undefined') return false;
    try {
      initStorage();
      isConnected = true;
      localStorage.setItem(STORAGE_KEYS.DB_CONNECTED, 'true');
      console.log('✅ Database connected');
      return true;
    } catch (error) {
      console.error('❌ Database connection failed:', error);
      return false;
    }
  },

  disconnect: (): void => {
    isConnected = false;
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.DB_CONNECTED, 'false');
      console.log('🔌 Database disconnected');
    }
  },

  isConnected: (): boolean => {
    if (typeof window === 'undefined') return false;
    return isConnected || localStorage.getItem(STORAGE_KEYS.DB_CONNECTED) === 'true';
  },

  // User Management
  registerUser: (email: string, name: string, role: 'admin' | 'student' | 'worker' | 'employer' = 'student'): DBUser => {
    if (!db.isConnected()) db.connect();
    
    const users = getStorage<DBUser>(STORAGE_KEYS.USERS);
    const existing = users.find(u => u.email === email);
    
    if (existing) {
      // Update last login
      existing.lastLogin = new Date().toISOString();
      setStorage(STORAGE_KEYS.USERS, users);
      return existing;
    }
    
    const newUser: DBUser = {
      userId: generateId(),
      name,
      email,
      role,
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    };
    
    users.push(newUser);
    setStorage(STORAGE_KEYS.USERS, users);
    console.log('✅ User registered:', newUser.userId);
    return newUser;
  },

  getUser: (email: string): DBUser | null => {
    if (!db.isConnected()) db.connect();
    const users = getStorage<DBUser>(STORAGE_KEYS.USERS);
    return users.find(u => u.email === email) || null;
  },

  getUserById: (userId: string): DBUser | null => {
    if (!db.isConnected()) db.connect();
    const users = getStorage<DBUser>(STORAGE_KEYS.USERS);
    return users.find(u => u.userId === userId) || null;
  },

  getAllUsers: (): DBUser[] => {
    if (!db.isConnected()) db.connect();
    return getStorage<DBUser>(STORAGE_KEYS.USERS);
  },

  getCurrentUser: (): DBUser | null => {
    if (typeof window === 'undefined') return null;
    if (!db.isConnected()) db.connect();
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  },

  setCurrentUser: (user: DBUser | null): void => {
    if (typeof window === 'undefined') return;
    if (!db.isConnected()) db.connect();
    if (user) {
      // Update last login
      const users = getStorage<DBUser>(STORAGE_KEYS.USERS);
      const userIndex = users.findIndex(u => u.userId === user.userId);
      if (userIndex >= 0) {
        users[userIndex].lastLogin = new Date().toISOString();
        setStorage(STORAGE_KEYS.USERS, users);
      }
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },

  // Session Management
  logSession: (userId: string, action: string): void => {
    if (!db.isConnected()) db.connect();
    const sessions = getStorage<DBSessionLog>(STORAGE_KEYS.SESSIONS);
    sessions.push({
      sessionId: generateId(),
      userId,
      action,
      timestamp: new Date().toISOString(),
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : undefined
    });
    setStorage(STORAGE_KEYS.SESSIONS, sessions);
  },

  getAllLogs: (): DBSessionLog[] => {
    if (!db.isConnected()) db.connect();
    return getStorage<DBSessionLog>(STORAGE_KEYS.SESSIONS);
  },

  // Message Management
  saveMessage: (userId: string, sender: 'user' | 'ai', content: string, translation?: string, attachment?: string): void => {
    if (!db.isConnected()) db.connect();
    const messages = getStorage<DBMessage>(STORAGE_KEYS.MESSAGES);
    messages.push({
      messageId: generateId(),
      userId,
      sender,
      content,
      translation,
      attachment,
      timestamp: new Date().toISOString()
    });
    setStorage(STORAGE_KEYS.MESSAGES, messages);
  },

  getHistory: (userId: string): DBMessage[] => {
    if (!db.isConnected()) db.connect();
    const messages = getStorage<DBMessage>(STORAGE_KEYS.MESSAGES);
    return messages.filter(m => m.userId === userId).slice(-50); // Last 50 messages
  },

  // Application Management
  saveApplication: (type: 'student' | 'worker' | 'employer', data: Record<string, any>, userId?: string): string => {
    if (!db.isConnected()) db.connect();
    const applications = getStorage<DBApplication>(STORAGE_KEYS.APPLICATIONS);
    const applicationId = generateId();
    
    applications.push({
      applicationId,
      type,
      userId,
      data,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    
    setStorage(STORAGE_KEYS.APPLICATIONS, applications);
    console.log('✅ Application saved:', applicationId);
    return applicationId;
  },

  getApplications: (userId?: string): DBApplication[] => {
    if (!db.isConnected()) db.connect();
    const applications = getStorage<DBApplication>(STORAGE_KEYS.APPLICATIONS);
    if (userId) {
      return applications.filter(a => a.userId === userId);
    }
    return applications;
  },

  updateApplicationStatus: (applicationId: string, status: 'pending' | 'approved' | 'rejected'): boolean => {
    if (!db.isConnected()) db.connect();
    const applications = getStorage<DBApplication>(STORAGE_KEYS.APPLICATIONS);
    const app = applications.find(a => a.applicationId === applicationId);
    if (app) {
      app.status = status;
      app.updatedAt = new Date().toISOString();
      setStorage(STORAGE_KEYS.APPLICATIONS, applications);
      return true;
    }
    return false;
  },

  // Knowledge Base (for PDF content and learning materials)
  addKnowledge: (content: string, source: string, metadata?: Record<string, any>): void => {
    if (!db.isConnected()) db.connect();
    const knowledge = getStorage<DBKnowledge>(STORAGE_KEYS.KNOWLEDGE_BASE);
    knowledge.push({
      id: generateId(),
      content,
      source,
      metadata: metadata || {},
      createdAt: new Date().toISOString()
    });
    setStorage(STORAGE_KEYS.KNOWLEDGE_BASE, knowledge);
  },

  searchKnowledge: (query: string): DBKnowledge[] => {
    if (!db.isConnected()) db.connect();
    const knowledge = getStorage<DBKnowledge>(STORAGE_KEYS.KNOWLEDGE_BASE);
    const lowerQuery = query.toLowerCase();
    return knowledge.filter(k => 
      k.content.toLowerCase().includes(lowerQuery) ||
      k.source.toLowerCase().includes(lowerQuery) ||
      JSON.stringify(k.metadata).toLowerCase().includes(lowerQuery)
    );
  },

  // Statistics
  getStats: () => {
    if (!db.isConnected()) db.connect();
    return {
      userCount: getStorage<DBUser>(STORAGE_KEYS.USERS).length,
      logCount: getStorage<DBSessionLog>(STORAGE_KEYS.SESSIONS).length,
      messageCount: getStorage<DBMessage>(STORAGE_KEYS.MESSAGES).length,
      applicationCount: getStorage<DBApplication>(STORAGE_KEYS.APPLICATIONS).length,
      knowledgeCount: getStorage<DBKnowledge>(STORAGE_KEYS.KNOWLEDGE_BASE).length,
      dbType: localStorage.getItem(STORAGE_KEYS.DB_TYPE) || 'local',
      dbVersion: DB_VERSION,
      isConnected: db.isConnected()
    };
  },

  // Database Type
  setDatabaseType: (type: 'local' | 'google_sheets'): void => {
    if (!db.isConnected()) db.connect();
    localStorage.setItem(STORAGE_KEYS.DB_TYPE, type);
  },

  // Export
  exportDatabase: (): void => {
    if (!db.isConnected()) db.connect();
    const exportData = {
      users: getStorage<DBUser>(STORAGE_KEYS.USERS),
      sessions: getStorage<DBSessionLog>(STORAGE_KEYS.SESSIONS),
      messages: getStorage<DBMessage>(STORAGE_KEYS.MESSAGES),
      applications: getStorage<DBApplication>(STORAGE_KEYS.APPLICATIONS),
      knowledge: getStorage<DBKnowledge>(STORAGE_KEYS.KNOWLEDGE_BASE),
      exportedAt: new Date().toISOString(),
      version: DB_VERSION
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `xplorekodo-export-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  // Get table structure info (for admin)
  getTableStructure: () => {
    return {
      users: {
        primaryKey: 'userId',
        columns: ['userId', 'name', 'email', 'role', 'createdAt', 'lastLogin'],
        indexes: ['email', 'role']
      },
      sessions: {
        primaryKey: 'sessionId',
        columns: ['sessionId', 'userId', 'action', 'timestamp', 'userAgent'],
        indexes: ['userId', 'timestamp']
      },
      messages: {
        primaryKey: 'messageId',
        columns: ['messageId', 'userId', 'sender', 'content', 'translation', 'timestamp', 'attachment'],
        indexes: ['userId', 'timestamp']
      },
      applications: {
        primaryKey: 'applicationId',
        columns: ['applicationId', 'type', 'userId', 'data', 'status', 'createdAt', 'updatedAt'],
        indexes: ['userId', 'type', 'status']
      },
      knowledge: {
        primaryKey: 'id',
        columns: ['id', 'content', 'source', 'metadata', 'createdAt'],
        indexes: ['source']
      }
    };
  }
};

// Auto-connect on module load
if (typeof window !== 'undefined') {
  db.connect();
  
  // Auto-disconnect on page unload
  window.addEventListener('beforeunload', () => {
    db.disconnect();
  });
}
