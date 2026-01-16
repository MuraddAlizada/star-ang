import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SeoService, BreadcrumbItem } from '../../services/seo.service';

export type { BreadcrumbItem };

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.css'
})
export class BreadcrumbComponent implements OnInit {
  @Input() items: BreadcrumbItem[] = [];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    // Update breadcrumb schema when items change
    if (this.items && this.items.length > 0) {
      this.seoService.setBreadcrumbSchema(this.items);
    }
  }
}

