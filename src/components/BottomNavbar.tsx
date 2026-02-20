import React from "react";
import { View, TouchableOpacity, Text, StyleSheet, SafeAreaView } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

type MainScreen = "dashboard" | "exploreFood" | "explorePlace";

export default function BottomNavbar({
  currentScreen,
  setScreen,
}: {
  currentScreen: string;
  setScreen: (screen: MainScreen) => void;
}) {
  const isActive = (key: MainScreen) => currentScreen === key;
  const activeColor = "#7425eb";
  const inactiveColor = "#777";

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.navbar}>
        <NavItem
          label="Home"
          icon="home-outline"
          active={isActive("dashboard")}
          onPress={() => setScreen("dashboard")}
          activeColor={activeColor}
          inactiveColor={inactiveColor}
        />
        <NavItem
          label="Food"
          icon="restaurant-outline"
          active={isActive("exploreFood")}
          onPress={() => setScreen("exploreFood")}
          activeColor={activeColor}
          inactiveColor={inactiveColor}
        />
        <NavItem
          label="Place"
          icon="location-outline"
          active={isActive("explorePlace")}
          onPress={() => setScreen("explorePlace")}
          activeColor={activeColor}
          inactiveColor={inactiveColor}
        />
      </View>
    </SafeAreaView>
  );
}

function NavItem({
  label,
  icon,
  active,
  onPress,
  activeColor,
  inactiveColor,
}: {
  label: string;
  icon: string;
  active: boolean;
  onPress: () => void;
  activeColor: string;
  inactiveColor: string;
}) {
  const color = active ? activeColor : inactiveColor;
  return (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <Ionicons name={icon as any} size={24} color={color} />
      <Text style={[styles.itemLabel, { color }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#fff",
  },
  navbar: {
    height: 60,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: -2 },
  },
  item: {
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  itemLabel: {
    fontSize: 12,
    fontWeight: "600",
    marginTop: 2,
  },
});
