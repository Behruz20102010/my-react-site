import React, { useState, useEffect, useRef, useCallback, createContext, useContext } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

/* ═══════════════════════════════════════════
   TRANSLATIONS — 10 LANGUAGES
═══════════════════════════════════════════ */
const LANGS = {
  uz: {
    code:"uz", name:"O'zbek", flag:"🇺🇿",
    appName:"HealthRunning",
    tagline:"Sog'lom hayot — faol hayot",
    login:"Kirish", register:"Ro'yxat", logout:"Chiqish",
    email:"Email", password:"Parol", fullName:"To'liq Ism",
    namePlaceholder:"Ismingizni kiriting", passPlaceholder:"Kamida 6 belgi",
    loginBtn:"Kirish →", registerBtn:"Ro'yxatdan o'tish →",
    emailExists:"Bu email allaqachon ro'yxatdan o'tgan",
    emailNotFound:"Bu email topilmadi",
    wrongPass:"Parol noto'g'ri",
    loading:"Kutilmoqda…",
    localOnly:"🔒 Ma'lumotlar faqat shu qurilmada saqlanadi",
    dashboard:"Dashboard", activities:"Faoliyat", history:"Tarix",
    achievements:"Yutuqlar", profile:"Profil", record:"Yozish",
    hello:"Salom",
    todayMove:"Bugun ham harakatlanaylik!",
    healthData:"Sog'liq Ma'lumotlari",
    healthProfile:"ning profili",
    age:"Yosh", height:"Bo'y (sm)", weight:"Vazn (kg)", bmi:"BMI",
    streak:"Streak", days:"kun", bestStreak:"Eng yaxshi",
    weeklyGoal:"Haftalik Maqsad", completed:"% bajarildi",
    totalDist:"Jami Masofa", totalTime:"Jami Vaqt", calories:"Kaloriya",
    avgPace:"O'rt. Tezlik",
    weeklyDist:"Haftalik Masofa",
    recentActivities:"So'nggi Faoliyatlar",
    allActivities:"Barchasi →",
    noActivities:"Birinchi faoliyatingizni boshlang",
    startBtn:"Boshlash →",
    latestAchievements:"Yutuqlar",
    noAchievements:"Birinchi yutuqni qo'lga kiriting",
    actHistoryTitle:"Faoliyatlar Tarixi",
    actHistoryCount:"ta faoliyat",
    filterAll:"Hammasi", filterNewest:"Eng Yangi", filterOldest:"Eng Eski",
    noActFound:"Faoliyat topilmadi", noActDesc:"Birinchi faoliyatingizni boshlang",
    startRecord:"Faoliyat Yozish", realTimeGPS:"Real vaqtda GPS kuzatuvi",
    liveTracking:"JONLI KUZATUV", gpsPoints:"ta GPS nuqta",
    startPrompt:"Boshlash tugmasini bosib GPS kuzatuvini yoqing",
    savedNew:"Saqlandi — Yangi faoliyat boshlash uchun tugmani bosing",
    newActivity:"+ Yangi Faoliyat",
    startGPS:"Boshlash →", stopSave:"⏹ To'xtatish va Saqlash",
    savedTitle:"Ajoyib! Faoliyat saqlandi", savedDesc:"Tarixdan marshrut xaritasini ko'ring",
    mapLoading:"Xarita yuklanmoqda…", locating:"Joylashuv aniqlanmoqda…",
    noGPS:"GPS qo'llab-quvvatlanmaydi", tooShort:"Yugurish juda qisqa edi",
    noRoute:"GPS marshrut mavjud emas",
    distance:"Masofa", duration:"Davomiyligi", avgSpeed:"O'rt. Tezlik",
    speed:"Tezlik", gpsPoints2:"GPS Nuqta",
    back:"← Orqaga",
    achieveTitle:"Yutuqlar", achieveProgress:"Umumiy Natija",
    achieved:"✓ QOZONILDI",
    myProfile:"Mening Profilim", healthMetrics:"Sog'liq Ko'rsatkichlari",
    editProfile:"Tahrirlash", cancelEdit:"Bekor", saveEdit:"Saqlash",
    saving:"…", savedMsg:"Profil yangilandi ✓",
    weeklyGoalKm:"Haftalik Maqsad (km)", weightKg:"Vazn (kg)", heightCm:"Bo'y (sm)",
    currentStreak:"Joriy Streak", bestStreakLabel:"Eng Yaxshi", achieveCount:"Yutuqlar",
    totalStats:"Jami Statistika", totalDistLabel:"Jami Masofa",
    totalTimeLabel:"Jami Vaqt", totalCalLabel:"Jami Kaloriya",
    actCount:"Faoliyat soni", topSport:"Eng Ko'p Sport", avgPaceLabel:"O'rt. Tezlik",
    bmiUnderweight:"Ozib ketgan", bmiNormal:"Normal", bmiOverweight:"Ortiqcha vazn", bmiObese:"Semizlik",
    onboardTitle:"Profilingizni to'ldiring",
    birthDate:"Tug'ilgan Sanangiz", birthDesc:"Siz haqingizda ko'proq bilish uchun",
    birthYear:"Yil", birthYearPh:"Yilni tanlang", birthMonth:"Oy", birthMonthPh:"Oy",
    birthDay:"Kun", birthDayPh:"Kun",
    yourAge:"Yoshingiz:",
    bodyInfo:"Jismoniy Ko'rsatkichlar", bodyDesc:"BMI va sog'liq tahlili uchun",
    heightPh:"Masalan: 175", weightPh:"Masalan: 70", bmiLabel:"BMI ko'rsatkich",
    next:"Keyingisi →", prev:"← Orqaga", start:"Boshlash 🚀",
    saving2:"Saqlanmoqda…", skip:"O'tkazib yuborish",
    step:"—",
    months:["Yanvar","Fevral","Mart","Aprel","May","Iyun","Iyul","Avgust","Sentabr","Oktabr","Noyabr","Dekabr"],
    days2:["Yak","Du","Se","Cho","Pa","Ju","Sha"],
    sports:{run:"Yugurish",cycle:"Velosiped",walk:"Yurish",hike:"Tog' yurish"},
  },
  ru: {
    code:"ru", name:"Русский", flag:"🇷🇺",
    appName:"HealthRunning",
    tagline:"Здоровая жизнь — активная жизнь",
    login:"Войти", register:"Регистрация", logout:"Выйти",
    email:"Email", password:"Пароль", fullName:"Полное имя",
    namePlaceholder:"Введите ваше имя", passPlaceholder:"Минимум 6 символов",
    loginBtn:"Войти →", registerBtn:"Зарегистрироваться →",
    emailExists:"Этот email уже зарегистрирован",
    emailNotFound:"Email не найден",
    wrongPass:"Неверный пароль",
    loading:"Загрузка…",
    localOnly:"🔒 Данные хранятся только на этом устройстве",
    dashboard:"Главная", activities:"Активность", history:"История",
    achievements:"Достижения", profile:"Профиль", record:"Запись",
    hello:"Привет",
    todayMove:"Давай продолжим движение!",
    healthData:"Данные о здоровье",
    healthProfile:"профиль",
    age:"Возраст", height:"Рост (см)", weight:"Вес (кг)", bmi:"ИМТ",
    streak:"Серия", days:"дней", bestStreak:"Лучшая серия",
    weeklyGoal:"Цель недели", completed:"% выполнено",
    totalDist:"Общая дистанция", totalTime:"Общее время", calories:"Калории",
    avgPace:"Средний темп",
    weeklyDist:"Расстояние за неделю",
    recentActivities:"Последние активности",
    allActivities:"Все →",
    noActivities:"Начните первую активность",
    startBtn:"Начать →",
    latestAchievements:"Достижения",
    noAchievements:"Получите первое достижение",
    actHistoryTitle:"История активностей",
    actHistoryCount:"активностей",
    filterAll:"Все", filterNewest:"Новейшие", filterOldest:"Старейшие",
    noActFound:"Активности не найдены", noActDesc:"Начните первую активность",
    startRecord:"Запись активности", realTimeGPS:"GPS-отслеживание в реальном времени",
    liveTracking:"ПРЯМАЯ ТРАНСЛЯЦИЯ", gpsPoints:"GPS точек",
    startPrompt:"Нажмите кнопку старт для включения GPS",
    savedNew:"Сохранено — нажмите для новой активности",
    newActivity:"+ Новая активность",
    startGPS:"Начать →", stopSave:"⏹ Стоп и сохранить",
    savedTitle:"Отлично! Активность сохранена", savedDesc:"Просмотрите маршрут в истории",
    mapLoading:"Загрузка карты…", locating:"Определение местоположения…",
    noGPS:"GPS не поддерживается", tooShort:"Пробежка слишком короткая",
    noRoute:"GPS маршрут недоступен",
    distance:"Расстояние", duration:"Длительность", avgSpeed:"Средний темп",
    speed:"Скорость", gpsPoints2:"GPS точек",
    back:"← Назад",
    achieveTitle:"Достижения", achieveProgress:"Общий результат",
    achieved:"✓ ПОЛУЧЕНО",
    myProfile:"Мой профиль", healthMetrics:"Показатели здоровья",
    editProfile:"Редактировать", cancelEdit:"Отмена", saveEdit:"Сохранить",
    saving:"…", savedMsg:"Профиль обновлён ✓",
    weeklyGoalKm:"Недельная цель (км)", weightKg:"Вес (кг)", heightCm:"Рост (см)",
    currentStreak:"Текущая серия", bestStreakLabel:"Лучший результат", achieveCount:"Достижения",
    totalStats:"Общая статистика", totalDistLabel:"Общее расстояние",
    totalTimeLabel:"Общее время", totalCalLabel:"Всего калорий",
    actCount:"Кол-во активностей", topSport:"Любимый спорт", avgPaceLabel:"Средний темп",
    bmiUnderweight:"Недовес", bmiNormal:"Норма", bmiOverweight:"Лишний вес", bmiObese:"Ожирение",
    onboardTitle:"Заполните профиль",
    birthDate:"Дата рождения", birthDesc:"Чтобы узнать о вас больше",
    birthYear:"Год", birthYearPh:"Выберите год", birthMonth:"Месяц", birthMonthPh:"Месяц",
    birthDay:"День", birthDayPh:"День",
    yourAge:"Ваш возраст:",
    bodyInfo:"Физические показатели", bodyDesc:"Для расчёта ИМТ и здоровья",
    heightPh:"Например: 175", weightPh:"Например: 70", bmiLabel:"Показатель ИМТ",
    next:"Далее →", prev:"← Назад", start:"Начать 🚀",
    saving2:"Сохранение…", skip:"Пропустить",
    step:"—",
    months:["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],
    days2:["Вс","Пн","Вт","Ср","Чт","Пт","Сб"],
    sports:{run:"Бег",cycle:"Велосипед",walk:"Ходьба",hike:"Горный поход"},
  },
  en: {
    code:"en", name:"English", flag:"🇬🇧",
    appName:"HealthRunning",
    tagline:"Healthy life — active life",
    login:"Login", register:"Register", logout:"Sign out",
    email:"Email", password:"Password", fullName:"Full Name",
    namePlaceholder:"Enter your name", passPlaceholder:"At least 6 characters",
    loginBtn:"Login →", registerBtn:"Register →",
    emailExists:"This email is already registered",
    emailNotFound:"Email not found",
    wrongPass:"Incorrect password",
    loading:"Loading…",
    localOnly:"🔒 Data stored only on this device",
    dashboard:"Dashboard", activities:"Activity", history:"History",
    achievements:"Achievements", profile:"Profile", record:"Record",
    hello:"Hello",
    todayMove:"Let's keep moving today!",
    healthData:"Health Data",
    healthProfile:"profile",
    age:"Age", height:"Height (cm)", weight:"Weight (kg)", bmi:"BMI",
    streak:"Streak", days:"days", bestStreak:"Best streak",
    weeklyGoal:"Weekly Goal", completed:"% completed",
    totalDist:"Total Distance", totalTime:"Total Time", calories:"Calories",
    avgPace:"Avg. Pace",
    weeklyDist:"Weekly Distance",
    recentActivities:"Recent Activities",
    allActivities:"All →",
    noActivities:"Start your first activity",
    startBtn:"Start →",
    latestAchievements:"Achievements",
    noAchievements:"Earn your first achievement",
    actHistoryTitle:"Activity History",
    actHistoryCount:"activities",
    filterAll:"All", filterNewest:"Newest", filterOldest:"Oldest",
    noActFound:"No activities found", noActDesc:"Start your first activity",
    startRecord:"Record Activity", realTimeGPS:"Real-time GPS tracking",
    liveTracking:"LIVE TRACKING", gpsPoints:"GPS points",
    startPrompt:"Press start to enable GPS tracking",
    savedNew:"Saved — press for a new activity",
    newActivity:"+ New Activity",
    startGPS:"Start →", stopSave:"⏹ Stop & Save",
    savedTitle:"Amazing! Activity saved", savedDesc:"View the route in history",
    mapLoading:"Loading map…", locating:"Locating…",
    noGPS:"GPS not supported", tooShort:"Run was too short",
    noRoute:"GPS route not available",
    distance:"Distance", duration:"Duration", avgSpeed:"Avg. Pace",
    speed:"Speed", gpsPoints2:"GPS Points",
    back:"← Back",
    achieveTitle:"Achievements", achieveProgress:"Overall Progress",
    achieved:"✓ EARNED",
    myProfile:"My Profile", healthMetrics:"Health Metrics",
    editProfile:"Edit", cancelEdit:"Cancel", saveEdit:"Save",
    saving:"…", savedMsg:"Profile updated ✓",
    weeklyGoalKm:"Weekly Goal (km)", weightKg:"Weight (kg)", heightCm:"Height (cm)",
    currentStreak:"Current Streak", bestStreakLabel:"Best", achieveCount:"Achievements",
    totalStats:"Total Stats", totalDistLabel:"Total Distance",
    totalTimeLabel:"Total Time", totalCalLabel:"Total Calories",
    actCount:"Activity Count", topSport:"Top Sport", avgPaceLabel:"Avg. Pace",
    bmiUnderweight:"Underweight", bmiNormal:"Normal", bmiOverweight:"Overweight", bmiObese:"Obese",
    onboardTitle:"Complete your profile",
    birthDate:"Your Date of Birth", birthDesc:"To learn more about you",
    birthYear:"Year", birthYearPh:"Select year", birthMonth:"Month", birthMonthPh:"Month",
    birthDay:"Day", birthDayPh:"Day",
    yourAge:"Your age:",
    bodyInfo:"Physical Metrics", bodyDesc:"For BMI and health analysis",
    heightPh:"E.g.: 175", weightPh:"E.g.: 70", bmiLabel:"BMI Index",
    next:"Next →", prev:"← Back", start:"Start 🚀",
    saving2:"Saving…", skip:"Skip",
    step:"—",
    months:["January","February","March","April","May","June","July","August","September","October","November","December"],
    days2:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],
    sports:{run:"Running",cycle:"Cycling",walk:"Walking",hike:"Hiking"},
  },
};

