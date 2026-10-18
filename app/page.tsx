"use client";

/* eslint-disable @next/next/no-img-element -- This dual Vinext/Vite static site serves precompressed local WebP assets without a Next image loader. */

import { useEffect, useMemo, useState } from "react";

type Category = "sight" | "food" | "transit" | "shopping" | "stay";

type Backup = {
  name: string;
  detail: string;
  url?: string;
};

type FareOption = {
  name: string;
  fare: string;
  detail: string;
  url: string;
};

type CalendarEvent = {
  title: string;
  start: string;
  end: string;
  timeZone: "Asia/Taipei" | "Asia/Tokyo";
  details: string;
  location?: string;
};

type Stop = {
  time: string;
  title: string;
  icon: string;
  category: Category;
  description: string;
  route?: string;
  fare?: string;
  ticket?: string;
  steps?: string[];
  note?: string;
  mapQuery?: string;
  official?: string;
  backups?: Backup[];
  fareOptions?: FareOption[];
};

type TripDay = {
  id: string;
  date: string;
  weekday: string;
  city: string;
  title: string;
  summary: string;
  ticket: string;
  color: string;
  backdrop: string;
  calendar: CalendarEvent;
  stops: Stop[];
};

type TodoItem = {
  id: string;
  when: string;
  title: string;
  detail: string;
  calendar?: CalendarEvent;
};

const categories: { id: "all" | Category; label: string; icon: string }[] = [
  { id: "all", label: "全部", icon: "◎" },
  { id: "sight", label: "景點", icon: "🏯" },
  { id: "food", label: "美食", icon: "🍜" },
  { id: "transit", label: "交通", icon: "🚆" },
  { id: "shopping", label: "購物", icon: "🛍️" },
  { id: "stay", label: "住宿", icon: "🛏️" },
];

const airportFareOptions: FareOption[] = [
  {
    name: "空港急行｜最省",
    fare: "南海 ¥970",
    detail: "約 45 分、不用劃位；ICOCA／普通票可搭，感應信用卡走專用閘門。",
    url: "https://www.nankai.co.jp/en_railway/access-timetable",
  },
  {
    name: "Rapi:t 數位票｜有座位",
    fare: "一般席 ¥1,410",
    detail: "最快約 34 分；手機選班次與座位，用 QR 專用閘門進站。Super Seat ¥1,590。",
    url: "https://www.nankai.co.jp/en_railway/ticket/rapit",
  },
  {
    name: "Rapi:t 車站優惠票",
    fare: "一般席 ¥1,560",
    detail: "在南海櫃檯／指定售票機買；Super Seat ¥1,740。",
    url: "https://www.nankai.co.jp/traffic/otoku/kankutokuwari.html",
  },
];

