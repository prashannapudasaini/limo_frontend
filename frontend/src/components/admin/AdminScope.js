import { createContext, useContext } from 'react';

// True only inside the admin shell. Shared components (Badge, Button) read it
// to switch to the light admin palette; the public site never sets it.
export const AdminScopeContext = createContext(false);
export const useInAdmin = () => useContext(AdminScopeContext);
