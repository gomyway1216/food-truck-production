import { toSafeHttpUrl } from './urlUtil';

describe('toSafeHttpUrl', () => {
  test('keeps http and https URLs', () => {
    expect(toSafeHttpUrl('https://maps.google.com/?q=1'))
      .toBe('https://maps.google.com/?q=1');
    expect(toSafeHttpUrl('http://example.com/')).toBe('http://example.com/');
    expect(toSafeHttpUrl('  https://example.com/a  ')).toBe('https://example.com/a');
  });

  test('drops URLs with other schemes', () => {
    expect(toSafeHttpUrl('javascript:alert(1)')).toBeUndefined();
    expect(toSafeHttpUrl(' JavaScript:alert(1)')).toBeUndefined();
    expect(toSafeHttpUrl('data:text/html,hi')).toBeUndefined();
    expect(toSafeHttpUrl('vbscript:msgbox(1)')).toBeUndefined();
  });

  test('drops relative, empty and non-string values', () => {
    expect(toSafeHttpUrl('/relative/path')).toBeUndefined();
    expect(toSafeHttpUrl('')).toBeUndefined();
    expect(toSafeHttpUrl(undefined)).toBeUndefined();
    expect(toSafeHttpUrl(null)).toBeUndefined();
  });
});
