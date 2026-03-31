import React, { useState } from "react";
import {
  Grid,
  Typography,
  Tooltip,
  GridSize,
  Link,
  FormControl,
  InputAdornment,
  IconButton,
  TextField,
} from "@material-ui/core";
import { Variant } from "@material-ui/core/styles/createTypography";
import CopyIcon from "../copyicon/CopyIcon";
import Visibility from "@material-ui/icons/Visibility";
import VisibilityOff from "@material-ui/icons/VisibilityOff";
import { makeStyles } from "@material-ui/core/styles";
import { getDiffDays } from "../../helpers/utils";
import LaunchIcon from "@material-ui/icons/Launch";
import palette from "../../theme/palette";

interface Props {
  keyXs?: number | string;
  keyMd?: number | string;
  valueXs?: number | string;
  valueMd?: number | string;
  valueLg?: number | string;
  isRowValueOneLine?: boolean;
  className?: string;
  rowKey: string;
  variant?: "inherit" | Variant | undefined;
  copy?: boolean;
  rowValue: string | JSX.Element;
  copyText?: string;
  type?: string;
  hideCopy?:boolean;
  src?: string;
}

const getGridSize = (size?: string | number): number => {
  if (size && typeof size === "string") {
    if (size === "auto") {
      return 4;
    }
    return parseInt(size) > 0 && parseInt(size) <= 12 ? parseInt(size) : 4;
  }
  if (size && typeof size === "number") {
    return size > 0 && size <= 12 ? size : 4;
  }
  return 4;
};

const useStyles = makeStyles(() => ({
  cnameLink: {
    color: "blue!important",
  },
  iconPadding: {
    padding: "0px !important",
    '& .MuiSvgIcon-fontSizeSmall': {
      fontSize: "16px !important",
      verticalAlign: "middle",
    },
  },
  textColor:{
    color: palette.text.secondary
  },
  iconSize:{
    width: 16,
    height: 16
  }
}));

function KeyValueRow({ isRowValueOneLine = true, ...props }: Props) {
  const classes = useStyles();
  const [showPassword, setShowPassword] = useState(false);
  const keyXs = getGridSize(props.keyXs);
  const keyMd = getGridSize(props.keyMd);
  const valueXs = getGridSize(props.valueXs);
  const valueMd = getGridSize(props.valueMd);
  const valueLg = getGridSize(props.valueLg);

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };

  const rowValueType = (type: string) => {
    if (type === "url") {
      return (
        <Link
          href={props.src?props.src:props.rowValue.toString()}
          target="_blank"
          rel="noreferrer"
          underline="always"
          className={classes.cnameLink}
        >
          {props.rowValue}
          <LaunchIcon className="openLinkIcon" />
        </Link>
      );
    } else if (type === "password") {
      return (
        <>
          <FormControl variant="filled">
            <Grid container alignItems="center" spacing={2}>
              <Grid item>
                <TextField
                  id="outlined-size-small"
                  defaultValue={props.rowValue}
                  size="small"
                  type={showPassword ? "text" : "password"}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          size="small"
                        >
                          {showPassword ? <Visibility className={classes.iconSize}/> : <VisibilityOff className={classes.iconSize}/>}
                        </IconButton>
                      </InputAdornment>
                    ),
                    disableUnderline: true,
                    readOnly: true,
                  }}
                />
              </Grid>
              <Grid item className={classes.iconPadding}>
                <CopyIcon copyText={props.rowValue} fontSize="small" />
              </Grid>
            </Grid>
          </FormControl>
        </>
      );
    } else if (type === "time") {
      return (
          <Grid container spacing={3}>
            <Grid item>
              <Typography variant="body2" className={classes.textColor}>
              {getDiffDays(props.rowValue, true)}
              </Typography>
            </Grid>
          </Grid>
        )
    } else if (type === "text") {
      return (
        <Grid container alignItems="center" spacing={3}>
          <Grid item>
            <Typography variant="body2" className={classes.textColor}>
              {props.rowValue}
            </Typography>
          </Grid>
            <Grid item className={classes.iconPadding}>
            {!props.hideCopy && 
              <CopyIcon copyText={props.rowValue} fontSize="small" />
            }
            </Grid>
        </Grid>
      );
    }
  };

  return (
    <Grid
      data-test="mainContainer"
      container
      className={props.className}
      alignItems="center"
    >
          <Grid
            item
            xs={keyXs as GridSize}
            md={keyMd as GridSize}
            data-test="keyContainer"
          >
            <Tooltip title={props.rowKey} arrow>
              <Typography
                variant={props.variant ? "h6" : "subtitle2"}
                className="oneLine"
                data-test="rowKey"
              >
                {props.rowKey}
              </Typography>
            </Tooltip>
          </Grid>

          <Grid
            item
            md={Number(valueMd ? (props.copy && 12 - valueMd) : (props.copy ? 10 - keyMd : 12 - keyMd)) as GridSize}
            xs={Number(valueXs ? ((props.copy &&  12 - valueXs)) : (props.copy ? 10 - keyXs : 12 - keyXs)) as GridSize}
            lg={Number(valueLg ? ((props.copy &&  12 - valueLg)) : (props.copy ? 10 - keyXs : 12 - keyXs)) as GridSize}
            data-test="valueContainer"
          >
            {props.type === "url" ||
            props.type === "password" ||
            props.type === "time" ||
            props.type === "text" ? (
              <span className={isRowValueOneLine ? "oneLine" : ""}>
                {rowValueType(props.type)}
              </span>
            ) : (
              <span
                className={isRowValueOneLine ? "oneLine" : ""}
                data-test="rowValue"
              >
                <Typography variant="body2" className={classes.textColor}>
                  {props.rowValue}
                </Typography>
              </span>
            )}
          </Grid>

      {props.copy && (
        <Grid item xs={2} md={2} className="txt-right">
          <CopyIcon copyText={props.copyText ?? props.rowValue} />
        </Grid>
      )}
    </Grid>
  );
}

export default KeyValueRow;
