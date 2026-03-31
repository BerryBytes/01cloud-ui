import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import ComapnyBanner from "../../../components/companybanner/CompanyBanner";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn(), updateAddress: {} };
    return shallow(<ComapnyBanner {...initialProps} {...props} />);
};

describe("Company Banner Component", () => {
    let component

    beforeEach(() => {
        component = setup()
    })

    it("should render the image container without error", () => {
        const wrapper = findByTestAttr(component, "image-container");
        expect(wrapper.length).toBe(1);
    });
});
