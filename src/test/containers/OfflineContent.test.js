import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../helpers/utils";
import OfflineContent from "../../containers/OfflineContent"
import {OfflineSvg} from "../../containers/OfflineContent"

configure({ adapter: new Adapter() });

const setup = props => {
  const initialProps = {
    classes: {},
    ...props
  };

  return shallow(
    <OfflineContent  {...initialProps} />
  )};

describe("OfflineContent Component", () => {
  let component
  beforeEach(() => {
    component = setup()
  })
  it("should render main container",() => {
    const mainDiv = findByTestAttr(component, "main-container")
    expect(mainDiv).toHaveLength(1)
  });

})
  
  describe("OfflineSvg Component", () => {
    let comp 
    beforeEach(() =>{
     comp = shallow(<OfflineSvg />)
    })
    it("should render svg container without error",() => {
      const mainDiv = findByTestAttr(comp, "svg")
      expect(mainDiv).toHaveLength(1)
    });
  
  })