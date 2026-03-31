import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  Grid,
  IconButton,TextField,
  makeStyles,
  Collapse,
  Divider
} from "@material-ui/core";
import React, { useState, useEffect } from "react";
import AceEditor from "react-ace";
import { isAuthorized } from "../../helpers/utils";
import EditIcon from "@material-ui/icons/Edit";
import { useTranslation } from 'react-i18next';
import { ScriptsModel, UserRole } from "../../models/Environment.model";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import clsx from "clsx";

/* istanbul ignore next */
const useStyles = makeStyles(() => ({
  expand: {
    transform: "rotate(0deg)",
  },
  expandOpen: {
    transform: "rotate(180deg)",
  },
}));

const aceStyles = {
  mode: "yaml",
  theme: "monokai",
  fontSize: 14,
  showPrintMargin: false,
  width: "100%",
  height: "50vh",
  name: "command",
  className: "m-t-10",
};


type Props = {
  source: number,
  scripts?: ScriptsModel,
  onChange:(_scripts: ScriptsModel) => void,
  handleSubmit?: () => void,
  envRole?: UserRole,
  readOnly?: boolean
}

export default function Scripts(props: Props) {
  const [dockerFile, setDockerFile] = useState("");
  const [subDirPath,setSubDirPath]=useState("")
  const [edit, setEdit] = useState(false);
  const [expandScript,setExpandScript] = useState(false);
  const [t] = useTranslation()
  const classes = useStyles();


  useEffect(() => {
    if (props.source === 1 || edit) {
      const scripts: ScriptsModel = {
        sub_dir:subDirPath,
        dockerfile: dockerFile,
        ci_steps: props.scripts?.ci_steps ? props.scripts.ci_steps : []
      };

      props.onChange(scripts);
    }
  }, [dockerFile,subDirPath]); //runScript, buildScript


  useEffect(() => {
    if (props.scripts) {
      setDockerFile(props.scripts?.dockerfile);
      setSubDirPath(props.scripts?.sub_dir);
    }
  }, [props.scripts]);

  useEffect(() => {
    return () => {
      setEdit(false);
      setDockerFile("");
      setSubDirPath("")
    };
  }, []);

  const dockerScriptChange = (value: string) => {
    setDockerFile(value?.trim());
  };


  const editHandler = () => {
    setEdit(true);
  };

  const handleSubmit = () => {
    if(props.handleSubmit){
      props.handleSubmit();
    }
  };

  const handleCancel = () => {
    setEdit(false);
    setDockerFile(props.scripts?.dockerfile ?? "");
    setSubDirPath(props.scripts?.sub_dir??"")
  };

  const hasChanged = () => {
    if (
      !props.scripts &&
      !dockerFile?.trim().length &&
      !subDirPath?.trim().length
    ) {
      return false;
    }
    if (
      dockerFile !== props?.scripts?.dockerfile ||
      subDirPath !== props?.scripts?.sub_dir 
    ) {
      return true;
    }
    return false;
  };

  const handlePath=(e:React.ChangeEvent<{ name?: string; value: unknown }>)=>{
    setSubDirPath(e.target.value as string);
  }

  const handleExpandScript = () => {
    setExpandScript(prevState => !prevState)
  }

  return (
    <div data-test="scriptsContainer">
      <Card className={props.source === 2 ? "scripts" : ""}>
        <CardHeader
          title={<Typography variant="h6">{props.source === 2 ? "Dockerfile" : "Sub Directory Path"}</Typography>}
          action={
            props.source === 2 ? (
              isAuthorized("update", props.envRole?.name) ? (
                <Grid container spacing={2} data-test="actionsContainer">
                  {edit && (
                    <Grid item>
                      <Button
                        onClick={handleCancel}
                        variant="contained"
                        color="primary"
                        data-test="cancelButton"
                      >
                        {t("Cancel")}
                      </Button>
                    </Grid>
                  )}
                  <Grid item>
                    {edit ? (
                      <Button
                        onClick={handleSubmit}
                        variant="contained"
                        color="primary"
                        disabled={!hasChanged()}
                        data-test="updateButton"
                      >
                        {t("Update")}
                      </Button>
                    ) : (
                      <IconButton
                        data-test="editButton"
                        title="Edit Scripts"
                        onClick={() => editHandler()}
                      >
                        <EditIcon
                          color="primary"
                        />
                      </IconButton>
                    )}
                  </Grid>
                </Grid>
              ) : (
                ""
              )
            ) : (
              ""
            )
          }
          avatar={
            <IconButton
              className={clsx(classes.expand, {
                [classes.expandOpen]: expandScript,
              })}
              onClick={handleExpandScript}
            >
              <ExpandMoreIcon color="primary"/>
            </IconButton>
          }
        />
        <Collapse in={expandScript}>
          <Divider/>
          <CardContent>
            <Grid container spacing={2} direction="column">

              {props.source === 2 && 
              <Grid item xs={12} data-test="dockerfileContainer">
                <AceEditor
                  placeholder={t("BuildScriptPlaceHolder")}
                  {...aceStyles}
                  onChange={(val) => {
                    dockerScriptChange(val);
                  }}
                  readOnly={!edit && props.readOnly}
                  value={dockerFile ?? ""}
                  setOptions={{
                    showLineNumbers: true,
                    tabSize: 4,
                  }}
                  minLines={10}
                  style={{padding: '24px 0px', borderRadius: 16}}
                />
              </Grid>
              }
              <Grid item xs={4} data-test="subDirectoryContnainer" style={{ marginTop: props.source === 2 ?"30px":""}}>
              {props.source === 2 && <Typography variant="h5">Sub Directory Path</Typography>}
                <TextField
                  variant="outlined"

                  disabled={!edit && props.readOnly}
                  margin="normal"
                  name="path"
                  value={subDirPath}
                  data-test="path-field"
                  onBlur={(e: React.FocusEvent<HTMLInputElement>) =>
                    handlePath(e)
                  }
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    handlePath(e)
                  }
                  focused={edit}
                  className="w-100"
                  placeholder={"/"}
                />
              </Grid>
            
            </Grid>
          </CardContent>
        </Collapse>
      </Card>
    </div>
  );
}
