import type { INodeProperties } from 'n8n-workflow';

export const locationsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					]
				}
			},
			"options": [
				{
					"name": "Mybusinessverifications Locations Fetch Verification Options",
					"value": "Mybusinessverifications Locations Fetch Verification Options",
					"action": "Mybusinessverifications Locations Fetch Verification Options",
					"description": "Reports all eligible verification options for a location in a specific language.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"location\"]}}:fetchVerificationOptions"
						}
					}
				},
				{
					"name": "Mybusinessverifications Locations Get Voice Of Merchant State",
					"value": "Mybusinessverifications Locations Get Voice Of Merchant State",
					"action": "Mybusinessverifications Locations Get Voice Of Merchant State",
					"description": "Gets the VoiceOfMerchant state.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"name\"]}}/VoiceOfMerchantState"
						}
					}
				},
				{
					"name": "Mybusinessverifications Locations Verifications Complete",
					"value": "Mybusinessverifications Locations Verifications Complete",
					"action": "Mybusinessverifications Locations Verifications Complete",
					"description": "Completes a `PENDING` verification. It is only necessary for non `AUTO` verification methods. `AUTO` verification request is instantly `VERIFIED` upon creation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"name\"]}}:complete"
						}
					}
				},
				{
					"name": "Mybusinessverifications Locations Verify",
					"value": "Mybusinessverifications Locations Verify",
					"action": "Mybusinessverifications Locations Verify",
					"description": "Starts the verification process for a location.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"name\"]}}:verify"
						}
					}
				},
				{
					"name": "Mybusinessverifications Locations Verifications List",
					"value": "Mybusinessverifications Locations Verifications List",
					"action": "Mybusinessverifications Locations Verifications List",
					"description": "List verifications of a location, ordered by create time.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v1/{{$parameter[\"parent\"]}}/verifications"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1/{location}:fetchVerificationOptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Fetch Verification Options"
					]
				}
			}
		},
		{
			"displayName": "Location",
			"name": "location",
			"required": true,
			"description": "Required. The location to verify.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Fetch Verification Options"
					]
				}
			}
		},
		{
			"displayName": "Context",
			"name": "context",
			"type": "json",
			"default": "{\n  \"address\": {\n    \"addressLines\": [\n      null\n    ],\n    \"recipients\": [\n      null\n    ]\n  }\n}",
			"description": "Additional data for service business verification.",
			"routing": {
				"send": {
					"property": "context",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Fetch Verification Options"
					]
				}
			}
		},
		{
			"displayName": "Language Code",
			"name": "languageCode",
			"type": "string",
			"default": "",
			"description": "Required. The BCP 47 language code representing the language that is to be used for the verification process. Available options vary by language.",
			"routing": {
				"send": {
					"property": "languageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Fetch Verification Options"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{name}/VoiceOfMerchantState",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Get Voice Of Merchant State"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. Resource name of the location.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Get Voice Of Merchant State"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{name}:complete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verifications Complete"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. Resource name of the verification to complete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verifications Complete"
					]
				}
			}
		},
		{
			"displayName": "Pin",
			"name": "pin",
			"type": "string",
			"default": "",
			"description": "Required. PIN code received by the merchant to complete the verification.",
			"routing": {
				"send": {
					"property": "pin",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verifications Complete"
					]
				}
			}
		},
		{
			"displayName": "POST /v1/{name}:verify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verify"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"description": "Required. Resource name of the location to verify.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verify"
					]
				}
			}
		},
		{
			"displayName": "Context",
			"name": "context",
			"type": "json",
			"default": "{\n  \"address\": {\n    \"addressLines\": [\n      null\n    ],\n    \"recipients\": [\n      null\n    ]\n  }\n}",
			"description": "Additional data for service business verification.",
			"routing": {
				"send": {
					"property": "context",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verify"
					]
				}
			}
		},
		{
			"displayName": "Email Address",
			"name": "emailAddress",
			"type": "string",
			"default": "",
			"description": "Optional. The input for EMAIL method. Email address where the PIN should be sent to. An email address is accepted only if it is one of the addresses provided by FetchVerificationOptions. If the EmailVerificationData has is_user_name_editable set to true, the client may specify a different user name (local-part) but must match the domain name.",
			"routing": {
				"send": {
					"property": "emailAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verify"
					]
				}
			}
		},
		{
			"displayName": "Language Code",
			"name": "languageCode",
			"type": "string",
			"default": "",
			"description": "Optional. The BCP 47 language code representing the language that is to be used for the verification process.",
			"routing": {
				"send": {
					"property": "languageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verify"
					]
				}
			}
		},
		{
			"displayName": "Mailer Contact",
			"name": "mailerContact",
			"type": "string",
			"default": "",
			"description": "Optional. The input for ADDRESS method. Contact name the mail should be sent to.",
			"routing": {
				"send": {
					"property": "mailerContact",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verify"
					]
				}
			}
		},
		{
			"displayName": "Method",
			"name": "method",
			"type": "options",
			"default": "VERIFICATION_METHOD_UNSPECIFIED",
			"description": "Required. Verification method.",
			"options": [
				{
					"name": "VERIFICATION METHOD UNSPECIFIED",
					"value": "VERIFICATION_METHOD_UNSPECIFIED"
				},
				{
					"name": "ADDRESS",
					"value": "ADDRESS"
				},
				{
					"name": "EMAIL",
					"value": "EMAIL"
				},
				{
					"name": "PHONE CALL",
					"value": "PHONE_CALL"
				},
				{
					"name": "SMS",
					"value": "SMS"
				},
				{
					"name": "AUTO",
					"value": "AUTO"
				},
				{
					"name": "VETTED PARTNER",
					"value": "VETTED_PARTNER"
				}
			],
			"routing": {
				"send": {
					"property": "method",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verify"
					]
				}
			}
		},
		{
			"displayName": "Phone Number",
			"name": "phoneNumber",
			"type": "string",
			"default": "",
			"description": "Optional. The input for PHONE_CALL/SMS method The phone number that should be called or be sent SMS to. It must be one of the phone numbers in the eligible options.",
			"routing": {
				"send": {
					"property": "phoneNumber",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verify"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "token",
			"type": "json",
			"default": "{}",
			"description": "Token generated by a vetted [partner](https://support.google.com/business/answer/7674102).",
			"routing": {
				"send": {
					"property": "token",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verify"
					]
				}
			}
		},
		{
			"displayName": "GET /v1/{parent}/verifications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verifications List"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. Resource name of the location that verification requests belong to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verifications List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "pageSize",
			"description": "How many verification to include per page. Minimum is 1, and the default and maximum page size is 100.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verifications List"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "pageToken",
			"description": "If specified, returns the next page of verifications.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "pageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Locations"
					],
					"operation": [
						"Mybusinessverifications Locations Verifications List"
					]
				}
			}
		},
];
