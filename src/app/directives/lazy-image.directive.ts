import { Directive, ElementRef, Input, OnInit, OnDestroy, Renderer2, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appLazyImage]',
  standalone: true
})
export class LazyImageDirective implements OnInit, OnDestroy {
  @Input() appLazyImage: string = '';
  @Input() defaultImage: string = 'assets/images/logo.jpeg';
  
  private observer?: IntersectionObserver;

  constructor(
    private el: ElementRef<HTMLImageElement>,
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const img = this.el.nativeElement;
    
    // Set placeholder or default image
    if (this.defaultImage) {
      this.renderer.setAttribute(img, 'src', this.defaultImage);
    }
    
    // Set loading attribute
    this.renderer.setAttribute(img, 'loading', 'lazy');
    
    // Add data-src attribute
    if (this.appLazyImage) {
      this.renderer.setAttribute(img, 'data-src', this.appLazyImage);
    }

    // Create Intersection Observer
    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const imageSrc = img.getAttribute('data-src');
            if (imageSrc) {
              this.renderer.setAttribute(img, 'src', imageSrc);
              this.renderer.removeAttribute(img, 'data-src');
            }
            this.observer?.unobserve(img);
          }
        });
      }, {
        rootMargin: '50px'
      });

      this.observer.observe(img);
    } else {
      // Fallback for browsers without IntersectionObserver
      if (this.appLazyImage) {
        this.renderer.setAttribute(img, 'src', this.appLazyImage);
      }
    }
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}

