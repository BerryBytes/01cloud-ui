import React, { useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Tooltip,
  Button,
  IconButton,
  CardHeader,
  Divider,
} from "@material-ui/core";
import MultiValueChipInput from "../emailinput/MultiValueChipInput";
import AdjustIcon from "@material-ui/icons/Adjust";
import KeyValueRow from "../keyvaluerow/KeyValueRow";
import Skeleton from "react-loading-skeleton";
import { getDateInStandardFormat, getStatusColor } from "../../helpers/utils";
import { useTranslation } from "react-i18next";
import {
  Container,
  Pod,
  Labels,
  Annotations,
  Port,
} from "./../../models/Environment.model";
import EditIcon from "@material-ui/icons/Edit";
import ConfirmActionPopup from "../confirmactionpopup/ConfirmActionPopup";
import {
  updatePodLabels,
  clearUpdatePodLabels,
} from "../../pages/pods/redux/actions";
import { ConnectedProps, connect } from "react-redux";
import { Dispatch } from "redux";
import _ from 'lodash';
import palette from "../../theme/palette";
interface IlabelState extends Pick<Pod, "labels" | "annotations"> {
  match_labels: Pod["labels"];
}

const renderContainerLabels = (
  labels: Labels | Annotations | Port[],
  editModeEnabled?: boolean,
  labelType?: "labels" | "annotations" | "match_labels",
  updateLabelState?: (labelStateData: IlabelState) => void,
  labelState?: IlabelState
) => {
  let labelsStr;
  let labelsArr = [];

  const isTagDisabled = (tag: string): boolean => {
    if (!labelState) return false;

    const [tagKey] = tag.split(":");
    const match_lablelKeys = labelState.match_labels;
    if (!match_lablelKeys) return false;

    return !!match_lablelKeys[tagKey.trim() as keyof typeof labelType];
  };

  const handleValues = (values: string[]) => {
    if (
      !labelType ||
      !editModeEnabled ||
      !updateLabelState ||
      !labelType ||
      !labelState
    )
      return;

    let payloadObj: Pod["labels"] | Pod["annotations"] = {};
    values.forEach((label: string) => {
      let [tagKey, tagValue] = label.split(":");
      if (!tagKey || !tagValue) return;
      tagKey = tagKey.trim();
      tagValue = tagValue.trim();

      payloadObj[tagKey] = tagValue;
    });
    let labelStatekey = labelState[labelType as keyof typeof labelState];
    if (!labelStatekey) return;

    labelState[labelType as keyof typeof labelState] = payloadObj;

    updateLabelState(labelState);
  };

  if (Array.isArray(labels)) {
    labels.map((labelObj) => {
      labelsArr.push(`${labelObj.name}: ${labelObj.containerPort}`);
    });
  } else {
    for (const key in labels) {
      const value: string = labels[key as keyof typeof labels];
      labelsArr.push(`${key}: ${value}`);
    }
  }

  labelsStr = labelsArr.join(",");

  let tagsComponent;

  if (labelsStr?.length > 0 && !editModeEnabled) {
    tagsComponent = (
      <Grid container spacing={1}>
        {labelsStr?.split(",").map((_tag, ind) => (
          <Grid
            item
            key={ind}
            style={{ maxWidth: "100%" }}
            data-test="tags-item"
          >
            <Tooltip title={_tag}>
              <Chip
                label={_tag}
                size="small"
                style={{ maxWidth: "100%", backgroundColor: palette.white, border: `1px solid ${palette.background.primary}`,fontWeight :'700'}}
              />
            </Tooltip>
          </Grid>
        ))}
      </Grid>
    );
  } else if (labelsStr.length && editModeEnabled) {
    tagsComponent = (
      <MultiValueChipInput
        data-test="tags-input"
        values={labelsStr.split(",")}
        handleValues={handleValues}
        disableAction={isTagDisabled}
        disabled={labelType === "match_labels"}
      />
    );
  } else {
    tagsComponent = (
      <Typography
        color="textSecondary"
        component="em"
        data-test="no-cluster-labels"
      >
        N/A
      </Typography>
    );
  }
  return tagsComponent;
};

const getContainerStatus = (status: string) => {
  const statusColor = getStatusColor(status);
  return (
    <Typography variant="h4">
      <span>
        <Tooltip title="Contianer Status">
          <>
            {status ? (
              <AdjustIcon className="topIcon" style={{ color: statusColor }} />
            ) : (
              <Skeleton circle={true} height={10} width={10} />
            )}
          </>
        </Tooltip>
        <span style={{ color: statusColor }} className="statusTxt">
          {" "}
          {status ? status : <Skeleton width={80} />}
        </span>
      </span>
    </Typography>
  );
};

interface Props extends PropsFromRedux {
  pod: Pod | null;
  container: Container | null;
  type: string;
  restartCount: number;
  containerCreatedAt: Date;
  envId?: number;
  handleBack:(updateAction?:boolean)=>void
}

