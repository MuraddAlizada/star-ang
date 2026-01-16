import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { ProductCardComponent, Product } from '../../components/product-card/product-card.component';
import { BackToTopComponent } from '../../components/back-to-top/back-to-top.component';
import { ContactService } from '../../services/contact.service';
import { ScrollService } from '../../services/scroll.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    ReactiveFormsModule,
    HeaderComponent, 
    FooterComponent, 
    ProductCardComponent,
    BackToTopComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  contactForm: FormGroup;
  isSubmitting = false;
  submitMessage = '';
  submitMessageType: 'success' | 'error' | '' = '';

  cameras: Product[] = [
    {
      name: 'WiFi Kameralar',
      description: 'Simsiz bağlantı ilə asanlıqla quraşdırın. Telefondan canlı izləyin.',
      image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=400&h=300&fit=crop',
      link: '/products/cameras',
      badge: 'Populyar',
      badgeType: 'popular',
      features: ['1080p HD', 'Gecə Görüntüsü', 'Mobil Tətbiq']
    },
    {
      name: '4G Sim Kartlı Kameralar',
      description: 'WiFi bağlantıya ehtiyac yoxdur. Sim kartla mobil şəbəkə üzərindən işləyir.',
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=400&h=300&fit=crop',
      link: '/products/cameras/4g',
      badge: 'Yeni',
      badgeType: 'new',
      features: ['4G Mobil Şəbəkə', 'WiFi Ehtiyacı Yoxdur', 'Uzaq Məsafə']
    },
    {
      name: 'Solar Panelli Kameralar',
      description: 'Günəş enerjisi ilə işləyən müstəqil kameralar. Kabelsiz quraşdırma.',
      image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=400&h=300&fit=crop',
      link: '/products/cameras/panel',
      badge: 'Pro',
      badgeType: 'pro',
      features: ['4-16 Kanal', 'HDD Saxlama', 'Uzaqdan Giriş']
    }
  ];

  damafonlar: Product[] = [
    {
      name: 'Video Damafonlar',
      description: 'Qapınızdakı hər kəsi görün. Telefondan cavab verin.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      link: '/products/damafonlar/video',
      badge: 'Ən Çox Satılan',
      features: ['HD Video', 'İki Tərəfli Səs', 'WiFi Bağlantı']
    },
    {
      name: 'Mənzil Damafonları',
      description: 'Çox mənzilli binalar üçün peşəkar damafon sistemləri.',
      image: 'https://images.unsplash.com/photo-1591696205602-2f950c417cb9?w=400&h=300&fit=crop',
      link: '/products/damafonlar/menzil',
      features: ['Çox İstifadəçi', 'Qapı Açma', 'Kart Oxuyucu']
    },
    {
      name: 'Ağıllı Damafonlar',
      description: 'Smart ev sisteminizə inteqrasiya. Səslə idarə edin.',
      image: 'https://images.unsplash.com/photo-1558089687-e1123b7c7d78?w=400&h=300&fit=crop',
      link: '/products/damafonlar/agilli',
      badge: 'Yeni',
      badgeType: 'new',
      features: ['Alexa Dəstəyi', 'Google Home', 'Avtomatlaşdırma']
    }
  ];

  projectors: Product[] = [
    {
      name: 'Ev Kinoteatrı Proyektorları',
      description: 'Evinizi kinoteatra çevirin. Yüksək keyfiyyətli görüntü.',
      image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400&h=300&fit=crop',
      link: '/products/projectors/ev',
      badge: 'Populyar',
      badgeType: 'popular',
      features: ['4K UHD', '3000+ Lümen', 'HDR Dəstəyi']
    },
    {
      name: 'Ofis Proyektorları',
      description: 'Təqdimatlar və iclaslar üçün peşəkar proyektorlar.',
      image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400&h=300&fit=crop',
      link: '/products/projectors/ofis',
      features: ['Full HD', 'Səssiz İşləmə', 'WiFi Bağlantı']
    },
    {
      name: 'Mini Proyektorlar',
      description: 'Kompakt və portativ. Hər yerə aparın.',
      image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=400&h=300&fit=crop',
      link: '/products/projectors/mini',
      badge: 'Yeni',
      badgeType: 'new',
      features: ['Portativ', 'Batareya ilə', 'Bluetooth']
    }
  ];

  tvBoxes: Product[] = [
    {
      name: 'Android TV Boxlar',
      description: 'Android OS ilə smart funksiyalar. Minlərlə kanal və tətbiq.',
      image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop',
      link: '/products/tv-boxes/android',
      badge: 'Populyar',
      badgeType: 'popular',
      features: ['Android 11-13', '4K Dəstəyi', 'WiFi + Ethernet']
    },
    {
      name: '4K Ultra HD TV Boxlar',
      description: '4K Ultra HD görüntü ilə yüksək keyfiyyətli TV Boxlar.',
      image: 'https://images.unsplash.com/photo-1593359863503-f598dc6ce06f?w=400&h=300&fit=crop',
      link: '/products/tv-boxes/4k',
      badge: 'Yeni',
      badgeType: 'new',
      features: ['4K Ultra HD', 'HDR10+', 'Dolby Audio']
    },
    {
      name: 'Pro & Premium TV Boxlar',
      description: 'Peşəkar performans üçün premium TV Boxlar. 8GB+ RAM.',
      image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=300&fit=crop',
      link: '/products/tv-boxes/pro',
      badge: 'Pro',
      badgeType: 'pro',
      features: ['8GB+ RAM', '128GB+ Yaddaş', '4K 60fps']
    }
  ];

  tvAccessories: Product[] = [
    {
      name: 'TV Kronşteynləri',
      description: 'Divar üçün möhkəm və etibarlı tutucular.',
      image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400&h=300&fit=crop',
      link: '/products/tv-accessories/kronstein',
      features: ['32-75 düym', 'Bucaq tənzimi']
    },
    {
      name: 'HDMI Kabellər',
      description: 'Yüksək sürətli HDMI 2.1 kabellər. 8K dəstəyi.',
      image: 'https://images.unsplash.com/photo-1588508065123-287b28e013da?w=400&h=300&fit=crop',
      link: '/products/tv-accessories/kabeller',
      features: ['HDMI 2.1', '48Gbps']
    },
    {
      name: 'Krosna Aparatları',
      description: 'Peyklərdən gələn siqnalları qəbul və dekod edən cihazlar.',
      image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=400&h=300&fit=crop',
      link: '/products/tv-accessories/krosna',
      features: ['Mini Receivers', 'Receivers', 'HD/4K Dəstəyi']
    },
    {
      name: 'Pultlar & Aksesuarlar',
      description: 'Simsiz klaviaturalar, TV pultları və digər Bluetooth aksesuarlar.',
      image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400&h=300&fit=crop',
      link: '/products/tv-accessories/pultlar',
      features: ['Universal Pult', 'Bluetooth', 'Simsiz Klaviatura']
    }
  ];

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService,
    private scrollService: ScrollService,
    private seoService: SeoService
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50), Validators.pattern(/^[A-Za-zƏəĞğİiÖöŞşÜüÇç\s]+$/)]],
      phone: ['', [Validators.required, Validators.pattern(/^[\d\s\+\-\(\)]{9,20}$/)]],
      email: ['', [Validators.pattern(/^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/i)]],
      productType: ['', Validators.required],
      message: ['', [Validators.maxLength(500)]]
    });
  }

  ngOnInit() {
    // Scroll to top on init
    this.scrollService.scrollToTop(false);
    
    // Set SEO meta tags for home page
    this.seoService.setMetaTags({
      title: '',
      description: 'Star Electronics - Bakıda premium elektronika mağazası. Təhlükəsizlik kameraları (WiFi, 360°, DVR), damafonlar, proyektorlar, TV Boxlar, TV kronşteynləri və aksesuarlar. Orijinal məhsul, zəmanət, peşəkar xidmət.',
      keywords: 'elektronika, təhlükəsizlik kameraları, WiFi kameralar, 360 kameralar, DVR sistemləri, damafon, video damafon, proyektor, TV box, Android TV, TV kronşteyn, TV aksesuarları, Bakı, Azərbaycan, Star Electronics',
      url: '/'
    });
  }

  get messageCharCount(): number {
    return this.contactForm.get('message')?.value?.length || 0;
  }

  getFieldError(fieldName: string): string {
    const field = this.contactForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) {
        return 'Bu sahə mütləqdir.';
      }
      if (field.errors['minlength']) {
        return `Minimum ${field.errors['minlength'].requiredLength} simvol olmalıdır.`;
      }
      if (field.errors['maxlength']) {
        return `Maksimum ${field.errors['maxlength'].requiredLength} simvol olmalıdır.`;
      }
      if (field.errors['pattern']) {
        return 'Düzgün format daxil edin.';
      }
    }
    return '';
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.showMessage('Zəhmət olmasa formu düzgün doldurun.', 'error');
      return;
    }

    this.isSubmitting = true;
    this.submitMessage = '';

    const formData = this.contactForm.value;

    this.contactService.submitForm({
      name: formData.name,
      phone: formData.phone,
      email: formData.email || undefined,
      productType: formData.productType,
      message: formData.message || undefined
    }).subscribe({
      next: () => {
        this.showMessage('Müraciətiniz uğurla göndərildi! Tezliklə sizinlə əlaqə saxlayacağıq.', 'success');
        this.contactForm.reset();
        this.scrollService.scrollToElement('contact');
      },
      error: (error) => {
        console.error('Form submission error:', error);
        this.showMessage('Xəta baş verdi. Zəhmət olmasa yenidən cəhd edin və ya bizimlə birbaşa əlaqə saxlayın.', 'error');
      },
      complete: () => {
        this.isSubmitting = false;
      }
    });
  }

  private showMessage(message: string, type: 'success' | 'error') {
    this.submitMessage = message;
    this.submitMessageType = type;
    setTimeout(() => {
      this.submitMessage = '';
      this.submitMessageType = '';
    }, 5000);
  }

  scrollToContact() {
    this.scrollService.scrollToElement('contact');
  }
}
