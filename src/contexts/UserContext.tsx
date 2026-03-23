import { createContext, useContext, useState, ReactNode } from 'react';

type UserRole = 'admin' | 'user';

interface UserContextType {
  role: UserRole;
  toggleRole: () => void;
  isAdmin: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>('user');

  const toggleRole = () => {
    setRole(prev => prev === 'admin' ? 'user' : 'admin');
  };

  return (
    <UserContext.Provider value={{ role, toggleRole, isAdmin: role === 'admin' }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
}
