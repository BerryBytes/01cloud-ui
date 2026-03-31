import React from "react"
import { configure, shallow, mount } from "enzyme"
import Adapter from "enzyme-adapter-react-16"
import { HelmOverviewTab } from "../../../../pages/helmenvironment/helmenvironmentinfo/HelmOverviewTab"
import { findByTestAttr } from "../../../../helpers/utils"
import ActivityLogs from "../../../../components/activitylogs/ActivityLogs"
import OverviewInsights from "../../../../components/environment/overview/OverviewInsights"
import createStore from "../../../../redux/createStore";
import { Provider } from "react-redux";

configure({ adapter: new Adapter() });

const helmEnvironmentDetails = {
    ID: "asasd-jkdsyu-cdj-asj",
}
const helmEnvironmentMetadata = {
    ID: "asasd-jkdsyu-cdj-asj",
}
const helmEnvironmentState = {
    pod_status:{ID:1},
    state: "Running",
    ready: true,
}
const helmActivityLogs = []
const realTimeHelmActivityLogs = []
const helmServiceDetails = {}
const helmEnvironmentOverview = {
    data: {}
}
const fetchHelmActivityLogs = jest.fn()
const startfetchHelmLogs = jest.fn()
const fetchHelmEnvOverview = jest.fn()

const setup = (props = {}) => {
    const newProps = {
        helmEnvironmentDetails,
        helmEnvironmentMetadata,
        helmEnvironmentState,
        fetchHelmActivityLogs,
        fetchHelmEnvOverview,
        helmActivityLogs,
        startfetchHelmLogs,
        isDataNotFound: false,
        realTimeHelmActivityLogs,
        helmServiceDetails,
        helmEnvironmentOverview,
        fetchingHelmEnvOverview: false,
        ...props,
    }
    const component = shallow(
        <HelmOverviewTab classes={{}} t={() => ""}  {...newProps} />
    )
    return component;
}

describe("HelmOverviewTab component", () => {
    let component
    beforeEach(() => {
        component = setup({})
    })

    it("should render overviewContainer", () => {
        const wrapper = findByTestAttr(component, "overviewContainer")
        expect(wrapper.length).toBe(1)
    })

    it("should render ActivityLogs", () => {
        const wrapper = component.find(ActivityLogs)
        expect(wrapper.length).toBe(1)
    })

    describe("EnvironmentState Running", () => {
        it("should render overviewCardContainer", () => {
            const wrapper = findByTestAttr(component, "overviewCardContainer")
            expect(wrapper.length).toBe(1)
        })

        it("should render Overviewinsights when Ready is true", () => {
            const wrapper = component.find(OverviewInsights)
            expect(wrapper.length).toBe(1)
        })

        it("shouldn't render Overviewinsights when Ready is false", () => {
            component.setProps({
                helmEnvironmentState: {
                    ...helmEnvironmentState,
                    ready: false,
                }
            })
            const wrapper = component.find(OverviewInsights)
            expect(wrapper.length).toBe(0)
        })
    })

    describe("EnvironmentState Stopped", () => {
        beforeEach(() => {
            component = setup({
                helmEnvironmentState: {
                    state: "Pending"
                }
            })
        })
        it("shouldn't render overviewCardContainer", () => {
            const wrapper = findByTestAttr(component, "overviewCardContainer")
            expect(wrapper.length).toBe(0)
        })

        it("shouldn't render Overviewinsights", () => {
            const wrapper = component.find(OverviewInsights)
            expect(wrapper.length).toBe(0)
        })
        it("should render BackdropLoader while Helm environment Overview is being fetched is true ", () =>{
            const loader= component.setProps({fetchingHelmEnvOverview:true})
            expect(loader).toHaveLength(1)
        })
    })

    it("mount event", () => {
        const props = {
            clearHelmLogsDetails: jest.fn(),
            helmEnvironmentDetails,
            startfetchHelmLogs,
            fetchHelmActivityLogs,
            fetchHelmEnvOverview,
            helmActivityLogs,
            helmEnvironmentState : {
                pod_status:{ID:1},
                state: "Stopped",
                ready: true,
            }
        }
        const { store } = createStore()
        component = mount(
          <Provider store={store}>
              <HelmOverviewTab classes={{}} t={() => ""} {...props} />
          </Provider>
        );
        component.unmount()
      })

})