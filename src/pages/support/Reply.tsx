import React from "react";
import { Card, Grid, Typography, Avatar, CardContent } from "@material-ui/core";
import { getDateInStandardFormat, getDiffDays } from "../../helpers/utils";
import { makeStyles } from "@material-ui/core/styles";
import MarkdownField from "../../components/markdownfield/MarkdownField";
import ImagePopupModal from "../../components/imagepopupmodal/ImagePopupModal";
import { useTranslation } from 'react-i18next';
import palette from "../../theme/palette";

const useStyles = makeStyles((theme) => ({
  styleParagraph: {
    fontSize: "16px",
    color: "black",
    fontWeight: "bolder",
  },
  divStyling: {
    padding: "2%",
  },
  paperUser: {
    color: theme.palette?.text?.secondary,
    marginTop: theme.spacing(2),
  },
  style1: {
    fontSize: "14px",
    color: "black",
    backgroundColor: palette.background.neutral,
    padding: "4px",
  },
  otherAction: {
    fontSize: "14px",
    color: "black",
    padding: "4px",
  },
  agentGrid: {
    padding: "2%",
  },
  imageBlur: {
    opacity: 0.4,
  },
  replyDesc: {
    margin: 5,
    padding: 5,
  },
  small: {
    width: theme.spacing(4),
    height: theme.spacing(4),
  },
}));

interface Props {
    convo: any,
    otherAction?: boolean;
    message?: string;
    handleImageOpen? : () => void
}

export const ReplyHeader = (props: Props) => {
    const classes = useStyles();
    const { convo } = props;

    return (
      <Grid
      container
      className={props.otherAction ? classes.otherAction : classes.style1}
      spacing={2}
      alignItems="center"
    >
      <Grid item xs={1} style={{maxWidth: 48}} data-test="avatar-container">
        <Avatar
          src={
            convo.userAvatar ? convo.userAvatar : "./Images/profile_image.png"
          }
          sizes="small"
          variant="circle"
          className={classes.small}
        />
      </Grid>

      <Grid item xs={11}>
        <Grid container>
          <Grid item xs={12}>
            <Typography
              color="initial"
              variant="subtitle1"
              style={{
                marginTop: "7px",
              }}
              data-test="message-container"
            >
              {convo.userName} {props.message} on &nbsp;
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography
              variant="body2"
              style={{
                marginTop: "7px",
              }}
              color="textSecondary"
              data-test="date-container"
            >
              {" "}
              {getDateInStandardFormat(convo.date * 1000)}{" "}
              {`(${getDiffDays(convo.date * 1000, true)})`}
            </Typography>
          </Grid>
        </Grid>
      </Grid>
    </Grid>
    );
}

export const OpenTicket = (props: Props) => {
    const { convo } = props;
    const [t] = useTranslation();
    const classes = useStyles();
  
    return (
      <>
        {convo.message ? (
        <Card className={classes.paperUser}>
          <CardContent>
            <ReplyHeader
              convo={convo}
              otherAction={false}
              message={t('Support.Reply.openMessage')}
            />

            {convo.message && (
              <div className={classes.replyDesc} data-test="message-container">
                <MarkdownField value={convo.message} readOnly={true} />
              </div>
            )}

            {convo.files?.length > 0 && (
              <div className={classes.agentGrid} data-test="attachment-container">
                <ImagePopupModal images={convo.files} readOnly={true} />
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="m-t-10">
          <ReplyHeader
            convo={convo}
            otherAction={true}
            message={t('Support.Reply.openMessage')}
          />
        </div>
      )}
      </>
    );
};
  
export const CloseTicket = (props: Props) => {
const { convo } = props;
const [t] = useTranslation();
const classes = useStyles();

return (
  <>
  {convo.message ? (
    <Card className={classes.paperUser}>
      <ReplyHeader
        convo={convo}
        otherAction={false}
        message={t('Support.Reply.closedMessage')}
      />

      {convo.message && (
        <div className={classes.replyDesc} data-test="message-container">
          <MarkdownField value={convo.message} readOnly={true} />
        </div>
      )}

      {convo.files?.length > 0 && (
        <div className={classes.agentGrid} data-test="attachment-container">
          <ImagePopupModal images={convo.files} readOnly={true} />
        </div>
      )}
    </Card>
  ) : (
    <div className="m-t-10">
      <ReplyHeader
        convo={convo}
        otherAction={true}
        message={t('Support.Reply.closedMessage')}
      />
    </div>
  )}
</>
);
};
  
export const ReplyTicket = (props: Props) => {
const classes = useStyles();
const [t] = useTranslation();
const { convo } = props;

return (
    <Card className={classes.paperUser}>
      <ReplyHeader
        convo={convo}
        otherAction={false}
        message={t('Support.Reply.replyMessage')}
      />

      {convo.message && (
        <div className={classes.replyDesc} data-test="message-container">
          <MarkdownField value={convo.message} readOnly={true} />
        </div>
      )}

      {convo.files?.length > 0 && (
        <div className={classes.agentGrid} data-test="attachment-container">
          <ImagePopupModal images={convo.files} readOnly={true} />
        </div>
      )}
    </Card>
);
};

export const AssignTicket = (props: Props) => {
    const { convo } = props;
  
    return (
      <div className="m-t-10">
        <ReplyHeader
          convo={props.convo}
          message={convo.message}
          otherAction={true}
        />
      </div>
    );
  };

export default function Reply(props: Props) {
    const { convo } = props;
  
    return (
      <div data-test="reply-container">
        {convo.action === "reply" && <ReplyTicket convo={convo} />}
        {convo.action === "closed" && <CloseTicket convo={convo} />}
        {convo.action === "re-opened" && <OpenTicket convo={convo} />}
        {convo.action === "assigned" && <AssignTicket convo={convo} />}
      </div>
    );
}