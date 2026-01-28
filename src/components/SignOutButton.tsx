import { useClerk } from "@clerk/clerk-expo";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export const SignOutButton = () => {
  const { signOut } = useClerk();
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  const handleSignOut = () => {
    Alert.alert("Sign out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Sign out",
        style: "destructive",
        onPress: async () => {
          try {
            setLoading(true);
            await signOut();
            router.replace("/"); // reset navigation stack
          } catch (error) {
            console.error("Sign out failed:", error);
            Alert.alert("Error", "Failed to sign out. Please try again.");
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  return (
    <Pressable
      onPress={handleSignOut}
      disabled={loading}
      android_ripple={{ color: "rgba(255,0,0,0.15)" }}
      style={({ pressed }) => [
        styles.button,
        pressed && Platform.OS === "ios" && styles.pressed,
        loading && styles.disabled,
      ]}
      accessibilityRole="button"
      accessibilityLabel="Sign out"
    >
      {loading ? (
        <ActivityIndicator color="#d32f2f" />
      ) : (
        <View style={styles.content}>
          <MaterialIcons name="logout" size={20} color="#d32f2f" />
          <Text style={styles.text}>Sign out</Text>
        </View>
      )}
    </Pressable>
  );
};

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#f5c6cb",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: "500",
    color: "#d32f2f",
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.6,
  },
});