/* ═══════════════════════════════════════════
   LANGUAGE CONTEXT  ← React import fix
═══════════════════════════════════════════ */
const LangContext = createContext({ t: LANGS.uz, setLang: () => {} });
const useLang = () => useContext(LangContext);

function detectBrowserLang() {
  const nav = (navigator.language || navigator.userLanguage || "en");
  const code = nav.split("-")[0].toLowerCase();
  const map = { uz:"uz", ru:"ru", kk:"ru", tg:"ru", ky:"ru", tk:"en", tr:"en", en:"en", es:"en", ar:"en" };
  return map[code] || "en";
}

/* ═══════════════════════════════════════════
   CONSTANTS
═══════════════════════════════════════════ */
function getSport(t){
  return {
    run:   { label:t.sports.run,  emoji:"🏃", color:"#00C896", calPerKm:62 },
    cycle: { label:t.sports.cycle,emoji:"🚴", color:"#3b82f6", calPerKm:38 },
    walk:  { label:t.sports.walk, emoji:"🚶", color:"#f59e0b", calPerKm:48 },
    hike:  { label:t.sports.hike, emoji:"🥾", color:"#8b5cf6", calPerKm:55 },
  };
}

function getAchievements(t){
  return [
    { id:"first",    icon:"👟", label:"Birinchi Qadam",    desc:"Birinchi faoliyat",              check:(s)=>s.total>=1 },
    { id:"five",     icon:"⭐", label:"5 "+t.activities,   desc:"",                               check:(s)=>s.total>=5 },
    { id:"ten",      icon:"🌟", label:"10 "+t.activities,  desc:"",                               check:(s)=>s.total>=10 },
    { id:"km10",     icon:"🎯", label:"10km Club",         desc:"10 km "+t.totalDist,             check:(s)=>s.dist>=10 },
    { id:"km42",     icon:"🏅", label:"Marathon Hero",     desc:"42 km",                          check:(s)=>s.dist>=42 },
    { id:"km100",    icon:"💯", label:"Century Club",      desc:"100 km",                         check:(s)=>s.dist>=100 },
    { id:"km500",    icon:"🚀", label:"Cosmic Runner",     desc:"500 km",                         check:(s)=>s.dist>=500 },
    { id:"streak7",  icon:"🔥", label:"Week Warrior",      desc:"7 "+t.days,                      check:(s)=>s.bestStreak>=7 },
    { id:"streak30", icon:"💎", label:"Monthly Champ",     desc:"30 "+t.days,                     check:(s)=>s.bestStreak>=30 },
    { id:"speed",    icon:"⚡", label:"Speed Runner",      desc:"< 5:00/km",                      check:(s,r)=>r.some(x=>x.type==="run"&&x.distance>=1&&(x.duration/x.distance)<300) },
    { id:"early",    icon:"🌅", label:"Early Bird",        desc:"before 7am",                     check:(s,r)=>r.some(x=>new Date(x.createdAt).getHours()<7) },
    { id:"night",    icon:"🦉", label:"Night Owl",         desc:"after 9pm",                      check:(s,r)=>r.some(x=>new Date(x.createdAt).getHours()>=21) },
    { id:"allsport", icon:"🏆", label:"All-Around",        desc:"all sports",                     check:(s,r)=>["run","cycle","walk","hike"].every(tp=>r.some(x=>x.type===tp)) },
    { id:"long",     icon:"🌍", label:"Ultra Runner",      desc:"20km+ one activity",             check:(s,r)=>r.some(x=>x.distance>=20) },
  ];
}

/* ═══════════════════════════════════════════
   LOCALSTORAGE
═══════════════════════════════════════════ */
const LS={
  get:(k)=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},
  set:(k,v)=>localStorage.setItem(k,JSON.stringify(v)),
  del:(k)=>localStorage.removeItem(k)
};
const getUsers  =()   =>LS.get("hr_users")||{};
const setUsers  =u    =>LS.set("hr_users",u);
const getAllRuns =()   =>LS.get("hr_runs")||[];
const getRuns   =uid  =>getAllRuns().filter(r=>r.userId===uid);
const addRun    =run  =>{const all=getAllRuns();LS.set("hr_runs",[...all,run]);};
const getSession=()   =>LS.get("hr_sess");
const setSession=uid  =>LS.set("hr_sess",uid);
const clearSess =()   =>LS.del("hr_sess");
const getLang   =()   =>LS.get("hr_lang");
const saveLang  =l    =>LS.set("hr_lang",l);
const genId     =()   =>Math.random().toString(36).slice(2)+Date.now().toString(36);

/* ═══════════════════════════════════════════
   UTILITIES
═══════════════════════════════════════════ */
function haversine(a,b,c,d){const R=6371,r=x=>x*Math.PI/180,dL=r(c-a),dl=r(d-b),x=Math.sin(dL/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(dl/2)**2;return R*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x))}
const pad=n=>String(n).padStart(2,"0");
function fmtTime(s){if(!s&&s!==0)return"0:00";const h=Math.floor(s/3600),m=Math.floor((s%3600)/60),sec=s%60;return h>0?`${h}:${pad(m)}:${pad(sec)}`:`${m}:${pad(sec)}`}
function fmtPace(km,s){if(!km||!s||km<0.001)return"--:--";const sec=s/km;return`${Math.floor(sec/60)}:${pad(Math.floor(sec%60))} /km`}
function fmtDist(km){if(!km)return"0.00 km";return km>=1?`${km.toFixed(2)} km`:`${(km*1000).toFixed(0)} m`}
function fmtSpeed(km,s){if(!km||!s)return"0.0";return(km/(s/3600)).toFixed(1)}
function fmtDate(ts,days2){if(!ts)return"";const d=new Date(ts);return`${days2[d.getDay()]}, ${d.getDate()}.${d.getMonth()+1}.${d.getFullYear()}`}
function fmtDateFull(ts,months){if(!ts)return"";const d=new Date(ts);return`${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`}
function calcAge(birthYear,birthMonth,birthDay){if(!birthYear)return null;const today=new Date();const birth=new Date(birthYear,(birthMonth||1)-1,birthDay||1);let age=today.getFullYear()-birth.getFullYear();const m=today.getMonth()-birth.getMonth();if(m<0||(m===0&&today.getDate()<birth.getDate()))age--;return age;}
function calcBMI(weight,height){if(!weight||!height)return null;const h=height/100;return(weight/(h*h)).toFixed(1);}
function getBMICategory(bmi,t){if(!bmi)return null;const b=parseFloat(bmi);if(b<18.5)return{label:t.bmiUnderweight,color:"#3b82f6"};if(b<25)return{label:t.bmiNormal,color:"#00C896"};if(b<30)return{label:t.bmiOverweight,color:"#f59e0b"};return{label:t.bmiObese,color:"#ef4444"};}
function getWeeklyData(runs,days2){
  const days=[];
  for(let i=6;i>=0;i--){const d=new Date(Date.now()-i*86400000);const str=d.toDateString();const dayRuns=runs.filter(r=>new Date(r.createdAt).toDateString()===str);days.push({day:days2[d.getDay()],km:parseFloat(dayRuns.reduce((s,r)=>s+(r.distance||0),0).toFixed(2)),count:dayRuns.length,today:i===0});}
  return days;
}
function calcStreak(runs){if(!runs.length)return{current:0,best:0};const dates=[...new Set(runs.map(r=>new Date(r.createdAt).toDateString()))];const sorted=dates.sort((a,b)=>new Date(b)-new Date(a));let cur=0,best=0,streak=1;if(sorted[0]===new Date().toDateString()||sorted[0]===new Date(Date.now()-86400000).toDateString()){for(let i=0;i<sorted.length-1;i++){const d1=new Date(sorted[i]),d2=new Date(sorted[i+1]);if((d1-d2)/86400000===1){streak++;best=Math.max(best,streak);}else{streak=1;}}best=Math.max(best,streak);cur=streak;}return{current:cur,best:Math.max(best,1)};}
function getWeekDist(runs){const now=new Date();const start=new Date(now);const day=now.getDay();start.setDate(now.getDate()-(day===0?6:day-1));start.setHours(0,0,0,0);return runs.filter(r=>new Date(r.createdAt)>=start).reduce((s,r)=>s+(r.distance||0),0);}
function checkAchievements(runs,t){const stats={total:runs.length,dist:runs.reduce((s,r)=>s+(r.distance||0),0),...calcStreak(runs)};return getAchievements(t).filter(a=>a.check(stats,runs)).map(a=>a.id);}

/* ═══════════════════════════════════════════
   LEAFLET HOOK
═══════════════════════════════════════════ */
function useLeaflet(){
  const[ready,setReady]=useState(!!(window.L&&window.L.map));
  useEffect(()=>{
    if(window.L&&window.L.map){setReady(true);return;}
    const link=document.createElement("link");link.rel="stylesheet";link.href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";document.head.appendChild(link);
    const s=document.createElement("script");s.src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";s.onload=()=>setReady(true);s.onerror=()=>{};document.head.appendChild(s);
  },[]);
  return ready;
}

/* ═══════════════════════════════════════════
   ICONS
═══════════════════════════════════════════ */
const I={
  Dashboard:()=><svg width="20"height="20"viewBox="0 0 24 24"fill="currentColor"><path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/></svg>,
  Activity: ()=><svg width="20"height="20"viewBox="0 0 24 24"fill="currentColor"><path d="M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-3.6 13.9l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1l-5.2 2.2v4.7h2v-3.4l1.8-.7-1.6 8.1-4.9-1-.4 2 7 1.4z"/></svg>,
  Record:   ()=><svg width="20"height="20"viewBox="0 0 24 24"fill="currentColor"><circle cx="12"cy="12"r="8"/></svg>,
  Trophy:   ()=><svg width="20"height="20"viewBox="0 0 24 24"fill="currentColor"><path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/></svg>,
  Profile:  ()=><svg width="20"height="20"viewBox="0 0 24 24"fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>,
  Menu:     ()=><svg width="24"height="24"viewBox="0 0 24 24"fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>,
  Back:     ()=><svg width="18"height="18"viewBox="0 0 24 24"fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>,
  Out:      ()=><svg width="18"height="18"viewBox="0 0 24 24"fill="currentColor"><path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/></svg>,
  Chevron:  ()=><svg width="18"height="18"viewBox="0 0 24 24"fill="currentColor"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>,
  Clock:    ()=><svg width="14"height="14"viewBox="0 0 24 24"fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.5 5H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>,
  Edit:     ()=><svg width="15"height="15"viewBox="0 0 24 24"fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>,
  Lock:     ()=><svg width="14"height="14"viewBox="0 0 24 24"fill="currentColor"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>,
  Heart:    ()=><svg width="22"height="22"viewBox="0 0 24 24"fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>,
  Globe:    ()=><svg width="16"height="16"viewBox="0 0 24 24"fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>,
};

const Logo=({size=32,color="white"})=>(
  <svg viewBox="0 0 48 48"fill="none"width={size}height={size}xmlns="http://www.w3.org/2000/svg">
    <path d="M24 40s-16-9.6-16-20a8 8 0 0 1 16 0 8 8 0 0 1 16 0c0 10.4-16 20-16 20z"fill={color}opacity="0.9"/>
    <path d="M8 26h6l3-8 4 14 4-10 3 4h10"stroke="white"strokeWidth="2.2"strokeLinecap="round"strokeLinejoin="round"fill="none"opacity="0.95"/>
  </svg>
);

