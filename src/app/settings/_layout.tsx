import { Stack } from "expo-router";
import React from "react";

function formatTitle(routeName: string) {
  return routeName
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

const SettingsLayout = () => {
  return (
    <Stack
      screenOptions={({ route }) => ({
        title: formatTitle(route.name),
      })}
    />
  );
};

export default SettingsLayout;
