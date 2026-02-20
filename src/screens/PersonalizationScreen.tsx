import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function PersonalizationScreen({
  onSkip,
  goNext,
}: {
  onSkip: () => void;
  goNext: () => void;
}) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <Ionicons name="sparkles-outline" size={24} color="#7425eb" />
        <Text style={styles.title}>Personalize Your Experience</Text>
      </View>

      <Text style={styles.desc}>
        Demo personalization. Select preferences if you want, or skip.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Pick Interests</Text>
        <View style={styles.pillRow}>
          {["Food", "Hidden Gems", "Hiking", "Culture"].map((p) => (
            <View key={p} style={styles.pill}>
              <Text style={styles.pillText}>{p}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.skipBtn} onPress={onSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.nextBtn} onPress={goNext}>
          <Text style={styles.nextText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: "#F8FAFC", padding: 16, justifyContent: "center" },
  header: { alignItems: "center", marginBottom: 12, gap: 6 },
  title: { fontSize: 20, fontWeight: "700", textAlign: "center" },
  desc: { textAlign: "center", color: "#555", marginBottom: 16 },
  card: { backgroundColor: "#fff", padding: 16, borderRadius: 12, borderWidth: 1, borderColor: "#E5E7EB" },
  cardTitle: { fontWeight: "700", marginBottom: 8 },
  pillRow: { flexDirection: "row", gap: 8, flexWrap: "wrap", justifyContent: "center" },
  pill: { backgroundColor: "#E5E7EB", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8 },
  pillText: { fontSize: 12, fontWeight: "600" },
  actions: { flexDirection: "row", justifyContent: "space-between", marginTop: 20 },
  skipBtn: { paddingVertical: 12, paddingHorizontal: 16, borderRadius: 10, borderWidth: 1, borderColor: "#E5E7EB" },
  skipText: { fontWeight: "700", color: "#555" },
  nextBtn: { paddingVertical: 12, paddingHorizontal: 16, borderRadius: 10, backgroundColor: "#7425eb" },
  nextText: { fontWeight: "700", color: "#fff" },
});
