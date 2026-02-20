import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function Dashboard({
  loggedIn,
  goLogin,
  goSignup,
  goExplorePlace,
  goExploreFood,
  onLogout,
}: {
  loggedIn: boolean;
  goLogin: () => void;
  goSignup: () => void;
  goExplorePlace: () => void;
  goExploreFood: () => void;
  onLogout: () => void;
}) {
  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.exploring}>📍 Exploring</Text>
            <Text style={styles.location}>Kathmandu</Text>
          </View>

          <View style={styles.headerRight}>
            {!loggedIn ? (
              <>
                <TouchableOpacity style={styles.authBtn} onPress={goLogin}>
                  <Text style={styles.authBtnText}>Login</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.authBtn} onPress={goSignup}>
                  <Text style={styles.authBtnText}>Signup</Text>
                </TouchableOpacity>
              </>
            ) : (
              <TouchableOpacity style={styles.authBtn} onPress={onLogout}>
                <Text style={styles.authBtnText}>Logout</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* SEARCH */}
        <TextInput
          style={styles.searchBar}
          placeholder="Search places, food, hotels"
        />

        {/* BANNER */}
        <Image
          source={{
            uri: "https://github.com/ificodeinclusive/ificodeweb/blob/main/images/banner.png?raw=true",
          }}
          style={styles.heroImage}
        />

        {/* CATEGORIES */}
        <View style={styles.categoryRow}>
          {["Food", "Spots", "Hidden-Gems"].map((item) => (
            <View key={item} style={styles.categoryPill}>
              <Text style={styles.categoryText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* HIDDEN GEMS */}
        <SectionHeader
          title="Hidden Gems Near You"
          onPress={goExplorePlace}   // ✅ ExplorePlace.tsx
        />
        <View style={styles.cardRow}>
          <PlaceCard
            title="Kispang Gaupalika"
            desc="1 hour away"
            img="https://github.com/Aviral-Adhikari/LocalifyApp/blob/main/KispangGaupali.png?raw=true"
          />
          <PlaceCard
            title="Rani Jhula"
            desc="1 hour away"
            img="https://github.com/Aviral-Adhikari/LocalifyApp/blob/main/RaniJhula.jpg?raw=true"
          />
        </View>

        {/* LOVED BY LOCALS */}
        <SectionHeader
          title="Loved By Locals"
          onPress={goExplorePlace}   // ✅ ExplorePlace.tsx
        />
        <PlaceCard
          title="Barabise"
          desc="Popular local destination"
          img="https://github.com/Aviral-Adhikari/LocalifyApp/blob/main/Barabise.jpg?raw=true"
          full
        />

        {/* LOCAL FOOD SPOTS */}
        <SectionHeader
          title="Local Food Spots"
          onPress={goExploreFood}    // ✅ ExploreFood.tsx
        />
        <View style={styles.cardRow}>
          <PlaceCard
            title="Honacha Bhatti"
            desc="Traditional Newari food"
            img="https://github.com/Aviral-Adhikari/LocalifyApp/blob/main/NewariExperience.jpg?raw=true"
          />
          <PlaceCard
            title="Thakali Kitchen"
            desc="Authentic Thakali cuisine"
            img="https://github.com/Aviral-Adhikari/LocalifyApp/blob/main/NewariExperience.jpg?raw=true"
          />
        </View>

        {/* MAP SECTION */}
        <View style={styles.mapCard}>
          <Text style={styles.mapTitle}>Discover on Map</Text>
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

/* ---------- COMPONENTS ---------- */

function SectionHeader({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <TouchableOpacity onPress={onPress} style={styles.viewMoreBtn}>
        <Text style={styles.viewMoreText}>View More →</Text>
      </TouchableOpacity>
    </View>
  );
}

function PlaceCard({
  title,
  desc,
  img,
  full,
}: {
  title: string;
  desc: string;
  img: string;
  full?: boolean;
}) {
  return (
    <View style={[styles.placeCard, full && { width: "100%" }]}>
      <Image source={{ uri: img }} style={styles.cardImage} />
      <Text style={styles.placeTitle}>{title}</Text>
      <Text style={styles.placeDesc}>{desc}</Text>
    </View>
  );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 80,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
  },
  headerRight: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },

  exploring: {
    fontSize: 12,
    color: "#777",
  },

  location: {
    fontSize: 18,
    fontWeight: "700",
  },

  searchBar: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginVertical: 15,
  },

  heroImage: {
    width: "100%",
    height: 160,
    borderRadius: 16,
    marginBottom: 14,
  },

  categoryRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },

  categoryPill: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },

  categoryText: {
    fontSize: 12,
    fontWeight: "600",
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: 6,
    marginBottom: 8,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    flexShrink: 1, // prevents wrapping issue
  },

  viewMoreBtn: {
    paddingLeft: 10,
  },

  viewMoreText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#7425eb",
  },

  cardRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 14,
  },

  placeCard: {
    width: 160,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 10,
  },

  cardImage: {
    height: 90,
    borderRadius: 10,
    marginBottom: 6,
  },

  placeTitle: {
    fontWeight: "700",
  },

  placeDesc: {
    fontSize: 12,
    color: "#555",
  },

  mapCard: {
    backgroundColor: "#E8F1FF",
    padding: 16,
    borderRadius: 16,
    marginTop: 20,
    alignItems: "center",
  },

  mapTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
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
    backgroundColor: "#502be4",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
  },

  mapButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
  authBtn: {
    backgroundColor: "#7425eb",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  authBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },
});
