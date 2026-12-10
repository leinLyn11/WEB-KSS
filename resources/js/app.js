// Pintu masuk JS (pola sama dengan game_store). Satu modul = satu file di ./modules.
// Modul "elemen" dipasang ke elemen ber-atribut data-js="nama".
// Modul "global" selalu dijalankan sekali per halaman (dipakai form lama yang tidak memakai data-js).
// Hasil build: public/js/app.js  (npm run build:js)
import { register, registerGlobal, bootAll } from './core/boot';
import './core/gsap';

import navbar from './modules/navbar';
import hero from './modules/hero';
import float from './modules/float';
import counter from './modules/counter';
import reveal from './modules/reveal';
import stagger from './modules/stagger';
import doctorSlider from './modules/doctor-slider';
import dynamicRows from './modules/dynamic-rows';
import costEstimate from './modules/cost-estimate';
import visitForm from './modules/visit-form';

register('navbar', navbar);
register('hero', hero);
register('float', float);
register('counter', counter);
register('reveal', reveal);
register('stagger', stagger);
register('doctor-slider', doctorSlider);

registerGlobal(costEstimate);
registerGlobal(dynamicRows);
registerGlobal(visitForm);

// Animasi masuk halaman (page-anim), pesan flash, dan batang grafik kini memakai CSS (base.css).
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => bootAll());
else bootAll();
