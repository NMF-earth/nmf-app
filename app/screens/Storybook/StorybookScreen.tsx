import React, { Suspense } from "react";
import { ActivityIndicator, Platform } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

const StorybookUIRoot = React.lazy(() => import("../../../.rnstorybook"));

const StorybookScreen = (): React.ReactElement => (
  <GestureHandlerRootView style={{ flex: 1, paddingBottom: Platform.OS === "android" ? 80 : 0 }}>
    <Suspense fallback={<ActivityIndicator style={{ flex: 1 }} />}>
      <StorybookUIRoot />
    </Suspense>
  </GestureHandlerRootView>
);

export default StorybookScreen;
