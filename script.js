// 제목 세로표시 방지 안전장치
(function(){
  const title = document.querySelector('.title');
  if(title){
    const st = getComputedStyle(title);
    if(st.writingMode !== 'horizontal-tb'){
      title.style.writingMode = 'horizontal-tb';
      title.style.textOrientation = 'mixed';
    }
  }
})();