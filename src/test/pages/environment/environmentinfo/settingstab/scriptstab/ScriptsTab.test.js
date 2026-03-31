import React from "react";
import { ScriptsTab } from "../../../../../../pages/environment/environmentinfo/settingstab/scriptstab/ScriptsTab";
import { configure, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../../../../helpers/utils";
import { Provider } from "react-redux";
import createStore from "../../../../../../redux/createStore";
import { act } from "react-dom/test-utils";

configure({ adapter: new Adapter() });

const changeEnvTabValue = jest.fn();
const updateEnvironment = jest.fn();
const changeHash = jest.fn();
const handleSubmit = jest.fn();

const environmentDetails = {
  id: 1168,
  scripts: {
    run: "npm run",
    build: "npm build",
  },
};

const {store} = createStore();

const setUp = (props) => {
  const newprops = {
    environmentDetails,
    updatingEnv: false,
    envRole: {},
    updateEnvironment,
    changeEnvTabValue,
    changeHash,
    handleSubmit,
    ...props,
  };

  const component = mount(<Provider store={store}><ScriptsTab classes={{}} t={() => ""} {...newprops}/></Provider>)

  return component;
};
describe("ScriptsTab component", () => {
  let component;
  beforeEach(() => {
    component = setUp({});
  });

  it("should render without errors", () => {
    const wrapper = findByTestAttr(component, "scriptsTabContainer");
    expect(wrapper.length).toBe(1);
  });

  it("should render script without error", () => {
    const script = findByTestAttr(component, "script-tab");
    expect(script.length).toBe(1);
  })

  it("should pass source 2 to Scripts component", () => {
    const script = findByTestAttr(component, "script-tab");
    expect(script.props().source).toBe(2);
  });

  it("should pass readOnly true to Scripts component", () => {
    const script = findByTestAttr(component, "script-tab");
    expect(script.props().readOnly).toBe(true);
  });

  it("should pass scripts to Scripts component", () => {
    component = setUp({
      environmentDetails,
    });
    const scripts = findByTestAttr(component, "script-tab");
    expect(scripts.props().scripts).toBe(environmentDetails.scripts);
  });

  it("should pass envROle to Scripts component", () => {
    const envRole = {
      name: "Admin",
    };
    component = setUp({
      environmentDetails,
      envRole,
    });
    const scripts = findByTestAttr(component, "script-tab");
    expect(scripts.props().envRole).toBe(envRole);
  });

  it("on handle agree in confirmActionPopup",()=>{
    let script = findByTestAttr(component, "script-tab");
    act(()=>{
      script.props().onChange("test");
    })
    component.update()
    const confirmActionPopup = findByTestAttr(component, "scripts-confirmation"); //component.find(ConfirmActionPopup); 
    confirmActionPopup.props().handleAgree()
    expect(updateEnvironment).toHaveBeenCalledWith(environmentDetails.id, {scripts:"test"},3, changeHash)
  })

  it("on handleSubmit in script component", () => {
    let script = findByTestAttr(component, "script-tab");
    act(() => {
      script.props().handleSubmit(true);
    })
    component.update();
  })

  it("on handleDisAgree in confirmActionPopup", ()=>{
    const confirmActionPopup = findByTestAttr(component, "scripts-confirmation"); //component.find(ConfirmActionPopup);
    act(() => {
      confirmActionPopup.props().handleDisAgree(false)
    })
    component.update();
  })
  
  it("rendering BackdropLoder for updatingEnv as true", () => {
    component = setUp({updatingEnv:true})
    const backDropLoder = findByTestAttr(component, "backDropLoder");
    expect(backDropLoder.length).toBe(1);
  })
});
