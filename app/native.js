// Uygulama (iOS) köprüsü: dosyaya aktarma → paylaşım menüsü. Web'de hiçbir şey yapmaz.
(function(){var C=window.Capacitor;if(!C||!C.isNativePlatform||!C.isNativePlatform())return;
  document.documentElement.classList.add('native');
  window.__nativeSave=async function(name,blob){var P=C.Plugins||{};if(!P.Filesystem||!P.Share)throw new Error('eklenti yok');
    var b64=await new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(String(r.result).split(',')[1])};r.onerror=rej;r.readAsDataURL(blob)});
    var w=await P.Filesystem.writeFile({path:name,data:b64,directory:'CACHE'});
    await P.Share.share({title:name,files:[w.uri]})};
})();
