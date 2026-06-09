import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Get Number Insight Async",
					"value": "Get Number Insight Async",
					"action": "Advanced Number Insight (async)",
					"description": "Provides [advanced number insight](/number-insight/overview#basic-standard-and-advanced-apis) number information **asynchronously** using the URL specified in the `callback` parameter.  recommends asynchronous use of the Number Insight Advanced API, to avoid timeouts.\n\nNote that this endpoint also supports `POST` requests.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/advanced/async/{{$parameter[\"format\"]}}"
						}
					}
				},
				{
					"name": "Get Number Insight Advanced",
					"value": "Get Number Insight Advanced",
					"action": "Advanced Number Insight (sync)",
					"description": "Provides [advanced number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number synchronously, in the same way that the basic and standard endpoints do.\n\nVonage recommends accessing the Advanced API **asynchronously** using the `/advanced/async` endpoint, to avoid timeouts.\n\nNote that this endpoint also supports `POST` requests.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/advanced/{{$parameter[\"format\"]}}"
						}
					}
				},
				{
					"name": "Get Number Insight Basic",
					"value": "Get Number Insight Basic",
					"action": "Basic Number Insight",
					"description": "Provides [basic number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number.\n\nNote that this endpoint also supports `POST` requests.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/basic/{{$parameter[\"format\"]}}"
						}
					}
				},
				{
					"name": "Get Number Insight Standard",
					"value": "Get Number Insight Standard",
					"action": "Standard Number Insight",
					"description": "Provides [standard number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number.\n\nNote that this endpoint also supports `POST` requests.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/standard/{{$parameter[\"format\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /advanced/async/{format}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Async"
					]
				}
			}
		},
		{
			"displayName": "Callback",
			"name": "callback",
			"required": true,
			"description": "The callback URL",
			"default": "https://example.com/callback",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "callback",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Async"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"required": true,
			"description": "A single phone number that you need insight about in national or international format.",
			"default": "447700900000",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Async"
					]
				}
			}
		},
		{
			"displayName": "Country",
			"name": "country",
			"description": "If a number does not have a country code or is uncertain, set the two-character country code. This code must be in ISO 3166-1 alpha-2 format and in upper case. For example, GB or US. If you set country and number is already in [E.164](https://en.wikipedia.org/wiki/E.164) format, country must match the country code in number.",
			"default": "GB",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "country",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Async"
					]
				}
			}
		},
		{
			"displayName": "Cnam",
			"name": "cnam",
			"description": "Indicates if the name of the person who owns the phone number should be looked up and returned in the response. Set to true to receive phone number owner name in the response. This features is available for US numbers only and incurs an additional charge.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "cnam",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Async"
					]
				}
			}
		},
		{
			"displayName": "Ip",
			"name": "ip",
			"description": "This parameter is deprecated as we are no longer able to retrieve reliable IP data globally from carriers. ",
			"default": "123.0.0.255",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Async"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Async"
					]
				}
			}
		},
		{
			"displayName": "API Secret",
			"name": "security_apisecret",
			"type": "string",
			"default": "",
			"description": "You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_secret",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Async"
					]
				}
			}
		},
		{
			"displayName": "GET /advanced/{format}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Advanced"
					]
				}
			}
		},
		{
			"displayName": "Real Time Data",
			"name": "real_time_data",
			"description": "A boolean to choose whether to get real time data back in the response.",
			"default": "true",
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "real_time_data",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Advanced"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"required": true,
			"description": "A single phone number that you need insight about in national or international format.",
			"default": "447700900000",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Advanced"
					]
				}
			}
		},
		{
			"displayName": "Country",
			"name": "country",
			"description": "If a number does not have a country code or is uncertain, set the two-character country code. This code must be in ISO 3166-1 alpha-2 format and in upper case. For example, GB or US. If you set country and number is already in [E.164](https://en.wikipedia.org/wiki/E.164) format, country must match the country code in number.",
			"default": "GB",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "country",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Advanced"
					]
				}
			}
		},
		{
			"displayName": "Cnam",
			"name": "cnam",
			"description": "Indicates if the name of the person who owns the phone number should be looked up and returned in the response. Set to true to receive phone number owner name in the response. This features is available for US numbers only and incurs an additional charge.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "cnam",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Advanced"
					]
				}
			}
		},
		{
			"displayName": "Ip",
			"name": "ip",
			"description": "This parameter is deprecated as we are no longer able to retrieve reliable IP data globally from carriers. ",
			"default": "123.0.0.255",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Advanced"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Advanced"
					]
				}
			}
		},
		{
			"displayName": "API Secret",
			"name": "security_apisecret",
			"type": "string",
			"default": "",
			"description": "You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_secret",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Advanced"
					]
				}
			}
		},
		{
			"displayName": "GET /basic/{format}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Basic"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"required": true,
			"description": "A single phone number that you need insight about in national or international format.",
			"default": "447700900000",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Basic"
					]
				}
			}
		},
		{
			"displayName": "Country",
			"name": "country",
			"description": "If a number does not have a country code or is uncertain, set the two-character country code. This code must be in ISO 3166-1 alpha-2 format and in upper case. For example, GB or US. If you set country and number is already in [E.164](https://en.wikipedia.org/wiki/E.164) format, country must match the country code in number.",
			"default": "GB",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "country",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Basic"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Basic"
					]
				}
			}
		},
		{
			"displayName": "API Secret",
			"name": "security_apisecret",
			"type": "string",
			"default": "",
			"description": "You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_secret",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Basic"
					]
				}
			}
		},
		{
			"displayName": "GET /standard/{format}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Standard"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"required": true,
			"description": "A single phone number that you need insight about in national or international format.",
			"default": "447700900000",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Standard"
					]
				}
			}
		},
		{
			"displayName": "Country",
			"name": "country",
			"description": "If a number does not have a country code or is uncertain, set the two-character country code. This code must be in ISO 3166-1 alpha-2 format and in upper case. For example, GB or US. If you set country and number is already in [E.164](https://en.wikipedia.org/wiki/E.164) format, country must match the country code in number.",
			"default": "GB",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "country",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Standard"
					]
				}
			}
		},
		{
			"displayName": "Cnam",
			"name": "cnam",
			"description": "Indicates if the name of the person who owns the phone number should be looked up and returned in the response. Set to true to receive phone number owner name in the response. This features is available for US numbers only and incurs an additional charge.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "cnam",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Standard"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "You can find your API key in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Standard"
					]
				}
			}
		},
		{
			"displayName": "API Secret",
			"name": "security_apisecret",
			"type": "string",
			"default": "",
			"description": "You can find your API secret in your [account overview](https://dashboard.nexmo.com/account-overview)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_secret",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Number Insight Standard"
					]
				}
			}
		},
];
