import React from "react";
import Switch from '@material-ui/core/Switch';


export function BooleanParam({ id, param, label, handleBasicFormParamChange }) {
  const handleChange = (event) => {
    handleBasicFormParamChange(param)(event);
  };

  return (
    <label htmlFor={id} data-test="label-container">
      <div>
        <Switch
          id={id}
          onChange={handleChange}
          checked={!!param.value}
          color="primary"
        />
        <span className="deployment-form-label">{label}</span>
      </div>
      {param.description && <span data-test="description-container" className="description">{param.description}</span>}
    </label>
  );
}

export default BooleanParam;
