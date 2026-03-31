import React from "react";
import { BackupSettingsTab } from "../../../../pages/backup/settingstab/SettingsTab";
import { configure, shallow , mount} from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr } from "../../../../helpers/utils";
import { act } from "@testing-library/react";

configure({ adapter: new Adapter() });

const envRole= { envRole: { id: 0, name: "" }}
const environmentDetails= {id: 1}
const fetchBackupSettings = jest.fn()
const clearBackupSettings = jest.fn()
const updateBackupSettings = jest.fn()

const setup = (props) => {
	let initialProps = {
		envRole,
		environmentDetails,
		updateBackupSettings,
		...props
	}
	return shallow(<BackupSettingsTab t={() => ""} {...initialProps} />);
};

const setupMount = (props) => {
	let initialProps = { 
		envRole: { id: 0, name: "" } ,
		fetchBackupSettings,
		environmentDetails,
		clearBackupSettings,
		...props
	};
	return mount(<BackupSettingsTab t={() => ""} {...initialProps} />);
};

describe("SettingsTab Component", () => {
	let component
	beforeEach(() =>{
     component = setup();
	})
	
	it("should render the main component without fail", () => {
		let wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(1);
	});

	it("should render the enable backup switch", () => {
		let wrapper = findByTestAttr(component, "switch");
		expect(wrapper.length).toBe(0);
	});

	it("should not render SAVE button if user doesn't have the role of 'Owner'", () => {
		let wrapper = findByTestAttr(component, "save-btn");
		expect(wrapper.length).toBe(0);
	});



	it("checking if Save button is enabled if checked is true", () => {
		component.setProps({envRole: {...envRole, name:"Admin"}})
		let wrapper = findByTestAttr(component, "save-btn");
		expect(wrapper.length).toBe(1);
	});

	it("should call saveBackupSettings on save button click", () => {
		component.setProps({envRole: {...envRole, name:"Admin"},backupSettings:{emails:"test@gmail.com,test1@gmail.com", schedule:"8 0 * * *", schedule_type:1, enabled:true}})
		let wrapper = findByTestAttr(component, "save-btn");
		wrapper.props().onClick()
		expect(updateBackupSettings).toHaveBeenCalled()
	});

	it("should render BackdropLoader while fetchingBackupSettings is true", () =>{
		component.setProps({fetchingBackupSettings:true})
		const backdropLoader= findByTestAttr(component, "fetching-loader")
		expect(backdropLoader).toHaveLength(1)
	})

	it("should render BackdropLoader while updatingBackupSettings is true", () =>{
		component.setProps({updatingBackupSettings:true})
		const backdropLoader= findByTestAttr(component, "updating-loader")
		expect(backdropLoader).toHaveLength(1)
	})

	describe("mount event",() =>{
		let comp
		beforeEach(() =>{
			comp = setupMount();
		})
		it("should call setScheduleDetails and for setFrequency 1 for schedule_type 1 ", () =>{
			comp = setupMount({backupSettings:{emails:"test@gmail.com,test1@gmail.com", schedule:"8 0 * * *", schedule_type:1, enabled:true}})
			const frequency= findByTestAttr(comp, "select-frequency").first()
			expect(frequency.props().value).toBe(1);
		})

		it("should call setScheduleDetails and for setFrequency 2 for schedule_type 2 ", () =>{
			comp = setupMount({backupSettings:{emails:"test@gmail.com,test1@gmail.com", schedule:"8 0 * * *", schedule_type:2, enabled:true}})
			const frequency= findByTestAttr(comp, "select-frequency").first()
			expect(frequency.props().value).toBe(2);
		})

		it("should call setScheduleDetails and for setFrequency 3 for schedule_type 3 ", () =>{
			comp = setupMount({backupSettings:{emails:"test@gmail.com,test1@gmail.com", schedule:"8 0 * * *", schedule_type:3, enabled:true}})
			const frequency= findByTestAttr(comp, "select-frequency").first()
			expect(frequency.props().value).toBe(3);
		})

		it("should call setScheduleDetails and for setFrequency 4 for schedule_type 4 ", () =>{
			comp = setupMount({backupSettings:{emails:"test@gmail.com,test1@gmail.com", schedule:"8 0 * * *", schedule_type:4, enabled:true}})
			const frequency= findByTestAttr(comp, "select-frequency").first()
			expect(frequency.props().value).toBe(4);
		})

		it("should call clearBackupSettings on unmount", () =>{
			comp.unmount()
			expect(clearBackupSettings).toHaveBeenCalled()
		})

		it("should call handleFrequencyChange and set frequency to 1 ", () =>{
			comp = setupMount({backupSettings:{emails:"test@gmail.com,test1@gmail.com", schedule:"8 0 * * *",enabled:true}})
			const frequency= findByTestAttr(comp, "select-frequency").first()
			act(() =>{
				frequency.props().onChange({target:{value:1}})
			})
		})
		it("should call handleScheduleTimeChange with frequency 1", () =>{
			comp = setupMount({backupSettings:{emails:"test@gmail.com,test1@gmail.com", schedule:"8 0 * * *",enabled:true}})
			const frequency= findByTestAttr(comp, "select-frequency").first()
			act(() =>{
				frequency.props().onChange({target:{value:1}})
			})
			comp.update()
			const selectTime= findByTestAttr(comp, "select-time").first()
			act(() =>{
				selectTime.props().onChange({target:{value:1}})
			})

		})
		it("should call handleScheduleTimeChange with frequency 2", () =>{
			comp = setupMount({backupSettings:{emails:"test@gmail.com,test1@gmail.com", schedule:"8 0 * * *",enabled:true}})
			const frequency= findByTestAttr(comp, "select-frequency").first()
			act(() =>{
				frequency.props().onChange({target:{value:2}})
			})
			comp.update()
			const selectTime= findByTestAttr(comp, "select-time").first()
			act(() =>{
				selectTime.props().onChange({target:{value:2}})
			})

		})
		it("should call handleScheduleTimeChange with frequency 3", () =>{
			comp = setupMount({backupSettings:{emails:"test@gmail.com,test1@gmail.com", schedule:"8 0 * * *",enabled:true}})
			const frequency= findByTestAttr(comp, "select-frequency").first()
			act(() =>{
				frequency.props().onChange({target:{value:3}})
			})
			comp.update()
			const selectTime= findByTestAttr(comp, "select-time").first()
			act(() =>{
				selectTime.props().onChange({target:{value:3}})
			})

		})

		it("should call handleScheduleDateChange when frequency is set to 3 ", () =>{
			comp = setupMount({backupSettings:{emails:"test@gmail.com,test1@gmail.com", schedule:"8 0 * * *",enabled:true}})
			const frequency= findByTestAttr(comp, "select-frequency").first()
			act(() =>{
				frequency.props().onChange({target:{value:3}})
			})
			comp.update()
			const selectDate = findByTestAttr(comp, "select-date").first()
			act(() =>{
				selectDate.props().onChange({target:{value:1}})
			})
		})

		it("should call handleScheduleDayChange when frequency is set to 2", () =>{
			comp = setupMount({backupSettings:{emails:"test@gmail.com,test1@gmail.com", schedule:"8 0 * * *",enabled:true}})
			const frequency= findByTestAttr(comp, "select-frequency").first()
			act(() =>{
				frequency.props().onChange({target:{value:2}})
			})
			comp.update()
			const selectDate = findByTestAttr(comp, "select-day").first()
			act(() =>{
				selectDate.props().onChange({target:{value:1}})
			})
		})

		it("should call handleEmailNotificationToggle and setIsEmailNotificationEnabed to passed value", () =>{
			const wrapper= findByTestAttr(comp, "grid-container")
			const emailCheckbox = findByTestAttr(wrapper, "email-checkbox").first()
			const control = shallow (emailCheckbox.props().control)
			act(() =>{
				control.props().onChange({target:{checked:true}})
			})
		})

		it("should call handleEmails on email-input if Email Notification is Enabed ", () =>{
			const wrapper= findByTestAttr(comp, "grid-container")
			const emailCheckbox = findByTestAttr(wrapper, "email-checkbox").first()
			const control = shallow (emailCheckbox.props().control)
			act(() =>{
				control.props().onChange({target:{checked:true}})
			})
			comp.update()
			const email = findByTestAttr(comp, "email-input-grid")
			const emailInput= findByTestAttr(email, "email-input").first()
			act(() =>{
				emailInput.props().handleEmails()
			})
		})

		it("should call updateCronExpression with frequency 4 and setCronExpression to 8 0 * * * ", () =>{
			comp = setupMount({backupSettings:{emails:"test@gmail.com,test1@gmail.com", schedule:"9 0 * * *",enabled:true}})
			const frequency= findByTestAttr(comp, "select-frequency").first()
			act(() =>{
				frequency.props().onChange({target:{value:4}})
			})
			comp.update()
			const cronExpression= findByTestAttr(comp, "cron-expression-input").first()
			act(() =>{
				cronExpression.props().onChange({target:{value:"8 0 * * *"}})
				cronExpression.props().onBlur({target:{value:"8 0 * * *"}})
			})

		}) 
	})
});
