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
  selector: 'app-pultlar',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './pultlar.component.html',
  styleUrl: './pultlar.component.css'
})
export class PultlarComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'TV Aksesuarları', route: '/products/tv-accessories' },
    { label: 'Pultlar & Aksesuarlar' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'Pultlar & Aksesuarlar',
      description: 'Universal pultlar, simsiz klaviaturalar və digər aksesuarlar. Bluetooth dəstəyi və çox dilli dəstək.',
      keywords: 'TV pultu, universal pult, simsiz klaviatura, Bluetooth aksesuar, Bakı',
      url: '/products/tv-accessories/pultlar'
    });
  }
}

