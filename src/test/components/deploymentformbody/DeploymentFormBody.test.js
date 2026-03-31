import { configure, mount, shallow } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
import React from "react";
import AdvancedDeploymentForm from "../../../components/deploymentformbody/AdvancedDeploymentForm";
import BasicDeploymentForm from "../../../components/deploymentformbody/BasicDeploymentForm";
import { DeploymentFormBody } from "../../../components/deploymentformbody/DeploymentFormBody";
import { findByTestAttr } from "../../../helpers/utils";
import { act } from "@testing-library/react";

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
const selected = {
    schema: {
        "$schema": "http://json-schema.org/schema#",
        "type": "object",
        "properties": {
            "wordpressUsername": {
                "type": "string",
                "title": "Username",
                "form": true
            },
            "wordpressPassword": {
                "type": "string",
                "title": "Password",
                "form": true,
                "description": "Defaults to a random 10-character alphanumeric string if not set"
            },
            "wordpressEmail": {
                "type": "string",
                "title": "Admin email",
                "form": true
            },
            "wordpressBlogName": {
                "type": "string",
                "title": "Blog Name",
                "form": true
            },
            "persistence": {
                "type": "object",
                "properties": {
                    "size": {
                        "type": "string",
                        "title": "Persistent Volume Size",
                        "form": true,
                        "render": "slider",
                        "sliderMin": 1,
                        "sliderMax": 100,
                        "sliderUnit": "Gi"
                    }
                }
            },
            "mariadb": {
                "type": "object",
                "title": "MariaDB Details",
                "form": true,
                "properties": {
                    "enabled": {
                        "type": "boolean",
                        "title": "Use a new MariaDB database hosted in the cluster",
                        "form": true,
                        "description": "Whether to deploy a mariadb server to satisfy the applications database requirements. To use an external database switch this off and configure the external database details"
                    },
                    "primary": {
                        "type": "object",
                        "properties": {
                            "persistence": {
                                "type": "object",
                                "properties": {
                                    "size": {
                                        "type": "string",
                                        "title": "Volume Size",
                                        "form": true,
                                        "hidden": {
                                            "value": false,
                                            "path": "mariadb/enabled"
                                        },
                                        "render": "slider",
                                        "sliderMin": 1,
                                        "sliderMax": 100,
                                        "sliderUnit": "Gi"
                                    }
                                }
                            }
                        }
                    }
                }
            },
            "externalDatabase": {
                "type": "object",
                "title": "External Database Details",
                "description": "If MariaDB is disabled. Use this section to specify the external database details",
                "form": true,
                "properties": {
                    "host": {
                        "type": "string",
                        "form": true,
                        "title": "Database Host",
                        "hidden": "mariadb/enabled"
                    },
                    "user": {
                        "type": "string",
                        "form": true,
                        "title": "Database Username",
                        "hidden": "mariadb/enabled"
                    },
                    "password": {
                        "type": "string",
                        "form": true,
                        "title": "Database Password",
                        "hidden": "mariadb/enabled"
                    },
                    "database": {
                        "type": "string",
                        "form": true,
                        "title": "Database Name",
                        "hidden": "mariadb/enabled"
                    },
                    "port": {
                        "type": "integer",
                        "form": true,
                        "title": "Database Port",
                        "hidden": "mariadb/enabled"
                    }
                }
            },
            "ingress": {
                "type": "object",
                "form": true,
                "title": "Ingress Configuration",
                "properties": {
                    "enabled": {
                        "type": "boolean",
                        "form": true,
                        "title": "Use a custom hostname",
                        "description": "Enable the ingress resource that allows you to access the WordPress installation."
                    },
                    "hostname": {
                        "type": "string",
                        "form": true,
                        "title": "Hostname",
                        "hidden": {
                            "value": false,
                            "path": "ingress/enabled"
                        }
                    },
                    "certManager": {
                        "type": "boolean",
                        "form": true,
                        "title": "Enable CertManager",
                        "description": "This will add the required annotation for CertManager to add certificates.",
                        "hidden": {
                            "value": false,
                            "path": "ingress/enabled"
                        }
                    },
                    "tls": {
                        "type": "boolean",
                        "form": true,
                        "title": "Create a TLS secret",
                        "hidden": {
                            "value": false,
                            "path": "ingress/enabled"
                        }
                    }
                }
            },
            "service": {
                "type": "object",
                "form": true,
                "title": "Service Configuration",
                "properties": {
                    "type": {
                        "type": "string",
                        "form": true,
                        "title": "Service Type",
                        "description": "Allowed values: \"ClusterIP\", \"NodePort\" and \"LoadBalancer\""
                    }
                }
            },
            "resources": {
                "type": "object",
                "title": "Required Resources",
                "description": "Configure resource requests",
                "form": true,
                "properties": {
                    "requests": {
                        "type": "object",
                        "properties": {
                            "memory": {
                                "type": "string",
                                "form": true,
                                "render": "slider",
                                "title": "Memory Request",
                                "sliderMin": 10,
                                "sliderMax": 2048,
                                "sliderUnit": "Mi"
                            },
                            "cpu": {
                                "type": "string",
                                "form": true,
                                "render": "slider",
                                "title": "CPU Request",
                                "sliderMin": 10,
                                "sliderMax": 2000,
                                "sliderUnit": "m"
                            }
                        }
                    }
                }
            },
            "volumePermissions": {
                "type": "object",
                "properties": {
                    "enabled": {
                        "type": "boolean",
                        "form": true,
                        "title": "Enable Init Containers",
                        "description": "Use an init container to set required folder permissions on the data volume before mounting it in the final destination"
                    }
                }
            },
            "metrics": {
                "type": "object",
                "properties": {
                    "enabled": {
                        "type": "boolean",
                        "title": "Enable Metrics",
                        "description": "Prometheus Exporter / Metrics",
                        "form": true
                    }
                }
            }
        }
    },
    values:`## @section Global parameters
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

    
    `
}

const setValues = jest.fn()
const setValuesModified = jest.fn()
const deploymentEvent = {}

const setup = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn() };
    let comp = shallow(<DeploymentFormBody {...initialProps} {...props} />);
    return comp;
};

const setupMount = (props = {}) => {
    const initialProps = { classes: {}, t: jest.fn() };
    return mount(<DeploymentFormBody {...initialProps} {...props} />);
};

describe("DeploymentFormBody", () => {
    let component

    beforeEach(() => {
        component = setup({
            deploymentEvent,
            selected,
            appValues,
            setValues,
            setValuesModified
        })
    })

    it("should render AdvancedDeploymentForm initially", () => {
        const wrapper = component.find(AdvancedDeploymentForm)
        expect(wrapper.length).toBe(1)
    })
    
    describe("handle mount",() =>{
        beforeEach(() => {
            component = setupMount({
                selected,
                appValues,
                setValuesModified,
                setValues
            })
        })
        it("should render BasicDeployment Form component", () => {
            const wrapper = component.find(BasicDeploymentForm)
            expect(wrapper.length).toBe(1)
            act(() =>{
               wrapper.props().handleBasicFormParamChange({path:"test-path"})({currentTarget:{type:"checkbox",checked:true}})
            })
        })
        it("should call handleChangeViewType and update viewType accordingly", () =>{
            const radioGroup= findByTestAttr(component, "view-type").first()
            act(() =>{
                radioGroup.props().onChange({target:{value:1}})
            })
        })

        it("should render BasicDeploymentForm  and call handleValuesChange  ", () =>{
            const wrapper = component.find(BasicDeploymentForm)
            expect(wrapper.length).toBe(1)
            wrapper.props().handleValuesChange()
        })
    })



})