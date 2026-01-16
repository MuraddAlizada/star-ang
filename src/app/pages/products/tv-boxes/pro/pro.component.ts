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
  selector: 'app-pro',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './pro.component.html',
  styleUrl: './pro.component.css'
})
export class ProComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'TV Boxlar', route: '/products/tv-boxes' },
    { label: 'IPTV Xidməti' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'IPTV Xidməti',
      description: 'Peşəkar IPTV xidmətləri. Yüzlərlə TV kanalı, idman kanalları və HD keyfiyyət. 1 illik abunə paketləri.',
      keywords: 'IPTV, TV kanalları, idman kanalları, streaming, abunə, Bakı',
      url: '/products/tv-boxes/pro'
    });
  }
}

