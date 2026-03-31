import React from 'react';
import { SidebarNav } from '../../../../pages/sidebar/sidebarnav/SidebarNav';
import { configure, shallow } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { findByTestAttr } from '../../../../helpers/utils';
import paths from '../../../../constants/paths';

configure({ adapter: new Adapter() });

const projectList = [
    {
        createdat: '2021-02-26T06:56:17.283701Z',
        DeletedAt: null,
        id: 1076,
        UpdatedAt: '2021-02-26T06:56:17.283701Z',
        active: true,
        applications: null,
        attributes: null,
        base_domain: '',
        cluster_scope: 0,
        dedicated_lb: false,
        description: '',
        logging: '01Logs',
        image: 'test image',
        monitoring: 'Prometheus',
        name: 'aaa',
        optimize_cost: false,
        organization_id: 25,
        project_code: '',
        region: '',
        subscription: {
            createdat: '2020-10-02T05:49:11.473649Z',
            DeletedAt: null,
            id: 91,
            UpdatedAt: '2021-06-30T07:56:25.778602Z',
            active: true,
            apps: 4,
            attributes: '',
            backups: 5,
            cores: 500,
            cron_job: 1,
            data_transfer: 100,
            disk_space: 100,
            load_balancer: 0,
            memory: 512,
            name: 'basic',
            organization_id: 25,
            price: 20,
            resource_list: null,
            weight: 10
        },
        subscription_id: 91,
        tags: '',
        user_id: 2,
        variables: null
    },
    {
        createdat: '2021-03-23T06:38:02.607255Z',
        DeletedAt: null,
        id: 1124,
        UpdatedAt: '2021-03-23T06:38:33.631393Z',
        active: true,
        applications: [
            {
                createdat: '2021-03-23T06:38:33.618228Z',
                DeletedAt: null,
                id: 1646,
                UpdatedAt: '2021-03-23T06:38:33.618229Z',
                active: true,
                attributes: '',
                cluster: null,
                cluster_id: 1,
                environments: [],
                git_repo_url: null,
                git_repository: '',
                git_repository_info: null,
                git_service: '',
                git_token: '',
                image_namespace: '',
                image_repo: '',
                image_service: '',
                image_url: '',
                name: 'app1',
                owner: {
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
                owner_id: 191,
                plugin: {
                    AddOns: null,
                    Categories: null,
                    createdat: '2020-04-29T01:40:32.698131Z',
                    DeletedAt: null,
                    id: 1,
                    UpdatedAt: '2021-07-07T10:07:08.484799Z',
                    active: true,
                    attributes: '',
                    description:
                        'Building stunning WordPress websites has never been easier. Take it for a test drive! Find out why Divi has become the most popular WordPress Theme in the world.',
                    image: 'https://api.test.01cloud.dev/uploads/image/png/a7a7932f-cbd1-4d10-91f5-c677799510ae.png',
                    is_add_on: false,
                    min_cpu: 100,
                    min_memory: 128,
                    name: 'wordpress',
                    service_detail: null,
                    source_url: 'https://wordpress.com/',
                    support_ci: false
                },
                plugin_id: 1,
                project: null,
                project_id: 1124,
                service_type: 0,
                variables: ''
            }
        ],
        attributes: null,
        base_domain: '',
        cluster_scope: 0,
        dedicated_lb: false,
        description: '',
        logging: '01Logs',
        monitoring: 'Prometheus',
        name: 'B',
        optimize_cost: false,
        organization_id: 25,
        project_code: '',
        region: '',
        subscription: {
            createdat: '2020-10-02T05:49:11.473649Z',
            DeletedAt: null,
            id: 91,
            UpdatedAt: '2021-06-30T07:56:25.778602Z',
            active: true,
            apps: 4,
            attributes: '',
            backups: 5,
            cores: 500,
            cron_job: 1,
            data_transfer: 100,
            disk_space: 100,
            load_balancer: 0,
            memory: 512,
            name: 'basic',
            organization_id: 25,
            price: 20,
            resource_list: null,
            weight: 10
        },
        subscription_id: 91,
        tags: '',
        user_id: 191,
        variables: null
    },
    {
        createdat: '2021-05-05T06:44:46.889539Z',
        DeletedAt: null,
        id: 1154,
        UpdatedAt: '2021-06-30T07:56:25.781636Z',
        active: true,
        applications: [
            {
                createdat: '2021-06-30T07:56:25.467453Z',
                DeletedAt: null,
                id: 1880,
                UpdatedAt: '2021-06-30T07:56:25.467453Z',
                active: true,
                attributes: '',
                cluster: null,
                cluster_id: 256,
                environments: [],
                git_repo_url: 'git://github.com/Basanta-Kc/purano-kitab.git',
                git_repository: '271209914',
                git_repository_info: null,
                git_service: 'github',
                git_token: '',
                image_namespace: '',
                image_repo: '',
                image_service: '',
                image_url: '',
                name: 'node',
                owner: {
                    createdat: '2020-05-22T06:17:41.391137Z',
                    DeletedAt: null,
                    id: 90,
                    UpdatedAt: '2021-07-05T06:44:59.137746Z',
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
                owner_id: 90,
                plugin: {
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
                    image: 'https://api.test.01cloud.dev/uploads/image/png/c35d10e8-e488-459e-a9ad-435fff28522e.png',
                    is_add_on: false,
                    min_cpu: 100,
                    min_memory: 128,
                    name: 'node',
                    service_detail: null,
                    source_url: 'https://nodejs.org',
                    support_ci: true
                },
                plugin_id: 27,
                project: null,
                project_id: 1154,
                service_type: 1,
                variables: ''
            }
        ],
        attributes: null,
        base_domain: '',
        cluster_scope: 0,
        dedicated_lb: false,
        description: '',
        logging: '01Logs',
        monitoring: 'Prometheus',
        name: 'TE',
        optimize_cost: false,
        organization_id: 25,
        project_code: '',
        region: '',
        subscription: {
            createdat: '2020-10-02T05:49:11.473649Z',
            DeletedAt: null,
            id: 91,
            UpdatedAt: '2021-06-30T07:56:25.778602Z',
            active: true,
            apps: 4,
            attributes: '',
            backups: 5,
            cores: 500,
            cron_job: 1,
            data_transfer: 100,
            disk_space: 100,
            load_balancer: 0,
            memory: 512,
            name: 'basic',
            organization_id: 25,
            price: 20,
            resource_list: null,
            weight: 10
        },
        subscription_id: 91,
        tags: '',
        user_id: 90,
        variables: null
    },
    {
        createdat: '2021-03-16T05:51:43.023659Z',
        DeletedAt: null,
        id: 1091,
        UpdatedAt: '2021-03-22T11:53:26.561612Z',
        active: true,
        applications: null,
        attributes: null,
        base_domain: '',
        cluster_scope: 0,
        dedicated_lb: false,
        description: '',
        logging: '01Logs',
        monitoring: 'Prometheus',
        name: 'TE',
        optimize_cost: false,
        organization_id: 25,
        project_code: '',
        region: '',
        subscription: {
            createdat: '2020-10-02T05:49:11.473649Z',
            DeletedAt: null,
            id: 91,
            UpdatedAt: '2021-06-30T07:56:25.778602Z',
            active: true,
            apps: 4,
            attributes: '',
            backups: 5,
            cores: 500,
            cron_job: 1,
            data_transfer: 100,
            disk_space: 100,
            load_balancer: 0,
            memory: 512,
            name: 'basic',
            organization_id: 25,
            price: 20,
            resource_list: null,
            weight: 10
        },
        subscription_id: 91,
        tags: '',
        user_id: 0,
        variables: null
    }
];

const setUp = (props = {}, state = {}) => {
    let newProps = {
        projectList,
        currentProject: "1076",
        currentUser: {
            id: 2,
            quotas:{user_project:2}
        },
        currentOrgRole:0,
        currentOrganization:{
            ID:12
        },

        ...props,
    };

    const component = shallow(
        <SidebarNav classes={{}} t={() => ""} {...newProps} />
    );

    component.setState({
        ...state,
    })

    return component;
};

describe('SidebarNav Component', () => {
    let component
    beforeEach(() => {
        component = setUp();
    });

    it("should render main container", () => {
        const wrapper = findByTestAttr(component, "main-bar-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render create project link", () => {
        const wrapper = findByTestAttr(component, "create-project-link")
        expect(wrapper.length).toBe(1)
    })

    it("should render create project link with correct 'to' prop", () => {
        const wrapper = findByTestAttr(component, "create-project-link")
        expect(wrapper.props().to).toBe(paths.CREATEPROJECT)
    })

    it("shouldn't render project card if projectList is empty", () => {
        component.setProps({
            projectList: []
        })
        const wrapper = findByTestAttr(component, "project-card")
        expect(wrapper.length).toBe(0)
    })

    it("should render project card no-project-skeleton container if projectList is empty", () => {
        component = setUp({
            projectList: null
        })
        const wrapper = findByTestAttr(component, "no-project-skeleton")
        expect(wrapper.length).toBe(1)
    })

    it("should render project card no-project-skeleton if projectList is empty", () => {
        component = setUp({
            projectList: null
        })
        const wrapper = findByTestAttr(component, "skeletons")
        expect(wrapper.length).toBe(6)
    })

    it("should render project card if projectList is not empty", () => {
        const wrapper = findByTestAttr(component, "project-card")
        expect(wrapper.length).toBe(projectList.length)
    })

    it("should render Link for each project card if projectList is not empty", () => {
        const wrapper = findByTestAttr(component, "project-card")
        wrapper.forEach(w => {
            const link = findByTestAttr(w, "project-info-link")
            expect(link.length).toBe(1)
        })
    })

    it("should render Link with corret 'to' prop for each project card if projectList is not empty", () => {
        const wrapper = findByTestAttr(component, "project-card")
        wrapper.forEach((w, i) => {
            const link = findByTestAttr(w, "project-info-link")
            expect(link.props().to.pathname).toBe(paths.PROJECTINFO.replace(":id", projectList[i].id))
        })
    })

    it("should call handleSidebarActiveProject for click on each project card if projectList is not empty", () => {
        const wrapper = findByTestAttr(component, "project-card")
        const handleSidebarActiveProject = jest.fn()
        component.instance().handleSidebarActiveProject = handleSidebarActiveProject
        wrapper.forEach(w => {
            const link = findByTestAttr(w, "project-info-link")
            link.props().onClick({ ...projectList[0] })
            expect(handleSidebarActiveProject).toHaveBeenCalled()
        })
    })

    it("should render project card char of each project card if projectList is not empty and project has no image", () => {
        const wrapper = findByTestAttr(component, "project-card")
        const handleSidebarActiveProject = jest.fn()
        component.instance().handleSidebarActiveProject = handleSidebarActiveProject
        wrapper.forEach((w, i) => {
            if (projectList[i].image) {
                const image = findByTestAttr(w, "project-card-image")
                expect(image.props().src).toBe(projectList[i].image)
            } else {

                const p = findByTestAttr(w, "project-card-char")
                expect(p.text()).toBe(projectList[i].name?.substring(0, 1).toUpperCase())
            }
        })
    })
});
