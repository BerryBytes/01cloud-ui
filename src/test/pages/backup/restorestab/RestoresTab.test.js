import React from "react";
import { RestoresTab } from "../../../../pages/backup/restorestab/RestoresTab";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { findByTestAttr, getDateInStandardFormat } from "../../../../helpers/utils";
import { I18nextProvider } from 'react-i18next';
import { Provider } from "react-redux";
import i18n from "../../../../i18n";
import createStore from "../../../../redux/createStore";
configure({ adapter: new Adapter() });

const setup = (props) => {
	return shallow(<RestoresTab t={() => ""} {...props} />);
};

describe("RestoresTab Component", () => {
  let component 
  beforeEach(() => {
    component = setup();
  })
	
  it("should render the main component without fail", () => {
		let wrapper = findByTestAttr(component, "main-container");
		expect(wrapper.length).toBe(1);
	});

  it("should render the snapshots table without fail", () => {
    let wrapper = findByTestAttr(component, "snapshots-table");
    expect(wrapper.length).toBe(1);
  });
  
  it("should render the snapshots table data row without fail", () => {
    let wrapper = findByTestAttr(component, "table-head");
    expect(wrapper.length).toBe(1);
  });

  it("component mount", () => {
    const props = {
      fetchBackupRestoreList: jest.fn(),
      clearBackupRestoreDetail: jest.fn(),
      environmentDetails: {
          id: 1
      },
      helmEnvironmentDetails: {
        id: 1
      }
    }
    const { store } = createStore()
    component = mount(
      <Provider store={store}>
          <I18nextProvider i18n={i18n}>
              <RestoresTab classes={{}} t={() => ""} {...props} />
          </I18nextProvider>
      </Provider>
    );
  })
  
  describe("snapshots table data row", () => {
    beforeEach(() => {
      component.setProps({
        backupRestoreList: [
          {
            name: "test-snapshot-name",
            created: 1615866323,
            triggered_by_name: "test-name",
            status: "status01"
          }
        ]
      })
    })

    it("should render the correct number of data row in snapshots table without fail", () => {
      let wrapper = findByTestAttr(component, "snapshot-row");
      expect(wrapper.length).toBe(1);
    });
    
    it("should render correct snapshot name in the data row", () => {
      let wrapper = findByTestAttr(component, "backup-name").at(0);
      expect(wrapper.text()).toBe(" test-snapshot-name ");
    });
    
    it("should render correct snapshot created time in the data row", () => {
      let wrapper = findByTestAttr(component, "backup-created").at(0);
      expect(wrapper.text()).toBe(getDateInStandardFormat(1615866323 * 1000));
    });
    
    it("should render correct snapshot's created-by name in the data row", () => {
      let wrapper = findByTestAttr(component, "backup-created-by").at(0);
      expect(wrapper.text()).toBe("test-name");
    });
    
    it("should render the snapshot status in data row in table", () => {
      let wrapper = findByTestAttr(component, "backup-status");
      expect(wrapper.length).toBe(1);
    });

    it("no restores div with text 'No Restores Available' should not be visible in the UI", () => {
      let wrapper = findByTestAttr(component, "no-restores");
      expect(wrapper.length).toBe(0);
    });

    it("no restores div with text 'No Restores Available' should be visible in the UI", () => {
      component.setProps({backupRestoreList : []})
      let wrapper = findByTestAttr(component, "no-restores");
      expect(wrapper.length).toBe(1);
    });
  })
});