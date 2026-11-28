import type { Meta, StoryObj } from "@storybook/react-native";

import SocialMedia from "..";

const meta: Meta<typeof SocialMedia> = {
  title: "SocialMedia",
  component: SocialMedia,
};

export default meta;

type Story = StoryObj<typeof SocialMedia>;

export const BasicList: Story = {
  name: "basic list",
};
