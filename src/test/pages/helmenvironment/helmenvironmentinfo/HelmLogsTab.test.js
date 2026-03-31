import React from "react"
import { configure, shallow , mount} from "enzyme"
import Adapter from "enzyme-adapter-react-16"
import { HelmLogsTab } from "../../../../pages/helmenvironment/helmenvironmentinfo/HelmLogsTab"
import { findByTestAttr } from "../../../../helpers/utils"
import Logs from "../../../../components/environment/logs/Logs"
import createStore from "../../../../redux/createStore";
import { Provider } from "react-redux";

configure({ adapter: new Adapter() });

const helmEnvironmentDetails = {
    ID: "asasd-jkdsyu-cdj-asj",
}
const helmPods = [1, 2, 3]
const helmLogsInitiate = {}
const helmLogs = []
const fetchHelmPods = jest.fn()
const startfetchHelmLogs = jest.fn()
const fetchHelmLogs = jest.fn()

const setup = (props = {}) => {
    const newProps = {
        helmPods,
        helmEnvironmentDetails,
        helmLogs,
        fetchHelmLogs,
        startfetchHelmLogs,
        fetchHelmPods,
        helmLogsInitiate,
        ...props,
    }
    let component = shallow(
        <HelmLogsTab classes={{}} t={() => ""}  {...newProps} />
    )
    return component;
}

describe("HelmLogsTab component", () => {
    let component
    beforeEach(() => {
        component = setup({})
    })

    it("should render helmLogs container", () => {
        const wrapper = findByTestAttr(component, "helm-logs-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render Logs component", () => {
        const wrapper = component.find(Logs)
        expect(wrapper.length).toBe(1)
    })

    it("should pass correct props to Logs component", () => {
        const wrapper = component.find(Logs)
        expect(JSON.stringify(wrapper.props().logs)).toBe(JSON.stringify(helmLogs))
        expect(JSON.stringify(wrapper.props().pods)).toBe(JSON.stringify(helmPods))
        expect(JSON.stringify(wrapper.props().logsInitiate)).toBe(JSON.stringify(helmLogsInitiate))
    })

    describe("fetchLogsData call", () => {
        let wrapper
        beforeEach(() => {
            component = setup()
            wrapper = component.find(Logs)
        })

        it("shouldn't call fetchHelmPods if pods is passed as false", () => {
            wrapper.props().fetchLogsData({
                pods: false
            })
            expect(fetchHelmPods).toHaveBeenCalledTimes(0)
        })

        it("should call fetchHelmPods if pods is passed as true", () => {
            wrapper.props().fetchLogsData({
                pods: true
            })
            expect(fetchHelmPods).toHaveBeenCalled()
        })

        it("shouldn't call startfetchHelmLogs if logs is passed as false", () => {
            wrapper.props().fetchLogsData({
                logs: false
            })
            expect(startfetchHelmLogs).toHaveBeenCalledTimes(0)
        })

        it("should call startfetchHelmLogs if logs is passed as true", () => {
            wrapper.props().fetchLogsData({
                logs: true
            })
            expect(startfetchHelmLogs).toHaveBeenCalled()
        })
        it("should render BackdropLoader while fetchingHelmLogs is true", () =>{
            component.setProps({fetchingHelmLogs:true})
            const loader = findByTestAttr(component, "fetch-helmlogs")
            expect(loader).toHaveLength(1)
        })
        it("should render BackdropLoader while fetchingHelmPods is true", () =>{
            component.setProps({fetchingHelmPods:true})
            const loader = findByTestAttr(component, "fetch-pods")
            expect(loader).toHaveLength(1)
        })
        it("should render BackdropLoader while isLoading is true", () =>{
            component.setProps({isLoading:true})
            const loader = findByTestAttr(component, "loading")
            expect(loader).toHaveLength(1)
        })
        it("mount event", () => {
            const props = {
                clearHelmLogsDetails: jest.fn(),
                helmEnvironmentDetails,
                fetchHelmPods,
                startfetchHelmLogs,
            }
            const { store } = createStore()
            component = mount(
              <Provider store={store}>
                  <HelmLogsTab classes={{}} t={() => ""} {...props} />
              </Provider>
            );
            component.unmount()
          })
    })
})
