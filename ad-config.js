// Centralized Adsterra Slot Loader (Clean Display/Native Banners Only)
window.QINGJIAO_ADS = {
  "enabled": false,
  "slots": {
    "top": {
      "scriptSrc": "",
      "containerId": ""
    },
    "mid": {
      "scriptSrc": "",
      "containerId": ""
    },
    "bottom": {
      "scriptSrc": "",
      "containerId": ""
    }
  }
};
(function initAds(){
  if(!window.QINGJIAO_ADS||!window.QINGJIAO_ADS.enabled)return;
  document.querySelectorAll('.ad-slot[data-slot]').forEach(function(el){
    var k=el.getAttribute('data-slot');var c=window.QINGJIAO_ADS.slots[k];
    if(!c||!c.scriptSrc)return;
    el.classList.add('active');
    if(c.containerId){var d=document.createElement('div');d.id=c.containerId;el.appendChild(d);}
    var s=document.createElement('script');s.async=true;s.setAttribute('data-cfasync','false');s.src=c.scriptSrc;el.appendChild(s);
  });
})();
