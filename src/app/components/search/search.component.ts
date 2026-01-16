import { Component, OnInit, OnDestroy, HostListener, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';
import { SearchService } from '../../services/search.service';
import { Product } from '../product-card/product-card.component';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent implements OnInit, OnDestroy {
  @ViewChild('searchInput') searchInput!: ElementRef<HTMLInputElement>;
  
  isOpen = false;
  searchQuery = '';
  searchResults: Product[] = [];
  showResults = false;
  
  private destroy$ = new Subject<void>();

  constructor(
    private searchService: SearchService,
    private elementRef: ElementRef
  ) {}

  ngOnInit() {
    // Handle search input with debounce
    this.searchQuery = '';
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  toggleSearch() {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      setTimeout(() => {
        this.searchInput?.nativeElement?.focus();
      }, 100);
    } else {
      this.closeSearch();
    }
  }

  closeSearch() {
    this.isOpen = false;
    this.searchQuery = '';
    this.searchResults = [];
    this.showResults = false;
  }

  onSearchInput() {
    if (this.searchQuery.trim().length < 2) {
      this.searchResults = [];
      this.showResults = false;
      return;
    }

    this.searchResults = this.searchService.search(this.searchQuery);
    this.showResults = this.searchResults.length > 0;
  }

  onResultClick() {
    this.closeSearch();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target) && this.isOpen) {
      this.closeSearch();
    }
  }

  @HostListener('document:keydown', ['$event'])
  onEscapeKey(event: KeyboardEvent) {
    if (event.key === 'Escape' && this.isOpen) {
      this.closeSearch();
    }
  }

  highlightMatch(text: string, query: string): string {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  }
}

