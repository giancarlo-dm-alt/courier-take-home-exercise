/*
 * Put all the polyfill imports in this file. It will be automatically loaded by main.ts and jest
 */
import '@formatjs/intl-durationformat/polyfill.js'; // Dependency of Temporal API
import 'temporal-polyfill/global'; // Temporal API. Deprecates Date in favor of a modern API
import 'reflect-metadata/lite'; // Metadata reflection capabilities
