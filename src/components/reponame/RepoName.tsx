import React, { useState, useEffect } from "react";
import { Tooltip, Typography, Grid, Link, makeStyles } from "@material-ui/core";
import { useTranslation } from "react-i18next";
import { CreateApp_TemplateTypes, CustomColors } from "../../constants/enums";
import Skeleton from "react-loading-skeleton";
import { AppDetailsModel } from "../../models/Application.model";
import { getLabelStyles } from "../../helpers/utils.ext";
import { ReponameIcon } from "../../helpers/customIcon";
import { LabelHandler } from "../labelHandler/LabelHandler";

const useStyles = makeStyles(() => ({
  source2Text:{
    maxWidth: "120px",
    overflow: "hidden",
    textOverflow: "ellipsis"
  }
}))

type Props = {
  source: number,
  appDetails: AppDetailsModel,
  labelType?: string
}

export function RepoName(props: Props) {
  const classes = useStyles();
  const [url, setUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [urlText, setUrlText] = useState("");
  const [altText, setAltText] = useState("");
  const [t] = useTranslation();

  useEffect(() => {
    const { appDetails } = props;
    let _url = "";
    let _urlText = "";
    let _imageUrl = "";
    let _altText = "";
    switch (appDetails.service_type) {
      case CreateApp_TemplateTypes.git:
        _altText = "Git Repository";
        _url = appDetails?.git_repository_info?.html_url;
        if (props.source === 1) {
          _urlText = appDetails?.git_repository_info?.name;
        } else if (props.source === 2) {
          let value = appDetails?.git_repo_url;
          let repoName = "";
          if (value) {
            const res = /^(https|git)(:\/\/|@)([^/:]+)[/:]([^/:]+)\/(.+).git$/.exec(
              value
            );
            if (res) repoName = res[res.length - 1];
            _urlText = repoName;
          }
        }
        _imageUrl = "/images/icons/git_blue.svg";

        break;
      case CreateApp_TemplateTypes.cr:
        _altText = "Container Registry";
        _url = appDetails?.image_url;
        _urlText = `https://${appDetails?.image_namespace}/${appDetails?.image_repo}`;
        _imageUrl = "/images/icons/containerregistry_blue.svg";
        break;
      default:
        _url = "";
        _urlText = "";
    }

    setUrl(_url);
    setUrlText(_urlText);
    setImageUrl(_imageUrl);
    setAltText(_altText);
  }, [props.appDetails, props.source]);

  const labelColor = getLabelStyles(props.labelType);

  return (
    <>
      {props.source === 1 && url && urlText && (
        <LabelHandler 
            icon={urlText ? (
                <img
                  src={imageUrl}
                  alt={altText}
                  className="svgiconimg"
                  data-test="repoImage"
                />
              ) : (
                <Skeleton circle={true} height={10} width={10} />
              )
            }
            iconTooltip={t("App.AppInfo.repo")}
            label={urlText ? 
                (<Link
                data-test="url"
                href={url}
                target="_blank"
                style={{color: labelColor.color, textUnderlineOffset: 4}}
              >
                {urlText}
              </Link>) :
              (<Skeleton width={80} />)
            }
            labelTooltip={urlText ? urlText : ""}
            labelType="Success"
          />
          )}
      {props.source === 2 && urlText && (
        <div
          className="env-label-handler-container"
          data-test="projectCardContainer"
          style={{backgroundColor: labelColor.backgroundColor, border: `0.6px solid ${labelColor.color}`}}
        >
          <Tooltip title={t("App.AppInfo.repo")} arrow>
           
            <ReponameIcon viewBox="0 0 18 19" className="svgiconimg" style={{color: labelColor.color}} data-test="repoImageContainer"/>
          </Tooltip>
          <Tooltip title={urlText}>
            <span
              data-test="urlContainer"
              className="topinfoGrid"
              >
              <Typography
                variant="body2"            
               style={{color: labelColor.color}}
               className={classes.source2Text}
              >
                {urlText}
              </Typography>
            </span>
          </Tooltip>
        </div>
      )}
    </>
  );
}
export default RepoName;
