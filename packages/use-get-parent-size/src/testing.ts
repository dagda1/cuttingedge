export class ResizeObserverStub implements ResizeObserver {
  static readonly instances: ResizeObserverStub[] = [];

  observed: Element[] = [];
  disconnected = false;
  private readonly callback: ResizeObserverCallback;

  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
    ResizeObserverStub.instances.push(this);
  }

  observe = (element: Element): void => {
    this.observed.push(element);
  };

  unobserve = (element: Element): void => {
    this.observed = this.observed.filter((observed) => observed !== element);
  };

  disconnect = (): void => {
    this.disconnected = true;
  };

  resize(width: number, height: number): void {
    const entry = { contentRect: new DOMRectReadOnly(0, 0, width, height) } as ResizeObserverEntry;

    this.callback([entry], this);
  }
}

export function resizeObservers(): readonly ResizeObserverStub[] {
  return ResizeObserverStub.instances;
}

export function resetResizeObservers(): void {
  ResizeObserverStub.instances.length = 0;
}

export function resizeTo(width: number, height: number): void {
  const observers = resizeObservers();

  observers[observers.length - 1].resize(width, height);
}

globalThis.ResizeObserver = ResizeObserverStub;