const tripDays: TripDay[] = [
  {
    id: "d1",
    date: "2/11",
    weekday: "四",
    city: "大阪",
    title: "抵達大阪・新世界壽司與採買",
    summary: "國定假日，抵達時段保留彈性；晚餐與唐吉訶德集中在新世界。",
    ticket: "ICOCA＋南海空港急行",
    color: "#d24a38",
    backdrop: "./trip-images/days/bg-d1-shinsekai.webp",
    calendar: {
      title: "大阪 DAY 1｜抵達・新世界",
      start: "20270211",
      end: "20270212",
      timeZone: "Asia/Tokyo",
      details: "JX820 抵達後搭南海至難波、轉御堂筋線到大國町入住 Apartment Hotel 11 Namba Minami 2；新今宮轉動物園前亦可。晚間新世界、大興壽司南店、MEGA 唐吉訶德新世界店。班機時間依電子機票。",
      location: "Shinsekai, Osaka",
    },
    stops: [
      {
        time: "依機票",
        title: "JX820 桃園起飛",
        icon: "✈️",
        category: "transit",
        description: "桃園機場 T1 出發；精確起飛與抵達時間以電子機票為準。",
        route: "TPE T1 → KIX T1",
        official: "https://www.starlux-airlines.com/zh-TW/timetable",
      },
      {
        time: "抵達後",
        title: "抵達關西機場",
        icon: "🛬",
        category: "transit",
        description: "通關、領行李預留 60–90 分鐘；第一天不安排不可遲到的預約。",
        note: "2/11 是日本建國紀念日，交通與餐廳增加 20–30 分鐘人潮緩衝。",
        mapQuery: "Kansai International Airport Terminal 1",
      },
      {
        time: "+90 分",
        title: "南海空港急行到難波",
        icon: "🚆",
        category: "transit",
        description: "前往南海關西空港站，搭往難波的空港急行；若想保證有座位，可在通關領行李後再選 Rapi:t。",
        route: "關西空港 → 南海難波｜現行約 45–50 分",
        fare: "現行 ¥970",
        ticket: "ICOCA／普通票；Rapi:t 須含特急券",
        fareOptions: airportFareOptions,
        note: "地鐵難波→大國町另 ¥190／人。Rapi:t 一般非優惠價為 ¥1,670；舊『關空ちかトク』南海＋地鐵套票已停售。2027 票價與班次出發前重查。",
        official: "https://www.nankai.co.jp/traffic/kix/kix_dia.html",
        backups: [
          { name: "新今宮 → 動物園前 → 大國町", detail: "南海新今宮下車，依指標走到地鐵動物園前，搭御堂筋線 1 站；兩站間需地面步行。", url: "https://www.city.osaka.lg.jp/toshikeikaku/cmsfiles/contents/0000369/369380/shinimamiya02%28202404%29.pdf" },
          { name: "新今宮站前短程計程車", detail: "行李多或不想轉車時，直接搭到飯店；車資按跳表。", url: "https://www.google.com/maps/search/?api=1&query=Apartment%20Hotel%2011%20Namba%20Minami%202%20Osaka" },
        ],
      },
      {
        time: "難波轉車",
        title: "御堂筋線到大國町",
        icon: "🚇",
        category: "transit",
        description: "從南海難波依指標步行至地鐵難波站，搭往天王寺方向 1 站，在大國町下車；站內轉乘也要預留步行時間。",
        route: "南海難波 → 地鐵難波 M20 → 大國町 M21｜地鐵 1 站",
        fare: "地鐵現行 ¥190／人",
        ticket: "ICOCA",
        official: "https://subway.osakametro.co.jp/station_guide/M/m21/map.php",
      },
      {
        time: "抵達飯店",
        title: "Apartment Hotel 11 Namba Minami 2",
        icon: "🧳",
        category: "stay",
        description: "飯店位於浪速區大國 1-2-22，大國町站 5 號出口附近；16:00 後自助入住。",
        route: "大國町站 → 飯店約 1–3 分鐘步行",
        note: "若提早抵達，行李寄放方式先向飯店確認；入住前三天注意自助入住郵件。",
        mapQuery: "Apartment Hotel 11 Namba Minami 2 Osaka",
        official: "https://apt11.jp/en/stays/1ac071f8-2a1f-49c2-afff-388e26b0574c",
      },
      {
        time: "16:30",
        title: "新世界・通天閣",
        icon: "🗼",
        category: "sight",
        description: "飯店放妥行李後逛新世界、通天閣外觀與ジャンジャン横丁。",
        route: "大國町 M21 → 動物園前 M22（1 站）→ 新世界約 5–8 分鐘步行",
        fare: "地鐵現行 ¥190／人",
        ticket: "ICOCA",
        note: "飯店官方標示步行到通天閣約 16 分鐘；為省體力，這天改搭地鐵。",
        mapQuery: "Tsutenkaku Osaka",
        official: "https://osaka-info.jp/en/spot/shinsekai/",
      },
      {
        time: "17:45",
        title: "大興寿司 南店",
        icon: "🍣",
        category: "food",
        description: "正式店名為 DAIKOSUSHI MINAMI。不可預約、只收現金；目標 18:00 前入店。",
        fare: "約 ¥3,000–4,000／人｜現金",
        note: "若店家告知等候超過 25–30 分鐘，立即切換備案。2/11 假日營業請於 2027/1 複查。",
        mapQuery: "大興寿司 南店 大阪",
        official: "https://daikosushi.jp/access/daikosushi-minami/",
        backups: [
          { name: "大衆すし 謹賀 新世界", detail: "距離近、可網路預約，適合第一順位備案。", url: "https://tabelog.com/osaka/A2701/A270206/27136277/" },
          { name: "六鮮 通天閣本店", detail: "座位較多、可預約並可刷卡。", url: "https://tabelog.com/osaka/A2701/A270206/27004322/" },
        ],
      },
      {
        time: "19:15",
        title: "MEGA 唐吉訶德 新世界店",
        icon: "🛍️",
        category: "shopping",
        description: "壽司店步行約 3–4 分鐘；補日用品、零食與第一晚需要的東西。",
        route: "大興壽司南店 → 步行約 250 公尺",
        ticket: "卡／ICOCA／多元支付",
        mapQuery: "MEGA Don Quijote Shinsekai",
        official: "https://www.donki.com/en/store/shop_detail.php?shop_id=356",
      },
      {
        time: "購物後",
        title: "地鐵返回大國町",
        icon: "🚇",
        category: "transit",
        description: "從動物園前搭御堂筋線 1 站回大國町；採買太多時可改短程計程車。",
        route: "動物園前 M22 → 大國町 M21 → 飯店約 1–3 分步行",
        fare: "地鐵現行 ¥190／人",
        ticket: "ICOCA",
      },
    ],
  },
  {
    id: "d2",
    date: "2/12",
    weekday: "五",
    city: "神戶",
    title: "北野異人館・神戶牛・南京町・港灣",
    summary: "神戶一日遊：北野上坡搭車、午餐吃 Steakland 神戶館，下午從南京町一路走到港邊。",
    ticket: "ICOCA 單次刷｜跨城鐵路現行約 ¥1,310",
    color: "#b54f48",
    backdrop: "./trip-images/days/bg-d2-kobe.svg",
    calendar: {
      title: "神戶 DAY 2｜北野・神戶牛・南京町・港灣",
      start: "20270212",
      end: "20270213",
      timeZone: "Asia/Tokyo",
      details: "大國町→難波轉阪神快速急行直達神戶三宮→City Loop 上北野→11:30 Steakland 神戶館吃神戶牛→南京町春節祭→美利堅公園・港塔→Harborland→JR 神戶站回大阪。Steakland 菜單與 2027 交通班次須先確認。https://steakland-kobe.jp/pages/22/",
      location: "Kobe, Hyogo",
    },
    stops: [
      {
        time: "08:05",
        title: "大國町轉阪神直達神戶三宮",
        icon: "🚇",
        category: "transit",
        description: "從飯店步行到大國町，經地鐵難波轉阪神。含找路、等車與三宮出站，抓 70–80 分鐘。",
        route: "大國町 M21 → 難波 M20 → 大阪難波 → 阪神神戶三宮",
        fare: "地鐵 ¥190＋阪神 ¥420／人（現行）",
        ticket: "ICOCA",
        steps: [
          "大國町搭御堂筋線往箕面萱野方向，1 站到難波 M20。",
          "出閘後依『近鐵・阪神／大阪難波』指標走地下通道；預留 8–10 分鐘找月台。",
          "大阪難波搭阪神難波線『快速急行・神戶三宮方向』，直達阪神神戶三宮約 41 分；上車前確認不是往近鐵奈良方向。",
        ],
        official: "https://www.hanshin.co.jp/global/tw/timetable_gare/",
      },
      {
        time: "09:30",
        title: "City Loop 上山到北野",
        icon: "🚌",
        category: "transit",
        description: "三宮到北野是上坡，搭車省力；以現行平日 09:38 從 8 號站牌開車的班次為主。",
        route: "阪神神戶三宮西口 → City Loop 8 地下鉄三宮駅前（北行）→ 10 北野異人館",
        fare: "現行 ¥300／人；只搭一次不買 ¥800 一日券",
        ticket: "ICOCA",
        steps: [
          "從阪神神戶三宮西改札口出站，往北找 City Loop『地下鉄三宮駅前（北行）』站牌。",
          "以現行平日 09:38 班次為主（提早到可搭 09:23）；在 10 號『北野異人館』站下車，車程約 6–10 分，再走約 5 分鐘。",
        ],
        note: "若等車太久，可從三宮步行上坡約 20 分鐘或搭短程計程車。2027 班次出發前重查。",
        official: "https://www.shinkibus.co.jp/bus/cityloop/time/",
        backups: [
          { name: "City Loop 站牌位置圖", detail: "確認三宮北行 8 號與北野 10 號站牌。", url: "https://www.shinkibus.co.jp/bus/cityloop/bus-stop/" },
          { name: "三宮出發短程計程車", detail: "天冷、下雨或巴士等候過久，直達風見雞之館附近；車資依跳表。" },
        ],
      },
      {
        time: "09:50",
        title: "北野異人館街・風見雞之館",
        icon: "🏠",
        category: "sight",
        description: "先看風見雞之館、萌黃之館外觀與北野坂街景；想進館就選 1 間，不把上午排滿。",
        route: "北野異人館站牌 → 各洋館步行約 3–8 分",
        note: "街區有坡度，約 11:05 開始沿北野坂下坡往 Steakland；可依天氣縮短參觀。",
        mapQuery: "北野異人館 風見雞之館",
        official: "https://www.feel-kobe.jp/tw/stories/firsttime",
      },
      {
        time: "11:30",
        title: "Steakland 神戶館・神戶牛午餐",
        icon: "🥩",
        category: "food",
        description: "神戶牛是這天的正餐。點『神戸牛ステーキランチ』150g，與較便宜的一般牛排午餐分開；店在三宮興業ビル 6F。",
        route: "北野沿北野坂下坡 → 神戶館約 15–20 分步行",
        fare: "一般客官網目前標 ¥3,500／人；實價訂位時再確認",
        note: "目標 11:30，預留 75 分鐘。官網可電話／EPARK 詢問訂位；神戶館午餐目前 11:00–14:00。2027 營業與神戶牛餐供應需重查。",
        mapQuery: "ステーキランド神戸館 三宮興業ビル 6F",
        official: "https://steakland-kobe.jp/pages/22/",
        backups: [
          { name: "吉祥吉 三宮店", detail: "若神戶館客滿，平日神戶牛排 80g 套餐官網現價 ¥3,900，需先確認供應。", url: "https://www.koubegyuu.com/ja/restaurants/kisshokichi-sannomiya/" },
        ],
      },
      {
        time: "13:05",
        title: "南京町・春節祭",
        icon: "🏮",
        category: "sight",
        description: "從三宮中心街往西到南京町；2027 春節祭已公告涵蓋 2/12，節目與當日人潮仍待公告。",
        route: "Steakland 神戶館 → 南京町東門約 15–20 分步行",
        note: "午餐已吃神戶牛，南京町以逛街與少量點心為主。人多就縮短停留，保留港邊時間。",
        mapQuery: "南京町 長安門 神戶",
        official: "https://www.nankinmachi.or.jp/news/detail/171",
      },
      {
        time: "14:40",
        title: "美利堅公園・神戶港塔",
        icon: "🗼",
        category: "sight",
        description: "看 BE KOBE、海港與港塔；想登塔需另買指定時段票，不登塔也能沿海散步。",
        route: "南京町沿美利堅路往南 → 公園約 10–15 分步行",
        fare: "港塔現行室內展望 ¥1,000／人；登塔才需購票",
        note: "港塔票價與入場時段 2027/1 再核對；雨天可把室內展望列優先。",
        mapQuery: "Kobe Port Tower Meriken Park",
        official: "https://www.kobe-port-tower.com/ticket/",
      },
      {
        time: "16:10",
        title: "Harborland・MOSAIC 港灣散步",
        icon: "🌇",
        category: "sight",
        description: "沿海往西走到 umie MOSAIC，看傍晚港景；晚餐可依神戶牛午餐的食量就近選。",
        route: "美利堅公園 → MOSAIC 約 10–15 分步行",
        mapQuery: "Kobe Harborland umie MOSAIC",
        official: "https://harborland.co.jp/access/",
      },
      {
        time: "18:20",
        title: "JR 神戶站返回大國町",
        icon: "🚆",
        category: "transit",
        description: "從港灣走到 JR 神戶站，搭新快速到大阪，再轉御堂筋線回飯店；不用折回三宮。",
        route: "MOSAIC → JR 神戶 → JR 大阪 → 地鐵梅田 M16 → 大國町 M21",
        fare: "JR ¥460＋地鐵 ¥240／人（現行）",
        ticket: "ICOCA",
        steps: [
          "MOSAIC 沿 Harborland 通道走到 JR 神戶站，預留約 10 分鐘。",
          "JR 神戶搭往大阪・京都方向的新快速，至 JR 大阪約 25–30 分。",
          "在大阪站依『Osaka Metro 御堂筋線／梅田』指標走約 5–10 分，搭往なかもず方向到大國町 M21。",
        ],
        note: "若 JR 新快速停駛，先查 JR 普通／快速至大阪；也可回神戶三宮搭阪神回大阪難波。2027 班次與票價出發前重查。",
        official: "https://eki.jr-odekake.net/top?id=0610145",
      },
    ],
  },
  {
    id: "d3",
    date: "2/13",
    weekday: "六",
    city: "大阪",
    title: "木津早餐・難波拉麵・道頓堀夜景與燒肉",
    summary: "早餐、可麗露、拉麵、夜間 Glico 與指定雌牛燒肉串成不折返的一天。",
    ticket: "ICOCA＋短程計程車",
    color: "#b24845",
    backdrop: "./trip-images/days/bg-d3-dotonbori.webp",
    calendar: {
      title: "大阪 DAY 3｜木津市場・難波・道頓堀",
      start: "20270213",
      end: "20270214",
      timeZone: "Asia/Tokyo",
      details: "木津市場早餐 → 難波八阪神社 → CANELE du JAPON → 難波拉麵 → 晚上 Glico → 19:00 板前焼肉一牛 難波 道頓堀店 離れ。",
      location: "Namba, Osaka",
    },
    stops: [
      {
        time: "07:35",
        title: "飯店到木津市場",
        icon: "🚶",
        category: "transit",
        description: "新飯店離木津市場較近，可步行約 8–10 分鐘；早上想省力時改搭短程計程車。",
        route: "大國町住宿 → 木津市場｜步行約 8–10 分",
        fare: "步行免費；計程車依跳表／每車分攤",
      },
      {
        time: "07:45",
        title: "木津 魚市食堂早餐",
        icon: "🐟",
        category: "food",
        description: "海鮮丼主選，熱門且不可預約；只點適量，保留中午拉麵食量。",
        fare: "現金為主",
        note: "若 07:45 已排很長，立刻改下列店家；市場 2027 休市曆於 2027/1 複查。",
        mapQuery: "木津 魚市食堂 大阪",
        official: "https://kizu-ichiba.com/restaurant/",
        backups: [
          { name: "川上商店", detail: "炭火鰻魚，可電話詢問訂位，想避開海鮮丼就選它。", url: "https://tabelog.com/osaka/A2701/A270206/27016977/" },
          { name: "まるよし", detail: "壽司、海鮮丼與鰻魚，06:00 左右起營業。", url: "https://tabelog.com/osaka/A2701/A270206/27053505/" },
          { name: "かなえ寿司", detail: "可預約，是最能避免現場吃不到的保險。", url: "https://tabelog.com/osaka/A2701/A270206/27020286/" },
        ],
      },
      {
        time: "09:15",
        title: "難波八阪神社",
        icon: "🦁",
        category: "sight",
        description: "早餐後搭短程計程車，拍巨型獅子殿；停留約 25 分鐘。",
        route: "木津市場 → 計程車約 3–5 分",
        mapQuery: "Namba Yasaka Jinja",
      },
      {
        time: "10:00",
        title: "CANELE du JAPON 桜川店",
        icon: "🧁",
        category: "food",
        description: "桜川店 10:00 開，比長堀橋店早一小時，買完再去難波吃拉麵。",
        route: "難波八阪神社 → 短程計程車約 5–8 分",
        note: "外帶為主，買少量即可。",
        mapQuery: "CANELE du JAPON Sakuragawa",
        official: "https://caneledujapon.stores.jp/about",
        backups: [
          { name: "CANELE du JAPON 長堀橋店", detail: "同品牌備案，11:00 開門；若桜川臨休，午餐後再去。", url: "https://caneledujapon.stores.jp/about" },
        ],
      },
      {
        time: "11:10",
        title: "麺屋 丈六 なんば店排隊",
        icon: "🍜",
        category: "food",
        description: "拉麵百名店，11:30 開門、不可預約；主吃大阪高井田系醬油拉麵。",
        fare: "約 ¥1,000–2,000｜現金",
        note: "若估計等候超過 30–40 分鐘，直接換備案。",
        mapQuery: "麺屋 丈六 なんば店",
        official: "https://tabelog.com/osaka/A2701/A270202/27084754/",
        backups: [
          { name: "なにわ 麺次郎", detail: "拉麵百名店，位於近鐵大阪難波站閘內。", url: "https://tabelog.com/osaka/A2701/A270202/27112089/" },
          { name: "NEXT□", detail: "牡蠣系拉麵、營業時間長且無現金支付。", url: "https://tabelog.com/osaka/A2701/A270202/27124383/" },
          { name: "だしと小麦の可能性", detail: "近鐵日本橋附近的潮／鹽系拉麵。", url: "https://tabelog.com/osaka/A2701/A270202/27125763/" },
        ],
      },
      {
        time: "13:00",
        title: "難波・心齋橋自由逛",
        icon: "🛍️",
        category: "shopping",
        description: "法善寺外圍、心齋橋筋與美國村自由選；下午刻意留休息時間。",
        route: "以地鐵或短程計程車取代不必要長走",
        mapQuery: "Shinsaibashi-suji Shopping Street",
      },
      {
        time: "18:15",
        title: "Glico Sign Dotonbori 夜景",
        icon: "🌃",
        category: "sight",
        description: "冬季日落後再拍 Glico 看板、戎橋與道頓堀河岸。",
        note: "依當日日落微調；官方現行為日落約 30 分鐘後亮燈。",
        mapQuery: "Dotonbori Glico Sign",
        official: "https://www.glico.com/jp/newscenter/pressrelease/8077/",
      },
      {
        time: "19:00",
        title: "雌牛専門店 板前焼肉一牛 難波 道頓堀店 離れ",
        icon: "🥩",
        category: "food",
        description: "依指定安排的雌黑毛和牛專門店；訂位時核對地址東心斎橋 2-6-15、電話末四碼 8855。",
        route: "Glico Sign → 步行約 10 分；想省體力可搭短程計程車",
        fare: "約 ¥6,000–8,000／人｜主要信用卡",
        note: "建議提前預約；遲到 15 分鐘可能取消。2027 營業時間於 2027/1 複查，勿誤訂道頓堀 2-1-7 的另一分店。",
        mapQuery: "雌牛専門店 板前焼肉一牛 難波 道頓堀店 離れ",
        official: "https://booking.ebica.jp/webrsv/vacant/e014171301/32344?affiid=oa01&language=ja",
        backups: [
          { name: "焼肉割烹 YP流 宗右衛門町本店", detail: "高評品質備案，主打長期肥育雌牛；價位較高且建議預約。", url: "https://ypryu-honten.com/" },
          { name: "食道園 宗右衛門町本店", detail: "520 席的容量型備案，臨時需要換店時較實用。", url: "https://syokudoen.co.jp/store/" },
        ],
      },
      {
        time: "晚餐後",
        title: "返回大國町飯店",
        icon: "🚕",
        category: "transit",
        description: "吃完燒肉以短程計程車回飯店最省體力；想搭地鐵可走到心齋橋站，御堂筋線直達大國町。",
        route: "東心齋橋 → 飯店（計程車）；或心齋橋 M19 → 大國町 M21",
        fare: "計程車依跳表／每車分攤；地鐵依當日票價",
        ticket: "ICOCA 可用於地鐵",
      },
    ],
  },
  {
    id: "d4",
    date: "2/14",
    weekday: "日",
    city: "大阪",
    title: "大阪城・豬排・梅田購物與鴨蔥拉麵",
    summary: "大阪城與 11:30 豬排照原計畫，15:00 前進空中庭園；接著補上 grenier、Yodobashi 與鴨蔥拉麵。",
    ticket: "Osaka Amazing Pass｜現行 ¥3,500",
    color: "#315a7d",
    backdrop: "./trip-images/days/bg-d4-osaka-castle.webp",
    calendar: {
      title: "大阪 DAY 4｜大阪城・豬排・梅田甜點購物與拉麵",
      start: "20270214",
      end: "20270215",
      timeZone: "Asia/Tokyo",
      details: "大阪城 → 11:30 とんかつふじ井 → 15:00 前入場梅田藍天大廈 → 15:30 grenier 梅田店 → 16:15 Yodobashi Camera 梅田 → 18:00 らぁ麺 鴨と葱 梅田店 → 御堂筋線回大國町。鴨蔥拉麵不可預約，晚間候位保留彈性。",
      location: "Osaka Castle, Osaka",
    },
    stops: [
      {
        time: "08:00",
        title: "地鐵前往大阪城",
        icon: "🚇",
        category: "transit",
        description: "大國町搭御堂筋線至本町，轉中央線至谷町四丁目。",
        route: "大國町 M21 → 本町 M18／C16 轉車 → 谷町四丁目 C18",
        ticket: "大阪周遊卡",
      },
      {
        time: "09:00",
        title: "大阪城天守閣",
        icon: "🏯",
        category: "sight",
        description: "開門即入場，參觀天守閣與周邊城郭。",
        fare: "現行原價 ¥1,200｜周遊卡含",
        mapQuery: "Osaka Castle Museum",
        official: "https://www.osaka-info.jp/en/spot/osaka-castle-main-keep/",
      },
      {
        time: "10:20",
        title: "谷町線直達千林大宮",
        icon: "🚇",
        category: "transit",
        description: "回谷町四丁目站，搭谷町線直達千林大宮。",
        route: "谷町四丁目 T23 → 千林大宮 T14",
        ticket: "大阪周遊卡",
      },
      {
        time: "11:30",
        title: "とんかつ ふじ井",
        icon: "🍱",
        category: "food",
        description: "高評豬排主選，依現行規則每月 10 日 22:00 JST 開放次月座位。",
        fare: "約 ¥3,000–5,000｜卡／交通 IC",
        note: "目標搶 11:30，最晚 12:15；遲到超過 10 分鐘可能取消。",
        mapQuery: "とんかつ ふじ井 千林",
        official: "https://www.tablecheck.com/ja/shops/tonkatsu-fujii/reserve",
        backups: [
          { name: "とんかつ中村", detail: "同在千林、可預約，是最順路的高評備案。", url: "https://tabelog.com/osaka/A2701/A270304/27092639/" },
          { name: "Tonkatsu New Babe Namba", detail: "若想吃原先指定的 New Babe，可改訂難波店並重排午前動線。", url: "https://www.hotpepper.jp/strJ004090515/yoyaku/" },
        ],
      },
      {
        time: "12:40",
        title: "谷町線前往東梅田",
        icon: "🚇",
        category: "transit",
        description: "千林大宮搭谷町線直達東梅田，不必轉車。",
        route: "千林大宮 T14 → 東梅田 T20",
        ticket: "大阪周遊卡",
      },
      {
        time: "14:00",
        title: "梅田藍天大廈・空中庭園",
        icon: "🌆",
        category: "sight",
        description: "周遊卡免費規則是 15:00 前完成入場，不是只到大樓。",
        fare: "現行原價 ¥2,000｜周遊卡含",
        note: "最晚 14:40 抵入口；若豬排只搶到晚時段，改上午先上展望台。",
        mapQuery: "Umeda Sky Building",
        official: "https://osaka-amazing-pass.com/en/service_free.html",
      },
      {
        time: "15:30",
        title: "grenier 梅田店",
        icon: "🥐",
        category: "food",
        description: "空中庭園離開後向大阪站東側步行，於阪急 Grand Building 1 樓買甜點外帶；官方現列 10:00–20:00。",
        route: "梅田藍天大廈 → grenier 梅田店｜步行約 20 分鐘",
        fare: "約 ¥1,000 內／人",
        note: "這天僅排一間甜點店；若熱門品項售完，選現貨或直接前往 Yodobashi。",
        mapQuery: "grenier 梅田店 阪急グランドビル",
        official: "https://grenier.shopselect.net/",
      },
      {
        time: "16:15",
        title: "Yodobashi Camera 梅田",
        icon: "📷",
        category: "shopping",
        description: "逛相機、電器與生活用品，預留約 75 分鐘；官方現列 09:30–22:00。",
        route: "阪急 Grand Building → Yodobashi Camera 梅田｜步行約 8–10 分鐘",
        mapQuery: "ヨドバシカメラ マルチメディア梅田",
        official: "https://www.yodobashi.com/ec/store/0081/",
      },
      {
        time: "18:00",
        title: "らぁ麺 鴨と葱 梅田店",
        icon: "🍜",
        category: "food",
        description: "從 Yodobashi 走到 JR 大阪站西口旁的イノゲート大阪 3 樓吃鴨湯拉麵；官方現列 10:00–23:00。",
        route: "Yodobashi Camera 梅田 → JR 大阪站西口／イノゲート大阪 3F｜步行約 10–15 分鐘",
        fare: "約 ¥1,000–2,000／人",
        note: "不可預約；週日晚餐候位若過長，可延後用餐或改吃大阪站內的備案。",
        mapQuery: "らぁ麺 鴨と葱 梅田店 イノゲート大阪",
        official: "https://www.kamotonegi.com/shoprisuto/oosaka/",
        backups: [
          { name: "銀座篝 LUCUA osaka", detail: "同在大阪站周邊，鴨蔥拉麵候位過長時可改吃雞白湯拉麵。" },
        ],
      },
      {
        time: "19:00",
        title: "返回大國町",
        icon: "🌙",
        category: "transit",
        description: "晚餐後從イノゲート大阪沿大阪站站內指標走到 Osaka Metro 梅田站，搭御堂筋線南下直達大國町；若拉麵候位較久，回程順延。",
        route: "步行約 7–10 分到梅田 M16 → 御堂筋線往天王寺／なかもず方向 → 大國町 M21",
        ticket: "大阪周遊卡",
      },
    ],
  },
  {
    id: "d5",
    date: "2/15",
    weekday: "一",
    city: "京都",
    title: "清水寺・兩間指定飲品店・豬一・茶筅",
    summary: "由清水寺一路下坡，再搭計程車銜接豬一與茶筅店。",
    ticket: "ICOCA＋短程計程車",
    color: "#57775c",
    backdrop: "./trip-images/days/bg-d5-kiyomizu.webp",
    calendar: {
      title: "京都 DAY 5｜清水寺・豬一・抹茶・茶筅",
      start: "20270215",
      end: "20270216",
      timeZone: "Asia/Tokyo",
      details: "清水寺 → here Kyoto Kiyomizu → 二三年坂 → 八十八良葉舎清水 → 麺屋猪一當日取號 → 丸久小山園買日本製茶筅 → 錦市場。",
      location: "Kiyomizu-dera, Kyoto",
    },
    stops: [
      {
        time: "06:40",
        title: "JR 前往京都",
        icon: "🚆",
        category: "transit",
        description: "住宿步行約 7 分鐘到 JR 今宮站，搭往大阪方向的環狀線至大阪，再轉 JR 京都線新快速。",
        route: "JR 今宮 → JR 大阪 → JR 京都｜現行約 55–65 分",
        fare: "現行約 ¥960／人",
        ticket: "ICOCA／一般車票",
      },
      {
        time: "07:50",
        title: "京都站搭計程車到清水寺",
        icon: "🚕",
        category: "transit",
        description: "直接到五條坂／茶碗坂合法下車處，省掉公車擁擠與轉乘。",
        route: "京都站 → 清水寺周邊｜約 15–25 分",
        fare: "現行估約 ¥2,400／車｜依路況跳表",
        note: "車不能到本堂，最後仍有約 10 分鐘上坡。",
      },
      {
        time: "08:15",
        title: "清水寺",
        icon: "🏯",
        category: "sight",
        description: "早上先看清水舞台與音羽瀑布；09:10 前離開，保住後面兩間指定店。",
        fare: "現行成人 ¥500",
        mapQuery: "Kiyomizu-dera Kyoto",
        official: "https://www.kiyomizudera.or.jp/",
      },
      {
        time: "09:15",
        title: "here Kyoto Kiyomizu",
        icon: "☕",
        category: "food",
        description: "清水寺旁咖啡站，建議咖啡搭清水限定抹茶歐姆蕾或可麗露。",
        fare: "約 ¥1,000–2,000｜卡／電子錢／QR",
        note: "不可預約、現行 08:30–18:00、不定休；停留控制在 15 分鐘。",
        mapQuery: "here Kyoto Kiyomizu",
        official: "https://coffeehere.world/access/",
      },
      {
        time: "09:30",
        title: "三年坂・二年坂下坡散策",
        icon: "🏮",
        category: "sight",
        description: "從 here 經三年坂、二年坂往高台寺方向一路下坡，不走回頭路。",
        route: "here → 八坂塔 → 二年坂 → 高台寺南門通",
        mapQuery: "Sannenzaka Kyoto",
      },
      {
        time: "10:00",
        title: "八十八良葉舎 清水",
        icon: "🍵",
        category: "food",
        description: "指定抹茶站，建議抹茶拿鐵「壱」或清水店限定茶團子，小份外帶。",
        fare: "卡／電子錢／QR",
        note: "不可預約且店面很小；公開時間有差異，先以 10:00 開門保守安排。10:10 必須離開。",
        mapQuery: "八十八良葉舎 清水",
        official: "https://www.8108kyoto.com/",
      },
      {
        time: "10:10",
        title: "計程車前往麺屋 猪一",
        icon: "🚕",
        category: "transit",
        description: "從東山安井附近叫車，目標 10:25 抵達；不要步行 20 分鐘。",
        route: "八十八良葉舎 → 麺屋猪一｜約 10–15 分",
        fare: "依跳表／每車分攤",
      },
      {
        time: "10:30",
        title: "麺屋 猪一・當日取號",
        icon: "🍜",
        category: "food",
        description: "10:30 起發午餐整理券，不能提前訂位；依券面時間返回並完成午餐。",
        fare: "約 ¥1,000–2,000",
        note: "全員一起取號。here 或八十八排隊時，以豬一整理券優先。",
        mapQuery: "麺屋 猪一 京都",
        official: "https://menyainoichi.net/news/663335b9c7a87201ab8228cf",
        backups: [
          { name: "麺処 虵の目屋", detail: "河原町站旁、拉麵百名店，最容易原地救援。", url: "https://tabelog.com/kyoto/A2601/A260201/26035164/" },
          { name: "麺屋 猪一 離れ", detail: "同集團，但同樣需要 10:30 當日整理券。", url: "https://menyainoichi.net/about" },
          { name: "和醸良麺 すがり", detail: "四條／烏丸附近高評備案，適合銜接丸久小山園。", url: "https://tabelog.com/kyoto/A2601/A260201/26006820/" },
        ],
      },
      {
        time: "13:30",
        title: "丸久小山園 西洞院店・元庵",
        icon: "🍵",
        category: "shopping",
        description: "先領事前保留的日本製茶筅；有位再喝傳統抹茶與上生菓子。",
        fare: "茶筅現行約 ¥5,830",
        note: "指定：久保駒吉・数穂・上・日本製。茶房不可預約，茶筅庫存須先電話確認。",
        mapQuery: "丸久小山園 西洞院店 元庵",
        official: "https://www.marukyu-koyamaen.co.jp/motoan.html",
      },
      {
        time: "15:15",
        title: "錦市場・四條河原町",
        icon: "🛍️",
        category: "shopping",
        description: "採買茶點與乾貨；多數店約 17:00 前收，累了可直接刪除。",
        route: "丸久小山園 → 短程計程車或地下鐵",
        mapQuery: "Nishiki Market Kyoto",
      },
      {
        time: "17:00",
        title: "阪急返回大阪",
        icon: "🌙",
        category: "transit",
        description: "烏丸／京都河原町搭阪急至大阪梅田，步行銜接地鐵梅田，再搭御堂筋線直達大國町。",
        route: "阪急烏丸／京都河原町 → 大阪梅田 → 地鐵梅田 M16 → 大國町 M21",
        fare: "阪急現行約 ¥410＋地鐵約 ¥240／人",
        ticket: "ICOCA",
      },
    ],
  },
  {
    id: "d6",
    date: "2/16",
    weekday: "二",
    city: "大阪",
    title: "勝尾寺達摩・阿倍野・Harukas 300",
    summary: "上午走勝尾寺，下午直達天王寺吃午餐、逛阿倍野，保留 16:30 的 Harukas 300。",
    ticket: "ICOCA｜勝尾寺巴士僅收非現金付款",
    color: "#8b5348",
    backdrop: "./trip-images/days/bg-d6-katsuoji.svg",
    calendar: {
      title: "大阪 DAY 6｜勝尾寺・阿倍野・Harukas 300",
      start: "20270216",
      end: "20270217",
      timeZone: "Asia/Tokyo",
      details: "07:45 從大國町出發 → 箕面萱野 8 號乘車處轉阪急巴士 30 系統 → 勝尾寺 → 11:50 巴士返回 → 直通列車至天王寺 → 16:30 Harukas 300。巴士只收非現金付款；2027 時刻、票價與冬季路況須出發前再查。",
      location: "Katsuo-ji Temple and Abeno Harukas, Osaka",
    },
    stops: [
      {
        time: "07:45",
        title: "大國町直達箕面萱野",
        icon: "🚇",
        category: "transit",
        description: "搭御堂筋線往箕面萱野的直通列車；列車在江坂接北大阪急行，但不用換車。",
        route: "大國町 M21 → 箕面萱野 M06｜約 38–39 分鐘，不換車",
        fare: "現行 ¥530／人",
        ticket: "ICOCA",
        steps: [
          "07:45 從飯店步行到大阪 Metro 大國町站，進站後看「箕面萱野行」車頭及月台資訊。",
          "以現行平日時刻估算，搭約 08:00 的直通車；經梅田、江坂後留在車上，至終點箕面萱野下車。",
          "約 08:40 抵達，跟著「阪急バス」指標走至 8 號乘車處，預留約 20 分鐘候車。",
        ],
        note: "約 08:00 為目前時刻表的規劃基準；2027 年 1 月再查平日時刻。",
        mapQuery: "Daikokucho Station to Minoh-kayano Station",
        official: "https://kensaku.osakametro.co.jp/timetable/ja/subway/dia/station/26039/1019/2",
      },
      {
        time: "09:00",
        title: "箕面萱野轉阪急巴士 30 系統",
        icon: "🚌",
        category: "transit",
        description: "從車站 8 號乘車處搭勝尾寺直達巴士，約 20–22 分鐘到山門前。",
        route: "箕面萱野站 8 號乘車處 → 勝尾寺",
        fare: "現行 ¥800／人",
        ticket: "ICOCA／Suica 或預購乘車券；不收現金",
        steps: [
          "出站依「阪急バス」與「8 番のりば」指標找 30 系統；確認車頭顯示「勝尾寺」。",
          "上車及下車依車上指示感應交通 IC 卡；上山前先確認卡片餘額，車上不能儲值。",
          "以現行 09:00 班次規劃，約 09:20–09:25 在勝尾寺下車。",
        ],
        note: "阪急巴士已改為非現金付款；山區道路遇雪或事故可能延遲，出發前查看營運公告。",
        mapQuery: "Minoh-kayano Station Hankyu Bus stop 8",
        official: "https://transfer-cloud.navitime.biz/hankyubus/courses/timetables?busstop=00021386&timetable-id=202106",
        backups: [
          { name: "阪急巴士非現金規定", detail: "確認可用卡片與乘車券方式。", url: "https://www.hankyubus.co.jp/news/2026101.html" },
        ],
      },
      {
        time: "09:25",
        title: "勝尾寺・達摩巡禮",
        icon: "⛩️",
        category: "sight",
        description: "參拜本堂、看各處的小達摩並沿庭園步道散步，預留約 2 小時；平日現行開放 08:00–17:00。",
        fare: "現行成人入山 ¥500",
        note: "冬季山上較冷，穿好走的鞋。若下雪或巴士停駛，當天改留天王寺即可；錦鯉餵食冬季暫停。",
        mapQuery: "Katsuoji Temple Osaka",
        official: "https://katsuo-ji-temple.or.jp/access/index.php",
        backups: [
          { name: "大阪市立美術館", detail: "山區巴士停駛時，回到原本的天王寺館藏／特展行程；先查 2/16 展覽與開館。", url: "https://www.osaka-art-museum.jp/special_exhibition/10344" },
          { name: "慶澤園", detail: "美術館旁的庭園，可與 Harukas 300 排成同區一日遊。", url: "https://www.keitakuen-garden.jp/info" },
        ],
      },
      {
        time: "11:40",
        title: "勝尾寺巴士返回箕面萱野",
        icon: "🚌",
        category: "transit",
        description: "11:30–11:35 離開本堂，11:40 前到站牌排現行 11:50 返程車；若錯過，以約 12:20 班次為備案。",
        route: "勝尾寺站 → 箕面萱野站｜約 20–22 分鐘",
        fare: "現行 ¥800／人",
        ticket: "ICOCA／Suica 或預購乘車券；不收現金",
        steps: [
          "11:30–11:35 從本堂往山門外走，11:40 前到『勝尾寺』巴士站；先核對箕面萱野方向。",
          "排約 11:50 的 30 系統返程車，交通 IC 卡保持至少 ¥800 餘額。",
          "約 12:10 回到箕面萱野；若搭到約 12:20 的下一班，午後行程整體順延半小時。",
        ],
        note: "寺內導覽圖有標示巴士乘車處；2027 班次以阪急巴士發布為準。",
        mapQuery: "Katsuoji bus stop to Minoh-kayano Station",
        official: "https://transfer-cloud.navitime.biz/hankyubus/courses/timetables?busstop=00021026&timetable-id=132702",
        backups: [
          { name: "勝尾寺境內導覽圖", detail: "可確認巴士站與計程車上車處。", url: "https://katsuo-ji-temple.or.jp/seasons/map.php" },
        ],
      },
      {
        time: "12:20 起",
        title: "直通列車前往天王寺",
        icon: "🚇",
        category: "transit",
        description: "從箕面萱野搭往中百舌鳥方向的北大阪急行／御堂筋線直通車，到天王寺不換車。",
        route: "箕面萱野 M06 → 天王寺 M23｜約 41–42 分鐘",
        fare: "現行 ¥580／人",
        ticket: "ICOCA",
        steps: [
          "從巴士下車處走回箕面萱野站，刷卡入站，找「なかもず行」或經天王寺的御堂筋線直通列車。",
          "列車經江坂、梅田、難波後到天王寺，全程留在同一班車上。",
          "預留約 10 分鐘出站與步行，午餐安排在 13:20 左右。",
        ],
        note: "若勝尾寺返程較晚，先把午餐改在箕面萱野站周邊，抵達天王寺後直接逛街。",
        mapQuery: "Minoh-kayano Station to Tennoji Station",
        official: "https://www.kita-kyu.co.jp/",
      },
      {
        time: "13:20",
        title: "天王寺午餐・阿倍野 Q’s Mall",
        icon: "🍽️",
        category: "food",
        description: "在 Q’s Mall 餐廳街吃午餐，之後逛街或找咖啡休息；下午只留一區步行活動。",
        route: "地鐵天王寺站 → 阿倍野 Q’s Mall｜步行約 5–10 分鐘",
        mapQuery: "Abeno Q's Mall",
        official: "https://www.qs-mall.jp/abeno/access",
        backups: [
          { name: "近鐵百貨餐廳街", detail: "巴士延遲時，可改選靠近 Harukas 300 的餐廳。", url: "https://abenoharukas.d-kintetsu.co.jp/floor/" },
        ],
      },
      {
        time: "16:30",
        title: "Harukas 300 展望台",
        icon: "🌇",
        category: "sight",
        description: "從阿倍野 Q’s Mall 步行至 Harukas，16 樓入口掃 QR；安排白天轉夜景的時段，入場後不可重複進出。",
        fare: "現行網路預購 ¥1,980／當日 ¥2,200",
        note: "2027 票價與日落時間出發前複查；若上午山區交通延誤，這段優先保留。",
        mapQuery: "Harukas 300 Observatory",
        official: "https://www.abenoharukas-300.jp/observatory/information.html",
      },
      {
        time: "18:10",
        title: "近鐵百貨地下食品街・晚餐採買",
        icon: "🥩",
        category: "shopping",
        description: "可在阿倍野 Harukas 近鐵百貨地下食品街挑黑毛和牛與配菜，或直接買熟食當晚餐。",
        note: "想回房料理，先確認住宿有可用爐具、鍋具及餐具；晚間不必為買肉再跑梅田。",
        mapQuery: "Abeno Harukas Kintetsu department store food floor",
        official: "https://abenoharukas.d-kintetsu.co.jp/floor/",
      },
      {
        time: "18:40",
        title: "御堂筋線回大國町",
        icon: "🚇",
        category: "transit",
        description: "從天王寺站搭往梅田、新大阪方向，回大國町 2 站；晚餐與行李整理留在住宿附近。",
        route: "天王寺 M23 → 大國町 M21｜約 4 分鐘，直達 2 站",
        fare: "現行 ¥190／人",
        ticket: "ICOCA",
        steps: [
          "從近鐵百貨依「大阪 Metro 御堂筋線」指標走到天王寺站，搭往新大阪或箕面萱野方向的列車。",
          "經動物園前到大國町下車，步行回飯店；先確認方向，勿搭往中百舌鳥。",
        ],
      },
      {
        time: "19:10",
        title: "回飯店料理或吃熟食・整理行李",
        icon: "🍚",
        category: "food",
        description: "若設備允許，將剛買的黑毛和牛在房內煎來吃；也可買熟食，留時間整理隔日返程行李。",
        note: "不確定住宿廚房設備時，選熟食或飯店周邊餐廳；生鮮食材當晚食用。",
        mapQuery: "Apartment Hotel 11 Namba Minami 2",
        backups: [
          { name: "Life 大國町店", detail: "若百貨沒有合適食材，回住宿附近再買。", url: "https://store.lifecorp.jp/detail/west215/" },
        ],
      },
    ],
  },
  {
    id: "d7",
    date: "2/17",
    weekday: "三",
    city: "返程",
    title: "關西機場・返回台灣",
    summary: "依電子機票倒推，至少在起飛前三小時抵達 KIX T1。",
    ticket: "ICOCA／南海＋地鐵單次付費",
    color: "#4f5968",
    backdrop: "./trip-images/days/bg-d7-kix.webp",
    calendar: {
      title: "大阪 DAY 7｜JX821 返回台灣",
      start: "20270217",
      end: "20270218",
      timeZone: "Asia/Tokyo",
      details: "10:00前退房；依電子機票倒推，至少T−4h30離開大國町住宿，目標T−3h抵達KIX T1。主要路線為御堂筋線至難波轉南海空港急行；也可短程計程車至南海新今宮再搭車。",
      location: "Kansai International Airport Terminal 1",
    },
    stops: [
      {
        time: "10:00 前",
        title: "退房",
        icon: "🧳",
        category: "stay",
        description: "完成垃圾、廚具與自助退房確認；若班機較晚，先向飯店確認寄放行李，不能假設可免費存放。",
        route: "飯店 → 大國町站約 1–3 分步行",
      },
      {
        time: "至少 T−4h30",
        title: "地鐵轉南海前往機場",
        icon: "🚆",
        category: "transit",
        description: "大國町搭御堂筋線 1 站到難波，出閘步行轉南海；空港急行免預約，想坐指定席可選 Rapi:t。轉乘與等車要留緩衝。",
        route: "大國町 M21 → 難波 M20 → 南海難波 → 關西空港｜現行約 60–75 分含轉乘",
        fare: "地鐵現行 ¥190＋南海約 ¥970／人",
        ticket: "ICOCA／普通票；Rapi:t 須含特急券",
        fareOptions: airportFareOptions,
        note: "Rapi:t 數位票須先選班次、座位並用 QR 專用閘門；舊『關空ちかトク』套票已停售。備案可搭計程車至南海新今宮；JR 關空快速不停今宮。",
        official: "https://www.nankai.co.jp/traffic/kix/kix_dia.html",
      },
      {
        time: "T−3 小時",
        title: "抵達 KIX T1",
        icon: "🛫",
        category: "transit",
        description: "星宇櫃檯現行於起飛前三小時開放，確認報到區與行李重量。",
        mapQuery: "Kansai International Airport Terminal 1",
      },
      {
        time: "依機票",
        title: "JX821 關西起飛",
        icon: "✈️",
        category: "transit",
        description: "JX821 返回桃園機場 T1；精確時間以電子機票為準。",
        route: "KIX T1 → TPE T1",
        official: "https://www.starlux-airlines.com/zh-TW/timetable",
      },
    ],
  },
];

