"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { HomesoukLogo, ProfileImage } from "../../../public";
import {
  ArrowSwapVertical,
  ChartSquare,
  HambergerMenu,
  Home,
  InfoCircle,
  LogoutCurve,
  Notification,
  ProfileCircle,
  ReceiptItem,
  CloseCircle,
  Menu,
  Heart,
} from "iconsax-react";
import SearchInput from "../inputs/SearchInput";
import MiniModal from "../modal/Minimodal";

const AppPanel = () => {
  const [accountType, setAccountType] = useState("buyer"); // ["buyer", "seller"
  const [isTrue, setIsTrue] = useState(false);
  const [activeMenu, setActiveMenu] = useState<boolean>(false);
  const pathname = usePathname();
  const router = useRouter();

  const navLinks: {
    name: string;
    href: string;
    icon: string | React.ReactNode;
    accountType?: string;
  }[] = [
    {
      name: "Explore Homes",
      href: "/",
      icon: <ChartSquare size="24" variant="Bold" />,
      accountType: "buyer",
    },
    {
      name: "My Favourites",
      href: "/favourites",
      icon: <Heart size="24" variant="Bold" />,
      accountType: "buyer",
    },
    {
      name: "My Homes",
      href: "/myhomes",
      icon: <Home size="24" variant="Bold" />,
      accountType: "seller",
    },
    {
      name: "My List",
      href: "/lists",
      icon: <HambergerMenu size="24" variant="Bold" />,
      accountType: "seller",
    },
    {
      name: "Subscription",
      href: "/subscription",
      icon: <ReceiptItem size="24" variant="Bold" />,
      accountType: "seller",
    },
    {
      name: "Home Swap",
      href: "/homeswap",
      icon: <ArrowSwapVertical size="24" variant="Bold" />,
    },
    {
      name: "Notification",
      href: "/notification",
      icon: <Notification size="24" variant="Bold" />,
    },
    {
      name: "My Profile",
      href: "/profile",
      icon: <ProfileCircle size="24" variant="Bold" />,
    },
  ];

  const handleRouteChange = () => {
    router.push("/profile");
  };

  const handleLogout = () => {
    router.push("/signin");
  };

  const handleMenuBarClick = () => {
    setActiveMenu(!activeMenu);
  };

  return (
    <>
      <div className="App-panel">
        <div className="App-panel__container">
          <div className="App-panel__navigation">
            <div
              className={
                activeMenu
                  ? "App-panel__navigation__sidebar active"
                  : "App-panel__navigation__sidebar"
              }
            >
              <div className="App-panel-sidebar-header">
                <div className="App-panel-sidebar-logo">
                  <Image src={HomesoukLogo} alt="Homesouk Logo" />
                </div>
                <div className="App-panel-sidebar-profile mt-[3rem]">
                  <Image
                    src={ProfileImage}
                    alt="Profile Image"
                    width={92}
                    height={92}
                    style={{ borderRadius: "50%" }}
                  />
                  <h2>Indica Watson</h2>
                </div>
              </div>
              <div className="App-panel-links">
                {navLinks.map((link) => {
                  if (link.accountType) {
                    if (link.accountType === accountType) {
                      return (
                        <Link
                          href={link.href}
                          key={link.href}
                          onClick={() => setActiveMenu(false)}
                        >
                          <span
                            className={`App-panel-link ${
                              pathname === link.href ? "active" : ""
                            }`}
                          >
                            <span className="App-panel-link__name">
                              {link.icon}
                              {link.name}
                            </span>
                          </span>
                        </Link>
                      );
                    }
                  } else {
                    return (
                      <Link href={link.href} key={link.href}>
                        <span
                          className={`App-panel-link ${
                            pathname === link.href ? "active" : ""
                          }`}
                        >
                          <span className="App-panel-link__name">
                            {link.icon}
                            {link.name}
                          </span>
                        </span>
                      </Link>
                    );
                  }
                })}
              </div>
              <div className="App-panel__sidebar-footer mt-[3rem]">
                <Link href="/help" onClick={() => setActiveMenu(false)}>
                  <span className="App-panel-link__name">
                    <InfoCircle size="24" variant="Bold" />
                    Help Center
                  </span>
                </Link>
                <p
                  role="button"
                  onClick={() => {
                    setActiveMenu(false);
                    setIsTrue(true);
                  }}
                >
                  <LogoutCurve size="24" color="#F44F4F" variant="Bold" />
                  Log Out
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="App-panel__navigation__topbar">
          <div className="App-panel__navigation-left">
            <h1>Welcome, Alice</h1>
            <p>Have a great shopping experience</p>
          </div>
          <div className="App-panel__navigation-right">
            <div className="navigation__search">
              <SearchInput value="" onChange={(value) => console.log(value)} />
            </div>
            <Notification
              size="30"
              variant="Outline"
              role="button"
              onClick={() => router.push("/notification")}
            />
            <p role="button" onClick={() => router.push("/profile")}>
              Aliciae
            </p>
            <Image
              src={ProfileImage}
              alt="Profile Image"
              width={40}
              height={40}
              style={{
                borderRadius: "50%",
                cursor: "pointer",
              }}
              onClick={handleRouteChange}
            />
            <div className="App__panel-mobilenavigation">
              {activeMenu ? (
                <CloseCircle
                  size="26"
                  variant="Bold"
                  onClick={handleMenuBarClick}
                  color="#024959"
                  cursor="pointer"
                />
              ) : (
                <Menu
                  size="26"
                  variant="Bold"
                  onClick={handleMenuBarClick}
                  color="#024959"
                  cursor="pointer"
                />
              )}
            </div>
          </div>
        </div>
      </div>
      <MiniModal
        visible={isTrue}
        onCanel={() => setIsTrue(false)}
        closable={true}
      >
        <div className="App__logoutmodal">
          <h1>Are you sure you want to log out?</h1>
          <div className="logoutbuttons">
            <button onClick={handleLogout}>Yes</button>
            <button onClick={() => setIsTrue(false)}>No</button>
          </div>
        </div>
      </MiniModal>
    </>
  );
};

export default AppPanel;
