import * as yaml from "js-yaml";
import React,{ useEffect, useState } from "react";
import { OperatorClass } from "../../models/Operator.model";

import OperatorInstanceFormBody from "./OperatorInstanceFormBody";

type Props = {
  yamlValues: any;
  operatorDetails:OperatorClass;
  updateValues:(_newValues:any)=>void;
}

function OperatorInstanceUpdateForm({
  yamlValues,
  operatorDetails,
  updateValues
}:Props) {
  const [defaultValues, setDefaultValues] = useState("");
  const [newValues, setNewValues] = useState(defaultValues);








  useEffect(() => {
    if (yamlValues) {
      const example = yaml.dump(yamlValues);
      if (example) {
        setDefaultValues(example);
        setNewValues(example);
      }
    }
  }, [yamlValues]);

  const updateNewValues = (_newValues:any) => {
    setNewValues(_newValues);
  };

  useEffect(() => {
    updateValues(newValues);
  }, [newValues]);

  return (
    <section>
        {/* {updateError && (
          <Alert theme="danger">Found an error updating the instance: {updateError.message}</Alert>
        )} */}
          {/* <Column span={3}>
            <OperatorSummary />
          </Column> */}
          {/* <Column span={9}>
            <p>{crd?.description}</p> */}
            <OperatorInstanceFormBody
              operatorDetails= {operatorDetails}
              defaultValues={defaultValues}
              updateNewValues={updateNewValues}
              data-test="operator-form"
            />
          {/* </Column>
        </Row> */}
    </section>
  );
}

export default OperatorInstanceUpdateForm;
