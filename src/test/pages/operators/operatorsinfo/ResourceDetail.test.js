import { shallow } from "enzyme";
import React from "react";
import { findByTestAttr } from "../../../../helpers/utils";
import {ResourceDetail} from "../../../../pages/operators/operatorsinfo/ResourceDetail"

const setup = props => {
    const initialProps = {
      classes: {},
      ...props
     };

    return shallow(
    <ResourceDetail {...initialProps}/>)
  };

  describe("ResourceDetail Component", () => {
    let component = setup();
  
    it("should render the main container without error", () => {
      const wrapper = findByTestAttr(component, "main-container");
      expect(wrapper.length).toBe(1);
    });

})