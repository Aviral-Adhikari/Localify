import React, { useState } from "react";
import auth from "@react-native-firebase/auth";

import Dashboard from "./src/screens/Dashboard";
import Login from "./src/screens/Login";
import Signup from "./src/screens/Signup";
import ExplorePlace from "./src/screens/ExplorePlace";
import ExploreFood from "./src/screens/ExploreFood";
import BottomNavbar from "./src/components/BottomNavbar";
import SpecificPage, { SpecificItem } from "./src/screens/SpecificPage";
import SupportScreen from "./src/screens/SupportScreen";
import PersonalizationScreen from "./src/screens/PersonalizationScreen";

type ScreenState =
  | "login"
  | "signup"
  | "support"
  | "personalize"
  | "dashboard"
  | "explorePlace"
  | "exploreFood"
  | "specific";

export default function App() {
  // For demo: start with signup to illustrate first-time flow
  const [screen, setScreen] = useState<ScreenState>("signup");
  const [selectedItem, setSelectedItem] = useState<SpecificItem | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isNewUser, setIsNewUser] = useState(true);

  const handleLogout = async () => {
    if (auth().currentUser) {
      await auth().signOut();
    }
    setIsLoggedIn(false);
    setScreen(isNewUser ? "signup" : "login");
  };

  // Returning user flow: Login -> Dashboard
  if (screen === "login") {
    return (
      <Login
        goBack={() => {
          setIsLoggedIn(true);
          setScreen("dashboard");
        }}
        goSignup={() => setScreen("signup")}
      />
    );
  }

  // First-time user flow: Signup -> Support -> Personalize -> Dashboard
  if (screen === "signup") {
    return (
      <Signup
        goBack={() => {
          setIsLoggedIn(true);
          setIsNewUser(false);
          setScreen("support");
        }}
        goLogin={() => setScreen("login")}
      />
    );
  }

  if (screen === "support") {
    return (
      <SupportScreen
        onSkip={() => setScreen("personalize")}
        goNext={() => setScreen("personalize")}
      />
    );
  }

  if (screen === "personalize") {
    return (
      <PersonalizationScreen
        onSkip={() => setScreen("dashboard")}
        goNext={() => setScreen("dashboard")}
      />
    );
  }

  if (screen === "explorePlace") {
    return (
      <>
        <ExplorePlace
          goBack={() => setScreen("dashboard")}
          onSelect={(item) => {
            setSelectedItem(item);
            setScreen("specific");
          }}
        />
        <BottomNavbar currentScreen={screen} setScreen={(s) => setScreen(s)} />
      </>
    );
  }

  if (screen === "exploreFood") {
    return (
      <>
        <ExploreFood
          goBack={() => setScreen("dashboard")}
          onSelect={(item) => {
            setSelectedItem(item);
            setScreen("specific");
          }}
        />
        <BottomNavbar currentScreen={screen} setScreen={(s) => setScreen(s)} />
      </>
    );
  }

  if (screen === "specific" && selectedItem) {
    return <SpecificPage item={selectedItem} />;
  }

  // Default: Dashboard (navbar visible)
  return (
    <>
      <Dashboard
        loggedIn={isLoggedIn}
        goLogin={() => setScreen("login")}
        goSignup={() => setScreen("signup")}
        goExplorePlace={() => setScreen("explorePlace")}
        goExploreFood={() => setScreen("exploreFood")}
        onLogout={handleLogout}
      />
      <BottomNavbar currentScreen={screen} setScreen={(s) => setScreen(s)} />
    </>
  );
}
