import { isArray } from "lodash";
import React from "react";
import { getValue } from "./SchemaUtils";
import BooleanParam from "./BooleanParam";
import SliderParam from "./SliderParam";
import Subsection from "./Subsection";
import TextParam from "./TextParam";


export default function Param({
  appValues,
  param,
  allParams,
  id,
  handleBasicFormParamChange,
  handleValuesChange,
  deploymentEvent,
}) {
  let paramComponent = <></>;

  const getParamMatchingPath = (params, path) => {
    let targetParam;
    for (const p of params) {
      if (p.path === path) {
        targetParam = p;
        break;
      } else if (p.children && p.children?.length > 0) {
        targetParam = getParamMatchingPath(p.children, path);
      }
    }
    return targetParam;
  };
  
  const evalCondition = (
    path,
    expectedValue,
    paramDeploymentEvent,
  ) => {
    if (paramDeploymentEvent === null) {
      let val = getValue(appValues, path);
      if (val === undefined) {
        const target = getParamMatchingPath(allParams, path);
        val = target?.value;
      }
      return val === (expectedValue ?? true);
    } else {
      return paramDeploymentEvent === deploymentEvent;
    }
  };

  const isHidden = () => {
    const hidden = param.hidden;
    switch (typeof hidden) {
      case "string":
        return evalCondition(hidden);
      case "object":
        if (hidden.conditions?.length > 0) {
          switch (hidden.operator) {
            case "and":
              return hidden.conditions.every(c => evalCondition(c.path, c.value, c.event));
            case "or":
              return hidden.conditions.some(c => evalCondition(c.path, c.value, c.event));
            case "nor":
              return hidden.conditions.every(c => !evalCondition(c.path, c.value, c.event));
            default:
              return hidden.conditions.every(c => evalCondition(c.path, c.value, c.event));
          }
        } else {
          return evalCondition(hidden.path, hidden.value, hidden.event);
        }
      case "undefined":
        return false;
      default:
        return false;
    }
  };

  const type = isArray(param.type) ? param.type[0] : param.type;
  if (type === "boolean") {
    paramComponent = (
      <BooleanParam
        label={param.title || param.path}
        handleBasicFormParamChange={handleBasicFormParamChange}
        id={id}
        param={param}
      />
    );
  } else if (type === "object") {
    paramComponent = (
      <Subsection
        label={param.title || param.path}
        handleValuesChange={handleValuesChange}
        appValues={appValues}
        param={param}
        allParams={allParams}
        deploymentEvent={deploymentEvent}
      />
    );
  } else if (param.render === "slider") {
    const p = param;
    paramComponent = (
      <SliderParam
        label={param.title || param.path}
        handleBasicFormParamChange={handleBasicFormParamChange}
        id={id}
        param={param}
        min={p.sliderMin || 1}
        max={p.sliderMax || 1000}
        step={p.sliderStep || 1}
        unit={p.sliderUnit || ""}
      />
    );
  } else if (param.render === "textArea") {
    paramComponent = (
      <TextParam
        label={param.title || param.path}
        handleBasicFormParamChange={handleBasicFormParamChange}
        id={id}
        param={param}
        inputType="textarea"
      />
    );
  } else {
    const label = param.title || param.path;
    let inputType = "string";
    if (type === "integer") {
      inputType = "number";
    }
    if (
      type === "string" &&
      (param.render === "password" || label.toLowerCase().includes("password"))
    ) {
      inputType = "password";
    }
    paramComponent = (
      <TextParam
        label={label}
        handleBasicFormParamChange={handleBasicFormParamChange}
        id={id}
        param={param}
        inputType={inputType}
      />
    );
  }

  return (
    <div key={id} hidden={isHidden()} className="basic-deployment-form-param" data-test="param-container">
        {paramComponent}
    </div>
  );
}
