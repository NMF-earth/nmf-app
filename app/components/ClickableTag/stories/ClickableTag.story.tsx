import type { Meta, StoryObj } from "@storybook/react-native";

import ClickableTag from "..";

const meta: Meta<typeof ClickableTag> = {
  title: "ClickableTag",
  component: ClickableTag,
};

export default meta;

type Story = StoryObj<typeof ClickableTag>;

export const ClickableTagStory: Story = {
  name: "Clickable tag",
  args: {
    text: "Monday",
    isSelected: false,
    onPress: () => {},
  },
};
