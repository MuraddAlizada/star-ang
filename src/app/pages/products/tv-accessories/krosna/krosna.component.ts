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
  selector: 'app-krosna',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './krosna.component.html',
  styleUrl: './krosna.component.css'
})
export class KrosnaComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'TV Aksesuarları', route: '/products/tv-accessories' },
    { label: 'Krosna Aparatları' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'Krosna Aparatları',
      description: 'Krosna aparatları peyklərdən gələn siqnalları qəbul edən, onları dekod edən və televizor üçün baxıla bilən TV kanallarına çevirən cihazlardır. HD və 4K dəstəyi ilə.',
      keywords: 'krosna aparatı, peyk receiver, peyk dekoder, HD receiver, 4K receiver, Bakı',
      url: '/products/tv-accessories/krosna'
    });
  }
}

