/* 오늘시작 페이지 링크 보내기 (2026-12-15)
   - 휴대폰: 기본 공유창(카카오톡·문자·메일 등)을 엽니다.
   - 공유창이 없는 PC 브라우저: 페이지 주소를 복사하고 안내 문구를 잠깐 보여줍니다.
   - 보내는 주소는 canonical 주소(검색엔진에 알려준 대표 주소)라 미리보기 그림이 같게 나옵니다. */
(function(){
  var lang=(document.documentElement.lang||'ko').slice(0,2);
  var T={
    ko:{copied:'링크를 복사했어요. 카톡·문자 창에 붙여 넣으세요.',fail:'복사하지 못했어요. 주소창의 주소를 길게 눌러 복사해 주세요.'},
    en:{copied:'Link copied. Paste it into a chat or message.',fail:'Could not copy. Please copy the address from the address bar.'},
    ja:{copied:'リンクをコピーしました。トークやメッセージに貼り付けてください。',fail:'コピーできませんでした。アドレスバーのURLをコピーしてください。'}
  }[lang]||null;
  if(!T)T={copied:'링크를 복사했어요. 카톡·문자 창에 붙여 넣으세요.',fail:'복사하지 못했어요. 주소창의 주소를 길게 눌러 복사해 주세요.'};

  function pageUrl(){var c=document.querySelector('link[rel="canonical"]');return c&&c.href?c.href:location.href.split('#')[0];}
  function pageTitle(){var o=document.querySelector('meta[property="og:title"]');return o&&o.content?o.content:document.title;}
  function ev(method){try{if(window.gtag)gtag('event','share',{method:method,content_type:'page',item_id:location.pathname});}catch(e){}}

  var box,timer;
  function toast(msg){
    if(!box){box=document.createElement('p');box.className='share-toast';box.setAttribute('role','status');box.setAttribute('aria-live','polite');document.body.appendChild(box);}
    box.textContent=msg;box.classList.add('is-on');clearTimeout(timer);
    timer=setTimeout(function(){box.classList.remove('is-on');},3200);
  }
  function legacyCopy(text){
    var t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');
    t.style.position='fixed';t.style.top='0';t.style.opacity='0';document.body.appendChild(t);t.select();
    var ok=false;try{ok=document.execCommand('copy');}catch(e){}
    document.body.removeChild(t);return ok;
  }
  function copy(url){
    function done(){toast(T.copied);ev('copy_link');}
    function fallback(){if(legacyCopy(url))done();else toast(T.fail);}
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(url).then(done,fallback);}else fallback();
  }

  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-share]');if(!b)return;
    e.preventDefault();
    var url=pageUrl(),data={title:pageTitle(),url:url};
    if(navigator.share&&(!navigator.canShare||navigator.canShare(data))){
      navigator.share(data).then(function(){ev('native');},function(err){if(!err||err.name!=='AbortError')copy(url);});
    }else copy(url);
  });
})();