const stopThumbnailByTitle: Record<string, string> = {
  "JX820 桃園起飛": "./trip-images/stops/thumb-flight.webp",
  "抵達關西機場": "./trip-images/days/bg-d7-kix.webp",
  "南海空港急行到難波": "./trip-images/stops/thumb-airport-rail.webp",
  "御堂筋線到大國町": "./trip-images/stops/thumb-osaka-metro.webp",
  "Apartment Hotel 11 Namba Minami 2": "./trip-images/stops/thumb-hotel-kitchen.webp",
  "新世界・通天閣": "./trip-images/days/bg-d1-shinsekai.webp",
  "大興寿司 南店": "./trip-images/stops/thumb-sushi-counter.webp",
  "MEGA 唐吉訶德 新世界店": "./trip-images/stops/thumb-discount-store.webp",
  "地鐵返回大國町": "./trip-images/stops/thumb-osaka-metro.webp",
  "大國町轉阪神直達神戶三宮": "./trip-images/stops/thumb-osaka-metro.webp",
  "City Loop 上山到北野": "./trip-images/days/bg-d2-kobe.svg",
  "北野異人館街・風見雞之館": "./trip-images/days/bg-d2-kobe.svg",
  "Steakland 神戶館・神戶牛午餐": "./trip-images/stops/thumb-wagyu-yakiniku.webp",
  "南京町・春節祭": "./trip-images/days/bg-d2-kobe.svg",
  "美利堅公園・神戶港塔": "./trip-images/days/bg-d2-kobe.svg",
  "Harborland・MOSAIC 港灣散步": "./trip-images/days/bg-d2-kobe.svg",
  "JR 神戶站返回大國町": "./trip-images/stops/thumb-jr-city.webp",
  "らぁ麺 鴨と葱 梅田店": "./trip-images/stops/thumb-duck-ramen.webp",
  "grenier 梅田店": "./trip-images/stops/thumb-grenier-pastry.webp",
  "飯店到木津市場": "./trip-images/stops/thumb-kizu-market.webp",
  "木津 魚市食堂早餐": "./trip-images/stops/thumb-kizu-market.webp",
  "難波八阪神社": "./trip-images/stops/thumb-namba-yasaka.webp",
  "CANELE du JAPON 桜川店": "./trip-images/stops/thumb-canele.webp",
  "麺屋 丈六 なんば店排隊": "./trip-images/stops/thumb-joroku-ramen.webp",
  "難波・心齋橋自由逛": "./trip-images/days/bg-d3-dotonbori.webp",
  "Glico Sign Dotonbori 夜景": "./trip-images/days/bg-d3-dotonbori.webp",
  "雌牛専門店 板前焼肉一牛 難波 道頓堀店 離れ": "./trip-images/stops/thumb-wagyu-yakiniku.webp",
  "返回大國町飯店": "./trip-images/stops/thumb-taxi.webp",
  "地鐵前往大阪城": "./trip-images/stops/thumb-osaka-metro.webp",
  "大阪城天守閣": "./trip-images/days/bg-d4-osaka-castle.webp",
  "谷町線直達千林大宮": "./trip-images/stops/thumb-osaka-metro.webp",
  "とんかつ ふじ井": "./trip-images/stops/thumb-tonkatsu.webp",
  "谷町線前往東梅田": "./trip-images/stops/thumb-osaka-metro.webp",
  "梅田藍天大廈・空中庭園": "./trip-images/days/bg-d2-umeda.webp",
  "Yodobashi Camera 梅田": "./trip-images/stops/thumb-electronics.webp",
  "返回大國町": "./trip-images/stops/thumb-osaka-metro.webp",
  "JR 前往京都": "./trip-images/stops/thumb-jr-city.webp",
  "京都站搭計程車到清水寺": "./trip-images/stops/thumb-taxi.webp",
  "清水寺": "./trip-images/days/bg-d5-kiyomizu.webp",
  "here Kyoto Kiyomizu": "./trip-images/stops/thumb-here-coffee.webp",
  "三年坂・二年坂下坡散策": "./trip-images/days/bg-d5-kiyomizu.webp",
  "八十八良葉舎 清水": "./trip-images/stops/thumb-matcha.webp",
  "計程車前往麺屋 猪一": "./trip-images/stops/thumb-taxi.webp",
  "麺屋 猪一・當日取號": "./trip-images/stops/thumb-inoichi-ramen.webp",
  "丸久小山園 西洞院店・元庵": "./trip-images/stops/thumb-chasen.webp",
  "錦市場・四條河原町": "./trip-images/stops/thumb-nishiki-market.webp",
  "阪急返回大阪": "./trip-images/stops/thumb-hankyu-train.webp",
  "大國町直達箕面萱野": "./trip-images/stops/thumb-osaka-metro.webp",
  "箕面萱野轉阪急巴士 30 系統": "./trip-images/days/bg-d6-katsuoji.svg",
  "勝尾寺・達摩巡禮": "./trip-images/days/bg-d6-katsuoji.svg",
  "勝尾寺巴士返回箕面萱野": "./trip-images/days/bg-d6-katsuoji.svg",
  "直通列車前往天王寺": "./trip-images/stops/thumb-osaka-metro.webp",
  "天王寺午餐・阿倍野 Q’s Mall": "./trip-images/stops/thumb-park-dining.webp",
  "Harukas 300 展望台": "./trip-images/days/bg-d6-harukas.webp",
  "近鐵百貨地下食品街・晚餐採買": "./trip-images/stops/thumb-grocery.webp",
  "御堂筋線回大國町": "./trip-images/stops/thumb-osaka-metro.webp",
  "回飯店料理或吃熟食・整理行李": "./trip-images/stops/thumb-hotel-kitchen.webp",
  "退房": "./trip-images/stops/thumb-hotel-kitchen.webp",
  "地鐵轉南海前往機場": "./trip-images/stops/thumb-airport-rail.webp",
  "抵達 KIX T1": "./trip-images/days/bg-d7-kix.webp",
  "JX821 關西起飛": "./trip-images/stops/thumb-flight.webp",
};

