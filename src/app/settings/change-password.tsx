import React from "react";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ChangePassword = () => {
  const insets = useSafeAreaInsets();
  return (
    <View>
      <Text>ChangePassword</Text>
    </View>
  );
};

export default ChangePassword;
