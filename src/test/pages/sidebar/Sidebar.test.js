import React from 'react';
import { configure, shallow } from 'enzyme';
import { SideBar } from '../../../pages/sidebar/Sidebar';
import Adapter from 'enzyme-adapter-react-16';
import { findByTestAttr } from '../../../helpers/utils';
import { Hidden, Drawer } from '@material-ui/core';
import paths from '../../../constants/paths';
import SidebarNav from '../../../pages/sidebar/sidebarnav/SidebarNav';
import OrganizationSwitch from '../../../pages/organization/organizationswitch/OrganizationSwitch';

configure({ adapter: new Adapter() });

const getSidebarProjectDetails = jest.fn();
const getOrgList = jest.fn();
const handleDrawerOpen = jest.fn();
const handleDrawerToggle = jest.fn();

const sidebarProjectDetails = [
    {
        id: 1075
    }
];
const currentOrganization = {
    createdat: '2020-09-17T08:24:19.151471Z',
    id: 25,
    members: [
        {
            createdat: '2021-03-29T10:55:28.788705Z',
            DeletedAt: null,
            id: 146,
            UpdatedAt: '2021-05-05T06:44:46.934819Z',
            user_role: 1,
            organization: null,
            organization_id: 25,
            user: {
                createdat: '2020-12-17T04:55:55.314023Z',
                DeletedAt: null,
                id: 188,
                UpdatedAt: '2021-07-05T06:44:59.134851Z',
                active: true,
                company: 'Berrybytes',
                designation: 'Jr. Javascript developer',
                email: 'rupak.acharya@berrybytes.com',
                email_verified: true,
                first_name: 'Rupak',
                image:
                    'https://api.test.01cloud.dev/uploads/image/jpeg/a531dd54-edaf-485e-9101-f89cd44a2493.jpg',
                is_admin: true,
                last_name: 'Acharya',
                password: '$2a$10$qA44l/7qMaakbq.VVXb8fu702mg.6jbc.QIHsJ3oNO7zWXmdZnoWO'
            },
            user_id: 188
        },
        {
            createdat: '2021-03-16T05:46:19.977888Z',
            DeletedAt: null,
            id: 139,
            UpdatedAt: '2021-05-05T06:44:46.937098Z',
            user_role: 1,
            organization: null,
            organization_id: 25,
            user: {
                createdat: '2021-01-06T07:23:13.733869Z',
                DeletedAt: null,
                id: 191,
                UpdatedAt: '2021-05-10T07:03:51.544117Z',
                active: true,
                company: 'Berrybytes',
                email: 'bishow.shrestha@berrybytes.com',
                email_verified: true,
                first_name: 'Bishow',
                is_admin: true,
                last_name: 'Shrestha',
                password: '$2a$10$xE9V5uknGqRL0WBt1KJn4.0gwoE33VIjGDIvagObvompqPabU1ON.'
            },
            user_id: 191
        },
        {
            createdat: '2021-01-11T06:47:49.59598Z',
            DeletedAt: null,
            id: 101,
            UpdatedAt: '2021-05-05T06:44:46.9393Z',
            user_role: 2,
            organization: null,
            organization_id: 25,
            user: {
                createdat: '2020-05-09T09:44:34.143166Z',
                DeletedAt: null,
                id: 69,
                UpdatedAt: '2021-05-05T06:44:46.938257Z',
                active: true,
                company: 'BerryBytes',
                email: 'mesanjeevroka@gmail.com',
                email_verified: true,
                first_name: 'Sanzv',
                is_admin: true,
                last_name: 'Roka',
                password: '$2a$10$s8x8ufF8.vvyMpvpOzwE1.lXJFSefpSlT/4Z3pUVAyYMClYKZPwjG'
            },
            user_id: 69
        },
        {
            createdat: '2021-02-03T04:36:27.619638Z',
            DeletedAt: null,
            id: 110,
            UpdatedAt: '2021-05-05T06:44:46.941232Z',
            user_role: 2,
            organization: null,
            organization_id: 25,
            user: {
                createdat: '2021-02-02T11:02:37.319422Z',
                DeletedAt: null,
                id: 195,
                UpdatedAt: '2021-05-05T06:44:46.94025Z',
                active: true,
                company: 'berryBytes',
                designation: 'Developer',
                email: 'pP972276@gmail.com',
                email_verified: true,
                first_name: 'Sanjeev',
                last_name: 'Roka',
                password: '$2a$10$Esh4qFWweOX6pYA57URw6.YrCx2cfZqVo99kOxa.ioooTN6nTV3f.'
            },
            user_id: 195
        },
        {
            createdat: '2021-02-16T06:12:46.082938Z',
            DeletedAt: null,
            id: 122,
            UpdatedAt: '2021-05-05T06:44:46.943476Z',
            user_role: 1,
            organization: null,
            organization_id: 25,
            user: {
                createdat: '2020-04-29T03:28:46.520934Z',
                DeletedAt: null,
                id: 3,
                UpdatedAt: '2021-07-06T17:58:23.075401Z',
                active: true,
                company: 'Berrybytes',
                designation: 'Software Engineer',
                email: 'rijalroshan94@gmail.com',
                email_verified: true,
                first_name: 'Roshan',
                is_admin: true,
                last_name: 'Rijal',
                password: '$2a$10$c9lCfCOiUNJQrZ/Vn97bpug88qRO/3bKNVlKabEgL9gb4oezdOzHi'
            },
            user_id: 3
        },
        {
            createdat: '2021-02-16T06:13:26.942043Z',
            DeletedAt: null,
            id: 123,
            UpdatedAt: '2021-05-05T06:44:46.947818Z',
            user_role: 1,
            organization: null,
            organization_id: 25,
            user: {
                createdat: '2020-04-29T01:28:44.885523Z',
                DeletedAt: null,
                id: 2,
                UpdatedAt: '2021-07-05T06:44:59.140369Z',
                active: true,
                company: 'Berrybytes',
                email: 'hem.shrestha@berrybytes.com',
                email_verified: true,
                first_name: 'Hem',
                image:
                    'https://storage.googleapis.com/zerone-uploads/images/01c19566-d050-4726-8731-1e4855b8b089.png',
                is_admin: true,
                last_name: 'Shrestha',
                password: '$2a$10$L8rU9rTxwuoy/456S2WsG.5t2SBF5XBmq3/skh5nO6jQuabPtESOa'
            },
            user_id: 2
        }
    ],
    Plugins: [
        {
            AddOns: null,
            Categories: null,
            createdat: '2020-05-08T08:58:32.194658Z',
            DeletedAt: null,
            id: 10,
            UpdatedAt: '2021-07-05T06:44:59.105792Z',
            active: true,
            attributes: '',
            description:
                'Opencart is a free and open source e-commerce platform for online merchants. It provides a professional and reliable foundation for a successful online store.',
            image:
                'https://cdn4.iconfinder.com/data/icons/logos-and-brands/512/238_Opencart_logo-512.png',
            is_add_on: false,
            min_cpu: 200,
            min_memory: 256,
            name: 'opencart',
            service_detail: null,
            source_url: 'https://opencart.com/',
            support_ci: false
        },

        {
            AddOns: null,
            Categories: null,
            createdat: '2020-06-04T11:44:36.216817Z',
            DeletedAt: null,
            id: 27,
            UpdatedAt: '2021-07-06T06:51:46.163651Z',
            active: true,
            attributes: '',
            description:
                'Node.js is an open-source, cross-platform, back-end JavaScript runtime environment that runs on the Chrome V8 engine and executes JavaScript code outside a web browser.',
            image:
                'https://api.test.01cloud.dev/uploads/image/png/c35d10e8-e488-459e-a9ad-435fff28522e.png',
            is_add_on: false,
            min_cpu: 100,
            min_memory: 128,
            name: 'node',
            service_detail: null,
            source_url: 'https://nodejs.org',
            support_ci: true
        }
    ],
    description: '',
    domain: '',
    image: 'https://api.test.01cloud.dev/uploads/image/jpeg/8c21d73f-34ba-49e5-83aa-c53dd83ae67d.jpeg',
    name: 'San',
    organization_plan: {
        createdat: '2020-10-16T07:27:53.522509Z',
        id: 3,
        active: true,
        cluster: 10,
        cores: 5000,
        memory: 5120,
        name: 'Professional Plan',
        no_of_user: 50,
        price: 200,
        weight: 20
    },
    organization_plan_id: 3,
    user: {
        createdat: '2020-05-22T06:17:41.391137Z',
        id: 90,
        active: true,
        company: 'Berrybytes',
        designation: 'Jr Software Developer',
        email: 'sanjeev.roka@nepallink.net',
        email_verified: true,
        first_name: 'Sanjeev',
        image:
            'https://storage.googleapis.com/zerone-uploads/images/b2de7cf8-6dee-41da-b976-f9ac969e9075.jpg',
        is_admin: true,
        last_name: 'Roka',
        password: '$2a$10$jmJbL1nBc2oEzaw6rHus.euxTXJszen1cKGbiXcN1CaeDIduEftaG'
    },
    user_id: 90
}
const sidebarActiveProject = {
    "createdat": "2021-05-05T06:44:46.889539Z",
    "DeletedAt": null,
    "id": 1154,
    "UpdatedAt": "2021-06-30T07:56:25.781636Z",
    "active": true,
    "applications": [
        {
            "createdat": "2021-06-30T07:56:25.467453Z",
            "DeletedAt": null,
            "id": 1880,
            "UpdatedAt": "2021-06-30T07:56:25.467453Z",
            "active": true,
            "attributes": "",
            "cluster": null,
            "cluster_id": 256,
            "environments": [

            ],
            "git_repo_url": "git://github.com/Basanta-Kc/purano-kitab.git",
            "git_repository": "271209914",
            "git_repository_info": null,
            "git_service": "github",
            "git_token": "",
            "image_namespace": "",
            "image_repo": "",
            "image_service": "",
            "image_url": "",
            "name": "node",
            "owner": {
                "createdat": "2020-05-22T06:17:41.391137Z",
                "DeletedAt": null,
                "id": 90,
                "UpdatedAt": "2021-07-05T06:44:59.137746Z",
                "active": true,
                "company": "Berrybytes",
                "designation": "Jr Software Developer",
                "email": "sanjeev.roka@nepallink.net",
                "email_verified": true,
                "first_name": "Sanjeev",
                "image": "https://storage.googleapis.com/zerone-uploads/images/b2de7cf8-6dee-41da-b976-f9ac969e9075.jpg",
                "is_admin": true,
                "last_name": "Roka",
                "password": "$2a$10$jmJbL1nBc2oEzaw6rHus.euxTXJszen1cKGbiXcN1CaeDIduEftaG"
            },
            "owner_id": 90,
            "plugin": {
                "AddOns": null,
                "Categories": null,
                "createdat": "2020-06-04T11:44:36.216817Z",
                "DeletedAt": null,
                "id": 27,
                "UpdatedAt": "2021-07-06T06:51:46.163651Z",
                "active": true,
                "attributes": "",
                "description": "Node.js is an open-source, cross-platform, back-end JavaScript runtime environment that runs on the Chrome V8 engine and executes JavaScript code outside a web browser.",
                "image": "https://api.test.01cloud.dev/uploads/image/png/c35d10e8-e488-459e-a9ad-435fff28522e.png",
                "is_add_on": false,
                "min_cpu": 100,
                "min_memory": 128,
                "name": "node",
                "service_detail": null,
                "source_url": "https://nodejs.org",
                "support_ci": true
            },
            "plugin_id": 27,
            "project": null,
            "project_id": 1154,
            "service_type": 1,
            "variables": ""
        },
        {
            "createdat": "2021-06-30T07:56:25.467453Z",
            "DeletedAt": null,
            "id": 1881,
            "UpdatedAt": "2021-06-30T07:56:25.467453Z",
            "active": true,
            "attributes": "",
            "cluster": null,
            "cluster_id": 256,
            "environments": [
                {
                    id: 1234,
                    application_id: 1881,
                    application: {
                        service_type: 2
                    }
                },
            ],
            "git_repo_url": "git://github.com/Basanta-Kc/purano-kitab.git",
            "git_repository": "271209914",
            "git_repository_info": null,
            "git_service": "github",
            "git_token": "",
            "image_namespace": "",
            "image_repo": "",
            "image_service": "",
            "image_url": "",
            "name": "node",
            "owner": {
                "createdat": "2020-05-22T06:17:41.391137Z",
                "DeletedAt": null,
                "id": 90,
                "UpdatedAt": "2021-07-05T06:44:59.137746Z",
                "active": true,
                "company": "Berrybytes",
                "designation": "Jr Software Developer",
                "email": "sanjeev.roka@nepallink.net",
                "email_verified": true,
                "first_name": "Sanjeev",
                "image": "https://storage.googleapis.com/zerone-uploads/images/b2de7cf8-6dee-41da-b976-f9ac969e9075.jpg",
                "is_admin": true,
                "last_name": "Roka",
                "password": "$2a$10$jmJbL1nBc2oEzaw6rHus.euxTXJszen1cKGbiXcN1CaeDIduEftaG"
            },
            "owner_id": 90,
            "plugin": {
                "AddOns": null,
                "Categories": null,
                "createdat": "2020-06-04T11:44:36.216817Z",
                "DeletedAt": null,
                "id": 27,
                "UpdatedAt": "2021-07-06T06:51:46.163651Z",
                "active": true,
                "attributes": "",
                "description": "Node.js is an open-source, cross-platform, back-end JavaScript runtime environment that runs on the Chrome V8 engine and executes JavaScript code outside a web browser.",
                "image": "https://api.test.01cloud.dev/uploads/image/png/c35d10e8-e488-459e-a9ad-435fff28522e.png",
                "is_add_on": false,
                "min_cpu": 100,
                "min_memory": 128,
                "name": "node",
                "service_detail": null,
                "source_url": "https://nodejs.org",
                "support_ci": true
            },
            "plugin_id": 27,
            "project": null,
            "project_id": 1154,
            "service_type": 1,
            "variables": ""
        }
    ],
    "attributes": null,
    "base_domain": "",
    "cluster_scope": 0,
    "dedicated_lb": false,
    "description": "",
    "logging": "01Logs",
    "monitoring": "Prometheus",
    "name": "test",
    "optimize_cost": false,
    "organization_id": 25,
    "project_code": "",
    "region": "",
    "subscription": {
        "createdat": "2020-10-02T05:49:11.473649Z",
        "DeletedAt": null,
        "id": 91,
        "UpdatedAt": "2021-06-30T07:56:25.778602Z",
        "active": true,
        "apps": 4,
        "attributes": "",
        "backups": 5,
        "cores": 500,
        "cron_job": 1,
        "data_transfer": 100,
        "disk_space": 100,
        "load_balancer": 0,
        "memory": 512,
        "name": "basic",
        "organization_id": 25,
        "price": 20,
        "resource_list": null,
        "weight": 10
    },
    "subscription_id": 91,
    "tags": "",
    "user_id": 90,
    "variables": null
}
const setUp = (props = {}, state = {}) => {
    let newProps = {
        currentProject: 1076,
        getSidebarProjectDetails,
        getOrgList,
        handleDrawerOpen,
        handleDrawerToggle,
        isSideBarOpen: false,
        sidebarProjectDetails,
        history: {
            push: jest.fn(),
            listen: jest.fn()
        },
        ...props
    };

    const component = shallow(<SideBar classes={{}} t={() => ''} {...newProps} />);

    component.setState({
        sidebarActiveProject: {
            id: 1076
        },
        ...state,
    });
    return component;
};

