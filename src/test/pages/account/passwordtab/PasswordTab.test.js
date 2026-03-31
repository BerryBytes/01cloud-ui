import React from "react";
import { Profile } from "../../../../pages/account/passwordtab/PasswordTab";
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../../helpers/utils";

configure({adapter: new Adapter()});

const updatePassword = jest.fn()
const persist= jest.fn()

const setup = () => {
  let testProps = {
		userDetails: {
			first_name: "John",
			last_name: "Smith",
			email: "john@test.com",
			company: "XYZ",
		},
    updatePassword,
    persist,
  };
  const comp = shallow(
    <Profile t={() => ""} {...testProps}  />
  )
  return comp;
}

describe("Password tab", () => {

  let component
  beforeEach(() =>{
   component = setup();
  })
  it("should render main component without error", () => {
    const wrapper = component.find("[className='detailsContainer']")
    expect(wrapper.length).toBe(1)
  });

  it("should render Formik form component without error", () => {
    const formik = findByTestAttr(component, "formik-component");
    expect(formik.length).toBe(1);
  });

  it("should call resetPasswordShowOption on Password reset", () => {
    const formik = findByTestAttr(component, "formik-component");
    formik.props().onReset()
    component.setState({showCurrentPassword:false, showNewPassword:false})

  });
  
  it("should call onSubmit on while submitting form", () => {
    const formik = findByTestAttr(component, "formik-component");
    formik.props().onSubmit({currentPassword:"pass", newPassword:"pass2", confirmPassword:"pass2"}, {resetForm: jest.fn()})
    component.setState({isPasswordToBeEdited:false})
    expect(updatePassword).toHaveBeenCalled()

  });

  it("should call handleClickShowPassword and set showpassword to true", () =>{
    component.setState({showNewPassword:true})
    const formik = findByTestAttr(component, "formik-component");
    const form = shallow(formik.props().children({errors: {}, values:{}}))
    const Password = findByTestAttr(form, "password-field")
    const outline = shallow(Password.props().InputProps.endAdornment)
    const passwordVisibility = findByTestAttr(outline, "passwordVisibility")
    const icon = findByTestAttr(passwordVisibility, "password-icon")
    icon.props().onClick()
  })

  it("should render password field inside Formik with type password when showCurrentPassword is false", () => {
    component.setState({showCurrentPassword:false})
    const formik = findByTestAttr(component, "formik-component");
    const field = findByTestAttr(formik.dive(), "current-password-field")
    expect(field.props().type).toBe("password")
  })

  it("should call handleClickShowPassword and set showpassword to true", () =>{
    component.setState({showCurrentPassword:true})
    const formik = findByTestAttr(component, "formik-component");
    const form = shallow(formik.props().children({errors: {}, values:{}}))
    const Password = findByTestAttr(form, "current-password-field")
    const outline = shallow(Password.props().InputProps.endAdornment)
    const passwordVisibility = findByTestAttr(outline, "currentpass-visibility")
    const icon = findByTestAttr(passwordVisibility, "visibility-icon")
    icon.props().onClick()
  })

  it("should call handleBlur on password change", () => {
    const formik = findByTestAttr(component, "formik-component");
    const field = findByTestAttr(formik.dive(), "current-password-field")
    field.props().onBlur({persist, target:{name:"confirmPassword"} })
  })

  it("should call handleChange on password change", () => {
    const formik = findByTestAttr(component, "formik-component");
    const field = findByTestAttr(formik.dive(), "current-password-field")
    field.props().onChange({persist, target:{type:"password", name:"confirmPassword"} })
  })

  it("should render password field inside Formik with type password when showCurrentPassword is false", () => {
    component.setState({showCurrentPassword:false})
    const formik = findByTestAttr(component, "formik-component");
    const field = findByTestAttr(formik.dive(), "current-password-field")
    expect(field.props().type).toBe("password")
  })
})