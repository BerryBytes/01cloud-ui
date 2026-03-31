import React from "react";
import { SnapshotsTab, BackupMenu } from "../../../../pages/backup/snapshotstab/SnapshotsTab";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import {
	findByTestAttr,
	getDateInStandardFormat,
} from "../../../../helpers/utils";
import { I18nextProvider } from 'react-i18next';
import i18n from "../../../../i18n";
import createStore from "../../../../redux/createStore";
import { Provider } from "react-redux";

configure({ adapter: new Adapter() });

const setup = (_props) => {
	let props = { envRole: { id: 0, name: "" }, ..._props };
	return shallow(<SnapshotsTab t={() => ""} {...props} />);
};
const createBackup = jest.fn()
const restoreBackup = jest.fn()
const preserveBackup = jest.fn()
const deleteBackup = jest.fn()

describe("SnapshotsTab Component", () => {
	let component;
	beforeEach(() => {
		component = setup({
			createBackup,
			restoreBackup,
			preserveBackup,
			deleteBackup,
			environmentDetails: {
				id: 2
			},
		});
	})

	it("mount event", () => {
		const props = {
			changeTab: jest.fn(),
			fetchBackupList: jest.fn(),
			environmentDetails: {
				id: 2
			},
			envRole: {
				name: "Admin"
			}
		}
		const { store } = createStore()
		component = mount(
			<Provider store={store}>
				<I18nextProvider i18n={i18n}>
					<SnapshotsTab classes={{}} t={() => ""} {...props} />
				</I18nextProvider>
			</Provider>
		);
	})

	it("should render the main component without error", () => {
		let wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(1);
	});

	it("should not render the CREATE SNAPSHOT button if user is not 'Owner'", () => {
		let btn = findByTestAttr(component, "create-btn");
		expect(btn.length).toBe(0);
	});

	it("should render the CREATE SNAPSHOT button if user is the 'Owner'", () => {
		component.setProps({ envRole: { name: "Owner" } });
		let btn = findByTestAttr(component, "create-btn");
		expect(btn.length).toBe(1);
	});

	it("CREATE SNAPSHOT click event", () => {
		component.setProps({ envRole: { name: "Owner" } });
		let btn = findByTestAttr(component, "create-btn");
		btn.props().onClick()
		expect(btn.length).toBe(1);
	});

	it("should render create-confirm popup", () => {
		const wrapper = findByTestAttr(component, "create-confirm")
		expect(wrapper.length).toBe(1)
	})

	it("create-confirm popup agree", () => {
		const wrapper = findByTestAttr(component, "create-confirm")
		wrapper.props().handleAgree()
		expect(createBackup).toHaveBeenCalled()
	})

	it("create-confirm popup disagree", () => {
		const wrapper = findByTestAttr(component, "create-confirm")
		wrapper.props().handleDisAgree()
		expect(wrapper.length).toBe(1)
	})

	it("should render preserve-confirm popup", () => {
		const wrapper = findByTestAttr(component, "preserve-confirm")
		expect(wrapper.length).toBe(1)
	})


	it("preserve-confirm popup disagree", () => {
		const wrapper = findByTestAttr(component, "preserve-confirm")
		wrapper.props().handleDisAgree()
		expect(wrapper.length).toBe(1)
	})

	it("should render restore-confirm popup", () => {
		const wrapper = findByTestAttr(component, "restore-confirm")
		expect(wrapper.length).toBe(1)
	})

	it("restore-confirm popup disagree", () => {
		const wrapper = findByTestAttr(component, "restore-confirm")
		wrapper.props().handleDisAgree()
		expect(wrapper.length).toBe(1)
	})

	it("should render delete-confirm popup", () => {
		const wrapper = findByTestAttr(component, "delete-popup")
		expect(wrapper.length).toBe(1)
	})


	it("delete-confirm popup disagree", () => {
		const wrapper = findByTestAttr(component, "delete-popup")
		wrapper.props().handleDisAgree()
		expect(wrapper.length).toBe(1)
	})

	it("Should render the snapshots table without error", () => {
		let table = findByTestAttr(component, "snapshots-table");
		expect(table.length).toBe(1);
	});

	it("Should render the correct row of snapshots", () => {
		component.setProps({
			backupList: [
				{
					name: "zerone-1488-2988-2021-01-27-11-26-06-backup",
					created: 1611746766,
				},
				{
					name: "zerone-1488-2988-2021-01-27-11-37-41-backup",
					created: 1611747461,
				},
			],
		});
		let row = findByTestAttr(component, "snapshot-row");
		expect(row.length).toBe(2);
	});

	it("no snapshots div with text 'No Snapshots Available' should not be visible in the UI", () => {
		component.setProps({
			backupList: [
				{
					name: "zerone-1488-2988-2021-01-27-11-26-06-backup",
					created: 1611746766,
				}
			],
		});
		let wrapper = findByTestAttr(component, "no-snapshots");
		expect(wrapper.length).toBe(0);
	});

	it("no snapshots div with text 'No Snapshots Available' should be visible in the UI", () => {
		component.setProps({ backupList: [] })
		let wrapper = findByTestAttr(component, "no-snapshots");
		expect(wrapper.length).toBe(1);
	});


	it("Should render snapshot status", () => {
		component.setProps({
			backupList: [
				{
					status: 'Completed'
				},
			],
		});
		let name = findByTestAttr(component, "backup-status");
		expect(name.length).toBe(1);
	});

	it("Should render correct snapshot creation date", () => {
		component.setProps({
			backupList: [
				{
					name: "my-backup",
					created: 1611746766,
				},
			],
		});
		let date = findByTestAttr(component, "backup-created");
		expect(date.text()).toBe(getDateInStandardFormat(1611746766 * 1000));
	});

	describe("Backup menu options", () => {
		let handleRestoreSnapshot = jest.fn()
		let handlePreserveSnapshot = jest.fn()
		let handleDeleteSnapshot = jest.fn()
		let props = {
			backup: { status: "" }, handleRestoreSnapshot,
			handleDeleteSnapshot,
			handlePreserveSnapshot
		}
		let menuComponent
		beforeEach(() => {
			menuComponent = shallow(<BackupMenu {...props} />);

		})
		it("Should not render the backup menu if user not 'Owner'", () => {
			component.setProps({
				envRole: { name: "" }
			});
			let menu = findByTestAttr(component, "backup-menu");
			expect(menu.length).toBe(0);
		});

		it("Should render the backup menu only if user has 'Owner' role", () => {
			component.setProps({
				envRole: { name: "Admin" },
				backupList: [
					{}, {}
				]
			});
			let menu = findByTestAttr(component, "backup-menu");
			expect(menu.length).toBe(2);
		});

		it("Should render the menu icon without fail", () => {
			let menu = findByTestAttr(menuComponent, "icon-btn");
			expect(menu.length).toBe(1);
		});

		it(" menu icon click event", () => {
			let menu = findByTestAttr(menuComponent, "icon-btn");
			menu.props().onClick({ currentTarget: "test" })
			expect(menu.length).toBe(1);
		});

		it("should render menu container", () => {
			let wrapper = findByTestAttr(menuComponent, "menu-container")
			wrapper.props().onClose()
			wrapper = findByTestAttr(menuComponent, "menu-container")
			expect(wrapper.props().anchorEl).toBe(null)
		})

		it("Should not render 'RESTORE' option if status is not 'Completed'", () => {
			let menu = findByTestAttr(menuComponent, "restore-menu");
			expect(menu.length).toBe(0);
		})

		it("Should not render 'PRESERVE' option if status is not 'Completed'", () => {
			let menu = findByTestAttr(menuComponent, "preserve-menu");
			expect(menu.length).toBe(0);
		});

		it("Should render the 'RESTORE' option if status is 'Completed'", () => {
			menuComponent.setProps({ backup: { status: "Completed" } })
			let menu = findByTestAttr(menuComponent, "restore-menu");
			expect(menu.length).toBe(1);
		});

		it(" 'RESTORE' option click event ", () => {
			menuComponent.setProps({ backup: { status: "Completed" } })
			let menu = findByTestAttr(menuComponent, "restore-menu");
			menu.props().onClick()
			expect(handleRestoreSnapshot).toHaveBeenCalled();
		});

		it("Should render the 'PRESERVE' option", () => {
			menuComponent.setProps({ backup: { status: "Completed" } })
			let menu = findByTestAttr(menuComponent, "preserve-menu");
			expect(menu.length).toBe(1);
		});

		it("'PRESERVE' option click event", () => {
			menuComponent.setProps({ backup: { status: "Completed" } })
			let menu = findByTestAttr(menuComponent, "preserve-menu");
			menu.props().onClick()
			expect(handlePreserveSnapshot).toHaveBeenCalled();
		});

		it("Should render the 'DELETE' option", () => {
			let menu = findByTestAttr(menuComponent, "delete-menu");
			expect(menu.length).toBe(1);
		});

		it("'DELETE' option click event", () => {
			let menu = findByTestAttr(menuComponent, "delete-menu");
			menu.props().onClick()
			expect(handleDeleteSnapshot).toHaveBeenCalled();
		});
	});

});
