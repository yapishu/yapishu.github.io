function element(tagName, properties, children = []) {
  return { type: 'element', tagName, properties, children };
}

function player(provider, src, attributes, link) {
  const frame = element('iframe', {
    src, title: provider + ' player', loading: 'lazy', ...attributes,
  });
  link.children = [{ type: 'text', value: 'Open on ' + provider }];
  return element('figure', { className: ['media-embed'] }, [
    frame,
    element('figcaption', {}, [link]),
  ]);
}

function embed(link) {
  const href = link.properties.href;
  if (link.children.length !== 1 || link.children[0].value !== href) return;

  let url;
  try {
    url = new URL(href);
  } catch {
    return;
  }
  if (!['http:', 'https:'].includes(url.protocol)) return;
  const host = url.hostname.replace(/^(www|m|mobile)\./, '');
  const path = url.pathname.replace(/\/$/, '');

  if (host === 'youtube.com' || host === 'youtu.be') {
    const id = host === 'youtu.be' ? path.slice(1)
      : path === '/watch' ? url.searchParams.get('v')
      : path.match(/^\/(?:embed|shorts|live)\/([^/]+)$/)?.[1];
    if (!id || !/^[\w-]{11}$/.test(id)) return;

    const src = new URL('https://www.youtube-nocookie.com/embed/' + id);
    const start = url.searchParams.get('t') || url.searchParams.get('start');
    if (start && /^\d+s?$/.test(start)) src.searchParams.set('start', parseInt(start, 10));
    return player('YouTube', src.href, {
      className: ['youtube'], allow: 'encrypted-media; picture-in-picture', allowFullScreen: true,
    }, link);
  }

  if (host === 'soundcloud.com' && /^\/[^/]+\/(?:sets\/)?[^/]+$/.test(path)) {
    const track = encodeURIComponent('https://soundcloud.com' + path);
    return player('SoundCloud', 'https://w.soundcloud.com/player/?url=' + track, {
      height: path.includes('/sets/') ? 450 : 166,
    }, link);
  }

  if (host === 'x.com' || host === 'twitter.com') {
    if (!/^\/(?:\w+|i\/web)\/status\/\d+$/.test(path)) return;
    link.properties.href = 'https://twitter.com' + path;
    return element('blockquote', { className: ['twitter-tweet'], dataDnt: 'true' }, [link]);
  }
}

// Only transform top-level paragraphs containing a single autolink.
export default function rehypeEmbeds() {
  return (tree) => {
    let hasTweets = false;
    tree.children = tree.children.map((node) => {
      if (node.tagName !== 'p' || node.children.length !== 1) return node;
      const [link] = node.children;
      if (link.tagName !== 'a') return node;
      const media = embed(link);
      if (media?.tagName === 'blockquote') hasTweets = true;
      return media ?? node;
    });
    if (hasTweets) {
      tree.children.push(element('script', { async: true, src: 'https://platform.twitter.com/widgets.js' }));
    }
  };
}
