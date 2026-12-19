import { createContext, useContext, useMemo } from "react";

import { useCurrentUser, useSignOut } from "@/hooks/use-account";
import { useSignIn } from "@/hooks/use-auth";
import type { IUser } from "@/types/auth.type";

interface AuthContextType {
  user: IUser | null;
  isLoading: boolean;
  signIn: ReturnType<typeof useSignIn>;
  signOut: ReturnType<typeof useSignOut>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const signIn = useSignIn();
  const signOut = useSignOut();

  const { data: userData, isLoading } = useCurrentUser();

  const isAuthenticated = !!userData;

  const value: AuthContextType = useMemo(
    () => ({
      user: userData?.data ?? null,
      isLoading,
      isAuthenticated,
      signIn,
      signOut,
    }),
    [userData, isLoading, isAuthenticated, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
