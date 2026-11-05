export type CalendarEvent = {
  title: string;
  start: string;
  end: string;
  timeZone: "Asia/Taipei" | "Asia/Tokyo";
  details: string;
  location?: string;
};

type TodoItem = {
  id: string;
  when: string;
  title: string;
  detail: string;
  calendar: CalendarEvent;
};

export const todoItems: TodoItem[] = [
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
    detail: "複查大阪巧克力店與京都 YUGEN 的臨休公告，也確認 Steakland 神戶牛供應、神戶往返車次與勝尾寺 30 號巴士。",
    calendar: {
      title: "複查｜大阪神戶京都餐廳與交通班次",
      start: "20270128T200000",
      end: "20270128T210000",
      timeZone: "Asia/Taipei",
      details: "逐一複查2/11大興壽司、木津早餐、2/13 MELT與Ek Chuah、HEP FIVE休館日、京都here與八十八、豬一整理券、丸久茶筅庫存、YUGEN、Harukas與Steakland神戶牛供應。查2/12神戶阪神／JR與City Loop班次、2/16勝尾寺30號巴士去回班次、無現金付款及雪天道路狀況。https://www.hankyubus.co.jp/news/2026101.html",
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
