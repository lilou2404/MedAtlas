// A tap is only eligible for structure selection if it never became a drag
// or a multi-pointer gesture. OrbitControls handles camera motion separately.
export class TapGesture {
  constructor(threshold = 8) {
    this.threshold = threshold;
    this.points = new Set();
    this.tap = null;
  }
  down(event) {
    this.points.add(event.pointerId);
    this.tap = this.points.size === 1 && event.button === 0
      ? { id: event.pointerId, x: event.clientX, y: event.clientY }
      : null;
  }
  move(event) {
    const t = this.tap;
    if (t && t.id === event.pointerId &&
        Math.hypot(event.clientX - t.x, event.clientY - t.y) >= this.threshold) {
      this.tap = null;
    }
  }
  up(event) {
    this.move(event);
    const ok = this.points.size === 1 && this.tap?.id === event.pointerId;
    this.points.delete(event.pointerId);
    this.tap = null;
    return ok;
  }
  cancel(event) {
    this.points.delete(event.pointerId);
    this.tap = null;
  }
  reset() {
    this.points.clear();
    this.tap = null;
  }
}
