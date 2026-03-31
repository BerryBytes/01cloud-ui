import { act } from "@testing-library/react";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { DeploymentForm } from "../../../components/deploymentformbody/DeploymentForm";
import HelmEnvBasicFields from "../../../components/deploymentformbody/HelmEnvBasicFields";

configure({ adapter: new Adapter() });

const createHelmEnvironment = jest.fn()
const getChartVersions = jest.fn()
const clearChartVersionConfig = jest.fn()
const getChartVersionConfig = jest.fn()

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn(), history: jest.fn() };
    let comp = shallow(<DeploymentForm {...initialProps} {...props} />);
    return comp;
};

const setupMount = props => {
    const initialProps = {
      ...props,
      appDetails:{chart_id:1},
      chartConfig: {
        values: "values",
        schema: "{}"
      },
      getChartVersions,
      clearChartVersionConfig,
      getChartVersionConfig
    };
  
    return mount(<DeploymentForm {...initialProps} />);
  };
describe("DeploymentForm", () => {
    let component

    beforeEach(() => {
        component = setup({
            createHelmEnvironment,
            chartConfig: {
                values: "values",
                schema: "{}"
            },
            chart_id: 5,
            getChartVersions: jest.fn(),
            clearChartVersionConfig: jest.fn(),
        })
    })

    it("should render main-container", () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render HelmEnvBasisFields", () => {
        const wrapper = component.find(HelmEnvBasicFields)
        expect(wrapper.length).toBe(1)
    })

    it("HelmEnvBasisFields handleValuesChange event", () => {
        let wrapper = component.find(HelmEnvBasicFields)
        wrapper.props().handleValuesChange("test")
        wrapper = component.find(HelmEnvBasicFields)
        expect(wrapper.props().appValues).toBe("test")
    })

    it("HelmEnvBasisFields handleReleaseNameChange event with valid value", () => {
        let wrapper = component.find(HelmEnvBasicFields)
        wrapper.props().handleReleaseNameChange({
            target: {
                value: "test"
            }
        })
        wrapper = component.find(HelmEnvBasicFields)
        expect(wrapper.props().releaseName).toBe("test")
        expect(wrapper.props().releaseNameErrorMessage).toBe("")
    })

    it("HelmEnvBasisFields handleReleaseNameChange event with in valid value", () => {
        let wrapper = component.find(HelmEnvBasicFields)
        wrapper.props().handleReleaseNameChange({
            target: {
                value: ""
            }
        })
        wrapper = component.find(HelmEnvBasicFields)
        expect(wrapper.props().releaseName).toBe("")
        expect(wrapper.props().releaseNameErrorMessage).toBe("Name can't be empty")
    })

    it("HelmEnvBasisFields versionChangeHandler event with in valid value", () => {
        let wrapper = component.find(HelmEnvBasicFields)
        wrapper.props().versionChangeHandler({
            target: {
                value: "version"
            }
        })
        wrapper = component.find(HelmEnvBasicFields)
        expect(wrapper.props().selectedVersion).toBe("version")
    })

    it("HelmEnvBasisFields setValuesModifiedTrue event", () => {
        let wrapper = component.find(HelmEnvBasicFields)
        wrapper.props().setValuesModifiedTrue("test")
    })


    it("should render create env button", () => {
        const wrapper = findByTestAttr(component, "create-env-button")
        expect(wrapper.length).toBe(1)
    })

    it(" create env button click event", () => {
        const wrapper = findByTestAttr(component, "create-env-button")
        wrapper.props().onClick()
        expect(createHelmEnvironment).toHaveBeenCalled()
    })





    it("should render BackdropLoader when fetchingChartVersions is true ", () =>{
        component.setProps({fetchingChartVersions:true})
        const BackdropLoader = findByTestAttr(component, "chart-Version")
        expect(BackdropLoader).toHaveLength(1)
    })
    it("should render BackdropLoader when fetchingChartConfig is true ", () =>{
        component.setProps({fetchingChartConfig:true})
        const BackdropLoader = findByTestAttr(component, "chart-config")
        expect(BackdropLoader).toHaveLength(1)
    })
    it("should render BackdropLoader when creatingHelmEnv is true ", () =>{
        component.setProps({creatingHelmEnv:true})
        const BackdropLoader = findByTestAttr(component, "helmEnv")
        expect(BackdropLoader).toHaveLength(1)
    })

    describe("test useEffect", () => {
    beforeEach(() => {
      component = setupMount();
    });

    it("when there is chart_id of appDetails, it should call getChartVersions", () => {
      expect(getChartVersions).toHaveBeenCalled();
    });

    it("on unmount, it should call clearChartVersionConfig", () => {
        component.unmount()
        expect(clearChartVersionConfig).toHaveBeenCalled();
    });

    it("if selectedVersion is not equal to 'Version', it should call getChartVersionConfig", () => {
        act(() =>{
            let wrapper = component.find(HelmEnvBasicFields)
            wrapper.props().versionChangeHandler({
                target: {
                    value: ""
                }
            })
        })
        expect(getChartVersionConfig).toHaveBeenCalled()
      
    })

  });
})