export const ContainerOverViewCard = ({
  pod,
  container,
  type,
  restartCount,
  containerCreatedAt,
  envId,
  updatePodLabels,
  ...props
}: Props) => {
  const [t] = useTranslation();

  const [labelState, setLabelState] = React.useState<null | IlabelState>(null);
  const [editModeEnabled, setEditModeEnabled] = React.useState(false);
  const [isConfirmationVisible, setIsConfirmationVisible] =
    React.useState(false);
  const handleCancel = () => {
    setEditModeEnabled(false);
    setLabelState(null);
  };


  const handleEditClick = () => {
    if (!pod || !pod.match_labels) return;
    setEditModeEnabled(true);
    setLabelState({
      labels: pod.labels,
      annotations: pod.annotations,
      match_labels: pod.match_labels,
    });
  };

  const updateLabelState = (labelStateData: IlabelState) => {
    setLabelState(() => {
      return { ...labelStateData };
    });
  };

  const handleSave = () => {
    setIsConfirmationVisible(true);
  };
  const SaveEditedLabels = () => {
    if (!envId || !pod || !pod.name) return;
    if (!labelState || !labelState.labels || !labelState.annotations) return;
    const apiPayload: Pick<Pod, "annotations" | "labels"> = {
      labels: labelState.labels,
      annotations: labelState.annotations,
    };
    updatePodLabels(envId, apiPayload, pod.name);
    setIsConfirmationVisible(false);
  };

  const handleCancelSave = () => {
    setIsConfirmationVisible(false);
  };

  const isDataUpdated=()=>{
    if(!labelState) return;
    return _.isEqual({labels:pod?.labels,annotations:pod?.annotations}, {
      labels: labelState.labels,
      annotations: labelState.annotations,
    })
  }
  React.useEffect(() => {
    if (props.updatePodLabelsSuccess) {
      setEditModeEnabled(false);
      setLabelState(null);
      props.handleBack(true);
      props.clearUpdatePodLabels();
    }
  }, [props.updatePodLabelsSuccess]);

  return (
    <Card data-test="container-overview-card">
      {isConfirmationVisible ? (
        <ConfirmActionPopup
          yesText={t("Projects.VariablesTab.yesText")}
          message="Are you sure you want to update labels and annotations."
          open={isConfirmationVisible}
          handleAgree={SaveEditedLabels}
          handleDisAgree={handleCancelSave}
        />
      ) : null}
      <CardHeader
        title={
            <Typography variant="h6" display="inline">
              Details
            </Typography>
        }
        action={
          <>
            {type === "pod" && pod && (
              <div>
                {editModeEnabled ? (
                  <Grid container spacing={1}>
                    <Grid item>
                      <Button
                        variant="contained"
                        onClick={handleCancel}
                        color="secondary"
                        disableElevation={true}
                      >
                        cancel
                      </Button>
                    </Grid>
                    <Grid item>
                      <Button
                        variant="contained"
                        onClick={handleSave}
                        color="primary"
                        disabled={isDataUpdated()}
                        disableElevation={true}
                      >
                        save
                      </Button>
                    </Grid>
                  </Grid>
                ) : (
                  <IconButton onClick={handleEditClick} aria-label="settings">
                    <EditIcon
                      fontSize="small"
                      className=""
                      data-test="edit-icon"
                    />
                  </IconButton>
                )}
              </div>
            )}
          </>
        }
      />
      <Divider />
      <CardContent>
        {type === "pod" && pod && (
          <Grid container direction="column" spacing={2}>
            <Grid item>
              <KeyValueRow
                rowKey={t("Organization.ChartRepoTab.namespace")}
                rowValue={pod.namespace}
                keyMd={2}
                data-test="pod-namespace"
              />
            </Grid>
            <Grid item>
              <KeyValueRow
                rowKey={t("Environment.EnvironmentInfo.createdAt")}
                rowValue={getDateInStandardFormat(pod.created_at)}
                keyMd={2}
                data-test="pod-createdAt"
              />
            </Grid>
            <Grid item>
              <KeyValueRow
                rowKey={t("Pods.restarts")}
                rowValue={restartCount.toString()}
                keyMd={2}
                data-test="pod-restarts"
              />
            </Grid>
            {pod.match_labels ? (
              <Grid item>
                <KeyValueRow
                  rowKey={t("Pods.match_labels")}
                  rowValue={renderContainerLabels(pod.match_labels)}
                  keyMd={2}
                  data-test="pod-annotations"
                />
              </Grid>
            ) : null}

            {editModeEnabled && labelState ? (
              <Grid item>
                <Grid style={{ marginBottom: 16 }} container>
                  <Grid item md={2} xs={12}>
                    <Tooltip
                      title={t("Cluster.ClusterAdditionalSettings.labels")}
                      arrow
                    >
                      <Typography
                        variant="subtitle2"
                        data-test="rowKey"
                      >
                        {t("Cluster.ClusterAdditionalSettings.labels")}
                      </Typography>
                    </Tooltip>
                  </Grid>
                  <Grid item md={10} xs={12}>
                    {renderContainerLabels(
                      labelState.labels,
                      editModeEnabled,
                      "labels",
                      updateLabelState,
                      labelState
                    )}
                  </Grid>
                </Grid>

                <Grid style={{ marginBottom: 16 }} container>
                  <Grid item md={2} xs={12}>
                    <Tooltip title={t("Pods.annotations")} arrow>
                      <Typography
                        variant="subtitle2"
                        data-test="rowKey"
                      >
                        {t("Pods.annotations")}
                      </Typography>
                    </Tooltip>
                  </Grid>
                  <Grid item md={10} xs={12}>
                    {renderContainerLabels(
                      labelState.annotations,
                      editModeEnabled,
                      "annotations",
                      updateLabelState,
                      labelState
                    )}
                  </Grid>
                </Grid>

              </Grid>
            ) : (
              <>
                <Grid item>
                  <KeyValueRow
                    rowKey={t("Cluster.ClusterAdditionalSettings.labels")}
                    rowValue={renderContainerLabels(
                      pod.labels,
                      editModeEnabled
                    )}
                    keyMd={2}
                    data-test="pod-labels"
                  />
                </Grid>
                <Grid item>
                  <KeyValueRow
                    rowKey={t("Pods.annotations")}
                    rowValue={renderContainerLabels(
                      pod.annotations,
                      editModeEnabled
                    )}
                    keyMd={2}
                    data-test="pod-annotations"
                  />
                </Grid>
              </>
            )}
          </Grid>
        )}
        {type === "container" && container && (
          <Grid container direction="column" spacing={2}>
            {container.status && (
              <Grid item>
                <KeyValueRow
                  rowKey="Status"
                  rowValue={getContainerStatus(container.status)}
                  keyMd={2}
                  data-test="container-status"
                />
              </Grid>
            )}
            <Grid item>
              <KeyValueRow
                rowKey={t("CronJob.CronJobCreate.image")}
                rowValue={container.image}
                keyMd={2}
                data-test="container-image"
              />
            </Grid>
            <Grid item>
              <KeyValueRow
                rowKey={t("Pods.port")}
                rowValue={renderContainerLabels(container.ports)}
                keyMd={2}
                data-test="container-ports"
              />
            </Grid>
            {containerCreatedAt && (
              <Grid item>
                  <KeyValueRow
                    rowKey={t("Pods.startedAt")}
                    rowValue={getDateInStandardFormat(containerCreatedAt)}
                    keyMd={2}
                    data-test="container-startedAt"
                  />
              </Grid>
            )}
            <Grid item>
              <KeyValueRow
                rowKey={t("Pods.restarts")}
                rowValue={restartCount.toString() ?? "0"}
                keyMd={2}
                data-test="container-restarts"
              />
            </Grid>
            {container.resources?.requests?.cpu && (
              <Grid item>
                <KeyValueRow
                  rowKey={t("Pods.cpuRequest")}
                  rowValue={container.resources.requests.cpu}
                  keyMd={2}
                  data-test="container-cpu-request"
                />
              </Grid>
            )}
            {container.resources?.limits?.cpu && (
              <Grid item>
                <KeyValueRow
                  rowKey={t("Pods.cpuLimit")}
                  rowValue={container.resources.limits.cpu}
                  keyMd={2}
                  data-test="container-cpu-limit"
                />
              </Grid>
            )}
            {container.resources?.requests?.memory && (
              <Grid item>
                <KeyValueRow
                  rowKey={t("Pods.memoryRequest")}
                  rowValue={container.resources.requests.memory}
                  keyMd={2}
                  data-test="container-memory-request"
                />
              </Grid>
            )}
            {container.resources?.limits?.memory && (
              <Grid item>
                <KeyValueRow
                  rowKey={t("Pods.memoryLimit")}
                  rowValue={container.resources.limits.memory}
                  keyMd={2}
                  data-test="container-memory-limit"
                />
              </Grid>
            )}
          </Grid>
        )}
      </CardContent>
    </Card>
  );
};

const mapStateToProps = (state: any) => {
  return {
    updatingPodLabels: state.PodsReducer.updatingPodLabels,
    updatePodLabelsSuccess: state.PodsReducer.updatePodLabelsSuccess,
  };
};

const mapDispatchToProps = (dispatch: Dispatch) => {
  return {
    clearUpdatePodLabels: () => dispatch(clearUpdatePodLabels()),
    updatePodLabels: (
      envId: number,
      labelData: Pick<Pod, "annotations" | "labels">,
      podName: string
    ) => dispatch(updatePodLabels(envId, labelData, podName)),
  };
};

const connector = connect(mapStateToProps, mapDispatchToProps);
type PropsFromRedux = ConnectedProps<typeof connector>;
export default connector(ContainerOverViewCard);
