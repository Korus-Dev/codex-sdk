import type { CodexAppServerClient, v2 } from '@korus-dev/codex-sdk';

// The caller starts and initializes the connection once.
export async function listThreads(client: CodexAppServerClient): Promise<v2.Thread[]> {
  const threads: v2.Thread[] = [];
  let cursor: string | null = null;
  do {
    const page: v2.ThreadListResponse = await client.request('thread/list', {
      cursor, limit: 50, archived: false, sortKey: 'updated_at',
    });
    threads.push(...page.data);
    cursor = page.nextCursor;
  } while (cursor !== null);
  return threads;
}

export async function readHistory(client: CodexAppServerClient, threadId: string) {
  // Reading metadata/history does not resume the thread or submit a turn.
  const { thread } = await client.request('thread/read', { threadId, includeTurns: false });
  const turns: v2.ThreadTurnsListTurn[] = [];
  let cursor: string | null = null;
  do {
    const page: v2.ThreadTurnsListResponse = await client.request('thread/turns/list', {
      threadId, cursor, limit: 50, sortDirection: 'asc', itemsView: 'summary',
    });
    turns.push(...page.data);
    cursor = page.nextCursor;
  } while (cursor !== null);
  return { thread, turns };
}

// Requires experimentalApi. A null result means the caller needs the original items.
export async function readTurnMetadata(
  client: CodexAppServerClient, threadId: string, turn: v2.ThreadTurnsListTurn,
): Promise<v2.ThreadMetadataEntry[] | null> {
  if (!turn.metadata) return null;
  const entries = [...turn.metadata.data];
  let cursor = turn.metadata.nextCursor;
  while (cursor !== null) {
    const page: v2.ThreadMetadataListResponse = await client.request('thread/metadata/list', {
      threadId, turnId: turn.id, cursor,
    });
    if (page.unavailableTurnIds.includes(turn.id)) return null;
    entries.push(...page.data);
    cursor = page.nextCursor;
  }
  return entries;
}

export async function resumeThread(client: CodexAppServerClient, threadId: string) {
  // Preserve backend settings by omitting model/provider overrides.
  return client.request('thread/resume', { threadId, excludeTurns: true });
}
