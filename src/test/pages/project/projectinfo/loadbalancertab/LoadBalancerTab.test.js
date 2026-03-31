import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../../../helpers/utils";
import { LoadbalancerInfo } from "../../../../../pages/project/projectinfo/loadbalancertab/LoadbalancerInfo";
import { LoadbalancerTab } from "../../../../../pages/project/projectinfo/loadbalancertab/LoadBalancerTab";

configure({ adapter: new Adapter() });

const fetchLoadbalancers = jest.fn()
const createLoadbalancer = jest.fn()
const deleteLoadbalancer = jest.fn()
const clearLoadBanalcerData = jest.fn()
const setUp = (props = {}, mode) => {
  const _props = {
    fetchLoadbalancers,
    createLoadbalancer,
    deleteLoadbalancer,
    clearLoadBanalcerData,
    ...props
  }
  const component = shallow(
    <LoadbalancerTab classes={{}} t={() => ""} {..._props} />
  );
  component.setState({
    mode: mode ?? 0,
  });
  return component;
};

describe("LoadbalancerTab", () => {
  let component
  beforeEach(() => {
    component = setUp({
      projectDetails: {
        id: 2
      }
    });
  })

  it("should render without errors", () => {
    component = setUp()
    component.setProps({
      projectDetails: {
        id: 2,
      }
    })
    const wrapper = findByTestAttr(component, "loadbalancerComponent");
    expect(wrapper.length).toBe(1);
    component.unmount()
  });

  describe("Mode set to 0", () => {
    let comp = setUp({});

    it("should not render loadbalancerinfo", () => {
      const wrapper = comp.find(LoadbalancerInfo);
      expect(wrapper.length).toBe(0);
    });

    it("should not render back button", () => {
      const wrapper = findByTestAttr(comp, "backButton");
      expect(wrapper.length).toBe(0);
    });

    describe("Have Props", () => {
      let c;
      describe("Have loadbalancerList empty", () => {
        beforeEach(() => {
          const props = {
            loadbalancersList: [],
          };
          c = setUp(props);
        });

        it("should render no loadbalancerCard", () => {
          const wrapper = findByTestAttr(c, "loadbalancerCard");
          expect(wrapper.length).toBe(0);
        });

        it("should render noloadbalancerImage", () => {
          const wrapper = findByTestAttr(c, "noLoadbalancerImage");
          expect(wrapper.length).toBe(1);
        });
      });

      describe("Have non-empty loadbalancerList", () => {
        beforeEach(() => {
          const props = {
            loadbalancersList: [1, 2, 3],
          };
          c = setUp(props);
        });

        it("should render loadbalancerCard", () => {
          const wrapper = findByTestAttr(c, "loadbalancerCard");
          expect(wrapper.length).toBe(3);
        });

        it(" loadbalancerCard click event", () => {
          const wrapper = findByTestAttr(c, "lb-card").first();
          wrapper.props().onClick()
          expect(c.state().mode).toBe(1);
        });

        it("lb-menu click event", () => {
          const wrapper = findByTestAttr(c, "lb-menu").first()
          wrapper.props().onClick({ currentTarget: "test" }, 2, "name")
          expect(c.state().anchorEl).toBe("test")
        })

        it("menu close event", () => {
          const wrapper = findByTestAttr(c, "menu").first()
          wrapper.props().onClose()
          expect(c.state().anchorEl).toBe(null)
        })

        it("lb-view-item click event", () => {
          const wrapper = findByTestAttr(c, "lb-view-item").first()
          wrapper.props().onClick()
          expect(c.state().mode).toBe(1)
        })

        it("lb-delete-item click event", () => {
          c.setProps({
            projectRole: {
              name: "Owner"
            }
          })
          const wrapper = findByTestAttr(c, "lb-delete-item").first()
          wrapper.props().onClick()
          expect(c.state().deleteLBpopupOpen).toBe(true)
        })

        it("shouldn't render noloadbalancerImage", () => {
          const wrapper = findByTestAttr(c, "noLoadbalancer");
          expect(wrapper.length).toBe(0);
        });
      });

      describe("Have projectRole Owner", () => {
        beforeEach(() => {
          const props = {
            projectRole: { name: "Owner" },
          };
          c = setUp(props);
        });
        it("Owner should get create button", () => {
          const wrapper = findByTestAttr(c, "loadbalancerCreateButton");
          expect(wrapper.length).toBe(1);
        });

        it("create button click event", () => {
          const wrapper = findByTestAttr(c, "loadbalancerCreateButton");
          wrapper.props().onClick()
          expect(c.state().createLBpopupOpen).toBe(true);
        });

        describe("Button Click", () => {
          it("should trigger loadbalancer create popup on onClick event on Create Lb button", () => {
            const wrapper = findByTestAttr(c, "loadbalancerCreateButton");
            const handleAddLoadbalancer = jest.fn();
            c.instance().handleAddLb = handleAddLoadbalancer;
            wrapper.simulate("click");
            expect(handleAddLoadbalancer).toHaveBeenCalled;
          });
        });
      });

      describe("Have projectRole Admin", () => {
        beforeEach(() => {
          const props = {
            projectRole: { name: "Admin" },
          };
          c = setUp(props);
        });
        it("Admin should get create button", () => {
          const wrapper = findByTestAttr(c, "loadbalancerCreateButton");
          expect(wrapper.length).toBe(1);
        });
      });

      describe("Have projectRole Read", () => {
        beforeEach(() => {
          const props = {
            projectRole: { name: "Read" },
          };
          c = setUp(props);
        });
        it("Read role shouldn't get create button", () => {
          const wrapper = findByTestAttr(c, "loadbalancerCreateButton");
          expect(wrapper.length).toBe(0);
        });
      });
    });
  });

  describe("Mode set to 1", () => {
    let comp;
    beforeEach(() => {
      comp = setUp({}, 1);
    })

    it("should render LoadbalancerInfo", () => {
      const wrapper = findByTestAttr(comp, "LoadbalancerInfo");
      expect(wrapper.length).toBe(1);
    });

    it("should  render back button", () => {
      const wrapper = findByTestAttr(comp, "backButton");
      expect(wrapper.length).toBe(1);
    });

    it(" back button click event", () => {
      const wrapper = findByTestAttr(comp, "backButton");
      wrapper.props().onClick()
      expect(fetchLoadbalancers).toHaveBeenCalled();
      expect(comp.state().mode).toBe(0);
    });

    it("should not  render loadbalancerList", () => {
      const wrapper = findByTestAttr(comp, "loadnbalancerList");
      expect(wrapper).toHaveLength(0);
    });
  });

  it("should render LB POpup if createLBpopupOpen is true", () => {
    component.setState({
      createLBpopupOpen: true
    })
    const wrapper = findByTestAttr(component, "lb-popup")
    expect(wrapper.length).toBe(1)
  })

  it("LB POpup agree event", () => {
    component.setState({
      createLBpopupOpen: true
    })
    const wrapper = findByTestAttr(component, "lb-popup")
    wrapper.props().handleAgree({})
    expect(wrapper.length).toBe(1)
  })

  it("LB POpup agree event with edit true", () => {
    component.setState({
      createLBpopupOpen: true,
      edit: true
    })
    const wrapper = findByTestAttr(component, "lb-popup")
    wrapper.props().handleAgree({})
    expect(component.state().edit).toBe(false)
  })

  it("LB POpup disgree event with edit true", () => {
    component.setState({
      createLBpopupOpen: true,
      edit: true
    })
    const wrapper = findByTestAttr(component, "lb-popup")
    wrapper.props().handleDisAgree({})
    expect(component.state().edit).toBe(false)
  })

  it("LB POpup disgree event with edit false", () => {
    component.setState({
      createLBpopupOpen: true,
      edit: false
    })
    const wrapper = findByTestAttr(component, "lb-popup")
    wrapper.props().handleDisAgree({})
    expect(component.state().createLBpopupOpen).toBe(false)
  })

  it("delete-popup agree event", () => {
    component.setState({
      deleteLBpopupOpen: true,
    })
    const wrapper = findByTestAttr(component, "delete-popup")
    wrapper.props().handleAgree()
    expect(deleteLoadbalancer).toHaveBeenCalled()
  })

  it("delete-popup disagree event", () => {
    component.setState({
      deleteLBpopupOpen: true,
    })
    const wrapper = findByTestAttr(component, "delete-popup")
    wrapper.props().handleDisAgree()
    expect(component.state().deleteLBpopupOpen).toBe(false)
  })
});
