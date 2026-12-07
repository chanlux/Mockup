// ===== State =====
var cur=0; // selected bike index

// ===== Home: render bike cards =====
document.getElementById('bikes').innerHTML=BIKES.map(function(b,i){return '<div class="bike"><div class="ph"><span class="tag">'+b[1]+'</span><img src="'+b[4]+'" alt="'+b[0]+'"></div><div class="b"><h3>'+b[0]+'<span style="font-size:12px;font-weight:400">★ 4.9</span></h3><div class="d">'+b[2]+' · Automatic · 2 seats</div><div class="price">$'+b[3]+' <small>/ day</small></div><button class="btn full" onclick="pick('+i+')">Book now ↗</button><div class="perks"><span>✓ 2 helmets included</span><span>✓ Free cancellation</span></div></div></div>'}).join('');function pick(i){cur=i;calc();location.hash='booking'}
function calc(){var a=new Date(document.getElementById('d1').value),b=new Date(document.getElementById('d2').value);var n=Math.max(1,Math.round((b-a)/864e5)||1);var p=BIKES[cur][3];var s=p*n;document.getElementById('sb').textContent=BIKES[cur][0];document.getElementById('sl').textContent='$'+p+' × '+n+' day'+(n>1?'s':'');document.getElementById('ss').textContent='$'+s.toFixed(2);document.getElementById('st').textContent='$'+(s+56).toFixed(2)}
document.getElementById('d1').onchange=document.getElementById('d2').onchange=calc;var si=document.getElementById('sbimg');if(si){si.src=BIKES[cur][4];};

// ===== Payment: countdown + confirmation =====
var t=599,iv;function tick(){t--;if(t<0)t=599;var m=Math.floor(t/60),s=t%60;document.getElementById('cd').textContent=(m<10?'0':'')+m+':'+(s<10?'0':'')+s}
function paid(){document.getElementById('payBox').style.display='none';document.getElementById('okBox').style.display='block'}
// ===== History: render rentals =====
document.getElementById('hist').innerHTML=H.map(function(r){return '<div class="rent"><div class="thumb"><svg width="80" height="46" viewBox="0 0 260 150"><use href="#bike"/></svg></div><div><b>'+r[0]+'</b><div class="meta">'+r[1]+' · Paid via ABA KHQR</div><div class="meta">Total '+r[2]+'</div></div><div style="text-align:right"><span class="st '+r[4]+'">'+r[3]+'</span><br><br><button class="btn" style="padding:8px 12px">'+(r[4]=='act'?'View booking':'Rebook')+'</button> <button class="btn" style="padding:8px 12px">Receipt</button></div></div>'}).join('');

// ===== Router (hash based: #home #booking #payment #history) =====
function route(){var h=(location.hash||'#home').slice(1);if(!document.getElementById('v-'+h))h='home';document.querySelectorAll('.view').forEach(function(v){v.classList.toggle('on',v.id=='v-'+h)});document.querySelectorAll('[data-nav]').forEach(function(a){a.classList.toggle('on',a.dataset.nav==h)});if(h=='payment'){document.getElementById('payBox').style.display='block';document.getElementById('okBox').style.display='none';t=599;clearInterval(iv);iv=setInterval(tick,1000)}else clearInterval(iv);scrollTo(0,0)}
addEventListener('hashchange',route);calc();route();
