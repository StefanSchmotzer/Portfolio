import { Directive, ElementRef, OnDestroy, OnInit, inject, signal } from '@angular/core';

/** Adds the class `is-revealed` once the host element has been scrolled into view. */
@Directive({
  selector: '[appScrollReveal]',
  host: { '[class.is-revealed]': 'isRevealed()' },
})
export class Reveal implements OnInit, OnDestroy {
  /** Whether the host element has already been scrolled into view. */
  isRevealed = signal(false);

  private hostElement = inject<ElementRef<HTMLElement>>(ElementRef);
  private revealObserver?: IntersectionObserver;

  /** Starts observing, or reveals immediately if the browser lacks support. */
  ngOnInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.isRevealed.set(true);
      return;
    }
    this.revealObserver = new IntersectionObserver(
      (entries) => this.revealOnEntry(entries),
      { rootMargin: '0px 0px -25% 0px' },
    );
    this.revealObserver.observe(this.hostElement.nativeElement);
  }

  /** Stops observing when the element is destroyed. */
  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }

  /**
   * Reveals the element on its first intersection and stops observing.
   * @param entries - The intersection changes reported by the browser.
   */
  private revealOnEntry(entries: IntersectionObserverEntry[]): void {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    this.isRevealed.set(true);
    this.revealObserver?.disconnect();
  }
}