/* ═══════════════════════════════════════════
   GLOBAL CSS
═══════════════════════════════════════════ */
const CSS=`
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Space Grotesk',system-ui,sans-serif;background:#f0f4f8}
input,button,select,textarea{font-family:inherit}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideIn{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:translateX(0)}}
@keyframes glow{0%,100%{box-shadow:0 4px 20px rgba(0,200,150,.4)}50%{box-shadow:0 4px 36px rgba(0,200,150,.75)}}
@keyframes heartbeat{0%,100%{transform:scale(1)}14%{transform:scale(1.12)}28%{transform:scale(1)}42%{transform:scale(1.08)}70%{transform:scale(1)}}
@keyframes slideStep{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}
.fadeup{animation:fadeUp .4s cubic-bezier(.16,1,.3,1) forwards}
.glow{animation:glow 2s ease-in-out infinite}
.spin{animation:spin .8s linear infinite}
.pulse{animation:pulse 1.5s ease-in-out infinite}
.heartbeat{animation:heartbeat 1.5s ease-in-out infinite}
.slidestep{animation:slideStep .4s cubic-bezier(.16,1,.3,1) forwards}
.sidebar{transform:translateX(0)!important}
@media(max-width:768px){
  .sidebar{transform:translateX(-100%)!important}
  .sidebar.open{transform:translateX(0)!important}
  .main-wrap{margin-left:0!important}
  .mhdr{display:flex!important}
  .pp{padding:14px!important}
  .sgrid{grid-template-columns:1fr 1fr!important}
  .mgrid{grid-template-columns:1fr 1fr!important}
  .agrid{grid-template-columns:1fr 1fr!important}
}
@media(min-width:769px){.mhdr{display:none!important}}
::-webkit-scrollbar{width:5px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:#d1d5db;border-radius:3px}
.ch{transition:transform .2s,box-shadow .2s;cursor:pointer}
.ch:hover{transform:translateY(-2px);box-shadow:0 12px 32px rgba(0,0,0,.1)!important}
.leaflet-container{font-family:'Space Grotesk',sans-serif}
.leaflet-control-zoom a{background:#0d1117!important;color:#00C896!important;border-color:#333!important;font-weight:700}
.leaflet-control-zoom a:hover{background:#00C896!important;color:white!important}
.leaflet-control-attribution{background:rgba(0,0,0,.5)!important;color:rgba(255,255,255,.4)!important;font-size:9px}
.leaflet-control-attribution a{color:rgba(255,255,255,.5)!important}
.btn-stop{animation:glow 2s ease-in-out infinite}
input:focus,select:focus{outline:none!important}
.onb-input{width:100%;padding:14px 18px;background:rgba(255,255,255,.07);border:1.5px solid rgba(255,255,255,.12);border-radius:14px;color:white;font-size:15px;transition:border-color .2s}
.onb-input:focus{border-color:#00C896}
.onb-input option{background:#1a1f2e;color:white}
.lang-btn{background:transparent;border:1px solid rgba(255,255,255,.15);color:rgba(255,255,255,.7);border-radius:10px;padding:8px 12px;cursor:pointer;font-size:13px;font-weight:600;transition:all .15s;display:flex;align-items:center;gap:6px;white-space:nowrap}
.lang-btn:hover{background:rgba(0,200,150,.12);border-color:#00C896;color:#00C896}
.lang-btn.active{background:rgba(0,200,150,.15);border-color:#00C896;color:#00C896}
`;

