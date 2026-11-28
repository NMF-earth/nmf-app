import type { Meta, StoryObj } from "@storybook/react-native";

import SelectableListItem from "..";

const meta: Meta<typeof SelectableListItem> = {
  title: "SelectableListItem",
  component: SelectableListItem,
};

export default meta;

type Story = StoryObj<typeof SelectableListItem>;

export const BasicListItem: Story = {
  name: "basic list item",
  args: {
    selected: false,
    title: "France",
    onPress: () => {},
  },
};
