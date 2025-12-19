//TOP輪播圖start

    var swiper = new Swiper(".mySwiper", {
	  effect: "slide",  //設定翻轉方式 1.slide 一般 2.fade 漸入 3.cube 方塊 4.coverflow 3d移動 5.flip 翻轉 6.cards 卡片式
	  direction: "horizontal", //設定翻轉方向 1.horizontal 左右 2.vertical 上下
	  loop: true, //開啟循環播放
    observer: true, //修改自己或子元素時自動初始化swiper
    observeParents: true, //修改自己或父元素時自動初始化swiper

	  autoplay: { //開啟自動播放
		  delay: 3000,  //1000為1秒換下一張,2000為1秒換下一張 *一般速度為3000
		  disableOnInteraction: false, //碰觸後自動播放不會停止
	  },
		
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
		
	  pagination: {
        el: ".swiper-pagination",
      },
    });

//TOP輪播圖設定end


//輪播橫版滑屏圖片 start

var swiper = new Swiper(".manyitems", {
	
  effect: "slide",  //設定翻轉方式 1.slide 一般 2.fade 漸入 3.cube 方塊 4.coverflow 3d移動 5.flip 翻轉 6.cards 卡片式
  direction: "horizontal", //設定翻轉方向 1.horizontal 左右 2.vertical 上下
  loop: true, //開啟循環播放
  loopPreventsSlide: true, //過渡時阻止切換操作
  observer: true, //修改自己或子元素時自動初始化swiper
  observeParents: true, //修改自己或父元素時自動初始化swiper
  speed: 2000, //每張移動所花的時間 數字越大越慢
  slidesPerView: 7, //同時展示張數
  spaceBetween:16, 

  autoplay: { //開啟自動播放
    delay: 0,  //1000為1秒換下一張,2000為1秒換下一張 *一般速度為3000
    disableOnInteraction: false, //碰觸後自動播放不會停止
  },
  
  breakpoints: {
    320: {   //當畫面大於320啟用
      slidesPerView: 5, //同時展示張數
      spaceBetween:16,

    },

    480: {  //當畫面大於480啟用
      slidesPerView: 6, //同時展示張數
      spaceBetween:16,

    },

    767: {  //當畫面大於767啟用
      slidesPerView: 7, //同時展示張數
      spaceBetween:16,

    },

    }

  });

//輪播橫版滑屏圖片 end


//滑鼠監控按下動作設定 start

const sliders = document.querySelectorAll('.xscroll-activity');
let isDown = false;
let startX;
let scrollLeft;

sliders.forEach(slider => {
  slider.addEventListener('mousedown', (e) => {
  isDown = true;
  slider.classList.add('active');
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});
slider.addEventListener('mouseleave', () => {
  isDown = false;
  slider.classList.remove('active');
});
slider.addEventListener('mouseup', () => {
  isDown = false;
  slider.classList.remove('active');
});
slider.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 3; //scroll-fast
  slider.scrollLeft = scrollLeft - walk;
  const links = slider.querySelectorAll('.xscroll-activity');
  for (var i = 0; i < links.length; i++) {
    links[i].classList.add('noclick');
  }
});
});

//滑鼠監控按下動作設定 end


//youtube設定 start

function onYouTubeIframeAPIReady() {
  var player;
  player = new YT.Player('VideoPlayer-1', {
    videoId: 'jfKfPfyJRdk',   // YouTube 影片ID 網址中v=到&ab之間的字數
    playerVars: {
      autoplay: 1,            // 1自動播放影片 0不自動
      controls: 1,            // 1顯示播放器 0不顯示
      showinfo: 0,            // 隱藏影片標題
      modestbranding: 0,      // 隱藏YouTube Logo
      loop: 1,                // 1重覆播放 0不重覆
      playlist:'jfKfPfyJRdk', // 當使用影片要重覆播放時，需再輸入YouTube 影片ID
      fs: 0,                  // 隱藏全螢幕按鈕
      cc_load_policty: 0,     // 隱藏字幕
      iv_load_policy: 3,      // 隱藏影片註解
      autohide: 0             // 影片播放時，隱藏影片控制列
    },
    events: {
      onReady: function(e) {
        e.target.mute();      //播放時預設靜音 不需要可刪除
        
      }
    }
  });
 }

//youtube設定 end


//折疊選單設定 start

var acc = document.getElementsByClassName("accordion-item");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var accordionpanel = this.nextElementSibling;
    if (accordionpanel.style.display === "block") {
      accordionpanel.style.display = "none";
    } else {
      accordionpanel.style.display = "block";
    }
  });
}

//折疊選單設定 end




//主選單用js
function openPage(pageName,elmnt,color) {
  var i, tabcontent, tablinks;
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }
  tablinks = document.getElementsByClassName("tablink");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].style.backgroundColor = "";
  }
  document.getElementById(pageName).style.display = "block";
  elmnt.style.backgroundColor = color;
}

// Get the element with id="defaultOpen" and click on it
document.getElementById("defaultOpen").click();



//次選單用js-01
$('.tab-content').hide();
//show the first tab content
$('#tab-1').show();

$('#select-box').change(function () {
 dropdown = $('#select-box').val();
//first hide all tabs again when a new option is selected
$('.tab-content').hide();
//then show the tab content of whatever option value was selected
$('#' + "tab-" + dropdown).show();                                    
});

//次選單用js-02
$('.aab-content').hide();
//show the first tab content
$('#aab-1').show();

$('#select-box02').change(function () {
 dropdown = $('#select-box02').val();
//first hide all tabs again when a new option is selected
$('.aab-content').hide();
//then show the tab content of whatever option value was selected
$('#' + "aab-" + dropdown).show();                                    
});

//次選單用js-03
$('.bab-content').hide();
//show the first tab content
$('#bab-1').show();

$('#select-box03').change(function () {
 dropdown = $('#select-box03').val();
//first hide all tabs again when a new option is selected
$('.bab-content').hide();
//then show the tab content of whatever option value was selected
$('#' + "bab-" + dropdown).show();                                    
});

//次選單用js-04
$('.cab-content').hide();
//show the first tab content
$('#cab-1').show();

$('#select-box04').change(function () {
 dropdown = $('#select-box04').val();
//first hide all tabs again when a new option is selected
$('.cab-content').hide();
//then show the tab content of whatever option value was selected
$('#' + "cab-" + dropdown).show();                                    
});






