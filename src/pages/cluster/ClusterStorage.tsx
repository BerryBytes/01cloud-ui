import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Collapse,
  Divider,
  Grid,
  IconButton,
  Tooltip,
  Typography,
  Theme
} from "@material-ui/core";
import EditIcon from "@material-ui/icons/Edit";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import { makeStyles } from "@material-ui/styles";
import clsx from "clsx";
import React, { useEffect, useState } from "react";
import { connect, ConnectedProps } from "react-redux";
import ClusterStoragePopup from "../../components/clusterstoragepopup/ClusterStoragePopup";
import BackdropLoader from "../../components/loader/BackdropLoader";
import CheckCircleSharpIcon from "@material-ui/icons/CheckCircleSharp";
import { useTranslation } from 'react-i18next';
import KeyValueRow from "../../components/keyvaluerow/KeyValueRow";
import ErrorOutlineIcon from "@material-ui/icons/ErrorOutline";
import { ClusterDetailsModel } from "../../models/Cluster.model";

/* istanbul ignore next */
const useStyles = makeStyles((theme:Theme) => ({
  editIcon: {
    border: "2px dashed",
  },
  expand: {
    transform: "rotate(0deg)",
    transition: theme?.transitions?.create("transform", {
      duration: theme?.transitions?.duration?.shortest,
    }),
  },
  expandOpen: {
    transform: "rotate(180deg)",
  },
  cardHeader: {
    padding: "0 !important",
  },
  storageEditIcon: {
    marginTop: "8px !important",
    marginRight: "8px !important",
  },
}));

interface Props extends PropsFromRedux {
  clusterDetails:ClusterDetailsModel;
  destroyed:boolean;
  packagesInstalled:boolean;
}

export const ClusterStorage = (props:Props) => {
  const [editStorage, setEditStorage] = useState(false);
  const [openPopup, setOpenPopup] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [t] = useTranslation()

  const classes = useStyles();

  const handleEditIconClick = () => {
    setEditStorage(!editStorage);
  };

  const handleCreateClick = () => {
    setOpenPopup(true);
  };

  const handleClosePopup = () => {
    setOpenPopup(false);
    setEditStorage(false);
  };

  useEffect(() => {
    if (!props.clusterDetails?.cluster?.cloud_storage) {
      setExpanded(true);
    }
    return () => {
      setExpanded(false);
    };
  }, [props.clusterDetails]);

  const { clusterDetails } = props;

  return (
    <>
      <Card className="m-t-20" data-test="card-container" elevation={expanded ? 11 : 13}>
        <CardHeader
          data-test="card-header"
          title={
            <Typography variant="subtitle1" display="inline" data-test="card-title">
              {t('Cluster.ClusterStorage.storageDetails')}
              <IconButton data-test="checked-icon" disabled  style={{padding : "5px"}}>
                {clusterDetails?.cluster?.cloud_storage && 
                  <CheckCircleSharpIcon
                    fontSize="small"
                    style={{ color: "green" }}
                  />
                }
              </IconButton>
            </Typography>
          }
          subheader={
            <Typography display="block" className="m-b-5" variant="body2">
              {" "}
              {t('Cluster.ClusterStorage.valero')}{" "}
            </Typography>
          }
          action={
            <>
              {props.destroyed || !clusterDetails?.cluster?.cloud_storage ? (
                ""
              ) : (
                expanded &&
                  <Tooltip
                    title={editStorage ? t('Cluster.ClusterStorage.cancelEdit') : t('Cluster.ClusterStorage.edit')}
                    placement="left"
                    className={classes.storageEditIcon}
                  >
                    <IconButton
                      onClick={() => handleEditIconClick()}
                      className={editStorage ? classes.editIcon : ""}
                      data-test="edit-button"
                    >
                      <EditIcon />
                    </IconButton>
                  </Tooltip>
              )}
              <IconButton
                data-test="icon-button"
                className={clsx(classes.expand, {
                  [classes.expandOpen]: expanded,
                })}
                onClick={() => {
                  setExpanded(!expanded);
                }}
              >
                <ExpandMoreIcon />
              </IconButton>
            </>
          }
        />
        <Collapse in={expanded}>
          {!clusterDetails?.cluster?.cloud_storage ? (
            <CardContent data-test="add-storage-container">
              <Grid
                container
                spacing={2}
                alignItems="center"
                justify="flex-start"
                direction="column"
              >
                <Grid item sm={8}>
                  <div className="cluster-info-message">
                    <ErrorOutlineIcon fontSize="small" />
                    <Typography variant="caption" data-test="no-storage-text" className="message">
                      {t('Cluster.ClusterStorage.noStorage')}{" "}
                    </Typography>
                  </div>
                </Grid>
                <Grid item xs={5} sm={4}>
                  <Button
                    onClick={() => handleCreateClick()}
                    color="primary"
                    variant="contained"
                    size="medium"
                    data-test="setup-storage-button"
                    disabled={props.destroyed}
                  >
                    {t('Cluster.ClusterStorage.setupStorage')}
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          ) : (
            <CardContent data-test="storage-detail-container">
              <>
              <KeyValueRow data-test="provider-info" keyXs={3} rowKey={t('Cluster.ClusterStorage.provider')} rowValue={clusterDetails?.cluster?.cloud_storage?.provider ?? ""} />
                {clusterDetails?.cluster?.cloud_storage?.region && (
                    <KeyValueRow keyXs={3} rowKey={t('Cluster.ClusterStorage.region')} rowValue={clusterDetails?.cluster?.cloud_storage?.region ?? ""} />
                )}
              </>
            </CardContent>
          )}
        </Collapse>
      </Card>
      {openPopup && (
        <ClusterStoragePopup
          openPopup={openPopup}
          handleClosePopup={handleClosePopup}
          clusterDetails={props.clusterDetails}
          editMode={false}
          data-test="open-storage-popup"
        />
      )}
      {editStorage && (
        <ClusterStoragePopup
          editData={props.clusterDetails?.cluster?.cloud_storage}
          openPopup={editStorage}
          handleClosePopup={handleClosePopup}
          clusterDetails={props.clusterDetails}
          editMode={true}
        />
      )}
      {props.settingClusterStorage && (
        <BackdropLoader message={t('Cluster.ClusterStorage.message')} data-test="loader" />
      )}
    </>
  );
};

/* istanbul ignore next */
const mapStateToProps = (state:any) => ({
  settingClusterStorage: state.ClusterReducer.settingClusterStorage,
});

/* istanbul ignore next */
const mapDispatchtoProps = () => {
  return {};
};

const connector = connect(mapStateToProps, mapDispatchtoProps);
type PropsFromRedux = ConnectedProps<typeof connector>;

export default connector(ClusterStorage);
