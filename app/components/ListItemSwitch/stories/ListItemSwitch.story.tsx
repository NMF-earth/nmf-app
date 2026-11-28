import type { Meta, StoryObj } from "@storybook/react-native";

import ListItemSwitch from "..";

const meta: Meta<typeof ListItemSwitch> = {
  title: "ListItemSwitch",
  component: ListItemSwitch,
};

export default meta;

type Story = StoryObj<typeof ListItemSwitch>;

export const SwitchListItem: Story = {
  name: "switch list item",
  args: {
    title: "Germany",
    value: true,
    onChange: () => {},
  },
};
