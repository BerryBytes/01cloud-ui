import React from 'react';
import { makeStyles } from '@material-ui/core';
import AvailableTab from './availabletab/AvailableTab';
import { RouteComponentProps } from 'react-router-dom';
import { StaticContext } from 'react-router';



/* istanbul ignore next */
const useStyles = makeStyles((theme) => ({
  root: {
    backgroundColor: 'inherit',
    display: 'flex',
    padding : '0',
    margin : '0',
    [ theme.breakpoints.down('md') ]: {
      flexDirection : "column",
    }
  },
}));
type LocationState = {
	addonEnvId: number;
  };
interface Iprops {
 history: RouteComponentProps<{}, StaticContext, LocationState> ["history"];
  changeHash:(hash:string,value:number,envId:number,delay?:number)=>void;
}

const AddonsTab = (props:Iprops) => {
  const classes = useStyles();



  return (
      <div className={ classes.root } data-test="addons-tab-container">
          {/* <Tabs
        orientation= { isWidthDown('md', props.width) ? "" : "vertical" }
        value={ value }
        variant="scrollable"
        onChange={ handleChange }
        className={ classes.tabs }
        indicatorColor="primary"
      >
              <Tab label="Available" { ...a11yProps(0) } />
              <Tab label="Installed" { ...a11yProps(1) } />
           
          </Tabs> */}
          <AvailableTab history={props.history} changeHash={props.changeHash} data-test="availabletab" />
          {/* <TabPanel value={ value } index={ 1 } className={ classes.tabPanel }>
              <InstalledTab history={props.history} />
          </TabPanel> */}
        
      </div>
  );
}



export default AddonsTab;