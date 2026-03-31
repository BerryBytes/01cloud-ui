import React from "react";
import { Logs } from "../../../../components/environment/logs/Logs";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import RefreshIcon from "@material-ui/icons/Refresh";
import {
    Select,
    MenuItem
} from "@material-ui/core";
import { findByTestAttr } from "../../../../helpers/utils";

configure({ adapter: new Adapter() });

const fetchLogsData = jest.fn()
const logs = [
    {
        Log: "test logs",
        PodName: "test",
    },
    {
        Log: "test log message",
        PodName: "test1",
    },
    {
        Log: "",
        PodName: "test2",
    },
]

const pods = [
    {
        Label: "test",
    },
]
const setUp = (props = {}) => {
    let newProps = {
        match: {
            params: {
                eId: "2763",
            },
        },
        fetchLogsData,
        logs: [],
        pods: [],
        logsInitiate: {
            message: ""
        },
        ...props,
    };
    const component = shallow(
        <Logs classes={{}} t={() => ""} {...newProps} />
    );
    return component;
};

describe("Logs Component unit test", () => {
    let component;
    beforeEach(() => {
        component = setUp();
    });

    it("should render without errors", () => {
        const wrapper = findByTestAttr(component, "log-container");
        expect(wrapper.length).toBe(1);
    });

    it("should render refresh icon ", () => {
        const wrapper = findByTestAttr(component, "refreshIcon");
        const refIcon = wrapper.find(RefreshIcon);
        expect(wrapper.length).toBe(1);
        expect(refIcon.length).toBe(1);
    });

    it("should render two Select options", () => {
        const wrapper = component.find(Select);
        expect(wrapper.length).toBe(2);
    });

    it("should render pod Select option", () => {
        const wrapper = findByTestAttr(component, "podSelect");
        expect(wrapper.length).toBe(1);
    });

    it("should disable pod Select option with pods having length 0", () => {
        component.setProps(
            {
                pods: [],
            },
            () => {
                const wrapper = findByTestAttr(component, "podSelect");
                expect(wrapper.props().disabled).toBe(true);
            }
        );
    });

    it("should render pod Select option with correct options length", () => {
        component.setProps(
            {
                pods,
            },
            () => {
                const wrapper = findByTestAttr(component, "podSelect");
                const items = wrapper.find(MenuItem);
                expect(items.length).toBe(
                    pods.length + 1
                );
                const item1 = items.findWhere((m) => {
                    return m.props().value === "Select";
                });
                expect(item1.length).toBe(1);
                pods.forEach((p) => {
                    const item = items.findWhere((m) => {
                        return m.props().value === p.Label;
                    });
                    expect(item.length).toBe(1);
                });
            }
        );
    });

    it("should render duration Select option and with 4 options", () => {
        const wrapper = findByTestAttr(component, "durationSelect");
        expect(wrapper.length).toBe(1);
        const items = wrapper.find(MenuItem);
        expect(items.length).toBe(4);
    });

    it("should trigger 'handlePodChange' on change event of pod select", () => {
        let wrapper = findByTestAttr(component, "podSelect");
        wrapper.props().onChange({ target: { value: "test" } });
        wrapper = findByTestAttr(component, "podSelect");
        expect(wrapper.props().value).toBe("test")
    });

    it("should trigger 'handleDurationChange' on change event of duration select", () => {
        let wrapper = findByTestAttr(component, "durationSelect");
        wrapper.props().onChange({ target: { value: "test" } });
        wrapper = findByTestAttr(component, "durationSelect");
        expect(wrapper.props().value).toBe("test")
    });

    describe("Props > EnvironmentStatus is null", () => {
        beforeEach(() => {
            component = setUp(
                {
                    logs: null,
                },
                {}
            );
        });
        it("should not render logsContainer", () => {
            const wrapper = findByTestAttr(component, "logsContainer");
            expect(wrapper.length).toBe(0);
        });
    });

    describe("State > selectedPod is invalid", () => {
        beforeEach(() => {
            let wrapper = findByTestAttr(component, "podSelect");
            wrapper.props().onChange({ target: { value: "Select" } });
        });

        it("should not render logsContainer", () => {
            const wrapper = findByTestAttr(component, "logsContainer");
            expect(wrapper.length).toBe(0);
        });

        it("should render no Logs image", () => {
            const wrapper = findByTestAttr(component, "noLogsImage");
            expect(wrapper.length).toBe(1);
        });
    });

    describe("Valid pod selected and props > environmentStatus", () => {
        beforeEach(() => {
            const props = {
                logs,
                pods,
            };
            component = setUp(props);
            let wrapper = findByTestAttr(component, "podSelect");
            wrapper.props().onChange({ target: { value: props.pods[0].Label } });

        });

        it("should render logsContainer", () => {
            const wrapper = findByTestAttr(component, "logsContainer");
            expect(wrapper.length).toBe(1);
        });

        it("should render Arrow Button", () => {
            const wrapper = findByTestAttr(component, "arrowButton");
            expect(wrapper.length).toBe(1);
        });

        it("should render LogsEnd Ref div", () => {
            const wrapper = findByTestAttr(component, "logsEndRef");
            expect(wrapper.length).toBe(1);
        });


        it("should render logMessages", () => {
            const message = logs.map((item) => {
                return item.PodName === pods[0].Label
                    ? item.Log !== ""
                        ? item.Log
                        : "**No logs**"
                    : "";
            }).join("");
            const ansi = findByTestAttr(component, "ansi-log");
            expect(ansi.props().children).toBe(message);
        });
    });

    it("should trigger handleRefresh on clicking refresh icon ", () => {
        let wrapper = findByTestAttr(component, "podSelect");
        wrapper.props().onChange({ target: { value: pods[0].Label } });
        const refreshIcon = findByTestAttr(component, "refreshIcon");
        refreshIcon.props().onClick();
        expect(fetchLogsData).toHaveBeenCalled();
    });
});
