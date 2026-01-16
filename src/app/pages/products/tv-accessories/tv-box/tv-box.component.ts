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
  selector: 'app-tv-box',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './tv-box.component.html',
  styleUrl: './tv-box.component.css'
})
export class TvBoxComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'TV Aksesuarları', route: '/products/tv-accessories' },
    { label: 'DVB-T Receivers' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'DVB-T Receivers',
      description: 'Rəqəmsal kabel yayımı üçün DVB-T receiver cihazları. Orijinal məhsul və Full HD keyfiyyəti.',
      keywords: 'DVB-T receiver, rəqəmsal yayım, Beko, Full HD, Bakı',
      url: '/products/tv-accessories/tv-box'
    });
  }
}

