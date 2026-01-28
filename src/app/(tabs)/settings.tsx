import { SignOutButton } from "@/components/SignOutButton";
import { SignedIn, useUser } from "@clerk/clerk-expo";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

/* ---------- REUSABLE ACTION ITEM ---------- */

type ProfileActionProps = {
  label: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  onPress: () => void;
};

const ProfileAction = ({ label, icon, onPress }: ProfileActionProps) => {
  return (
    <Pressable
      onPress={onPress}
      android_ripple={{ color: "rgba(0,0,0,0.08)" }}
      style={({ pressed }) => [
        styles.actionItem,
        Platform.OS === "ios" && pressed && styles.pressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <View style={styles.actionLeft}>
        <MaterialIcons name={icon} size={22} color="#444" />
        <Text style={styles.actionLabel}>{label}</Text>
      </View>
      <MaterialIcons name="chevron-right" size={22} color="#999" />
    </Pressable>
  );
};

/* ---------- SCREEN ---------- */

export default function ProfilePage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();

  if (!isLoaded) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const name = user?.fullName ?? user?.firstName ?? "User";
  const email = user?.primaryEmailAddress?.emailAddress ?? "";

  return (
    <SignedIn>
      <View style={styles.container}>
        {/* ---------- PROFILE CARD ---------- */}
        <View style={styles.card}>
          <Image
            source={{
              uri:
                user?.imageUrl ??
                "https://ui-avatars.com/api/?background=random",
            }}
            style={styles.avatar}
          />
          <Text style={styles.name}>{name}</Text>
          {email ? <Text style={styles.email}>{email}</Text> : null}
        </View>

        {/* ---------- ACTIONS ---------- */}
        <View style={styles.section}>
          <ProfileAction
            label="Edit Profile"
            icon="person-outline"
            onPress={() => router.push("/settings/edit-profile")}
          />

          <ProfileAction
            label="Change Password"
            icon="lock-outline"
            onPress={() => router.push("/settings/change-password")}
          />
        </View>

        {/* ---------- SIGN OUT ---------- */}
        <View style={styles.section}>
          <SignOutButton />
        </View>
      </View>
    </SignedIn>
  );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f5f5f5",
  },

  /* Profile Card */
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: "center",
    marginBottom: 24,
    elevation: 2,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#f0f0f0",
  },
  name: {
    fontSize: 20,
    fontWeight: "600",
  },
  email: {
    marginTop: 4,
    fontSize: 14,
    color: "#666",
  },

  /* Sections */
  section: {
    backgroundColor: "#fff",
    borderRadius: 14,
    marginBottom: 20,
    overflow: "hidden",
  },

  /* Action Item */
  actionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  actionLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionLabel: {
    marginLeft: 12,
    fontSize: 16,
    color: "#333",
  },

  pressed: {
    opacity: 0.7,
  },
});
