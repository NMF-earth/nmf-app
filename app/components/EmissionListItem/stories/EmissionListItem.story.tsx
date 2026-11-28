import type { Meta, StoryObj } from "@storybook/react-native";
import { FoodType, TransportType } from "carbon-footprint";

import { ui } from "utils";

import { EmissionListItem } from "..";

const meta: Meta<typeof EmissionListItem> = {
  title: "EmissionListItem",
  component: EmissionListItem,
};

export default meta;

type Story = StoryObj<typeof EmissionListItem>;

export const EmissionByFood: Story = {
  name: "Emission by food",
  args: {
    id: "123",
    emissionModelType: FoodType.redMeat,
    isMitigated: false,
    title: "170 g of red meats",
    co2value: 2.1,
    iconName: ui.getIconFromModelType(FoodType.coffee),
    onPress: () => {},
  },
};

export const EmissionByTransport: Story = {
  name: "Emission by transport",
  args: {
    id: "123",
    emissionModelType: TransportType.boat,
    isMitigated: false,
    title: "Boat",
    co2value: 2.1,
    iconName: ui.getIconFromModelType(TransportType.boat),
    onPress: () => {},
  },
};
