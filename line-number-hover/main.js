const { Plugin } = require("obsidian");
const { ViewPlugin } = require("@codemirror/view");

const gutterSelector = ".cm-gutter.cm-lineNumbers";
const hoverClass = "ss-hovered-line-number";

const lineNumberHover = ViewPlugin.fromClass(class {
  constructor(view) {
    this.view = view;
    this.document = view.dom.ownerDocument;
    this.window = this.document.defaultView;
    this.pointer = null;
    this.highlighted = null;
    this.frame = null;

    view.scrollDOM.addEventListener("pointermove", this.move, { passive: true });
    view.scrollDOM.addEventListener("pointerleave", this.clear);
    view.scrollDOM.addEventListener("pointercancel", this.clear);
    view.scrollDOM.addEventListener("scroll", this.schedule, { passive: true });
    this.window.addEventListener("blur", this.clear);
  }

  move = (event) => {
    if (event.pointerType === "touch") {
      this.clear();
      return;
    }
    this.pointer = { x: event.clientX, y: event.clientY };
    this.schedule();
  };

  schedule = () => {
    if (this.pointer && this.frame === null) {
      this.frame = this.window.requestAnimationFrame(this.refresh);
    }
  };

  refresh = () => {
    this.frame = null;
    const gutter = this.view.scrollDOM.querySelector(gutterSelector);
    if (!this.pointer || !gutter) {
      this.highlight(null);
      return;
    }

    const { x, y } = this.pointer;
    const target = this.document.elementFromPoint(x, y);
    if (!this.view.contentDOM.contains(target) && !gutter.contains(target)) {
      this.highlight(null);
      return;
    }

    // The native gutter already accounts for wrapping, folds, and viewport changes.
    const bounds = gutter.getBoundingClientRect();
    const atRow = this.document.elementFromPoint(bounds.left + bounds.width / 2, y);
    const number = atRow?.closest(".cm-gutterElement");
    this.highlight(number?.parentElement === gutter ? number : null);
  };

  highlight(number) {
    if (this.highlighted === number) return;

    this.highlighted?.classList.remove(hoverClass);
    this.highlighted = number;
    number?.classList.add(hoverClass);
  }

  clear = () => {
    this.pointer = null;
    if (this.frame !== null) {
      this.window.cancelAnimationFrame(this.frame);
      this.frame = null;
    }
    this.highlight(null);
  };

  update(update) {
    if (update.geometryChanged || update.viewportChanged) this.schedule();
  }

  destroy() {
    this.clear();
    this.view.scrollDOM.removeEventListener("pointermove", this.move);
    this.view.scrollDOM.removeEventListener("pointerleave", this.clear);
    this.view.scrollDOM.removeEventListener("pointercancel", this.clear);
    this.view.scrollDOM.removeEventListener("scroll", this.schedule);
    this.window.removeEventListener("blur", this.clear);
  }
});

module.exports = class SoftSyntaxLineNumberHover extends Plugin {
  onload() {
    this.registerEditorExtension(lineNumberHover);
  }
};
