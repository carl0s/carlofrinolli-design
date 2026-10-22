#!/usr/bin/env node
'use strict';
/*
 * CarloFrinolli MCP server — the local adapter (stdio). No deploy, no dependency:
 * any MCP client starts it as a command and talks JSON-RPC over stdin/stdout, one
 * message per line. It reads the files of the clone it sits in, so it always serves
 * the system as it is on disk.
 *
 *   claude mcp add carlofrinolli -- node /absolute/path/to/carlofrinolli-design/tools/mcp-stdio.js
 */
const path = require('path');
const readline = require('readline');
const { load, handle, rpcError } = require('../api/_mcp/core');

const ROOT = path.resolve(__dirname, '..');
const write = (m) => process.stdout.write(JSON.stringify(m) + '\n');

const rl = readline.createInterface({ input: process.stdin, terminal: false });
rl.on('line', (line) => {
  if (!line.trim()) return;
  let msg;
  try { msg = JSON.parse(line); } catch (e) { return write(rpcError(null, -32700, 'Parse error')); }
  let repo;
  try { repo = load(ROOT); } catch (e) { return write(rpcError(msg && msg.id, -32603, 'Internal error: the design system files are not readable')); }
  if (Array.isArray(msg)) {
    const out = msg.map((m) => handle(m, repo)).filter(Boolean);
    if (out.length) write(out);
    return;
  }
  const out = handle(msg, repo);
  if (out) write(out);
});
