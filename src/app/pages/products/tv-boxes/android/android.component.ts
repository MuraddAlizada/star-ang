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
  selector: 'app-android',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './android.component.html',
  styleUrl: './android.component.css'
})
export class AndroidComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'TV Boxlar', route: '/products/tv-boxes' },
    { label: 'Premium Android TV Boxlar' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'Premium Android TV Boxlar',
      description: 'Yüksək keyfiyyətli Android TV Boxlar. Android OS, 4K dəstəyi, WiFi + Ethernet. Minlərlə kanal və tətbiq dəstəyi ilə.',
      keywords: 'Android TV Box, 4K TV Box, WiFi TV Box, streaming, Bakı',
      url: '/products/tv-boxes/android'
    });
  }
}

