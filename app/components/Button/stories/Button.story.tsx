import React from "react";
import { View, ViewStyle } from "react-native";
import type { Meta, StoryObj } from "@storybook/react-native";

import Button from "..";

const container: ViewStyle = { flexDirection: "row", margin: 20 };

const meta: Meta<typeof Button.Primary> = {
  title: "Button",
  component: Button.Primary,
  decorators: [
    (Story) => (
      <View style={container}>
        <Story />
      </View>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Button.Primary>;

export const Primary: Story = {
  args: {
    text: "Fake button",
    fullWidth: false,
    onPress: () => {},
  },
};

export const Secondary: Story = {
  render: (args) => <Button.Secondary {...args} />,
  args: {
    text: "Fake button",
    fullWidth: false,
    onPress: () => {},
  },
};

export const Danger: Story = {
  render: (args) => <Button.Danger {...args} />,
  args: {
    text: "Fake button",
    fullWidth: false,
    onPress: () => {},
  },
};
