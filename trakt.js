 $(function(){  const tebe=$("#tomat-mm, #tomat-mm-npp");  $(document).one('click', '#tomat-mm, #tomat-mm-npp', function(){ var xtw77= function(){ tebe.append('<img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjhuu5KDaHEKWCeW8vkk7vy3lfVl0yU9_Ou1tiAsp5FxThn3igKvWEDRuzgKlU8UU2P0vAvH7V6frWCBTUePVh08416NvxTMz5ZbcFqq3hwEtcEvaw7JQ55IS3BQifkDctqGC1mSUX-yQMKwnvZ_6PHYFyo7IJ7qhtP3W2fQVU61OaeXw1vpV6MJd1UD68/s1600-rw-e30/load-1110_128.webp" class="gepomen"style="display:block;width:50px;margin:0 auto;" />'); let urtom="";let hun55="";$('#reviewtapz-body2').addClass('tedrapott');let tv1="m";let tv2=""; const tepp=$('.post_fffm').text(); if (tepp.indexOf("TV") >= 0 || tepp.indexOf("シリーズ") >= 0){ tv1="tv"; tv2="/s01";}const hun=$('.tmtt-ptt a').attr('href');const hun2=hun.length;      tebe.addClass('gijisav');  if(hun2>1){hun55=hun;}else{ const glget22=$("#single-header-title").text();if(glget22.indexOf("/") >= 0){const dat1CC9=glget22.split('/');const buu=dat1CC9[1].replace(/ /g,'_').replace(/'/g,'').toLowerCase();hun55="https://www.rottentomatoes.com/"+tv1+"/"+buu+tv2;}else{const una=location.href;const dat1CC9zz=una.split('ttid-');const juu55=dat1CC9zz[1].split('.');const buu3=juu55[0].replace(/-/g,'_').replace(/'/g,'').toLowerCase();hun55="https://www.rottentomatoes.com/"+tv1+"/"+buu3+tv2; }}
 const gas77="https://script.google.com/macros/s/AKfycby3oJLFjEvlOQbvWiNwiYEek2BtBwhOkjwB-VXQF8fayPI7VtkmT1yZhjE10zPymkSF/exec?text="+hun55;
 $.ajax({        type: 'GET',        url: gas77,        dataType: 'jsonp',        data: 'json',        success: out => {const ma=JSON.stringify(out).replace(/\\/g,""); 
                let baba="";let baba2=""; let baba3="";let baba5="";      const window2 = $(window).width();                                                                                                    
                                                                                                                        /*const ma55 = ma.split('media-scorecard-json');const sh2 = ma55[1].split('"description');                  const bb5za=sh2[0].split('criticsScore');const can=bb5za[1].split('reviewCount":'); const can1=can[1].split(',');    const can2=bb5za[0].split('reviewCount":'); const can3=can2[1].split(','); 
                                                                                                                        */
                                                                                                                        
                                                                                                                         
                                                                                                                        
     if(ma.indexOf('criticsScore') >= 0 || ma.indexOf('audienceScore') >= 0) {tebe.empty();$('.tmt-top2').remove();}       
                                                                                                                        
       let tomet55="";          if(ma.indexOf('criticsScore') >= 0) { const bb5za=ma.split('criticsScore'); const bb250a=bb5za[1].split('scorePercent":"');const bb250a2z=bb250a[1].split('"');baba=bb250a2z[0];   
                                                                  
                                                                                                                        
                if (baba >= 75) {tomet55="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiruGoeOQGuO2JeN6ynD8_vwd44LErEENLfQ4B2CChfuP64fLvbPh5oVV9SVqujIXBiM9Z49XFRNe4HTvAKOs-EZs7V-JXKqwU-JHpFa44763mgQuhj0NUsn5ycBKZ8XaGOxxdlgXEM-SQI6Rp0vniJtIZ2GSPI69p0-rDoSoHPeVr3O1oM7ksLn3t394Q/s1600-rw-e30/ffe.webp";} else if (baba >= 60) {tomet55="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhK5t0B24zFnzaMbft3zm4wG4x8QASOUq37xSRxwpE7PCCdYWQ4QlV5JlQXuFFVWVnNoI_9jZNQbJTTXUbEpOJe9HLNq7aatBMVBNgsnq-fmdkhvhEWM_KF549YJoQvMe40S1qQ1TAXZfCANsSQa3K07tscfGB-EcMFCrBTzLXVYQBLk2j-WIPiN5MfUag/s1600-rw-e30/icons8-%E3%83%88%E3%83%9E%E3%83%88-50.webp"; }  else {tomet55="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiH8c8cuzr88ATNPmOs75T6CHj-9jy-39_fBLJyJ1coJS9okAjBCYLhGvOf2wyDaM7Kg6iJb6B8bOzLEMw_6cOkWF-3jPoaQ4Od4O98URPeyQMJitxc2lVapVkUrYSVgQ0He1VY2z-wgVE/s256-no/";}
     baba3='<div class="tmtt-sc" style="display:block !important;"><p class="tmm78" style="display:block !important;">Tomatometer</p><a href="'+hun55+'" target="_blank" rel="noopener noreferrer"><div id="tomato11" class="tomato22" title="Tomatometer"><img src="'+tomet55+'" class="tomen899 imgrotto"  style=""/>'+baba+'</div></a><span id="vote-11" class="vote-11z"></span></div>';}  if(ma.indexOf('audienceScore') >= 0) {   const bb250ap=ma.split('scorePercent":"');const bb250a2zp=bb250ap[1].split('"');baba2=bb250a2zp[0];
       const veri=ma.split('certified');  const veri2=veri[1].split('score');            let tomet55z="";   if (baba2 >= 90 && veri2[0].indexOf('true') >= 0) {tomet55z="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj1xBUlga2GbZMDDeA255-5o0FjmDEqt7oO-6oYrK2FKC1jdv-UrycBjmxNpSHuuUf3iCEST3_GrXR1XrWH4CfQGQPwSYHjDcUkokXnxZo0YII88JzRcKu0hV-SGi_tDu7jmRobGk0axHoWEOB3FSaIMuPqLa_KrHyrJeFJBav4dh_E1-2bjC3iIA_QMsA/s1600-rw-e30/jgj67.webp";} else if (baba2 >= 60) {tomet55z="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhfMjPB24vJWPcBdV2fLbsmjItj4-sInmZFvqjQPvagYi_wxh0pBk4unYlbTDXQgJVsvcaVS0JJ1HPBIZ9hwZwNZoZcRhD4eCokKqqVdFMnyTZDecB3VgkQ2QS5VRCEDhsEbHAV4FUFtIlxgWJKy97nwD4e5uanb6jJHS-2zDlwEKwVwTdhcRPsNtwEqLQ/s1600-rw-e30/icons8-%E3%83%9D%E3%83%83%E3%83%97%E3%82%B3%E3%83%BC%E3%83%B3-48.webp"; }  else {tomet55z="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjylINSpZr1_1rcIm6i9nngxsB1KbG9xlxztdHb6_4f_9i7x9XZZX36EJg4qAn4Fk0sYe10t_55tcXdK8Cj3dQxhzkl-BJ5sRVa5aohc7DP-WmHT7NK5yTzHlqE-l4ByrVH1xsM6JUKTTP_ZvwNCvj0xa3TpAHKzRrofqm_bnTRZ1Uy5v0AJOrw2BkrCH4/s1600-rw-e30/hgf6ui.webp";}      
            baba5='<div class="tmtt-ad blockautm"><p class="tmm88 blockautm">Popcornmeter</p><a href="'+hun55+'" target="_blank" rel="noopener noreferrer"><div id="tomato11n555" class="tomato22n"  style="display:flex !important;" title="Popcornmeter"><img src="'+tomet55z+'" class="tomen899 imgrotto"  style=""/>'+baba2+'</div></a><span id="vote-22" class="vote-22z"></span></div>';}    if(ma.indexOf('criticsScore') < 0 && ma.indexOf('audienceScore') < 0) { tebe.append('<p style="" class="nodott">No Data</p>');$(".gepomen").hide();$(".tomachik").hide();$(".tomachik").addClass('gijisav'); }  else if(ma.indexOf('criticsScore') >= 0 || ma.indexOf('audienceScore') >= 0){         tebe.append('<div class="tmtt-ptt" data-tent="'+hun55+'"></div><div class="tmt-top2" style="display:flex !important;">'+baba3+baba5+'<div class="tomachik" title="Rotten Tomatoesのレビューを見る"></div></div>');if(window2<899) { $(".review-box").addClass('review-tomaten77'); }$(".tomachik").show(); $(".gepomen").hide();$(".tomachik").removeClass('gijisav');}
        },    error: function(data) { tebe.append('<p class="nodott">No Data</p>');$(".gepomen").hide();$(".tomachik").addClass('gijisav');     }    }); };xtw77();$(document).on('click', '.nodott', function(){ xtw77(); });}); 
                
    
    const errosm = '<div id="errorpepe" class="errorpepe22">No Data<br />レビューを再取得してみる場合はここをクリック</div>';
const imegg = "<img class='gg789' loading='lazy' src='https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiiteO1hDCew_8rQ4im4yy_Qc96zDm08iSBLc1ecxyFUec9q2jcASyslOd6lh8JLpecgndclMgVVV5rr92s4yp3Vsg0uE97tbdcABpdJjhw7aDkj48TFcGlr9tFiPFnS9rmu7blP7s_0ks/s64-no/?authuser=0'/>";


var revimim = function () {
  let flem5im7 = "";
  const ppp = $("#reviewtapz-body2");
  const ppdd = $(".flex-yuz2, .logoonon1");
  const pp2 = $(".gg789, .rev-gg");

  flem5im7 = $(".imdbRatingPlugin").first().data('title');

  const workerUrl = "https://imdbv2.getfreax.workers.dev/";
  const url = `${workerUrl}?tt=${encodeURIComponent(flem5im7)}`;

  // フォールバック用の検索URL
  const fallbackTraktLink = "https://trakt.tv/search?query=" + encodeURIComponent(flem5im7);

  fetch(url)
    .then(out => out.json())
    .then(response => {
      const op = response.comments || [];
      const re7 = op.length;
      // Workerから返ってきた正規URLを使用（なければ検索URL）
      const traktLink = response.traktUrl || fallbackTraktLink;

      if (re7 === 0) {
        ppp.append(errosm);
        pp2.hide();
      } else {
        let fetchPromises = [];
        let popo53 = "";

        function extractTranslatedText(d) {
          return Array.isArray(d[0]) ? d[0].map(part => part[0]).join("") : "";
        }

        for (let i = 0; i < re7; i++) {
          let u5 = op[i].author || "Anonymous";
          let u1 = op[i].rating;
          // [spoiler]...[/spoiler] タグが混ざっていたら伏せ字にする
          let u7 = (op[i].comment || "").replace(/\[spoiler\][\s\S]*?\[\/spoiler\]/gi, "（ネタバレ）");
          let u1pp = (u1 === undefined || u1 === null) ? "dspp10" : "";
          let u6 = "";

        // ① 改行を [[BR]] に一時置換してGoogle翻訳に送る
const bab1 = u7
  .replace(/\r\n|\r/g, "\n")
  .replace(/\n{3,}/g, "\n\n")
  .replace(/\n/g, " [[BR]] ")
  .trim();

const url2zz =
  "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ja&dt=t&q=" +
  encodeURIComponent(bab1);

const p = fetch(url2zz)
  .then((r) => r.json())
  .then((d) => {
    // ② 翻訳結果の [[BR]] を <br> に戻す
    const u11 = extractTranslatedText(d)
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\s*\[\[BR\]\]\s*/gi, "<br>");

    // ③ 原文も \n を <br> に変換する
    const u7Html = u7
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\r?\n/g, "<br>");

    return `
      <article class="twit-post099"><div class="imdb-rev-sc"><div class="imdb-rev-sc-pp"><div class="imdb-rev-sc-pp2"><a href="${traktLink}" target="_blank" rel="noopener noreferrer" id="twitop21-non" class="nelinkall">${u5}</a><span class="imdb-rev-sc1bb ${u1pp}"> <span class="imdb-rev-sc1bb22"><svg class="svg-star22zz svg-pos2" data-slot="icon" fill="#FFD700" height="10" width="10" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"></path></svg>                ${u1}              </span>/10</span></div><p class="imdb-rev-sc-pp3 transdef55"></p></div><div class="imdb-rev-sc1"><div class="imdb-rev-sc2"></div><div class="imdb-rev-sc3"></div></div></div><div class="imdb-trans-0"><div class="imdb-trans-01">このレビューを翻訳する <svg class="sv-cas-85 svg-pos2" data-slot="icon" fill="none" height="15" width="15" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">  <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"></path></svg></div><div class="imdb-trans-02 transdef55-off"><div class="imdb-trans-02-in transdef55-off"></div><p class="imdb-trans-02bb">powered by Google 翻訳</p></div></div><div class="twit-post0-body transdef55-off"><div class="twit-post0-body-trere"><div class="transdef55-off"><div style="font-weight:400;">${u11}</div><div id="secgen55aa2" class="genben5bb"><p class="treggen9">原文を表示</p><div id="secgen552" class="genben5"><div id="retrans903">${u7Html}</div><div id="retrans90">再翻訳</div><div id="retrans902"><div class="imdb-trans-02bb">powered by Google 翻訳</div></div></div></div></div></div><div style="height:20px;"></div><p class="twit-post5">${u6}</p></div></article>`;
  })
            .catch((err) => {
              console.error("翻訳エラー:", err);
              return "";
            });

          fetchPromises.push(p);
        }

        Promise.all(fetchPromises).then((htmlBlocks) => {
          popo53 += htmlBlocks.join("");
          ppp.append("<section class='reveve89'>" + popo53 + "</section>");
          $(".logoonon2").append('<a href="' + traktLink + '" target="_blank" rel="noopener noreferrer">' + traktLink + '</a>');
          ppdd.fadeIn(200);
          pp2.hide();
          $(".errorpepe22").hide();
        });
      }
    })
    .catch(err => {
      ppp.append(errosm);
      pp2.hide();
    });

  $(document).on('click', '.treggen9', function () {
    $(this).toggle();
    $(this).parent().find(".genben5").show(200);
  });
  $('.alpoc65a').click(function () {
    $('.reveve89').animate({ scrollLeft: '-=200' }, 300);
  });
  $('.alpoc65b').click(function () {
    $('.reveve89').animate({ scrollLeft: '+=200' }, 300);
  });
};
                 
