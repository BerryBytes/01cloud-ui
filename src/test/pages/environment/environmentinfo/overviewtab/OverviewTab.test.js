import React from "react";
import { OverviewTab } from "../../../../../pages/environment/environmentinfo/overviewtab/OverviewTab";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { AppConstants } from "../../../../../constants/appconstants";
import { findByTestAttr } from "../../../../../helpers/utils";
import OverviewInsights from "../../../../../components/environment/overview/OverviewInsights";
import { CardHeader } from "@material-ui/core";
import { CreateApp_TemplateTypes } from "../../../../../constants/enums";

configure({ adapter: new Adapter() });

const environmentDetails = {
  id: 2805,
  service_type: CreateApp_TemplateTypes.default,
}

const setUp = (props = {}, state = {}) => {
  let newProps = {
    environmentDetails,
    ...props,
  };

  const component = shallow(
    <OverviewTab
      classes={{}}
      t={() => ""}
      fetchEnvironmentOverViewInsights={jest.fn()}
      updateActivityLogs={jest.fn()}
      fetchActivityLogs={jest.fn()}
      fetchHpaInsight={jest.fn()}
      changeHash={jest.fn()}
      startEnv={jest.fn()}
      {...newProps}
    />
  );
  component.setState({
    ...state,
  });
  return component;
};

describe("Overview Tab Test", () => {
  let component
  beforeEach(() => {
    component = setUp();
  })

  it("should render without error", () => {
    component = setUp({
      environmentState: {
        state: AppConstants.EnvironmentStatus.Running
      }
    }, {
      timer: 5
    });
    const wrapper = findByTestAttr(component, "overviewContainer");
    expect(wrapper.length).toBe(1);
  });

  it("should render Activity Container", () => {
    component.setProps({
      clearEnvOverviewInfo: jest.fn(),
      environmentDetails: {
        ...environmentDetails,
        auto_scaler: {
          id: 1
        },
        variables: {
          key: "value"
        }
      },
      environmentState: {
        state: AppConstants.EnvironmentStatus.Running,
        pod_status: [
          {
            namespace: "test"
          }
        ]

      }
    })
    const wrapper = findByTestAttr(component, "activityContainer");
    expect(wrapper.length).toBe(1);
    component.unmount()
  });

  it("Card Header insider ActivityContainer", () => {
    const wrapper = findByTestAttr(component, "activityContainer");
    const header = wrapper.find(CardHeader)
    expect(header.length).toBe(1);
  });
  

  describe("Do not Have environementState as props", () => {
    it("shouldn't render overviewcard", () => {
      const wrapper = findByTestAttr(component, "overviewCardContainer");
      expect(wrapper.length).toBe(0);
    });

    it("should render no State Container", () => {
      const wrapper = findByTestAttr(component, "noStateContainer");
      expect(wrapper.length).toBe(1);
    });

    it("should render noStateLeft Grid with Skeleton", () => {
      const wrapper = findByTestAttr(component, "noStateLeftGrid");
      expect(wrapper.length).toBe(1);
    });

    it("should render noStateRight Grid with Skeleton", () => {
      component.setProps({environmentDetails : {service_type : "cr"}})
      const wrapper = findByTestAttr(component, "noStateRightGrid");
      expect(wrapper.length).toBe(1);
    });
  });

  describe("Have environementState as props", () => {

    beforeEach(() => {
      const props = {
        environmentState: { state: AppConstants.EnvironmentStatus.Running, cname: "test/cname" },
      };
      component = setUp(props);
    });

    it("should render overviewcard", () => {
      const wrapper = findByTestAttr(component, "overviewCardContainer");
      expect(wrapper.length).toBe(1);
    });

    it("should render dns info in case Certificate is ready", () => {
      const oldProps = component.instance().props;
      let _component = component;
      _component.setProps({
        ...oldProps,
        environmentState: {
          ...oldProps.environmentState,
          certificates: [{}],
        },
      });
      _component.setState({
        dnsReady: true,
      });
      const wrapper = findByTestAttr(_component, "variableInfoContainer");
      expect(wrapper.length).toBe(1);
    });

    describe("Environment State Running", () => {
      beforeEach(() => {
        const props = {
          environmentState: {
            state: AppConstants.EnvironmentStatus.Running,
            cname: "test/cname",
            ready: true,
          },
        };
        component = setUp(props);
      });



      it("shouldn't render Start now Button", () => {
        const wrapper = findByTestAttr(component, "startNowButton");
        expect(wrapper.length).toBe(0);
      });


      it("should render OverviewInsights component with Ready True", () => {
        const wrapper = component.find(OverviewInsights)
        expect(wrapper.length).toBe(1);
      });

      it("shouldn't render OverviewInsight component with Ready false", () => {
        const wrapper = component.find(OverviewInsights)
        expect(wrapper.length).toBe(1);
      });
    });

    describe("Environment State Pending", () => {
      beforeEach(() => {
        const props = {
          environmentState: {
            state: AppConstants.EnvironmentStatus.Pending,
            cname: "test/cname",
          },
        };
        component = setUp(props);
      });

      it("shouldn't render CName Link", () => {
        const wrapper = findByTestAttr(component, "cnameLink");
        expect(wrapper.length).toBe(0);
      });

      it("shouldn't render Start now Button", () => {
        const wrapper = findByTestAttr(component, "startNowButton");
        expect(wrapper.length).toBe(0);
      });


      it("should render Overview Insight Container with Ready True", () => {
        const oldProps = component.instance().props;
        component.setProps({
          ...oldProps,
          environmentState: {
            ...oldProps.environmentState,
            ready: true,
          },
        });
        const wrapper = component.find(OverviewInsights)
        expect(wrapper.length).toBe(1);
      });

      it("shouldn't render Overview Insight Container with Ready false", () => {
        const wrapper = component.find(OverviewInsights)
        expect(wrapper.length).toBe(1);
      });
    });

    describe("Environment State Stopped", () => {
      beforeEach(() => {
        const props = {
          environmentState: {
            state: AppConstants.EnvironmentStatus.Stopped,
            cname: "test/cname",
          },
        };
        component = setUp(props);
      });

      it("shouldn't render CName Link", () => {
        const wrapper = findByTestAttr(component, "cnameLink");
        expect(wrapper.length).toBe(0);
      });


      it("shouldn't render Domain Setting Link", () => {
        const wrapper = findByTestAttr(component, "domainSettingLink");
        expect(wrapper.length).toBe(0);
      });

      it("shouldn't render Overview Insight Container", () => {
        const wrapper = findByTestAttr(component, "overviewInsightContainer");
        expect(wrapper.length).toBe(0);
      });

    });
  });
});
