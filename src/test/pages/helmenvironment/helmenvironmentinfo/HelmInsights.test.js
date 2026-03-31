import React from "react"
import { configure, mount } from "enzyme"
import Adapter from "enzyme-adapter-react-16"
import { HelmInsights } from "../../../../pages/helmenvironment/helmenvironmentinfo/HelmInsights"
import Insight from "../../../../components/environment/insight/Insight"

configure({ adapter: new Adapter() });

const helmEnvironmentDetails = {
    ID: "asasd-jkdsyu-cdj-asj",
}

const helmEnvironmentState = {
    state: "Running",
    ready: true,
}
const helmEnvironmentInsights = {}

const fetchHelmEnvInsight = jest.fn()

const setup = (props = {}) => {
    const newProps = {
        helmEnvironmentDetails,
        helmEnvironmentState,
        helmEnvironmentInsights,
        fetchHelmEnvInsight,
        ...props,
    }
    const component = mount(
        <HelmInsights classes={{}} t={() => ""}  {...newProps} />
    )
    return component;
}

describe("HelmInsights component", () => {
    let component
    beforeEach(() => {
        component = setup({})
    })
    it("should render Insight component ", () => {
        const comp = component.find(Insight)
        expect(comp.length).toBe(1)
    })

    describe("Correct prop to Insight Component", () => {
        let insightComp
        beforeEach(() => {
            component = setup({
                helmEnvironmentDetails,
                helmEnvironmentInsights,
                fetchHelmEnvInsight,
            })
            insightComp = component.find(Insight)
        })

        it("should pass correct prop as environmentState to insight", () => {
            expect(JSON.stringify(insightComp.props().environmentState)).toBe(JSON.stringify(helmEnvironmentState))
        })

        it("should pass correct prop as insights to insight", () => {
            expect(JSON.stringify(insightComp.props().insights)).toBe(JSON.stringify(helmEnvironmentInsights))
        })

        it("should call fetchHelmEnvInsight ongetDataUsage Call", () => {
            insightComp.props().getUsageData({
                duration: "Hour"
            })
            expect(fetchHelmEnvInsight).toHaveBeenCalled()
        })
    })

})