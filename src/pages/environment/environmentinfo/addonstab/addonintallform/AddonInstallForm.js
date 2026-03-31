import React, { useState, useEffect } from "react";
import { makeStyles } from "@material-ui/core/styles";
import { connect } from "react-redux";
import { fetchPlugInVersionConfig } from "../../../redux/actions";
import { fetchPluginVersions } from "../../../../app/createapp/redux/actions";
import { fetchResources } from "../../../redux/actions";
import {
  Grid,
  FormControl,
  MenuItem,
  Select,
  InputAdornment,
  IconButton,
  FormControlLabel,
  Switch,
  InputLabel
} from "@material-ui/core";
import MuiTextField from "../../../../../components/textfield/MuiTextField";
import Visibility from "@material-ui/icons/Visibility";
import AddCircleIcon from "@material-ui/icons/AddCircle";
import RemoveCircleIcon from "@material-ui/icons/RemoveCircle";
import VisibilityOff from "@material-ui/icons/VisibilityOff";
import { coreConversion, spaceConversion } from "../../../../../helpers/utils";
const useStyles = () => ({
  gridItem: {
    minWidth: 350,
  },
  actions: {
    display: "flex",
    justifyContent: "center",
    marginTop: 20,
  },
  topmargin: {
    marginTop: 15,
  },
  grid: {
    marginTop: 20,
  },
  left: {
    textAlign: "left",
  },
  disableCard: {
    backgroundColor: "lightgray",
  },
  noCursor: { cursor: "not-allowed" },
  formControl: {
    minWidth: "90%",
  },
});

