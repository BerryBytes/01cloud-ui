import { configure, shallow, mount } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import { act } from "@testing-library/react";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils";
import { UpgradeForm } from "../../../components/deploymentformbody/UpgradeForm"
import HelmEnvBasicFields from "../../../components/deploymentformbody/HelmEnvBasicFields"
import ArrowBackIcon from "@material-ui/icons/ArrowBack";

configure({ adapter: new Adapter() });

const environmentDetails = {}
const chartConfig = {}
const appCurrentValues = {}
const history = {goBack: jest.fn()}

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn(), history };
    let comp = shallow(<UpgradeForm {...initialProps} {...props} />);
    return comp;
};

const getChartVersions = jest.fn()
const clearChartVersionConfig = jest.fn()
const getChartVersionConfig = jest.fn()
const redeployHelmEnvironment = jest.fn()

const yaml=`## @section Global parameters
        ## Global Docker image parameters
        ## Please, note that this will override the image parameters, including dependencies, configured to use the global value
        ## Current available global Docker image parameters: imageRegistry, imagePullSecrets and storageClass
        
        ## @param global.imageRegistry Global Docker image registry
        ## @param global.imagePullSecrets Global Docker registry secret names as an array
        ##
        global:
          imageRegistry: ""
          ## E.g.
          ## imagePullSecrets:
          ##   - myRegistryKeySecretName
          ##
          imagePullSecrets: []
        
        ## @section Common parameters
        
        ## @param kubeVersion Override Kubernetes version
        ##
        kubeVersion: ""
        ## @param nameOverride String to partially override aspnet-core.fullname
        ##
        nameOverride: ""
        ## @param fullnameOverride String to fully override aspnet-core.fullname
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
        
        ## @section ASP.NET Core parameters
        
        ## Bitnami ASP.NET Core image
        ## ref: https://hub.docker.com/r/bitnami/aspnet-core/tags/
        ## @param image.registry ASP.NET Core image registry
        ## @param image.repository ASP.NET Core image repository
        ## @param image.tag ASP.NET Core image tag (immutable tags are recommended)
        ## @param image.pullPolicy ASP.NET Core image pull policy
        ## @param image.pullSecrets ASP.NET Core image pull secrets
        ##
        image:
          registry: docker.io
          repository: bitnami/aspnet-core
          tag: 3.1.18-debian-10-r15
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
        ## @param command Override default container command (useful when using custom images)
        ##
        command: []
        ## @param args Override default container args (useful when using custom images)
        ##
        args: []
        ## @param bindURLs URLs to bind
        ##
        bindURLs: http://+:8080
        ## @param extraEnvVars Extra environment variables to be set on ASP.NET Core container
        ## E.g:
        ## extraEnvVars:
        ##   - name: FOO
        ##     value: BAR
        ##
        extraEnvVars: []
        ## @param extraEnvVarsCM ConfigMap with extra environment variables
        ##
        extraEnvVarsCM: ""
        ## @param extraEnvVarsSecret Secret with extra environment variables
        ##
        extraEnvVarsSecret: ""
        
        ## @section ASP.NET Core deployment parameters
        
        ## @param replicaCount Number of ASP.NET Core replicas to deploy`

const setupMount = props => {
    const initialProps = {
      ...props,
      appDetails:{id:1,chart_id:1},
      chartConfig: {
        values: yaml,
        schema: "{}"
      },
      appCurrentValues:`## @section Global parameters
      ## Global Docker image parameters
      ## Please, note that this will override the image parameters, including dependencies, configured to use the global value
      ## Current available global Docker image parameters: imageRegistry, imagePullSecrets and storageClass
      
      ## @param global.imageRegistry Global Docker image registry
      ## @param global.imagePullSecrets Global Docker registry secret names as an array
      ##
      global:
        imageRegistry: ""
        ## E.g.
        ## imagePullSecrets:
        ##   - myRegistryKeySecretName
        ##
        imagePullSecrets: []
      
      ## @section Common parameters
      
      ## @param kubeVersion Override Kubernetes version
      ##
      kubeVersion: ""
      ## @param nameOverride String to partially override aspnet-core.fullname
      ##
      nameOverride: ""
      ## @param fullnameOverride String to fully override aspnet-core.fullname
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
      
      ## @section ASP.NET Core parameters
      
      ## Bitnami ASP.NET Core image
      ## ref: https://hub.docker.com/r/bitnami/aspnet-core/tags/
      ## @param image.registry ASP.NET Core image registry
      ## @param image.repository ASP.NET Core image repository
      ## @param image.tag ASP.NET Core image tag (immutable tags are recommended)
      ## @param image.pullPolicy ASP.NET Core image pull policy
      ## @param image.pullSecrets ASP.NET Core image pull secrets
      ##
      image:
        registry: docker.io
        tag: 3.1.18-debian-10-r15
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
      ## @param command Override default container command (useful when using custom images)
      ##
      command: []
      ## @param args Override default container args (useful when using custom images)
      ##
      args: []
      ## @param bindURLs URLs to bind
      ##
      bindURLs: http://+:8080
      ## @param extraEnvVars Extra environment variables to be set on ASP.NET Core container
      ## E.g:
      ## extraEnvVars:
      ##   - name: FOO
      ##     value: BAR
      ##
      extraEnvVars: []
      ## @param extraEnvVarsCM ConfigMap with extra environment variables
      ##
      extraEnvVarsCM: ""
      ## @param extraEnvVarsSecret Secret with extra environment variables
      ##
      extraEnvVarsSecret: ""
      
      ## @section ASP.NET Core deployment parameters
      
      ## @param replicaCount Number of ASP.NET Core replicas to deploy`,
      environmentDetails:{id:1},
      getChartVersions,
      clearChartVersionConfig,
      getChartVersionConfig
     
    };
  
    return mount(<UpgradeForm {...initialProps} />);
  };

