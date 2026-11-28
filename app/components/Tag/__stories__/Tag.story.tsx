import React from "react";
import { View, ViewStyle } from "react-native";
import type { Meta, StoryObj } from "@storybook/react-native";

import Tag from "..";

const container: ViewStyle = { flexDirection: "row", margin: 20 };

const meta: Meta<typeof Tag> = {
  title: "Tag",
  component: Tag,
  decorators: [
    (Story) => (
      <View style={container}>
        <Story />
      </View>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Tag>;

export const NoIcon: Story = {
  name: "no icon",
  args: {
    text: "transport",
    onPress: () => {},
  },
};

export const WithIcons: Story = {
  name: "with Icons",
  args: {
    text: "transport",
    icon: "airplane",
    onPress: () => {},
  },
};