const foodSpots = [
  {
    icon: "🍣",
    kind: "壽司",
    name: "大興寿司 南店",
    score: "3.48",
    rank: "新世界在地人氣店",
    date: "2/11 17:45",
    budget: "¥3,000–4,000",
    payment: "現金",
    booking: "不可預約・候位超過 30 分換店",
    backup: "謹賀新世界／六鮮通天閣本店",
    mapQuery: "大興寿司 南店 大阪",
    url: "https://daikosushi.jp/access/daikosushi-minami/",
  },
  {
    icon: "🥩",
    kind: "神戶牛",
    name: "Steakland 神戶館",
    score: "",
    rank: "指定神戶牛午餐・神戶牛認證店",
    date: "2/12 11:30",
    budget: "150g 官網現標 ¥3,500；預留 ¥3,500–3,900",
    payment: "現場確認；備卡與現金",
    booking: "先查電話／EPARK 訂位與神戶牛供應",
    backup: "吉祥吉 三宮店（神戶牛 80g 現標 ¥3,900）",
    mapQuery: "ステーキランド神戸館 三宮興業ビル 6F",
    url: "https://steakland-kobe.jp/pages/22/",
  },
  {
    icon: "🍜",
    kind: "拉麵",
    name: "らぁ麺 鴨と葱 梅田店",
    score: "3.58",
    rank: "指定梅田拉麵",
    date: "2/14 18:00",
    budget: "¥1,000–2,000",
    payment: "卡／交通 IC／QR",
    booking: "不可預約・晚餐候位過長換店",
    backup: "銀座篝／なにわ麺次郎 然",
    mapQuery: "らぁ麺 鴨と葱 梅田店",
    url: "https://www.kamotonegi.com/shoprisuto/oosaka/",
  },
  {
    icon: "🥐",
    kind: "甜點",
    name: "grenier 梅田店",
    score: "3.54",
    rank: "梅田甜點・外帶",
    date: "2/14 15:30",
    budget: "約 ¥1,000 內",
    payment: "卡／交通 IC",
    booking: "外帶・不另排第二間甜點",
    backup: "售完則選當日品項或跳過",
    mapQuery: "grenier Umeda Osaka",
    url: "https://grenier.shopselect.net/",
  },
  {
    icon: "🥩",
    kind: "燒肉",
    name: "雌牛専門店 板前焼肉一牛 難波 道頓堀店 離れ",
    score: "3.10",
    rank: "依指定安排・雌牛專門",
    date: "2/13 19:00",
    budget: "¥6,000–8,000",
    payment: "主要信用卡／備現金",
    booking: "建議提前預約・核對末四碼 8855",
    backup: "YP流／食道園宗右衛門町",
    mapQuery: "雌牛専門店 板前焼肉一牛 難波 道頓堀店 離れ",
    url: "https://booking.ebica.jp/webrsv/vacant/e014171301/32344?affiid=oa01&language=ja",
  },
  {
    icon: "🐟",
    kind: "市場早餐",
    name: "木津 魚市食堂",
    score: "3.55",
    rank: "木津市場高評海鮮丼",
    date: "2/13 07:45",
    budget: "現場菜單",
    payment: "現金",
    booking: "不可預約・早到",
    backup: "川上商店／まるよし／かなえ寿司",
    mapQuery: "木津 魚市食堂 大阪",
    url: "https://tabelog.com/osaka/A2701/A270206/27103960/",
  },
  {
    icon: "🍜",
    kind: "拉麵",
    name: "麺屋 丈六 なんば店",
    score: "3.73",
    rank: "拉麵 OSAKA 百名店 2025",
    date: "2/13 11:30",
    budget: "¥1,000–2,000",
    payment: "現金",
    booking: "不可預約・11:10 排隊",
    backup: "なにわ麺次郎／NEXT□／だしと小麦",
    mapQuery: "麺屋 丈六 なんば店",
    url: "https://tabelog.com/osaka/A2701/A270202/27084754/",
  },
  {
    icon: "🍱",
    kind: "豬排",
    name: "とんかつ ふじ井",
    score: "4.14",
    rank: "Tabelog Award 2026 Bronze",
    date: "2/14 11:30",
    budget: "¥3,000–5,000",
    payment: "卡／交通 IC",
    booking: "完全預約・1/10 21:00 搶",
    backup: "とんかつ中村／New Babe難波",
    mapQuery: "とんかつ ふじ井 千林",
    url: "https://www.tablecheck.com/ja/shops/tonkatsu-fujii/reserve",
  },
  {
    icon: "🍜",
    kind: "京都午餐",
    name: "麺屋 猪一",
    score: "3.71",
    rank: "拉麵 WEST 百名店 2025",
    date: "2/15 10:30 取號",
    budget: "¥1,000–2,000",
    payment: "現場確認",
    booking: "不可預約・當日整理券",
    backup: "虵の目屋／猪一離れ／すがり",
    mapQuery: "麺屋 猪一 京都",
    url: "https://menyainoichi.net/news/663335b9c7a87201ab8228cf",
  },
];

