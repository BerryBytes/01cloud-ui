import React from "react";




export function CustomizedDialogs() {
  



  return (
      <div data-test="main-container">
          {/* <Dialog
            aria-labelledby="customized-dialog-title"
            open={props.openLogPopup}
            maxWidth="lg"
            className="modalZindex"
            data-test="dialog"
          >
              <DialogTitle
                data-test="close-log"
                id="customized-dialog-title"
                onClose={() => props.handleCloseLogPopup()}
              >
                  <Grid>
                      <Grid container spacing={2}>
                          { 
                props.logData &&
                <Grid item><FilledStatusIndicator status={ props.logData.Status } data-test="status-indicator" /></Grid>
              }
                          <Grid item data-test="date-time-logger">
                              {props.logData && getDateInStandardFormat(props.logData.DateTime)}
                          </Grid>
                      </Grid>
                  </Grid>
              </DialogTitle>
              <DialogContent>
                  <Typography gutterBottom className="logstxt">
                      <div className="logs-container" data-test="log-container">
                          {props.logData && props.logData.Log}
                      </div>
                  </Typography>
                  <div ref={logEndRef}></div>
              </DialogContent>
          </Dialog> */}
      </div>
  );
}

export default CustomizedDialogs;
