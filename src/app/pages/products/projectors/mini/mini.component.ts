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
  selector: 'app-mini',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent, BreadcrumbComponent],
  templateUrl: './mini.component.html',
  styleUrl: './mini.component.css'
})
export class MiniComponent implements OnInit {
  breadcrumbItems: BreadcrumbItem[] = [
    { label: 'Ana Səhifə', route: '/' },
    { label: 'Proyektorlar', route: '/products/projectors' },
    { label: 'Mini Proyektorlar' }
  ];

  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'Mini Proyektorlar',
      description: 'Kompakt və portativ. Hər yerə aparın. Android OS ilə işləyir və Bluetooth dəstəyi.',
      keywords: 'mini proyektor, portativ proyektor, kompakt proyektor, Bluetooth proyektor, Bakı',
      url: '/products/projectors/mini'
    });
  }
}

