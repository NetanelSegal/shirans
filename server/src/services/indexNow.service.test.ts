import { afterEach, describe, expect, it, vi } from 'vitest';
import { articleUrl, INDEXNOW_KEY, notifyIndexNow } from './indexNow.service';

vi.mock('../middleware/logger', () => ({ default: { info: vi.fn(), warn: vi.fn() } }));

describe('notifyIndexNow', () => {
  const originalEnv = process.env.NODE_ENV;
  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
    vi.unstubAllGlobals();
  });

  it('pings IndexNow with the page and the blog index in production', () => {
    process.env.NODE_ENV = 'production';
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', fetchMock);

    notifyIndexNow([articleUrl('בית-פרטי')]);

    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.indexnow.org/indexnow');
    const body = JSON.parse(init.body);
    expect(body).toMatchObject({
      host: 'shiran-gilad.com',
      key: INDEXNOW_KEY,
      keyLocation: `https://shiran-gilad.com/${INDEXNOW_KEY}.txt`,
    });
    expect(body.urlList).toEqual([
      `https://shiran-gilad.com/blog/${encodeURIComponent('בית-פרטי')}`,
      'https://shiran-gilad.com/blog',
    ]);
  });

  it('does nothing outside production', () => {
    process.env.NODE_ENV = 'test';
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    notifyIndexNow([articleUrl('kitchen')]);

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('never throws when the ping fails', async () => {
    process.env.NODE_ENV = 'production';
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    expect(() => notifyIndexNow([articleUrl('kitchen')])).not.toThrow();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
});
