import React from "react";
import { ChartRepoTab } from "../../../../../pages/organization/organizationinfo/chartrepostab/ChartRepoTab";
import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import ChartRepositoryModal from "../../../../../pages/organization/organizationinfo/chartrepostab/ChartRepositoryModal";
import ConfirmDeletePopup from "../../../../../components/confirmdeletepopup/ConfirmDeletePopup";

import { findByTestAttr } from "../../../../../helpers/utils";

configure({ adapter: new Adapter() });

const chartRepos = [
  {
    id: "cf6dd730-8a35-4d36-86f1-1661fdf981b0",
    name: "groundhog",
    url: "https://groundhog2k.github.io/helm-charts/",
    repo_type: "helm",
    filter: "",
    organization_id: 160,
    authorization: {
      type: "Public",
      token: "",
      data: {},
    },
  },
  {
    id: "7c1fe052-6d22-4768-ae8a-831e292ad63d",
    name: "bitnami",
    url: "https://charts.bitnami.com/bitnami",
    repo_type: "helm",
    filter: "",
    organization_id: 160,
    authorization: {
      type: "Public",
      token: "",
      data: {},
    },
  },
];

const addChartRepo = jest.fn();
const editChartRepo = jest.fn();
const syncRepo = jest.fn();
const deleteChartRepo = jest.fn();

const getChartRepos = jest.fn();
const clearReposInfo = jest.fn();

const setUp = (props = {}) => {
  let newProps = {
    chartRepos,
    addChartRepo,
    editChartRepo,
    syncRepo,
    deleteChartRepo,
    ...props,
  };
  const component = shallow(
    <ChartRepoTab classes={{}} t={() => ""} {...newProps} />
  );
  return component;
};

describe("Chart Repo Tab unit testing", () => {
  let component;
  beforeEach(() => {
    component = setUp();
  });

  it("should render mains container", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });

  it("when chart repo is available, it should render chart repo list", () => {
    const repoList = findByTestAttr(component, "repo-row");
    expect(repoList).toHaveLength(chartRepos.length);
  });

  it("when chart repo is not available, it should render no repo message", () => {
    component.setProps({ chartRepos: [] });

    const noRepoMessage = findByTestAttr(component, "no-repo-message");
    expect(noRepoMessage).toHaveLength(1);
  });

  it("when add repo button is clicked, ChartRepositoryModal's open prop should be true and addChartRepo should be called", () => {
    let chartRepositoryModal = component.find(ChartRepositoryModal);
    expect(chartRepositoryModal).toHaveLength(0);

    const addRepoButton = findByTestAttr(component, "add-btn");
    addRepoButton.props().onClick();

    chartRepositoryModal = component.find(ChartRepositoryModal);
    expect(chartRepositoryModal.props().open).toBeTruthy();

    chartRepositoryModal.props().action();
    expect(addChartRepo).toHaveBeenCalled();
  });

  it("when edit repo button is clicked, ChartRepositoryModal's open prop should be true, editObject should be repo object and editChartRepo should be called", () => {
    const repoItem = findByTestAttr(component, "repo-row").first();
    const editRepoButton = findByTestAttr(repoItem, "repo-edit");

    editRepoButton.props().onClick();

    const chartRepositoryModal = component.find(ChartRepositoryModal);
    expect(chartRepositoryModal.props().open).toBeTruthy();
    expect(chartRepositoryModal.props().editObject).toBe(chartRepos[0]);

    chartRepositoryModal.props().action();
    expect(editChartRepo).toHaveBeenCalled();
  });

  it("when sync repo button is clicked, syncRepo function should be called", () => {
    const repoItem = findByTestAttr(component, "repo-row").first();
    const syncRepoButton = findByTestAttr(repoItem, "repo-sync");

    syncRepoButton.props().onClick();

    expect(syncRepo).toHaveBeenCalled();
  });

  it("when delete repo button is clicked, ConfirmDeletePopup should be rendered", () => {
    const repoItem = findByTestAttr(component, "repo-row").first();
    const deleteRepoButton = findByTestAttr(repoItem, "repo-delete");

    deleteRepoButton.props().onClick();

    const confirmDeletePopup = component.find(ConfirmDeletePopup);
    expect(confirmDeletePopup).toHaveLength(1);
  });

  describe("when delete repo is clicked", () => {
    beforeEach(() => {
      const repoItem = findByTestAttr(component, "repo-row").first();
      const deleteRepoButton = findByTestAttr(repoItem, "repo-delete");

      deleteRepoButton.props().onClick();
    });

    it("On ConfirmDeletePopup agree, deleteChartRepo should be called", () => {
      const confirmDeletePopup = component.find(ConfirmDeletePopup);

      confirmDeletePopup.props().handleAgree();

      expect(deleteChartRepo).toHaveBeenCalled();
    });

    it("On ConfirmDeletePopup disagree, ConfirmDeletePopup should not be rendered", () => {
      let confirmDeletePopup = component.find(ConfirmDeletePopup);

      confirmDeletePopup.props().handleDisAgree();

      confirmDeletePopup = component.find(ConfirmDeletePopup);

      expect(confirmDeletePopup).toHaveLength(0);
    });
  });

  it("when fetching props is true, BackdropLoader should be rendered", () => {
    component.setProps({ fetchingChartRepos: true });
    expect(findByTestAttr(component, "fetching-loader")).toHaveLength(1);

    component.setProps({ deletingChartRepo: true });
    expect(findByTestAttr(component, "deleting-loader")).toHaveLength(1);

    component.setProps({ addingChartRepo: true });
    expect(findByTestAttr(component, "adding-loader")).toHaveLength(1);

    component.setProps({ updatingChartRepo: true });
    expect(findByTestAttr(component, "updating-loader")).toHaveLength(1);

    component.setProps({ syncingChartRepos: true });
    expect(findByTestAttr(component, "syncing-loader")).toHaveLength(1);
  });

  it("test component mount and unmount", () => {
    component = mount(
      <ChartRepoTab
        getChartRepos={getChartRepos}
        clearReposInfo={clearReposInfo}
      />
    );

    expect(getChartRepos).toHaveBeenCalled();

    component.unmount();

    expect(clearReposInfo).toHaveBeenCalled();
  });
});
