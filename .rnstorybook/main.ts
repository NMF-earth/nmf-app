import type { StorybookConfig } from "@storybook/react-native";

const main: StorybookConfig = {
  stories: ["../app/components/**/*.story.?(ts|tsx)"],
  addons: [],
};

export default main;
