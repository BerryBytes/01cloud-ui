import React from "react";
import { useEffect, useState } from "react";
import { connect } from "react-redux";
import {
    Grid,
    Button,
} from "@material-ui/core";
import { useTranslation } from "react-i18next";
import {
    clearChartVersionConfig,
    getChartVersions,
    getChartVersionConfig,
    createHelmEnvironment,
} from "../../pages/helmenvironment/redux/actions";
import BackdropLoader from "../loader/BackdropLoader";
import HelmEnvBasicFields from "./HelmEnvBasicFields";

export function DeploymentForm(props) {
    const [releaseName, setReleaseName] = useState("");
    const [releaseNameErrorMessage, setReleaseNameErrorMessage] = useState("");
    const [selectedVersion, setSelectedVersion] = useState("Version");
    const [appValues, setAppValues] = useState("");
    const [valuesModified, setValuesModified] = useState(false);
    const [selected, setSelected] = useState({});
    const [t] = useTranslation();
    
    useEffect(() => {
        if (props.appDetails?.chart_id) {
            props.getChartVersions(props.appDetails.chart_id);
        }
        return () => {
            props.clearChartVersionConfig();
        };
    }, [props.appDetails]);

    useEffect(() => {
        if (props.chartConfig) {
            try {
                setSelected({
                    values: props.chartConfig.values,
                    schema: JSON.parse(props.chartConfig.schema),
                });
            } catch (e) {
                setSelected({
                    ...selected,
                    values: props.chartConfig.values,
                });
            }
            setAppValues(props.chartConfig?.values);
        }
    }, [props.chartConfig]);


    useEffect(() => {
        if (!selectedVersion || selectedVersion !== "Version") {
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

    const createEnvironment = () => {
        const payload = {
            name: releaseName,
            chart_version_id: selectedVersion,
            application_id: props.appDetails?.id,
            values: appValues,
        };
        props.createHelmEnvironment(payload, props.history);
    };

    const isErrors = () => {
        if (releaseName.trim().length === 0) {
            return true;
        }
        if (!selectedVersion || selectedVersion === "Version") {
            return true;
        }
        return false;
    };




    return (
        <section data-test="main-container">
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
                    deploymentEvent={"install"}
                    handleValuesChange={handleValuesChange}
                />
                <Grid item xs={12} className="alignCenter">
                    <Button
                        data-test="create-env-button"
                        variant="contained"
                        color="primary"
                        onClick={() => createEnvironment()}
                        disabled={isErrors()}
                    >
                        {t("Environment.CreateAppMaster.createEnv")}
                    </Button>
                </Grid>
            </Grid>

            {props.fetchingChartVersions && (
                <BackdropLoader message="Fetching chart Versions" data-test="chart-Version" />
            )}
            {props.fetchingChartConfig && (
                <BackdropLoader message="Fetching chart Version Config" data-test="chart-config" />
            )}
            {props.creatingHelmEnv && (
                <BackdropLoader message="Initializing environment creation" data-test="helmEnv"/>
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
    creatingHelmEnv: state.HelmEnvironmentReducer.creatingHelmEnv,
});

/* istanbul ignore next */
const mapDispatchToProps = (dispatch) => ({
    getChartVersions: (id) => dispatch(getChartVersions(id)),
    getChartVersionConfig: (version) => dispatch(getChartVersionConfig(version)),
    clearChartVersionConfig: (version) =>
        dispatch(clearChartVersionConfig(version)),
    createHelmEnvironment: (payload, history) =>
        dispatch(createHelmEnvironment(payload, history)),
});

export default connect(mapStateToProps, mapDispatchToProps)(DeploymentForm);