let hun55zz="";   var tomatozz= function(){  let ontput=""; const errosm2='<div id="errorpepebb" class="errorpepe22bb">No Data<br />レビューを再取得してみる場合はここをクリック</div>';   const ppp=$("#reviewtapz-body2bb"); const jasp=ppp.attr('class');  if (jasp.indexOf("stoprevv") >= 0){ }else if (jasp.indexOf("eratto22") >= 0 || jasp.indexOf("review")){const ppp2=$("#reviewtapz-body2bb2");   const ppdd=$(".flex-yuz2bb, .logoonon1bb");  const pp2=$(".gg789bb, .rev-ggbb"); const hulele=hun55zz.length; if(10>hulele){     const hun55b=$('.tmtt-ptt').data("tent");const hun255=hun55b.length;      if(hun255>1){hun55zz=hun55b;}else{$(".tomachik").addClass('gijisav');}   }ppp.addClass("stoprevv");ppp.removeClass("eratto22");const cri=$('#reviewtapz-body2bb');const audd=$('#reviewtapz-body2bb2');
const tscid=$("#tomscore-00");const tscrvv=$("#tom-rev-00");tscid.empty();
  const gg = hun55zz;  
            const api="https://script.google.com/macros/s/AKfycbxmjaIrw6TR-stQEFvNaeK52G0u-8m4NQJ3HdWfL4gbrx70n8Wtah74bBRLyoiH7IYa9w/exec?text=";
      fetch(api + encodeURIComponent(hun55zz), {
    mode: "cors"  })
  .then(response => {      if (!response.ok) {
          throw new Error("HTTP error! status: " + response.status);      }
      return response.json();   })
  .then(d => { const matt=JSON.stringify(d.tmater).replace(/\\n/g,"").replace(/\\/g,"");    const reved=JSON.stringify(d.clList).replace(/\\n/g,"").replace(/\\/g,""); const mep=d.clList.length; 
              const cttt=reved.length; if (cttt<200){tscrvv.append('<div id="errorpepebb" class="errorpepe22bb">No Data</div>');tscrvv.fadeIn(200);pp2.hide();return;}
   let baba="";let baba2=""; let baba3="";let baba5="";         const window2 = $(window).width();
                //    if(can[1].indexOf('"scorePercent":"') >= 0 || can2[1].indexOf('"scorePercent":"') >= 0) {$('#tomat-mm').empty();$('.tmt-top2').remove();}    
               let tomet55="";          if(matt.indexOf('criticsScore') >= 0) {   const bb5za=matt.split('criticsScore'); const bb250a=bb5za[1].split('scorePercent":"');const bb250a2z=bb250a[1].split('"');baba=bb250a2z[0];            
   if (baba >= 75) {tomet55="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiruGoeOQGuO2JeN6ynD8_vwd44LErEENLfQ4B2CChfuP64fLvbPh5oVV9SVqujIXBiM9Z49XFRNe4HTvAKOs-EZs7V-JXKqwU-JHpFa44763mgQuhj0NUsn5ycBKZ8XaGOxxdlgXEM-SQI6Rp0vniJtIZ2GSPI69p0-rDoSoHPeVr3O1oM7ksLn3t394Q/s1600-rw-e30/ffe.webp";} else if (baba >= 60) {tomet55="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhK5t0B24zFnzaMbft3zm4wG4x8QASOUq37xSRxwpE7PCCdYWQ4QlV5JlQXuFFVWVnNoI_9jZNQbJTTXUbEpOJe9HLNq7aatBMVBNgsnq-fmdkhvhEWM_KF549YJoQvMe40S1qQ1TAXZfCANsSQa3K07tscfGB-EcMFCrBTzLXVYQBLk2j-WIPiN5MfUag/s1600-rw-e30/icons8-%E3%83%88%E3%83%9E%E3%83%88-50.webp"; }  else {tomet55="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiH8c8cuzr88ATNPmOs75T6CHj-9jy-39_fBLJyJ1coJS9okAjBCYLhGvOf2wyDaM7Kg6iJb6B8bOzLEMw_6cOkWF-3jPoaQ4Od4O98URPeyQMJitxc2lVapVkUrYSVgQ0He1VY2z-wgVE/s256-no/";}                                         
      baba3='<div class="tmtt-sc" style="display:block !important;"><p class="tmm78" style="display:block !important;">Tomatometer</p><a href="'+gg+'" target="_blank" rel="noopener noreferrer"><div id="tomato11" class="tomato22" title="Tomatometer"><img src="'+tomet55+'" class="tomen899 imgrotto"  style=""/>'+baba+'</div></a><span id="vote-11" class="vote-11z"></span></div>';}               
                                      
 if(matt.indexOf('audienceScore') >= 0) {   const bb250ap=matt.split('scorePercent":"');const bb250a2zp=bb250ap[1].split('"');baba2=bb250a2zp[0];
        const veri=matt.split('certified');  const veri2=veri[1].split('score');              let tomet55z="";   if (baba2 >= 90 && veri2[0].indexOf('true') >= 0) {tomet55z="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj1xBUlga2GbZMDDeA255-5o0FjmDEqt7oO-6oYrK2FKC1jdv-UrycBjmxNpSHuuUf3iCEST3_GrXR1XrWH4CfQGQPwSYHjDcUkokXnxZo0YII88JzRcKu0hV-SGi_tDu7jmRobGk0axHoWEOB3FSaIMuPqLa_KrHyrJeFJBav4dh_E1-2bjC3iIA_QMsA/s1600-rw-e30/jgj67.webp";} else if (baba2 >= 60) {tomet55z="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhfMjPB24vJWPcBdV2fLbsmjItj4-sInmZFvqjQPvagYi_wxh0pBk4unYlbTDXQgJVsvcaVS0JJ1HPBIZ9hwZwNZoZcRhD4eCokKqqVdFMnyTZDecB3VgkQ2QS5VRCEDhsEbHAV4FUFtIlxgWJKy97nwD4e5uanb6jJHS-2zDlwEKwVwTdhcRPsNtwEqLQ/s1600-rw-e30/icons8-%E3%83%9D%E3%83%83%E3%83%97%E3%82%B3%E3%83%BC%E3%83%B3-48.webp"; }  else {tomet55z="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjylINSpZr1_1rcIm6i9nngxsB1KbG9xlxztdHb6_4f_9i7x9XZZX36EJg4qAn4Fk0sYe10t_55tcXdK8Cj3dQxhzkl-BJ5sRVa5aohc7DP-WmHT7NK5yTzHlqE-l4ByrVH1xsM6JUKTTP_ZvwNCvj0xa3TpAHKzRrofqm_bnTRZ1Uy5v0AJOrw2BkrCH4/s1600-rw-e30/hgf6ui.webp";}      
            baba5='<div class="tmtt-ad blockautm"><p class="tmm88 blockautm">Popcornmeter</p><a href="'+gg+'" target="_blank" rel="noopener noreferrer"><div id="tomato11n555" class="tomato22n"  style="" title="Popcornmeter"><img src="'+tomet55z+'" class="tomen899 imgrotto"  style=""/><div style="display:inline-block;margin-top:auto;">'+baba2+'</div></div></a><span id="vote-22" class="vote-22z"></span></div>';}    if(matt.indexOf('criticsScore') < 0 && matt.indexOf('audienceScore') < 0) { /*$(".logoonon2bb").append('<p style="" class="nodott">No Data</p>');$(".gepomen").hide();$(".tomachik").hide();$(".tomachik").addClass('gijisav'); */}  else if(matt.indexOf('criticsScore') >= 0 || matt.indexOf('audienceScore') < 0){   ontput= function(){     tscid.prepend('<div class="tmtt-ptt" data-tent="'+gg+'"></div><section class="inner-tscon-tp"><div class="inner-tscon">'+baba3+baba5+'</div></section>');$(".tomachik").show(); $(".gepomen").hide();$(".tomachik").removeClass('gijisav');   tscid.fadeIn(200);  ppdd.fadeIn(200);pp2.hide();}; }
              
 if (reved.indexOf("critics") >= 0){cri.show();}else{cri.hide();} if (reved.indexOf("audience") >= 0){audd.show();}else{audd.hide();}   if(mep==0){ tscrvv.append(errosm2);tscrvv.fadeIn(200);pp2.hide();    }else{const sh2tm = reved.split('slot="tile'); 
       
 let fetchPromises = [];  let fetchPromises2 = []; let popo53aa = ""; let popo53bb = ""; let pop7gg = "";  
for (let i = 1; i < mep; i++) {  let u1 = "", u3 = "", u7 = "", u3b = "", u7b = "", u10 = "", u11 = "", u5 = "", u6 = "";let raiting="";
 if (sh2tm[i].indexOf("critics") >= 0){   const bb1b = sh2tm[i].split('"name"');  const bb22b = bb1b[1].split('>');  const bb22bT = bb22b[1].split('<');  u3 = bb22bT[0];
if (sh2tm[i].indexOf('"content"') >= 0){ const bb1d = sh2tm[i].split('"content"');  const bb22d = bb1d[1].split('>');  const bb22dT = bb22d[1].split('<');  u7 = bb22dT[0];}else if (sh2tm[i].indexOf('"review"') >= 0){ const bb1d = sh2tm[i].split('"review"');  const bb22d = bb1d[1].split('>');  const bb22dT = bb22d[1].split('<');  u7 = bb22dT[0]; }   if (sh2tm[i].indexOf("score=") >= 0){ const bb1uu = sh2tm[i].split('score="');  const bb22uu = bb1uu[1].split('"'); /*const bb22uu22 = bb22uu[1].split('<'); */raiting='<span class="imdb-rev-sc1bb"> <span class="imdb-rev-sc1bb22"> <svg class="svg-star22zz svg-pos2" data-slot="icon" fill="#FFD700" height="10" width="10" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"></path></svg>'+bb22uu[0]+'/5</span></span>';}}else{
 const bb1 = sh2tm[i].split('score="');  const bb22 = bb1[1].split('"'); raiting='<span class="imdb-rev-sc1bb"> <span class="imdb-rev-sc1bb22"> <svg class="svg-star22zz svg-pos2" data-slot="icon" fill="#FFD700" height="10" width="10" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"></path></svg>'+bb22[0]+'/5</span></span>';    const bb1b = sh2tm[i].split('"name"');  const bb22b = bb1b[1].split('>');  const bb22bT = bb22b[1].split('<');  u3 = bb22bT[0];if (sh2tm[i].indexOf('"content"') >= 0){   const bb1d = sh2tm[i].split('"content"');  const bb22d = bb1d[1].split('>');  const bb22dT = bb22d[1].split('<');  u7 = bb22dT[0]; }else if (sh2tm[i].indexOf('"review"') >= 0){   const bb1d = sh2tm[i].split('"review"');  const bb22d = bb1d[1].split('>');  const bb22dT = bb22d[1].split('<');  u7 = bb22dT[0]; }  }
pop7gg= hun55zz; const bab1=u7.replace(/\?/g, ".").replace(/!/g, '.').replace(/[. ]/g, " ").replace(/\r?\n|\r/g, " ").replace(/\s+/g, " ").trim();
  const url2 =    "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=ja&dt=t&q=" +    encodeURIComponent(bab1);

                             if (sh2tm[i].indexOf("critics") >= 0){   const p = Promise.all([    fetch(url2).then((r) => r.json()).then((d) => d[0][0][0]),  ])
    .then(([translatedBody]) => {       u11 = translatedBody;
      return `
        <article class="twit-post099"><div class="imdb-rev-sc"><p class="imdb-rev-sc-pp"><p class="imdb-rev-sc-pp2"><a href="${gg}" target="_blank" rel="noopener noreferrer" id="twitop21" class="">${u5}</a>               ${raiting}              </p><p class="imdb-rev-sc-pp3 transdef55"></p></p><div class="imdb-rev-sc1"><div class="imdb-rev-sc2"><a href="${gg}" target="_blank" rel="noopener noreferrer" id="twitop21" class="" style="font-size:14px !important;color:#67C090 !important;">${u3}</a></div><div class="imdb-rev-sc3"></div></div></div><div class="imdb-trans-0"><div class="imdb-trans-01">このレビューを翻訳する <svg class="sv-cas-85 svg-pos2" data-slot="icon" fill="none" height="15" width="15" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">  <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"></path></svg></div><div class="imdb-trans-02 transdef55-off"><div class="imdb-trans-02-in transdef55-off"></div><p class="imdb-trans-02bb">powered by Google 翻訳</p></div></div><div class="twit-post0-body transdef55-off"><div class="twit-post0-body-trere"><div class="transdef55-off">${u11}<div id="secgen55aa2" class="genben5bb"><p class="treggen9">原文を表示</p><div id="secgen552" class="genben5"><p id="retrans903">${u7}</p><p id="retrans90">再翻訳</p><p id="retrans902"><p class="imdb-trans-02bb">powered by Google 翻訳</p></p></div></div></div></div><br/><br/><p class="twit-post5">${u6}</p></div></article>`;
    })    .catch((err) => {      console.error("翻訳エラー:", err);      return "";     });
  fetchPromises.push(p);}
else{   const p2 = Promise.all([    fetch(url2).then((r) => r.json()).then((d) => d[0][0][0]),  ])    .then(([translatedBody]) => {
       u11 = translatedBody;
      return `
        <article class="twit-post099"><div class="imdb-rev-sc"><p class="imdb-rev-sc-pp"><p class="imdb-rev-sc-pp2"><a href="${gg}" target="_blank" rel="noopener noreferrer" id="twitop21" class="">${u5}</a>               ${raiting}              </p><p class="imdb-rev-sc-pp3 transdef55"></p></p><div class="imdb-rev-sc1"><div class="imdb-rev-sc2"><a href="${gg}" target="_blank" rel="noopener noreferrer" id="twitop21" class="" style="font-size:14px !important;color:#67C090 !important;">${u3}</a></div><div class="imdb-rev-sc3"></div></div></div><div class="imdb-trans-0"><div class="imdb-trans-01">このレビューを翻訳する <svg class="sv-cas-85 svg-pos2" data-slot="icon" fill="none" height="15" width="15" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">  <path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"></path></svg></div><div class="imdb-trans-02 transdef55-off"><div class="imdb-trans-02-in transdef55-off"></div><p class="imdb-trans-02bb">powered by Google 翻訳</p></div></div><div class="twit-post0-body transdef55-off"><div class="twit-post0-body-trere"><div class="transdef55-off">${u11}<div id="secgen55aa2" class="genben5bb"><p class="treggen9">原文を表示</p><div id="secgen552" class="genben5"><p id="retrans903">${u7}</p><p id="retrans90">再翻訳</p><p id="retrans902"><p class="imdb-trans-02bb">powered by Google 翻訳</p></p></div></div></div></div><br/><br/><p class="twit-post5">${u6}</p></div></article>`;
    })    .catch((err) => {      console.error("翻訳エラー:", err);      return "";     });
  fetchPromises2.push(p2);}}
Promise.all([Promise.all(fetchPromises), Promise.all(fetchPromises2)])
  .then(([htmlBlocks1, htmlBlocks2]) => {      popo53aa += htmlBlocks1.join("");      tscrvv.find("#reviewtapz-body2bb").append("<section class='reveve895'>" + popo53aa + "</section>");
      popo53bb += htmlBlocks2.join("");      tscrvv.find("#reviewtapz-body2bb2").append("<div class='reveve895zz'>" + popo53bb + "</div>");
  tscrvv.fadeIn(200);      ppdd.fadeIn(200);      pp2.hide();      $(".errorpepe22bb").hide();
      if (typeof ontput === "function") ontput();  })  .catch(err => {ontput();});
/* setTimeout(function() {$(".logoonon2bb").append('<a href="'+pop7gg+'" target="_blank" rel="noopener noreferrer">'+pop7gg+'</a>');}, 2000);       setTimeout(function() {  pp2.hide(); $(".errorpepe22bb").hide();}, 12000);  */ 
              }  
   })  .catch(err => {
    tscrvv.append(errosm2);tscrvv.fadeIn(200); pp2.hide();    });
 $(document).on('click', '.treggen9', function () {$(this).toggle();$(this).parent().find(".genben5").show(200); });   $('.alpoc65a5').click(function() { $('.reveve895').animate({ scrollLeft: '-=200' }, 300);});$('.alpoc65b5').click(function() {  $('.reveve895').animate({ scrollLeft: '+=200' }, 300); }); $('.alpoc65a52').click(function() { $('.reveve895zz').animate({ scrollLeft: '-=200' }, 300);});$('.alpoc65b52').click(function() {  $('.reveve895zz').animate({ scrollLeft: '+=200' }, 300); }); } };
