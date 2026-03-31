import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { Subsection } from "../../../components/deploymentformbody/Subsection";
import Param from "../../../components/deploymentformbody/Param"

configure({ adapter: new Adapter() });

const param = {
    path: "test",
    value: "value",
    description: "description",
    children: [1, 2, 3]
}
const deploymentEvent = {}

const allParams = []
const subsectionParam = {
    label: "label",
    param,
    allParams,
    deploymentEvent,
    handleValuesChange: jest.fn(() => jest.fn())
}

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn() };
    let comp = shallow(<Subsection {...initialProps} {...props} />);
    return comp;
};

describe("Subsetion Param", () => {
    let component

    beforeEach(() => {
        component = setup({
            ...subsectionParam
        })
    })

    it("should render main-container", () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render label-container", () => {
        const wrapper = findByTestAttr(component, "label-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render correct label", () => {
        const wrapper = findByTestAttr(component, "label-container")
        expect(wrapper.text()).toBe(subsectionParam.label)
    })

    it("should render description-container", () => {
        const wrapper = findByTestAttr(component, "description-container")
        expect(wrapper.length).toBe(1)
    })

    it("shouldn't render description-container if no description", () => {
        component.setProps({
            ...subsectionParam,
            param: {
                ...subsectionParam.param,
                description: ""
            }
        })
        const wrapper = findByTestAttr(component, "description-container")
        expect(wrapper.length).toBe(0)
    })

    it("shouldn't render Param component if param has no children", () => {
        component.setProps({
            ...subsectionParam,
            param: {
                ...subsectionParam.param,
                children: null
            }
        })
        const wrapper = component.find(Param)
        expect(wrapper.length).toBe(0)
    })

    it("should render Param with equal to if param has children", () => {
        const wrapper = component.find(Param)
        expect(wrapper.length).toBe(subsectionParam.param.children.length)
    })
    it("should render Param and call handleChildrenParamChange", () => {
        component.setProps({
            ...subsectionParam,
            param: {
                ...subsectionParam.param,
                children: ["test"]
            },
            appValues:`## @section Global parameters
            ## Global Docker image parameters
            ## Please, note that this will override the image parameters, including dependencies, configured to use the global value
            ## Current available global Docker image parameters: imageRegistry, imagePullSecrets and storageClass
            
            ## @param global.imageRegistry Global Docker image registry
            ## @param global.imagePullSecrets Global Docker registry secret names as an array
            ## @param global.storageClass Global StorageClass for Persistent Volume(s)
            ##
            global:
              imageRegistry: ""
              ## E.g.
              ## imagePullSecrets:
              ##   - myRegistryKeySecretName
              ##
              imagePullSecrets: []
              storageClass: ""
            
            ## @section Common parameters
            
            ## @param kubeVersion Override Kubernetes version
            ##
            kubeVersion: ""
            ## @param nameOverride String to partially override common.names.fullname
            ##
            nameOverride: ""
            ## @param fullnameOverride String to fully override common.names.fullname
            ##
            fullnameOverride: ""
            ## @param commonLabels Labels to add to all deployed objects
            ##
            commonLabels: {}
            ## @param commonAnnotations Annotations to add to all deployed objects
            ##
            commonAnnotations: {}
            ## @param clusterDomain Kubernetes cluster domain name
            ##
            clusterDomain: cluster.local
            ## @param extraDeploy Array of extra objects to deploy with the release
            ##
            extraDeploy: []
            
            ## Enable diagnostic mode in the deployment
            ##
            diagnosticMode:
              ## @param diagnosticMode.enabled Enable diagnostic mode (all probes will be disabled and the command will be overridden)
              ##
              enabled: false
              ## @param diagnosticMode.command Command to override all containers in the deployment
              ##
              command:
                - sleep
              ## @param diagnosticMode.args Args to override all containers in the deployment
              ##
              args:
                - infinity
            
            ## @section WordPress Image parameters
            
            ## Bitnami WordPress image
            ## ref: https://hub.docker.com/r/bitnami/wordpress/tags/
            ## @param image.registry WordPress image registry
            ## @param image.repository WordPress image repository
            ## @param image.tag WordPress image tag (immutable tags are recommended)
            ## @param image.pullPolicy WordPress image pull policy
            ## @param image.pullSecrets WordPress image pull secrets
            ## @param image.debug Enable image debug mode
            ##
            image:
              registry: docker.io
              repository: bitnami/wordpress
              tag: 5.8.0-debian-10-r24
              ## Specify a imagePullPolicy
              ## Defaults to 'Always' if image tag is 'latest', else set to 'IfNotPresent'
              ## ref: http://kubernetes.io/docs/user-guide/images/#pre-pulling-images
              ##
              pullPolicy: IfNotPresent
              ## Optionally specify an array of imagePullSecrets.
              ## Secrets must be manually created in the namespace.
              ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/
              ## e.g:
              ## pullSecrets:
              ##   - myRegistryKeySecretName
              ##
              pullSecrets: []
              ## Enable debug mode
              ##
              debug: false
            
            ## @section WordPress Configuration parameters
            ## WordPress settings based on environment variables
            ## ref: https://github.com/bitnami/bitnami-docker-wordpress#environment-variables
            
            ## @param wordpressUsername WordPress username
            ##
            wordpressUsername: user
            ## @param wordpressPassword WordPress user password
            ## Defaults to a random 10-character alphanumeric string if not set
            ##
            wordpressPassword: ""
            ## @param existingSecret Name of existing secret containing WordPress credentials
            
            `
        })
        const wrapper = component.find(Param)
        wrapper.props().handleBasicFormParamChange({path:"test-path"})({currentTarget:{type:"checkbox",checked:true}})
    })

})