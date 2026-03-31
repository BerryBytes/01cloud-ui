import React from "react";
import { Popup } from "../../../components/storagepopup/StoragePopup";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../helpers/utils";

configure({ adapter: new Adapter() });

const setup = (props) => {
  let _props = {
    t: jest.fn(),
    classes: {},
    ...props,
  };
  return shallow(<Popup {..._props} />);
};

const handleAgree = jest.fn()
const handleDisagree = jest.fn()

describe("Storage Popup", () => {
  let component
  beforeEach(() => {
    component = setup({
      handleAgree,
      handleDisagree
    });
  })

  it('should render main container without error', () => {
    component = setup({
      edit: true,
      storage: {
        name: "storage"
      }
    })
    const wrapper = findByTestAttr(component, "main-container")
    expect(wrapper.length).toBe(1)
  })

  it('should render dialog portion of the popup', () => {
    component.setProps({
      edit: true,
      storage: {
        name: "storage"
      }
    })
    const wrapper = findByTestAttr(component, "dialog")
    expect(wrapper.length).toBe(1)
  })

  it('Dialog onclose event', () => {
    const wrapper = findByTestAttr(component, "dialog")
    wrapper.props().onClose({}, "")
    expect(handleDisagree).toHaveBeenCalled()
  })

  it('should render dialog portion with false as initial value of open', () => {
    const wrapper = findByTestAttr(component, "dialog")
    expect(wrapper.props().open).toBeFalsy()
  })

  it('should render dialog portion with true as when value of open is true', () => {
    component.setProps({ open: true })
    const wrapper = findByTestAttr(component, "dialog")
    expect(wrapper.props().open).toBeTruthy()
  })

  it('should render dialog title portion of the popup', () => {
    const wrapper = findByTestAttr(component, "dialog-title")
    expect(wrapper.length).toBe(1)
  })

  it('should render close button of the popup', () => {
    const wrapper = findByTestAttr(component, "close-button")
    expect(wrapper.length).toBe(1)
  })

  it('simulating close action of the close button', () => {
    const handleClose = jest.fn()
    component.instance().handleClose = handleClose
    const wrapper = findByTestAttr(component, "close-button")
    wrapper.props().onClick()
    expect(handleClose).toHaveBeenCalled()
  })

  it('should render dialog content portion of the popup', () => {
    const wrapper = findByTestAttr(component, "dialog-content")
    expect(wrapper.length).toBe(1)
  })

  it('should render name portion of the dialog content', () => {
    const wrapper = findByTestAttr(component, "name")
    expect(wrapper.length).toBe(1)
  })

  it('should render name field portion of the dialog content', () => {
    const wrapper = findByTestAttr(component, "storage-nameField")
    expect(wrapper.length).toBe(1)
  })

  it("simulating name field change event with name title", () => {
    component.setProps({
      edit: true,
      environmentDetails: {
        service_type: 2,
        application:{cluster:{storage_class:"openebs-kernel-nfs"}}
      }
    })
    const name = "title"
    const wrapper = findByTestAttr(component, "storage-nameField");
    wrapper.props().onChange({
      target: {
        name,
        value: "val"
      }
    });
    expect(component.state()[name]).toBe("val");
  });

  it("simulating name field change event with name path", () => {
    component.setProps({
      edit: true,
      environmentDetails: {
        service_type: 2,
        application:{cluster:{storage_class:"openebs-kernel-nfs"}}
      }
    })
    const name = "path"
    const wrapper = findByTestAttr(component, "path-field");
    wrapper.props().onChange({
      target: {
        name,
        value: "val"
      }
    });
    expect(component.state()[name]).toBe("val");
  });

  it('should render size portion of the dialog content', () => {
    const wrapper = findByTestAttr(component, "size")
    expect(wrapper.length).toBe(1)
  })

  it('should render size field portion of the dialog content', () => {
    const wrapper = findByTestAttr(component, "size-field")
    expect(wrapper.length).toBe(1)
  })


  it('should render the agree button without error', () => {
    const wrapper = findByTestAttr(component, "agree-button")
    expect(wrapper.length).toBe(1)
  })

  it('simulating agree action of the agree button', () => {
    const wrapper = findByTestAttr(component, "agree-button")
    wrapper.props().onClick()
    expect(handleAgree).toHaveBeenCalled()
  })

  it('simulating agree action of agree button with edit true', () => {
    component.setProps({
      edit: true,
      environmentDetails: {
        service_type: 2,
        application:{cluster:{storage_class:"openebs-kernel-nfs"}}
      }
    })
    const wrapper = findByTestAttr(component, "agree-button")
    wrapper.props().onClick()
    expect(component.state().isConfirmPopupOpen).toBe(true)
  })

  it('should not render the confirm popup when confirm popup is not true', () => {
    const wrapper = findByTestAttr(component, "confirm-popup")
    expect(wrapper.length).toBe(0)
  })

  it('should render the confirm popup when confirm popup is true', () => {
    component.setState({ isConfirmPopupOpen: true })
    const wrapper = findByTestAttr(component, "confirm-popup")
    expect(wrapper.length).toBe(1)
  })

  it('simulating agree action of the confirm popup', () => {
    component.setState({
      isConfirmPopupOpen: true,
      payload: {
        key: "val"
      }
    })
    const wrapper = findByTestAttr(component, "confirm-popup")
    wrapper.props().handleAgree()
    expect(handleAgree).toHaveBeenCalled()
  })

  it('simulating disagree action of the confirm popup', () => {
    component.setState({
      isConfirmPopupOpen: true,
      payload: {
        key: "val"
      }
    })
    const wrapper = findByTestAttr(component, "confirm-popup")
    wrapper.props().handleDisAgree()
    expect(component.state().isConfirmPopupOpen).toBe(false)
    expect(component.state().payload).toBe(null)
  })

  describe('when service type is greater then zero', () => {

    beforeEach(() => {
      component = setup({
        environmentDetails: {
          service_type: 1,
          application:{cluster:{storage_class:"openebs-kernel-nfs"}}
        }
      })
    })

    it('should render type portion of the dialog content', () => {
      const wrapper = findByTestAttr(component, "type")
      expect(wrapper.length).toBe(1)
    })

    it('should render type field portion of the dialog content', () => {
      const wrapper = findByTestAttr(component, "type-field")
      expect(wrapper.length).toBe(1)
    })

    it("simulating type field change event", () => {
      const mockCallback = jest.fn();
      component.instance().handleChange = mockCallback;
      const wrapper = findByTestAttr(component, "type-field");
      wrapper.simulate("change", { target: {} });
      expect(mockCallback).toHaveBeenCalled();
    });

    it('should render attachedTo portion of the dialog content', () => {
      const wrapper = findByTestAttr(component, "attachedTo")
      expect(wrapper.length).toBe(1)
    })

    it('should render attachedTo field portion of the dialog content', () => {
      const wrapper = findByTestAttr(component, "attachedTo-field")
      expect(wrapper.length).toBe(1)
    })

    it("simulating attachedTo field change event", () => {
      const mockCallback = jest.fn();
      component.instance().handleChange = mockCallback;
      const wrapper = findByTestAttr(component, "attachedTo-field");
      wrapper.simulate("change", { target: {} });
      expect(mockCallback).toHaveBeenCalled();
    });

    it('should render path portion of the dialog content', () => {
      const wrapper = findByTestAttr(component, "path")
      expect(wrapper.length).toBe(1)
    })

    it('should render path field portion of the dialog content', () => {
      const wrapper = findByTestAttr(component, "path-field")
      expect(wrapper.length).toBe(1)
    })

    it("simulating path field change event", () => {
      const mockCallback = jest.fn();
      component.instance().handleChange = mockCallback;
      const wrapper = findByTestAttr(component, "path-field");
      wrapper.simulate("change", { target: {} });
      expect(mockCallback).toHaveBeenCalled();
    });
  })
});
