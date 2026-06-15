import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    localStorage.getItem("quizUser") || ""
  );

  useEffect(() => {
    if (user) {
      localStorage.setItem("quizUser", user);
    } else {
      localStorage.removeItem("quizUser");
    }
  }, [user]);

  const login = (username) => {
    setUser(username.trim());
  };

  const logout = () => {
    setUser("");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: Boolean(user),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
