import { Client as Workflowclient } from '@upstash/workflow';

import { QSTASH_TOKEN, QSTASH_URL} from "./env.js";

export const workflowClient = new Workflowclient({
    baseUrl: QSTASH_URL,
    token: QSTASH_TOKEN,
});