{
  // 휴진일은 여기에 추가합니다 (연-월-일)
  const closed=['2026-12-25','2027-01-01','2027-02-06','2027-02-08','2027-03-01','2027-05-01','2027-05-05','2027-05-13','2027-07-17','2027-09-14','2027-09-15','2027-09-16','2027-10-09','2027-12-25'];
  // 단축 진료일(대체공휴일 09:00~15:00)
  const short=['2027-02-09','2027-05-03','2027-07-19','2027-08-16','2027-10-04','2027-10-11','2027-12-27'];
  // 팝업을 마지막으로 보여줄 날짜
  const popUntil='2027-01-02';
  const docs={1:'왕성민, 안치윤',2:'왕성민, 안치윤 (오후 2시부터)',3:'왕성민, 한지수',4:'안치윤, 한지수',5:'왕성민, 안치윤',6:'왕성민, 안치윤'};
  const names='일월화수목금토',$=id=>document.getElementById(id);
  const now=new Date(Date.now()+9*3600e3),day=now.getUTCDay(),date=now.toISOString().slice(0,10); // 한국 시간
  const off=day===0||closed.includes(date);
  if($('tDay')){
  $('tDay').textContent=`오늘 (${names[day]})`;
  $('tTime').textContent=off?'휴진':day===6||short.includes(date)?'09:00~15:00':'09:00~20:00';
  let next=now;const rest=t=>t.getUTCDay()===0||closed.includes(t.toISOString().slice(0,10));
  while(rest(next))next=new Date(+next+864e5);
  if(off)$('tLab').textContent='다음 진료';
  $('tDoc').textContent=off?`${next.getUTCMonth()+1}월 ${next.getUTCDate()}일 (${names[next.getUTCDay()]}) 오전 9시부터`:short.includes(date)?'전화로 확인해 주세요':docs[day];
  $('week').innerHTML=[1,2,3,4,5,6].map(d=>`<li${d===day&&!off?' class="now"':''}><span>${names[d]}</span><span>${docs[d]}</span></li>`).join('');
  }
  const nav=$('nav'),btn=$('menuBtn'),menu=o=>{nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.textContent=o?'닫기':'메뉴'};
  btn.onclick=()=>{const o=!nav.classList.contains('open');menu(o);nav.querySelector('.dd').open=o};
  const dd=nav.querySelector('.dd');
  nav.onclick=e=>{if(e.target.closest('a')){menu(false);dd.open=false}};
  document.addEventListener('click',e=>{if(!dd.contains(e.target)&&e.target!==btn)dd.open=false});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')dd.open=false});
  if($('pop')){
  let until=0;try{until=+localStorage.getItem('popHide')||0}catch(e){}
  $('pop').hidden=date>popUntil||Date.now()<until;
  $('popClose').onclick=()=>{$('pop').hidden=true};
  $('popHide').onclick=()=>{try{localStorage.setItem('popHide',Date.now()+3*864e5)}catch(e){}$('pop').hidden=true};
  }
  // 글 분류 버튼
  const tabs=document.querySelectorAll('.tabs button');
  tabs.forEach(b=>b.onclick=()=>{
    tabs.forEach(x=>x.setAttribute('aria-pressed',x===b));
    let n=0;document.querySelectorAll('[data-topic]').forEach(li=>{li.hidden=b.dataset.t!==''&&li.dataset.topic!==b.dataset.t;if(!li.hidden)n++});
    $('none').hidden=n>0;
  });
  // 글 안의 체크리스트를 누를 수 있게 합니다
  document.querySelectorAll('.txt li input[type=checkbox]').forEach(c=>{c.disabled=false;const l=document.createElement('label');c.before(l);while(l.nextSibling)l.append(l.nextSibling)});
}
