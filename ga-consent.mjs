// Google Analytics 4 (aynı mülk: G-4VPWHL70LS, raporlarda hostname ile ayrışır) + KVKK çerez onayı
// accvillas, altintassatilikdaire ve alicanercan için. Onay olmadan analytics_storage "denied" (çerezsiz).
export const GA_ID = 'G-4VPWHL70LS';
export const gaHead = () => `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});gtag('set','url_passthrough',true);gtag('set','ads_data_redaction',true);(function(){try{var c=JSON.parse(localStorage.getItem('acc_consent')||'null');if(c){gtag('consent','update',{analytics_storage:c.a?'granted':'denied'});}}catch(e){}})();gtag('js',new Date());gtag('config','${GA_ID}');addEventListener('load',function(){setTimeout(function(){var s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s);},1200);});</script>`;
const T = {
  tr: ['Sitemizi iyileştirmek için ziyaret istatistikleri (Google Analytics) kullanmak istiyoruz. Onayınız olmadan bu çerezler çalışmaz.', 'Kabul et', 'Reddet'],
  en: ['We would like to use visit statistics (Google Analytics) to improve our site. These cookies only run with your consent.', 'Accept', 'Reject'],
  ru: ['Мы хотим использовать статистику посещений (Google Analytics), чтобы улучшить сайт. Эти cookie работают только с вашего согласия.', 'Принять', 'Отклонить'],
};
export const gaBanner = (lang) => {
  const [p, a, r] = T[lang] || T.en;
  return `<div id="gacb" hidden style="position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#fff;color:#222;border:1px solid #e6e1dc;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.15);padding:14px 16px;font-size:14px;line-height:1.45"><p style="margin:0 0 10px">${p}</p><div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" data-g="0" style="padding:8px 14px;border-radius:999px;border:1px solid #ccc;background:#fff;cursor:pointer">${r}</button><button type="button" data-g="1" style="padding:8px 14px;border-radius:999px;border:0;background:#E02A3C;color:#fff;cursor:pointer">${a}</button></div></div>
<script>(function(){var K='acc_consent',b=document.getElementById('gacb');try{if(localStorage.getItem(K))return;}catch(e){return;}setTimeout(function(){b.hidden=false;},2500);b.addEventListener('click',function(e){var v=e.target.getAttribute('data-g');if(v===null)return;var ok=v==='1';try{localStorage.setItem(K,JSON.stringify({a:ok,m:false,t:Date.now()}));}catch(x){}if(window.gtag)gtag('consent','update',{analytics_storage:ok?'granted':'denied'});b.hidden=true;});})();</script>`;
};
