import React from 'react';
import { configure, shallow } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import TooltipChip from '../../../components/tooltipchip/TooltipChip';
import { findByTestAttr } from '../../../helpers/utils';
import { Tooltip, Chip } from '@material-ui/core';

configure({ adapter: new Adapter() });

const setUp = (props) => {
    const initialProps = {
        details: null,
        currentOrganization: null,
        ...props
    }

    let component = shallow(<TooltipChip {...initialProps} classes={{}} t={() => ""} />)
    return component
}

const title = "Test"

describe("Subscription Card Component", () => {
    let component;
    beforeEach(() => {
        component = setUp({
            title,
        });
    });

    it("should render main-container", () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render Tooltip component", () => {
        const wrapper = component.find(Tooltip)
        expect(wrapper.length).toBe(1)
    })

    it("should render Tooltip component with correct title", () => {
        const wrapper = component.find(Tooltip)
        expect(wrapper.props().title).toBe(title)
    })

    it("should render Chip component", () => {
        const wrapper = component.find(Chip)
        expect(wrapper.length).toBe(1)
    })


})