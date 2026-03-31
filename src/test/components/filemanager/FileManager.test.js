import React from "react";
import { FileManager } from "../../../components/filemanager/FileManager";
import { shallow } from "enzyme";
import {
  findByTestAttr,
  getDateInStandardFormat,
} from "../../../helpers/utils";
import ConfirmActionPopup from "../../../components/confirmactionpopup/ConfirmActionPopup";
import BackdropLoader from "../../../components/loader/BackdropLoader";
import { MockData } from "../../../constants/mockData";
import { AppConstants } from "../../../constants/appconstants";
import { act } from "@testing-library/react";

const { gitEnvironmentDetails: environmentDetails } = MockData;

const updateFileManagerStatus = jest.fn();

const setup = props => {
  const initialProps = {
    environmentDetails,
    updateFileManagerStatus,
    ...props,
  };

  return shallow(<FileManager {...initialProps} />);
};

describe("FileManager test", () => {
  let component;

  beforeEach(() => {
    component = setup({envRole:{name:"Admin"}});
  });

  it("should render file manager container", () => {
    const fileManagerContainer = findByTestAttr(
      component,
      "file-manager-container"
    );

    expect(fileManagerContainer).toHaveLength(1);
  });

  it("should render enable disable button", () => {
    const enableDisableButton = findByTestAttr(component, "card-header")

    expect(enableDisableButton).toHaveLength(1);
  });

  it("when clicking enable disable button, confirm popup should be rendered", () => {
    const enableDisableButton = shallow(
      findByTestAttr(component, "card-header").props().action
    );

    act(() => {
      enableDisableButton.props().onClick();
    });

    const confirmPopup = component.find(ConfirmActionPopup);
    expect(confirmPopup.props().open).toBeTruthy();
  });

  describe("when confirm popup is rendered", () => {
    beforeEach(() => {
      const enableDisableButton = shallow(
        findByTestAttr(component, "card-header").props().action
      );

      act(() => {
        enableDisableButton.props().onClick();
      });
    });

    it("on confirm popup disagree, popup should be closed", () => {
      let confirmPopup = component.find(ConfirmActionPopup);

      act(() => {
        confirmPopup.props().handleDisAgree();
      });

      confirmPopup = component.find(ConfirmActionPopup);
      expect(confirmPopup.props().open).toBeFalsy();
    });

    it("on confirm popup agree, popup should be closed and updateFileManagerStatus should be called", () => {
      let confirmPopup = component.find(ConfirmActionPopup);

      act(() => {
        confirmPopup.props().handleAgree();
      });

      confirmPopup = component.find(ConfirmActionPopup);
      expect(confirmPopup.props().open).toBeFalsy();

      expect(updateFileManagerStatus).toHaveBeenCalled();
    });
  });

  describe("when filemanager is disabled", () => {
    beforeEach(() => {
      component = setup({
        environmentDetails: {
          ...environmentDetails,
          file_manager_enabled: false,
        },
      });
    });

    it("should render file manager helper", () => {
      const fileManagerHelper = findByTestAttr(
        component,
        "file-manager-helper"
      );

      expect(fileManagerHelper).toHaveLength(1);
    });
  });

  describe("when filemanager is enabled", () => {
    beforeEach(() => {
      component = setup({
        environmentDetails: {
          ...environmentDetails,
          file_manager_enabled: "2022-06-01T06:44:39.074433Z",
        },
        environmentState: {
          state: AppConstants.Status.Running,
          cname: "zerone-3172-5391.test.01cloud.dev",
        },
      });
    });

    it("should render file manager status", () => {
      const statusRow = findByTestAttr(component, "status-row");
      const fileManagerStatus = findByTestAttr(
        shallow(statusRow.props().rowValue),
        "filemanager-status"
      );

      expect(fileManagerStatus).toHaveLength(1);
      expect(fileManagerStatus.props().children).toBe(
        AppConstants.Status.Running
      );
    });

    it("should render created at date", () => {
      const createdRow = findByTestAttr(component, "created-at-row");

      expect(createdRow.props().rowValue).toBe(
        getDateInStandardFormat("2022-06-01T06:44:39.074433Z")
      );
    });

    it("should render file manager link", () => {
      const linkRow = findByTestAttr(component, "link-row");

      const fileManagerLink = findByTestAttr(
        shallow(linkRow.props().rowValue),
        "filemanager-link"
      );

      expect(fileManagerLink.props().href).toBe(
        "https://zerone-3172-5391.test.01cloud.dev/filemanager"
      );
    });
  });

  it("when updatingFileManagerStatus is true, backdrop loader should be rendered", () => {
    component.setProps({ updatingFileManagerStatus: true });

    const backdropLoaderComp = component.find(BackdropLoader);
    expect(backdropLoaderComp).toHaveLength(1);
  });
});
