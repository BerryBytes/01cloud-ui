import {  mount, shallow } from "enzyme";
import React from "react";
import { findByTestAttr } from "../../../../helpers/utils";
import {OperatorSelection} from "../../../../pages/app/createapp/OperatorSelection"
import createStore from "../../../../redux/createStore";
import { Provider } from "react-redux";

const fetchClusterList =jest.fn()
const history = {push: jest.fn()}

const setup = props => {
    const initialProps = {
      classes: {},
      fetchClusterList,
      history,
      ...props
     };

    return shallow(
    <OperatorSelection {...initialProps}/>)
  };

  const catalog={
    metadata:{
      name:"avien"
    }
  }
  
  describe("CreateOperatorEnvironment Component", () => {
    let component 
    beforeEach(() =>{
       component= setup()
    })

    it("handle useEffect", () =>{
      const props = {
          fetchRegionList: jest.fn()
      }
      const {store} = createStore()
      component = mount(
        <Provider store={store}>
                <OperatorSelection classes={{}} t={() => ""} {...props} />
        </Provider>
    );
    })

    it("should call handleRegionChange on select", () => {
        component=setup({
            fetchingRegion: false,
            regions:[{name:"us-east"}]
          })
        let wrapper = findByTestAttr(component, "select-region");
        wrapper.props().onChange({target :{
            value:"us-east"
          }})
        wrapper = findByTestAttr(component, "select-region");
        expect(wrapper.props().value).toBe("us-east")
        expect(fetchClusterList).toHaveBeenCalled()
        wrapper = findByTestAttr(component, "select-cluster");
    });
  
    it("should show No content image component if region list is empty", () => {
        const wrapper = findByTestAttr(component, "nocontent-image");
        expect(wrapper.length).toBe(1);
      });

    it("should show backdrop loader if environment is being created", () => {
        component=setup({
            fetchingRegion: true
        })
        const wrapper = findByTestAttr(component, "creating-backdrop");
        expect(wrapper.length).toBe(1);
      });
      
    describe("region selected", () =>{
        beforeEach(() =>{
            component=setup({
                fetchingRegion: false,
                regions:[{name:"us-east"}],
                cluster:[{name:"demo"}],
              })
            let wrapper = findByTestAttr(component, "select-region");
            wrapper.props().onChange({target :{
                value:"us-east"
              }})

        })


    })
    describe("cluster selected", () =>{
        beforeEach(() =>{
            component=setup({
                fetchingRegion: false,
                regions:[{name:"us-east"}],
              cluster:[{name:"demo"}],
                history
              })
            let region = findByTestAttr(component, "select-region");
            region.props().onChange({target :{
                value:"us-east"
              }})

              let cluster= findByTestAttr(component, "select-cluster");
          cluster.props().onChange({ target: { value: JSON.stringify({ name: "demo" }) } })

        })
         it("should render correct number operator catalog container ", () => {
         let wrapper = findByTestAttr(component, "operator-container");
         expect(wrapper.length).toBe(1)
         });
         it("should call handleCatalogCLick ", () => {
         let wrapper = findByTestAttr(component, "operator-container");
         wrapper.props().onClick(catalog)
         expect(history.push).toHaveBeenCalled()
         });

    })
  });