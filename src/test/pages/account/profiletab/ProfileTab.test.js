import React from "react";
import { Profile } from "../../../../pages/account/profiletab/ProfileTab";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../../helpers/utils";
import ConfirmActionPopup from '../../../../components/confirmactionpopup/ConfirmActionPopup';

configure({ adapter: new Adapter() });

const setup = (props,state) => {
  let testProps = {
    ...props,
    getAccountsList: jest.fn(),
		userDetails: {
			first_name: "John",
			last_name: "Smith",
			email: "john@test.com",
			company: "XYZ",
		},
  };

  let comp = shallow(
    <Profile t={() => ""} classes={{}} {...testProps} />
  );
  comp.setState({ ...state });
  return comp;
}

const deactivateAccount = jest.fn()
const updateProfileDetailsAction = jest.fn()
describe("Profile Section", () => {
  let comp
  beforeEach(() => {
    comp = setup({
      deactivateAccount,
      updateProfileDetailsAction
    });
  })

  it("should render the main container without any error", () => {
    const wrapper = findByTestAttr(comp, "main-container");
    expect(wrapper.length).toBe(1);
  })
  
  

  it("should render the DELETE ACCOUNT button without error", () => {
    const wrapper = findByTestAttr(comp, "da-button");
    expect(wrapper.length).toBe(1);
  })

  it("should not render profile edit form without clicking edit button", () => {
    const wrapper = findByTestAttr(comp, "edit-profile-form");
    expect(wrapper.length).toBe(0);
  })

  it("should display edit form page on clicking the edit button", () => {
    const editForm = findByTestAttr(comp, "edit-profile-form");
    expect(editForm.length).toBe(0);
  })

  it("deactivate account popup should be rendered on clicking deactivate button", () => {
    const deactivateBtn = findByTestAttr(comp, "da-button");
    deactivateBtn.simulate("click");
    expect(comp.state().isPopupOpened).toBe(true);
  })

  it("should render the image cropper component when edit icon is clicked", () => {
    const editIcon = findByTestAttr(comp, "image-edit-icon");
    editIcon.simulate("click");
    const imageCropper = findByTestAttr(comp, "image-cropper");
    expect(imageCropper.length).toBe(1);
  })

  it("image cropper component onClose event", () => {
    const editIcon = findByTestAttr(comp, "image-edit-icon");
    editIcon.simulate("click");
    const imageCropper = findByTestAttr(comp, "image-cropper");
    imageCropper.props().onClose()
    expect(comp.state().imgUploadeditModeEnabled).toBe(false);
  })

  it("image cropper onSuccess call", () => {
    const editIcon = findByTestAttr(comp, "image-edit-icon");
    editIcon.simulate("click");
    const imageCropper = findByTestAttr(comp, "image-cropper");
    imageCropper.props().onSuccess("fileurl")
    expect(updateProfileDetailsAction).toHaveBeenCalled();
  })

  it("should render confirmAction popup", () => {
    const wrapper = comp.find(ConfirmActionPopup)
    expect(wrapper.length).toBe(1)
  })

  it("confirmAction popup handleAgree call", () => {
    const wrapper = comp.find(ConfirmActionPopup)
    wrapper.props().handleAgree()
    expect(deactivateAccount).toHaveBeenCalled()
  })

  it("confirmAction popup handleDisAgree call", () => {
    const wrapper = comp.find(ConfirmActionPopup)
    wrapper.props().handleDisAgree()
    expect(comp.state().isPopupOpened).toBe(false)
  })
})