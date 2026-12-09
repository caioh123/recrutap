import React, { useEffect, useState } from "react";
import { Sidebar } from "../../components/ui/sidebar";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { CurrentUser, getUser } from "../../services/user";

interface LayoutProps {
  children: React.ReactNode; 

}

export const Layout = ({ children }: LayoutProps) => {
  const location = useLocation()
  const navigate = useNavigate()
  const {logout} = useAuth()

  const [user, setUser] = useState<CurrentUser | null>(null)

  const isLoginPage = location.pathname === "/"

  useEffect(() => {
    if (isLoginPage || user) return
    getUser().then(setUser).catch((error) => {
      console.error("Error fetching current user: ", error)
    })
  }, [isLoginPage, user])

  const handleLogout = () => {
    logout()
    setUser(null)
    navigate("/")
  }
  return (
    <div style={{ display: "flex", height: "100vh", width: "100%"}}>
      <main style={{    width: "100%", height: "100%" }}>{children}</main>
      {!isLoginPage && <Sidebar user={user} onLogout={handleLogout} />}
      
    </div>
  );
};
