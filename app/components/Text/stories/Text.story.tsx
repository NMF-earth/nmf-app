import React from "react";
import type { Meta, StoryObj } from "@storybook/react-native";

import Text from "..";

const DEFAULT_TEXT = "The lazy dog jump around!";

const meta: Meta<typeof Text.Primary> = {
  title: "Text",
  component: Text.Primary,
};

export default meta;

type Story = StoryObj<typeof Text.Primary>;

export const H1: Story = {
  render: () => <Text.H1>{DEFAULT_TEXT}</Text.H1>,
};

export const H2: Story = {
  render: () => <Text.H2>{DEFAULT_TEXT}</Text.H2>,
};

export const H3: Story = {
  render: () => <Text.H3>{DEFAULT_TEXT}</Text.H3>,
};

export const Primary: Story = {
  render: () => <Text.Primary>{DEFAULT_TEXT}</Text.Primary>,
};

export const Secondary: Story = {
  render: () => <Text.Secondary>{DEFAULT_TEXT}</Text.Secondary>,
};

export const Tertiary: Story = {
  render: () => <Text.Tertiary>{DEFAULT_TEXT}</Text.Tertiary>,
};
