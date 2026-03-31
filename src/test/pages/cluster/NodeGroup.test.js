import React from "react";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";
import { NodeGroup } from "../../../pages/cluster/NodeGroup";

configure({ adapter: new Adapter() });

const setup = (props) => {
  const testProps = {
    classes: {},
    clusterDetails: { cluster: {}, provider: "gcp" },
    ...props,
  };
  return shallow(<NodeGroup t={() => ""} {...testProps} />);
};

describe("NodeGroup Component", () => {
  let component = setup();
  let cd = { cluster: {}, provider: "gcp" };

  describe("Node group select", () => {
    it("should display the select-box to select the node group", () => {
      component = setup({
        clusterDetails: {
          ...cd,
          node_group_detail: [
            { min_node_count: 1, max_node_count: 2, initial_node_count: 1 },
            { min_node_count: 1, max_node_count: 2, initial_node_count: 1 },
            { min_node_count: 1, max_node_count: 2, initial_node_count: 1 }
          ]
        },
      });
      const wrapper = findByTestAttr(component, "node-group-select");
      expect(wrapper.length).toBe(1);
    });

    it("should display the correct number of node groups to select", () => {
      const wrapper = findByTestAttr(component, "node-group-list").first()
      expect(wrapper.length).toBe(1);
      wrapper.props().onClick()
    });

    it("should call setExpanded on IconButton click", () =>{
      const wrapper = findByTestAttr(component, "card-header")
      const avatar= shallow(wrapper.props().avatar)
      const iconButton = findByTestAttr(avatar, "icon-button")
      iconButton.props().onClick()
    })
  });

  describe("Node group Details Card", () => {
    beforeEach(() => {
      component = setup({
        clusterDetails: {
          ...cd,
          node_group_detail: [{
            node_group_name: "ng_name",
            min_node_count: 3,
            max_node_count: 5,
            initial_node_count: 3,
            instance_type: "type3",
            disk_type: "type4",
            disk_size: "102400",
            preemptible: true,
            node_group_labels: [{ key: "myKey", value: 1234 }]
          }],
        },
      });
    });
    it("should display correct Node Group Name", () => {
      const wrapper = findByTestAttr(component, "node-name");
      expect(wrapper.props().rowValue).toBe("ng_name");
    });

    it("should display correct Instance Type", () => {
      const wrapper = findByTestAttr(component, "node-ins-type");
      expect(wrapper.props().rowValue).toBe("type3");
    });

    it("should display correct Disk Type", () => {
      const wrapper = findByTestAttr(component, "node-d-type");
      expect(wrapper.props().rowValue).toBe("type4");
    });

    it("should display correct Disk Size", () => {
      const wrapper = findByTestAttr(component, "node-d-size");
      expect(wrapper.props().rowValue).toBe("102400 GB");
    });

    it("should display Cost Optimization detail", () => {
      const wrapper = findByTestAttr(component, "node-preem");
      expect(wrapper.length).toBe(1);
    });

    it("should display correct Minimum Node Count", () => {
      const wrapper = findByTestAttr(component, "node-min");
      expect(wrapper.props().rowValue).toBe("3");
    });

    it("should display correct Maximum Node Count", () => {
      const wrapper = findByTestAttr(component, "node-max");
      expect(wrapper.props().rowValue).toBe("5");
    });

    it("should display correct Initial Node Count", () => {
      const wrapper = findByTestAttr(component, "node-init");
      expect(wrapper.props().rowValue).toBe("3");
    });

    it("should display the 'Label' header if node labels are present", () => {
      const wrapper = findByTestAttr(component, "node-label-header");
      expect(wrapper.length).toBe(1);
    });

    it("should display correct key of label", () => {
      const wrapper = findByTestAttr(component, "node-label");
      expect(wrapper.props().rowKey).toBe("myKey");
    });

    it("should display correct value for corresponding key of label", () => {
      const wrapper = findByTestAttr(component, "node-label");
      expect(wrapper.props().rowValue).toBe(1234);
    });
  });
});
