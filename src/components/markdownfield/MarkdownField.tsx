import React from "react";
import MDEditor from "@uiw/react-md-editor";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles(() => ({
  mdDesc: {
    wordBreak: "break-word",
    color: "black",
  },
  mdEditor:{
    borderRadius: 16,
  }
}));

type Props = {
  readOnly: boolean
  value: string
  onChange?: (value?: string) => void;
  title?: string
}

export const MarkdownField = (props: Props) => {
  const classes = useStyles();
  return (
    <div>
      {props.readOnly ? (
        <MDEditor.Markdown className={classes.mdDesc} source={props.value} />
      ) : (
        <>
          
              <MDEditor
                value={props.value}
                onChange={props.onChange}
                height={250}
                preview={"edit"}
                className={classes.mdEditor}
              />
        </>
      )}
    </div>
  );
};
export default MarkdownField;
