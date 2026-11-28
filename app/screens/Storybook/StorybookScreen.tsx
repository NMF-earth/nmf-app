import React, { Suspense } from "react";
import { ActivityIndicator, View } from "react-native";

const StorybookUIRoot = React.lazy(() => import("../../../.rnstorybook"));

const StorybookScreen = (): React.ReactElement => (
  <View style={{ flex: 1 }}>
    <Suspense fallback={<ActivityIndicator style={{ flex: 1 }} />}>
      <StorybookUIRoot />
    </Suspense>
  </View>
);

export default StorybookScreen;
