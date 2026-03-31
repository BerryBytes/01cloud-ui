import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { ChartCatalogContainer } from "../../../components/chartcatalog/ChartCatalogContainer";
import { I18nextProvider } from 'react-i18next';
import i18n from "../../../i18n";
import createStore from "../../../redux/createStore";
import { Provider } from "react-redux";
import SearchField from "../../../components/searchfield/SearchField";
configure({ adapter: new Adapter() });

const getCatalogCatagories = jest.fn()
const getChartCatalogs = jest.fn()
const getChartRepos = jest.fn()
const clearChartCatalogs = jest.fn()
const setup = (props = {}) => {
  const initialProps = { classes: {}, t: jest.fn(), getChartCatalogs, getChartRepos, clearChartCatalogs };
  return shallow(<ChartCatalogContainer {...initialProps} {...props} />);
};

describe("ChartCatalogContainer Component", () => {
  let component
  beforeEach(() => {
    component = setup();
  })

  it("mount event", () => {
    const props = {
      getCatalogCatagories,
      getChartRepos,
      clearChartCatalogs,
      getChartCatalogs
    }
    const { store } = createStore()
    component = mount(
      <Provider store={store}>
        <I18nextProvider i18n={i18n}>
          <ChartCatalogContainer classes={{}} t={() => ""} {...props} />
        </I18nextProvider>
      </Provider>
    );
  })

  it("should render the main container without error", () => {
    const wrapper = findByTestAttr(component, "main-container");
    expect(wrapper.length).toBe(1);
  });


  it("should render the skeletons if chart catalog data is not available", () => {
    const wrapper = findByTestAttr(component, "loading-skeleton");
    expect(wrapper.length).toBe(8);
  });

  it("should render the no content component if chart catalog is empty", () => {
    component = setup({
      chartCatalogs: [],
    });
    const wrapper = findByTestAttr(component, "no-charts");
    expect(wrapper.length).toBe(1);
  });

  it("should render Search box", () => {
    const wrapper = component.find(SearchField)
    expect(wrapper.length).toBe(1)
  })

  it("Search box handleSearch event", () => {
    const wrapper = component.find(SearchField)
    wrapper.props().handleSearch()
    expect(getChartCatalogs).toHaveBeenCalled()
  })

  it("Search box handleSearchChange event", () => {
    let wrapper = component.find(SearchField)
    wrapper.props().handleSearchChange("search")
    wrapper = component.find(SearchField)
    expect(wrapper.props().search).toBe("search")
  })

  it("should render category select", () => {
    const wrapper = findByTestAttr(component, "category-select")
    expect(wrapper.length).toBe(1)
  })

  it("Category Select change event", () => {
    const wrapper = findByTestAttr(component, "category-select")
    wrapper.props().onChange({ target: { value: "test" } })
    expect(getChartCatalogs).toHaveBeenCalled()
  })

  it("should render repo select", () => {
    const wrapper = findByTestAttr(component, "repo-select")
    expect(wrapper.length).toBe(1)
  })

  it("Repo Select change event", () => {
    const wrapper = findByTestAttr(component, "repo-select")
    wrapper.props().onChange({ target: { value: "test" } })
    expect(getChartCatalogs).toHaveBeenCalled()
  })

  it("should render reset button if reset valid", () => {
    const wrapper = findByTestAttr(component, "repo-select")
    wrapper.props().onChange({ target: { value: "test" } })
    const reset = findByTestAttr(component, "reset-button")
    expect(reset.length).toBe(1)
  })

  it("Reset button click event", () => {
    const wrapper = findByTestAttr(component, "repo-select")
    wrapper.props().onChange({ target: { value: "test" } })
    const reset = findByTestAttr(component, "reset-button")
    reset.props().onClick()
    expect(getChartCatalogs).toHaveBeenCalled()
  })

  describe("chartCatalogs as props", () => {
    let onClick = jest.fn()
    beforeEach(() => {
      component.setProps({
        onClick,
        chartCatalogs: [
          {
            ID: "4f8891fd-f25f-4af2-8535-1ec54025c4e1",
            name: "apache",
            repo: null,
            repo_id: 0,
            description: "Chart for Apache HTTP Server",
            maintainers: null,
            sources: ["apache", "http", "https", "www", "web", "reverse proxy"],
            icon: "https://bitnami.com/assets/stacks/apache/img/apache-stack-220x234.png",
          },
          {
            ID: "6e9336fe-02b9-4e9c-b883-6b17d7967eae",
            name: "argo-cd",
            repo: null,
            repo_id: 0,
            description:
              "Declarative, GitOps continuous delivery tool for Kubernetes.",
            maintainers: null,
            sources: [
              "Continuous delivery",
              "Continuous deployment",
              "Devops",
              "Kubernetes",
            ],
            icon: "https://bitnami.com/assets/stacks/argo-cd/img/argo-cd-stack-220x234.png",
          },
        ],
      });
    })
    it("should render the Infinite Scroll component if chart catalog is not empty", () => {
      const wrapper = findByTestAttr(component, "infinite-scroll");
      expect(wrapper.length).toBe(1);
    });

    it("Infinite Scroll next call", () => {
      const wrapper = findByTestAttr(component, "infinite-scroll");
      wrapper.props().next()
    })

    it("should render the correct number of chart card component as in catalog", () => {
      const wrapper = findByTestAttr(component, "chart-card");
      expect(wrapper.length).toBe(2);
    });

    it("chart card component click event", () => {
      const wrapper = findByTestAttr(component, "chart-card").first();
      wrapper.props().onClick()
      expect(onClick).toHaveBeenCalled();
    });
  })

});