const alternatives = [
  {
    icon: "🍣",
    name: "謹賀／六鮮",
    label: "D1 壽司備案",
    description: "大興壽司等超過 30 分鐘，先改可預約的謹賀，再看六鮮。",
    url: "https://tabelog.com/osaka/A2701/A270206/27136277/",
  },
  {
    icon: "🥩",
    name: "吉祥吉 三宮店",
    label: "D2 神戶牛備案",
    description: "Steakland 神戶館客滿時可查同區店；平日神戶牛 80g 套餐官網現標 ¥3,900，先核對 2/12 供應。",
    url: "https://www.koubegyuu.com/ja/restaurants/kisshokichi-sannomiya/",
  },
  {
    icon: "🍜",
    name: "銀座篝／麺次郎 然",
    label: "D4 梅田晚餐備案",
    description: "鴨と葱候位過長，就在梅田就近換店，不耽誤回飯店。",
    url: "https://www.lucua.jp/shopguide/id804.html",
  },
  {
    icon: "🛒",
    name: "近鐵 B2／Life 大國町",
    label: "D6 自炊採買備案",
    description: "勝尾寺回來還有體力時，於阿倍野近鐵買黑毛和牛；回大國町後可在 Life 補蔬菜與日用品。",
    url: "https://abenoharukas.d-kintetsu.co.jp/floor/",
  },
  {
    icon: "🐟",
    name: "川上／まるよし／かなえ",
    label: "D3 早餐備案",
    description: "魚市食堂人龍過長就換店；かなえ寿司可預約最穩。",
    url: "https://kizu-ichiba.com/restaurant/",
  },
  {
    icon: "🍜",
    name: "麺次郎／NEXT□／だし小麦",
    label: "D3 拉麵備案",
    description: "丈六等超過 40 分鐘就切換，不讓整天卡在隊伍裡。",
    url: "https://tabelog.com/osaka/A2701/A270202/27112089/",
  },
  {
    icon: "🥩",
    name: "YP流／食道園",
    label: "D3 燒肉備案",
    description: "一牛未訂到先查高評的 YP流；臨時換店則改座位多的食道園。",
    url: "https://ypryu-honten.com/",
  },
  {
    icon: "🍱",
    name: "とんかつ中村／New Babe",
    label: "D4 豬排備案",
    description: "ふじ井沒搶到，優先訂同區中村；想吃 New Babe 才改難波。",
    url: "https://tabelog.com/osaka/A2701/A270304/27092639/",
  },
  {
    icon: "🍜",
    name: "虵の目屋／すがり",
    label: "D5 京都午餐備案",
    description: "豬一整理券發完，河原町就近改虵の目屋，或往烏丸吃すがり。",
    url: "https://tabelog.com/kyoto/A2601/A260201/26035164/",
  },
];