/* ═══════════════════════════════════════════
   LANGUAGE PICKER MODAL
═══════════════════════════════════════════ */
function LangPicker({currentLang, onSelect, onClose}){
  return(
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.7)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center",padding:"20px"}} onClick={onClose}>
      <div style={{background:"#0a1510",border:"1px solid rgba(0,200,150,.2)",borderRadius:"24px",padding:"28px",width:"100%",maxWidth:"480px",boxShadow:"0 32px 80px rgba(0,0,0,.7)"}} onClick={e=>e.stopPropagation()}>
        <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"22px"}}>
          <div style={{width:"38px",height:"38px",background:"rgba(0,200,150,.12)",borderRadius:"11px",display:"flex",alignItems:"center",justifyContent:"center",color:"#00C896"}}><I.Globe/></div>
          <h3 style={{fontFamily:"'Outfit',sans-serif",fontSize:"20px",fontWeight:"800",color:"white"}}>Language / Til / Язык</h3>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px"}}>
          {Object.values(LANGS).map(l=>(
            <button key={l.code} onClick={()=>onSelect(l.code)}
              className={`lang-btn${currentLang===l.code?" active":""}`}
              style={{justifyContent:"flex-start",padding:"12px 14px",borderRadius:"12px",background:currentLang===l.code?"rgba(0,200,150,.15)":"rgba(255,255,255,.04)",border:`1px solid ${currentLang===l.code?"#00C896":"rgba(255,255,255,.1)"}`,color:currentLang===l.code?"#00C896":"rgba(255,255,255,.7)"}}>
              <span style={{fontSize:"20px"}}>{l.flag}</span>
              <span style={{fontSize:"14px",fontWeight:"700"}}>{l.name}</span>
              {currentLang===l.code&&<span style={{marginLeft:"auto",fontSize:"11px",color:"#00C896"}}>✓</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function LangButton({currentLang, onClick}){
  const lang = LANGS[currentLang] || LANGS.en;
  return(
    <button onClick={onClick} style={{position:"fixed",bottom:"20px",right:"20px",zIndex:200,background:"rgba(0,0,0,.75)",backdropFilter:"blur(10px)",border:"1px solid rgba(0,200,150,.3)",borderRadius:"14px",padding:"10px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:"8px",color:"white",fontSize:"13px",fontWeight:"700",boxShadow:"0 4px 20px rgba(0,0,0,.4)",transition:"all .2s"}}
      onMouseEnter={e=>{e.currentTarget.style.background="rgba(0,200,150,.15)";e.currentTarget.style.borderColor="#00C896";}}
      onMouseLeave={e=>{e.currentTarget.style.background="rgba(0,0,0,.75)";e.currentTarget.style.borderColor="rgba(0,200,150,.3)";}}>
      <span style={{fontSize:"18px"}}>{lang.flag}</span>
      <span style={{color:"rgba(255,255,255,.8)"}}>{lang.name}</span>
      <I.Globe/>
    </button>
  );
}

/* ═══════════════════════════════════════════
   AUTH PAGE
═══════════════════════════════════════════ */
function AuthPage({onLogin, currentLang, onLangOpen}){
  const {t} = useLang();
  const[mode,setMode]=useState("login");
  const[name,setName]=useState("");
  const[email,setEmail]=useState("");
  const[pass,setPass]=useState("");
  const[err,setErr]=useState("");
  const[loading,setLoading]=useState(false);

  const submit=e=>{
    e.preventDefault();setErr("");setLoading(true);
    setTimeout(()=>{
      const users=getUsers();
      if(mode==="register"){
        if(users[email.toLowerCase()]){setErr(t.emailExists);setLoading(false);return}
        const u={uid:genId(),name:name.trim(),email:email.toLowerCase(),password:pass,photoURL:"",createdAt:Date.now(),stats:{total:0,dist:0,time:0,cal:0},goals:{weeklyKm:30},bestStreak:0,onboarded:false,height:null,weight:null,birthYear:null,birthMonth:null,birthDay:null};
        users[email.toLowerCase()]=u;setUsers(users);setSession(u.uid);onLogin(u);
      }else{
        const u=users[email.toLowerCase()];
        if(!u){setErr(t.emailNotFound);setLoading(false);return}
        if(u.password!==pass){setErr(t.wrongPass);setLoading(false);return}
        setSession(u.uid);onLogin(u);
      }
      setLoading(false);
    },350);
  };

  return(
    <div style={{minHeight:"100vh",background:"linear-gradient(145deg,#060d12 0%,#0d1a1f 50%,#081210 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:"20px",overflow:"hidden",position:"relative"}}>
      <div style={{position:"fixed",top:"-10%",right:"-5%",width:"500px",height:"500px",borderRadius:"50%",background:"radial-gradient(circle,rgba(0,200,150,.1) 0%,transparent 65%)",pointerEvents:"none"}}/>
      <div style={{position:"fixed",bottom:"-15%",left:"-8%",width:"600px",height:"600px",borderRadius:"50%",background:"radial-gradient(circle,rgba(0,200,150,.06) 0%,transparent 65%)",pointerEvents:"none"}}/>
      {[...Array(6)].map((_,i)=>(
        <div key={i} style={{position:"fixed",width:`${4+i*2}px`,height:`${4+i*2}px`,borderRadius:"50%",background:"rgba(0,200,150,.3)",top:`${15+i*14}%`,left:`${5+i*15}%`,animation:`pulse ${1.5+i*.3}s ease-in-out ${i*.2}s infinite`,pointerEvents:"none"}}/>
      ))}
      <div style={{width:"100%",maxWidth:"440px",position:"relative"}} className="fadeup">
        <div style={{textAlign:"center",marginBottom:"44px"}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:"14px",marginBottom:"14px"}}>
            <div style={{width:"58px",height:"58px",background:"linear-gradient(135deg,#00C896,#00a87a)",borderRadius:"18px",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 8px 28px rgba(0,200,150,.45)"}} className="heartbeat">
              <Logo size={36}/>
            </div>
            <span style={{fontFamily:"'Outfit',sans-serif",fontSize:"30px",fontWeight:"900",color:"white",letterSpacing:"-1px"}}>{t.appName}</span>
          </div>
          <p style={{color:"#3a5a50",fontSize:"14px",fontWeight:"500"}}>{t.tagline}</p>
        </div>
        <div style={{background:"rgba(255,255,255,.04)",backdropFilter:"blur(24px)",borderRadius:"28px",padding:"36px",border:"1px solid rgba(255,255,255,.08)",boxShadow:"0 32px 80px rgba(0,0,0,.6)"}}>
          <div style={{display:"flex",background:"rgba(255,255,255,.06)",borderRadius:"16px",padding:"4px",marginBottom:"32px"}}>
            {[["login",t.login],["register",t.register]].map(([m,l])=>(
              <button key={m} onClick={()=>{setMode(m);setErr("")}} style={{flex:1,padding:"11px",border:"none",borderRadius:"13px",fontWeight:"700",fontSize:"14px",cursor:"pointer",transition:"all .2s",background:mode===m?"#00C896":"transparent",color:mode===m?"white":"#3a5a50",boxShadow:mode===m?"0 2px 10px rgba(0,200,150,.4)":"none"}}>{l}</button>
            ))}
          </div>
          <form onSubmit={submit} style={{display:"flex",flexDirection:"column",gap:"18px"}}>
            {mode==="register"&&(
              <div>
                <label style={{display:"block",color:"#3a5a50",fontSize:"11px",fontWeight:"700",marginBottom:"8px",textTransform:"uppercase",letterSpacing:"1px"}}>{t.fullName}</label>
                <input value={name} onChange={e=>setName(e.target.value)} placeholder={t.namePlaceholder} required className="onb-input"/>
              </div>
            )}
            <div>
              <label style={{display:"block",color:"#3a5a50",fontSize:"11px",fontWeight:"700",marginBottom:"8px",textTransform:"uppercase",letterSpacing:"1px"}}>{t.email}</label>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required className="onb-input"/>
            </div>
            <div>
              <label style={{display:"block",color:"#3a5a50",fontSize:"11px",fontWeight:"700",marginBottom:"8px",textTransform:"uppercase",letterSpacing:"1px"}}>{t.password}</label>
              <input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder={t.passPlaceholder} required minLength={6} className="onb-input"/>
            </div>
            {err&&<div style={{padding:"12px 16px",background:"rgba(239,68,68,.1)",border:"1px solid rgba(239,68,68,.25)",borderRadius:"12px",color:"#fca5a5",fontSize:"13px"}}>⚠ {err}</div>}
            <button type="submit" disabled={loading} style={{width:"100%",padding:"16px",background:loading?"#1a2a24":"linear-gradient(135deg,#00C896,#00a87a)",border:"none",borderRadius:"14px",color:"white",fontSize:"16px",fontWeight:"700",cursor:loading?"not-allowed":"pointer",boxShadow:loading?"none":"0 6px 20px rgba(0,200,150,.4)",transition:"all .2s",marginTop:"4px",fontFamily:"'Outfit',sans-serif"}}>
              {loading?t.loading:mode==="login"?t.loginBtn:t.registerBtn}
            </button>
          </form>
        </div>
        <p style={{textAlign:"center",color:"#1a3028",fontSize:"12px",marginTop:"20px"}}>{t.localOnly}</p>
        <div style={{textAlign:"center",marginTop:"12px"}}>
          <button onClick={onLangOpen} style={{background:"rgba(255,255,255,.05)",border:"1px solid rgba(255,255,255,.1)",borderRadius:"10px",color:"rgba(255,255,255,.5)",padding:"8px 16px",cursor:"pointer",fontSize:"13px",display:"inline-flex",alignItems:"center",gap:"7px"}}>
            <span style={{fontSize:"16px"}}>{LANGS[currentLang]?.flag}</span>
            {LANGS[currentLang]?.name}
            <I.Globe/>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ONBOARDING
═══════════════════════════════════════════ */
function OnboardingPage({user,onComplete}){
  const {t} = useLang();
  const[step,setStep]=useState(0);
  const[height,setHeight]=useState("");
  const[weight,setWeight]=useState("");
  const[birthYear,setBirthYear]=useState("");
  const[birthMonth,setBirthMonth]=useState("");
  const[birthDay,setBirthDay]=useState("");
  const[saving,setSaving]=useState(false);
  const currentYear=new Date().getFullYear();
  const years=Array.from({length:80},(_,i)=>currentYear-18-i);
  const daysInMonth=birthYear&&birthMonth?new Date(Number(birthYear),Number(birthMonth),0).getDate():31;
  const days=Array.from({length:daysInMonth},(_,i)=>i+1);
  const steps=[
    {id:"birth",icon:"🎂",title:t.birthDate,subtitle:t.birthDesc,canNext:!!birthYear,
     content:(
      <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
        <div>
          <label style={{display:"block",color:"#3a5a50",fontSize:"11px",fontWeight:"700",marginBottom:"8px",textTransform:"uppercase",letterSpacing:"1px"}}>{t.birthYear}</label>
          <select value={birthYear} onChange={e=>setBirthYear(e.target.value)} className="onb-input" style={{appearance:"none"}}>
            <option value="">{t.birthYearPh}</option>
            {years.map(y=><option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px"}}>
          <div>
            <label style={{display:"block",color:"#3a5a50",fontSize:"11px",fontWeight:"700",marginBottom:"8px",textTransform:"uppercase",letterSpacing:"1px"}}>{t.birthMonth}</label>
            <select value={birthMonth} onChange={e=>setBirthMonth(e.target.value)} className="onb-input" style={{appearance:"none"}}>
              <option value="">{t.birthMonthPh}</option>
              {t.months.map((m,i)=><option key={i+1} value={i+1}>{m}</option>)}
            </select>
          </div>
          <div>
            <label style={{display:"block",color:"#3a5a50",fontSize:"11px",fontWeight:"700",marginBottom:"8px",textTransform:"uppercase",letterSpacing:"1px"}}>{t.birthDay}</label>
            <select value={birthDay} onChange={e=>setBirthDay(e.target.value)} className="onb-input" style={{appearance:"none"}}>
              <option value="">{t.birthDayPh}</option>
              {days.map(d=><option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>
        {birthYear&&(
          <div style={{padding:"12px 16px",background:"rgba(0,200,150,.08)",border:"1px solid rgba(0,200,150,.2)",borderRadius:"12px",display:"flex",alignItems:"center",gap:"10px"}}>
            <span style={{fontSize:"22px"}}>🎉</span>
            <span style={{color:"#00C896",fontSize:"14px",fontWeight:"600"}}>{t.yourAge} {calcAge(birthYear,birthMonth,birthDay)} {t.age.toLowerCase()}</span>
          </div>
        )}
      </div>
     )},
    {id:"body",icon:"📏",title:t.bodyInfo,subtitle:t.bodyDesc,canNext:!!height&&!!weight,
     content:(
      <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
        <div>
          <label style={{display:"block",color:"#3a5a50",fontSize:"11px",fontWeight:"700",marginBottom:"8px",textTransform:"uppercase",letterSpacing:"1px"}}>{t.heightCm}</label>
          <input type="number" value={height} onChange={e=>setHeight(e.target.value)} placeholder={t.heightPh} min="100" max="250" className="onb-input"/>
        </div>
        <div>
          <label style={{display:"block",color:"#3a5a50",fontSize:"11px",fontWeight:"700",marginBottom:"8px",textTransform:"uppercase",letterSpacing:"1px"}}>{t.weightKg}</label>
          <input type="number" value={weight} onChange={e=>setWeight(e.target.value)} placeholder={t.weightPh} min="30" max="300" className="onb-input"/>
        </div>
        {height&&weight&&(()=>{const bmi=calcBMI(Number(weight),Number(height));const cat=getBMICategory(bmi,t);return(
          <div style={{padding:"14px 16px",background:"rgba(0,200,150,.08)",border:"1px solid rgba(0,200,150,.2)",borderRadius:"14px"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"8px"}}>
              <span style={{color:"#3a5a50",fontSize:"13px",fontWeight:"600"}}>{t.bmiLabel}</span>
              <span style={{fontFamily:"'Outfit',sans-serif",fontSize:"22px",fontWeight:"800",color:cat?.color}}>{bmi}</span>
            </div>
            <div style={{display:"inline-block",padding:"4px 12px",background:`${cat?.color}20`,border:`1px solid ${cat?.color}40`,borderRadius:"8px"}}>
              <span style={{color:cat?.color,fontSize:"12px",fontWeight:"700"}}>{cat?.label}</span>
            </div>
          </div>
        );})()}
      </div>
     )},
  ];
  const handleComplete=()=>{
    setSaving(true);
    setTimeout(()=>{
      const users=getUsers();const u=Object.values(users).find(x=>x.uid===user.uid);
      if(u){u.height=Number(height)||null;u.weight=Number(weight)||null;u.birthYear=Number(birthYear)||null;u.birthMonth=Number(birthMonth)||null;u.birthDay=Number(birthDay)||null;u.onboarded=true;users[u.email]=u;setUsers(users);}
      setSaving(false);onComplete();
    },400);
  };
  const cur=steps[step];const isLast=step===steps.length-1;
  return(
    <div style={{minHeight:"100vh",background:"linear-gradient(145deg,#060d12 0%,#0d1a1f 50%,#081210 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:"20px",position:"relative",overflow:"hidden"}}>
      <div style={{position:"fixed",top:"-20%",right:"-10%",width:"600px",height:"600px",borderRadius:"50%",background:"radial-gradient(circle,rgba(0,200,150,.08) 0%,transparent 65%)",pointerEvents:"none"}}/>
      <div style={{width:"100%",maxWidth:"480px"}} className="fadeup">
        <div style={{textAlign:"center",marginBottom:"36px"}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:"12px",marginBottom:"10px"}}>
            <div style={{width:"44px",height:"44px",background:"linear-gradient(135deg,#00C896,#00a87a)",borderRadius:"14px",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 6px 20px rgba(0,200,150,.4)"}}><Logo size={28}/></div>
            <span style={{fontFamily:"'Outfit',sans-serif",fontSize:"22px",fontWeight:"900",color:"white",letterSpacing:"-.5px"}}>{t.appName}</span>
          </div>
          <p style={{color:"#3a5a50",fontSize:"13px"}}>{t.onboardTitle}</p>
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"10px",marginBottom:"30px"}}>
          {steps.map((s,i)=>(
            <div key={i} style={{width:i<=step?"36px":"10px",height:"10px",borderRadius:"6px",background:i<=step?"#00C896":"rgba(255,255,255,.1)",transition:"all .4s cubic-bezier(.16,1,.3,1)",boxShadow:i===step?"0 0 12px rgba(0,200,150,.6)":"none"}}/>
          ))}
        </div>
        <div style={{background:"rgba(255,255,255,.04)",backdropFilter:"blur(24px)",borderRadius:"28px",padding:"38px",border:"1px solid rgba(255,255,255,.08)",boxShadow:"0 32px 80px rgba(0,0,0,.6)"}}>
          <div className="slidestep" key={step}>
            <div style={{display:"flex",alignItems:"center",gap:"14px",marginBottom:"28px"}}>
              <div style={{width:"52px",height:"52px",background:"rgba(0,200,150,.12)",border:"1px solid rgba(0,200,150,.2)",borderRadius:"16px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"26px",flexShrink:0}}>{cur.icon}</div>
              <div>
                <h2 style={{fontFamily:"'Outfit',sans-serif",fontSize:"22px",fontWeight:"800",color:"white",marginBottom:"3px"}}>{cur.title}</h2>
                <p style={{color:"#3a5a50",fontSize:"13px"}}>{cur.subtitle}</p>
              </div>
            </div>
            {cur.content}
            <div style={{display:"flex",gap:"10px",marginTop:"28px"}}>
              {step>0&&<button onClick={()=>setStep(s=>s-1)} style={{padding:"14px 22px",background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.1)",borderRadius:"14px",color:"white",fontSize:"15px",fontWeight:"600",cursor:"pointer"}}>{t.prev}</button>}
              <button onClick={()=>{if(isLast)handleComplete();else setStep(s=>s+1);}} disabled={!cur.canNext||saving}
                style={{flex:1,padding:"14px",background:(!cur.canNext||saving)?"rgba(255,255,255,.06)":"linear-gradient(135deg,#00C896,#00a87a)",border:"none",borderRadius:"14px",color:(!cur.canNext||saving)?"#3a5a50":"white",fontSize:"15px",fontWeight:"700",cursor:(!cur.canNext||saving)?"not-allowed":"pointer",boxShadow:(!cur.canNext||saving)?"none":"0 4px 16px rgba(0,200,150,.4)",fontFamily:"'Outfit',sans-serif"}}>
                {saving?t.saving2:isLast?t.start:t.next}
              </button>
            </div>
          </div>
        </div>
        <p style={{textAlign:"center",color:"#1a3028",fontSize:"12px",marginTop:"18px"}}>{step+1}/{steps.length}</p>
        <div style={{textAlign:"center",marginTop:"6px"}}>
          <button onClick={()=>{const users=getUsers();const u=Object.values(users).find(x=>x.uid===user.uid);if(u){u.onboarded=true;users[u.email]=u;setUsers(users);}onComplete();}} style={{color:"#1a3028",fontSize:"12px",background:"none",border:"none",cursor:"pointer",textDecoration:"underline"}}>{t.skip}</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SIDEBAR
═══════════════════════════════════════════ */
function Sidebar({page,setPage,profile,runs,open,setOpen,onOut,onLangOpen}){
  const {t} = useLang();
  const nav=[
    {id:"dashboard",label:t.dashboard,Ico:I.Dashboard},
    {id:"record",label:t.record,Ico:I.Record,live:true},
    {id:"activities",label:t.history,Ico:I.Activity},
    {id:"achieve",label:t.achievements,Ico:I.Trophy},
    {id:"profile",label:t.profile,Ico:I.Profile},
  ];
  const s=profile?.stats||{};
  const streak=calcStreak(runs);
  const achieved=checkAchievements(runs,t);
  const initials=(profile?.name||"A")[0].toUpperCase();
  return(
    <>
      {open&&<div onClick={()=>setOpen(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.7)",zIndex:40,display:"none"}} className="mob-dim"/>}
      <aside className={`sidebar${open?" open":""}`} style={{width:"256px",background:"#0a1510",position:"fixed",left:0,top:0,bottom:0,zIndex:50,display:"flex",flexDirection:"column",borderRight:"1px solid rgba(0,200,150,.08)",transition:"transform .3s cubic-bezier(.4,0,.2,1)",overflowY:"auto"}}>
        <div style={{padding:"22px 20px 16px",borderBottom:"1px solid rgba(0,200,150,.08)"}}>
          <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
            <div style={{width:"38px",height:"38px",background:"linear-gradient(135deg,#00C896,#00a87a)",borderRadius:"10px",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 14px rgba(0,200,150,.4)"}}><Logo size={22}/></div>
            <span style={{fontFamily:"'Outfit',sans-serif",fontSize:"17px",fontWeight:"900",color:"white",letterSpacing:"-.3px"}}>{t.appName}</span>
          </div>
        </div>
        <div style={{padding:"16px 18px",borderBottom:"1px solid rgba(0,200,150,.08)"}}>
          <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
            <div style={{width:"42px",height:"42px",borderRadius:"50%",flexShrink:0,background:"linear-gradient(135deg,#00C896,#00a87a)",display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid rgba(0,200,150,.3)"}}>
              <span style={{color:"white",fontWeight:"800",fontSize:"17px"}}>{initials}</span>
            </div>
            <div style={{minWidth:0}}>
              <div style={{color:"white",fontWeight:"700",fontSize:"14px",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{profile?.name||"Sportchi"}</div>
              <div style={{color:"#00C896",fontSize:"11px",fontWeight:"600",marginTop:"3px"}}>🔥 {streak.current} {t.days}</div>
            </div>
          </div>
        </div>
        <nav style={{flex:1,padding:"10px 8px"}}>
          {nav.map(({id,label,Ico,live})=>{
            const act=page===id;
            return(
              <button key={id} onClick={()=>{setPage(id);setOpen(false)}} style={{width:"100%",display:"flex",alignItems:"center",gap:"11px",padding:"11px 14px",marginBottom:"2px",border:"none",borderRadius:"12px",cursor:"pointer",transition:"all .15s",textAlign:"left",background:act?"rgba(0,200,150,.12)":"transparent",color:act?"#00C896":"#2a4a3a",borderLeft:act?"3px solid #00C896":"3px solid transparent"}}>
                <Ico/><span style={{fontWeight:act?"700":"500",fontSize:"14px",flex:1}}>{label}</span>
                {live&&<span style={{width:"7px",height:"7px",borderRadius:"50%",background:"#22c55e",boxShadow:"0 0 8px rgba(34,197,94,.8)"}}/>}
                {id==="achieve"&&achieved.length>0&&<span style={{background:"#00C896",color:"white",fontSize:"10px",fontWeight:"700",borderRadius:"6px",padding:"2px 6px"}}>{achieved.length}</span>}
              </button>
            );
          })}
        </nav>
        <div style={{padding:"14px 16px",borderTop:"1px solid rgba(0,200,150,.08)",borderBottom:"1px solid rgba(0,200,150,.08)"}}>
          <div style={{color:"#1a3028",fontSize:"10px",fontWeight:"700",textTransform:"uppercase",letterSpacing:".8px",marginBottom:"10px"}}>Stats</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px"}}>
            {[{val:(s.dist||0).toFixed(1),unit:"km"},{val:s.total||0,unit:"#"}].map(({val,unit},i)=>(
              <div key={i} style={{background:"rgba(0,200,150,.08)",borderRadius:"10px",padding:"10px",textAlign:"center"}}>
                <div style={{color:"#00C896",fontSize:"16px",fontWeight:"800",fontFamily:"'Outfit',sans-serif"}}>{val}</div>
                <div style={{color:"#1a3028",fontSize:"10px",fontWeight:"600",marginTop:"1px"}}>{unit}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{padding:"12px 8px",display:"flex",flexDirection:"column",gap:"6px"}}>
          <button onClick={onLangOpen} style={{width:"100%",padding:"10px",border:"1px solid rgba(0,200,150,.15)",borderRadius:"12px",background:"rgba(0,200,150,.06)",color:"#00C896",fontSize:"13px",cursor:"pointer",fontWeight:"600",display:"flex",alignItems:"center",gap:"8px",justifyContent:"center",transition:"all .15s"}}>
            <I.Globe/> {LANGS[getLang()||detectBrowserLang()]?.flag} Language
          </button>
          <button onClick={onOut} style={{width:"100%",padding:"11px",border:"1px solid rgba(255,255,255,.06)",borderRadius:"12px",background:"transparent",color:"#1a3028",fontSize:"14px",cursor:"pointer",fontWeight:"500",display:"flex",alignItems:"center",gap:"8px",justifyContent:"center",transition:"all .15s"}}
            onMouseEnter={e=>{e.currentTarget.style.background="rgba(255,255,255,.04)";e.currentTarget.style.color="#2a4a3a"}}
            onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color="#1a3028"}}>
            <I.Out/> {t.logout}
          </button>
        </div>
      </aside>
      <style>{`@media(max-width:768px){.mob-dim{display:block!important}}`}</style>
    </>
  );
}

function MobHdr({page,setOpen}){
  const {t} = useLang();
  const labels={dashboard:t.dashboard,activities:t.history,record:t.record,achieve:t.achievements,profile:t.profile,detail:"Detail"};
  return(
    <div className="mhdr" style={{alignItems:"center",gap:"14px",padding:"13px 18px",background:"white",borderBottom:"1px solid #eee",position:"sticky",top:0,zIndex:30,display:"none",boxShadow:"0 1px 8px rgba(0,0,0,.06)"}}>
      <button onClick={()=>setOpen(true)} style={{padding:"6px",background:"none",border:"none",cursor:"pointer",color:"#333",display:"flex"}}><I.Menu/></button>
      <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
        <div style={{width:"28px",height:"28px",background:"linear-gradient(135deg,#00C896,#00a87a)",borderRadius:"8px",display:"flex",alignItems:"center",justifyContent:"center"}}><Logo size={16}/></div>
        <span style={{fontFamily:"'Outfit',sans-serif",fontWeight:"900",fontSize:"16px",color:"#111"}}>{labels[page]||t.appName}</span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   DASHBOARD
═══════════════════════════════════════════ */
function Dashboard({profile,runs,setPage,setSelRun}){
  const {t} = useLang();
  const SPORT = getSport(t);
  const s=profile?.stats||{};
  const streak=calcStreak(runs);
  const weeklyData=getWeeklyData(runs,t.days2);
  const weekDist=getWeekDist(runs);
  const weekGoal=profile?.goals?.weeklyKm||30;
  const weekPct=Math.min(100,(weekDist/weekGoal)*100);
  const recent=runs.slice(0,4);
  const achieved=checkAchievements(runs,t);
  const recentBadges=getAchievements(t).filter(a=>achieved.includes(a.id)).slice(-3);
  const bmi=calcBMI(profile?.weight,profile?.height);
  const bmiCat=getBMICategory(bmi,t);
  const age=calcAge(profile?.birthYear,profile?.birthMonth,profile?.birthDay);

  const StatBox=({label,value,unit,sub,icon,color="#00C896"})=>(
    <div className="ch" style={{background:"white",borderRadius:"20px",padding:"22px",boxShadow:"0 2px 12px rgba(0,0,0,.06)",border:"1px solid #f0f0f2"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"14px"}}>
        <span style={{color:"#aaa",fontSize:"11px",fontWeight:"700",textTransform:"uppercase",letterSpacing:".7px"}}>{label}</span>
        <div style={{width:"38px",height:"38px",background:`${color}15`,borderRadius:"11px",display:"flex",alignItems:"center",justifyContent:"center",color,fontSize:"20px"}}>{icon}</div>
      </div>
      <div style={{fontSize:"28px",fontFamily:"'Outfit',sans-serif",fontWeight:"800",color:"#111",lineHeight:"1"}}>
        {value}<span style={{fontSize:"13px",fontWeight:"500",color:"#bbb",marginLeft:"5px"}}>{unit}</span>
      </div>
      {sub&&<div style={{color:"#bbb",fontSize:"12px",marginTop:"6px"}}>{sub}</div>}
    </div>
  );

  const CustomBar=(props)=>{
    const {x,y,width,height,payload}=props;
    return <rect x={x} y={y} width={width} height={height} fill={payload?.today?"#00C896":"rgba(0,200,150,.3)"} rx={4} ry={4}/>;
  };

  return(
    <div className="fadeup">
      <div style={{marginBottom:"28px"}}>
        <h1 style={{fontFamily:"'Outfit',sans-serif",fontSize:"28px",fontWeight:"900",color:"#111",letterSpacing:"-.5px",marginBottom:"5px"}}>{t.hello}, {profile?.name?.split(" ")[0]||"Sportchi"} 👋</h1>
        <p style={{color:"#aaa",fontSize:"14px"}}>{t.todayMove}</p>
      </div>
      {(bmi||age)&&(
        <div style={{background:"linear-gradient(135deg,#071510,#0d2018)",borderRadius:"22px",padding:"22px 24px",marginBottom:"22px",border:"1px solid rgba(0,200,150,.15)",display:"flex",gap:"20px",flexWrap:"wrap",alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
            <div style={{width:"48px",height:"48px",background:"rgba(0,200,150,.12)",borderRadius:"14px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"24px",border:"1px solid rgba(0,200,150,.2)",color:"#00C896"}}><I.Heart/></div>
            <div>
              <div style={{color:"#1a5a40",fontSize:"11px",fontWeight:"700",textTransform:"uppercase",letterSpacing:".5px"}}>{t.healthData}</div>
              <div style={{color:"white",fontFamily:"'Outfit',sans-serif",fontSize:"16px",fontWeight:"800",marginTop:"2px"}}>{profile?.name?.split(" ")[0]} {t.healthProfile}</div>
            </div>
          </div>
          <div style={{display:"flex",gap:"20px",flexWrap:"wrap",marginLeft:"auto"}}>
            {age&&<div style={{textAlign:"center"}}><div style={{color:"#00C896",fontFamily:"'Outfit',sans-serif",fontSize:"22px",fontWeight:"800"}}>{age}</div><div style={{color:"#1a5a40",fontSize:"11px",fontWeight:"600"}}>{t.age}</div></div>}
            {profile?.height&&<div style={{textAlign:"center"}}><div style={{color:"#3b82f6",fontFamily:"'Outfit',sans-serif",fontSize:"22px",fontWeight:"800"}}>{profile.height}</div><div style={{color:"#1a5a40",fontSize:"11px",fontWeight:"600"}}>{t.height}</div></div>}
            {profile?.weight&&<div style={{textAlign:"center"}}><div style={{color:"#f59e0b",fontFamily:"'Outfit',sans-serif",fontSize:"22px",fontWeight:"800"}}>{profile.weight}</div><div style={{color:"#1a5a40",fontSize:"11px",fontWeight:"600"}}>{t.weight}</div></div>}
            {bmi&&<div style={{textAlign:"center"}}><div style={{color:bmiCat?.color,fontFamily:"'Outfit',sans-serif",fontSize:"22px",fontWeight:"800"}}>{bmi}</div><div style={{color:"#1a5a40",fontSize:"11px",fontWeight:"600"}}>{t.bmi}</div></div>}
            {bmiCat&&<div style={{display:"flex",alignItems:"center"}}><span style={{padding:"5px 12px",background:`${bmiCat.color}20`,border:`1px solid ${bmiCat.color}40`,borderRadius:"8px",color:bmiCat.color,fontSize:"12px",fontWeight:"700"}}>{bmiCat.label}</span></div>}
          </div>
        </div>
      )}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px",marginBottom:"24px"}}>
        <div style={{background:"linear-gradient(135deg,#071510,#0d2018)",borderRadius:"18px",padding:"18px",border:"1px solid rgba(0,200,150,.15)"}}>
          <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"10px"}}>
            <span style={{fontSize:"24px"}}>🔥</span>
            <div>
              <div style={{color:"#00C896",fontSize:"11px",fontWeight:"700",textTransform:"uppercase",letterSpacing:".5px"}}>{t.streak}</div>
              <div style={{color:"white",fontFamily:"'Outfit',sans-serif",fontSize:"26px",fontWeight:"800",lineHeight:"1"}}>{streak.current} <span style={{fontSize:"14px",color:"#1a5a40",fontWeight:"500",fontFamily:"'Space Grotesk'"}}>{t.days}</span></div>
            </div>
          </div>
          <div style={{color:"#1a5a40",fontSize:"12px"}}>{t.bestStreak}: {streak.best} {t.days}</div>
        </div>
        <div style={{background:"white",borderRadius:"18px",padding:"18px",border:"1px solid #f0f0f2",boxShadow:"0 2px 12px rgba(0,0,0,.06)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"10px"}}>
            <div>
              <div style={{color:"#aaa",fontSize:"11px",fontWeight:"700",textTransform:"uppercase",letterSpacing:".5px"}}>{t.weeklyGoal}</div>
              <div style={{fontFamily:"'Outfit',sans-serif",fontSize:"22px",fontWeight:"800",color:"#111",lineHeight:"1.1",marginTop:"2px"}}>{weekDist.toFixed(1)}<span style={{fontSize:"12px",color:"#bbb",fontWeight:"500",fontFamily:"'Space Grotesk'"}}>/{ weekGoal}km</span></div>
            </div>
            <div style={{fontSize:"22px"}}>{weekPct>=100?"🎉":"🎯"}</div>
          </div>
          <div style={{background:"#f0f0f2",borderRadius:"6px",height:"8px",overflow:"hidden"}}>
            <div style={{height:"100%",background:"linear-gradient(90deg,#00C896,#00e6b0)",borderRadius:"6px",width:`${weekPct}%`,transition:"width .5s ease"}}/>
          </div>
          <div style={{color:"#aaa",fontSize:"11px",marginTop:"5px"}}>{weekPct.toFixed(0)}{t.completed}</div>
        </div>
      </div>
      <div className="sgrid" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"12px",marginBottom:"28px"}}>
        <StatBox label={t.totalDist} value={(s.dist||0).toFixed(1)} unit="km" icon="🗺️" sub={`${s.total||0} ${t.actHistoryCount||""}`}/>
        <StatBox label={t.totalTime} value={fmtTime(s.time||0)} unit="" icon="⏱️" color="#3b82f6"/>
        <StatBox label={t.calories} value={Math.round(s.cal||0)} unit="kcal" icon="🔥" color="#ef4444"/>
        <StatBox label={t.avgPace} value={(s.dist&&s.time)?fmtPace(s.dist,s.time):"--:--"} unit="" icon="⚡" color="#8b5cf6"/>
      </div>
      <div style={{background:"white",borderRadius:"22px",padding:"22px 24px",boxShadow:"0 2px 12px rgba(0,0,0,.06)",border:"1px solid #f0f0f2",marginBottom:"24px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"18px"}}>
          <h3 style={{fontFamily:"'Outfit',sans-serif",fontSize:"16px",fontWeight:"800",color:"#111"}}>{t.weeklyDist}</h3>
          <span style={{color:"#00C896",fontSize:"13px",fontWeight:"700"}}>{weeklyData.reduce((a,d)=>a+d.km,0).toFixed(1)} km</span>
        </div>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={weeklyData} barSize={28} barCategoryGap="30%">
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize:11,fill:"#bbb",fontWeight:600}}/>
            <YAxis hide/>
            <Tooltip cursor={{fill:"rgba(0,200,150,.06)"}} content={({active,payload})=>active&&payload?.length?(<div style={{background:"#111",padding:"8px 12px",borderRadius:"10px",color:"white",fontSize:"12px",fontWeight:"600"}}>{payload[0].value} km</div>):null}/>
            <Bar dataKey="km" radius={[6,6,0,0]} shape={<CustomBar/>}/>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:"18px",marginBottom:"24px"}}>
        <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"14px"}}>
            <h3 style={{fontFamily:"'Outfit',sans-serif",fontSize:"16px",fontWeight:"800",color:"#111"}}>{t.recentActivities}</h3>
            {runs.length>4&&<button onClick={()=>setPage("activities")} style={{color:"#00C896",fontSize:"13px",fontWeight:"700",background:"none",border:"none",cursor:"pointer"}}>{t.allActivities}</button>}
          </div>
          {recent.length===0?(
            <div style={{background:"white",borderRadius:"18px",padding:"40px",textAlign:"center",border:"1px solid #f0f0f2"}}>
              <div style={{fontSize:"48px",marginBottom:"12px"}}>🏃‍♂️</div>
              <p style={{color:"#aaa",fontSize:"14px",marginBottom:"16px"}}>{t.noActivities}</p>
              <button onClick={()=>setPage("record")} style={{padding:"10px 22px",background:"#00C896",border:"none",borderRadius:"10px",color:"white",fontSize:"14px",fontWeight:"700",cursor:"pointer"}}>{t.startBtn}</button>
            </div>
          ):(
            <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
              {recent.map(r=><MiniActivityCard key={r.id} run={r} onClick={()=>{setSelRun(r);setPage("detail")}}/>)}
            </div>
          )}
        </div>
        <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"14px"}}>
            <h3 style={{fontFamily:"'Outfit',sans-serif",fontSize:"16px",fontWeight:"800",color:"#111"}}>{t.latestAchievements}</h3>
            <button onClick={()=>setPage("achieve")} style={{color:"#00C896",fontSize:"13px",fontWeight:"700",background:"none",border:"none",cursor:"pointer"}}>{t.allActivities}</button>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>
            {recentBadges.length===0?(
              <div style={{background:"white",borderRadius:"18px",padding:"28px",textAlign:"center",border:"1px solid #f0f0f2"}}>
                <div style={{fontSize:"36px",marginBottom:"8px"}}>🏅</div>
                <p style={{color:"#bbb",fontSize:"12px"}}>{t.noAchievements}</p>
              </div>
            ):recentBadges.map(a=>(
              <div key={a.id} className="ch" style={{background:"white",borderRadius:"14px",padding:"14px",border:"1px solid #f0f0f2",boxShadow:"0 2px 8px rgba(0,0,0,.05)",display:"flex",alignItems:"center",gap:"12px"}}>
                <div style={{width:"40px",height:"40px",background:"linear-gradient(135deg,#f0fff8,#e0fff0)",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"20px",flexShrink:0}}>{a.icon}</div>
                <div style={{minWidth:0}}>
                  <div style={{fontWeight:"700",fontSize:"13px",color:"#111",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{a.label}</div>
                  <div style={{color:"#bbb",fontSize:"11px",marginTop:"2px"}}>{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniActivityCard({run,onClick}){
  const {t} = useLang();
  const SPORT = getSport(t);
  const sp=SPORT[run.type]||SPORT.run;
  return(
    <div onClick={onClick} className="ch" style={{background:"white",borderRadius:"16px",padding:"16px 18px",boxShadow:"0 2px 8px rgba(0,0,0,.05)",border:"1px solid #f0f0f2",display:"flex",alignItems:"center",gap:"14px"}}>
      <div style={{width:"40px",height:"40px",background:`${sp.color}15`,borderRadius:"11px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"20px",flexShrink:0}}>{sp.emoji}</div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontWeight:"700",fontSize:"14px",color:"#111"}}>{sp.label}</div>
        <div style={{color:"#bbb",fontSize:"12px",marginTop:"2px"}}>{fmtDate(run.createdAt,t.days2)}</div>
      </div>
      <div style={{textAlign:"right",flexShrink:0}}>
        <div style={{fontFamily:"'Outfit',sans-serif",fontWeight:"800",fontSize:"15px",color:sp.color}}>{fmtDist(run.distance)}</div>
        <div style={{color:"#bbb",fontSize:"11px"}}>{fmtTime(run.duration)}</div>
      </div>
      <I.Chevron/>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ACTIVITIES PAGE
═══════════════════════════════════════════ */
function ActivitiesPage({runs,setPage,setSelRun}){
  const {t} = useLang();
  const SPORT = getSport(t);
  const[filter,setFilter]=useState("all");
  const[sort,setSort]=useState("newest");
  const filtered=runs.filter(r=>filter==="all"||r.type===filter).sort((a,b)=>sort==="newest"?b.createdAt-a.createdAt:a.createdAt-b.createdAt);
  return(
    <div className="fadeup">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"24px",flexWrap:"wrap",gap:"14px"}}>
        <div>
          <h1 style={{fontFamily:"'Outfit',sans-serif",fontSize:"28px",fontWeight:"900",color:"#111",letterSpacing:"-.5px",marginBottom:"4px"}}>{t.actHistoryTitle}</h1>
          <p style={{color:"#aaa",fontSize:"14px"}}>{runs.length} {t.actHistoryCount}</p>
        </div>
        <div style={{display:"flex",gap:"10px",flexWrap:"wrap"}}>
          <select value={filter} onChange={e=>setFilter(e.target.value)} style={{padding:"9px 14px",background:"white",border:"1px solid #e5e7eb",borderRadius:"10px",color:"#333",fontSize:"13px",fontWeight:"600",cursor:"pointer"}}>
            <option value="all">{t.filterAll}</option>
            {Object.entries(SPORT).map(([k,v])=><option key={k} value={k}>{v.emoji} {v.label}</option>)}
          </select>
          <select value={sort} onChange={e=>setSort(e.target.value)} style={{padding:"9px 14px",background:"white",border:"1px solid #e5e7eb",borderRadius:"10px",color:"#333",fontSize:"13px",fontWeight:"600",cursor:"pointer"}}>
            <option value="newest">{t.filterNewest}</option>
            <option value="oldest">{t.filterOldest}</option>
          </select>
        </div>
      </div>
      {filtered.length===0?(
        <div style={{background:"white",borderRadius:"22px",padding:"72px 40px",textAlign:"center",border:"1px solid #f0f0f2"}}>
          <div style={{fontSize:"64px",marginBottom:"16px"}}>🏃‍♂️</div>
          <h3 style={{fontFamily:"'Outfit',sans-serif",fontSize:"20px",fontWeight:"800",color:"#111",marginBottom:"8px"}}>{t.noActFound}</h3>
          <p style={{color:"#aaa",fontSize:"14px",marginBottom:"22px"}}>{t.noActDesc}</p>
          <button onClick={()=>setPage("record")} style={{padding:"12px 26px",background:"#00C896",border:"none",borderRadius:"12px",color:"white",fontSize:"15px",fontWeight:"700",cursor:"pointer"}}>{t.startBtn}</button>
        </div>
      ):(
        <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
          {filtered.map(r=><ActivityCard key={r.id} run={r} onClick={()=>{setSelRun(r);setPage("detail")}}/>)}
        </div>
      )}
    </div>
  );
}

function ActivityCard({run,onClick}){
  const {t} = useLang();
  const SPORT = getSport(t);
  const sp=SPORT[run.type]||SPORT.run;
  return(
    <div onClick={onClick} className="ch" style={{background:"white",borderRadius:"20px",padding:"20px 22px",boxShadow:"0 2px 10px rgba(0,0,0,.06)",border:"1px solid #f0f0f2"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"16px"}}>
        <div style={{display:"flex",alignItems:"center",gap:"14px"}}>
          <div style={{width:"46px",height:"46px",background:`${sp.color}15`,borderRadius:"14px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"24px",flexShrink:0}}>{sp.emoji}</div>
          <div>
            <div style={{fontWeight:"700",fontSize:"15px",color:"#111",marginBottom:"3px"}}>{sp.label}</div>
            <div style={{color:"#bbb",fontSize:"12px",display:"flex",alignItems:"center",gap:"4px"}}><I.Clock/> {fmtDate(run.createdAt,t.days2)}</div>
          </div>
        </div>
        <I.Chevron/>
      </div>
      <div className="agrid" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"0",borderTop:"1px solid #f5f5f7",paddingTop:"14px"}}>
        {[{label:t.distance,value:fmtDist(run.distance),color:sp.color},{label:t.duration,value:fmtTime(run.duration),color:"#111"},{label:t.speed,value:fmtPace(run.distance,run.duration),color:"#111"},{label:t.calories,value:`${Math.round(run.calories||0)}`,color:"#ef4444"}].map(({label,value,color})=>(
          <div key={label} style={{textAlign:"center"}}>
            <div style={{fontFamily:"'Outfit',sans-serif",fontSize:"16px",fontWeight:"800",color}}>{value}</div>
            <div style={{color:"#ccc",fontSize:"10px",fontWeight:"700",textTransform:"uppercase",letterSpacing:".4px",marginTop:"2px"}}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ACTIVITY DETAIL
═══════════════════════════════════════════ */
function ActivityDetail({run,onBack}){
  const {t} = useLang();
  const SPORT = getSport(t);
  const leafletReady=useLeaflet();
  const mapDiv=useRef(null);const mapInst=useRef(null);const mapInit=useRef(false);
  const sp=SPORT[run.type]||SPORT.run;
  useEffect(()=>{
    if(!leafletReady||!mapDiv.current||mapInit.current)return;
    mapInit.current=true;const L=window.L;const route=run.route||[];const center=route.length?[route[0].lat,route[0].lng]:[41.2995,69.2401];
    const map=L.map(mapDiv.current,{center,zoom:16,zoomControl:false});L.control.zoom({position:"bottomright"}).addTo(map);
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",{attribution:"© OpenStreetMap © CARTO",maxZoom:19}).addTo(map);
    mapInst.current=map;
    if(route.length>=2){const latlngs=route.map(p=>[p.lat,p.lng]);L.polyline(latlngs,{color:sp.color,weight:5,opacity:.95}).addTo(map);const mkS=L.divIcon({html:`<div style="width:16px;height:16px;background:#22c55e;border:3px solid white;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,.4)"></div>`,className:"",iconSize:[16,16],iconAnchor:[8,8]});const mkE=L.divIcon({html:`<div style="width:16px;height:16px;background:#ef4444;border:3px solid white;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,.4)"></div>`,className:"",iconSize:[16,16],iconAnchor:[8,8]});L.marker(latlngs[0],{icon:mkS}).addTo(map);L.marker(latlngs[latlngs.length-1],{icon:mkE}).addTo(map);map.fitBounds(L.latLngBounds(latlngs),{padding:[50,50]});}
  },[leafletReady,run,sp]);
  useEffect(()=>()=>{if(mapInst.current){try{mapInst.current.remove();}catch(e){}mapInst.current=null;mapInit.current=false;}},[]);
  const metrics=[{label:t.distance,value:fmtDist(run.distance),color:sp.color},{label:t.duration,value:fmtTime(run.duration),color:"#3b82f6"},{label:t.avgSpeed,value:fmtPace(run.distance,run.duration),color:"#10b981"},{label:t.speed,value:`${fmtSpeed(run.distance,run.duration)} km/h`,color:"#8b5cf6"},{label:t.calories,value:`${Math.round(run.calories||0)}`,color:"#ef4444"},{label:t.gpsPoints2,value:(run.route?.length||0)+"",color:"#f59e0b"}];
  return(
    <div className="fadeup">
      <button onClick={onBack} style={{display:"flex",alignItems:"center",gap:"7px",padding:"9px 18px",background:"white",border:"1px solid #e5e7eb",borderRadius:"12px",color:"#333",fontSize:"14px",fontWeight:"600",cursor:"pointer",marginBottom:"22px"}}><I.Back/> {t.back}</button>
      <div style={{background:"white",borderRadius:"24px",overflow:"hidden",boxShadow:"0 6px 28px rgba(0,0,0,.1)"}}>
        <div style={{padding:"22px 26px",borderBottom:"1px solid #f5f5f7",display:"flex",alignItems:"center",gap:"16px"}}>
          <div style={{width:"50px",height:"50px",background:`${sp.color}15`,borderRadius:"15px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"26px",flexShrink:0}}>{sp.emoji}</div>
          <div>
            <h2 style={{fontFamily:"'Outfit',sans-serif",fontSize:"20px",fontWeight:"800",color:"#111"}}>{sp.label}</h2>
            <div style={{color:"#bbb",fontSize:"13px",marginTop:"2px"}}>{fmtDateFull(run.createdAt,t.months)}</div>
          </div>
        </div>
        <div ref={mapDiv} style={{width:"100%",height:"440px",background:"#0a1510"}}>
          {!leafletReady&&<div style={{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"14px"}}><div style={{width:"36px",height:"36px",border:"4px solid #00C896",borderTopColor:"transparent",borderRadius:"50%"}} className="spin"/><span style={{color:"rgba(255,255,255,.5)",fontSize:"14px"}}>{t.mapLoading}</span></div>}
          {leafletReady&&(!run.route||run.route.length<2)&&<div style={{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"10px",background:"#0a1510"}}><span style={{fontSize:"48px"}}>🗺️</span><span style={{color:"rgba(255,255,255,.4)",fontSize:"14px"}}>{t.noRoute}</span></div>}
        </div>
        <div style={{padding:"22px 26px"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:"12px"}}>
            {metrics.map(({label,value,color})=>(
              <div key={label} style={{background:"#fafafa",borderRadius:"14px",padding:"16px",textAlign:"center",border:"1px solid #f0f0f2"}}>
                <div style={{fontFamily:"'Outfit',sans-serif",fontSize:"19px",fontWeight:"800",color,marginBottom:"4px"}}>{value}</div>
                <div style={{color:"#ccc",fontSize:"10px",fontWeight:"700",textTransform:"uppercase",letterSpacing:".6px"}}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   RECORD ACTIVITY
═══════════════════════════════════════════ */
function RecordActivity({user,onSaved}){
  const {t} = useLang();
  const SPORT = getSport(t);
  const leafletReady=useLeaflet();
  const mapDiv=useRef(null);const mapInst=useRef(null);const polyRef=useRef(null);const curMarker=useRef(null);const startMarker=useRef(null);const mapInit=useRef(false);const timerRef=useRef(null);const watchRef=useRef(null);const startTime=useRef(null);const coordsRef=useRef([]);const distRef=useRef(0);
  const[type,setType]=useState("run");const[running,setRunning]=useState(false);const[elapsed,setElapsed]=useState(0);const[distance,setDistance]=useState(0);const[speed,setSpeed]=useState(0);const[coords,setCoords]=useState([]);const[saved,setSaved]=useState(false);const[lastRun,setLastRun]=useState(null);const[geoErr,setGeoErr]=useState("");const[locating,setLocating]=useState(false);
  const sp=SPORT[type];
  useEffect(()=>{
    if(!leafletReady||!mapDiv.current||mapInit.current)return;mapInit.current=true;const L=window.L;
    const initMap=(lat,lng)=>{const map=L.map(mapDiv.current,{center:[lat,lng],zoom:16,zoomControl:false});L.control.zoom({position:"bottomright"}).addTo(map);L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",{attribution:"© OpenStreetMap © CARTO",maxZoom:19}).addTo(map);const poly=L.polyline([],{color:"#00C896",weight:5,opacity:.95}).addTo(map);mapInst.current=map;polyRef.current=poly;const locIcon=L.divIcon({html:`<div style="position:relative;width:20px;height:20px"><div style="width:20px;height:20px;background:#00C896;border:3px solid white;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,.4)"></div></div>`,className:"",iconSize:[20,20],iconAnchor:[10,10]});curMarker.current=L.marker([lat,lng],{icon:locIcon}).addTo(map);};
    setLocating(true);navigator.geolocation.getCurrentPosition(p=>{initMap(p.coords.latitude,p.coords.longitude);setLocating(false);},()=>{initMap(41.2995,69.2401);setLocating(false);},{timeout:8000,enableHighAccuracy:true});
  },[leafletReady]);
  useEffect(()=>()=>{clearInterval(timerRef.current);if(watchRef.current!=null)navigator.geolocation.clearWatch(watchRef.current);if(mapInst.current){try{mapInst.current.remove();}catch(e){}mapInst.current=null;mapInit.current=false;}},[]);
  useEffect(()=>{if(polyRef.current)polyRef.current.setStyle({color:SPORT[type].color});},[type]);
  const startRun=()=>{if(!navigator.geolocation){setGeoErr(t.noGPS);return;}setGeoErr("");setSaved(false);setLastRun(null);setElapsed(0);setDistance(0);setSpeed(0);setCoords([]);coordsRef.current=[];distRef.current=0;startTime.current=Date.now();setRunning(true);if(polyRef.current)polyRef.current.setLatLngs([]);if(startMarker.current){startMarker.current.remove();startMarker.current=null;}timerRef.current=setInterval(()=>setElapsed(Math.floor((Date.now()-startTime.current)/1000)),1000);watchRef.current=navigator.geolocation.watchPosition(pos=>{const{latitude:lat,longitude:lng,speed:spd}=pos.coords;const L=window.L;if(spd!=null)setSpeed(spd*3.6);if(coordsRef.current.length>0){const last=coordsRef.current[coordsRef.current.length-1];distRef.current+=haversine(last.lat,last.lng,lat,lng);setDistance(distRef.current);}else{if(mapInst.current&&!startMarker.current){const sIco=L.divIcon({html:`<div style="width:16px;height:16px;background:#22c55e;border:3px solid white;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,.5)"></div>`,className:"",iconSize:[16,16],iconAnchor:[8,8]});startMarker.current=L.marker([lat,lng],{icon:sIco}).addTo(mapInst.current);}}coordsRef.current.push({lat,lng});setCoords([...coordsRef.current]);if(polyRef.current)polyRef.current.addLatLng([lat,lng]);if(curMarker.current)curMarker.current.setLatLng([lat,lng]);if(mapInst.current)mapInst.current.panTo([lat,lng],{animate:true,duration:.6});},err=>setGeoErr(`GPS: ${err.message}`),{enableHighAccuracy:true,maximumAge:1500,timeout:15000});};
  const stopRun=()=>{setRunning(false);clearInterval(timerRef.current);if(watchRef.current!=null)navigator.geolocation.clearWatch(watchRef.current);const finalSecs=Math.floor((Date.now()-startTime.current)/1000);const finalDist=distRef.current;const finalCoords=[...coordsRef.current];if(finalDist<0.001&&finalCoords.length<2){setGeoErr(t.tooShort);return;}const calories=finalDist*(SPORT[type].calPerKm||60);const newRun={id:genId(),userId:user.uid,type,distance:finalDist,duration:finalSecs,route:finalCoords,calories,createdAt:Date.now()};addRun(newRun);const users=getUsers();const u=Object.values(users).find(x=>x.uid===user.uid);if(u){const prev=u.stats||{total:0,dist:0,time:0,cal:0};u.stats={total:(prev.total||0)+1,dist:(prev.dist||0)+finalDist,time:(prev.time||0)+finalSecs,cal:(prev.cal||0)+calories};users[u.email]=u;setUsers(users);}if(mapInst.current&&finalCoords.length>0){const L=window.L;const eIco=L.divIcon({html:`<div style="width:16px;height:16px;background:#ef4444;border:3px solid white;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,.5)"></div>`,className:"",iconSize:[16,16],iconAnchor:[8,8]});L.marker([finalCoords[finalCoords.length-1].lat,finalCoords[finalCoords.length-1].lng],{icon:eIco}).addTo(mapInst.current);}setLastRun(newRun);setSaved(true);onSaved();};
  const newRun=()=>{setSaved(false);setLastRun(null);setGeoErr("");setElapsed(0);setDistance(0);setSpeed(0);setCoords([]);coordsRef.current=[];distRef.current=0;if(polyRef.current)polyRef.current.setLatLngs([]);if(startMarker.current){startMarker.current.remove();startMarker.current=null;}};
  return(
    <div className="fadeup">
      <div style={{marginBottom:"20px"}}>
        <h1 style={{fontFamily:"'Outfit',sans-serif",fontSize:"28px",fontWeight:"900",color:"#111",letterSpacing:"-.5px",marginBottom:"4px"}}>{t.startRecord}</h1>
        <p style={{color:"#aaa",fontSize:"14px"}}>{t.realTimeGPS}</p>
      </div>
      {!running&&!saved&&(
        <div style={{display:"flex",gap:"10px",marginBottom:"18px",flexWrap:"wrap"}}>
          {Object.entries(SPORT).map(([k,v])=>(
            <button key={k} onClick={()=>setType(k)} style={{padding:"10px 18px",border:`2px solid ${type===k?v.color:"#e5e7eb"}`,borderRadius:"14px",background:type===k?`${v.color}12`:"white",color:type===k?v.color:"#666",fontSize:"14px",fontWeight:"700",cursor:"pointer",transition:"all .2s",display:"flex",alignItems:"center",gap:"7px"}}>
              <span style={{fontSize:"18px"}}>{v.emoji}</span>{v.label}
            </button>
          ))}
        </div>
      )}
      <div className="mgrid" style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"10px",marginBottom:"16px"}}>
        {[{label:t.distance,value:fmtDist(distance),color:sp.color},{label:t.duration,value:fmtTime(elapsed),color:"#3b82f6"},{label:t.speed,value:fmtPace(distance,elapsed),color:"#10b981"},{label:"km/h",value:`${speed>0?speed.toFixed(1):"0.0"}`,color:"#8b5cf6"}].map(({label,value,color})=>(
          <div key={label} style={{background:"white",borderRadius:"16px",padding:"16px 12px",textAlign:"center",boxShadow:"0 2px 8px rgba(0,0,0,.05)",border:"1px solid #f0f0f2"}}>
            <div style={{fontFamily:"'Outfit',sans-serif",fontSize:"17px",fontWeight:"800",color,lineHeight:"1",marginBottom:"4px"}}>{value}</div>
            <div style={{color:"#ccc",fontSize:"10px",fontWeight:"700",textTransform:"uppercase",letterSpacing:".6px"}}>{label}</div>
          </div>
        ))}
      </div>
      <div style={{background:"white",borderRadius:"22px",overflow:"hidden",boxShadow:"0 6px 28px rgba(0,0,0,.1)",marginBottom:"16px",border:"1px solid #f0f0f2"}}>
        <div ref={mapDiv} style={{width:"100%",height:"420px",background:"#0a1510"}}>
          {(!leafletReady||locating)&&<div style={{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"16px"}}><div style={{width:"44px",height:"44px",border:"4px solid #00C896",borderTopColor:"transparent",borderRadius:"50%"}} className="spin"/><span style={{color:"rgba(255,255,255,.55)",fontSize:"14px"}}>{locating?t.locating:t.mapLoading}</span></div>}
        </div>
        <div style={{padding:"11px 18px",background:running?"rgba(0,200,150,.05)":"#fafafa",borderTop:"1px solid #f0f0f2",display:"flex",alignItems:"center",gap:"10px"}}>
          {running?(<><div style={{width:"9px",height:"9px",borderRadius:"50%",background:"#22c55e",flexShrink:0,boxShadow:"0 0 10px rgba(34,197,94,.8)"}} className="pulse"/><span style={{color:"#00C896",fontSize:"13px",fontWeight:"700"}}>{t.liveTracking} • {coords.length} {t.gpsPoints} • {fmtDist(distance)}</span></>):<span style={{color:"#bbb",fontSize:"13px"}}>{saved?t.savedNew:t.startPrompt}</span>}
        </div>
      </div>
      {geoErr&&<div style={{padding:"12px 16px",marginBottom:"14px",background:"rgba(239,68,68,.07)",border:"1px solid rgba(239,68,68,.2)",borderRadius:"12px",color:"#dc2626",fontSize:"13px"}}>⚠️ {geoErr}</div>}
      {saved&&lastRun&&(
        <div style={{padding:"22px",marginBottom:"16px",background:"linear-gradient(135deg,#f0fdf4,#dcfce7)",border:"1px solid #bbf7d0",borderRadius:"20px"}}>
          <div style={{display:"flex",alignItems:"center",gap:"14px",marginBottom:"16px"}}><span style={{fontSize:"36px"}}>🎉</span><div><div style={{fontFamily:"'Outfit',sans-serif",fontSize:"18px",fontWeight:"800",color:"#15803d"}}>{t.savedTitle}</div><div style={{color:"#6b7280",fontSize:"13px",marginTop:"2px"}}>{t.savedDesc}</div></div></div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"10px"}}>
            {[{label:t.distance,value:fmtDist(lastRun.distance)},{label:t.duration,value:fmtTime(lastRun.duration)},{label:t.calories,value:`${Math.round(lastRun.calories||0)}`}].map(({label,value})=>(
              <div key={label} style={{background:"white",borderRadius:"12px",padding:"12px",textAlign:"center"}}>
                <div style={{fontFamily:"'Outfit',sans-serif",fontSize:"16px",fontWeight:"800",color:"#15803d"}}>{value}</div>
                <div style={{color:"#9ca3af",fontSize:"10px",fontWeight:"700",textTransform:"uppercase",marginTop:"2px"}}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div style={{display:"flex",gap:"12px"}}>
        {saved?<button onClick={newRun} style={{flex:1,padding:"17px",background:"linear-gradient(135deg,#0a1510,#0d2018)",border:"none",borderRadius:"16px",color:"white",fontFamily:"'Outfit',sans-serif",fontSize:"16px",fontWeight:"800",cursor:"pointer",letterSpacing:".5px"}}>{t.newActivity}</button>
        :!running?<button onClick={startRun} disabled={!leafletReady||locating} style={{flex:1,padding:"17px",background:(!leafletReady||locating)?"#bbb":"linear-gradient(135deg,#00C896,#00a87a)",border:"none",borderRadius:"16px",color:"white",fontFamily:"'Outfit',sans-serif",fontSize:"16px",fontWeight:"800",cursor:(!leafletReady||locating)?"not-allowed":"pointer",boxShadow:(!leafletReady||locating)?"none":"0 6px 20px rgba(0,200,150,.4)",letterSpacing:".5px"}}>{sp.emoji} {t.startGPS}</button>
        :<button onClick={stopRun} className="btn-stop" style={{flex:1,padding:"17px",background:"#ef4444",border:"none",borderRadius:"16px",color:"white",fontFamily:"'Outfit',sans-serif",fontSize:"16px",fontWeight:"800",cursor:"pointer",letterSpacing:".5px"}}>{t.stopSave}</button>}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ACHIEVEMENTS PAGE
═══════════════════════════════════════════ */
function AchievePage({runs}){
  const {t} = useLang();
  const ACHIEVEMENTS = getAchievements(t);
  const achieved=checkAchievements(runs,t);
  return(
    <div className="fadeup">
      <div style={{marginBottom:"28px"}}>
        <h1 style={{fontFamily:"'Outfit',sans-serif",fontSize:"28px",fontWeight:"900",color:"#111",letterSpacing:"-.5px",marginBottom:"5px"}}>{t.achieveTitle}</h1>
        <p style={{color:"#aaa",fontSize:"14px"}}>{achieved.length}/{ACHIEVEMENTS.length}</p>
      </div>
      <div style={{background:"white",borderRadius:"20px",padding:"22px",boxShadow:"0 2px 12px rgba(0,0,0,.06)",border:"1px solid #f0f0f2",marginBottom:"28px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"12px"}}>
          <span style={{fontWeight:"700",fontSize:"15px",color:"#111"}}>{t.achieveProgress}</span>
          <span style={{fontFamily:"'Outfit',sans-serif",fontSize:"22px",fontWeight:"800",color:"#00C896"}}>{achieved.length} / {ACHIEVEMENTS.length}</span>
        </div>
        <div style={{background:"#f0f0f2",borderRadius:"8px",height:"10px",overflow:"hidden"}}>
          <div style={{height:"100%",background:"linear-gradient(90deg,#00C896,#00e6b0)",width:`${(achieved.length/ACHIEVEMENTS.length)*100}%`,borderRadius:"8px",transition:"width .6s ease"}}/>
        </div>
        <div style={{marginTop:"14px",display:"flex",gap:"8px",flexWrap:"wrap"}}>
          {achieved.slice(0,8).map(id=>{const a=ACHIEVEMENTS.find(x=>x.id===id);return a?<span key={id} style={{fontSize:"24px"}}>{a.icon}</span>:null;})}
          {achieved.length>8&&<span style={{color:"#bbb",fontSize:"14px",padding:"4px 8px",background:"#f5f5f5",borderRadius:"8px",fontWeight:"600"}}>+{achieved.length-8}</span>}
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:"12px"}}>
        {ACHIEVEMENTS.map(a=>{
          const unlocked=achieved.includes(a.id);
          return(
            <div key={a.id} className={unlocked?"ch":""} style={{background:unlocked?"white":"#fafafa",borderRadius:"18px",padding:"18px 20px",boxShadow:unlocked?"0 2px 12px rgba(0,0,0,.08)":"none",border:unlocked?"1px solid #f0f0f2":"1px solid #ebebeb",display:"flex",alignItems:"center",gap:"14px",opacity:unlocked?1:.5,transition:"all .2s"}}>
              <div style={{width:"50px",height:"50px",borderRadius:"15px",background:unlocked?"linear-gradient(135deg,#f0fff8,#e0fff0)":"#f0f0f2",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"26px",flexShrink:0,boxShadow:unlocked?"0 3px 10px rgba(0,200,150,.15)":"none"}}>
                {unlocked?a.icon:<I.Lock/>}
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:"700",fontSize:"14px",color:unlocked?"#111":"#aaa",marginBottom:"3px"}}>{a.label}</div>
                <div style={{color:unlocked?"#bbb":"#ccc",fontSize:"12px",lineHeight:"1.4"}}>{a.desc}</div>
                {unlocked&&<div style={{marginTop:"5px",display:"inline-block",padding:"2px 8px",background:"rgba(0,200,150,.1)",border:"1px solid rgba(0,200,150,.2)",borderRadius:"6px",color:"#00C896",fontSize:"10px",fontWeight:"700"}}>{t.achieved}</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   PROFILE PAGE
═══════════════════════════════════════════ */
function ProfilePage({user,profile,runs,onUpdate}){
  const {t} = useLang();
  const SPORT = getSport(t);
  const[editing,setEditing]=useState(false);
  const[name,setName]=useState(profile?.name||"");
  const[goal,setGoal]=useState(profile?.goals?.weeklyKm||30);
  const[weight,setWeight]=useState(profile?.weight||"");
  const[height,setHeight]=useState(profile?.height||"");
  const[saving,setSaving]=useState(false);
  const[msg,setMsg]=useState("");
  useEffect(()=>{setName(profile?.name||"");setGoal(profile?.goals?.weeklyKm||30);setWeight(profile?.weight||"");setHeight(profile?.height||"");},[profile]);
  const save=()=>{setSaving(true);setTimeout(()=>{const users=getUsers();const u=Object.values(users).find(x=>x.uid===user.uid);if(u){u.name=name.trim();u.goals={...(u.goals||{}),weeklyKm:Number(goal)};u.weight=Number(weight)||u.weight;u.height=Number(height)||u.height;users[u.email]=u;setUsers(users);}onUpdate();setEditing(false);setMsg(t.savedMsg);setTimeout(()=>setMsg(""),2500);setSaving(false);},300);};
  const s=profile?.stats||{};const streak=calcStreak(runs);const achieved=checkAchievements(runs,t);
  const topSport=Object.entries(SPORT).map(([k,v])=>({k,v,count:runs.filter(r=>r.type===k).length})).sort((a,b)=>b.count-a.count)[0];
  const bmi=calcBMI(profile?.weight,profile?.height);const bmiCat=getBMICategory(bmi,t);const age=calcAge(profile?.birthYear,profile?.birthMonth,profile?.birthDay);
  return(
    <div className="fadeup" style={{maxWidth:"680px"}}>
      <div style={{marginBottom:"28px"}}><h1 style={{fontFamily:"'Outfit',sans-serif",fontSize:"28px",fontWeight:"900",color:"#111",letterSpacing:"-.5px"}}>{t.myProfile}</h1></div>
      {(bmi||age)&&(
        <div style={{background:"linear-gradient(135deg,#071510,#0d2018)",borderRadius:"22px",padding:"22px 26px",marginBottom:"18px",border:"1px solid rgba(0,200,150,.15)"}}>
          <div style={{color:"#1a5a40",fontSize:"11px",fontWeight:"700",textTransform:"uppercase",letterSpacing:".8px",marginBottom:"14px"}}>{t.healthMetrics}</div>
          <div style={{display:"flex",gap:"24px",flexWrap:"wrap"}}>
            {age&&<div><div style={{color:"#00C896",fontFamily:"'Outfit',sans-serif",fontSize:"28px",fontWeight:"800"}}>{age}</div><div style={{color:"#1a5a40",fontSize:"12px",fontWeight:"600",marginTop:"2px"}}>{t.age}</div></div>}
            {profile?.height&&<div><div style={{color:"#3b82f6",fontFamily:"'Outfit',sans-serif",fontSize:"28px",fontWeight:"800"}}>{profile.height} cm</div><div style={{color:"#1a5a40",fontSize:"12px",fontWeight:"600",marginTop:"2px"}}>{t.height}</div></div>}
            {profile?.weight&&<div><div style={{color:"#f59e0b",fontFamily:"'Outfit',sans-serif",fontSize:"28px",fontWeight:"800"}}>{profile.weight} kg</div><div style={{color:"#1a5a40",fontSize:"12px",fontWeight:"600",marginTop:"2px"}}>{t.weight}</div></div>}
            {bmi&&<div><div style={{color:bmiCat?.color,fontFamily:"'Outfit',sans-serif",fontSize:"28px",fontWeight:"800"}}>{bmi}</div><div style={{color:"#1a5a40",fontSize:"12px",fontWeight:"600",marginTop:"2px"}}>{t.bmi} — {bmiCat?.label}</div></div>}
          </div>
        </div>
      )}
      <div style={{background:"white",borderRadius:"24px",overflow:"hidden",boxShadow:"0 6px 28px rgba(0,0,0,.09)",marginBottom:"18px"}}>
        <div style={{height:"120px",background:"linear-gradient(135deg,#00C896 0%,#00a87a 60%,#007a58 100%)",position:"relative"}}><div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(circle at 20% 50%, rgba(255,255,255,.1) 0%, transparent 50%)"}}/></div>
        <div style={{padding:"0 28px 28px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:"18px"}}>
            <div style={{marginTop:"-50px",width:"90px",height:"90px",borderRadius:"50%",border:"4px solid white",background:"linear-gradient(135deg,#00C896,#00a87a)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 8px 24px rgba(0,0,0,.15)"}}>
              <span style={{color:"white",fontFamily:"'Outfit',sans-serif",fontWeight:"900",fontSize:"32px"}}>{(profile?.name||"A")[0].toUpperCase()}</span>
            </div>
            {!editing?<button onClick={()=>setEditing(true)} style={{display:"flex",alignItems:"center",gap:"7px",padding:"9px 18px",background:"#f9fafb",border:"1px solid #e5e7eb",borderRadius:"12px",color:"#333",fontSize:"14px",fontWeight:"600",cursor:"pointer"}}><I.Edit/> {t.editProfile}</button>:(
              <div style={{display:"flex",gap:"8px"}}>
                <button onClick={()=>{setEditing(false);setName(profile?.name||"");setGoal(profile?.goals?.weeklyKm||30);setWeight(profile?.weight||"");setHeight(profile?.height||"");}} style={{padding:"9px 16px",background:"#f9fafb",border:"1px solid #e5e7eb",borderRadius:"12px",color:"#666",fontSize:"14px",cursor:"pointer"}}>{t.cancelEdit}</button>
                <button onClick={save} disabled={saving} style={{padding:"9px 18px",background:saving?"#bbb":"#00C896",border:"none",borderRadius:"12px",color:"white",fontSize:"14px",fontWeight:"700",cursor:saving?"not-allowed":"pointer"}}>{saving?t.saving:t.saveEdit}</button>
              </div>
            )}
          </div>
          {editing?(
            <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
              {[[t.fullName,name,setName,"text",""],[t.weeklyGoalKm,goal,setGoal,"number",""],[t.weightKg,weight,setWeight,"number",""],[t.heightCm,height,setHeight,"number",""]].map(([lbl,val,setter,tp,ph],i)=>(
                <div key={i}>
                  <label style={{display:"block",color:"#aaa",fontSize:"11px",fontWeight:"700",marginBottom:"7px",textTransform:"uppercase",letterSpacing:".7px"}}>{lbl}</label>
                  <input type={tp} value={val} onChange={e=>setter(e.target.value)} placeholder={ph} autoFocus={i===0} style={{width:"100%",padding:"12px 16px",border:"2px solid #00C896",borderRadius:"12px",fontSize:"16px",fontWeight:"700",color:"#111"}}/>
                </div>
              ))}
            </div>
          ):(
            <div>
              <h2 style={{fontFamily:"'Outfit',sans-serif",fontSize:"26px",fontWeight:"900",color:"#111",marginBottom:"4px"}}>{profile?.name||"Sportchi"}</h2>
              <div style={{color:"#aaa",fontSize:"14px",marginBottom:"6px"}}>{user?.email}</div>
              <div style={{display:"inline-flex",alignItems:"center",gap:"6px",padding:"5px 12px",background:"rgba(0,200,150,.08)",border:"1px solid rgba(0,200,150,.15)",borderRadius:"8px"}}>
                <span style={{fontSize:"14px"}}>🎯</span>
                <span style={{color:"#00C896",fontSize:"13px",fontWeight:"700"}}>{t.weeklyGoal}: {profile?.goals?.weeklyKm||30} km</span>
              </div>
            </div>
          )}
          {msg&&<div style={{marginTop:"14px",padding:"11px 16px",background:"rgba(0,200,150,.08)",border:"1px solid rgba(0,200,150,.2)",borderRadius:"12px",color:"#00C896",fontSize:"13px",fontWeight:"600"}}>{msg}</div>}
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"12px",marginBottom:"18px"}}>
        {[{label:t.currentStreak,val:streak.current+" "+t.days,icon:"🔥",color:"#00C896"},{label:t.bestStreakLabel,val:streak.best+" "+t.days,icon:"💎",color:"#8b5cf6"},{label:t.achieveCount,val:achieved.length+"/"+getAchievements(t).length,icon:"🏆",color:"#f59e0b"}].map(({label,val,icon,color})=>(
          <div key={label} style={{background:"white",borderRadius:"18px",padding:"18px",boxShadow:"0 2px 10px rgba(0,0,0,.06)",border:"1px solid #f0f0f2",textAlign:"center"}}>
            <div style={{fontSize:"28px",marginBottom:"6px"}}>{icon}</div>
            <div style={{fontFamily:"'Outfit',sans-serif",fontSize:"18px",fontWeight:"800",color}}>{val}</div>
            <div style={{color:"#bbb",fontSize:"11px",fontWeight:"700",textTransform:"uppercase",letterSpacing:".5px",marginTop:"3px"}}>{label}</div>
          </div>
        ))}
      </div>
      <div style={{background:"white",borderRadius:"22px",padding:"22px 26px",boxShadow:"0 2px 12px rgba(0,0,0,.06)",border:"1px solid #f0f0f2"}}>
        <h3 style={{fontFamily:"'Outfit',sans-serif",fontSize:"16px",fontWeight:"800",color:"#111",marginBottom:"18px"}}>{t.totalStats}</h3>
        <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"12px"}}>
          {[{label:t.totalDistLabel,val:(s.dist||0).toFixed(1)+"km",icon:"🗺️"},{label:t.totalTimeLabel,val:fmtTime(s.time||0),icon:"⏱️"},{label:t.totalCalLabel,val:Math.round(s.cal||0)+" kcal",icon:"🔥"},{label:t.actCount,val:s.total||0,icon:"📊"},{label:t.topSport,val:topSport?`${topSport.v.emoji} ${topSport.v.label}`:"—",icon:"🏅"},{label:t.avgPaceLabel,val:(s.dist&&s.time)?fmtPace(s.dist,s.time):"—",icon:"⚡"}].map(({label,val,icon})=>(
            <div key={label} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 16px",background:"#fafafa",borderRadius:"12px",border:"1px solid #f0f0f2"}}>
              <span style={{color:"#888",fontSize:"13px"}}>{icon} {label}</span>
              <span style={{fontWeight:"700",fontSize:"14px",color:"#111"}}>{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════ */
function MainApp({user,onOut,onLangOpen}){
  const[page,setPage]=useState("dashboard");
  const[profile,setProfile]=useState(null);
  const[runs,setRuns]=useState([]);
  const[selRun,setSelRun]=useState(null);
  const[sideOpen,setSideOpen]=useState(false);
  const {t} = useLang();
  const loadProfile=useCallback(()=>{const users=getUsers();const u=Object.values(users).find(x=>x.uid===user.uid);if(u)setProfile(u);},[user.uid]);
  const loadRuns=useCallback(()=>{setRuns(getRuns(user.uid).sort((a,b)=>b.createdAt-a.createdAt));},[user.uid]);
  useEffect(()=>{loadProfile();loadRuns();},[loadProfile,loadRuns]);
  const goTo=p=>{setPage(p);if(p!=="detail")setSelRun(null);setSideOpen(false);};
  const content=()=>{switch(page){case"dashboard":return<Dashboard profile={profile} runs={runs} setPage={goTo} setSelRun={setSelRun}/>;case"activities":return<ActivitiesPage runs={runs} setPage={goTo} setSelRun={setSelRun}/>;case"detail":return selRun?<ActivityDetail run={selRun} onBack={()=>goTo("activities")}/>:null;case"record":return<RecordActivity user={user} onSaved={()=>{loadRuns();loadProfile();}}/>;case"achieve":return<AchievePage runs={runs}/>;case"profile":return<ProfilePage user={user} profile={profile} runs={runs} onUpdate={loadProfile}/>;default:return null;}};
  return(
    <div style={{display:"flex",minHeight:"100vh",background:"#f0f4f8"}}>
      <Sidebar page={page} setPage={goTo} profile={profile} runs={runs} open={sideOpen} setOpen={setSideOpen} onOut={onOut} onLangOpen={onLangOpen}/>
      <div className="main-wrap" style={{marginLeft:"256px",flex:1,display:"flex",flexDirection:"column",minHeight:"100vh"}}>
        <MobHdr page={page} setOpen={setSideOpen}/>
        <main className="pp" style={{flex:1,padding:"32px 36px",maxWidth:"980px",width:"100%"}}>{content()}</main>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   ROOT
═══════════════════════════════════════════ */
export default function App(){
  const[user,setUser]=useState(undefined);
  const[showOnboarding,setShowOnboarding]=useState(false);
  const[lang,setLang]=useState(()=>getLang()||detectBrowserLang());
  const[showLangPicker,setShowLangPicker]=useState(false);

  useEffect(()=>{
    if(!document.getElementById("hr-css")){const s=document.createElement("style");s.id="hr-css";s.textContent=CSS;document.head.appendChild(s);}
    const uid=getSession();
    if(uid){const u=Object.values(getUsers()).find(x=>x.uid===uid);if(u){setUser(u);if(!u.onboarded)setShowOnboarding(true);}else setUser(null);}
    else setUser(null);
  },[]);

  const handleLangSelect=(code)=>{setLang(code);saveLang(code);setShowLangPicker(false);};

  if(user===undefined)return(
    <div style={{minHeight:"100vh",background:"#060d12",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"18px"}}>
      <div style={{width:"56px",height:"56px",background:"linear-gradient(135deg,#00C896,#00a87a)",borderRadius:"16px",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 8px 28px rgba(0,200,150,.45)"}} className="heartbeat"><Logo size={34}/></div>
      <span style={{fontFamily:"'Outfit',sans-serif",fontSize:"26px",fontWeight:"900",color:"white",letterSpacing:"-1px"}}>HealthRunning</span>
      <div style={{width:"30px",height:"30px",border:"3px solid #00C896",borderTopColor:"transparent",borderRadius:"50%"}} className="spin"/>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}.spin{animation:spin .8s linear infinite}@keyframes heartbeat{0%,100%{transform:scale(1)}14%{transform:scale(1.12)}28%{transform:scale(1)}42%{transform:scale(1.08)}70%{transform:scale(1)}}.heartbeat{animation:heartbeat 1.5s ease-in-out infinite}`}</style>
    </div>
  );

  return(
    <LangContext.Provider value={{t: LANGS[lang] || LANGS.en, setLang: handleLangSelect}}>
      {showLangPicker&&<LangPicker currentLang={lang} onSelect={handleLangSelect} onClose={()=>setShowLangPicker(false)}/>}
      {!user&&<AuthPage onLogin={u=>{setUser(u);if(!u.onboarded)setShowOnboarding(true);}} currentLang={lang} onLangOpen={()=>setShowLangPicker(true)}/>}
      {user&&showOnboarding&&<OnboardingPage user={user} onComplete={()=>{const users=getUsers();const u=Object.values(users).find(x=>x.uid===user.uid);if(u)setUser({...u});setShowOnboarding(false);}}/>}
      {user&&!showOnboarding&&<MainApp user={user} onOut={()=>{clearSess();setUser(null);setShowOnboarding(false);}} onLangOpen={()=>setShowLangPicker(true)}/>}
      {user&&!showOnboarding&&<LangButton currentLang={lang} onClick={()=>setShowLangPicker(true)}/>}
    </LangContext.Provider>
  );
}