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
  selector: 'app-4k',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './4k.component.html',
  styleUrl: './4k.component.css'
})
export class FourKComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'TV Boxlar', route: '/products/tv-boxes' },
    { label: 'Android TV Boxlar' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'Android TV Boxlar',
      description: 'Köhnə televizorlarınızı smart edin! Android OS ilə minlərlə kanal, tətbiq və streaming xidməti.',
      keywords: 'Android TV Box, smart TV, streaming, TV kanalları, Bakı',
      url: '/products/tv-boxes/4k'
    });
  }
}

