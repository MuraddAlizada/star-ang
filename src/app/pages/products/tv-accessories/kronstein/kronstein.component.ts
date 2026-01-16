import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../../components/header/header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { BackToTopComponent } from '../../../../components/back-to-top/back-to-top.component';
import { BreadcrumbComponent } from '../../../../components/breadcrumb/breadcrumb.component';
import { BreadcrumbItem } from '../../../../services/seo.service';
import { SeoService } from '../../../../services/seo.service';

@Component({
  selector: 'app-kronstein',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './kronstein.component.html',
  styleUrl: './kronstein.component.css'
})
export class KronsteinComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'TV Aksesuarları', route: '/products/tv-accessories' },
    { label: 'TV Kronşteynləri' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'TV Kronşteynləri',
      description: 'Divar üçün möhkəm və etibarlı tutucular. 32-75 düym TV-lər üçün. Bucaq tənzimi və asan quraşdırma.',
      keywords: 'TV kronşteyn, divar tutucu, TV mount, bucaq tənzimi, Bakı',
      url: '/products/tv-accessories/kronstein'
    });
  }
}

