import React from "react";
import { useEffect, useState } from "react";
import { connect } from "react-redux";
import ArrowBackIcon from "@material-ui/icons/ArrowBack";
import {
    Grid,
    Button,
    ButtonBase
} from "@material-ui/core";
import YAML from "yaml";
import * as jsonpatch from "fast-json-patch";
import { useTranslation } from "react-i18next";
import {
    clearChartVersionConfig,
    getChartVersions,
    getChartVersionConfig,
    redeployHelmEnvironment,
} from "../../pages/helmenvironment/redux/actions";
import BackdropLoader from "../loader/BackdropLoader";
import { deleteValue, setValue } from "./SchemaUtils";
import HelmEnvBasicFields from "./HelmEnvBasicFields";

function applyModifications(mods, values) {
    if (mods.length) {
        mods.forEach(modification => {
            if (modification.op === "remove") {
                values = deleteValue(values, modification.path);
            } else {
                const value = modification.value;
                values = setValue(values, modification.path, value);
            }
        });
    }
    return values;
}

export function UpgradeForm(props) {
    const [releaseName, setReleaseName] = useState("");
    const [releaseNameErrorMessage, setReleaseNameErrorMessage] = useState("");
    const [selectedVersion, setSelectedVersion] = useState("Version");
    const [appValues, setAppValues] = useState(props.appCurrentValues || "");
    const [selected, setSelected] = useState({});
    const [valuesModified, setValuesModified] = useState(false);
    const [modifications, setModifications] = useState();
    const [deployedValues, setDeployedValues] = useState("");
    const [t] = useTranslation();

    const { environmentDetails, chartConfig, appCurrentValues } = props

    useEffect(() => {
        if (props.appDetails?.chart_id) {
            props.getChartVersions(props.appDetails.chart_id);
        }
        return () => {
            props.clearChartVersionConfig();
        };
    }, [props.appDetails]);

    useEffect(() => {
        if (chartConfig) {
            try {
                setSelected({
                    ...chartConfig,
                    schema: JSON.parse(chartConfig.schema),
                });
            } catch (e) {
                setSelected({
                    ...selected,
                    values: chartConfig.values,
                });
            }
        }
    }, [chartConfig]);

    useEffect(() => {
        if (deployedValues) {
            setSelected({
                ...selected,
                values: deployedValues,
            });
        }
    }, [deployedValues]);

    useEffect(() => {
        if (environmentDetails) {
            setReleaseName(environmentDetails.name)
            setSelectedVersion(environmentDetails?.chart_version_id)
            setAppValues(environmentDetails.values)
        }
    }, [environmentDetails])

    useEffect(() => {
        if (chartConfig?.values && !modifications) {
            const defaultValuesObj = YAML.parse(chartConfig.values);
            const deployedValuesObj = YAML.parse(appCurrentValues || "");
            const newModifications = jsonpatch.compare(defaultValuesObj, deployedValuesObj);
            const values = applyModifications(newModifications, chartConfig.values);
            setModifications(newModifications);
            setAppValues(values);
        }
    }, [chartConfig?.values, appCurrentValues, modifications]);

    useEffect(() => {
        if (chartConfig?.values) {
            const values = applyModifications(modifications || [], chartConfig.values);
            setDeployedValues(values);
        }
    }, [chartConfig?.values, modifications]);

    useEffect(() => {
        if (!valuesModified && selected.values) {
            const newAppValues = modifications?.length
                ? applyModifications(modifications, selected.values)
                : selected.values;
            setAppValues(newAppValues);
        }
    }, [selected.values, modifications, valuesModified]);


    useEffect(() => {
        if (selectedVersion && selectedVersion !== "Version") {
            props.getChartVersionConfig(selectedVersion);
        }
    }, [selectedVersion]);


    useEffect(() => {
        if (!valuesModified) {
            setAppValues(selected.values || "");
        }
    }, [selected.values, valuesModified]);


    const handleValuesChange = (value) => {
        setAppValues(value);
    };

    const setValuesModifiedTrue = () => {
        setValuesModified(true);
    };

    const handleReleaseNameChange = (e) => {
        setReleaseName(e.target.value);
        if (e.target?.value?.trim().length === 0) {
            setReleaseNameErrorMessage("Name can't be empty");
        } else {
            setReleaseNameErrorMessage("");
        }
    };

    const versionChangeHandler = (e) => {
        setSelectedVersion(e.target.value);
    };

    const redeployEnvironment = () => {
        const payload = {
            name: releaseName,
            chart_version_id: selectedVersion,
            application_id: props.appDetails.id,
            values: appValues,
        };
        props.redeployHelmEnvironment(props.environmentDetails?.id, payload, props.history);
    };

    const isErrors = () => {
        if (releaseName?.trim()?.length === 0) {
            return true;
        }
        if (!selectedVersion || selectedVersion === "Version") {
            return true;
        }
        return false;
    };

    const tabChanger = () => {
        props.history.goBack();
    }

    return (
        <section data-test="main-container">
            <ButtonBase
                onClick={tabChanger}
                style={{ color: "#357dfd", marginBottom: 20 }}
                data-test="backButton"
            >
                <ArrowBackIcon fontSize="small" />
                <span className="jobNav"> {t("HelmEnvironment.back")}</span>
            </ButtonBase>
            
            <Grid
                container
                spacing={2}
                direction="column"
                className="m-t-20"
            >
                <HelmEnvBasicFields
                    releaseName={releaseName}
                    releaseNameErrorMessage={releaseNameErrorMessage}
                    handleReleaseNameChange={handleReleaseNameChange}
                    appDetails={props.appDetails}
                    versionChangeHandler={versionChangeHandler}
                    selectedVersion={selectedVersion}
                    selected={selected}
                    chartVersions={props.chartVersions}
                    appValues={appValues}
                    setValuesModifiedTrue={setValuesModifiedTrue}
                    deploymentEvent={"upgrade"}
                    handleValuesChange={handleValuesChange}
                    deployedValues={deployedValues}
                />
                
                <Grid item xs={12} className="alignCenter">
                    <Button
                        data-test="upgrade-env-button"
                        variant="contained"
                        color="primary"
                        onClick={() => redeployEnvironment()}
                        disabled={isErrors()}
                    >
                          {t("HelmEnvironment.redeployEnv")}
                    </Button>
                </Grid>
            </Grid>

            {props.fetchingChartVersions && (
                <BackdropLoader message="Fetching chart Versions" data-test="chart-Version"/>
            )}
            {props.fetchingChartConfig && (
                <BackdropLoader message="Fetching chart Version Config" data-test="chart-config" />
            )}
            {props.redeployingHelmEnv && (
                <BackdropLoader message="Redeploying environment." data-test="helmEnv" />
            )}
        </section>
    );
}

/* istanbul ignore next */
const mapStateToProps = (state) => ({
    chartVersions: state.HelmEnvironmentReducer.chartVersions,
    chartVersionValues: state.HelmEnvironmentReducer.chartVersionValues,
    chartVersionSchema: state.HelmEnvironmentReducer.chartVersionSchema,
    chartConfig: state.HelmEnvironmentReducer.chartConfig,
    fetchingChartVersions: state.HelmEnvironmentReducer.fetchingChartVersions,
    fetchingChartConfig: state.HelmEnvironmentReducer.fetchingChartConfig,
    redeployingHelmEnv: state.HelmEnvironmentReducer.redeployingHelmEnv,
});

/* istanbul ignore next */
const mapDispatchToProps = (dispatch) => ({
    getChartVersions: (id) => dispatch(getChartVersions(id)),
    getChartVersionConfig: (version) => dispatch(getChartVersionConfig(version)),
    clearChartVersionConfig: (version) =>
        dispatch(clearChartVersionConfig(version)),
    redeployHelmEnvironment: (id, payload, history) =>
        dispatch(redeployHelmEnvironment(id, payload, history)),
});

export default connect(mapStateToProps, mapDispatchToProps)(UpgradeForm);
