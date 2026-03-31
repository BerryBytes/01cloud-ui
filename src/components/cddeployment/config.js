/* istanbul ignore next */
export const config = {
  "type": "object",
  "properties": {
    "rollingUpdate": {
      "type": "object",
      "title": "Rolling update",
      "form": true,
      "properties": {
        "maxSurge": {
          "type": "number",
          "value": 1,
          "form": true,
          "title": "Max Surge",
          "description": "Allowed only numbers"
        },
        "maxUnavailable": {
          "type": "number",
          "value": 1,
          "form": true,
          "title": "Max Unavailable",
          "description": "Allowed only numbers"
        }
      }
    },
    "canary": {
      "type": "object",
      "title": "Canary",
      "form": true,
      "properties": {
        "analysis": {
          "type": "object",
          "title": "Analysis",
          "form": true,
          "properties": {
            "interval": {
              "type": "string",
              "value": "30s",
              "title": "Interval",
              "description": "Interval value for canary deployment"
            },
            "threshold": {
              "type": "number",
              "value": 5,
              "title": "Threshold",
              "description": "Threshold value for canary deployment"
            },
            "maxWeight": {
              "type": "number",
              "value": 50,
              "title": "Max Weight",
              "description": "Max weight value ranging from 0 to 100 %"
            },
            "stepWeight": {
              "type": "number",
              "value": 5,
              "title": "Step Weight",
              "description": "Step weight value for canary deployment"
            },
            "metrics": {
              "type": "object",
              "properties": {
                "thresholdRangeMin": {
                  "type": "number",
                  "value": 99,
                  "title": "Minimum threshold",
                  "description": "Minimum threshold range"
                },
                "thresholdRangeMinInterval": {
                  "type": "string",
                  "value": "1m",
                  "title": "Minimum threshold interval",
                  "description": "Minimum threshold interval"
                },
                "thresholdRangeMax": {
                  "type": "number",
                  "value": 500,
                  "title": "Minimum threshold",
                  "description": "Minimum threshold range"
                },
                "thresholdRangeMaxInterval": {
                  "type": "string",
                  "value": "1m",
                  "title": "Maximum threshold interval",
                  "description": "Maximum threshold interval"
                }
              }
            }
          }
        }
      }
    },
    "AB-Testing": {
      "type": "object",
      "title": "AB - Testing",
      "form": true,
      "properties": {
        "analysis": {
          "type": "object",
          "title": "Analysis",
          "form": true,
          "properties": {
            "interval": {
              "type": "string",
              "value": "1m",
              "title": "Interval",
              "description": "Interval value for canary deployment"
            },
            "iterations": {
              "type": "number",
              "value": 10,
              "title": "Iterations",
              "description": "Iterations value for ab-testing deployment"
            },
            "match": {
              "type": "object",
              "properties": {
                "headersXCanaryExact": {
                  "type": "string",
                  "value": "insider",
                  "title": "X-canary header : exact",
                  "description": "X-canary header"
                }
              }
            }
          }
        }
      }
    }
  }
}