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
  selector: 'app-agilli',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './agilli.component.html',
  styleUrl: './agilli.component.css'
})
export class AgilliComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'Damafonlar', route: '/products/damafonlar' },
    { label: 'Qlazok Kameralar' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'Qlazok Kameralar',
      description: 'Smart və Bluetooth funksiyaları ilə ev təhlükəsizliyi. Yüksək keyfiyyətli görüntü və asan quraşdırma.',
      keywords: 'qlazok kamera, smart kamera, Bluetooth kamera, ev təhlükəsizliyi, Bakı',
      url: '/products/damafonlar/agilli'
    });
  }
}

