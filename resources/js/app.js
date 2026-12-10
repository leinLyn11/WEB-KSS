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

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => bootAll());
else bootAll();
