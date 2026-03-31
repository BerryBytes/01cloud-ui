import Ajv from "ajv";
import * as jsonpatch from "fast-json-patch";
import { isEmpty, set } from "lodash";
import YAML from "yaml";


const { nullOptions } = require("yaml/types");
nullOptions.nullStr = "";

export function retrieveBasicFormParams(
    defaultValues,
    schema,
    parentPath,
) {
    let params = [];
    if (schema && schema.properties) {
        const properties = schema.properties;
        Object.keys(properties).forEach(propertyKey => {
            const itemPath = `${parentPath || ""}${propertyKey}`;
            const { type, form } = properties[propertyKey];
            if (form) {
                const value = getValue(defaultValues, itemPath, properties[propertyKey].default);
                const param = {
                    ...properties[propertyKey],
                    path: itemPath,
                    type,
                    value,
                    enum: properties[propertyKey].enum?.map(item => item?.toString() ?? ""),
                    children:
                        properties[propertyKey].type === "object"
                            ? retrieveBasicFormParams(defaultValues, properties[propertyKey], `${itemPath}/`)
                            : undefined,
                };
                params = params.concat(param);
            } else {
                if (schema.properties[propertyKey].type === "object") {
                    params = params.concat(
                        retrieveBasicFormParams(defaultValues, properties[propertyKey], `${itemPath}/`),
                    );
                }
            }
        });
    }
    return params;
}

function getDefinedPath(allElementsButTheLast, doc) {
    let currentPath = [];
    let foundUndefined = false;
    allElementsButTheLast.forEach(p => {
        if (!foundUndefined) {
            const pathToEvaluate = currentPath.concat(p);
            const elem = (doc).getIn(pathToEvaluate);
            if (elem === undefined || elem === null) {
                foundUndefined = true;
            } else {
                currentPath = pathToEvaluate;
            }
        }
    });
    return currentPath;
}

function splitPath(path) {
    return (
        (path ?? "")
            .replace(/^\//, "")
            .split("/")
    );
}

function unescapePath(path) {
    return path.map(p => jsonpatch.unescapePathComponent(p));
}

function parsePath(path) {
    return unescapePath(splitPath(path));
}

function parsePathAndValue(doc, path, value) {
    if (isEmpty(doc.contents)) {
        return { value: set({}, path.replace(/^\//, ""), value), splittedPath: [] };
    }
    let splittedPath = splitPath(path);
    const allElementsButTheLast = splittedPath.slice(0, splittedPath.length - 1);
    const parentNode = (doc).getIn(allElementsButTheLast);
    if (parentNode === undefined) {
        const definedPath = getDefinedPath(allElementsButTheLast, doc);
        const remainingPath = splittedPath.slice(definedPath.length + 1);
        value = set({}, remainingPath.join("."), value);
        splittedPath = splittedPath.slice(0, definedPath.length + 1);
    }
    return { splittedPath: unescapePath(splittedPath), value };
}

export function setValue(values, path, newValue) {
    const doc = YAML.parseDocument(values);
    const { splittedPath, value } = parsePathAndValue(doc, path, newValue);
    (doc).setIn(splittedPath, value);
    return doc.toString();
}

export function parseValues(values) {
    return YAML.parseDocument(values).toString();
}

export function deleteValue(values, path) {
    const doc = YAML.parseDocument(values);
    const { splittedPath } = parsePathAndValue(doc, path);
    (doc).deleteIn(splittedPath);
    return doc.contents && !isEmpty((doc.contents).items) ? doc.toString() : "\n";
}

export function getValue(values, path, defaultValue) {
    const doc = YAML.parseDocument(values);
    const splittedPath = parsePath(path);
    const value = (doc).getIn(splittedPath);
    return value === undefined || value === null ? defaultValue : value;
}

export function validate(
    values,
    schema,
) {
    const ajv = new Ajv({ strict: false });
    const valid = ajv.validate(schema, YAML.parse(values));
    return { valid: !!valid, errors: ajv.errors };
}

export function getValueFromEvent(
    e
) {
    let value = e.currentTarget.value;
    switch (e.currentTarget.type) {
        case "checkbox":
            value = e.currentTarget.checked;
            break;
        case "number":
            value = parseInt(value, 10);
            break;
        default:
            break;
    }
    return value;
}