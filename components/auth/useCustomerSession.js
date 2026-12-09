"use client";

import { useEffect, useState } from "react";
import { getCustomerSession } from "@/utils/customerAuth";

/**
 * Current customer session, read from the server (httpOnly cookie) on mount.
 * status: "loading" | "anonymous" | "authenticated".
 */
export default function useCustomerSession() {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;
    getCustomerSession().then((sessionUser) => {
      if (!active) return;
      setUser(sessionUser);
      setStatus(sessionUser ? "authenticated" : "anonymous");
    });
    return () => {
      active = false;
    };
  }, []);

  const signedIn = (nextUser) => {
    setUser(nextUser);
    setStatus(nextUser ? "authenticated" : "anonymous");
  };

  return { user, status, signedIn };
}