describe("Upgrade Form", () => {
    let component

    beforeEach(() => {

        component = setup({
            appDetails:{id:1,chart_id:1},
            environmentDetails,
            chartConfig,
            appCurrentValues,
            redeployHelmEnvironment
        })
    })

    it("should render main-container", () => {
        const wrapper = findByTestAttr(component, "main-container")
        expect(wrapper.length).toBe(1)
    })

    it("should render backButton", () => {
        const wrapper = findByTestAttr(component, "backButton")
        expect(wrapper.length).toBe(1)
    })

    it("should render backButton and call tabChanger", () => {
        const wrapper = findByTestAttr(component, "backButton")
        expect(wrapper.length).toBe(1)
        wrapper.props().onClick()
    })

    it("should render ArrowBackIcon", () => {
        const wrapper = findByTestAttr(component, "backButton")
        const icon = wrapper.find(ArrowBackIcon)
        expect(icon.length).toBe(1)
    })

    it("should render HelmEnvBasicFields", () => {
        const wrapper = component.find(HelmEnvBasicFields)
        expect(wrapper.length).toBe(1)
    })

    it("should render upgrade env button", () => {
        const wrapper = findByTestAttr(component, "upgrade-env-button")
        expect(wrapper.length).toBe(1)
    })
    it("should render upgrade env button and call redeployEnvironment", () => {
        const upgradeEnv = findByTestAttr(component, "upgrade-env-button")
        expect(upgradeEnv.length).toBe(1)
        upgradeEnv.props().onClick()

    })

    it("should render BackdropLoader when fetchingChartVersions is true ", () =>{
        component.setProps({fetchingChartVersions:true})
        const BackdropLoader = findByTestAttr(component, "chart-Version")
        expect(BackdropLoader).toHaveLength(1)
    })
    it("should render BackdropLoader when fetchingChartConfig is true ", () =>{
        component.setProps({fetchingChartConfig:true})
        const BackdropLoader = findByTestAttr(component, "chart-config")
        expect(BackdropLoader).toHaveLength(1)
    })
    it("should render BackdropLoader when redeployingHelmEnv is true ", () =>{
        component.setProps({redeployingHelmEnv:true})
        const BackdropLoader = findByTestAttr(component, "helmEnv")
        expect(BackdropLoader).toHaveLength(1)
    })

    describe("test useEffect", () => {
        beforeEach(() => {
          component = setupMount();
        });
    
        it("when there is chart_id of appDetails, it should call getChartVersions", () => {
          expect(getChartVersions).toHaveBeenCalled();
        });
        it("on unmount, it should call clearChartVersionConfig", () => {
            component.unmount()
            expect(clearChartVersionConfig).toHaveBeenCalled();
        });

        it("if selectedVersion is not equal to 'Version', it should call getChartVersionConfig", () => {
            act(() =>{
                let wrapper = component.find(HelmEnvBasicFields)
                wrapper.props().versionChangeHandler({
                    target: {
                        value: "test"
                    }
                })
            })
            expect(getChartVersionConfig).toHaveBeenCalled()
          
        })

        it("should render HelmEnvBasicFields and call handleReleaseNameChange with empty value", () => {
            act(() =>{
                let wrapper = component.find(HelmEnvBasicFields)
                expect(wrapper.length).toBe(1)
                wrapper.props().handleReleaseNameChange({
                    target: {
                        value: ""
                    }
                })
            })
              
        })
        it("should render HelmEnvBasicFields and call handleReleaseNameChange with test value", () => {
            act(() =>{
                let wrapper = component.find(HelmEnvBasicFields)
                expect(wrapper.length).toBe(1)
                wrapper.props().handleReleaseNameChange({
                    target: {
                        value: "test"
                    }
                })
            })
              
        })
        it("should render HelmEnvBasicFields and call handleValuesChange", () => {
            act(() =>{
                let wrapper = component.find(HelmEnvBasicFields)
                expect(wrapper.length).toBe(1)
                wrapper.props().handleValuesChange()
            })     
        })
        it("should render HelmEnvBasicFields and call setValuesModifiedTrue", () => {
            act(() =>{
                let wrapper = component.find(HelmEnvBasicFields)
                expect(wrapper.length).toBe(1)
                wrapper.props().setValuesModifiedTrue()
            })     
        })
      });
})