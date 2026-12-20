#!/usr/bin/env node
import { runInit } from '@agentsconfig/core/init';
runInit().catch(error => { console.error(error.message); process.exitCode = 1; });