function AddonInstallForm(props) {
  const [selectedVersion, setSelectedVersion] = useState("Version");
  const [selectedResource, setSelectedResource] = useState(0);
  const [currentRes, setCurrentRes] = useState(null);
  const [replicas, setReplicas] = useState(1);
  const [supportReplica, setSupportReplica] = useState(false);
  const [error, setError] = useState({});
  const [generalsformFields, setGeneralsformFields] = useState([]);
  const [generalsdbFields, setGeneralsdbFields] = useState([]);
  const [generalsRootFields, setGeneralsRootFields] = useState([]);
  const [generalsFormData, setgeneralsFormData] = useState({});
  const [formErrors, setFormErrors] = useState({});
  const [helperText, setHelperText] = useState({});
  const [modifyVariables, setModifyVariables] = useState({});

  const classes = makeStyles(useStyles);

  const getDefaultResource = () => {
    if (props.envAddon) {
      return props.envAddon.resource;
    }
    if (props.resourcesList?.length > 0) {
      const min_cpu = props.addon?.min_cpu;
      const min_memory = props.addon?.min_memory;

      const defaultRes = props.resourcesList.find((res) => {
        return res.memory >= min_memory && res.cores >= min_cpu;
      });
      if (defaultRes) return defaultRes;
      else return { id: 0, cores: 0, memory: 0 };
    } else return { id: 0, cores: 0, memory: 0 };
  };

  useEffect(() => {
    props.fetchPluginVersions(props.addonId);
    return () => {};
  }, [props.addonId]);

  useEffect(() => {
    props.fetchResources();
    setSelectedResource(getDefaultResource().id);
    const _formErrors = formErrors;
    setFormErrors(_formErrors);
    return () => {};
  }, []);

  useEffect(() => {
    if (props.versionsList?.id) {
      props.fetchPlugInVersionConfig(props.versionsList?.id);
    }
    return () => {};
  }, [props.versionsList]);

  useEffect(() => {
    var _generalsformFields = [];
    var _generalsdbFields = [];
    var _generalsRootFields = [];
    var generalsdbType = "";
    if (props?.pluginVersionConfig?.properties) {
      const properties = props.pluginVersionConfig.properties;
      const objectKeys = Object.keys(properties);
      objectKeys.map(function (key) {
        if (properties[key]?.type === "object") {
          generalsdbType = key;
          var dbProps = properties[key].properties;
          if (dbProps?.host?.properties) {
            const oKeys = Object.keys(dbProps.host.properties);
            oKeys.map(function (ikey) {
              _generalsdbFields.push({
                key: ikey,
                title: dbProps.host.properties[ikey].title,
                description: dbProps.host.properties[ikey].description,
                validation: dbProps.host.properties[ikey].validation,
                defaultValue: dbProps.host.properties[ikey].value,
                isProtected: Boolean(dbProps.host.properties[ikey].hidden),
                isShowPassword: false,
              });
            });
          } else if (generalsdbType === "db" && dbProps) {
            const oKeys = Object.keys(dbProps);
            oKeys.map(function (ikey) {
              _generalsdbFields.push({
                key: ikey,
                title: dbProps[ikey].title,
                description: dbProps[ikey].description,
                validation: dbProps[ikey].validation,
                defaultValue: dbProps[ikey].value,
                isProtected: Boolean(dbProps[ikey].hidden),
                isShowPassword: false,
              });
            });
          }
          else if (generalsdbType === "root" && dbProps) {
            const oKeys = Object.keys(dbProps);
            oKeys.map(function (ikey) {
              _generalsRootFields.push({
                key: generalsdbType + "_" + ikey,
                title: dbProps[ikey].title,
                description: dbProps[ikey].description,
                validation: dbProps[ikey].validation,
                defaultValue: dbProps[ikey].value,
                isProtected: Boolean(dbProps[ikey].hidden),
                isShowPassword: false,
              });
            });
          }
        } else {
          _generalsformFields.push({
            key: key,
            title: properties[key].title,
            description: properties[key].description,
            validation: properties[key].validation,
            isProtected: Boolean(properties[key].hidden),
            isShowPassword: false,
            defaultValue: properties[key].value,
          });
        }
      });
      setGeneralsformFields(_generalsformFields);
      setGeneralsdbFields(_generalsdbFields);
      setGeneralsRootFields(_generalsRootFields);
    }

    return () => {};
  }, [props.pluginVersionConfig]);

  const { versionsList } = props;

  const versionChangeHandler = (e) => {
    if (e.target.value === "Version" || e.target.value === "") {
      setError({
        ...error,
        version: true,
      });
      setHelperText({
        ...helperText,
        version: "Invalid Version",
      });
    } else {
      setError({
        ...error,
        version: false,
      });
      setHelperText({
        ...helperText,
        version: "",
      });
    }
    setSelectedVersion(e.target.value);
  };

  const resourceChangeHandler = (e) => {
    setSelectedResource(e.target.value);
  };

  const handletextFeildsOnChange = (e, validation) => {

    if (validation) {
      formErrors[e.target.name] = new RegExp(validation).test(e.target.value)
        ? ""
        : "Invalid value";
    }

    setgeneralsFormData({
      ...generalsFormData,
      [e.target.name]: e.target.value,
    });
  };

  const handleContinue = () => {
    let _newGeneralsFormData = {};
    if (!props.envAddon) {
      const generalFormKeys = Object.keys(generalsFormData);
      let db_var = {};
      let root_vars = {};
      let touched_vars = [];
      let touched_db_keys = [];
      let touched_root_keys = [];
      generalFormKeys.forEach((f) => {
        const found = generalsdbFields.find((item) => {
          if (f === item.key) {
            return true;
          }
        });
        if (found) {
          touched_db_keys.push(f);
          db_var[f] =
            generalsFormData[f]?.trim().length > 0
              ? generalsFormData[f]
              : found.defaultValue;
        } else {
          const root_found = generalsRootFields.find((item) => {
            return f === item.key;
          });
          if (root_found) {
            const _root_key = f?.slice(5);
            touched_root_keys.push(f);
            root_vars[_root_key] =
              generalsFormData[f]?.trim().length > 0
                ? generalsFormData[f]
                : root_found.defaultValue;
          } else {
            touched_vars.push(f);
            _newGeneralsFormData[f] =
              generalsFormData[f]?.trim().length > 0
                ? generalsFormData[f]
                : generalsformFields[f].defaultValue;
          }
        }
      });
      generalsformFields.forEach((f) => {
        if (!touched_vars.includes(f.key)) {
          _newGeneralsFormData[f.key] = f.defaultValue;
        }
      });

      generalsdbFields.forEach((db) => {
        if (!touched_db_keys.includes(db.key)) {
          db_var[db.key] = db.defaultValue;
        }
      });
      generalsRootFields.forEach((root) => {
        if (!touched_root_keys.includes(root.key)) {
          const _root_key = root.key?.slice(5);
          root_vars[_root_key] = root.defaultValue;
        }
      });
      if (JSON.stringify(db_var) !== JSON.stringify({})) {
        if (props.addon?.id === 72) {
          _newGeneralsFormData.db = {
            ...db_var,
          };
        } else {
          _newGeneralsFormData.db = {
            host: {
              ...db_var,
            },
          };
        }
      }
      if (JSON.stringify(root_vars) !== JSON.stringify({})) {
        _newGeneralsFormData.root = {
          ...root_vars,
        };
      }
    } else {
      const modVars = {};
      let db = {};
      Object.keys(modifyVariables).forEach((key) => {
        if (key.substring(0, 3) === "db_") {
          let _key = key.slice(3);
          let val = modifyVariables[key];
          db = { ...db, [_key]: val };
        } else if (key.substring(0, 5) === "root_") {
          let _key = key.slice(5);
          let val = modifyVariables[key];
          modVars.root = { [_key]: val };
        } else {
          modVars[key] = modifyVariables[key];
        }
      });
      if (
        props.envAddon?.version?.info &&
        props.envAddon?.version?.info[0]?.name === "mysql"
      ) {
        modVars.db = { ...db };
      } else if (
        props.envAddon?.version?.info &&
        props.envAddon?.version?.info[0]?.name === "phpmyadmin"
      ) {
        modVars.db = { host: db };
      }
      _newGeneralsFormData = modVars;
    }

    const version =
      props.versionsList?.versions &&
      props.versionsList.versions[0]?.versions.find((v) => {
        return v.name === selectedVersion;
      });


    const payload = {
      variables: _newGeneralsFormData,
      version,
      resource_id: selectedResource,
      replicas: replicas,
    };

    let finalError = false || selectedVersion === "Version";
    const ek = Object.keys(formErrors);
    const err = Object.keys(error);
    ek.map((e) => {
      if (formErrors[e]?.trim()?.length > 0) {
        finalError = true;
      }
    });
    err.map((key) => {
      if (error[key]) {
        finalError = true;
      }
    });
    props.handleContinue(payload, finalError);
  };

  useEffect(() => {
    handleContinue();
    return () => {};
  }, [
    generalsFormData,
    formErrors,
    selectedVersion,
    selectedResource,
    error,
    supportReplica,
    modifyVariables,
  ]);

  useEffect(() => {
    const { envAddon } = props;
    if (envAddon) {
      setReplicas(envAddon.replicas);
      setSelectedResource(envAddon.resource_id);
      setSelectedVersion(envAddon.version?.name);
      let varKeys = envAddon.variables ? Object.keys(envAddon.variables) : [];
      let modVars = {};
      varKeys.forEach((key) => {
        if (
          key !== "db" &&
          key !== "root" &&
          typeof envAddon.variables[key] !== "object"
        ) {
          modVars[key] = envAddon.variables[key];
        } else {
          if (key === "db") {
            const db_vars =
              envAddon.variables[key]?.host ?? envAddon.variables[key];
            Object.keys(db_vars).forEach((k) => {
              const _key = "db_" + k;
              if (
                props.envAddon?.version?.info &&
                props.envAddon?.version?.info[0]?.name === "mysql"
              ) {
                modVars[_key] = envAddon.variables[key]?.[k];
              } else if (
                props.envAddon?.version?.info &&
                props.envAddon?.version?.info[0]?.name === "phpmyadmin"
              ) {
                modVars[_key] = envAddon.variables[key]?.host[k];
              }
            });
          } else if (key === "root") {
            const root_vars = envAddon.variables[key];
            Object.keys(root_vars).forEach((k) => {
              const _key = "root_" + k;
              modVars[_key] = envAddon.variables[key]?.[k];
            });
          }
        }
      });
      setModifyVariables(modVars);
      setSupportReplica(
        Boolean(props.addon?.service_detail?.service_type === "internal")
      );
    }
    return () => {};
  }, [props.envAddon]);

  const toggleEyeIcon = (index, source) => {
    let vars = source === 1 ? [...generalsformFields] : [...generalsdbFields];
    if (vars[index]) {
      vars[index].isShowPassword = !vars[index].isShowPassword;
    }
    if (source === 1) {
      setGeneralsformFields(vars);
    } else {
      setGeneralsdbFields(vars);
    }
  };
  const toggleRootEyeIcon = (index) => {
    const vars = [...generalsRootFields];
    if (vars[index]) {
      vars[index].isShowPassword = !vars[index].isShowPassword;
    }
    setGeneralsRootFields(vars);
  };

  const getResourceName = (id) => {
    const res = props.resourcesList?.find((r) => {
      return r.id === id;
    });
    return spaceConversion(res.memory) + " " + coreConversion(res.cores);
  };

  const resourceEnough = (res) => {
    return Boolean(
      res.memory >= props.addon?.min_memory && res.cores >= props.addon?.min_cpu
    );
  };

  const handleSupportReplica = (e) => {
    setSupportReplica(e.target.checked);
  };

  useEffect(() => {
    const res = props.resourcesList?.find((r) => {
      return r.id === selectedResource;
    });
    setCurrentRes(res);
  }, [selectedResource, props.resourcesList]);

  useEffect(() => {
    setSelectedResource(getDefaultResource().id);
  }, [props.addon, props.resourcesList]);

  useEffect(() => {
    if (
      replicas <= 0 ||
      replicas === "" ||
      currentRes?.memory < props.addon?.min_memory * replicas ||
      currentRes?.cores < props.addon?.min_cpu * replicas
    ) {
      setError({
        ...error,
        replicas: true,
      });
      setHelperText({
        ...helperText,
        replicas: "Invalid replicas",
      });
    } else {
      setError({
        ...error,
        replicas: false,
      });
      setHelperText({
        ...helperText,
        replicas: "",
      });
    }
  }, [replicas, currentRes, supportReplica]);

  const handleReplicaChange = (e) => {
    console.log(parseInt(e.target.value));
    if (!(parseInt(e.target.value) < 0)) {
      setReplicas(e.target.value);
    }
  };

  const handleVariableEdit = (e) => {
    setModifyVariables({
      ...modifyVariables,
      [e.target.name]: e.target.value,
    });
  };  

  const increaseReplica = () => {
    setReplicas(parseInt(replicas) + 1);
  };

  const decreaseReplica = () => {
    if (parseInt(replicas) > 0) {
      setReplicas(parseInt(replicas) - 1);
    }
  };

  return (
      <Grid>
          <Grid container spacing={2}>
              <Grid item md={6}>
                  <FormControl className="w-100" variant="outlined">
                      <InputLabel htmlFor="outlined-version-native-simple">
                          Version
                      </InputLabel>
                      <Select
                        variant="outlined"
                        label="version"
                        value={selectedVersion}
                        gutterButtom
                        onChange={versionChangeHandler}
                        inputProps={{
                name: "Version",
                id: "outlined-version-native-simple",
              }}
                        MenuProps={{
                          disableScrollLock: true,
                getContentAnchorEl: null,
                anchorOrigin: {
                  vertical: "bottom",
                  horizontal: "left",
                },
              }}
                        error={error.version}
                        helperText={helperText.version}
                      >
                          {/* {!versionsList ||
              !versionsList.versions ||
              (versionsList.versions.length === 0 && ( */}

                          <MenuItem value={"Version"}>{"Select Version"}</MenuItem>
                          {versionsList.versions &&
                versionsList.versions[0] &&
                versionsList.versions[0].versions &&
                versionsList.versions[0].versions.map((versionDetails, ind) => (
                    <MenuItem value={versionDetails.name} key={ ind }>
                        {versionDetails.name}
                    </MenuItem>
                ))}
                      </Select>
                  </FormControl>
              </Grid>
              <Grid item md={6}>
                  <FormControl className="w-100" variant="outlined">
                      <InputLabel htmlFor="outlined-resource-native-simple">
                          Resources
                      </InputLabel>
                      <Select
                        variant="outlined"
                        label="Resource"
                        value={selectedResource}
                        gutterButtom
                        onChange={resourceChangeHandler}
                        inputProps={{
                name: "Resource",
                id: "outlined-resource-native-simple",
              }}
                        MenuProps={{
                          disableScrollLock: true,
                getContentAnchorEl: null,
                anchorOrigin: {
                  vertical: "bottom",
                  horizontal: "left",
                },
              }}
                      >
                          {/* {!versionsList ||
              !versionsList.versions ||
              (versionsList.versions.length === 0 && ( */}
                          {props.resourcesList?.map((res, _ind) => (
                              <MenuItem disabled={!resourceEnough(res)} value={res.id} key={_ind}>
                                  {getResourceName(res.id)}
                              </MenuItem>
              ))}
                      </Select>
                  </FormControl>
              </Grid>
          </Grid>
          {props.addon?.service_detail?.service_type === "internal" && false && (
          <Grid container spacing={2}>
              <Grid item>
                  <FormControlLabel
                    control={
                        <Switch
                          name="active"
                          color="primary"
                          checked={supportReplica}
                          onChange={handleSupportReplica}
                        />
              }
                    label="Replication"
                  />
              </Grid>
          </Grid>
      )}
          {props.addon?.id === 53 && (
          <Grid container spacing={2}>
              <Grid item md="4">
                  <label>No of replica</label>
              </Grid>

              <Grid item md="6">
                  <Grid container spacing={3}>
                      <Grid item md={3} xs={3}>
                          <IconButton>
                              <RemoveCircleIcon color="primary" onClick={decreaseReplica} />
                          </IconButton>
                      </Grid>
                      <Grid item md={6} xs={6}>
                          <MuiTextField
                            name={replicas}
                            onChange={(e) => handleReplicaChange(e)}
                            value={replicas}
                            helperText={helperText.replicas}
                            error={error.replicas}
                            type="number"
                          />
                      </Grid>
                      <Grid item md={3} xs={3}>
                          <IconButton>
                              <AddCircleIcon color="primary" onClick={increaseReplica} />
                          </IconButton>
                      </Grid>
                  </Grid>
              </Grid>
          </Grid>
      )}

          {!props.envAddon ? (
              <Grid container spacing={2}>
                  {generalsformFields?.length > 0 &&
            generalsformFields.map((item, index) => (
                <Grid
                  key={index}
                  item
                  className={classes.gridItem}
                  md={6}
                  xs={12}
                >
                    <MuiTextField
                      name={item.key}
                      label={item.title}
                      onChange={(e) => handletextFeildsOnChange(e, item.validation)}
                      value={generalsFormData[item.key] ?? ""}
                      helperText={item.description}
                      error={formErrors[item.key]}
                      type={
                    item.isProtected
                      ? item.isShowPassword
                        ? "text"
                        : "password"
                      : "text"
                  }
                      InputProps={{
                    endAdornment: item.isProtected && (
                    <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={() => this.toggleEyeIcon(index, 1)}
                          edge="end"
                        >
                            {item.isShowPassword ? (
                                <Visibility />
                          ) : (
                              <VisibilityOff />
                          )}
                        </IconButton>
                    </InputAdornment>
                    ),
                  }}
                    />
                </Grid>
            ))}
                  {/* {generalsdbType && (
            <Grid item className={classes.gridItem} md={12} xs={12}>
              {" "}
              {generalsdbType}{" "}
            </Grid>
          )} */}
                  {generalsdbFields?.length > 0 &&
            generalsdbFields.map((item, index) => (
                <Grid
                  key={index}
                  item
                  className={classes.gridItem}
                  md={6}
                  xs={12}
                >
                    <MuiTextField
                      name={item.key}
                      label={item.title}
                      onChange={(e) => handletextFeildsOnChange(e, item.validation)}
                      value={
                    generalsFormData[item.key]
                      ? generalsFormData[item.key]
                      : generalsdbFields[item.key]?.defaultValue ?? ""
                  }
                      helperText={item.description}
                      error={formErrors[item.key]}
                      type={
                    item.isProtected
                      ? item.isShowPassword
                        ? "text"
                        : "password"
                      : "text"
                  }
                      InputProps={{
                    endAdornment: item.isProtected && (
                    <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={() => toggleEyeIcon(index, 2)}
                          edge="end"
                        >
                            {item.isShowPassword ? (
                                <Visibility />
                          ) : (
                              <VisibilityOff />
                          )}
                        </IconButton>
                    </InputAdornment>
                    ),
                  }}
                    />
                </Grid>
            ))}
                  {generalsRootFields?.length > 0 &&
            generalsRootFields.map((item, index) => (
                <Grid
                  key={index}
                  item
                  className={classes.gridItem}
                  md={6}
                  xs={12}
                >
                    <MuiTextField
                      name={item.key}
                      label={item.title}
                      onChange={(e) => handletextFeildsOnChange(e, item.validation)}
                      value={
                    generalsFormData[item.key]
                      ? generalsFormData[item.key]
                      : generalsdbFields[item.key]?.defaultValue ?? ""
                  }
                      helperText={item.description}
                      error={formErrors[item.key]}
                      type={
                    item.isProtected
                      ? item.isShowPassword
                        ? "text"
                        : "password"
                      : "text"
                  }
                      InputProps={{
                    endAdornment: item.isProtected && (
                    <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={() => toggleRootEyeIcon(index, 2)}
                          edge="end"
                        >
                            {item.isShowPassword ? (
                                <Visibility />
                          ) : (
                              <VisibilityOff />
                          )}
                        </IconButton>
                    </InputAdornment>
                    ),
                  }}
                    />
                </Grid>
            ))}
              </Grid>
      ) : (
          <Grid container spacing={2}>
              {Object.keys(modifyVariables)
            ?.filter((k) => typeof modifyVariables[k] !== "object")
            .map((v, index) => (
                <Grid
                  key={index}
                  item
                  className={classes.gridItem}
                  md={6}
                  xs={12}
                >
                    <MuiTextField
                      name={v}
                      label={v}
                      onChange={(e) => handleVariableEdit(e)}
                      value={modifyVariables[v]}
                    />
                </Grid>
            ))}
          </Grid>
      )}
      </Grid>
  );
}

const mapDispatchtoProps = (dispatch) => {
  return {
    fetchPlugInVersionConfig: (id) => dispatch(fetchPlugInVersionConfig(id)),
    fetchPluginVersions: (id) => dispatch(fetchPluginVersions(id)),
    fetchResources: () => dispatch(fetchResources()),
  };
};

const mapStateToProps = (state) => {
  return {
    pluginVersionConfig: state.EnvironmentReducer.pluginVersionConfig,
    versionsList: state.CreateAppReducer.versionsList,
    resourcesList: state.EnvironmentReducer.resourcesList,
  };
};
export default connect(mapStateToProps, mapDispatchtoProps)(AddonInstallForm);
