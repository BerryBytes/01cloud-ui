import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import BackdropLoader from "../../../../components/loader/BackdropLoader";
import { findByTestAttr } from "../../../../helpers/utils";
import { ProjectCard, ProjectList } from "../../../../pages/project/projectlist/ProjectList";

configure({ adapter: new Adapter() });

const setUp = (props = {}, state) => {
    const mockfn = jest.fn();
    const component = shallow(
        <ProjectList 
          classes={{}} 
          t={() => ""}
          getProjectListApiCall = {(mockfn)}
          getSubscriptionListCall = {(mockfn)}
          updateBreadcrumb = {(mockfn)}
          setCurrentProject = {(mockfn)}
          {...props}
        />
    );
    if (state) {
        component.setState({
        ...state,
        });
    }
    return component;
};
const history = {
    push: jest.fn()
}
const setUpProjectCard = (props = {}) => {
    const component = shallow(
        <ProjectCard 
          getSubscriptionName = {jest.fn()}
          {...props} 
        />
    );
    return component;
};

describe("Project list component", () => {
    let component 
    beforeEach(() => {
        component = setUp({
            history,
            organizationInfo: {
                id: 0
            },
            currentUser: {
                id: 2,
                quotas:{user_project:2}
            },
            currentOrgRole:0,
            currentOrganization:{
                ID:12
            },

            projectList:[{user_id:222},{user_id:222},{user_id:222},{user_id:226}]

        });
    })
  
    it("should render without errors", () => {
      const wrapper = findByTestAttr(component, "projectListContainer");
      expect(wrapper.length).toBe(1);
    });

    it("should render create project button", () => {
        const wrapper = findByTestAttr(component, "createButton");
        expect(wrapper.length).toBe(1);

    });

    it("create project button click event", () => {
        const wrapper = findByTestAttr(component, "createButton");
        wrapper.props().onClick()
        expect(history.push).toHaveBeenCalled();
    });

    it("should render no project image when no project", () => {
        const wrapper = findByTestAttr(component, "createButton");
        expect(wrapper.length).toBe(1);
    });
    describe("Have Props", () => {
        beforeEach(() => {
            const props = { 
                projectList: [], 
                history,
                organizationInfo: {
                    id: 0
                },
                currentUser: {
                    id: 2,
                    
                },
                currentOrganization:{
                    ID:12
                },
                currentOrgRole:0,
             };
            component = setUp(props);
        })
        it("should render no project image when no project", () => {
            const wrapper = findByTestAttr(component, "projectListNoImage");
            expect(wrapper.length).toBe(1);
        });

        describe("Have Props - loading", () => {
            beforeEach(() => {
                const props = { isLoading : true, location:{
                    state: {
                        path: "path"
                    }
                } };
                component.setProps({...props});
            });

            it("should render project list skeleton", () => {
                const wrapper = findByTestAttr(component, "projectListSkeleton");
                expect(wrapper.length).toBe(4);
            });

            it("should render loader", () => {
                const wrapper = component.find(BackdropLoader);
                expect(wrapper.length).toBe(1);
            });
        });

        describe("Have Props - loading", () => {
            let props
            beforeEach(() => {
                props = { projectList : [{
                    user_id: 1,
                    id: 1,
                    name: "test1"

                },{
                    user_id: 1,
                    id: 2,
                    name: "test2"
                },{
                    user_id: 2,
                    id: 3,
                    name: "test3"
                }],
                isLoading:false,
                currentUser: {
                    id: 1,
                    quotas:{
                        user_project:2
                    }
                }
             };
                component.setProps(props);
            });

            it("should render my project list", () => {
                
                const wrapper = findByTestAttr(component, "ownProjectList");
            
                expect(wrapper.length).toBe(1);
            });

            it("should render my project list", () => {
                component.setProps({
                    subscriptionList: [
                       { id: 1 }
                    ]
                })
                const wrapper = findByTestAttr(component, "ownProjectList").first();
                wrapper.props().getSubscriptionName(1)
            });

            it("projectClick event", () => {
                const wrapper = findByTestAttr(component, "ownProjectList").first()
                wrapper.props().handleProjectClick();
                expect(history.push).toHaveBeenCalled();
            });

            it("should render shared project list", () => {
                const wrapper = findByTestAttr(component, "sharedProjectList");
                expect(wrapper.length).toBe(2);
            });
        });
    })
});
  
describe("Project card component", () => {
    let component = null;
    const handleProjectClickFunction = jest.fn();
    beforeEach(() => {
        const props = {
            project : {
                user_id: 1,
                id: 1,
                name: "test1",
                image: "/test/image"
            },
            handleProjectClick : handleProjectClickFunction
        }
        component = setUpProjectCard(props);
    });

    it("should render without error", () => {
        const wrapper = findByTestAttr(component, "projectCardContainer");
        expect(wrapper.length).toBe(1);
    });

    it("should render specific project name", () => {
        const wrapper = findByTestAttr(component, "projectTitle");
        expect(wrapper.text()).toBe('test1')
    });

    it("should render project image", () => {
        const wrapper = findByTestAttr(component, "projectImage");
        expect(wrapper.props()).toHaveProperty('src', '/test/image');
    });

    it("should render project starting letter when no image", () => {
        const props = {
            project : {
                user_id: 1,
                id: 1,
                name: "test1"
            }
        }
        component = setUpProjectCard(props);
        const wrapper = findByTestAttr(component, "projectSmallTitle");
        expect(wrapper.text()).toBe('T')
    });
    
    it("should call project click event", () => {
        const wrapper = findByTestAttr(component, "projectClick");
        wrapper.simulate("click");
        expect(handleProjectClickFunction).toHaveBeenCalledTimes(1);
    });
});