import { test } from 'node:test'
import assert from 'node:assert/strict'

import { parseFeed } from './feed.ts'

const xml = `<?xml version="1.0"?><rss><channel>
<item><title>An AI Bot for Your RCS Group Chat</title><link>https://reticulated.net/dailyai/ai-bot-rcs-group-chat/</link>
<pubDate>Mon, 23 Nov 2026 00:00:00 +0000</pubDate><description>&lt;p&gt;A bot &amp;amp; friends&lt;/p&gt;</description></item>
<item><title>Bookmarks with Raindrop MCP</title><link>https://reticulated.net/posts/bookmarks-with-raindrop-mcp/</link>
<pubDate>Wed, 26 Aug 2026 00:00:00 +0000</pubDate><description><![CDATA[Plain text]]></description></item>
</channel></rss>`

test('parses items, decodes entities, strips html, and tags sections', () => {
  const posts = parseFeed(xml)
  assert.equal(posts.length, 2)
  assert.equal(posts[0].summary, 'A bot & friends')
  assert.equal(posts[0].section, 'Daily A.I.')
  assert.equal(posts[0].date, '2026-11-23T00:00:00.000Z')
  assert.equal(posts[1].section, 'Post')
  assert.equal(posts[1].summary, 'Plain text')
})
