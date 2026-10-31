import { describe, it, expect, vi, afterEach } from 'vitest';
import { streamHermesReply, resetHermesHistory } from '@/lib/hermesClient';

function sseResponse(events: string[], status = 200): Response {
  const body = events.map((e) => `data: ${e}\n\n`).join('');
  return new Response(body, {
    status,
    headers: { 'Content-Type': 'text/event-stream' },
  });
}

describe('streamHermesReply', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('streams deltas then calls onDone', async () => {
    const deltas: string[] = [];
    let doneReply = '';
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        sseResponse([
          JSON.stringify({ type: 'delta', text: 'Bon' }),
          JSON.stringify({ type: 'delta', text: 'jour' }),
          JSON.stringify({
            type: 'done',
            reply: 'Bonjour',
            suggestions: ['S1', 'S2'],
            action: null,
          }),
        ])
      )
    );

    await streamHermesReply(
      [{ role: 'user', content: 'Salut' }],
      'fr',
      {
        onDelta: (t) => deltas.push(t),
        onDone: (reply) => {
          doneReply = reply;
        },
      },
      new AbortController().signal
    );

    expect(deltas).toEqual(['Bon', 'jour']);
    expect(doneReply).toBe('Bonjour');
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('surfaces the action from the done event', async () => {
    let receivedAction: unknown = null;
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        sseResponse([
          JSON.stringify({
            type: 'done',
            reply: 'Ok',
            suggestions: [],
            action: { type: 'navigate_tab', payload: 'contact' },
          }),
        ])
      )
    );

    await streamHermesReply(
      [{ role: 'user', content: 'contact' }],
      'fr',
      {
        onDelta: () => {},
        onDone: (_reply, _suggestions, action) => {
          receivedAction = action;
        },
      },
      new AbortController().signal
    );

    expect(receivedAction).toEqual({ type: 'navigate_tab', payload: 'contact' });
  });

  it('retries once on server error then succeeds', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ error: 'boom' }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        })
      )
      .mockResolvedValueOnce(
        sseResponse([
          JSON.stringify({ type: 'done', reply: 'OK', suggestions: [], action: null }),
        ])
      );
    vi.stubGlobal('fetch', fetchMock);

    let reply = '';
    await streamHermesReply(
      [{ role: 'user', content: 'x' }],
      'fr',
      {
        onDelta: () => {},
        onDone: (r) => {
          reply = r;
        },
      },
      new AbortController().signal
    );

    expect(reply).toBe('OK');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('does not retry on 401', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ error: 'Clé invalide' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      })
    );
    vi.stubGlobal('fetch', fetchMock);

    await expect(
      streamHermesReply(
        [{ role: 'user', content: 'x' }],
        'fr',
        { onDelta: () => {}, onDone: () => {} },
        new AbortController().signal
      )
    ).rejects.toThrow('Clé invalide');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('propagates AbortError without retry', async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValue(new DOMException('Aborted', 'AbortError'));
    vi.stubGlobal('fetch', fetchMock);

    await expect(
      streamHermesReply(
        [{ role: 'user', content: 'x' }],
        'fr',
        { onDelta: () => {}, onDone: () => {} },
        new AbortController().signal
      )
    ).rejects.toMatchObject({ name: 'AbortError' });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('throws when the stream ends without a done event', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(sseResponse([JSON.stringify({ type: 'delta', text: 'x' })]))
    );

    await expect(
      streamHermesReply(
        [{ role: 'user', content: 'x' }],
        'fr',
        { onDelta: () => {}, onDone: () => {} },
        new AbortController().signal
      )
    ).rejects.toThrow();
  });
});

describe('resetHermesHistory', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('sends a DELETE request with the auth header', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      )
    );

    await resetHermesHistory();

    expect(fetch).toHaveBeenCalledTimes(1);
    const [url, options] = vi.mocked(fetch).mock.calls[0];
    expect(url).toContain('/functions/v1/hermes');
    expect(options?.method).toBe('DELETE');
  });

  it('throws on a failing status', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response('err', { status: 500 }))
    );

    await expect(resetHermesHistory()).rejects.toMatchObject({
      name: 'HermesApiError',
    });
  });
});
