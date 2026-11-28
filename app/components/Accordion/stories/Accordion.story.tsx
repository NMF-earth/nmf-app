import React from "react";
import { View, ViewStyle } from "react-native";
import type { Meta, StoryObj } from "@storybook/react-native";

import Accordion from "..";

const container: ViewStyle = { flexDirection: "row", margin: 20 };

const meta: Meta<typeof Accordion> = {
  title: "Accordion",
  component: Accordion,
};

export default meta;

type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  render: () => (
    <View style={container}>
      <Accordion>
        <Accordion.Item title="How accurate are my carbon emissions?">
          Sint aliquip culpa Lorem non cupidatat Lorem labore cupidatat ut eu. Dolor veniam fugiat
          ullamco tempor ea dolore aute. Quis nostrud nostrud exercitation incididunt ut officia in
          nulla ut do commodo.
        </Accordion.Item>

        <Accordion.Item title="Why do I have to enter manually my emissions?">
          We are working on adding recurrent emissions but we won&apos;t go further than that,
          meaning you won&apos;t be able to get your carbon footprint automatically calculated from
          your expenses for example. It&apos;s annoying by design, as a kind reminder to pollute and
          consume less.
        </Accordion.Item>
      </Accordion>
    </View>
  ),
};
