const projects=[
{
 id:'major-clinic',name:'Major Clinic',title:'Редизайн сайта сети клиник',platform:'Веб и мобильная версия',year:'2024 — сейчас',mock:['home','mobdoc'],
 heading:'От поиска врача до заявки на приём',
 intro:'В пяти клиниках сети принимают больше 200 врачей. Пациент может знать фамилию врача, искать конкретную услугу или просто хотеть попасть в ближайший филиал. Мне нужно было связать эти разные точки входа с записью.',
 role:'Отвечала за UX и UI сайта. Изучала поведение пациентов в Яндекс.Метрике, согласовывала сценарии с аналитиками и маркетологами, собрала UI-кит и проверяла вёрстку.',
 metric:'5 → 3',result:'Вместо пяти шагов до отправки заявки осталось три. По данным Яндекс.Метрики, отказы при записи снизились на 25%.',
 parts:[
 ['Как найти нужную услугу','На главной вынесла в быстрые ссылки частые запросы, например МРТ и вызов врача на дом. В каталоге можно ввести название услуги, перейти к популярной процедуре или посмотреть все направления по алфавиту.',[['home','Главная страница и быстрые ссылки'],['services','Поиск и каталог медицинских услуг']]],
 ['Сколько стоит приём и куда ехать','На странице направления рядом с ценой первичного приёма показала филиалы и ближайшие станции метро. Кнопка записи находится здесь же. Для тех, кто хочет разобраться подробнее, ниже есть переходы к врачам, услугам и отзывам.',[['service','Неврология. Стоимость, филиалы и переход к записи']]],
 ['Что помогает выбрать врача','Чтобы сравнить специалистов, пациенту нужны стаж, стоимость приёма и адрес. Вывела эти данные в список. В профиле врача добавила специализацию и возраст пациентов, которых он принимает.',[['doctors','Список врачей с фильтрами и ценами'],['doctor','Профиль врача и условия приёма']]],
 ['Два способа записаться','В личном кабинете пациент сам выбирает свободное время. За этот сценарий отвечает внешний сервис. На сайте я спроектировала второй путь для тех, кто хочет оставить заявку без регистрации. Пациент указывает услугу, врача и удобную дату. Точное время согласует с оператором по телефону. Для общего запроса на консультацию достаточно имени и телефона.',[['request','Короткая форма для обратного звонка']]],
 ['Что меняется на телефоне','В мобильной шапке оставила быстрый звонок и вызов врача на дом. В профиле выстроила данные в одну колонку. Для сайта также подготовила версию для слабовидящих.',[['mobhome','Главная на телефоне'],['mobdoc','Мобильная версия профиля врача']],'phones']
 ]},
{
 id:'auchan',name:'АШАН Retail',title:'Портал поставщиков',platform:'B2B · Веб',year:'2022 — 2024',mock:['table','photos'],
 heading:'Как зарегистрировать товар и передать заявку коллеге',
 intro:'Чтобы добавить товар в ассортимент, поставщик заполняет карточку, а сотрудники АШАНа проверяют данные. Разные формы и отсутствие подсказок приводили к ошибкам. Когда менялся ответственный, нужно было разобраться, кто продолжит работу.',
 role:'Проектировала создание и передачу заявки, работала с дизайн-системой портала. Объединила больше десяти шагов в четыре этапа и описала поведение формы при ошибках и выходе.',
 metric:'−40%',result:'После внедрения подсказок, автозаполнения и проверки полей поставщики стали допускать на 40% меньше ошибок.',
 parts:[
 ['Что требует внимания','В общей таблице может быть больше тысячи процессов. Разделила их по задачам. Менеджер может сразу открыть те, где нужно его действие, или вернуться к запущенным им процессам. В строке видны этап, поставщик и ответственный.',[['table','Реестр процессов создания артикула']]],
 ['Как сократить ручной ввод','Вместо того чтобы каждый раз вводить адрес вручную, пользователь выбирает контакт из списка для конкретного поставщика. В один процесс можно добавить несколько позиций. Общие данные заполняются один раз.',[['autocomplete','Выбор почты поставщика'],['form','Добавление нескольких позиций в заявку']]],
 ['Какие фотографии нужны','Разделила фотографии по назначению. Поставщик сразу видит, какие нужны ракурсы, где разместить фото состава и какое разрешение требуется. Подробные требования можно скачать прямо здесь.',[['photos','Вкладка «Фото» в карточке артикула']],'compact'],
 ['Что будет с несохранёнными данными','Если пользователь выходит после изменения полей, диалог предлагает сохранить данные, выйти без сохранения или вернуться к редактированию. Это важно для длинной формы, в которую уже добавлено несколько товаров.',[['exit','Предупреждение при выходе из формы']]],
 ['Кто продолжит работу','Передачу процесса разместила в списке. В окне выбора виден номер заявки, а у каждого исполнителя указаны имя, почта и роль. Так проще отличить коллег с похожими именами.',[['transfer','Передача активного процесса другому исполнителю']]]
 ]},
{
 id:'grass',name:'Grass HR',title:'Заявления и справки сотрудников',platform:'Мобильное приложение',year:'2022',mock:['calendar','list','view'],
 heading:'От заявления на отпуск до подписи приказа',
 intro:'Сотрудники отправляли заявления по почте или приносили на бумаге. Чтобы узнать, согласован ли отпуск, приходилось снова обращаться к руководителю или в отдел кадров.',
 role:'Это мой первый проект в роли UX/UI-дизайнера. Я провела интервью с восемью сотрудниками, поговорила с HR и составила карту пути сотрудника. Доработала UI-кит и провела юзабилити-тесты прототипов.',
 metric:'20% → 5%',result:'Доля заявлений с ошибками снизилась после того, как форма стала проверять даты и заполнение обязательных полей.',
 parts:[
 ['Что с моим заявлением','По итогам интервью я сделала историю заявок первым экраном раздела. Цветная метка дублируется текстом, поэтому сотрудник сразу видит, что уже согласовано, а где выпущен приказ. Из этого же списка можно создать новую заявку.',[['list','История заявок и статусы'],['select','Выбор между справкой и заявлением']],'phones'],
 ['Как указать даты отпуска','После выбора типа заявления форма показывает нужные поля. В календаре виден весь диапазон отпуска. Пока обязательные поля пусты, отправка недоступна.',[['date','Поля заявления на отпуск'],['calendar','Выбор периода в календаре']],'phones'],
 ['Как понять, что всё готово','Когда приказ выпущен, сотрудник сверяет период и количество дней. Для подписи вводит шестизначный код. После подтверждения приложение сообщает, что приказ подписан.',[['view','Проверка дат и переход к подписи'],['sign','Подтверждение подписи кодом'],['signed','Результат подписания приказа']],'phones']
 ]}]
