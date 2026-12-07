// ===== Decorative sample QR (replace with real ABA KHQR from backend) =====
// fake QR
(function(){var q=document.getElementById('qr'),N=25,h='',s=7;function f(x,y){var ox=x<7&&y<7,oy=x>17&&y<7,oz=x<7&&y>17;function ring(cx,cy){var dx=x-cx,dy=y-cy;var m=Math.max(Math.abs(dx),Math.abs(dy));return m==3||m<=1}if(ox)return ring(3,3);if(oy)return ring(21,3);if(oz)return ring(3,21);if((x<8&&y<8)||(x>16&&y<8)||(x<8&&y>16))return false;return ((x*7+y*13+x*y*3)%5<2)}
for(var y=0;y<N;y++)for(var x=0;x<N;x++)h+='<i'+(f(x,y)?' class="k"':'')+'></i>';q.innerHTML=h})();
