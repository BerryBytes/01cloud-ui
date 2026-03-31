import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../../helpers/utils";
import { SettingTab } from "../../../../../../pages/environment/environmentinfo/cicdtab/settingstab/SettingsTab";

configure({ adapter: new Adapter() });

const setup = (props = {}) => {
    const initialProps = { classes: {} };
    let comp = shallow(
        <SettingTab {...initialProps} t={() => ""} {...props} />
    );
    return comp;
};

describe("CicdTab Tab Component", () => {
    let component = setup();

    it("should render the main container without error", () => {
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1);
    });





    it("shouldn't render ci expand if service_type is 2", () => {
        component.setProps({
            serviceType: 2
        })
        const ci = findByTestAttr(component, "ci-expand")
        expect(ci.length).toBe(0)
    })

});
