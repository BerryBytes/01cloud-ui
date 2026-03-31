import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import { AppConstants } from "../../../../../constants/appconstants";
import { Insights } from "../../../../../pages/environment/environmentinfo/insighttab/InsightTab";
import Insight from "../../../../../components/environment/insight/Insight";

configure({ adapter: new Adapter() });

const environmentState = {
  pod_status: [
    {
      condition: [
        {
          name: "test1",
          ready: true,
          state: {
            running: {
              startedAt: "2020-12-07T10:15:01Z"
            },
          },
        },
      ],
      label: "test1-0",
      namespace: "test1",
      podname: "test1",
      release_id: "",
      status: AppConstants.EnvironmentStatus.Running,
    },
    {
      condition: [
        {
          name: "test2",
          ready: true,
          state: {
            running: {
              startedAt: "2020-12-07T10:15:01Z"
            },
          },
        },
      ],
      label: "test2-0",
      namespace: "test2",
      podname: "test2",
      release_id: "",
      status: AppConstants.EnvironmentStatus.Running,
    },
  ]
}

const environmentInsights = {
  cpu_usages: null,
  data_transfer: { receive: null, transfer: null },
  memory_usages: null,
  total_cpu: 100,
  total_memory: 128,
};

const fetchEnvironmentInsights = jest.fn()

const setUp = (props = {}, state) => {
  let newProps = {
    environmentDetails: {},
    environmentInsights: {},
    environmentState: {},
    hpaInsight: {},
    fetchingEnvInsight: {},
    location: {
      hash: "",
    },
    match: {
      params: {
        id: "2763",
      },
    },
    fetchEnvironmentInsights: jest.fn(),
    clearEnvInsights: jest.fn(),
    ...props,
  };

  const component = shallow(
    <Insights classes={{}} t={() => ""} {...newProps} />
  );
  if (state) {
    component.setState({
      ...state,
    });
  }
  return component;
};

describe("Environment InsightTab Unit Test", () => {
  let component
  beforeEach(() => {
    component = setUp({}, {});
  })

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "insightContainer");
    expect(wrapper.length).toBe(1);
  });

  it("should render Insight component ", () => {
    const comp = component.find(Insight)
    expect(comp.length).toBe(1)
  })

  describe("Correct prop to Insight Component", () => {
    let insightComp
    beforeEach(() => {
      component = setUp({
        environmentState,
        environmentInsights,
        fetchEnvironmentInsights,
      })
      component.setProps({
        environmentDetails: {
          id: 2
        }
      })
      insightComp = component.find(Insight)
    })

    it("should pass correct prop as environmentState to insight", () => {
      expect(JSON.stringify(insightComp.props().environmentState)).toBe(JSON.stringify(environmentState))
      component.unmount()
    })

    it("should pass correct prop as insights to insight", () => {
      expect(JSON.stringify(insightComp.props().insights)).toBe(JSON.stringify(environmentInsights))
    })

    it("should call fetchEnvironmentInsights ongetDataUsage Call", () => {
      insightComp.props().getUsageData({
        duration: "Hour"
      })
      expect(fetchEnvironmentInsights).toHaveBeenCalled()
    })
  })
});
