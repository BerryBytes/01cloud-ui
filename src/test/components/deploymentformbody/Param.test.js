import Param from "../../../components/deploymentformbody/Param"
import { configure, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import { findByTestAttr } from "../../../helpers/utils"
import BooleanParam from "../../../components/deploymentformbody/BooleanParam";
import SliderParam from "../../../components/deploymentformbody/SliderParam";
import TextParam from "../../../components/deploymentformbody/TextParam";
import Subsection from "../../../components/deploymentformbody/Subsection";

configure({ adapter: new Adapter() });

const appValues=`## @section Global parameters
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
## NOTE: Must contain key 'wordpress-password'
## NOTE: When it's set, the 'wordpressPassword' parameter is ignored
## @section Other Parameters

## Wordpress Pod Disruption Budget configuration
## ref: https://kubernetes.io/docs/tasks/run-application/configure-pdb/
## @param pdb.create Enable a Pod Disruption Budget creation
## @param pdb.minAvailable Minimum number/percentage of pods that should remain scheduled
## @param pdb.maxUnavailable Maximum number/percentage of pods that may be made unavailable
##
pdb:
  create: false
  minAvailable: 1
  maxUnavailable: ""
## Wordpress Autoscaling configuration
## ref: https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/
## @param autoscaling.enabled Enable Horizontal POD autoscaling for WordPress
## @param autoscaling.minReplicas Minimum number of WordPress replicas
## @param autoscaling.maxReplicas Maximum number of WordPress replicas
## @param autoscaling.targetCPU Target CPU utilization percentage
## @param autoscaling.targetMemory Target Memory utilization percentage
##
autoscaling:
  enabled: false
  minReplicas: 1
  maxReplicas: 11
  targetCPU: 50
  targetMemory: 50

## @section Metrics Parameters

## Prometheus Exporter / Metrics configuration
##
metrics:
  ## @param metrics.enabled Start a sidecar prometheus exporter to expose metrics
  ##
  enabled: false
  ## Bitnami Apache Exporter image
  ## ref: https://hub.docker.com/r/bitnami/apache-exporter/tags/
  ## @param metrics.image.registry Apache Exporter image registry
  ## @param metrics.image.repository Apache Exporter image repository
  ## @param metrics.image.tag Apache Exporter image tag (immutable tags are recommended)
  ## @param metrics.image.pullPolicy Apache Exporter image pull policy
  ## @param metrics.image.pullSecrets Apache Exporter image pull secrets
  ##
  image:
    registry: docker.io
    repository: bitnami/apache-exporter
    tag: 0.10.0-debian-10-r32
    pullPolicy: IfNotPresent
    ## Optionally specify an array of imagePullSecrets.
    ## Secrets must be manually created in the namespace.
    ## ref: https://kubernetes.io/docs/tasks/configure-pod-container/pull-image-private-registry/
    ## e.g:
    ## pullSecrets:
    ##   - myRegistryKeySecretName
    ##
    pullSecrets: []
  ## Prometheus exporter container's resource requests and limits
  ## ref: http://kubernetes.io/docs/user-guide/compute-resources/
  ## @param metrics.resources.limits The resources limits for the Prometheus exporter container
  ## @param metrics.resources.requests The requested resources for the Prometheus exporter container
  ##
  resources:
    limits: {}
    requests: {}
  ## Prometheus exporter service parameters
  ##
  service:
    ## @param metrics.service.port Metrics service port
    ##
    port: 9117
    ## @param metrics.service.annotations [object] Additional custom annotations for Metrics service
    ##
    annotations:
      prometheus.io/scrape: "true"
      prometheus.io/port: "{{ .Values.metrics.service.port }}"
  ## Prometheus Service Monitor
  ## ref: https://github.com/coreos/prometheus-operator
  ##      https://github.com/coreos/prometheus-operator/blob/master/Documentation/api.md#endpoint
  ##
  serviceMonitor:
    ## @param metrics.serviceMonitor.enabled Create ServiceMonitor Resource for scraping metrics using PrometheusOperator
    ##
    enabled: false
    ## @param metrics.serviceMonitor.namespace The namespace in which the ServiceMonitor will be created
    ##
    namespace: ""
    ## @param metrics.serviceMonitor.interval The interval at which metrics should be scraped
    ##
    interval: 30s
    ## @param metrics.serviceMonitor.scrapeTimeout The timeout after which the scrape is ended
    ##
    scrapeTimeout: ""
    ## @param metrics.serviceMonitor.relabellings Metrics relabellings to add to the scrape endpoint
    ##
    relabellings: []
    ## @param metrics.serviceMonitor.honorLabels Labels to honor to add to the scrape endpoint
    ##
    honorLabels: false
    ## @param metrics.serviceMonitor.additionalLabels Additional custom labels for the ServiceMonitor
    ##
    additionalLabels: {}

## @section Database Parameters

## MariaDB chart configuration
## ref: https://github.com/bitnami/charts/blob/master/bitnami/mariadb/values.yaml
##
mariadb:
  ## @param mariadb.enabled Deploy a MariaDB server to satisfy the applications database requirements
  ## To use an external database set this to false and configure the 'externalDatabase.*' parameters
  ##
  enabled: true
  ## @param mariadb.architecture MariaDB architecture. Allowed values: 'standalone' or 'replication'
  ##
  architecture: standalone
  ## MariaDB Authentication parameters
  ## @param mariadb.auth.rootPassword MariaDB root password
  ## @param mariadb.auth.database MariaDB custom database
  ## @param mariadb.auth.username MariaDB custom user name
  ## @param mariadb.auth.password MariaDB custom user password
  ## ref: https://github.com/bitnami/bitnami-docker-mariadb#setting-the-root-password-on-first-run
  ##      https://github.com/bitnami/bitnami-docker-mariadb/blob/master/README.md#creating-a-database-on-first-run
  ##      https://github.com/bitnami/bitnami-docker-mariadb/blob/master/README.md#creating-a-database-user-on-first-run
  auth:
    rootPassword: ""
    database: bitnami_wordpress
    username: bn_wordpress
    password: ""
  ## MariaDB Primary configuration
  ##
  primary:
    ## MariaDB Primary Persistence parameters
    ## ref: http://kubernetes.io/docs/user-guide/persistent-volumes/
    ## @param mariadb.primary.persistence.enabled Enable persistence on MariaDB using PVC(s)
    ## @param mariadb.primary.persistence.storageClass Persistent Volume storage class
    ## @param mariadb.primary.persistence.accessModes [array] Persistent Volume access modes
    ## @param mariadb.primary.persistence.size Persistent Volume size
    ##
    persistence:
      enabled: true
      storageClass: ""
      accessModes:
        - ReadWriteOnce
      size: 8Gi
## External Database Configuration
## All of these values are only used if 'mariadb.enabled=false'
##
externalDatabase:
  ## @param externalDatabase.host External Database server host
  ##
  host: localhost
  ## @param externalDatabase.port External Database server port
  ##
  port: 3306
  ## @param externalDatabase.user External Database username
  ##
  user: bn_wordpress
  ## @param externalDatabase.password External Database user password
  ##
  password: ""
  ## @param externalDatabase.database External Database database name
  ##
  database: bitnami_wordpress
  ## @param externalDatabase.existingSecret The name of an existing secret with database credentials
  ## NOTE: Must contain key 'mariadb-password'
  ## NOTE: When it's set, the 'externalDatabase.password' parameter is ignored
  ##
  existingSecret: ""
## Memcached chart configuration
## ref: https://github.com/bitnami/charts/blob/master/bitnami/memcached/values.yaml
##
memcached:
  ## @param memcached.enabled Deploy a Memcached server for caching database queries
  ##
  enabled: false
  ## Service parameters
  ##
  service:
    ## @param memcached.service.port Memcached service port
    ##
    port: 11211
## External Memcached Configuration
## All of these values are only used if 'memcached.enabled=false'
##
externalCache:
  ## @param externalCache.host External cache server host
  ##
  host: localhost
  ## @param externalCache.port External cache server port
  ##
  port: 11211

`
const param = {
    path: "path",
    title: "title",
    hidden:"test",
}
const booleanparam = {
    ...param,
    path: "path",
    type: "boolean",
}
const sliderparam = {
    ...param,
    render: "slider",
    sliderMin: 1,
    sliderMax: 5,
    sliderStep: 1,
    sliderUnit: "MB"

}

const textareaparam = {
    ...param,
    render: "textArea",
}
const allParams = [{ path: "test-path", title: "title"}]
const id = 1
const handleBasicFormParamChange = jest.fn()
const handleValuesChange = jest.fn()
const deploymentEvent = {}
const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn() };
    let comp = shallow(<Param {...initialProps} {...props} />);
    return comp;
};

