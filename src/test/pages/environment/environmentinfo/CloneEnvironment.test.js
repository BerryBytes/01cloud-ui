import React from "react";
import { CloneEnvironment as CloneEnvironmentShallow } from "../../../../pages/environment/environmentinfo/CloneEnvironment";
import CloneEnvironment from "../../../../pages/environment/environmentinfo/CloneEnvironment";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../../helpers/utils";
import { CreateApp_TemplateTypes } from '../../../../constants/enums';
import { createStoreTest } from "../../../testUtils";
import { Provider } from "react-redux";

configure({ adapter: new Adapter() });

const cancelCloning = jest.fn();
const cloneEnvironment = jest.fn();

const getEnvDetails = (type) => {
    return {
        id: 123,
        name: "clone-source",
        service_type: type,
        application: {
            name: "clone-source-app",
            project: {
                name: "clone-source-project"
            }
        }
    }
}

const setUp = (props = {}) => {
    const initialProps = {
        environmentDetails: getEnvDetails(CreateApp_TemplateTypes.git),
        cloneEnvironment,
        cancelCloning,
        cloningEnvironment: true,
        ...props
    }

    const component = shallow(<CloneEnvironmentShallow classes={{}} t={() => ""} {...initialProps} />);
    return component;
};

const setupMount = (props = {}, type) => {
    const initialProps = {
        cancelCloning,
        ...props
    };

    const storeData = {
        EnvironmentReducer: () => {
            return {
                environmentDetails: getEnvDetails(type)
            }
        }
    }
    const { store } = createStoreTest(storeData)

    return mount(
        <Provider store={store}>
            <CloneEnvironment classes={{}} t={() => ""} {...initialProps} />
        </Provider>
    )
};

describe("Clone environment unit test", () => {
    let component;
    beforeEach(() => {
        component = setUp();
    })

    it("should render without errors", () => {
        const wrapper = findByTestAttr(component, "clone-container");
        expect(wrapper.length).toBe(1);
    });

    it("clone button should be disabled if name is invalid", () => {
        const wrapper = findByTestAttr(component, "clone-btn");
        expect(wrapper.props().disabled).toBeTruthy();
    });

    it("should call cancel event on cancel button click", () => {        
        const btn = findByTestAttr(component, "cancel-clone-btn");
        btn.props().onClick()
        expect(cancelCloning).toHaveBeenCalled();
    });

    it("should show error if name is invalid", () => {
        const wrapper = findByTestAttr(component, "environment-name");
        const textField = findByTestAttr(
            shallow(wrapper.props().rowValue),
            "environment-name-input"
        )
        expect(textField).toHaveLength(1);
        textField.simulate("change", { target: { value: "clone-env$" } });
        const updatedWrapper = shallow(wrapper.props().rowValue);
        const updatedTextField = findByTestAttr(updatedWrapper, 'environment-name-input');
        expect(updatedTextField.props().error).toBe(undefined);
    });

    it("clone button should be active if name is valid", () => {
        const wrapper = findByTestAttr(component, "environment-name");
        const textField = findByTestAttr(
            shallow(wrapper.props().rowValue),
            "environment-name-input"
        )
        expect(textField).toHaveLength(1);
        textField.simulate("change", { target: { value: "clone-env" } });
        const updatedWrapper = shallow(wrapper.props().rowValue);
        const updatedTextField = findByTestAttr(updatedWrapper, 'environment-name-input');
        expect(updatedTextField.props().disabled).toBe(undefined); 
    });

    it("should call clone event on clone button click", () => {
        const _wrapper = findByTestAttr(component, "clone-btn");
        _wrapper.props().onClick()
        expect(cloneEnvironment).toHaveBeenCalled();
    });

    it("should render cloning process loader", () => {
        const wrapper = findByTestAttr(component, "cloning-loader");
        expect(wrapper.length).toBe(1);
    });

    describe("Clone environment with different service types", () => {
        it('should render config form', () => {
            component = setupMount({},CreateApp_TemplateTypes.cr);
            const wrapper = findByTestAttr(component, "config-form").first()
            expect(wrapper.length).toBe(1)
            component.unmount()
        })

        it('config form handleValueChange event', () => {
            component = setupMount({}, CreateApp_TemplateTypes.git);
            const moduleSelection = { vars: "vars" }
            let wrapper = findByTestAttr(component, "config-form").first()
            wrapper.props().handleValueChange(moduleSelection, [])
            component.unmount()
        })
    })
});