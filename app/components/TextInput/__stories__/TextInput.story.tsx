import type { Meta, StoryObj } from "@storybook/react-native";

import TextInput from "..";

const meta: Meta<typeof TextInput> = {
  title: "TextInput",
  component: TextInput,
};

export default meta;

type Story = StoryObj<typeof TextInput>;

export const Default: Story = {
  name: "TextInput",
  args: {
    isOptional: false,
    placeholder: "placeholder",
    title: "title",
    onChangeText: () => {},
    value: "value",
  },
};

export const Optional: Story = {
  name: "TextInput optional",
  args: {
    isOptional: true,
    placeholder: "placeholder",
    title: "title",
    onChangeText: () => {},
    value: "value",
  },
};
