import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../../../components/header/header.component';
import { FooterComponent } from '../../../components/footer/footer.component';
import { BackToTopComponent } from '../../../components/back-to-top/back-to-top.component';
import { SeoService } from '../../../services/seo.service';

@Component({
  selector: 'app-tv-accessories',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, FooterComponent, BackToTopComponent],
  templateUrl: './tv-accessories.component.html',
  styleUrl: './tv-accessories.component.css'
})
export class TvAccessoriesComponent implements OnInit {
  constructor(private seoService: SeoService) {}

  ngOnInit() {
    this.seoService.setMetaTags({
      title: 'TV Aksesuarları',
      description: 'DVBT aparatları, kronşteynlər, kabellər və pultlar. Televizorunuzu ağıllı funksiyalarla təchiz edin.',
      keywords: 'TV aksesuar, DVB-T receiver, TV kronşteyn, HDMI kabel, krosna aparatı, TV pultu, Bakı',
      url: '/products/tv-accessories'
    });
  }
}
