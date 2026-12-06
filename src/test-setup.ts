// Polyfills for running unit tests under jsdom (the default Vitest environment).
// Ionic components such as ion-menu and ion-split-pane query `window.matchMedia`,
// which jsdom does not implement.
if (!window.matchMedia) {
  window.matchMedia = (query: string): MediaQueryList =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => false,
    }) as MediaQueryList;
}

// jsdom has no layout engine. Ionic segments use this browser API to reveal the active tab.
// Actual scrolling is exercised by the Playwright mobile browser tests.
if (!Element.prototype.scrollTo) {
  Object.defineProperty(Element.prototype, 'scrollTo', {
    configurable: true,
    value(this: Element, optionsOrX: ScrollToOptions | number = {}, y = 0): void {
      const position = typeof optionsOrX === 'number' ? { left: optionsOrX, top: y } : optionsOrX;
      this.scrollLeft = position.left ?? this.scrollLeft;
      this.scrollTop = position.top ?? this.scrollTop;
    },
  });
}