describe("Param", () => {
    let component
    beforeEach(() => {
        component = setup({
            appValues,
            param,
            allParams,
            id,
            handleBasicFormParamChange,
            handleValuesChange,
            deploymentEvent,
        })
    })

    it("should render param container and test for case operator and", () => {
        component.setProps({param: {...param, hidden:{conditions:[{value:"test-value", path:"test-path"}], operator:"and"}}})
        let wrapper = findByTestAttr(component, "param-container")
        expect(wrapper.length).toBe(1)

        component.setProps({param: {...param, hidden:{conditions:[]}}})
        wrapper = findByTestAttr(component, "param-container")
        expect(wrapper.length).toBe(1)
   })
    it("should render param container test for case operator or", () => {
        component.setProps({param: {...param, hidden:{conditions:[{value:"test-value", path:"test-path",event:null}], operator:"or"}}})
        const wrapper = findByTestAttr(component, "param-container")
        expect(wrapper.length).toBe(1)
    }) 

    it("should render param container test for case operator nor", () => {
        component.setProps({param: {...param, hidden:{conditions:[{value:"test-value", path:"test-path"}], operator:"nor"}}})
        const wrapper = findByTestAttr(component, "param-container")
        expect(wrapper.length).toBe(1)
    })

    describe("param type boolean", () => {
        beforeEach(() => {
            component.setProps({
                ...component.props(),
                param: booleanparam
            })
        })

        it("should render Boolean Param if param type boolean", () => {
            const wrapper = component.find(BooleanParam)
            expect(wrapper.length).toBe(1)
        })

        it("should render Boolean Param with correct param", () => {
            const wrapper = component.find(BooleanParam)
            expect(wrapper.props().label).toBe(param.title || param.path)
            expect(wrapper.props().id).toBe(id)
            expect(JSON.stringify(wrapper.props().param)).toBe(JSON.stringify(booleanparam))
        })
    })

    describe("param type slider", () => {
        beforeEach(() => {
            component.setProps({
                ...component.props(),
                param: sliderparam
            })
        })

        it("should render Slider Param if param type slider", () => {
            const wrapper = component.find(SliderParam)
            expect(wrapper.length).toBe(1)
        })

        it("should render Slider Param with correct param", () => {
            const wrapper = component.find(SliderParam)
            expect(wrapper.props().label).toBe(param.title || param.path)
            expect(wrapper.props().id).toBe(id)
            expect(wrapper.props().min).toBe(sliderparam.sliderMin)
            expect(wrapper.props().max).toBe(sliderparam.sliderMax)
            expect(wrapper.props().step).toBe(sliderparam.sliderStep)
            expect(wrapper.props().unit).toBe(sliderparam.sliderUnit)
            expect(JSON.stringify(wrapper.props().param)).toBe(JSON.stringify(sliderparam))
        })

        it("should render Slider Param with default param if not in param", () => {
            component = setup({
                param: {
                    ...param,
                    render: "slider"
                }
            })
            const wrapper = component.find(SliderParam)
            expect(wrapper.props().min).toBe(1)
            expect(wrapper.props().max).toBe(1000)
            expect(wrapper.props().step).toBe(1)
            expect(wrapper.props().unit).toBe("")
        })
    })

    describe("param type textArea", () => {
        beforeEach(() => {
            component.setProps({
                ...component.props(),
                param: textareaparam
            })
        })

        it("should render TextParam if param type textArea", () => {
            const wrapper = component.find(TextParam)
            expect(wrapper.length).toBe(1)
        })

        it("should render TextParam with correct param", () => {
            const wrapper = component.find(TextParam)
            expect(wrapper.props().label).toBe(param.title || param.path)
            expect(wrapper.props().id).toBe(id)
            expect(wrapper.props().inputType).toBe("textarea")
            expect(JSON.stringify(wrapper.props().param)).toBe(JSON.stringify(textareaparam))
        })
    })

    describe("param type object", () => {
        beforeEach(() => {
            component.setProps({
                ...component.props(),
                param: {
                    ...param,
                    type: "object"
                }
            })
        })

        it("should render Subsection", () => {
            const wrapper = component.find(Subsection)
            expect(wrapper.length).toBe(1)
        })
    })

    describe("param type integer", () => {
        beforeEach(() => {
            component.setProps({
                ...component.props(),
                param: {
                    ...param,
                    type: "integer"
                }
            })
        })

        it("should render TextParam with type number", () => {
            const wrapper = component.find(TextParam)
            expect(wrapper.length).toBe(1)
            expect(wrapper.props().inputType).toBe("number")
        })
    })

    describe("param type string", () => {
        beforeEach(() => {
            component.setProps({
                ...component.props(),
                param: {
                    ...param,
                    type: "string"
                }
            })
        })

        it("should pass inputType as string if render is not password", () => {
            const wrapper = component.find(TextParam)
            expect(wrapper.length).toBe(1)
            expect(wrapper.props().inputType).toBe("string")
        })

        it("should pass inputType as password if render is password", () => {
            component.setProps({
                ...component.props(),
                param: {
                    ...param,
                    type: "string",
                    render: "password"
                }
            })
            const wrapper = component.find(TextParam)
            expect(wrapper.length).toBe(1)
            expect(wrapper.props().inputType).toBe("password")
        })

        it("should pass inputType as password if label ", () => {
            component.setProps({
                ...component.props(),
                param: {
                    ...param,
                    type: "string",
                    title: "this is password",
                }
            })
            const wrapper = component.find(TextParam)
            expect(wrapper.length).toBe(1)
            expect(wrapper.props().inputType).toBe("password")
        })
    })
})