import {  mount } from "enzyme";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import {OperatorResource} from "../../../pages/operators/OperatorResource"

const setup = props => {
    const initialProps = {
      classes: {},
      availableResources:{
        cpu:500,
        memory:512
      },
      handleResourceUpdate: jest.fn(),
      ...props
     };
    return mount(<OperatorResource {...initialProps}/>);
  };
  const resources = [
    {
      id: 1,
      createdat: "2020-04-29T01:42:08.75165Z",
      UpdatedAt: "2021-05-05T10:41:40.902796Z",
      DeletedAt: null,
      name: "128MB",
      cores: 100,
      memory: 128,
      active: true,
      weight: 20,
      attributes: "",
      organization_id: 0,
    },
   
  ];
  describe("Operator Resource component", () => {
    let component = setup({
      resources,
    
    });

    it("should render the main component without error", () => {
        const wrapper = findByTestAttr(component, "main-container");
        expect(wrapper.length).toBe(1);
      });
    
    it("should render the alert component ", () => {
        const wrapper = findByTestAttr(component, "alert-container");
        expect(wrapper.length).toBeGreaterThanOrEqual(1);
      });

    it("should render resource skeleton if resources is not available", () => {
        component.setProps({
          resources: null,
        });
        const wrapper = findByTestAttr(component, "resource-skeleton");
        expect(wrapper.length).toBeGreaterThanOrEqual(1);
      });

    it("shouldn't render resource skeleton if resources is available", () => {
        component.setProps({
          resources,
        });
        const wrapper = findByTestAttr(component, "resource-skeleton");
        expect(wrapper.length).toBe(0);
      });

    it("should render resource cards if resources isn't null", () => {
        component.setProps({
          resources,
        });
        const wrapper = findByTestAttr(component, "resource-cards");
        expect(wrapper.length).toBeGreaterThanOrEqual(resources.length);
      });

     it("should call toggleCard Selection on resource card base buton click", () => {

        const wrapper = findByTestAttr(component, "resource-button").first();
        wrapper.props().onClick(resources[0]);
         
      });
    
  })