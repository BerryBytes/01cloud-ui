import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { CustomizedDialogs } from "../../../pages/cronjob/CronJobPopUp";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });


const setup = props => {
  const initialProps = {
    classes: {},
    handleCloseLogPopup: jest.fn(),
    ...props,
  };

  let component = shallow(<CustomizedDialogs {...initialProps} t={() => ""} />);
  return component;
};



describe("Cron Job Popup Test", () => {
  let component;

  beforeEach(() => {
    component = setup();
  });

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });





















});
