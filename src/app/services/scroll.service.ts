import { Injectable, NgZone } from '@angular/core';
import { fromEvent, Observable, Subject } from 'rxjs';
import { throttleTime } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ScrollService {
  private scrollSubject = new Subject<number>();
  public scroll$ = this.scrollSubject.asObservable();

  constructor(private ngZone: NgZone) {
    this.initScrollListener();
  }

  private initScrollListener() {
    this.ngZone.runOutsideAngular(() => {
      fromEvent(window, 'scroll', { passive: true })
        .pipe(throttleTime(10))
        .subscribe(() => {
          this.ngZone.run(() => {
            this.scrollSubject.next(window.pageYOffset);
          });
        });
    });
  }

  scrollToTop(smooth: boolean = true): void {
    window.scrollTo({
      top: 0,
      behavior: smooth ? 'smooth' : 'auto'
    });
  }

  scrollToElement(elementId: string, offset: number = 100): void {
    const element = document.getElementById(elementId);
    if (element) {
      const headerHeight = document.getElementById('header')?.offsetHeight || 0;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerHeight - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }

  getScrollPosition(): number {
    return window.pageYOffset;
  }
}

