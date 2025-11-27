// @ts-check

import eslint from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import tsEslint from 'typescript-eslint';

export default tsEslint.config(
	eslint.configs.recommended,
	tsEslint.configs.recommended,
	tsEslint.configs.stylistic,
	{
		languageOptions: {
			parserOptions: {
				projectService: true,
				tsconfigRootDir: import.meta.dirname
			}
		},
		plugins: {
			'@stylistic': stylistic
		},
		rules: {
			// This rule conflicts with @typescript-eslint/strict-boolean-expressions
			'no-extra-boolean-cast': 'off',
			// Typescript rules or overrides for the recommended
			'@typescript-eslint/no-empty-function': [
				'error',
				{ 'allow': ['private-constructors', 'protected-constructors', 'overrideMethods'] }
			],
			"@typescript-eslint/no-unused-vars": [
				"error",
				{
					"args": "all",
					"argsIgnorePattern": "^_",
					"caughtErrors": "all",
					"caughtErrorsIgnorePattern": "^_",
					"destructuredArrayIgnorePattern": "^_",
					"varsIgnorePattern": "^_",
					"ignoreRestSiblings": true
				}
			],
			// Sometimes the "I" prefix is necessary due to multiple possible implementations (i.e.
			// abstraction vs concretion).
			'@typescript-eslint/interface-name-prefix': 'off',
			'@typescript-eslint/explicit-function-return-type': 'error',
			'@typescript-eslint/consistent-generic-constructors': ['error', 'type-annotation'],
			'@typescript-eslint/strict-boolean-expressions': [
				'error',
				{
					allowString: false,
					allowNumber: false,
					allowNullableObject: false,
					allowNullableBoolean: false,
					allowNullableString: false,
					allowNullableNumber: false,
					allowNullableEnum: false,
					allowAny: false
				}
			],
			'@typescript-eslint/explicit-module-boundary-types': 'error',
			// Too many places with generic code that cannot use templates have issues with "unknown" so
			// we had to disable this rule. Code reviewers should be the ones to spot misuse of "any"
			// type.
			'@typescript-eslint/no-explicit-any': 'off',
			'@typescript-eslint/no-non-null-assertion': 'warn',
			'@typescript-eslint/no-inferrable-types': [
				'error',
				{ ignoreParameters: true, ignoreProperties: true }
			],
			'@typescript-eslint/array-type': [
				'error',
				{ default: 'generic' }
			],
			'@typescript-eslint/no-empty-object-type': [
				'error',
				{ allowInterfaces: 'always' }
			],
			// Stylistic
			'@stylistic/brace-style': ['error', 'stroustrup'],
			'@stylistic/comma-dangle': ['error', 'never'],
			'@stylistic/semi': ['error', 'always'],
			'@stylistic/no-extra-semi': ['error'],
			'@stylistic/quotes': ['error', 'single'],
			'@stylistic/member-delimiter-style': [
				'error',
				{
					multiline: {
						delimiter: 'semi',
						requireLast: true
					},
					singleline: {
						delimiter: 'comma',
						requireLast: false
					},
					multilineDetection: 'brackets'
				}
			],
			'@stylistic/max-len': [
				'error',
				{
					code: 100,
					ignoreComments: false,
					ignoreTrailingComments: false,
					ignoreStrings: true,
					ignoreTemplateLiterals: true,
					ignoreRegExpLiterals: true
				}
			],
			'@stylistic/indent': [
				'error',
				'tab',
				{
					// This is the default, but since we use tabs the dev can have any setting on his/her IDE
					// without causing conflicts.
					tabLength: 4,
					SwitchCase: 1,
					ignoredNodes: [
						'FunctionExpression > .params[decorators.length > 0]',
						'FunctionExpression > .params > :matches(Decorator, :not(:first-child))',
						'ClassBody.body > PropertyDefinition[decorators.length > 0] > .key'
					]
				}
			]
		}
	}
);
