import React from "react";
import { HPA } from "../../../components/hpa/HPA";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });

const setup = (props) => {
  let _props = {
    t: jest.fn(),
    checkIfRamAndCoreAvailable: jest.fn(),
    setHPA: jest.fn(),
    classes: {},
    ...props,
  };
  return shallow(<HPA {..._props} />);
};

describe("HPA card", () => {
  let component = setup();

  it('should render main container without error', () => {
      const wrapper = findByTestAttr(component, "main-container")
      expect(wrapper.length).toBe(1)
  })

  it('should render options header without error', () => {
    const wrapper = findByTestAttr(component, "options-header")
    expect(wrapper.length).toBe(1)
  })

  it('should render replica limit without error', () => {
    const wrapper = findByTestAttr(component, "replica-limit")
    expect(wrapper.length).toBe(1)
  })

  it('should render replica limit with value of max replica', () => {
    component.setProps({ max_replica_limit: 10 })
    const wrapper = findByTestAttr(component, "replica-limit")
    expect(wrapper.text()).toBe(" 10")
  })

  it('should render max replica without error', () => {
    const wrapper = findByTestAttr(component, "max-replica")
    expect(wrapper.length).toBe(1)
  })

  it('should render max replica changer without error', () => {
    const wrapper = findByTestAttr(component, "max-replica-changer")
    expect(wrapper.length).toBe(1)
  })

  it('should update the value when update is clicked', () => {
    const maxReplicaChange = jest.fn()
    component.instance().maxReplicaChange = maxReplicaChange
    const wrapper = findByTestAttr(component, "max-replica-changer")
    wrapper.props().updateValueChange()
    expect(maxReplicaChange).toHaveBeenCalled()
  })

  it('should render min replica without error', () => {
    const wrapper = findByTestAttr(component, "min-replica")
    expect(wrapper.length).toBe(1)
  })

  it('should render min replica changer without error', () => {
    const wrapper = findByTestAttr(component, "min-replica-changer")
    expect(wrapper.length).toBe(1)
  })

  it('should update the value when update is clicked', () => {
    const minReplicaChange = jest.fn()
    component.instance().minReplicaChange = minReplicaChange
    const wrapper = findByTestAttr(component, "min-replica-changer")
    wrapper.props().updateValueChange()
    expect(minReplicaChange).toHaveBeenCalled()
  })

	it("simulating cpu usage change event", () => {
		const mockCallback = jest.fn();
		component.instance().cpu_usage_control = mockCallback;
		const wrapper = findByTestAttr(component, "cpu-usage");
		const formSwitch = shallow(wrapper.props().control);
		formSwitch.simulate("change", { target: {} });
		expect(mockCallback).toHaveBeenCalled();
	});

	it("simulating cpu average uitization change", () => {
    component.setState({cpu_usage: true})
		const mockCallback = jest.fn();
		component.instance().handleHPAChange = mockCallback;
		const wrapper = findByTestAttr(component, "cpu-average-utilization");
		wrapper.simulate("change", { target: {} });
		expect(mockCallback).toHaveBeenCalled();
	});

  it("simulating memory usage change event", () => {
		const mockCallback = jest.fn();
		component.instance().memory_usage_control = mockCallback;
		const wrapper = findByTestAttr(component, "memory-usage");
		const formSwitch = shallow(wrapper.props().control);
		formSwitch.simulate("change", { target: {} });
		expect(mockCallback).toHaveBeenCalled();
	});

	it("simulating memory average uitization change", () => {
    component.setState({memory_usage: true})
		const mockCallback = jest.fn();
		component.instance().handleHPAChange = mockCallback;
		const wrapper = findByTestAttr(component, "memory-average-utilization");
		wrapper.simulate("change", { target: {} });
		expect(mockCallback).toHaveBeenCalled();
	});

  it('should update the value when update is clicked', () => {
    const toggleAdvance = jest.fn()
    component.instance().toggleAdvance = toggleAdvance
    const wrapper = findByTestAttr(component, "advance-settings")
    wrapper.props().onClick()
    expect(toggleAdvance).toHaveBeenCalled()
  })

  it('should render scale up icon', () => {
    component.setState({openAdvanceSettings: true})
    const wrapper = findByTestAttr(component, "scale-up-icon")
    expect(wrapper.length).toBe(1)
  })

  it('should render hpa interval', () => {
    component.setState({openAdvanceSettings: true})
    const wrapper = findByTestAttr(component, "hpa-interval")
    expect(wrapper.length).toBe(1)
  })

  it("simulating up average traffic uitization change", () => {
    component.setState({openAdvanceSettings: true})
		const mockCallback = jest.fn();
		component.instance().handleHPAChange = mockCallback;
		const wrapper = findByTestAttr(component, "up-average-traffic");
		wrapper.simulate("change", { target: {} });
		expect(mockCallback).toHaveBeenCalled();
	});

  it('should render hpa change', () => {
    component.setState({openAdvanceSettings: true})
    const wrapper = findByTestAttr(component, "change")
    expect(wrapper.length).toBe(1)
  })

  it("simulating up value change", () => {
    component.setState({openAdvanceSettings: true})
		const mockCallback = jest.fn();
		component.instance().handleHPAChange = mockCallback;
		const wrapper = findByTestAttr(component, "up-value");
		wrapper.simulate("change", { target: {} });
		expect(mockCallback).toHaveBeenCalled();
	});

  it("simulating up type change", () => {
    component.setState({openAdvanceSettings: true})
		const mockCallback = jest.fn();
		component.instance().handleHPAChange = mockCallback;
		const wrapper = findByTestAttr(component, "up-value");
		wrapper.simulate("change", { target: {} });
		expect(mockCallback).toHaveBeenCalled();
	});

  it('should render hpa change interval', () => {
    component.setState({openAdvanceSettings: true})
    const wrapper = findByTestAttr(component, "change-interval")
    expect(wrapper.length).toBe(1)
  })

  it("simulating up time interval change", () => {
    component.setState({openAdvanceSettings: true})
		const mockCallback = jest.fn();
		component.instance().handleHPAChange = mockCallback;
		const wrapper = findByTestAttr(component, "up-time-interval");
		wrapper.simulate("change", { target: {} });
		expect(mockCallback).toHaveBeenCalled();
	});

  it('should render scale down', () => {
    component.setState({openAdvanceSettings: true})
    const wrapper = findByTestAttr(component, "scale-down")
    expect(wrapper.length).toBe(1)
  })

  it('should render interval scale down', () => {
    component.setState({openAdvanceSettings: true})
    const wrapper = findByTestAttr(component, "interval-scale-down")
    expect(wrapper.length).toBe(1)
  })

  it("simulating down average traffic change", () => {
    component.setState({openAdvanceSettings: true})
		const mockCallback = jest.fn();
		component.instance().handleHPAChange = mockCallback;
		const wrapper = findByTestAttr(component, "down-average-traffic");
		wrapper.simulate("change", { target: {} });
		expect(mockCallback).toHaveBeenCalled();
	});

  it('should render hpa change', () => {
    component.setState({openAdvanceSettings: true})
    const wrapper = findByTestAttr(component, "hpa-change")
    expect(wrapper.length).toBe(1)
  })

  it("simulating down value change", () => {
    component.setState({openAdvanceSettings: true})
		const mockCallback = jest.fn();
		component.instance().handleHPAChange = mockCallback;
		const wrapper = findByTestAttr(component, "down-value");
		wrapper.simulate("change", { target: {} });
		expect(mockCallback).toHaveBeenCalled();
	});

  it("simulating down type change", () => {
    component.setState({openAdvanceSettings: true})
		const mockCallback = jest.fn();
		component.instance().handleHPAChange = mockCallback;
		const wrapper = findByTestAttr(component, "down-type");
		wrapper.simulate("change", { target: {} });
		expect(mockCallback).toHaveBeenCalled();
	});

  it('should render change interval time', () => {
    component.setState({openAdvanceSettings: true})
    const wrapper = findByTestAttr(component, "change-interval-time")
    expect(wrapper.length).toBe(1)
  })

  it("simulating down time interval change", () => {
    component.setState({openAdvanceSettings: true})
		const mockCallback = jest.fn();
		component.instance().handleHPAChange = mockCallback;
		const wrapper = findByTestAttr(component, "down-time-interval");
		wrapper.simulate("change", { target: {} });
		expect(mockCallback).toHaveBeenCalled();
	});
});
