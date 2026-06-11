import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { locationsDescription } from './resources/locations';
import { verificationTokensDescription } from './resources/verification-tokens';

export class GoogleapisMybusinessverifications implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Mybusinessverifications',
		name: 'N8nDevGoogleapisMybusinessverifications',
		icon: { light: 'file:./googleapis-mybusinessverifications.svg', dark: 'file:./googleapis-mybusinessverifications.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Business Verifications API manages location verification actions.',
		defaults: { name: 'Googleapis Mybusinessverifications' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisMybusinessverificationsApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Locations",
					"value": "Locations",
					"description": ""
				},
				{
					"name": "Verification Tokens",
					"value": "Verification Tokens",
					"description": ""
				}
			],
			"default": ""
		},
		...locationsDescription,
		...verificationTokensDescription
		],
	};
}