$(document).on('click', '#tracklink22, .review-itt02', function(e){   if (!$(e.target).closest('.imdbbox3 a').length) {
   const ber = $(".sabu777obZZ, .revhatpp2, .revhatpp, .sabu777ZZ, .delreeev");$(".menu-dbb1, #ad-bottom-f1ads, #ad-bottom-pc0").hide(200);  $('body').addClass('sccansell');ber.fadeIn(500);   }  });                 
    $(document).one('click', '#tracklink22, .review-itt02', function(e){   if (!$(e.target).closest('.imdbbox3 a').length) {
   const ber = $(".sabu777obZZ, .revhatpp2, .revhatpp, .sabu777ZZ, .delreeev");$(".menu-dbb1, #ad-bottom-f1ads, #ad-bottom-pc0").hide(200);  $('body').addClass('sccansell');ber.fadeIn(200); revimim();        }  });
                    $(document).on('click', '.tomachik, .review-itt03', function(e){   if (!$(e.target).closest('.tmt-top2 a').length) {
   const ber = $(".sabu777obZZ, .revhatpp2, .revhatppTT, .sabu777ZZ, .delreeev");$(".menu-dbb1, #ad-bottom-f1ads, #ad-bottom-pc0").hide(200);  $('body').addClass('sccansell');ber.fadeIn(500);    }  }); 
  $(document).one('click', '.tomachik', function(e){   if (!$(e.target).closest('.tmt-top2 a').length) {
                      const ber = $(".sabu777obZZ, .revhatpp2, .revhatppTT, .sabu777ZZ, .delreeev");$(".menu-dbb1, #ad-bottom-f1ads, #ad-bottom-pc0").hide(200);  $('body').addClass('sccansell');ber.fadeIn(500);    tomatozz();  }  }); 
                  $(document).one('click', '.review-itt03', function(){    const jaspee=$('#reviewtapz-body2').attr('class'); if (jaspee.indexOf("tedrapott") >= 0){}else{const hunnn=$('.tmtt-ptt a').attr('href');const hun2nn=hunnn.length;     if(hun2nn>1){hun55zz=hunnn;}else{ let tv13="m";let tv23="";const tepp=$('.post_fffm').text(); if (tepp.indexOf("TV") >= 0 || tepp.indexOf("シリーズ") >= 0){ tv13="tv"; tv23="/s01";}  const glget22=$("#single-header-title").text();if(glget22.indexOf("/") >= 0){const dat1CC9=glget22.split('/');const buu=dat1CC9[1].replace(/ /g,'_').replace(/'/g,'').toLowerCase();hun55zz="https://www.rottentomatoes.com/"+tv13+"/"+buu+tv23;}else{const una=location.href;const dat1CC9zz=una.split('ttid-');const juu55=dat1CC9zz[1].split('.');const buu3=juu55[0].replace(/-/g,'_').replace(/'/g,'').toLowerCase();hun55zz="https://www.rottentomatoes.com/"+tv13+"/"+buu3+tv23; }} }
        tomatozz();        }); 
  $(function(){    $(document).on('click', '.delreeev, .sabu777ZZ, .sabu777obZZ, .revhatpp, .revhatppTT', function(e){    if (!$(e.target).closest('.revhatpp-body').length) {const zazmm7 = $('.delreeev, .sabu777ZZ, .sabu777obZZ, .revhatpp, .revhatpp2, .revhatppTT'); zazmm7.fadeOut(200);   $('body').removeClass('sccansell'); $(".menu-dbb1, #ad-bottom-f1ads, #ad-bottom-pc0").fadeIn(200); } });   });    $(document).on('click', '#errorpepe', function(){ $(".errorpepe22").hide().empty();revimim(); $(".gg789").fadeIn(200);});       $(document).on('click', '#errorpepebb', function(){$(".errorpepe22bb").hide().empty();const ggg=$("#reviewtapz-body2bb");ggg.removeClass("stoprevv");ggg.addClass("eratto22"); tomatozz(); $(".gg789bb").fadeIn(200);}); 
                }); 
