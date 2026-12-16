import React from "react";
import { render, waitFor } from "@testing-library/react-native";
import constants from "expo-constants";
import { useCameraPermissions } from "expo-camera";

import BarCodeScanScreen from "../BarCodeScanScreen";

const mockNavigate = jest.fn();

jest.mock("@react-navigation/native", () => ({
  useNavigation: () => ({ navigate: mockNavigate }),
}));

jest.mock("expo-camera", () => ({
  CameraView: "CameraView",
  useCameraPermissions: jest.fn(),
}));

const mockUseCameraPermissions = useCameraPermissions as jest.Mock;

describe("BarCodeScanScreen", () => {
  beforeAll(() => {
    constants.expoConfig = {
      version: "0.0.1",
      name: "name",
      slug: "slug",
      ios: { buildNumber: "42" },
      android: { versionCode: 42 },
    };
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("requests camera permission on mount and renders empty container while permission is null", async () => {
    const requestPermission = jest.fn().mockResolvedValue({ granted: false });
    mockUseCameraPermissions.mockReturnValue([null, requestPermission]);

    const { toJSON } = render(<BarCodeScanScreen />);

    await waitFor(() => {
      expect(requestPermission).toHaveBeenCalledTimes(1);
    });
    expect(toJSON()).toMatchSnapshot();
  });

  it("renders camera permission request when permission is not granted", async () => {
    const requestPermission = jest.fn().mockResolvedValue({ granted: false });
    mockUseCameraPermissions.mockReturnValue([{ granted: false }, requestPermission]);

    const { toJSON } = render(<BarCodeScanScreen />);

    await waitFor(() => {
      expect(requestPermission).toHaveBeenCalledTimes(1);
    });
    expect(JSON.stringify(toJSON())).toContain("camera");
  });

  it("renders CameraView when camera permission is granted", async () => {
    const requestPermission = jest.fn().mockResolvedValue({ granted: true });
    mockUseCameraPermissions.mockReturnValue([{ granted: true }, requestPermission]);

    const { toJSON } = render(<BarCodeScanScreen />);

    await waitFor(() => {
      expect(requestPermission).toHaveBeenCalledTimes(1);
    });
    expect(JSON.stringify(toJSON())).toContain("CameraView");
  });
});
