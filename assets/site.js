// yilingtsai.tw 首頁、研究、演講、教學四頁共用程式
(function(){
  var app=document.getElementById('app');
  // language
  function save(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  document.getElementById('langBtn').addEventListener('click',function(){
    var l=app.getAttribute('data-lang')==='zh'?'en':'zh';
    app.setAttribute('data-lang',l); document.documentElement.lang=l==='zh'?'zh-Hant':'en'; save('lang',l);
    Array.prototype.forEach.call(document.querySelectorAll('.intro-video'),function(v){v.pause();});   // 切換語言時停止影片
  });
  // theme
  var root=document.documentElement;
  function sysDark(){return window.matchMedia&&window.matchMedia('(prefers-color-scheme:dark)').matches;}
  document.getElementById('themeBtn').addEventListener('click',function(){
    var cur=root.getAttribute('data-theme');
    if(!cur)cur=sysDark()?'dark':'light';
    var next=cur==='dark'?'light':'dark';
    root.setAttribute('data-theme',next); save('theme',next);
  });
  // smooth scroll
  document.querySelectorAll('a[href^="#"]:not(.tab)').forEach(function(a){
    a.addEventListener('click',function(e){var id=a.getAttribute('href');if(id.length>1){var t=document.querySelector(id);if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}}});
  });

  // ===== 研究頁籤 =====
  // 網址用 replaceState 更新：計數程式會把 pushState 當成一次新瀏覽
  (function(){
    var bar=document.querySelector('.tabs'); if(!bar) return;
    var tabs=Array.prototype.slice.call(bar.querySelectorAll('.tab'));
    function idOf(t){return t.getAttribute('href').slice(1);}
    function select(t){
      tabs.forEach(function(x){
        var on=x===t, p=document.getElementById(idOf(x));
        x.setAttribute('aria-selected',on?'true':'false'); x.tabIndex=on?0:-1;
        p.classList.toggle('on',on);
      });
    }
    function find(h){return tabs.filter(function(t){return t.getAttribute('href')===h;})[0];}
    function go(t){select(t);history.replaceState(null,'',t.getAttribute('href'));}
    bar.setAttribute('role','tablist');
    tabs.forEach(function(t,i){
      var p=document.getElementById(idOf(t));
      t.setAttribute('role','tab'); t.id='tab-'+idOf(t); t.setAttribute('aria-controls',idOf(t));
      p.setAttribute('role','tabpanel'); p.setAttribute('aria-labelledby',t.id);
      t.addEventListener('click',function(e){e.preventDefault();go(t);});
      t.addEventListener('keydown',function(e){
        var n={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];
        if(e.key===' '){e.preventDefault();go(t);return;}
        if(n===undefined) return;
        e.preventDefault(); n=tabs[(n+tabs.length)%tabs.length]; go(n); n.focus();
      });
    });
    function fromHash(){
      var t=find(location.hash);
      if(t){select(t); requestAnimationFrame(function(){bar.scrollIntoView({block:'start'});});}
    }
    select(tabs[0]); fromHash();
    window.addEventListener('hashchange',fromHash);
  })();

  // ===== 演講：展開全部 =====
  (function(){
    var btn=document.querySelector('.more-btn'), box=document.getElementById('talkMore'); if(!btn||!box) return;
    btn.addEventListener('click',function(){
      var open=box.classList.toggle('open');
      btn.setAttribute('aria-expanded',open?'true':'false');
      btn.querySelector('.when-closed').hidden=open; btn.querySelector('.when-open').hidden=!open;
      if(!open) btn.scrollIntoView({block:'center'});
    });
  })();

  // ===== 形象影片：播放時隱藏導覽人像，避免遮住畫面 =====
  (function(){
    var g=document.getElementById('guide'); if(!g) return;
    Array.prototype.forEach.call(document.querySelectorAll('.intro-video'),function(v){
      v.addEventListener('play',function(){g.style.display='none';});
      ['pause','ended'].forEach(function(n){v.addEventListener(n,function(){g.style.display='';});});
    });
  })();

  // ===== avatar 導覽層 =====
  (function(){
    var g=document.getElementById('guide'); if(!g) return;
    var bubble=document.getElementById('guideBubble');
    var figs={}; Array.prototype.forEach.call(g.querySelectorAll('.fig'),function(el){
      figs[el.getAttribute('data-pose')]=el;
    });
    var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    var LINES={
      hero:['歡迎光臨，我是懿玲','Welcome — I am Yi-Ling'],
      about:['先從我的來歷開始','Start with my background'],
      research:['這是三個研究主軸','Three research areas'],
      talks:['我在這些場合分享過','Where I have spoken'],
      teaching:['我開的課在這裡','Courses I teach'],
      credentials:['證照與專業資歷','Credentials'],
      contact:['歡迎與我聯絡','Get in touch'],
      top:['點我回到網頁最上方','Click me to go back to top']
    };
    var IDS=['about','research','talks','teaching','credentials','contact'];
    var HOME=LINES[app.getAttribute('data-page')]?app.getAttribute('data-page'):'hero';
    var curKey='', curPose='';

    function pose(name){
      if(name===curPose||!figs[name]) return;
      if(figs[curPose]) figs[curPose].classList.remove('on');
      figs[name].classList.add('on'); curPose=name;
      g.classList.toggle('moving', name.charAt(0)==='w' && name!=='stand');
    }
    function say(key){
      if(key===curKey) return; curKey=key;
      var L=LINES[key]; if(!L) return;
      bubble.classList.remove('show');
      setTimeout(function(){
        bubble.innerHTML='<span class="zh">'+L[0]+'</span><span class="en">'+L[1]+'</span>';
        bubble.classList.add('show');
      }, reduce?0:260);
    }

    pose('stand'); say(HOME);
    setTimeout(function(){g.classList.add('in');}, reduce?0:700);
    g.querySelector('.hide-btn').addEventListener('click',function(){g.classList.add('off');});

    if(!reduce){
      var H0=230,H1=152,MH0=150,MH1=110,ticking=false,stopTimer=null;
      var CYCLE=['w1','w2'], step=0, stepTimer=null, secKey=HOME;
      function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;}
      function idlePose(){ return curKey==='contact' ? 'back' : 'stand'; }
      function frame(){
        ticking=false;
        var vh=window.innerHeight;
        var p=Math.min(1,Math.max(0,window.scrollY/(vh*1.1)));
        var e=ease(p), mobile=window.innerWidth<=680;
        var a=mobile?MH0:H0, b=mobile?MH1:H1;
        g.style.setProperty('--gh',(a+(b-a)*e)+'px');
        g.style.setProperty('--gop', String(1-.1*e));
        g.querySelector('.cue').style.opacity=String(1-Math.min(1,p*4));
        var mid=window.scrollY+vh*0.45, key=HOME;
        for(var i=0;i<IDS.length;i++){
          var el=document.getElementById(IDS[i]);
          if(el && el.getBoundingClientRect().top+window.scrollY<=mid) key=IDS[i];
        }
        secKey=key;
        if(!g.classList.contains('totop')) say(key);
      }
      function startWalk(){
        if(stepTimer) return;
        pose(CYCLE[step % CYCLE.length]);
        stepTimer=setInterval(function(){
          step++; pose(CYCLE[step % CYCLE.length]);
        }, 200);
      }
      function onScroll(){
        if(!ticking){ ticking=true; requestAnimationFrame(frame); }
        if(g.classList.contains('totop')){ g.classList.remove('totop'); say(secKey); }
        startWalk();
        clearTimeout(stopTimer);
        stopTimer=setTimeout(function(){
          clearInterval(stepTimer); stepTimer=null; step=0; pose(idlePose()); idle();
        }, 340);
      }
      // 停下時：離開首頁區就改成「回到最上方」提示，人像與說話框可點
      function idle(){
        if(window.scrollY > window.innerHeight*0.5){ g.classList.add('totop'); say('top'); }
        else { g.classList.remove('totop'); say(secKey); }
      }
      function goTop(){
        if(!g.classList.contains('totop')) return;
        var y0=window.scrollY;
        window.scrollTo({top:0,behavior:'smooth'});
        setTimeout(function(){ if(window.scrollY===y0) window.scrollTo(0,0); }, 400);
      }
      g.querySelector('.figs').addEventListener('click',goTop);
      bubble.addEventListener('click',goTop);
      window.addEventListener('scroll',onScroll,{passive:true});
      window.addEventListener('resize',function(){ if(!ticking){ticking=true;requestAnimationFrame(frame);} });
      frame(); idle();
    }
  })();
})();