const $=s=>document.querySelector(s)
const arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>'
const dimensions={"autocomplete":[1366,768],"avatar":[278,359],"calendar":[375,812],"contact":[600,400],"date":[375,812],"doctor":[1360,878],"doctors":[1360,1080],"exit":[1366,768],"form":[1366,768],"home":[1920,850],"list":[375,812],"mobdoc":[750,1760],"mobhome":[922,1970],"photos":[748,658],"request":[1600,441],"select":[375,812],"service":[1360,925],"services":[1360,1210],"sign":[375,812],"signed":[375,812],"table":[1366,893],"transfer":[1366,893],"view":[375,812]}
const pic=(name,alt='',loading='lazy')=>`<img style="aspect-ratio:${dimensions[name].join('/')}" loading="${loading}" src="${name}.webp" alt="${alt}">`
function cover(p,i){
 return `<a class="cover ${p.id}" href="#${p.id}"><div class="summary"><span>${p.platform}</span><h3>${p.name}</h3><p>${p.title}</p><b>Смотреть кейс ${arrow}</b></div>
 <div class="art" aria-hidden="true">${p.mock.map((n,j)=>`<div class="device d${j}">${pic(n,'',i?'lazy':'eager')}</div>`).join('')}</div></a>`
}
$('#works').innerHTML=projects.map(cover).join('')
let gallery=[], current=0
const modal=$('dialog'),canvas=$('#canvas'),base=document.title
function showPic(i){
 current=(i+gallery.length)%gallery.length
 const [name,alt]=gallery[current]
 canvas.innerHTML=pic(name,alt,'eager')
 canvas.classList.remove('large')
 $('#zoom').textContent='Увеличить'
 $('#counter').textContent=(current+1)+' / '+gallery.length
 $('#caption').textContent=alt
 if(!modal.open)modal.showModal()
 document.body.classList.add('locked')
 canvas.scrollTo(0,0)
}
$('#close').onclick=()=>modal.close()
modal.onclose=()=>document.body.classList.remove('locked')
$('#prev').onclick=()=>showPic(current-1)
$('#next').onclick=()=>showPic(current+1)
modal.onkeydown=e=>{
 if(e.key==='ArrowRight')showPic(current+1)
 if(e.key==='ArrowLeft')showPic(current-1)
}
$('#zoom').onclick=canvas.onclick=()=>{
 const large=canvas.classList.toggle('large')
 $('#zoom').textContent=large?'Уместить':'Увеличить'
 const img=canvas.querySelector('img')
 if (large && img.naturalWidth){
    const ratio=img.naturalWidth/img.naturalHeight
    const fit=Math.min(canvas.clientWidth,canvas.clientHeight*ratio)
    const width=Math.max(fit*1.65,Math.min(img.naturalWidth,fit*3.4))
    img.style.width=width+'px'
    img.style.height=width/ratio+'px'
 }else img.removeAttribute('style')
 canvas.scrollTo((canvas.scrollWidth-canvas.clientWidth)/2,0)
}
let touch
canvas.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true})
canvas.addEventListener('touchend',e=>{
 if(!touch||canvas.classList.contains('large'))return
 const {clientX,clientY}=e.changedTouches[0], dx=touch.clientX-clientX
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(touch.clientY-clientY)*2)showPic(current+Math.sign(dx))
 touch=null
})
let last,returnY=0
function route(){
 const id=location.hash.slice(1), i=projects.findIndex(p=>p.id===id),p=projects[i],detail=$('#detail')
 if(modal.open)modal.close()
 $('#index').hidden=!!p;detail.hidden=!p
 document.title=p?p.name+' — '+base:base
 if(p){
  let j=0
  gallery=p.parts.flatMap(s=>s[2])
  const next=projects[(i+1)%projects.length]
  detail.innerHTML=`<div class="bar"><a class="back" href="#projects">← Все проекты</a><button class="viewall">Смотреть макеты · ${gallery.length} ${arrow}</button></div>
  <article class="${p.id}"><div class="meta">${p.name}　 /　 ${p.year}</div>
  <h1 tabindex="-1">${p.heading}</h1>
  <div class="brief"><p>${p.intro}</p><p>${p.role}</p></div>
  <div class="impact"><strong>${p.metric}</strong><p>${p.result}</p></div>
  ${i===1?'<small>Имена и рабочие адреса в макетах заменены демонстрационными данными.</small>':''}
  ${p.parts.map(([title,text,screens,type=''],k)=>`<section class="chapter"><div class="story"><h2><span>0${k+1}</span>${title}</h2><p>${text}</p></div>
  <div class="shots ${type}">${screens.map(([n,caption])=>`<figure><button data-idx="${j++}" aria-label="Увеличить. ${caption}">${pic(n,caption)}<span>＋</span></button><figcaption>${caption}</figcaption></figure>`).join('')}</div></section>`).join('')}
  </article><div class="end"><a href="#projects">← Все проекты</a><a href="#${next.id}">Далее · ${next.name} →</a></div>`
  detail.querySelector('.viewall').onclick=()=>showPic(0)
  detail.querySelectorAll('figure button').forEach(b=>b.onclick=()=>showPic(+b.dataset.idx))
  window.scrollTo(0,0);detail.querySelector('h1').focus({preventScroll:true})
 }else{
  if(last&&id!=='top'&&!id&&returnY)window.scrollTo(0,returnY)
  else document.getElementById(id||'top')?.scrollIntoView()
  detail.innerHTML=''
 }
 last=p
}
history.scrollRestoration='manual'
$('#works').addEventListener('click',()=>{returnY=scrollY})
window.addEventListener('hashchange',route)
route()
