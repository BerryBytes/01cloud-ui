import React from 'react'
import * as yaml from "js-yaml";
import { useEffect, useState } from "react";

import OperatorInstanceFormBody from "./OperatorInstanceFormBody";
import { CustomResourceDefinition, OperatorClass } from '../../models/Operator.model';

type Props = {
  selectedResource:CustomResourceDefinition;
  updateValues:(_newValues:any)=>void;
  operatorDetails:OperatorClass;
}

/* istanbul ignore next */


export default function OperatorInstanceForm({
  selectedResource,
  updateValues,
  operatorDetails
}:Props) {
  const [defaultValues, setDefaultValues] = useState("");
  const [newValues, setNewValues] = useState("");
  







  useEffect(() => {
    if (selectedResource) {
      const example = yaml.dump(selectedResource.yamlExample);
      if (example) {
        setDefaultValues(example);
        setNewValues(example);
      }
    }
  }, [selectedResource]);

  const updateNewValues = (_newValues:any) => {
    setNewValues(_newValues);
  };

  useEffect(() => {
    updateValues(newValues);
  }, [newValues]);

  return (
    <section>
        {/* {createError && (
          <Alert theme="danger">
            An error occurred while creating the instance: {createError.message}
          </Alert>
        )} */}
          {/* <Column span={3}>
            <OperatorSummary />
          </Column> */}
          {/* <Column span={9}>
            <p>{crd?.description}</p> */}
            <OperatorInstanceFormBody
              operatorDetails = {operatorDetails}
              defaultValues={defaultValues}
              updateNewValues={updateNewValues}
            />
    </section>
  );
}
