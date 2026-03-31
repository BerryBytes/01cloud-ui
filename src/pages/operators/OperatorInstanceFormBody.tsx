import React,{ useEffect, useState } from "react";
import {Grid} from "@material-ui/core"
import AdvancedDeploymentForm from "../../components/deploymentformbody/AdvancedDeploymentForm";
import ResourceDetail from "./operatorsinfo/ResourceDetail";
import { OperatorClass } from "../../models/Operator.model";

type Props = {
  defaultValues:string;
  deployedValues?:string;
  updateNewValues:(_newValues:any)=>void;
  operatorDetails:OperatorClass;
}

export function OperatorInstanceFormBody({
  defaultValues,
  deployedValues,
  updateNewValues,
  operatorDetails
}:Props) {
  const [values, setValues] = useState(defaultValues);

  const handleValuesChange = (newValues:any) => {
    setValues(newValues);
    updateNewValues(newValues);
  };

  useEffect(() => {
    setValues(deployedValues || defaultValues);
  }, [defaultValues, deployedValues]);



  return (
    <>
        {/* <ConfirmDialog
          modalIsOpen={modalIsOpen}
          loading={false}
          headerText={"Restore defaults"}
          confirmationText={"Are you sure you want to restore the default instance values?"}
          confirmationButtonText={"Restore"}
          onConfirm={restoreDefaultValues}
          closeModal={closeModal}
        /> */}
        {/* <div className="deployment-form-tabs">
          <Tabs
            id="deployment-form-body-tabs"
            columns={[
              "YAML",
              <DifferentialTab
                key="differential-selector"
                deploymentEvent={deployedValues ? "upgrade" : "install"}
                defaultValues={defaultValues}
                deployedValues={deployedValues || ""}
                appValues={values}
              />,
            ]}
            data={[ */}
            <Grid container spacing={2}>
              <Grid item xs={12} md={8}>
              <AdvancedDeploymentForm
                appValues={values}
                handleValuesChange={handleValuesChange}
                key="advanced-deployment-form"
              />
              </Grid>
              <Grid item md={4}>
              <ResourceDetail operatorDetails = {operatorDetails}/>
              </Grid>
            </Grid>
              {/* <Differential
                oldValues={deployedValues || defaultValues}
                newValues={values}
                emptyDiffText={
                  deployedValues
                    ? "No changes detected from deployed values"
                    : "No changes detected from example defaults"
                }
                key="differential-selector"
              />,
            ]}
          />
        </div> */}
          {/* <CdsButton status="primary" type="submit">
            <CdsIcon shape="deploy" /> Deploy
          </CdsButton> */}
          {/* TODO(andresmgot): CdsButton "type" property doesn't work, so we need to use a normal <button>
            https://github.com/vmware/clarity/issues/5038
          */}
          {/* <span className="color-icon-info">
            <button
              className="btn btn-info-outline"
              type="button"
              onClick={openModal}
              style={{ marginTop: "-22px" }}
            >
              <CdsIcon shape="backup-restore" /> Restore Defaults
            </button>
          </span> */}
    </>
  );
}

export default OperatorInstanceFormBody;
