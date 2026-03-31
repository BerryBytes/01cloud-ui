import React, { useEffect, useState } from "react";
import Slider from "./Slider";
import { TextField, InputAdornment } from "@material-ui/core";



function toNumber(value) {
  return typeof value === "number" ? value : Number(value.replace(/[^\d.]/g, ""));
}

function getDefaultValue(min, value) {
  return (value && toNumber(value)) || min;
}

export function SliderParam({
  id,
  label,
  param,
  unit,
  min,
  max,
  step,
  handleBasicFormParamChange,
}) {
  const [value, setValue] = useState(getDefaultValue(min, param.value));

  useEffect(() => {
    setValue(getDefaultValue(min, param.value));
  }, [param, min]);

  const handleParamChange = (newValue) => {
    handleBasicFormParamChange(param)({
      currentTarget: {
        value: param.type === "string" ? `${newValue}${unit}` : newValue,
      },
    });
  };

  const onChangeSlider = (values) => {
    handleParamChange(values[0]);
  };

  const onUpdateSlider = (values) => {
    setValue(values[0]);
  };

  const onChangeInput = (e) => {
    const numberValue = toNumber(e.currentTarget.value);
    setValue(numberValue);
    handleParamChange(numberValue);
  };

  return (
    <div>
      <label htmlFor={id} data-test="label-container">
        <span data-test="label" className="centered deployment-form-label deployment-form-label-text-param">
          {label}
        </span>
        <div className="slider-block">
          <div className="slider-content">
            <Slider
              min={Math.min(param.minimum || min, value)}
              max={Math.max(param.maximum || max, value)}
              step={step || 1}
              default={value}
              onChange={onChangeSlider}
              onUpdate={onUpdateSlider}
              values={value}
              sliderStyle={{ width: "100%", margin: "1.2em 0 1.2em 0" }}
              data-test="slider-content"
            />
          </div>
          <div className="slider-input-and-unit">
            
            <TextField
              data-test="value-field"
              id={id}
              onChange={onChangeInput}
              value={value}
              variant="outlined"
              fullWidth
              color='primary'
              margin="normal"
              type="number"
              InputProps={{
                endAdornment: 
                  <InputAdornment position="end">
                    {unit}
                  </InputAdornment>,
              }}
            />
          </div>
        </div>
        {param.description && <span className="description" data-test="description-container">{param.description}</span>}
      </label>
    </div>
  );
}

export default SliderParam;
