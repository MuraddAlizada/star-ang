import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../../components/header/header.component';
import { FooterComponent } from '../../../../components/footer/footer.component';
import { BackToTopComponent } from '../../../../components/back-to-top/back-to-top.component';
import { BreadcrumbComponent } from '../../../../components/breadcrumb/breadcrumb.component';
import { SeoService, BreadcrumbItem } from '../../../../services/seo.service';

@Component({
  selector: 'app-wifi',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './wifi.component.html',
  styleUrl: './wifi.component.css'
})
export class WifiComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'Kameralar', route: '/products/cameras' },
    { label: 'WiFi Kameralar' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'WiFi Kameralar',
      description: 'WiFi IP kameralar - simsiz bağlantı ilə asanlıqla quraşdırın. Telefondan canlı izləyin və idarə edin. 1080p HD, gecə görüntüsü, mobil tətbiq dəstəyi.',
      keywords: 'WiFi kamera, IP kamera, simsiz kamera, 1080p kamera, gecə görüntüsü, mobil kamera, təhlükəsizlik kamerası, Bakı',
      url: '/products/cameras/wifi',
      breadcrumbs: this.breadcrumbItems
    });
  }
}

