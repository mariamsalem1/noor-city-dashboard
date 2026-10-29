/** Adapter boundary: replace this class with an HTTP/WebSocket implementation.
 * snapshot(): normalized city snapshot with ISO timestamp; history(): numeric samples.
 * Real actuation must use an authenticated server with authorization and audit logs.
 */
export class SimulatedAdapter {
 constructor(){this.step=0;this.water=1284.6;this.energy=18.42}
 snapshot(){this.step++;const wave=Math.sin(this.step/6);this.water+=.035;this.energy+=.00042;return {source:'simulated',time:new Date().toISOString(),devices:4823,water:this.water,energy:this.energy,tank:76.5+wave*.4,pressure:3.18+wave*.06,demand:486+wave*12,moisture:33.4+wave*.3,parking:438+Math.round(wave*4)}}
 history(system,range,zone){let count=range==='24h'?24:range==='7d'?7:30;let factor=zone==='all'?1:zone==='North District'?.36:zone==='Central District'?.39:.25;return Array.from({length:count},(_,i)=>+(factor*(42+Math.sin(i*.65+system)*12+Math.cos(i*1.7)*3+system*4)).toFixed(2))}
}
