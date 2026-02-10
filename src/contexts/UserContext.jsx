import { createContext, useContext } from 'react';
import { mockCurrentUser } from '../mock';

const UserContext = createContext();

export function UserProvider({ children }) {
  // Always simulate logged-in state with mock user
  const user = mockCurrentUser;
  const token = 'mock-token';
  
  const isAdmin = () => user?.role === 'admin';

  return (
    <UserContext.Provider value={{ user, token, isAdmin }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUserContext() {
  return useContext(UserContext);
}
