import type { Meta, StoryObj } from "@storybook/react-native";

import ListItem from "..";

const meta: Meta<typeof ListItem> = {
  title: "ListItem",
  component: ListItem,
};

export default meta;

type Story = StoryObj<typeof ListItem>;

export const BasicListItem: Story = {
  name: "basic list item",
  args: {
    title: "France",
    onPress: () => {},
  },
};
