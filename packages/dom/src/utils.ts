const HTML_ELEMENT_ALLOWLIST = [
  'div',
  'p',
  'span',
  'br',
  'strong',
  'em',
  'b',
  'i',
  'a',
  'ul',
  'ol',
  'li',
];

const HTML_HREF_PROTOCOLS_ALLOWLIST = ['mailto:', 'https:', 'http:'];

/**
 * Parses a HTML string to a HTMLCollection.
 */
export function htmlStringToCollection(str: string): HTMLCollection {
  if (str.trim() !== '' && !/<[^>]+>/.test(str)) {
    str = `<p>${str}</p>`;
  }

  return sanitizeHtmlString(str);
}

function sanitizeHtmlString(input: string): HTMLCollection {
  const fragment = document.createDocumentFragment();

  const {
    body: { children: elements },
  } = new DOMParser().parseFromString(input, 'text/html');

  for (const element of elements) {
    const result = parseElement(element);
    if (result) fragment.append(result);
  }

  return fragment.children;
}

function parseElement(input: Element): Element | undefined {
  if (!HTML_ELEMENT_ALLOWLIST.includes(input.tagName.toLowerCase())) return;

  const result: Element = document.createElement(input.tagName);

  for (const attr of input.attributes) {
    const name = attr.name.toLowerCase();

    if (name.startsWith('on')) continue;

    if (name === 'href') {
      try {
        const url = new URL(attr.value);

        if (!HTML_HREF_PROTOCOLS_ALLOWLIST.includes(url.protocol))
          throw new Error();
      } catch {
        continue;
      }
    }

    result.setAttribute(name, attr.value);
  }

  for (const child of input.childNodes)
    switch (child.nodeType) {
      case child.TEXT_NODE:
        if (child.textContent?.trim() !== '')
          result.textContent = child.textContent;
        break;
      default:
        const el = parseElement(child as Element);
        if (el) result.appendChild(el);
        break;
    }

  return result;
}
