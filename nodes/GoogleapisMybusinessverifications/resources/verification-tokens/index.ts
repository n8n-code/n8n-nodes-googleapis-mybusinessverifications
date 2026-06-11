import type { INodeProperties } from 'n8n-workflow';

export const verificationTokensDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Verification Tokens"
					]
				}
			},
			"options": [
				{
					"name": "Mybusinessverifications Verification Tokens Generate",
					"value": "Mybusinessverifications Verification Tokens Generate",
					"action": "Mybusinessverifications Verification Tokens Generate",
					"description": "Generates a token for the provided location data as a vetted [partner](https://support.google.com/business/answer/7674102). Throws PERMISSION_DENIED if the caller is not a vetted partner account. Throws FAILED_PRECONDITION if the caller's VettedStatus is INVALID.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/verificationTokens:generate"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1/verificationTokens:generate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Verification Tokens"
					],
					"operation": [
						"Mybusinessverifications Verification Tokens Generate"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "location",
			"type": "json",
			"default": "{\n  \"address\": {\n    \"addressLines\": [\n      null\n    ],\n    \"recipients\": [\n      null\n    ]\n  }\n}",
			"description": "A subset of location info. See the [help center article] (https://support.google.com/business/answer/3038177) for a detailed description of these fields, or the [category endpoint](/my-business/reference/rest/v4/categories) for a list of valid business categories.",
			"routing": {
				"send": {
					"property": "location",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Verification Tokens"
					],
					"operation": [
						"Mybusinessverifications Verification Tokens Generate"
					]
				}
			}
		},
];
