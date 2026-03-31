import ExpandLessIcon from "@material-ui/icons/ExpandLess";
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import {
    findByTestAttr
} from "../../../helpers/utils";
import { DeploymentStatusIndicator } from "../../../components/statusindicator/statusindicator";
import CDCard from "../../../components/cicdcard/CdCard";

configure({ adapter: new Adapter() });

const deployment = {
    "description": "Install complete",
    "first_deployed": "2021-10-28T11:27:35.104079Z",
    "image_tag": "test",
    "last_deployed": "2021-10-28T11:27:35.104079Z",
    "name": "zerone-metadata-3859",
    "namespace": "zerone-1779-3859",
    "status": "superseded",
    "username": "Hem",
    "version": 1
}

const setup = (props = {}) => {
    const initialProps = {
        deployment
    };
    let comp = shallow(<CDCard {...initialProps} {...props} />);
    return comp;
};

describe("CD Card item", () => {
    let component = setup();

    it("should render the main container without error", () => {
        const wrapper = findByTestAttr(component, "cardContainer");
        expect(wrapper.length).toBe(1);
    });

    it("should render the status icon", () => {
        expect(component.find(DeploymentStatusIndicator)).toHaveLength(1);
    });
    
    it("should show correct tag name", () => {
        const wrapper = findByTestAttr(component, "tag-name");
        expect(wrapper.text()).toBe(deployment.image_tag);
    });

    it("should show tag name as latest", () => {
        const change = { image_tag: "" };
        const data = { deployment, ...change }
        component = setup({ deployment: data })
        const wrapper = findByTestAttr(component, "tag-name");
        expect(wrapper.text()).toBe("latest");
    });

    it("should show expand icon", () => {
        expect(component.find(ExpandMoreIcon)).toHaveLength(1);
    })

    it("should show collapse icon", () => {
        const wrapper = findByTestAttr(component, "expand-icon");
        wrapper.props().onClick()
        expect(component.find(ExpandLessIcon)).toHaveLength(1);
    });
});