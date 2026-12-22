class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer style="background: linear-gradient(135deg, #0f172a 0%, #1e2d4a 100%);" class="text-white">
        <div class="container mx-auto px-4 py-12">
          <div class="grid md:grid-cols-3 gap-8 mb-8">

            <div class="md:col-span-1">
              <a href="index.html" class="text-xl font-extrabold tracking-tight mb-3 inline-block">
                <span class="text-blue-900">QR</span><span class="text-white"> Avocat</span>
              </a>
              <p class="text-white/60 text-sm mb-4">Avocat au Barreau de Paris</p>
              <p class="text-white/60 text-sm leading-relaxed">
                131 Boulevard de Malesherbes<br>75017 Paris, France
              </p>
            </div>

            <div>
              <h3 class="text-xs uppercase tracking-widest text-white/40 font-bold mb-4" style="font-family:'Barlow Condensed',sans-serif;">Navigation</h3>
              <ul class="space-y-2.5">
                <li><a href="index.html" class="text-white/70 hover:text-white text-sm transition-colors">Accueil</a></li>
                <li><a href="expertise.html" class="text-white/70 hover:text-white text-sm transition-colors">Domaines d'expertise</a></li>
                <li><a href="actualites.html" class="text-white/70 hover:text-white text-sm transition-colors">Actualités</a></li>
                <li><a href="contact.html" class="text-white/70 hover:text-white text-sm transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 class="text-xs uppercase tracking-widest text-white/40 font-bold mb-4" style="font-family:'Barlow Condensed',sans-serif;">Contact</h3>
              <div class="space-y-3">
                <div class="flex items-center gap-2">
                  <i data-feather="phone" class="w-4 h-4 text-amber-300/70 flex-shrink-0"></i>
                  <a href="tel:+33681669806" onclick="if(typeof gtag==='function'){gtag('event','conversion',{'send_to':'AW-11035532990/XvppCLXVuYAdEL69k44p'});}" class="text-white/70 hover:text-white text-sm transition-colors">06 81 66 98 06</a>
                </div>
                <div class="flex items-center gap-2">
                  <i data-feather="mail" class="w-4 h-4 text-amber-300/70 flex-shrink-0"></i>
                  <a href="mailto:qr.cabinet@gmail.com" class="text-white/70 hover:text-white text-sm transition-colors">qr.cabinet@gmail.com</a>
                </div>
                <div class="flex items-center gap-2">
                  <i data-feather="clock" class="w-4 h-4 text-amber-300/70 flex-shrink-0"></i>
                  <span class="text-white/60 text-sm">Lun–Ven : 8h30–20h30</span>
                </div>
              </div>
            </div>

          </div>

          <div class="h-px bg-white/10 my-6"></div>

          <div class="flex flex-col md:flex-row justify-between items-center gap-4">
            <p class="text-xs text-white/40">© ${new Date().getFullYear()} Quentin Rapaud — Tous droits réservés. · Site par <a href="https://elioraone.com" target="_blank" rel="noopener" class="hover:text-white/70 transition-colors">elioraone.com</a></p>
            <div class="flex items-center gap-6">
              <a href="mentions-legales.html" class="text-xs text-white/40 hover:text-white/80 transition-colors">Mentions légales</a>
              <a href="politique-confidentialite.html" class="text-xs text-white/40 hover:text-white/80 transition-colors">Politique de confidentialité</a>
            </div>
          </div>
        </div>
      </footer>
    `;

    // Sous-dossier /articles/ : les liens relatifs du composant remontent d'un niveau
    if (location.pathname.includes('/articles/')) {
      this.querySelectorAll('a[href]').forEach(a => {
        const h = a.getAttribute('href');
        if (!/^(https?:|\/|#|mailto:|tel:|\.\.\/)/.test(h)) a.setAttribute('href', '../' + h);
      });
    }

    if (window.feather) feather.replace();
  }
}

customElements.define("custom-footer", CustomFooter);