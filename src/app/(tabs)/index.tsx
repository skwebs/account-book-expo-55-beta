import { useUser } from "@clerk/clerk-expo";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

/* ---------- QUICK ACTION ---------- */

type QuickActionProps = {
  label: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  onPress: () => void;
};

const QuickAction = ({ label, icon, onPress }: QuickActionProps) => {
  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: "rgba(0,0,0,0.08)" }}
      style={({ pressed }) => [
        styles.quickAction,
        Platform.OS === "ios" && pressed && styles.pressed,
      ]}
    >
      <MaterialIcons name={icon} size={26} color="#4f46e5" />
      <Text style={styles.quickLabel}>{label}</Text>
    </Pressable>
  );
};

/* ---------- FEATURE CARD ---------- */

type FeatureCardProps = {
  title: string;
  description: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  onPress: () => void;
};

const FeatureCard = ({
  title,
  description,
  icon,
  onPress,
}: FeatureCardProps) => {
  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: "rgba(0,0,0,0.06)" }}
      style={({ pressed }) => [
        styles.card,
        Platform.OS === "ios" && pressed && styles.pressed,
      ]}
    >
      <MaterialIcons name={icon} size={28} color="#111" />
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDesc}>{description}</Text>
    </Pressable>
  );
};

/* ---------- HOME SCREEN ---------- */

export default function HomePage() {
  const { user } = useUser();
  const router = useRouter();

  const name = user?.firstName ?? user?.fullName?.split(" ")[0] ?? "User";

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* ---------- HEADER ---------- */}
      <View style={styles.header}>
        <Text style={styles.welcome}>Welcome back 👋</Text>
        <Text style={styles.name}>{name}</Text>
      </View>

      {/* ---------- QUICK ACTIONS ---------- */}
      <View style={styles.quickRow}>
        <QuickAction
          label="Profile"
          icon="person-outline"
          onPress={() => router.push("/settings")}
        />
        <QuickAction
          label="Settings"
          icon="settings"
          onPress={() => router.push("/settings")}
        />
        <QuickAction
          label="Security"
          icon="lock-outline"
          onPress={() => router.push("/settings")}
        />
      </View>

      {/* ---------- FEATURES ---------- */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Features</Text>

        <FeatureCard
          title="My Account"
          description="View and manage your account details"
          icon="account-circle"
          onPress={() => router.push("/settings")}
        />

        <FeatureCard
          title="App Settings"
          description="Customize app preferences and theme"
          icon="tune"
          onPress={() => router.push("/settings")}
        />

        <FeatureCard
          title="Security"
          description="Change password and manage login"
          icon="security"
          onPress={() => router.push("/settings")}
        />
      </View>
    </ScrollView>
  );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 16,
  },

  /* Header */
  header: {
    marginBottom: 24,
  },
  welcome: {
    fontSize: 16,
    color: "#666",
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 4,
  },

  /* Quick actions */
  quickRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 28,
  },
  quickAction: {
    width: "31%",
    backgroundColor: "#fff",
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: "center",
    elevation: 2,
  },
  quickLabel: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "500",
  },

  /* Section */
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },

  /* Feature cards */
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    elevation: 2,
  },
  cardTitle: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "600",
  },
  cardDesc: {
    marginTop: 4,
    fontSize: 14,
    color: "#666",
  },

  pressed: {
    opacity: 0.7,
  },
});
