import React from "react";
import { act, fireEvent, render, waitFor } from "@testing-library/react-native";
import * as Notifications from "expo-notifications";
import { useDispatch, useSelector } from "react-redux";

import NotificationsScreen from "../NotificationsScreen";

jest.mock("expo-notifications", () => ({
  SchedulableTriggerInputTypes: {
    WEEKLY: "weekly",
  },
  requestPermissionsAsync: jest.fn(),
  scheduleNotificationAsync: jest.fn(),
  cancelAllScheduledNotificationsAsync: jest.fn(),
}));

jest.mock("react-redux", () => ({
  useDispatch: jest.fn(),
  useSelector: jest.fn(),
}));

const mockUseDispatch = useDispatch as unknown as jest.Mock;
const mockUseSelector = useSelector as unknown as jest.Mock;
const mockRequestPermissions = Notifications.requestPermissionsAsync as jest.Mock;
const mockScheduleNotification = Notifications.scheduleNotificationAsync as jest.Mock;
const mockCancelNotifications = Notifications.cancelAllScheduledNotificationsAsync as jest.Mock;

describe("NotificationsScreen", () => {
  const mockDispatch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseDispatch.mockReturnValue(mockDispatch);
    mockUseSelector.mockReturnValue(false);
    mockScheduleNotification.mockResolvedValue("notification-id");
    mockCancelNotifications.mockResolvedValue(undefined);
  });

  it("renders permission request when notification permission is denied", async () => {
    mockRequestPermissions.mockResolvedValue({ status: "denied" });

    const { toJSON } = render(<NotificationsScreen />);

    await waitFor(() => {
      expect(mockRequestPermissions).toHaveBeenCalledTimes(1);
      expect(JSON.stringify(toJSON())).toContain("notification");
    });
  });

  it("renders switch and toggles notifications when permission is granted", async () => {
    mockRequestPermissions.mockResolvedValue({ status: "granted" });

    const { root, findByText } = render(<NotificationsScreen />);

    await findByText("Activated");
    const rowView = root.children[1] as unknown as {
      children: Parameters<typeof fireEvent>[0][];
    };
    const switchEl = rowView.children[1];
    expect(switchEl.props.value).toBe(false);

    await act(async () => {
      fireEvent(switchEl, "valueChange", true);
    });
    await waitFor(() => {
      expect(mockScheduleNotification).toHaveBeenCalledTimes(1);
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({ payload: true })
      );
    });

    await act(async () => {
      fireEvent(switchEl, "valueChange", false);
    });
    await waitFor(() => {
      expect(mockCancelNotifications).toHaveBeenCalledTimes(1);
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({ payload: false })
      );
    });
  });
});
