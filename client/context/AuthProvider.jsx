// src/context/AuthProvider.jsx
import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";

const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [authUser, setAuthUser] = useState(
        JSON.parse(localStorage.getItem("authUser")) || null
    );

    // Update localStorage when token changes
    useEffect(() => {
        if (token) {
            localStorage.setItem("token", token);
        } else {
            localStorage.removeItem("token");
        }
    }, [token]);

    // Update localStorage when authUser changes
    useEffect(() => {
        if (authUser) {
            localStorage.setItem("authUser", JSON.stringify(authUser));
        } else {
            localStorage.removeItem("authUser");
        }
    }, [authUser]);

    const login = (userData, userToken) => {
        setToken(userToken);
        setAuthUser(userData);
    };

    const logout = () => {
        setToken(null);
        setAuthUser(null);
    };

    const value = {
        token,
        authUser,
        login,
        logout,
        setAuthUser
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;