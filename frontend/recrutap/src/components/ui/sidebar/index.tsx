import React from "react";
import { useState } from "react";
import {
  SidebarContainer,
  UserAvatar,
  UserName,
  UserEmail,
  NavMenu,
  NavList,
  NavItem,
  LogoutButton,
} from "./styles";
import { useNavigate } from "react-router-dom";
import { ChevronDown, ChevronRight, LogOut, } from "lucide-react";
import { CurrentUser } from "../../../services/user";

interface SidebarProps {
  user: CurrentUser | null;
  onLogout: () => void;
}

const getInitials = (name: string) =>  (
  name.split(" ")
  .filter(Boolean)
  .slice(0, 2)
  .map((part) => part[0].toUpperCase())
  .join("")
)


export const Sidebar = ({ user, onLogout }: SidebarProps) => {
  const [activeItem, setActiveItem] = useState("");
  const [expandedMenu, setExpandedMenu] = useState<string[]>([]);


  const navigate = useNavigate()

  const handleNavigation = (path: string) => {
    setActiveItem(path)
    navigate(`/${path}`)
  }

  const toggleMenu = (item: string) => {
    if (expandedMenu.includes(item)) {
      setExpandedMenu(expandedMenu.filter((i) => i !== item))
    } else {
      setExpandedMenu([...expandedMenu, item])
    }
  }

  const isMenuExpanded = (item: string) => expandedMenu.includes(item);



  return (
    <SidebarContainer>
<UserAvatar>{user ? getInitials(user.name) : ""}</UserAvatar>

<UserName>{user?.name ?? ""}</UserName>
<UserEmail>{user?.email ?? ""}</UserEmail>

      <NavMenu>
        <NavList>
          <NavItem
            data-active={activeItem === ""}
            onClick={() => handleNavigation("dashboard")}>Dashboard</NavItem>
          <NavItem
            data-active={activeItem.includes("candidates")}
            onClick={() => toggleMenu("candidates")}>
            Candidates
            {isMenuExpanded("candidates") ?
              <ChevronDown size={20} /> :
              <ChevronRight size={20} />
            }
          </NavItem>
          {isMenuExpanded("candidates") && (
            <>
              <NavItem onClick={() => handleNavigation("candidates")}>All Candidates</NavItem>
              <NavItem onClick={() => handleNavigation("candidates/find")}>Find Candidates</NavItem>
            </>
          )}
          <NavItem
            data-active={activeItem.includes("jobs")}
            onClick={() => toggleMenu("jobs")}>
            Jobs
            {isMenuExpanded("jobs") ?
              <ChevronDown size={20} /> :
              <ChevronRight size={20} />
            }
          </NavItem>
          {isMenuExpanded("jobs") && (
            <>
              <NavItem onClick={() => handleNavigation("jobs")}>All Jobs</NavItem>
              <NavItem onClick={() => handleNavigation("jobs/find")}>Find Jobs</NavItem>
            </>
          )}
        </NavList>
      </NavMenu>

      <LogoutButton onClick={onLogout}>Logout
        <LogOut size={20} />
      </LogoutButton>
    </SidebarContainer>
  )
}