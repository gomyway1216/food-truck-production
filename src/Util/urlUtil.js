const ALLOWED_PROTOCOLS = ['http:', 'https:'];

/**
 * Returns the given URL only when it is an absolute http(s) URL,
 * otherwise undefined so that it is not used as a link target.
 */
export const toSafeHttpUrl = (url) => {
  if (typeof url !== 'string') {
    return undefined;
  }
  try {
    const parsed = new URL(url.trim());
    return ALLOWED_PROTOCOLS.includes(parsed.protocol) ? parsed.href : undefined;
  } catch (e) {
    return undefined;
  }
};
