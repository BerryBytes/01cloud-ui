import React from "react";
import AceEditor from "react-ace";

import "ace-builds/src-noconflict/ext-searchbox";
import "ace-builds/src-noconflict/mode-yaml";
import "ace-builds/src-noconflict/theme-solarized_dark";
import "ace-builds/src-noconflict/theme-xcode";


export function AdvancedDeploymentForm(props) {
    let timeout;
    const onChange = (value) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => props.handleValuesChange(value), 500);
    };

    return (
        <div className="deployment-form-tabs-data" data-test="main-container">
            <AceEditor
                data-test="editor-container"
                mode="yaml"
                theme={"xcode"}
                width="100%"
                onChange={onChange}
                setOptions={{ showPrintMargin: false }}
                editorProps={{ $blockScrolling: Infinity }}
                value={props.appValues}
                className="editor"
                fontSize="15px"
                style={{borderRadius: 16}}
            />
            {props.children}
        </div>
    );
}

export default AdvancedDeploymentForm;
