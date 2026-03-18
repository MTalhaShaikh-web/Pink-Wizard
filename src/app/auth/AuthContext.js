import { createContext } from 'react'

// Keep AuthContext in a separate module so HMR/Fast Refresh
// doesn't create incompatible context instances.
export const AuthContext = createContext(null)

