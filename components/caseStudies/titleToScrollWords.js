export function titleToScrollWords(title, options) {
  return title.split(/\s+/).filter(Boolean).map(text => ({
    text,
    ...(options?.serif ? {
      serif: true
    } : {})
  }));
}