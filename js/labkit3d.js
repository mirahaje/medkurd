/* #lkit: one piece of laboratory equipment on the stage of dkit3d.js; the models are in lab3d.js. */
import {createKit} from './dkit3d.js';
import {labModels,LANG} from './lab3d.js';
export const createLkit=(canvas,o={})=>{const K=createKit(canvas,{...o,lab:1,more:()=>labModels()}),sh=K.show;K.show=(id,q={})=>sh(id,{...q,ang:LANG[id]||[.5,.30]});return K};
