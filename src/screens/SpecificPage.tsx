import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Platform,
  StatusBar,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export type SpecificItem = {
  title: string;
  desc: string;
  img: string;
  rating?: number;
  highlights?: string[];
  thingsToDo?: string[];
  type: "place" | "food";
};

export default function SpecificPage({ item }: { item: SpecificItem }) {
  const rating = Math.max(0, Math.min(5, item.rating ?? 3));
  const filled = Math.floor(rating);
  const half = rating - filled >= 0.5;
  const empty = 5 - filled - (half ? 1 : 0);

  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.content}>
        <Image source={{ uri: item.img }} style={styles.hero} />

        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>Description</Text>
        <Text style={styles.description}>{item.desc}</Text>

        <View style={styles.row}>
          <Text style={styles.subtitle}>Review By Locals</Text>
          <View style={styles.ratingRow}>
            {Array.from({ length: filled }).map((_, i) => (
              <Ionicons key={`f-${i}`} name="star" size={16} color="#f59e0b" />
            ))}
            {half && <Ionicons name="star-half" size={16} color="#f59e0b" />}
            {Array.from({ length: empty }).map((_, i) => (
              <Ionicons key={`e-${i}`} name="star-outline" size={16} color="#f59e0b" />
            ))}
          </View>
        </View>

        <Text style={styles.subtitle}>Highlights</Text>
        <View style={styles.pillRow}>
          {(item.highlights ?? ["Scenic", "Quiet", "Local"]).map((h, idx) => (
            <View key={`${h}-${idx}`} style={styles.pill}>
              <Text style={styles.pillText}>{h}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.subtitle}>Things to Do</Text>
        <View style={styles.pillRow}>
          {(item.thingsToDo ?? ["Walk", "Photo", "Tea"]).map((h, idx) => (
            <View key={`${h}-${idx}`} style={styles.pillAlt}>
              <Text style={styles.pillText}>{h}</Text>
            </View>
          ))}
        </View>

        <View style={styles.mapCard}>
          <View style={styles.mapHeader}>
            <Ionicons name="location-outline" size={18} color="#000" />
            <Text style={styles.mapTitle}>On Map</Text>
          </View>
          <View style={styles.mapPlaceholder} />
          <TouchableOpacity style={styles.mapButton}>
            <Ionicons name="map-outline" size={18} color="#fff" />
            <Text style={styles.mapButtonText}> Open Map</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingTop: Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + 8 : 8,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 20,
  },
  hero: {
    width: "100%",
    height: 180,
    borderRadius: 16,
    marginBottom: 16,
    backgroundColor: "#E5E7EB",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 6,
    marginTop: 4,
  },
  description: {
    fontSize: 12,
    color: "#555",
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: "row",
    gap: 2,
  },
  pillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 12,
  },
  pill: {
    backgroundColor: "#EFE7FF",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  pillAlt: {
    backgroundColor: "#E5E7EB",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  pillText: {
    fontSize: 12,
    fontWeight: "600",
  },
  mapCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  mapHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },
  mapTitle: {
    fontSize: 14,
    fontWeight: "700",
  },
  mapPlaceholder: {
    width: "100%",
    height: 140,
    backgroundColor: "#CBD5E1",
    borderRadius: 12,
    marginBottom: 12,
  },
  mapButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#7425eb",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignSelf: "center",
  },
  mapButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
});
