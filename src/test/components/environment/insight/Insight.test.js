import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { AppConstants } from "../../../../constants/appconstants";
import { findByTestAttr } from "../../../../helpers/utils";
import Insight from "../../../../components/environment/insight/Insight"
import { Select, MenuItem } from "@material-ui/core"
import CPUChartCard from "../../../../components/chartcard/CPUChartCard";
import RAMChartCard from "../../../../components/chartcard/RAMChartCard";
import DataUsageChartCard from '../../../../components/chartcard/DataUsageChartCard';
configure({ adapter: new Adapter() });

const getUsageData = jest.fn()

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

const insights = {
    cpu_usages: null,
    data_transfer: { receive: null, transfer: null },
    memory_usages: null,
    total_cpu: 100,
    total_memory: 128,
};

const setUp = (props = {}) => {
    let newProps = {
        getUsageData,
        ...props
    }

    const component = shallow(<Insight classes={{}} t={() => ""} {...newProps} />)

    return component
}

describe("Insight Component", () => {
    let component
    beforeEach(() => {
        component = setUp({
            environmentState,
            insights
        })
    })

    it("should render insightContainer", () => {
        const wrapper = findByTestAttr(component, "insightContainer");
        expect(wrapper.length).toBe(1);
    });

    it("should render two Select Options ", () => {
        const wrapper = component.find(Select);
        expect(wrapper.length).toBe(2);
    });

    it("should render Pod Select ", () => {
        const wrapper = findByTestAttr(component, "podSelect");
        expect(wrapper.length).toBe(1);
    });

    it("should render time Select ", () => {
        const wrapper = findByTestAttr(component, "timeSelect");
        expect(wrapper.length).toBe(1);
    });

    it("should have 4 menuitems in time select ", () => {
        const wrapper = findByTestAttr(component, "timeSelect");
        const items = wrapper.find(MenuItem);
        expect(items.length).toBe(4);
    });

    it("should have chartContainer ", () => {
        const wrapper = findByTestAttr(component, "chartContainer");
        expect(wrapper.length).toBe(1);
    });

    it("should render DiskUsageChartCard ", () => {
        const wrapper = findByTestAttr(component, "chartContainer");
        const cards = wrapper.find(DataUsageChartCard);
        expect(cards.length).toBe(1);
    });

    it("should render CPUChartCard ", () => {
        const wrapper = findByTestAttr(component, "chartContainer");
        const cards = wrapper.find(CPUChartCard);
        expect(cards.length).toBe(1);
    });

    it("should render RAMChartCard ", () => {
        const wrapper = findByTestAttr(component, "chartContainer");
        const cards = wrapper.find(RAMChartCard);
        expect(cards.length).toBe(1);
    });

    it("should call getDataUsage on change of pod", () => {
        const select = findByTestAttr(component, "podSelect");
        select.simulate("change", { target: { value: "newVal" } });
        expect(getUsageData).toHaveBeenCalled;
    });

    it("should call getDataUsage on change of time", () => {
        const select = findByTestAttr(component, "timeSelect");
        select.simulate("change", { target: { value: "newVal" } });
        expect(getUsageData).toHaveBeenCalled;
    });

    describe("Do not have environmentState as props", () => {
        beforeEach(() => {
            component = setUp();
        });

        it("should have 0 menuitems in podSelect", () => {
            component.setProps(
                {
                    environmentState: {},
                },
                () => {
                    const wrapper = findByTestAttr(component, "podSelect");
                    const items = wrapper.find(MenuItem);
                    expect(items.length).toBe(0);
                }
            );
        });
    });

    describe("Have environmentState as props", () => {
        it("should have 0 menuitems if podStatus is null", () => {
            component.setProps(
                {
                    environmentState: {
                        ...component.props(),
                        pod_status: null,
                    },
                },
                () => {
                    const wrapper = findByTestAttr(component, "podSelect");
                    const items = wrapper.find(MenuItem);
                    expect(items.length).toBe(0);
                }
            );
        });

        it("should have 0 menuitems if podStatus is empty array", () => {
            const _environmentState = {
                ...environmentState,
                pod_status: [],
            }
            component.setProps(
                {
                    environmentState: _environmentState
                },
                () => {
                    const wrapper = findByTestAttr(component, "podSelect");
                    const items = wrapper.find(MenuItem);
                    expect(items.length).toBe(
                        _environmentState?.pod_status?.length
                    );
                }
            );
        });

        it("should have menuitems equall to length of PodStatus", () => {
            const _environmentState = {
                ...environmentState,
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
                        status: "Running",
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
                        status: "Running",
                    },
                ],
            }
            component.setProps(
                {
                    environmentState: _environmentState
                }, () => {
                    const wrapper = findByTestAttr(component, "podSelect");
                    const items = wrapper.find(MenuItem);
                    expect(items.length).toBe(
                        _environmentState?.pod_status?.length
                    );
                }
            );
        });
    })
})