const transportCards = [
  {
    icon: "💳",
    title: "ICOCA",
    date: "全程基礎卡",
    price: "先儲值 ¥5,000，途中再加值",
    detail: "此行用到的 JR、Metro、南海、阪神與阪急巴士皆可刷；每人一張，勝尾寺巴士上不能儲值。",
    url: "https://www.westjr.co.jp/global/en/howto/icoca/",
  },
  {
    icon: "🚇",
    title: "神戶與勝尾寺單次刷卡",
    date: "2/12、2/16",
    price: "ICOCA 最簡單",
    detail: "神戶去回跨城鐵路約 ¥1,310，北野 City Loop 一次 ¥300；勝尾寺交通約 ¥2,900，寺院門票另 ¥500。阪急巴士現行只收非現金支付。",
    url: "https://www.hankyubus.co.jp/news/2026101.html",
  },
  {
    icon: "🎫",
    title: "Osaka Amazing Pass",
    date: "2/14 使用",
    price: "1 日 ¥3,500",
    detail: "大阪城、空中庭園與市內交通仍可回本；空中庭園須在 15:00 前完成入場。",
    url: "https://osaka-amazing-pass.com/en/info.html",
  },
  {
    icon: "🚆",
    title: "市區／京都／機場單次付費",
    date: "2/11、2/13、2/15、2/17",
    price: "ICOCA／一般車票",
    detail: "京都只去一天；機場走大國町→難波→南海。空港急行現行 ¥970，Rapi:t 數位一般席 ¥1,410；地鐵另 ¥190。D1、D3 市區移動另計。",
    url: "https://www.westjr.co.jp/global/en/howto/icoca/",
  },
];

const todoItems: TodoItem[] = [
  {
    id: "hotel",
    when: "10/25 20:00 台灣",
    title: "確認新飯店的行李寄放與鍋具",
    detail: "確認訂房是 Apartment Hotel 11 Namba Minami 2（大國 1-2-22）、2/11–2/17 六晚；詢問提早抵達／退房後能否寄放行李，以及房內是否有爐具、平底鍋與料理用具。",
    calendar: {
      title: "確認住宿｜Namba Minami 2 行李寄放與料理設備",
      start: "20261025T200000",
      end: "20261025T203000",
      timeZone: "Asia/Taipei",
      details: "聯絡 Apartment Hotel 11 Namba Minami 2，核對大阪市浪速區大國1-2-22、2027/2/11–2/17六晚；確認提前抵達與退房後行李寄放、所訂房型的爐具／平底鍋／餐具。若無法寄放，備案為車站置物櫃。https://apt11.jp/en/stays/1ac071f8-2a1f-49c2-afff-388e26b0574c",
      location: "線上聯絡飯店",
    },
  },
  {
    id: "tonkatsu",
    when: "1/10 21:00 台灣",
    title: "搶 ふじ井 2/14 11:30",
    detail: "依現行規則為日本時間 22:00 開放次月座位；先複查二月月曆。",
    calendar: {
      title: "搶訂｜とんかつ ふじ井 2/14 11:30",
      start: "20270110T210000",
      end: "20270110T213000",
      timeZone: "Asia/Taipei",
      details: "日本時間22:00開搶。目標2/14 11:30，最晚12:15；若失敗改訂とんかつ中村。https://www.tablecheck.com/ja/shops/tonkatsu-fujii/reserve",
      location: "線上訂位",
    },
  },
  {
    id: "ichigyu",
    when: "11/13 09:00 台灣",
    title: "開始查一牛 2/13 19:00 訂位",
    detail: "官方未公布固定開放週期；先查正確分店，未開放就每兩週重查，最晚 2027/1 再電話確認。",
    calendar: {
      title: "開始查訂位｜板前焼肉一牛 難波 道頓堀店 離れ",
      start: "20261113T090000",
      end: "20261113T093000",
      timeZone: "Asia/Taipei",
      details: "預約2027/2/13 19:00日本時間。核對地址東心斎橋2-6-15、電話末四碼8855；若尚未開放，每兩週重查。備案依序為YP流、食道園宗右衛門町本店。https://booking.ebica.jp/webrsv/vacant/e014171301/32344?affiid=oa01&language=ja",
      location: "雌牛専門店 板前焼肉一牛 難波 道頓堀店 離れ",
    },
  },
  {
    id: "steakland",
    when: "11/12 20:00 台灣",
    title: "查 Steakland 神戶館 2/12 午餐訂位",
    detail: "目標 11:30 神戶牛排午餐 150g；確認是神戶館 6F、神戶牛餐供應與當日價格。未開放就每兩週重查。",
    calendar: {
      title: "查訂位｜Steakland 神戶館 2/12 神戶牛午餐",
      start: "20261112T200000",
      end: "20261112T203000",
      timeZone: "Asia/Taipei",
      details: "查 2027/2/12 11:30 Steakland 神戶館（神戶市中央區北長狹通1-9-17 三宮興業ビル6F）電話／EPARK 訂位。詢問『神戸牛ステーキランチ』150g 當日供應與價格；未開放就每兩週重查。https://steakland-kobe.jp/pages/22/",
      location: "Steakland 神戶館",
    },
  },
  {
    id: "chasen",
    when: "1/18 10:00 台灣",
    title: "電話保留日本製茶筅",
    detail: "丸久小山園指定久保駒吉・数穂・上・日本製；這是商品保留，茶房不可預約。",
    calendar: {
      title: "電話保留｜日本製・奈良高山茶筅",
      start: "20270118T100000",
      end: "20270118T102000",
      timeZone: "Asia/Taipei",
      details: "致電丸久小山園西洞院店，確認2/15取貨；核對日本製、奈良高山製、工藝師與型號。茶房不可預約。",
      location: "丸久小山園 西洞院店",
    },
  },
  {
    id: "harukas",
    when: "1/20 20:00 台灣",
    title: "購買 Harukas 300 傍晚票",
    detail: "目標 2/16 16:30；確認 2027 票價、營業與當日日落。",
    calendar: {
      title: "購票｜Harukas 300 2/16 16:30",
      start: "20270120T200000",
      end: "20270120T203000",
      timeZone: "Asia/Taipei",
      details: "購買2027/2/16 16:30左右入場票；複查票價、日落與臨時維護。https://www.abenoharukas-300.jp/observatory/information.html",
      location: "線上購票",
    },
  },
  {
    id: "hours",
    when: "1/28 20:00 台灣",
    title: "複查所有 2027/2 營業日",
    detail: "加查 Steakland 神戶牛供應、神戶往返車次、勝尾寺 30 號巴士班次與無現金付款；雪天留意道路狀況。",
    calendar: {
      title: "複查｜大阪神戶京都餐廳與交通班次",
      start: "20270128T200000",
      end: "20270128T210000",
      timeZone: "Asia/Taipei",
      details: "逐一複查2/11大興壽司、木津早餐、京都here與八十八、豬一整理券、丸久茶筅庫存、Harukas與Steakland神戶牛供應。查2/12神戶阪神／JR與City Loop班次、2/16勝尾寺30號巴士去回班次、無現金付款及雪天道路狀況。https://www.hankyubus.co.jp/news/2026101.html",
      location: "線上確認",
    },
  },
  {
    id: "passes",
    when: "1/25 20:30 台灣",
    title: "購買大阪周遊卡並重算交通",
    detail: "只預定 2/14 使用；依當時票價重算，大國町出發與返回都算入；其他天以 ICOCA 單次刷。",
    calendar: {
      title: "重算並購買｜大阪周遊卡 2/14",
      start: "20270125T203000",
      end: "20270125T210000",
      timeZone: "Asia/Taipei",
      details: "核對2027/2/14大阪城、梅田空中庭園及大阪Metro使用規則與票價；從大國町出發、返回都納入比較。若仍回本再買一日券；其餘日期用ICOCA。https://osaka-amazing-pass.com/en/info.html",
      location: "線上確認",
    },
  },
  {
    id: "inoichi",
    when: "2/15 10:15 日本",
    title: "到麺屋 猪一取午餐整理券",
    detail: "10:30 發券、全員一起到；here 或八十八延誤時，優先保住整理券。",
    calendar: {
      title: "當日取號｜麺屋 猪一 午餐整理券",
      start: "20270215T101500",
      end: "20270215T104500",
      timeZone: "Asia/Tokyo",
      details: "10:30發整理券，不能提前預約。全員一起到並依券面時間準時返回；券面時間不代表立即入座。https://menyainoichi.net/news/663335b9c7a87201ab8228cf",
      location: "麺屋 猪一 京都",
    },
  },
  {
    id: "finalcheck",
    when: "2/8 20:00 台灣",
    title: "最終確認訂位、備案與離線地址",
    detail: "取消重複訂位，儲存一牛／豬排／Steakland 確認信、勝尾寺去回巴士時刻與離線地圖，先加值 ICOCA。",
    calendar: {
      title: "最終確認｜大阪神戶京都訂位與備案",
      start: "20270208T200000",
      end: "20270208T210000",
      timeZone: "Asia/Taipei",
      details: "確認板前焼肉一牛、ふじ井、Steakland神戶館或備案；取消重複訂位，存離線地址與勝尾寺30號巴士去回時刻，先加值ICOCA（巴士上不能加值）。",
      location: "行前檢查",
    },
  },
  {
    id: "flight",
    when: "2/8 21:00 台灣",
    title: "確認 JX820／JX821",
    detail: "依電子機票確認班機時間、行李與 KIX 報到櫃檯；重查南海／地鐵票價、班次與 Rapi:t 數位票。回程自大國町出發至少預留 T−4h30。",
    calendar: {
      title: "確認航班｜JX820 去程與 JX821 回程",
      start: "20270208T210000",
      end: "20270208T213000",
      timeZone: "Asia/Taipei",
      details: "依電子機票核對2027/2/11 JX820與2/17 JX821的起降時間、行李額度及關西機場航廈／報到櫃檯。回程從大國町住宿至少於起飛前4小時30分出發，目標提前3小時抵達KIX；複查南海與地鐵票價、班次及Rapi:t數位票。https://www.nankai.co.jp/en_railway/ticket/rapit https://www.starlux-airlines.com/zh-TW/timetable",
      location: "線上確認",
    },
  },
];

const todoDisplayOrder = ["hotel", "steakland", "ichigyu", "tonkatsu", "chasen", "harukas", "passes", "hours", "finalcheck", "flight", "inoichi"];
const orderedTodoItems = [...todoItems].sort((a, b) => todoDisplayOrder.indexOf(a.id) - todoDisplayOrder.indexOf(b.id));

function mapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function googleCalendarUrl(event: CalendarEvent) {
  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${event.start}/${event.end}`,
    ctz: event.timeZone,
    details: event.details,
    location: event.location ?? "",
  });
  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}

function ExternalButton({ href, children, subtle = false }: { href: string; children: React.ReactNode; subtle?: boolean }) {
  return (
    <a className={`action-button${subtle ? " subtle" : ""}`} href={href} target="_blank" rel="noreferrer">
      {children}<span aria-hidden="true">↗</span>
    </a>
  );
}

export default function Home() {
  const [activeDayId, setActiveDayId] = useState("d1");
  const [activeCategory, setActiveCategory] = useState<"all" | Category>("all");
  const [search, setSearch] = useState("");
  const [checkedTodos, setCheckedTodos] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem("osaka-trip-todos");
        if (saved) setCheckedTodos(JSON.parse(saved));
        const savedDay = window.localStorage.getItem("osaka-trip-active-day");
        if (savedDay && tripDays.some((day) => day.id === savedDay)) setActiveDayId(savedDay);
      } catch {
        // Device-local convenience only; the site still works without storage.
      } finally {
        setStorageReady(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem("osaka-trip-active-day", activeDayId);
    } catch {
      // Ignore unavailable browser storage.
    }
  }, [activeDayId, storageReady]);

  useEffect(() => {
    if (!storageReady) return;
    try {
      window.localStorage.setItem("osaka-trip-todos", JSON.stringify(checkedTodos));
    } catch {
      // Ignore unavailable browser storage.
    }
  }, [checkedTodos, storageReady]);

  const activeDay = tripDays.find((day) => day.id === activeDayId) ?? tripDays[0];
  const visibleStops = activeDay.stops.filter((stop) => activeCategory === "all" || stop.category === activeCategory);

  const searchResults = useMemo(() => {
    const keyword = search.trim().toLocaleLowerCase("zh-Hant");
    if (!keyword) return [];
    const dayResults = tripDays.flatMap((day) =>
      day.stops
        .filter((stop) => `${stop.title} ${stop.description} ${stop.route ?? ""} ${(stop.backups ?? []).map((item) => item.name).join(" ")}`.toLocaleLowerCase("zh-Hant").includes(keyword))
        .map((stop) => ({ key: `${day.id}-${stop.time}-${stop.title}`, icon: stop.icon, title: stop.title, subtitle: `${day.date}（${day.weekday}）・${day.city}`, dayId: day.id, target: "day-planner" }))
    );
    const foodResults = foodSpots
      .filter((spot) => `${spot.name} ${spot.kind} ${spot.rank}`.toLocaleLowerCase("zh-Hant").includes(keyword))
      .map((spot) => ({ key: `food-${spot.name}`, icon: spot.icon, title: spot.name, subtitle: `${spot.kind}・${spot.date}`, target: "food" }));
    const passResults = transportCards
      .filter((pass) => `${pass.title} ${pass.detail}`.toLocaleLowerCase("zh-Hant").includes(keyword))
      .map((pass) => ({ key: `pass-${pass.title}`, icon: pass.icon, title: pass.title, subtitle: `${pass.date}・${pass.price}`, target: "transport" }));
    const todoResults = orderedTodoItems
      .filter((item) => `${item.title} ${item.detail}`.toLocaleLowerCase("zh-Hant").includes(keyword))
      .map((item) => ({ key: `todo-${item.id}`, icon: "✓", title: item.title, subtitle: item.when, target: "todo" }));
    return [...dayResults, ...foodResults, ...passResults, ...todoResults].slice(0, 12);
  }, [search]);

  function selectSearchResult(result: { dayId?: string; target: string }) {
    if (result.dayId) {
      setActiveDayId(result.dayId);
      setActiveCategory("all");
    }
    setSearch("");
    window.setTimeout(() => document.getElementById(result.target)?.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
  }

  async function copyChasenPhrase() {
    const text = "奈良・高山製の国産茶筌を一つ探しています。久保駒吉作の数穂・上は店頭在庫がありますか。2月15日まで取り置きできますか？";
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  const completedCount = todoItems.filter((item) => checkedTodos[item.id]).length;

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="回到網站頂端">
          <span className="brand-mark" aria-hidden="true">旅</span>
          <span><strong>OSAKA 2027</strong><small>大阪・神戶・京都自由行</small></span>
        </a>
        <nav className="desktop-nav" aria-label="主要導覽">
          <a href="#day-planner">每日行程</a>
          <a href="#food">美食</a>
          <a href="#transport">交通</a>
          <a href="#chasen">茶筅</a>
          <a href="#todo">待辦</a>
        </nav>
        <div className="search-wrap">
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <span className="sr-only">搜尋行程</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="搜尋景點、餐廳、票券" />
          </label>
          {search.trim() && (
            <div className="search-results" role="listbox" aria-label="搜尋結果">
              {searchResults.length > 0 ? searchResults.map((result) => (
                <button key={result.key} type="button" onClick={() => selectSearchResult(result)}>
                  <span className="search-result-icon" aria-hidden="true">{result.icon}</span>
                  <span><strong>{result.title}</strong><small>{result.subtitle}</small></span>
                  <span aria-hidden="true">→</span>
                </button>
              )) : <p>找不到相符項目，試試「燒肉」或「京都」。</p>}
            </div>
          )}
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span>7 DAYS</span> 2027.02.11 — 02.17</div>
          <h1>大阪的熱鬧，<br /><em>神戶的海風與京都的靜。</em></h1>
          <p className="hero-lead">一份可直接照走的手機旅程：2/12 到神戶吃神戶牛、2/16 上勝尾寺；每天可查搭車步驟、餐廳備案與地圖，也能加入 Google 行事曆。</p>
          <div className="hero-actions">
            <a className="primary-cta" href="#day-planner"><span aria-hidden="true">🗓️</span> 開始看行程</a>
            <a className="secondary-cta" href="#todo"><span aria-hidden="true">✓</span> 查看預約待辦</a>
          </div>
          <div className="hero-notes">
            <span><i aria-hidden="true">✈️</i> 星宇直飛</span>
            <span><i aria-hidden="true">🏨</i> 大國町 6 晚</span>
            <span><i aria-hidden="true">🚆</i> 神戶・勝尾寺・京都</span>
            <span><i aria-hidden="true">◷</i> 主要交通更新 2026/10/18</span>
          </div>
        </div>

        <aside className="trip-ticket" aria-label="航班與住宿摘要">
          <div className="ticket-top">
            <span className="ticket-label">TRIP PASS</span>
            <span className="ticket-code">KIX · 0211</span>
          </div>
          <div className="flight-line">
            <div><strong>JX820</strong><span>TPE</span><small>2/11 · 時間依電子機票</small></div>
            <div className="flight-path"><span aria-hidden="true">✈</span></div>
            <div className="align-right"><strong>KIX</strong><span>T1</span><small>抵達後預留 90 分鐘</small></div>
          </div>
          <div className="ticket-dash" />
          <div className="ticket-info">
            <div><span>返程</span><strong>2/17 · JX821</strong><small>起飛前 3 小時抵達 KIX</small></div>
            <div><span>住宿</span><strong>大國町 · 6 晚</strong><small>Namba Minami 2・簡易廚房・洗衣機</small></div>
          </div>
          <div className="hotel-alert"><span aria-hidden="true">🔔</span><p><strong>入住前先確認</strong>16:00 前能否寄放行李，以及所訂房型的爐具與平底鍋。</p></div>
        </aside>
      </section>

      <section className="quick-stats" aria-label="旅程摘要">
        <div><span className="stat-icon" aria-hidden="true">🗓️</span><strong>7 天 6 夜</strong><small>大阪 4 日 · 神戶 1 日 · 京都 1 日</small></div>
        <div><span className="stat-icon" aria-hidden="true">🐟</span><strong>木津早餐</strong><small>4 間候選 · 現場切換</small></div>
        <div><span className="stat-icon" aria-hidden="true">🎫</span><strong>約 ¥12.3K</strong><small>每人交通與 Pass 概算</small></div>
        <div><span className="stat-icon" aria-hidden="true">🍵</span><strong>日本製茶筅</strong><small>2/15 京都完成購買</small></div>
      </section>

      <section className="section day-section" id="day-planner">
        <div className="section-heading">
          <div><span className="section-kicker">DAILY ROUTE</span><h2>每天怎麼走</h2></div>
          <p>先選日期，再用圖示只看景點、美食或交通。每站的地圖會在新頁開啟。</p>
        </div>

        <div className="day-tabs" role="tablist" aria-label="選擇旅行日期">
          {tripDays.map((day) => (
            <button
              key={day.id}
              type="button"
              role="tab"
              aria-selected={activeDayId === day.id}
              className={activeDayId === day.id ? "active" : ""}
              onClick={() => { setActiveDayId(day.id); setActiveCategory("all"); }}
              style={{ "--day-color": day.color } as React.CSSProperties}
            >
              <small>DAY {day.id.slice(1)}</small>
              <strong>{day.date}</strong>
              <span>週{day.weekday} · {day.city}</span>
            </button>
          ))}
        </div>

        <article className="day-board" style={{ "--day-color": activeDay.color } as React.CSSProperties}>
          <div className="day-board-header">
            <img
              key={activeDay.id}
              className="day-board-backdrop"
              src={activeDay.backdrop}
              alt=""
              aria-hidden="true"
              width={1600}
              height={900}
              decoding="async"
              fetchPriority="high"
            />
            <div>
              <span className="day-number">DAY {activeDay.id.slice(1)}</span>
              <h3>{activeDay.title}</h3>
              <p>{activeDay.summary}</p>
            </div>
            <div className="day-board-tools">
              <div className="ticket-pill"><span aria-hidden="true">🎫</span><span><small>當日票券</small><strong>{activeDay.ticket}</strong></span></div>
              <a className="calendar-button" href={googleCalendarUrl(activeDay.calendar)} target="_blank" rel="noreferrer">
                <span aria-hidden="true">＋</span> 加入 Google 行事曆
              </a>
            </div>
          </div>

          <div className="category-filters" aria-label="篩選當日行程">
            {categories.map((category) => (
              <button
                type="button"
                key={category.id}
                aria-pressed={activeCategory === category.id}
                className={activeCategory === category.id ? "active" : ""}
                onClick={() => setActiveCategory(category.id)}
              ><span aria-hidden="true">{category.icon}</span>{category.label}</button>
            ))}
          </div>

          <div className="timeline">
            {visibleStops.length > 0 ? visibleStops.map((stop, index) => (
              <article className="timeline-item" key={`${stop.time}-${stop.title}`}>
                <time>{stop.time}</time>
                <div className="timeline-marker"><span aria-hidden="true">{stop.icon}</span></div>
                <div className="stop-card">
                  <div className="stop-topline">
                    <div className="stop-heading">
                      <img
                        className="stop-thumbnail"
                        src={stopThumbnailByTitle[stop.title] ?? activeDay.backdrop}
                        alt=""
                        aria-hidden="true"
                        width={480}
                        height={320}
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="stop-heading-copy"><span className={`category-tag ${stop.category}`}>{categories.find((item) => item.id === stop.category)?.label}</span><h4>{stop.title}</h4></div>
                    </div>
                    <span className="stop-count">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <p>{stop.description}</p>
                  <div className="stop-meta">
                    {stop.route && <span><i aria-hidden="true">→</i>{stop.route}</span>}
                    {stop.fare && <span><i aria-hidden="true">¥</i>{stop.fare}</span>}
                    {stop.ticket && <span><i aria-hidden="true">票</i>{stop.ticket}</span>}
                  </div>
                  {stop.steps && stop.steps.length > 0 && (
                    <section className="stop-directions" aria-label="搭乘步驟">
                      <strong>搭乘步驟</strong>
                      <ol>
                        {stop.steps.map((step, stepIndex) => <li key={`${stepIndex}-${step}`}>{step}</li>)}
                      </ol>
                    </section>
                  )}
                  {stop.fareOptions && (
                    <div className="airport-fare-guide">
                      <div className="airport-fare-heading"><strong>南海票種速選</strong><span>現行成人單程 · 地鐵另 ¥190</span></div>
                      <ul>
                        {stop.fareOptions.map((option) => (
                          <li key={option.name}>
                            <a href={option.url} target="_blank" rel="noreferrer">
                              <span className="airport-fare-name">{option.name}</span>
                              <strong className="airport-fare-price">{option.fare}</strong>
                              <small>{option.detail}</small>
                              <span className="airport-fare-arrow" aria-hidden="true">↗</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {stop.note && <div className="inline-note"><span aria-hidden="true">!</span>{stop.note}</div>}
                  {stop.backups && stop.backups.length > 0 && (
                    <div className="stop-backups">
                      <strong><span aria-hidden="true">↺</span> 現場備案</strong>
                      <div>
                        {stop.backups.map((backup) => backup.url ? (
                          <a href={backup.url} target="_blank" rel="noreferrer" key={backup.name}>
                            <b>{backup.name}</b><small>{backup.detail}</small><span aria-hidden="true">↗</span>
                          </a>
                        ) : (
                          <span key={backup.name}><b>{backup.name}</b><small>{backup.detail}</small></span>
                        ))}
                      </div>
                    </div>
                  )}
                  {(stop.mapQuery || stop.official) && <div className="stop-actions">
                    {stop.mapQuery && <ExternalButton href={mapsUrl(stop.mapQuery)}>📍 開啟地圖</ExternalButton>}
                    {stop.official && <ExternalButton href={stop.official} subtle>官方／店家資訊</ExternalButton>}
                  </div>}
                </div>
              </article>
            )) : <div className="empty-filter">這一天沒有此類項目，請切換其他圖示。</div>}
          </div>
        </article>
      </section>

      <section className="section food-section" id="food">
        <div className="section-heading light">
          <div><span className="section-kicker">FOOD PLAN</span><h2>指定餐廳與在地高評美食</h2></div>
          <p>評分為 2026/8/14 Tabelog 快照；指定店與高評店分開標示，2027/1 再確認營業。</p>
        </div>
        <div className="food-grid">
          {foodSpots.map((spot) => (
            <article className="food-card" key={spot.name}>
              <div className="food-card-top"><span className="food-icon" aria-hidden="true">{spot.icon}</span><span className="food-kind">{spot.kind}</span>{spot.score && <span className="score"><b>{spot.score}</b><small>Tabelog</small></span>}</div>
              <h3>{spot.name}</h3>
              <p className="rank-line">★ {spot.rank}</p>
              <dl>
                <div><dt>安排</dt><dd>{spot.date}</dd></div>
                <div><dt>預算</dt><dd>{spot.budget}</dd></div>
                <div><dt>付款</dt><dd>{spot.payment}</dd></div>
                <div><dt>預約</dt><dd>{spot.booking}</dd></div>
                <div><dt>備案</dt><dd>{spot.backup}</dd></div>
              </dl>
              <div className="food-actions"><ExternalButton href={mapsUrl(spot.mapQuery)}>📍 地圖</ExternalButton><ExternalButton href={spot.url} subtle>店家資訊</ExternalButton></div>
            </article>
          ))}
        </div>
        <div className="alternative-strip">
          <div className="alternative-heading"><span aria-hidden="true">↺</span><div><strong>訂不到或想換預算</strong><small>不必重排行程的備案</small></div></div>
          {alternatives.map((item) => (
            <a key={item.name} href={item.url} target="_blank" rel="noreferrer">
              <span aria-hidden="true">{item.icon}</span><div><small>{item.label}</small><strong>{item.name}</strong><p>{item.description}</p></div><b aria-hidden="true">↗</b>
            </a>
          ))}
        </div>
      </section>

      <section className="section wagyu-section market-section" id="kizu">
        <div className="section-heading">
          <div><span className="section-kicker">MARKET BREAKFAST</span><h2>木津市場早餐，四間現場切換</h2></div>
          <p>07:45 先看魚市食堂人龍，太長就立即切換，不把早晨耗在排隊。</p>
        </div>
        <div className="wagyu-layout">
          <article className="wagyu-primary">
            <div className="wagyu-label"><span aria-hidden="true">🐟</span><small>第一選擇 · 2/13 07:45</small></div>
            <h3>木津 魚市食堂</h3>
            <p>市場內高評海鮮丼主選，12 席且不可預約。週六可能很快形成長隊，因此只把它當第一選擇，不把它當唯一選擇。</p>
            <ul>
              <li><span>到場</span><strong>07:45 前</strong></li>
              <li><span>付款</span><strong>只收現金</strong></li>
              <li><span>原則</span><strong>人龍太長立刻換店</strong></li>
            </ul>
            <div className="wagyu-actions"><ExternalButton href={mapsUrl("木津 魚市食堂 大阪")}>📍 店舖地圖</ExternalButton><ExternalButton href="https://kizu-ichiba.com/restaurant/" subtle>市場餐飲清單</ExternalButton></div>
          </article>
          <article className="wagyu-checklist">
            <span className="section-kicker">BACKUP ORDER</span>
            <h3>早餐候選順序</h3>
            <ol>
              <li><b>01</b><span><strong>魚市食堂：</strong>海鮮丼首選，07:45 前看人龍。</span></li>
              <li><b>02</b><span><strong>川上商店：</strong>炭火鰻魚，可先電話詢問訂位。</span></li>
              <li><b>03</b><span><strong>まるよし：</strong>壽司、海鮮丼與鰻魚都有。</span></li>
              <li><b>04</b><span><strong>かなえ寿司：</strong>能先預約，是最穩保險。</span></li>
            </ol>
          </article>
        </div>
        <div className="wagyu-backup"><span aria-hidden="true">💴</span><p><strong>市場早餐請帶現金：</strong>2027 市場休市曆尚未發布；於 2027/1 再確認 2/13 週六各店營業與是否接受預約。</p><ExternalButton href="https://kizu-ichiba.com/restaurant/" subtle>查看官方清單</ExternalButton></div>
      </section>

      <section className="section transport-section" id="transport">
        <div className="section-heading">
          <div><span className="section-kicker">SMART FARES</span><h2>這樣買票最省</h2></div>
          <p>不堆疊大範圍周遊券；每張票只放在真正能回本的那一天。</p>
        </div>
        <div className="transport-layout">
          <div className="pass-grid">
            {transportCards.map((pass) => (
              <a href={pass.url} target="_blank" rel="noreferrer" className="pass-card" key={pass.title}>
                <span className="pass-icon" aria-hidden="true">{pass.icon}</span>
                <div><small>{pass.date}</small><h3>{pass.title}</h3><strong>{pass.price}</strong><p>{pass.detail}</p></div>
                <span className="external-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          <aside className="cost-card">
            <span className="cost-label">PER PERSON</span>
            <h3>交通＋Pass 概算</h3>
            <div className="cost-total"><small>約</small><strong>¥12,300</strong><span>— 13,500</span></div>
            <div className="cost-bars" aria-label="費用組成示意">
              <span style={{ width: "31%" }} title="大阪周遊卡與市區交通" />
              <span style={{ width: "37%" }} title="神戶與勝尾寺交通" />
              <span style={{ width: "13%" }} title="京都往返" />
              <span style={{ width: "19%" }} title="機場往返" />
            </div>
            <ul><li><i className="c1" />大阪周遊卡 ¥3,500＋D1 市區約 ¥380</li><li><i className="c2" />神戶含北野巴士 ¥1,610＋勝尾寺交通 ¥2,900</li><li><i className="c3" />京都去回程約 ¥1,610</li><li><i className="c4" />機場去回程約 ¥2,320</li></ul>
            <p className="cash-note"><span aria-hidden="true">💴</span>現行成人票價估算；上限預留 D3 彈性市區交通。勝尾寺門票 ¥500、神戶港塔登塔 ¥1,000、餐費及計程車未列入。2027 車資與班次出發前重查。</p>
          </aside>
        </div>
      </section>

      <section className="section chasen-section" id="chasen">
        <div className="chasen-visual" aria-hidden="true"><span className="tea-ring ring-one" /><span className="tea-ring ring-two" /><span className="whisk-icon">茶<br />筅</span><small>TAKAYAMA · NARA</small></div>
        <div className="chasen-copy">
          <span className="section-kicker">MADE IN JAPAN</span>
          <h2>要買的是奈良高山製，<br />不是只在日本販售。</h2>
          <p>2/15 到丸久小山園西洞院店領取預留品。盒底須同時確認「日本製」「奈良高山」及工藝師姓名。</p>
          <div className="product-card">
            <div className="product-title"><span aria-hidden="true">🍵</span><div><small>主選規格</small><strong>久保駒吉・数穂・上</strong></div><b>約 ¥5,830</b></div>
            <ul><li><span>✓</span>初學日常薄茶實用</li><li><span>✓</span>日本傳統工藝士製</li><li><span>✓</span>同店元庵可喝抹茶</li></ul>
            <p className="stock-warning"><span aria-hidden="true">!</span><strong>目前官網顯示售罄：</strong>店頭庫存可能不同，只有電話確認保留後才能視為買得到；不要誤買韓國製「並」¥3,080。</p>
            <div className="product-actions"><ExternalButton href={mapsUrl("丸久小山園 西洞院店 元庵")}>📍 店舖地圖</ExternalButton><ExternalButton href="https://www.marukyu-koyamaen.co.jp/english/catalog/Simple_English_Catalog_for_Eng_HP_2026.01.01.pdf" subtle>官方型錄</ExternalButton></div>
          </div>
          <div className="japanese-phrase">
            <div><span>店頭日文</span><button type="button" onClick={copyChasenPhrase}>{copied ? "已複製 ✓" : "複製文字"}</button></div>
            <p lang="ja">奈良・高山製の国産茶筌を一つ探しています。久保駒吉作の数穂・上は店頭在庫がありますか。2月15日まで取り置きできますか？</p>
          </div>
          <div className="backup-line"><span aria-hidden="true">↺</span><p><strong>缺貨備案：</strong>京都一保堂「高山茶筌 80 本立」，同樣標示日本奈良製，現行約 ¥6,600。</p><ExternalButton href="https://www.ippodo-tea.co.jp/products/utensils901008" subtle>查看備案</ExternalButton></div>
          <div className="backup-line last-resort"><span aria-hidden="true">C</span><p><strong>最後備案：</strong>兩間京都店都無貨，才另排半天到奈良高山「竹茗堂左文」，出發前先電話確認。</p><ExternalButton href="https://chasen.jp/store" subtle>產地店舖</ExternalButton></div>
          <div className="closure-warning"><span aria-hidden="true">⚠️</span><p><strong>不可拖到最後兩天：</strong>2/16 是第三個星期二、2/17 是星期三，丸久小山園兩天皆休。</p></div>
        </div>
      </section>

      <section className="section todo-section" id="todo">
        <div className="section-heading">
          <div><span className="section-kicker">BOOKING CHECKLIST</span><h2>出發前待辦</h2></div>
          <div className="todo-progress"><span><b>{completedCount}</b> / {todoItems.length} 完成</span><div><i style={{ width: `${(completedCount / todoItems.length) * 100}%` }} /></div></div>
        </div>
        <p className="calendar-explainer"><span aria-hidden="true">📅</span>「加入 Google 行事曆」會開啟預填事件，由你選擇自己的 Google 帳號儲存；網站不會取得或讀取行事曆權限。</p>
        <div className="todo-grid">
          {orderedTodoItems.map((item) => (
            <article className={`todo-card${checkedTodos[item.id] ? " checked" : ""}`} key={item.id}>
              <label className="todo-check-row">
                <input type="checkbox" checked={Boolean(checkedTodos[item.id])} onChange={(event) => setCheckedTodos((current) => ({ ...current, [item.id]: event.target.checked }))} />
                <span className="custom-check" aria-hidden="true">✓</span>
                <span className="todo-time">{item.when}</span>
                <span className="todo-copy"><strong>{item.title}</strong><small>{item.detail}</small></span>
              </label>
              {item.calendar && (
                <a className="todo-calendar" href={googleCalendarUrl(item.calendar)} target="_blank" rel="noreferrer">
                  <span aria-hidden="true">＋</span> 加入 Google 行事曆
                </a>
              )}
            </article>
          ))}
        </div>
        <p className="storage-note"><span aria-hidden="true">☁️</span>勾選進度只儲存在目前裝置；行事曆事件則由 Google 在你按下儲存後管理。</p>
      </section>

      <section className="hotel-section" id="hotel">
        <div><span className="section-kicker">NEW STAY BASE</span><h2>六晚改住大國町，<br />不必搬行李。</h2></div>
        <div className="hotel-verdict">
          <div className="hotel-score"><strong>3</strong><span>分鐘左右<br />到大國町站</span></div>
          <div><h3>Apartment Hotel 11 Namba Minami 2</h3><p>大阪市浪速區大國 1-2-22；2/11 入住、2/17 退房。御堂筋線直達梅田與天王寺，木津市場與超市也較近。</p><div className="pros"><span>✓ 六晚不換房</span><span>✓ 簡易廚房</span><span>✓ 洗衣機</span></div></div>
        </div>
        <div className="hotel-caveat"><span aria-hidden="true">🧳</span><div><strong>自助入住與自炊提醒</strong><p>官方入住 16:00、退房 10:00；提前／退房後寄放行李與所訂房型的爐具、平底鍋都要先確認。機場需轉地鐵或搭短程計程車，並非南海直達飯店。</p></div></div>
        <div className="hotel-actions"><ExternalButton href={mapsUrl("Apartment Hotel 11 Namba Minami 2 Osaka")}>📍 住宿地圖</ExternalButton><ExternalButton href="https://apt11.jp/en/stays/1ac071f8-2a1f-49c2-afff-388e26b0574c" subtle>飯店官方資訊</ExternalButton></div>
      </section>

      <footer>
        <div className="footer-brand"><span className="brand-mark" aria-hidden="true">旅</span><div><strong>OSAKA 2027</strong><small>大阪・神戶・京都 7 天 6 夜</small></div></div>
        <p>神戶與勝尾寺交通核對至 2026/10/18；其餘住宿與交通為 2026/10/16，餐廳評分與部分營業資訊仍為 2026/8/14 快照。2027 年 1 月請再次核對臨休、訂位、票價與班次。</p>
        <a href="#top">回到頂端 ↑</a>
      </footer>

      <nav className="mobile-nav" aria-label="手機快速導覽">
        <a href="#day-planner"><span aria-hidden="true">🗓️</span>行程</a>
        <a href="#food"><span aria-hidden="true">🍜</span>美食</a>
        <a href="#transport"><span aria-hidden="true">🎫</span>交通</a>
        <a href="#chasen"><span aria-hidden="true">🍵</span>茶筅</a>
        <a href="#todo"><span aria-hidden="true">✓</span>待辦</a>
      </nav>
    </main>
  );
}
