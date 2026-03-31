import { isEmpty, isNumber } from "lodash";
import React, { useEffect, useState } from "react";
import { TextField } from '@material-ui/core';


export function TextParam({ id, param, label, inputType, handleBasicFormParamChange }) {
  const [value, setValue] = useState((param.value || ""));
  const [valueModified, setValueModified] = useState(false);
  
  const [timeout, setThisTimeout] = useState({});
  const onChange = (
    e
  ) => {
    setValue(e.currentTarget.value);
    setValueModified(true);
    clearTimeout(timeout);
    const func = handleBasicFormParamChange(param);
    const targetCopy = {
      currentTarget: {
        value: e.currentTarget.value,
        type: e.currentTarget.type,
      },
    };
    setThisTimeout(setTimeout(() => func(targetCopy), 500));
  };

  useEffect(() => {
    if ((isNumber(param.value) || !isEmpty(param.value)) && !valueModified) {
      setValue(param.value);
    }
  }, [valueModified, param.value]);

  let input = (
    <TextField
      id={id}
      onChange={onChange}
      value={value}
      type={inputType ? inputType : "text"}
      variant="outlined"
      label={label}
      fullWidth
      color='primary'
      helperText={param.description}
      margin="normal"
    />
  );
  if (inputType === "textarea") {
    input = <textarea id={id} onChange={onChange} value={value} data-test="textarea" />;
  } else if (param.enum !== null && param?.enum?.length > 0) {
    input = (
      <select data-test="select" id={id} onBlur={()=> {}} onChange={handleBasicFormParamChange(param)} value={param.value}>
        {param.enum.map(enumValue => (
          <option data-test="option" key={enumValue}>{enumValue}</option>
        ))}
      </select>
    );
  }
  return (
   
    <>
    
      {input}
   
    </>
  );
}

export default TextParam;
