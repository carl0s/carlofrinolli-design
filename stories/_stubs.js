// jsdom has no <dialog> methods and no Popover API (checked: showModal, close, showPopover are undefined).
// These stand-ins record the call so a test can see the story's wiring. They do not model the browser's
// focus trap, Escape, focus return or light dismiss: those are native, and a test here can't see them.
// Not a story file and not a test file.
export function installBrowserStubs() {
  const D = globalThis.HTMLDialogElement.prototype;
  if (!D.showModal) {
    D.showModal = function showModal() { this.setAttribute('open', ''); };
    D.close = function close() {
      if (!this.hasAttribute('open')) return;
      this.removeAttribute('open');
      this.dispatchEvent(new Event('close'));
    };
  }
  const H = globalThis.HTMLElement.prototype;
  if (!H.showPopover) {
    H.showPopover = function showPopover() { this.setAttribute('data-popover-open', ''); };
    H.hidePopover = function hidePopover() { this.removeAttribute('data-popover-open'); };
    H.togglePopover = function togglePopover() { return this.hasAttribute('data-popover-open') ? this.hidePopover() : this.showPopover(); };
  }
}
export const isPopoverOpen = (node) => node.hasAttribute('data-popover-open');
