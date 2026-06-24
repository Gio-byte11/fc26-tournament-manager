import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  onAuthStateChanged,
} from "firebase/auth";

import {
  auth,
} from "../services/firebase";

import {
  getUserRole,
} from "../services/userService";

const AuthContext =
  createContext();

export function AuthProvider({
  children,
}) {

  const [user,
    setUser] =
    useState(null);

  const [role,
    setRole] =
    useState(null);

  const [loading,
    setLoading] =
    useState(true);

  useEffect(() => {

    const unsubscribe =
     onAuthStateChanged(
  auth,
  async (
    currentUser
  ) => {

    setUser(
      currentUser
    );

    if (
      currentUser
    ) {

      const userRole =
        await getUserRole(
          currentUser.uid
        );

      setRole(
        userRole
      );

    }
    else {

      setRole(
        null
      );

    }

    setLoading(
      false
    );

  }
);

    return unsubscribe;

  }, []);

  return (

    <AuthContext.Provider
      value={{
        user,
        role,
      }}
    >

      {
        !loading &&
        children
      }

    </AuthContext.Provider>

  );

}

export function useAuth() {

  return useContext(
    AuthContext
  );

}