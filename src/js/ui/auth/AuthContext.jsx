import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

import {
  api,
  clearStoredTokens,
  getStoredTokens,
  onTokensChange,
  setStoredTokens,
} from "../../repository/network/api/client";

const AuthContext = createContext(null);

function decodeAccessToken(token) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1] || ""));
    return {
      id: payload.user_id,
      username: payload.username,
    };
  } catch (_e) {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [tokens, setTokens] = useState(getStoredTokens());
  const [user, setUser] = useState(() =>
    tokens.access ? decodeAccessToken(tokens.access) : null
  );

  useEffect(() => {
    onTokensChange(({ access, refresh }) => {
      setTokens({ access, refresh });
      setUser(access ? decodeAccessToken(access) : null);
    });
    return () => onTokensChange(() => {});
  }, []);

  async function login(username, password) {
    const data = await api.post(
      "/token/",
      { username, password },
      { auth: false }
    );
    setStoredTokens({ access: data.access, refresh: data.refresh });
    const decoded = decodeAccessToken(data.access);
    setUser(decoded);
    return decoded;
  }

  function logout() {
    clearStoredTokens();
    setTokens({ access: null, refresh: null });
    setUser(null);
  }

  const value = useMemo(
    () => ({
      user,
      accessToken: tokens.access,
      refreshToken: tokens.refresh,
      isAuthenticated: Boolean(tokens.access),
      login,
      logout,
    }),
    [tokens.access, tokens.refresh, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
