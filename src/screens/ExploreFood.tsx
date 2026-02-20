import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function ExploreFood({
  goBack,
  onSelect,
}: {
  goBack: () => void;
  onSelect: (item: {
    title: string;
    desc: string;
    img: string;
    rating?: number;
    highlights?: string[];
    thingsToDo?: string[];
    type: "place" | "food";
  }) => void;
}) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={18} color="#000" />
          <Text style={styles.exploring}>Exploring, Location</Text>
        </View>
        <TouchableOpacity onPress={goBack}>
          <Ionicons name="arrow-back-outline" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.searchRow}>
          <View style={styles.searchInputWrapper}>
            <Ionicons name="search-outline" size={18} color="#777" />
            <TextInput placeholder="Search" style={styles.searchInput} />
          </View>
          <TouchableOpacity style={styles.filterBtn}>
            <Text style={styles.filterText}>Filter</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Local Food Spots</Text>

        <FoodItem
          title="Honacha Bhatti"
          desc="Traditional Newari food"
          img="https://github.com/Aviral-Adhikari/LocalifyApp/blob/main/NewariExperience.jpg?raw=true"
          onSelect={onSelect}
        />

        <FoodItem
          title="Thakali Kitchen"
          desc="Authentic Thakali meals"
          img="https://github.com/Aviral-Adhikari/LocalifyApp/blob/main/NewariExperience.jpg?raw=true"
          onSelect={onSelect}
        />

        <View style={styles.thumbRow}>
          <View style={styles.thumbItem}>
            <View style={styles.thumbImage} />
            <Text style={styles.thumbLabel}>Place 1</Text>
          </View>
          <View style={styles.thumbItem}>
            <View style={styles.thumbImage} />
            <Text style={styles.thumbLabel}>Place 1</Text>
          </View>
          <View style={styles.thumbItem}>
            <View style={styles.thumbImage} />
            <Text style={styles.thumbLabel}>Place 1</Text>
          </View>
          <TouchableOpacity style={styles.viewMorePill}>
            <Text style={styles.viewMorePillText}>View More</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}

function FoodItem({
  title,
  desc,
  img,
  onSelect,
}: {
  title: string;
  desc: string;
  img: string;
  onSelect: (item: {
    title: string;
    desc: string;
    img: string;
    rating?: number;
    highlights?: string[];
    thingsToDo?: string[];
    type: "place" | "food";
  }) => void;
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        onSelect({
          title,
          desc,
          img,
          type: "food",
          rating: 4,
          highlights: ["Authentic", "Popular", "Budget"],
          thingsToDo: ["Taste", "Photo", "Share"],
        })
      }
      activeOpacity={0.8}
    >
      <Image source={{ uri: img }} style={styles.image} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.desc}>{desc}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 40,
    paddingBottom: 8,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  exploring: {
    fontSize: 14,
    fontWeight: "600",
  },

  content: {
    padding: 16,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
  },

  image: {
    height: 140,
    borderRadius: 12,
    marginBottom: 8,
  },

  title: {
    fontWeight: "700",
  },

  desc: {
    fontSize: 12,
    color: "#555",
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },

  searchInputWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 24,
    paddingHorizontal: 12,
    height: 40,
    gap: 8,
  },

  searchInput: {
    flex: 1,
  },

  filterBtn: {
    backgroundColor: "#E5E7EB",
    paddingHorizontal: 16,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  filterText: {
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },

  thumbRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 8,
    marginBottom: 16,
  },

  thumbItem: {
    alignItems: "center",
    width: 70,
  },

  thumbImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: "#E5E7EB",
    marginBottom: 6,
  },

  thumbLabel: {
    fontSize: 12,
  },

  viewMorePill: {
    backgroundColor: "#E5E7EB",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },

  viewMorePillText: {
    fontWeight: "600",
  },

});
