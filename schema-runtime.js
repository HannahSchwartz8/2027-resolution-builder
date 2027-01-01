window.PlanSchema = {
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "required": [
    "version",
    "title",
    "goals"
  ],
  "properties": {
    "version": {
      "const": 1
    },
    "title": {
      "type": "string",
      "minLength": 1
    },
    "theme": {
      "type": "string"
    },
    "identity": {
      "type": "string"
    },
    "words": {
      "type": "array",
      "maxItems": 3,
      "items": {
        "type": "string"
      }
    },
    "goals": {
      "type": "array",
      "minItems": 1,
      "maxItems": 3,
      "items": {
        "type": "object",
        "required": [
          "id",
          "category",
          "title",
          "why",
          "success",
          "actions",
          "fallback",
          "milestones"
        ],
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[A-Za-z0-9_-]{1,60}$"
          },
          "category": {
            "type": "string"
          },
          "title": {
            "type": "string"
          },
          "why": {
            "type": "string"
          },
          "success": {
            "type": "string"
          },
          "actions": {
            "type": "array",
            "minItems": 3,
            "maxItems": 3,
            "items": {
              "type": "object",
              "required": [
                "title",
                "times"
              ],
              "properties": {
                "title": {
                  "type": "string"
                },
                "times": {
                  "type": "integer",
                  "minimum": 1,
                  "maximum": 7
                },
                "routine": {
                  "type": "string",
                  "maxLength": 100
                }
              }
            }
          },
          "fallback": {
            "type": "string"
          },
          "milestones": {
            "type": "array",
            "maxItems": 10,
            "items": {
              "type": "string"
            }
          },
          "metric": {
            "type": [
              "object",
              "null"
            ],
            "required": [
              "unit",
              "baseline",
              "target"
            ],
            "properties": {
              "unit": {
                "type": "string"
              },
              "baseline": {
                "type": "number"
              },
              "target": {
                "type": "number"
              }
            }
          },
          "stretch": {
            "type": "string"
          },
          "monthlyEvidence": {
            "type": "string",
            "maxLength": 500,
            "description": "Agreed evidence of meaningful progress at the end of a typical month; quantitative or qualitative. Optional for legacy plans."
          },
          "juneEvidence": {
            "type": "string",
            "maxLength": 500,
            "description": "Agreed evidence of meaningful progress at June 30; quantitative or qualitative. Optional for legacy plans."
          }
        }
      }
    },
    "motto": {
      "type": "string"
    },
    "reflection2026": {
      "type": "string",
      "maxLength": 500
    },
    "carryPractice": {
      "type": "string",
      "maxLength": 300
    },
    "palette": {
      "type": "string",
      "enum": [
        "",
        "garden",
        "sunrise",
        "ocean"
      ]
    },
    "signatureColor": {
      "type": "string",
      "maxLength": 80,
      "description": "Named signature color corresponding to the actual chosen palette. Optional."
    },
    "themeRationale": {
      "type": "string",
      "maxLength": 400,
      "description": "One or two sentences connecting the named color and palette to the person’s three words and goals. Optional."
    }
  }
};
