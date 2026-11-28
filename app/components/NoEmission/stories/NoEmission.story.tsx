import React from "react";
import { View, ViewStyle } from "react-native";
import type { Meta, StoryObj } from "@storybook/react-native";

import NoEmission from "..";

const container: ViewStyle = { flex: 1, margin: 20, marginBottom: 50 };

const meta: Meta<typeof NoEmission> = {
  title: "NoEmission",
  component: NoEmission,
  decorators: [
    (Story) => (
      <View style={container}>
        <Story />
      </View>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof NoEmission>;

export const Default: Story = {
  name: "NoEmission",
};
