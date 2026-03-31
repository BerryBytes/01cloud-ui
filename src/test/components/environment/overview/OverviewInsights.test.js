import React from "react";
import OverviewInsights from "../../../../components/environment/overview/OverviewInsights";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { MenuItem, Select } from "@material-ui/core";
import ChartCard from "../../../../components/chartcard/ChartCard";
import { findByTestAttr } from "../../../../helpers/utils";
import CPUChartCard from "../../../../components/chartcard/CPUChartCard";
import RAMChartCard from "../../../../components/chartcard/RAMChartCard";

configure({ adapter: new Adapter() });

const environmentDetails = {
    id: 123,
    replicas: 5,
};
const environmentState = {
    cname: "zerone-2021-3884.test.01cloud.dev",
    certificates: null,
    pod_status: [
        {
            condition: [
                {
                    containerID:
                        "containerd://54def896bcd0be68598189e92085df855964171dc9b63835e4de84da00dcd7a1",
                    image:
                        "gcr.io/zerone-devops-labs/zerone-2021-3884:07c235b47190209ae096aec0092997a619031b81",
                    imageID:
                        "gcr.io/zerone-devops-labs/zerone-2021-3884@sha256:6b9df1a0062bf199fd4a71c70fb588f26a6cfb3edc51623797f8a54338c10a04",
                    LastTerminationState: {},
                    name: "node",
                    ready: true,
                    restartCount: 0,
                    started: true,
                    state: { running: { startedAt: "2021-08-23T04:27:54Z" } },
                },
            ],
            label: "node-0",
            label_key: "env",
            namespace: "zerone-2021-3884",
            podname: "zerone-metadata-3884-node-bd649b4cf-plctm",
            release_id: "",
            status: "Running",
        },
    ],
    ready: true,
    release_id: "zerone-metadata-3884",
    state: "Running",
};

const environmentOverviewInsights = {
    cpu_usages: [
        {
            metric: { namespace: "zerone-2021-3884" },
            values: [
                [1629875494, "0.00010815535581743828"],
                [1629875554, "0.00014181215925838985"],
                [1629875614, "0"],
                [1629875674, "0.00011420111015487543"],
            ],
        },
    ],
    data_transfer: {
        receive: [
            {
                metric: { namespace: "zerone-2021-3884" },
                values: [
                    [1629875494, "462.8303679467712"],
                    [1629875554, "460.7452818169622"],
                    [1629875614, "462.18666328594617"],
                    [1629875674, "461.95117151843823"],
                ],
            },
        ],
        transfer: [
            {
                metric: { namespace: "zerone-2021-3884" },
                values: [
                    [1629875494, "2320.1645864322027"],
                    [1629875554, "2318.573127826603"],
                    [1629875614, "2319.315015347404"],
                    [1629875674, "2319.1938063494217"],
                ],
            },
        ],
    },
    disk_usages: [{
        metric: { namespace: "zerone-2021-3884" },
        values: [
            [1629875494, "2320.1645864322027"],
            [1629875554, "2318.573127826603"],
            [1629875614, "2319.315015347404"],
            [1629875674, "2319.1938063494217"],
        ],
    },
    ],
    memory_usages: [
        {
            metric: { namespace: "zerone-2021-3884" },
            values: [
                [1629875494, "65904640"],
                [1629875554, "65961984"],
                [1629875614, "65974272"],
                [1629875674, "66052096"],
            ],
        },
    ],
    total_cpu: 100,
    total_memory: 128,
    total_pv: 0,
};

const getUsageData = jest.fn();
const selectedNameSpace = "zerone-2021-3884";
const hpaInsight = {
    running: [
        {
            metric: {
                namespace: "zerone-2021-3884"
            }
        },
        {
            metric: {
                namespace: "zerone-2021-3884"
            }
        }
    ]
};

const setUp = (props = {}) => {
    let newProps = {
        getUsageData,
        selectedNameSpace,
        hpaInsight,
        environmentOverviewInsights,
        environmentDetails,
        environmentState,
        ...props,
    };

    const component = shallow(
        <OverviewInsights classes={{}} t={() => ""} {...newProps} />
    );

    return component;
};

describe("OverviewInsights Component Test", () => {
    let component;

    beforeEach(() => {
        component = setUp();
    });

    it("should render Overview Insight Container with Ready True", () => {
        const wrapper = findByTestAttr(component, "overviewInsightContainer");
        expect(wrapper.length).toBe(1);
    });

    it("should render Select Options on Overview Insight Container with Ready True", () => {
        const wrapper = findByTestAttr(component, "overviewInsightContainer");
        const selects = wrapper.find(Select);
        expect(selects.length).toBe(1);
    });

    it("Select Options change event", () => {
        const wrapper = findByTestAttr(component, "overviewInsightContainer");
        const selects = wrapper.find(Select);
        selects.props().onChange({ target: { value: "Hour" } })
        expect(getUsageData).toHaveBeenCalled()
    });

    it("should render Select Options with 4 menuItems on Overview Insight Container with Ready True", () => {
        const wrapper = findByTestAttr(component, "overviewInsightContainer");
        const menuItems = wrapper.find(MenuItem);
        expect(menuItems.length).toBe(4);
    });

    it("should render disk usage ChartCard Overview Insight Container with Ready True and auto_scaler not enabled ", () => {
        const wrapper = findByTestAttr(component, "overviewInsightContainer");
        const chartCards = wrapper.find(ChartCard);
        expect(chartCards.length).toBe(1);
    });

    it("should render CPUChartCard Overview Insight Container with Ready True and auto_scaler not enabled ", () => {
        const wrapper = findByTestAttr(component, "overviewInsightContainer");
        const chartCards = wrapper.find(CPUChartCard);
        expect(chartCards.length).toBe(1);
    });

    it("should render RAMChartCard Overview Insight Container with Ready True and auto_scaler not enabled ", () => {
        const wrapper = findByTestAttr(component, "overviewInsightContainer");
        const chartCards = wrapper.find(RAMChartCard);
        expect(chartCards.length).toBe(1);
    });

    it("shouldn't render AutoScale ChartCard Overview Insight Container with Ready True and auto_scaler not enabled ", () => {
        const wrapper = findByTestAttr(component, "hpaScalerChart");
        expect(wrapper.length).toBe(0);
    });

    it("should render AuutoScale ChartCard in Overview Insight Container with Ready True and auto_scaler enabled ", () => {
        component = setUp({
            environmentDetails: {
                ...environmentDetails,
                auto_scaler: {
                    enabled: true
                }
            }
        })
        const wrapper = findByTestAttr(component, "hpaScalerChart");
        expect(wrapper.length).toBe(1);
    });
});
