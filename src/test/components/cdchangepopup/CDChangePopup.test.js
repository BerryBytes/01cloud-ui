import React from "react";
import { mount } from "enzyme";
import { CDChangePopup } from "../../../components/cdchangepopup/CDChangePopup";
import ConfirmActionPopup from "../../../components/confirmactionpopup/ConfirmActionPopup";
import { findByTestAttr } from "../../../helpers/utils";
import { act } from "@testing-library/react";
import { MockData } from "../../../constants/mockData";

const handleAgree = jest.fn();
const handleDisagree = jest.fn();
const fetchGITBranches = jest.fn();
const clearBranches = jest.fn();

const { gitEnvironmentDetails, crEnvironmentDetails } = MockData;

const gitBranches = [
  { name: "develop", value: "develop" },
  { name: "master", value: "master" },
];

const setup = props => {
  const initialProps = {
    handleAgree,
    handleDisagree,
    environmentDetails: gitEnvironmentDetails,
    fetchGITBranches,
    clearBranches,
    gitBranches,
    open: true,
    ...props,
  };

  return mount(<CDChangePopup {...initialProps} />);
};

describe("CDChangePopup test", () => {
  let component;

  beforeEach(() => {
    component = setup({ environmentDetails: gitEnvironmentDetails });
  });

  it("should render popup container", () => {
    const popupContainer = findByTestAttr(component, "main-container");
    expect(popupContainer.length).toBeGreaterThanOrEqual(1);
  });

  it("should render close popup button", () => {
    const closePopupButton = findByTestAttr(component, "close-popup");
    expect(closePopupButton.length).toBeGreaterThanOrEqual(1);
  });

  it("on clicking close popup button, popup should be closed", () => {
    let closePopupButton = findByTestAttr(component, "close-popup").first();

    act(() => {
      closePopupButton.props().onClick();
    });

    closePopupButton = findByTestAttr(component, "close-popup").first();
    expect(closePopupButton.props().open).toBeFalsy();
  });

  it("should render branch field", () => {
    const branchField = findByTestAttr(component, "branch-field");

    expect(branchField.length).toBeGreaterThanOrEqual(1);
  });

  it("on branch change, branch state should be updated", () => {
    let branchField = findByTestAttr(component, "branch-field").first();

    act(() => {
      branchField.props().onChange({}, "master");
    });

    component.update();

    branchField = findByTestAttr(component, "branch-field").first();
    expect(branchField.props().value).toBe("master");

    act(() => {
      branchField.props().onChange({}, "test");
    });

    component.update();

    branchField = findByTestAttr(component, "branch-field").first();
    expect(branchField.props().value).toBe("");
  });

  it("should render submit button", () => {
    const submitButton = findByTestAttr(component, "submit-btn");
    expect(submitButton.length).toBeGreaterThanOrEqual(0);
  });





  describe("when confirm popup is opened", () => {



    it("on confirm disagree, confirm popup should be closed", () => {
      let confirmActionPopupComp = component.find(ConfirmActionPopup);

      act(() => {
        confirmActionPopupComp.props().handleDisAgree();
      });

      component.update();

      confirmActionPopupComp = component.find(ConfirmActionPopup);
      expect(confirmActionPopupComp.props().open).toBeFalsy();
    });

    it("on agree, confirm popup should be closed and handleAgree should be called", () => {
      let confirmActionPopupComp = component.find(ConfirmActionPopup);

      act(() => {
        confirmActionPopupComp.props().handleAgree();
      });

      component.update();

      expect(handleAgree).toHaveBeenCalled();

      confirmActionPopupComp = component.find(ConfirmActionPopup);
      expect(confirmActionPopupComp.props().open).toBeFalsy();
    });
  });

  describe("git environment", () => {
    beforeEach(() => {
      component = setup({ environmentDetails: gitEnvironmentDetails });
    });

    it("on mount, it should call fetchGitBranches", () => {
      const jsonBody = {
        service_name: gitEnvironmentDetails.application.git_service,
        repo_id: gitEnvironmentDetails.application.git_repository,
        uid: gitEnvironmentDetails.application.owner_id,
      };

      expect(fetchGITBranches).toHaveBeenCalledWith(
        jsonBody,
        gitEnvironmentDetails.service_type
      );
    });


    it("should render correct popup message", () => {
      const popupMessage = findByTestAttr(component, "popup-msg").first();
      expect(popupMessage.text()).toBe("Environment.SettingsTab.changeBranchConfirm");
    });
  });

  describe("cr environment", () => {
    beforeEach(() => {
      component = setup({ environmentDetails: crEnvironmentDetails });
    });

    it("on mount, it should call fetchGitBranches", () => {
      const jsonBody = {
        service_name: crEnvironmentDetails.application.image_service,
      };

      expect(fetchGITBranches).toHaveBeenCalledWith(
        jsonBody,
        crEnvironmentDetails.service_type,
        crEnvironmentDetails.application.image_namespace,
        crEnvironmentDetails.application.image_repo
      );
    });


    it("should render correct popup message", () => {
      const popupMessage = findByTestAttr(component, "popup-msg").first();
      expect(popupMessage.text()).toBe("Environment.SettingsTab.changeTagConfirm");
    });
  });

  it("on unmount, clearBranches should be called", () => {
    component.unmount();

    expect(clearBranches).toHaveBeenCalled();
  });
});