describe('Sidebar component', () => {
    let component;

    beforeEach(() => {
        component = setUp();
    });

    it('should render main-container', () => {
        component = setUp({
            sidebarProjectDetails: null
        })
        component.setProps({
            sidebarProjectDetails,
            currentProject: 1076
        })
        const wrapper = findByTestAttr(component, 'main-container');
        expect(wrapper.length).toBe(1);
    });

    it('should render Hidden component', () => {
        const wrapper = component.find(Hidden);
        expect(wrapper.length).toBe(2);
    });

    it('should render one Hidden component with smDown true', () => {
        const wrapper = component.find(Hidden);
        const c = wrapper.find({ smDown: true });
        expect(c.length).toBe(1);
    });

    it('should render one Hidden component with mdUp true', () => {
        const wrapper = component.find(Hidden);
        const c = wrapper.find({ mdUp: true });
        expect(c.length).toBe(1);
    });

    describe('Hidden smDown', () => {
        let c;
        beforeEach(() => {
            component = setUp();
            const wrapper = component.find(Hidden);
            c = wrapper.find({ smDown: true });
        });

        it('should render Drawer component', () => {
            const d = c.find(Drawer);
            expect(d.length).toBe(1);
        });

        it('should render drawer container', () => {
            const comp = findByTestAttr(c, 'drawer-container');
            expect(comp.length).toBe(1);
        });

        it('should render sidebar projects', () => {
            const comp = findByTestAttr(c, 'sidebar-projects');
            expect(comp.length).toBe(1);
        });

        it('should render organization link if current organization is not 0', () => {
            component = setUp({
                currentOrganization
            });
            const wrapper = component.find(Hidden);
            c = wrapper.find({ smDown: true });
            const org = findByTestAttr(c, 'organization-link');
            const proj = findByTestAttr(c, 'project-link');
            expect(org.length).toBe(1);
            expect(proj.length).toBe(0);
        });

        it('should render organization link with correct props if current organization is not 0', () => {
            component = setUp({
                currentOrganization
            });
            const wrapper = component.find(Hidden);
            c = wrapper.find({ smDown: true });
            const org = findByTestAttr(c, 'organization-link');
            expect(org.props().to).toBe(paths.ORGANIZATIONINFO.replace(":id", currentOrganization.id));
        });

        it('should render organization image if organization is not 0', () => {
            component = setUp({
                currentOrganization
            });
            const wrapper = component.find(Hidden);
            c = wrapper.find({ smDown: true });
            const orgImg = findByTestAttr(c, 'org-image');
            expect(orgImg.length).toBe(1)
            expect(orgImg.props().src).toBe(currentOrganization.image ?? "/images/logos/logo-nav.svg");
        });

        it('should render project link if current organization is 0', () => {
            const wrapper = component.find(Hidden);
            c = wrapper.find({ smDown: true });
            const org = findByTestAttr(c, 'organization-link');
            const proj = findByTestAttr(c, 'project-link');
            expect(org.length).toBe(0);
            expect(proj.length).toBe(1);
        });

        it('should render project link with correct props if current organization is 0', () => {
            const wrapper = component.find(Hidden);
            c = wrapper.find({ smDown: true });
            const proj = findByTestAttr(c, 'project-link');
            expect(proj.props().to).toBe(paths.PROJECTLIST);
        });

        it('should render project image if organization is 0', () => {
            const wrapper = component.find(Hidden);
            c = wrapper.find({ smDown: true });
            const projImg = findByTestAttr(c, 'project-image');
            expect(projImg.length).toBe(1)
            expect(projImg.props().src).toBe("/images/logos/logo-nav.svg");
        });

        it("should render SidebarNav", () => {
            const sideNav = c.find(SidebarNav)
            expect(sideNav.length).toBe(1)
        })

        it("SidebarNav handleSidebarActiveProject event", () => {
            const sideNav = c.find(SidebarNav)
            sideNav.props().handleSidebarActiveProject()
            expect(handleDrawerOpen).toHaveBeenCalled()
        })

        it("should render side bar toggle button", () => {
            const btn = findByTestAttr(c, "toggle-button")
            expect(btn.length).toBe(1)
        })

        it("side bar toggle button click", () => {
            const btn = findByTestAttr(c, "toggle-button")
            btn.props().onClick()
            expect(handleDrawerToggle).toHaveBeenCalled()
        })

        it("it shouldn't render sidebar if isSideBarOpen is false", () => {
            const sidebar = findByTestAttr(c, "sidebar-container")
            expect(sidebar.length).toBe(0)
        })

        describe("isSideBar open true", () => {
            beforeEach(() => {
                component = setUp({
                    isSideBarOpen: true
                })
                const wrapper = component.find(Hidden);
                c = wrapper.find({ smDown: true });

            })

            it("should render sidebar-container", () => {
                const sidebar = findByTestAttr(c, "sidebar-container")
                expect(sidebar.length).toBe(1)
            })

            it("should render organizationdiv-container", () => {
                const sidebar = findByTestAttr(c, "sidebar-container")
                const cont = findByTestAttr(sidebar, "organizationdiv-container")
                expect(cont.length).toBe(1)
            })

            it("should render OrganizationSwitch component", () => {
                const sidebar = findByTestAttr(c, "sidebar-container")
                const cont = sidebar.find(OrganizationSwitch)
                expect(cont.length).toBe(1)
            })

            it("should render refreshnav button", () => {
                const sidebar = findByTestAttr(c, "sidebar-container")
                const cont = findByTestAttr(sidebar, "refreshnav-button")
                expect(cont.length).toBe(1)
            })

            it("refreshnav button click", () => {
                const refreshNav = jest.fn()
                component.instance().refreshNav = refreshNav
                const sidebar = findByTestAttr(c, "sidebar-container")
                const cont = findByTestAttr(sidebar, "refreshnav-button")
                cont.props().onClick()
                expect(refreshNav).toHaveBeenCalled()
            })

            it(" should call getSidebarProjectDetails on refreshnav button click", () => {
                const sidebar = findByTestAttr(c, "sidebar-container")
                const cont = findByTestAttr(sidebar, "refreshnav-button")
                cont.props().onClick()
                expect(getSidebarProjectDetails).toHaveBeenCalled()
            })

            it(" should call getOrgList on refreshnav button click", () => {
                const sidebar = findByTestAttr(c, "sidebar-container")
                const cont = findByTestAttr(sidebar, "refreshnav-button")
                cont.props().onClick()
                expect(getOrgList).toHaveBeenCalled()
            })

            describe("fetchingSidebarProject false", () => {
                beforeEach(() => {
                    component = setUp({
                        isSideBarOpen: true,
                        fetchingSidebarProject: false
                    })
                    const wrapper = component.find(Hidden);
                    c = wrapper.find({ smDown: true });
                })

                it(" should render projecttitle container", () => {
                    const sidebar = findByTestAttr(c, "sidebar-container")
                    const cont = findByTestAttr(sidebar, "projecttitle-container")
                    expect(cont.length).toBe(1)
                })

                it(" should render project-info-link container", () => {
                    const sidebar = findByTestAttr(c, "sidebar-container")
                    const cont = findByTestAttr(sidebar, "project-info-link")
                    expect(cont.length).toBe(1)
                })

                it(" should render project-info-link container with correct prop", () => {
                    const sidebar = findByTestAttr(c, "sidebar-container")
                    const cont = findByTestAttr(sidebar, "project-info-link")
                    expect(cont.props().to).toBe(paths.PROJECTINFO.replace(":id", component.state().sidebarActiveProject?.id))
                })

                it(" should render subscription name", () => {
                    const sidebar = findByTestAttr(c, "sidebar-container")
                    const cont = findByTestAttr(sidebar, "subscription-name")
                    expect(cont.length).toBe(1)
                    expect(cont.text()).toBe(component.state().sidebarActiveProject?.subscription?.name ?? "")
                })

                it(" should render projecttitle container", () => {
                    const sidebar = findByTestAttr(c, "sidebar-container")
                    const cont = findByTestAttr(sidebar, "sidebar-apps-container")
                    expect(cont.length).toBe(1)
                })

                describe("sidebarActiveProject applications length  not 0", () => {
                    beforeEach(() => {
                        component = setUp({
                            isSideBarOpen: true,
                            fetchingSidebarProject: false
                        }, {
                            sidebarActiveProject
                        })
                        const wrapper = component.find(Hidden);
                        c = wrapper.find({ smDown: true });
                    })

                    it("should render app info link", () => {
                        const sidebar = findByTestAttr(c, "sidebar-container")
                        const links = findByTestAttr(sidebar, "app-info-link")
                        expect(links.length).toBe(sidebarActiveProject?.applications.length)
                    })

                    it("should render app info link with correct prop", () => {
                        const sidebar = findByTestAttr(c, "sidebar-container")
                        const links = findByTestAttr(sidebar, "app-info-link")
                        expect(links.length).toBe(sidebarActiveProject?.applications.length)
                        links.forEach((l, i) => {
                            expect(l.props().to).toBe(paths.APPDETAILS.replace(":appId", sidebarActiveProject?.applications[i].id))

                        })
                    })

                    it("should render env expansion for each application if length of environments not 0", () => {
                        const sidebar = findByTestAttr(c, "sidebar-container")
                        const links = findByTestAttr(sidebar, "app-info-link")
                        expect(links.length).toBe(sidebarActiveProject?.applications.length)
                        links.forEach((l, i) => {
                            if (sidebarActiveProject?.applications[i]?.environments?.length) {
                                const envs = findByTestAttr(sidebar, "env-expansion")
                                expect(envs.length).toBe(sidebarActiveProject?.applications[i]?.environments?.length)
                            } else {
                                const envs = findByTestAttr(sidebar, "no-environments")
                                expect(envs.length).toBe(1)

                            }

                        })
                    })
                })

                describe("sidebarActiveroject application length 0", () => {
                    it("should render no-apps container", () => {
                        const sidebar = findByTestAttr(c, "sidebar-container")
                        const noapps = findByTestAttr(sidebar, "no-apps")
                        expect(noapps.length).toBe(1)
                    })
                })
            })

            describe("fetchingSidebarProject false", () => {
                beforeEach(() => {
                    component = setUp({
                        isSideBarOpen: true,
                        fetchingSidebarProject: true
                    })
                    const wrapper = component.find(Hidden);
                    c = wrapper.find({ smDown: true });
                })

                it(" shouldn't render projecttitle container", () => {
                    const sidebar = findByTestAttr(c, "sidebar-container")
                    const cont = findByTestAttr(sidebar, "projecttitle-container")
                    expect(cont.length).toBe(0)
                })

                it(" shouldn render fetching sidebar projects skeleton", () => {
                    const sidebar = findByTestAttr(c, "sidebar-container")
                    const cont = findByTestAttr(sidebar, "fetching-sidebar-projects")
                    expect(cont.length).toBe(1)
                })
            })
        })

        describe("isSideBar open false", () => {
            beforeEach(() => {
                component = setUp({
                    isSideBarOpen: false
                })
                const wrapper = component.find(Hidden);
                c = wrapper.find({ smDown: true });
            })

            it("shouldn't render sidebar-container", () => {
                const sidebar = findByTestAttr(c, "sidebar-container")
                expect(sidebar.length).toBe(0)
            })
        })
    });
});
