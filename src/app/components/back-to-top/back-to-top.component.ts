import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollService } from '../../services/scroll.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-back-to-top',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './back-to-top.component.html',
  styleUrl: './back-to-top.component.css'
})
export class BackToTopComponent implements OnInit, OnDestroy {
  isVisible = false;
  private destroy$ = new Subject<void>();

  constructor(private scrollService: ScrollService) {}

  ngOnInit() {
    this.scrollService.scroll$
      .pipe(takeUntil(this.destroy$))
      .subscribe(scrollPosition => {
        this.isVisible = scrollPosition > 500;
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  scrollToTop() {
    this.scrollService.scrollToTop();
  }
}

