// AVISION HOME REALTY INC. — Brokerage Marketing & Design System (Emily-Style Layout + Official Avision Designs)
const OFFICE = {
  company: "AVISION HOME REALTY INC.",
  sub: "Brokerage",
  tel: "905-531-3388",
  officeTel: "(905) 513-0808",
  fax: "(905) 513-0608",
  address: "1A-7100 Warden Ave, Markham, ON L3R 8B5",
  addressUpper: "7100 WARDEN AVE #1A\nMARKHAM, Ontario L3R8B5",
  disclaimer: "Not Intend to Solicit Properties Currently for Sale or Buyers Under Contract."
};

// Official Avision Color Palette (from avision color code-RGB-CMYK.txt)
const COLORWAYS = {
  blue: {
    name: "Navy Blue",
    label: "官方深海蓝 (#112041)",
    primary: "#112041",
    secondary: "#939FB1",
    textOnPrimary: "#ffffff",
    ink: "#323232"
  },
  white: {
    name: "Pure White",
    label: "官方纯净白 (#ffffff)",
    primary: "#ffffff",
    secondary: "#7B838F",
    textOnPrimary: "#112041",
    ink: "#323232"
  },
  green: {
    name: "Charcoal Green",
    label: "官方高级灰绿 (#323a38)",
    primary: "#323a38",
    secondary: "#989C9B",
    textOnPrimary: "#ffffff",
    ink: "#323232"
  },
  darkGreen: {
    name: "Dark Green",
    label: "官方墨玉绿 (#0A1E1A)",
    primary: "#0A1E1A",
    secondary: "#415A55",
    textOnPrimary: "#ffffff",
    ink: "#323232"
  }
};

const MKT_GROUPS = [
  {
    id: "social",
    label: "📱 社媒推广",
    items: [
      { id: "posters", label: "✨ 房源社媒" },
      { id: "weekly", label: "📋 周选合集" },
      { id: "holiday", label: "🎉 节日 / 干货" },
      { id: "precon", label: "🏢 楼花推广" }
    ]
  },
  {
    id: "print",
    label: "🖨️ 印刷与演示",
    items: [
      { id: "ppt", label: "📊 Listing PPT" },
      { id: "brochure", label: "🏡 Open House 册" },
      { id: "farming", label: "📬 Farming 传单" },
      { id: "report", label: "📈 卖家战报" },
      { id: "recruiting", label: "🤝 招募与公司简介" }
    ]
  },
  {
    id: "brand",
    label: "💎 品牌与素材",
    items: [
      { id: "cards", label: "🪪 个人品牌 & 名片" },
      { id: "signs", label: "🪧 路牌 & 现场物料" },
      { id: "package", label: "📦 经纪人物料包 PDF" },
      { id: "vault", label: "🎨 官方原版设计库" },
      { id: "saved", label: "📁 已存素材" }
    ]
  }
];

const LISTING_STATUSES = [
  "即将上市",
  "COMING SOON",
  "JUST LISTED",
  "FOR SALE",
  "OPEN HOUSE",
  "PRICE REDUCED",
  "ASSIGNMENT SALE",
  "FOR LEASE",
  "SOLD CONDITIONAL",
  "SOLD FIRM",
  "SOLD",
  "SOLD OVER ASKING",
  "LEASED CONDITIONAL",
  "LEASED",
  "SUSPENDED",
  "TERMINATED",
  "EXPIRED"
];

const OFFICIAL_ASSETS = [
  { category: "logo", filename: "avision_logo_transparent.png", url: "../design_assets/logo/avision_logo_transparent.png" },
  { category: "business_card", filename: "name_card_01.jpg", url: "../design_assets/business_card/name_card_01.jpg" },
  { category: "business_card", filename: "name_card_02.jpg", url: "../design_assets/business_card/name_card_02.jpg" },
  { category: "business_card", filename: "name_card_03.jpg", url: "../design_assets/business_card/name_card_03.jpg" },
  { category: "business_card", filename: "name_card_04.jpg", url: "../design_assets/business_card/name_card_04.jpg" },
  { category: "for_sale_sign", filename: "for_sale_sign_01.jpg", url: "../design_assets/for_sale_sign/for_sale_sign_01.jpg" },
  { category: "for_sale_sign", filename: "for_sale_sign_02.jpg", url: "../design_assets/for_sale_sign/for_sale_sign_02.jpg" },
  { category: "for_sale_sign", filename: "for_sale_sign_03.jpg", url: "../design_assets/for_sale_sign/for_sale_sign_03.jpg" },
  { category: "for_sale_sign", filename: "for_sale_sign_04.jpg", url: "../design_assets/for_sale_sign/for_sale_sign_04.jpg" },
  { category: "oh_a_frame", filename: "oh_a_frame_01.jpg", url: "../design_assets/oh_a_frame/oh_a_frame_01.jpg" },
  { category: "oh_a_frame", filename: "oh_a_frame_02.jpg", url: "../design_assets/oh_a_frame/oh_a_frame_02.jpg" },
  { category: "oh_lawn", filename: "openhouse_lawn_01.jpg", url: "../design_assets/oh_lawn/openhouse_lawn_01.jpg" },
  { category: "rider", filename: "rider_01.jpg", url: "../design_assets/rider/rider_01.jpg" },
  { category: "rider", filename: "rider_open_house.jpg", url: "../design_assets/rider/rider_open_house.jpg" },
  { category: "rider", filename: "rider_coming_soon.jpg", url: "../design_assets/rider/rider_coming_soon.jpg" },
  { category: "rider", filename: "rider_sold_firm.jpg", url: "../design_assets/rider/rider_sold_firm.jpg" },
  { category: "rider", filename: "rider_sold_over_asking.jpg", url: "../design_assets/rider/rider_sold_over_asking.jpg" },
  { category: "rider", filename: "open_house_rider_01.jpg", url: "../design_assets/rider/open_house_rider_01.jpg" },
  { category: "rider", filename: "open_house_rider_02.jpg", url: "../design_assets/rider/open_house_rider_02.jpg" },
  { category: "rider", filename: "open_house_rider_03.jpg", url: "../design_assets/rider/open_house_rider_03.jpg" },
  { category: "wechat", filename: "wechat_moment_01.jpg", url: "../design_assets/wechat/wechat_moment_01.jpg" },
  { category: "wechat", filename: "wechat_moment_02.jpg", url: "../design_assets/wechat/wechat_moment_02.jpg" },
  { category: "social", filename: "comingSoon_avision_wechat.png", url: "../design_assets/social/comingSoon_avision_wechat.png" },
  { category: "listing_photo", filename: "155 Yorkville Ave #1817.png", url: "../design_assets/Listing/155 Yorkville Ave %231817.png" },
  { category: "listing_photo", filename: "818 - 15 Water Walk Dr.png", url: "../design_assets/Listing/818 - 15 Water Walk Dr.png" },
  { category: "listing_photo", filename: "26 Andrew Hill Dr.png", url: "../design_assets/Listing/26 Andrew Hill Dr.png" },
  { category: "listing_photo", filename: "35 Hollywood Ave #1011.png", url: "../design_assets/Listing/35 Hollywood Ave %231011.png" },
  { category: "listing_photo", filename: "27 McMahon Dr #1502.png", url: "../design_assets/Listing/27 McMahon Dr %231502.png" },
  { category: "listing_photo", filename: "101 Mumbai Dr.png", url: "../design_assets/Listing/101 Mumbai Dr.png" },
  { category: "listing_photo", filename: "437 Fernleigh Circle.png", url: "../design_assets/Listing/437 Fernleigh Circle.png" }
];

const STORAGE_AGENTS_KEY = "avision_mkt_agents_v4";
const STORAGE_LISTINGS_KEY = "avision_mkt_listings_v11";
const STORAGE_SAVED_KEY = "avision_mkt_saved_v2";

const DEFAULT_AGENTS = [
  {
    id: 1,
    name: "Kenny Liu",
    title: "Broker of Record",
    phone: "416-856-1997",
    email: "kliu64@gmail.com",
    instagram: "kennyliu.toronto",
    wechat: "kennyliu001",
    qr_url: "https://www.avisionhome.com",
    avatar_data: window.KENNY_AVATAR_DATA_URL || "",
    qr_data: ""
  },
  {
    id: 2,
    name: "Aaron Jiang",
    title: "Sales Representative",
    phone: "226-239-0815",
    email: "aaronj.realtor@gmail.com",
    instagram: "aaron_b_jiang",
    wechat: "Aaron_yyxwz",
    qr_url: "https://www.avisionhome.com",
    avatar_data: (window.AGENT_AVATARS_DATA && window.AGENT_AVATARS_DATA["Aaron Jiang"]) || "",
    qr_data: ""
  },
  {
    id: 3,
    name: "Eva Zhang",
    title: "Salesperson",
    phone: "905-531-3388",
    email: "",
    instagram: "",
    wechat: "",
    qr_url: "https://www.avisionhome.com",
    avatar_data: "",
    qr_data: ""
  },
  {
    id: 4,
    name: "Katie Zhu",
    title: "Salesperson",
    phone: "905-531-3388",
    email: "",
    instagram: "",
    wechat: "",
    qr_url: "https://www.avisionhome.com",
    avatar_data: "",
    qr_data: ""
  },
  {
    id: 5,
    name: "Joanne Chen",
    title: "Sales Representative",
    phone: "647-983-6323",
    email: "joannechen668@gmail.com",
    instagram: "",
    wechat: "A6479836323",
    qr_url: "https://www.avisionhome.com",
    avatar_data: "",
    qr_data: ""
  },
  {
    id: 6,
    name: "Bowie Liu",
    title: "Salesperson",
    phone: "905-531-3388",
    email: "",
    instagram: "",
    wechat: "",
    qr_url: "https://www.avisionhome.com",
    avatar_data: "",
    qr_data: ""
  },
  {
    id: 7,
    name: "Eddie Lin",
    title: "Sales Representative",
    phone: "416-876-6666",
    email: "eddiezhaolin@gmail.com",
    instagram: "eddieinrealty",
    wechat: "edleddie",
    qr_url: "https://www.avisionhome.com",
    avatar_data: (window.AGENT_AVATARS_DATA && window.AGENT_AVATARS_DATA["Eddie Lin"]) || "",
    qr_data: ""
  },
  {
    id: 8,
    name: "William Huang",
    title: "Sales Representative",
    phone: "647-963-7968",
    email: "will.toronto.realtor@gmail.com",
    instagram: "will.toronto.realtor",
    wechat: "will13",
    qr_url: "https://www.avisionhome.com",
    avatar_data: (window.AGENT_AVATARS_DATA && window.AGENT_AVATARS_DATA["William Huang"]) || "",
    qr_data: ""
  },
  {
    id: 9,
    name: "Sylvia Xie",
    title: "Sales Representative",
    phone: "647-973-9212",
    email: "sylvia.xieyiwei@gmail.com",
    instagram: "sylviaxie.to",
    wechat: "xiexiaoweiwei",
    qr_url: "https://www.avisionhome.com",
    avatar_data: (window.AGENT_AVATARS_DATA && window.AGENT_AVATARS_DATA["Sylvia Xie"]) || "",
    qr_data: ""
  },
  {
    id: 10,
    name: "Nicole Wang",
    title: "Sales Representative",
    phone: "647-886-0861",
    email: "nicolewang.realtor@hotmail.com",
    instagram: "",
    wechat: "Nicolewang708",
    qr_url: "https://www.avisionhome.com",
    avatar_data: (window.AGENT_AVATARS_DATA && window.AGENT_AVATARS_DATA["Nicole Wang"]) || "",
    qr_data: (window.AGENT_QR_DATA && window.AGENT_QR_DATA["Nicole Wang"]) || ""
  }
];

// 仅收录经核验为 AVISION HOME REALTY INC. 挂牌/代理且照片来源一致的房源
const DEFAULT_LISTINGS = [
  {
    id: 1,
    mls_number: "E13783600",
    address: "270 Palmdale Dr #PH09",
    city: "士嘉堡 Scarborough / Toronto",
    price: "$479,000",
    status: "FOR SALE",
    deal_type: "sale",
    beds: "2",
    baths: "1",
    parking: "1",
    open_house_time: "Sat & Sun 2:00 PM - 4:00 PM",
    highlights: "超值转角顶层 Penthouse 单位，1,000-1,199 sqft 超大空间\n2 卧 1 卫带 1 室内车库车位，视野开阔无遮挡\n地税仅 $1,650/年，管理费 $799/月，性价比极高\n近 401/404 高速、超市及社区公园，自住投资皆宜",
    photos: ["https://cdn.repliers.io/IMG-E14209146_790223076b80da8b0d03730674ed3f8b1eaf6e91b64816e4852136b0086ee34a.jpg?class=small&v=1"],
    agent_id: null
  },
  {
    id: 2,
    mls_number: "E14209146",
    address: "270 Palmdale Dr #PH09",
    city: "士嘉堡 Scarborough / Toronto",
    price: "$2,300 / mo",
    status: "FOR LEASE",
    deal_type: "lease",
    beds: "2",
    baths: "1",
    parking: "1",
    open_house_time: "By Appointment",
    highlights: "Avision Home Realty Inc. 官方挂牌整租，顶层 Penthouse 转角户型\n1,000-1,199 sqft 宽敞格局，2 卧 1 卫配 1 室内车库车位\n生活交通极其便利，近 401/404 高速、华人大统华商圈及公园\n维护极佳随时可预约入住",
    photos: ["https://cdn.repliers.io/IMG-E14209146_790223076b80da8b0d03730674ed3f8b1eaf6e91b64816e4852136b0086ee34a.jpg?class=small&v=1"],
    agent_id: null
  },
  {
    id: 3,
    mls_number: "C14212374",
    address: "155 Yorkville Ave #1817",
    city: "多伦多 Toronto (C02 Yorkville)",
    price: "$2,600 / mo",
    status: "FOR LEASE",
    deal_type: "lease",
    beds: "1+1",
    baths: "1",
    parking: "1",
    open_house_time: "By Appointment",
    highlights: "Yorkville 奢华转角单元 Corner Unit，610 sqft 全落地玻璃窗\n1 卧 + 书房 (Den)，配地下专属停车位 (Underground)\n步行至 Bloor-Yorkville 商圈、博物馆及多所高校\n大楼 24 小时礼宾及完善健身娱乐设施，即刻可预约入住",
    photos: ["../design_assets/Listing/155 Yorkville Ave %231817.png"],
    agent_id: null
  },
  {
    id: 4,
    mls_number: "N13865452",
    address: "391 Crosby Ave",
    city: "列治文山 Richmond Hill",
    price: "$3,000 / mo",
    status: "FOR LEASE",
    deal_type: "lease",
    beds: "3",
    baths: "2",
    parking: "3",
    open_house_time: "By Appointment",
    highlights: "Bayview Secondary School 顶尖名校学区独立平房 Bungalow\n3 卧 2 卫全新升级：工程木地板、新台面、新水电与中央空调\n安静成熟社区，近 Go Train 站、Yonge 街及各大公园\n拎包入住品质，适合重视学区的家庭整租",
    photos: ["https://trreb-image.ampre.ca/VNMgpgB-xtQ54TPqXsYHdZ_T1uR_67s3m5VJxttGWA8/rs:fit:1920:1920/aq:size:512000:25:75/wm:.5:so:0:50:.4/wmsh:10/wmt:PHNwYW4gZm9yZWdyb3VuZD0nd2hpdGUnIGZvbnQ9JzY4Jz5BVklTSU9OIEhPTUUgUkVBTFRZIElOQy4sIEJyb2tlcmFnZTwvc3Bhbj4/cb:20261006012837/L3RycmViL2xpc3RpbmdzLzQ0LzgxLzgwLzM2L3AvNDkyZTdiZTgtZDU1MC00NjY0LTgyOGYtNDc3YjU1ODBiYjMxLmpwZw.jpg"],
    agent_id: null
  },
  {
    id: 5,
    mls_number: "N14136176",
    address: "378 John St",
    city: "万锦市 Markham (Thornhill)",
    price: "$2,700 / mo",
    status: "FOR LEASE",
    deal_type: "lease",
    beds: "0",
    baths: "1",
    parking: "Visitor",
    open_house_time: "By Appointment",
    highlights: "Bayview Ave & John St 黄金旺铺商业/零售单元出租\n755 sqft 实用面积配 12 尺挑高天花，门面醒目\n自带访客停车位，适合诊所、办公室、美容或零售业态\n即租即用，万锦 Thornhill 成熟高消费社区",
    photos: ["https://photos.zolo.ca/378-john-street-markham-N14136176-1-p480.jpg?2026-10-31+23%3A43%3A07"],
    agent_id: null
  },
  {
    id: 6,
    mls_number: "N13075864",
    address: "34 McCallum Dr",
    city: "列治文山 Richmond Hill",
    price: "$1,900 / mo",
    status: "FOR LEASE",
    deal_type: "lease",
    beds: "2",
    baths: "1",
    parking: "1",
    open_house_time: "By Appointment",
    highlights: "列治文山安静高尚社区精装 2 卧 1 卫出租单元\n格局实用采光充足，配 1 个专属停车位\n近 Yonge 街商圈、交通干道、优质学校与社区公园\nAvision Home Realty Inc. 官方挂牌，欢迎预约看房",
    photos: ["https://photos.alphotoscdn.com/file/al-photos-s3/TREB_RESO/N13075864/15c1d563-be5c-4622-8b89-c094757f8195.webp"],
    agent_id: null
  },
  {
    id: 7,
    mls_number: "C14148674",
    address: "75 Billes Heights #333",
    city: "北约克 North York",
    price: "挂牌 $2,750 / mo · 已租",
    status: "LEASED",
    deal_type: "lease",
    beds: "2",
    baths: "2",
    parking: "1",
    open_house_time: "",
    highlights: "King's Landing @ Concord Park Place 奢华公寓 2 卧 2 卫\n727 sqft 室内 + 138 sqft 超大户外露台，全屋 Miele 高端厨电\n配 1 个地下车位，近 Leslie 地铁站、IKEA 与高速\nAvision Home Realty Inc. 高效成功出租案例",
    photos: ["https://cdn.repliers.io/IMG-C14148674_7ad1be2773eb10dc6bf6a6ec75d4b4e57746ff89e4c2c53825e868af132f4e1b.jpg?class=medium&v=3"],
    agent_id: null
  },
  {
    id: 8,
    mls_number: "C14151738",
    address: "101 Erskine Ave #1111",
    city: "多伦多 Toronto (Mount Pleasant West)",
    price: "挂牌 $2,000 / mo · 已租",
    status: "LEASED",
    deal_type: "lease",
    beds: "1",
    baths: "1",
    parking: "0",
    open_house_time: "",
    highlights: "Yonge & Eglinton 黄金地段精品 1 卧 1 卫高层公寓\n步行即达 Eglinton 地铁站、商圈、餐厅与公园\n现代开放式厨房与明亮落地窗，白领租客首选\nAvision Home Realty Inc. 2026-11 成功出租案例",
    photos: ["https://trreb-image.ampre.ca/Rpny3ZLua33ZxvH9-qJT0AB7ZDxxaSisUpKvjTHh638/rs:fit:1920:1920/aq:size:512000:25:75/wm:.5:so:0:50:.4/wmsh:10/wmt:PHNwYW4gZm9yZWdyb3VuZD0nd2hpdGUnIGZvbnQ9JzY4Jz5BVklTSU9OIEhPTUUgUkVBTFRZIElOQy4sIEJyb2tlcmFnZTwvc3Bhbj4/cb:20261022144234/L3RycmViL2xpc3RpbmdzLzQ1LzE5LzM4LzQwL3AvOTk3ZTczNjMtZmUzMS00NzIyLTlmZTItMWYyNzQxZmU2OTI5LmpwZw.jpg"],
    agent_id: null
  },
  {
    id: 9,
    mls_number: "N13864798",
    address: "24 Titan Trail",
    city: "万锦市 Markham (Cedarwood)",
    price: "$898,000 · 已售 Sold",
    status: "SOLD",
    deal_type: "sale",
    beds: "3",
    baths: "3",
    parking: "2",
    open_house_time: "",
    highlights: "万锦 Cedarwood 热门社区精致半独立屋 Semi-Detached，1,500-2,000 sqft\n3 卧 3 卫实用家庭布局，配 2 个停车位\n近名校、公园、超市及 407 高速，生活出行便利\nAvision Home Realty Inc. 2026 年成功买卖成交案例",
    photos: ["https://trreb-image.ampre.ca/N3CHpzn-r2hevIAXnSftxXqXpsoAgM7unEIqWIRd9gA/rs:fit:1920:1920/aq:size:512000:25:75/wm:.5:so:0:50:.4/wmsh:10/wmt:PHNwYW4gZm9yZWdyb3VuZD0nd2hpdGUnIGZvbnQ9JzY4Jz5BVklTSU9OIEhPTUUgUkVBTFRZIElOQy4sIEJyb2tlcmFnZTwvc3Bhbj4/cb:20261005011638/L3RycmViL2xpc3RpbmdzLzQ0LzgwLzg0LzQ4L3AvYmJiMDdmMWEtZmVjZi00OTRkLWEyODktODZkYzRmZDJlNjMyLmpwZw.jpg"],
    agent_id: null
  },
  {
    id: 10,
    mls_number: "C12726806",
    address: "4911 - 12 York St",
    city: "多伦多 Toronto (Financial District)",
    price: "$530,000 · 已售 Sold",
    status: "SOLD",
    deal_type: "sale",
    beds: "1+1",
    baths: "1",
    parking: "1",
    open_house_time: "",
    highlights: "Ice Condos 核心金融区高层 1+1 卧公寓，600-699 sqft\n配 1 个专属地下车位，直通 PATH 地下通道与 Union 地铁总站\n湖景与城市天际线景观，投资与自住皆宜\nAvision Home Realty Inc. 2026-01 成功买卖成交案例",
    photos: ["https://cdn.repliers.io/IMG-C12726806_1.jpg?width=32011"],
    agent_id: null
  },
  {
    id: 11,
    mls_number: "N12410918",
    address: "818 - 15 Water Walk Dr",
    city: "万锦市 Markham (Unionville)",
    price: "已售 Sold",
    status: "SOLD",
    deal_type: "sale",
    beds: "2",
    baths: "1",
    parking: "1",
    open_house_time: "",
    highlights: "万锦 Unionville Riverside Condos 精品 2 卧 1 卫公寓，600-699 sqft\n下楼即达 Downtown Markham 商圈、电影院及各大餐厅\n近 Viva 公交、Go Train 站及 404/407 高速\nAvision Home Realty Inc. 成功买卖成交案例",
    photos: ["../design_assets/Listing/818 - 15 Water Walk Dr.png"],
    agent_id: null
  },
  {
    id: 12,
    mls_number: "N12895580",
    address: "26 Andrew Hill Dr",
    city: "旺市 Vaughan",
    price: "$1,511,000 · 已售 Sold",
    status: "SOLD",
    deal_type: "sale",
    beds: "4+1",
    baths: "4",
    parking: "4",
    open_house_time: "",
    highlights: "旺市高品质独立屋 Detached，2,000-2,500 sqft 宽敞格局\n4+1 卧 4 卫带完成地下室，双车库及车道充裕车位\n安静成熟社区，近购物中心、公园与高速路网\nAvision Home Realty Inc. 2026 年成功买卖成交案例",
    photos: ["../design_assets/Listing/26 Andrew Hill Dr.png"],
    agent_id: null
  },
  {
    id: 13,
    mls_number: "N13637550",
    address: "28 Prince Regent St #120",
    city: "万锦市 Markham (Cathedraltown)",
    price: "$3,000 / mo · 已租",
    status: "LEASED",
    deal_type: "lease",
    beds: "3",
    baths: "2",
    parking: "1",
    open_house_time: "",
    highlights: "万锦 Cathedraltown 宽敞 3 卧 2 卫公寓单位，约 1,000 sqft\n格局方正明亮，近 404 高速、T&T 大统华商圈及名校\n适合家庭及高素质租客整租\nAvision Home Realty Inc. 2026-09 成功出租案例",
    photos: ["https://trreb-image.ampre.ca/4VZXm5CsmzZ-2SdXIfuFmsQWdETcYlmD83DCh-FTbB0/rs:fit:1920:1920/aq:size:512000:25:75/wm:.5:so:0:50:.4/wmsh:10/wmt:PHNwYW4gZm9yZWdyb3VuZD0nd2hpdGUnIGZvbnQ9JzY4Jz5BVklTSU9OIEhPTUUgUkVBTFRZIElOQy4sIEJyb2tlcmFnZTwvc3Bhbj4/cb:20260805005949/L3RycmViL2xpc3RpbmdzLzQ0LzQxLzA2Lzk2L3AvNDhlYzBjNTMtOGRjNC00OGJmLWE3NGItODFhNDU1MzAwYWZlLmpwZw.jpg"],
    agent_id: null
  },
  {
    id: 14,
    mls_number: "C14205984",
    address: "607 - 188 Fairview Mall Dr",
    city: "北约克 North York",
    price: "$2,300 / mo · 已租 Leased",
    status: "LEASED",
    deal_type: "lease",
    beds: "1+1",
    baths: "2",
    parking: "1",
    open_house_time: "",
    highlights: "Don Mills 地铁站 & Fairview Mall 旁 1+1 卧 2 全卫户型，600-699 sqft\n书房可作第二卧或居家办公空间，配 1 个停车位\n步行至购物中心、图书馆及 401/404 高速入口\nAvision Home Realty Inc. 2026-11 成功出租案例",
    photos: ["https://cdn.repliers.io/IMG-C14205984_f8eb08e265d3f88abadc7d748f3fd5653f7b989c28ca94c5eb4e886787861d67.jpg?class=small&v=2"],
    agent_id: null
  },
  {
    id: 16,
    mls_number: "N14046668",
    address: "406 - 10 Rouge Valley Dr",
    city: "万锦市 Markham (Unionville)",
    price: "$2,400 / mo · 已租 Leased",
    status: "LEASED",
    deal_type: "lease",
    beds: "1+1",
    baths: "1",
    parking: "1",
    open_house_time: "",
    highlights: "万锦 Unionville 社区精品 1+1 卧 1 卫公寓，580 sqft\n近 Downtown Markham、Pan Am 中心及 407 高速\n安静宜居环境，配 1 个专属停车位\nAvision Home Realty Inc. 2026-10 成功出租案例",
    photos: ["https://cdn.repliers.io/IMG-N14046668_2db5d5c60f06570739eff681643eefd30d5f7e26445c7e4901ce8ffaeabac520.jpg?class=small&v=3"],
    agent_id: null
  },
  {
    id: 17,
    mls_number: "C13018894",
    address: "35 Hollywood Ave #1011",
    city: "北约克 North York (Willowdale East)",
    price: "$2,750 / mo · 已租",
    status: "LEASED",
    deal_type: "lease",
    beds: "2",
    baths: "2",
    parking: "1",
    open_house_time: "",
    highlights: "Yonge & Sheppard 核心地段 2 卧 2 卫公寓，约 700 sqft\n步行即达 Sheppard-Yonge 地铁站、商圈、超市与餐厅\nEarl Haig 名校学区范围内，交通生活极其便利\nAvision Home Realty Inc. 2026-06 成功出租案例",
    photos: ["../design_assets/Listing/35 Hollywood Ave %231011.png"],
    agent_id: null
  },
  {
    id: 18,
    mls_number: "C13440710",
    address: "27 McMahon Dr #1502",
    city: "北约克 North York (Bayview Village)",
    price: "挂牌 $3,000 / mo · 已租",
    status: "LEASED",
    deal_type: "lease",
    beds: "2",
    baths: "2",
    parking: "1",
    open_house_time: "",
    highlights: "Saisons Condos @ Concord Park Place 奢华 2 卧 2 卫，755 sqft\n配 1 个带 EV 充电桩地下车位，Miele 高端嵌入式厨电\n步行至 Bessarion / Leslie 地铁站及社区大型公园\nAvision Home Realty Inc. 2026-08 成功出租案例",
    photos: ["../design_assets/Listing/27 McMahon Dr %231502.png"],
    agent_id: null
  },
  {
    id: 19,
    mls_number: "N13726274",
    address: "101 Mumbai Dr",
    city: "万锦市 Markham (Middlefield)",
    price: "$3,700 / mo · 已租 Leased",
    status: "LEASED",
    deal_type: "lease",
    beds: "4",
    baths: "4",
    parking: "2",
    open_house_time: "",
    highlights: "万锦 Middlefield 社区宽敞 Freehold 无管理费镇屋，2,000-2,500 sqft\n4 卧 4 卫大格局，配 2 个停车位\n近 Middlefield 商业广场、学校、公园与 407 高速\nAvision Home Realty Inc. 2026 年成功出租案例",
    photos: ["../design_assets/Listing/101 Mumbai Dr.png"],
    agent_id: null
  },
  {
    id: 20,
    mls_number: "N10405253",
    address: "437 Fernleigh Circle",
    city: "列治文山 Richmond Hill (Crosby)",
    price: "$2,650 / mo · 已租 Leased",
    status: "LEASED",
    deal_type: "lease",
    beds: "3",
    baths: "1",
    parking: "2",
    open_house_time: "",
    highlights: "列治文山 Crosby 名校学区独立平房 Bungalow 主层整租\n3 卧 1 卫配超长车道与单车库，步行 5 分钟可达 Bayview Secondary School\n近 GO Train、Viva 公交、购物中心及图书馆\nAvision Home Realty Inc. 成功出租案例",
    photos: ["../design_assets/Listing/437 Fernleigh Circle.png"],
    agent_id: null
  },
  {
    id: 21,
    mls_number: "N14267358",
    address: "325 South Park Rd #901",
    city: "万锦 Markham (Commerce Valley)",
    price: "$2,300 / mo",
    status: "FOR LEASE",
    deal_type: "lease",
    beds: "1",
    baths: "1",
    parking: "1",
    open_house_time: "By Appointment",
    highlights: "万锦 Commerce Valley (Hwy 7 / Leslie) 黄金地段，600-699 sqft (约 621 sqft) 朝北无遮挡\n1 卧 1 卫 + 1 地下车库车位，9 尺层高，方正实用户型带阳台与室内洗衣房\n开放式厨房配花岗岩台面及中岛，中央空调 + 天然气暖气，无地毯易打理\n紧邻 Hwy 404 & 407 及公共交通，近学校、公园、商场与餐厅（允许限制性宠物）",
    photos: [
      "assets/listings/n14267358/n14267358_1.jpg",
      "assets/listings/n14267358/n14267358_2.jpg",
      "assets/listings/n14267358/n14267358_3.jpg",
      "assets/listings/n14267358/n14267358_4.jpg",
      "assets/listings/n14267358/n14267358_5.jpg",
      "assets/listings/n14267358/n14267358_6.jpg",
      "assets/listings/n14267358/n14267358_7.jpg"
    ],
    agent_id: 8
  }
];

const KNOWN_MLS_DB = {};
DEFAULT_LISTINGS.forEach(item => {
  if (item.mls_number) KNOWN_MLS_DB[item.mls_number.toUpperCase()] = item;
});

const SOCIAL_SIZES = [
  { id: "wx_1_1", label: "微信朋友圈 1:1 — 朋友圈 / 微信群", w: 1080, h: 1080 },
  { id: "xhs_3_4", label: "小红书竖版 3:4 — 封面 / 详情图", w: 1242, h: 1656 },
  { id: "ig_4_5", label: "Instagram 贴文 4:5 — IG Feed", w: 1080, h: 1350 },
  { id: "story_9_16", label: "IG / 微信快拍 9:16 — Story / Reels", w: 1080, h: 1920 },
  { id: "flyer_official", label: "官方原版传单 1275×1650 — 微信高清", w: 1275, h: 1650 },
  { id: "fb_16_9", label: "Facebook 横幅 16:9 — FB / YouTube", w: 1600, h: 900 },
  { id: "li_191_1", label: "LinkedIn 商务横图 1.91:1 — 专业动态", w: 1200, h: 628 },
  { id: "xhs_4_3", label: "小红书横版 4:3 — 对比 / 合集", w: 1440, h: 1080 },
  { id: "a4_print", label: "A4 打印传单 — 门店 / 派发", w: 1240, h: 1754 },
  { id: "sq_1200", label: "方形海报 1200×1200 — 全平台通用", w: 1200, h: 1200 }
];

const SOCIAL_POST_TYPES = [
  { id: "for_sale", label: "在售 · FOR SALE", badgeEn: "FOR SALE", badgeZh: "精品在售", color: "#112041", cat: "sale" },
  { id: "just_listed", label: "新上市 · JUST LISTED", badgeEn: "JUST LISTED", badgeZh: "新盘上市", color: "#0f172a", cat: "sale" },
  { id: "coming_soon", label: "即将上市 · COMING SOON", badgeEn: "COMING SOON", badgeZh: "即将上市", color: "#112041", cat: "sale" },
  { id: "open_house", label: "周末看房 · OPEN HOUSE", badgeEn: "OPEN HOUSE", badgeZh: "周末看房", color: "#0b3b35", cat: "sale" },
  { id: "for_lease", label: "出租中 · FOR LEASE", badgeEn: "FOR LEASE", badgeZh: "精选整租", color: "#1e3a8a", cat: "rent" },
  { id: "leased", label: "已租出 · LEASED", badgeEn: "LEASED", badgeZh: "已成功出租", color: "#0f766e", cat: "leased" },
  { id: "sold", label: "已售 · SOLD", badgeEn: "SOLD", badgeZh: "成功售出", color: "#991b1b", cat: "sold" },
  { id: "sold_over", label: "超叫价 · SOLD OVER ASKING", badgeEn: "SOLD OVER ASKING", badgeZh: "超叫价成交", color: "#b45309", cat: "sold" }
];

const SOCIAL_TEMPLATES = [
  { id: "classic_for_sale", name: "经典 For Sale", fixedType: "for_sale", cats: ["fixed", "sale"], tag: "🔒 固定 FOR SALE" },
  { id: "classic_for_rent", name: "经典 For Rent", fixedType: "for_lease", cats: ["fixed", "rent"], tag: "🔒 固定 FOR RENT" },
  { id: "classic_coming_soon", name: "经典 Coming Soon", fixedType: "coming_soon", cats: ["fixed", "sale", "rent"], tag: "🔒 固定 COMING SOON" },
  { id: "classic_coming_soon_agent", name: "经典 Coming Soon (经纪人版)", fixedType: "coming_soon", cats: ["fixed", "sale", "rent"], tag: "🔒 固定 COMING SOON" },
  { id: "coming_soon", name: "官方 Coming Soon", fixedType: "coming_soon", cats: ["fixed", "sale", "rent"], tag: "🔒 固定 COMING SOON" },
  { id: "classic_sold", name: "经典 Sold 喜报", fixedType: "sold", cats: ["fixed", "sold"], tag: "🔒 固定 SOLD" },
  { id: "classic_sold_over", name: "经典 Sold Over Asking", fixedType: "sold_over", cats: ["fixed", "sold"], tag: "🔒 固定 SOLD OVER" },
  { id: "classic_leased_gold", name: "经典 Leased 拼贴金字", fixedType: "leased", cats: ["fixed", "leased"], tag: "🔒 固定 LEASED" },
  { id: "brand_triptych", name: "品牌三图拼贴", fixedType: null, cats: ["universal", "sale", "rent", "leased", "sold"], tag: "✨ 全状态通用" },
  { id: "gradient_panel", name: "渐变面板", fixedType: null, cats: ["universal", "sale", "rent", "leased", "sold"], tag: "✨ 全状态通用" },
  { id: "photo_overlay", name: "照片叠字", fixedType: null, cats: ["universal", "sale", "rent", "leased", "sold"], tag: "✨ 全状态通用" },
  { id: "magazine_bold", name: "杂志大字", fixedType: null, cats: ["universal", "sale", "rent", "leased", "sold"], tag: "✨ 全状态通用" },
  { id: "classic_leased", name: "经典 Leased 已租出", fixedType: "leased", cats: ["fixed", "leased"], tag: "🔒 固定 已租出" }
];

const state = {
  mainTab: "listings", // listings | marketing | agents
  listingFilter: "all", // all | sale | lease | coming | oh | sold
  listingAgentFilter: "all", // all | <agent_id>
  listingSearch: "",
  editingListingId: null, // modal state
  showListingModal: false,

  mktGroup: "social", // social | print | brand
  mktSub: "posters",  // posters | weekly | holiday | precon | ppt | brochure | farming | report | cards | signs | vault | saved
  railTab: "edit",    // edit | sync | style | copy

  // Social Media Studio (Pro Graphic Designer Edition)
  socialType: "just_listed",
  socialSize: "wx_1_1",
  socialTemplate: "gradient_panel",
  socialLang: "auto", // auto | en | zh
  socialTplCat: "all", // all | classic | brand | modern
  socialRailTab: "templates", // templates | listings | photos | text | elements | upload | copy
  socialShowAvatar: true,
  socialShowQr: false,
  socialShowDisclaimer: false,
  socialPhotoIndex: 0,
  socialZoom: "fit", // fit | 50 | 75 | 100
  socialShowGuides: false,
  socialCustomBadge: "",
  socialPhotoFilter: "none", // none | bright | warm | dramatic
  socialExportFormat: "png", // png | jpg
  socialAnim: "none", // none | float | pan | breathe | slide | fade
  socialAnimElapsed: 5.0,
  socialAnimRecording: false,

  // 公司招聘 (Agent Recruitment Hub)
  recruitRoute: "all", // all | route_1 .. route_6
  recruitLang: "xiaohongshu", // xiaohongshu | wechat | instagram
  recruitQuery: "",
  recruitPrimaryOnly: false,
  recruitView: "gallery", // gallery | playbook
  recruitLightboxId: null,

  agents: [],
  listings: [],
  savedAssets: [],
  selectedAgentId: 1,
  selectedListingId: 1,

  // Studio states
  posterType: "coming_soon", // coming_soon | wechat_moment | just_listed_banner | open_house_poster | sold_celebration
  posterColorway: "blue",
  momentHeadlineTop: "READY\nTO SELL",
  momentHeadlineBottom: "YOUR\nHOME",

  weeklyTitle: "本周精选房源合集",
  weeklySub: "AVISION HOME REALTY INC. · 官方房源合集",
  weeklyScope: "active",
  weeklyIds: [1, 2, 3, 4, 5, 6],
  weeklyPage: 1,

  holidayTheme: "christmas", // christmas | lunar | rate_cut | buyer_tips | rental_guide
  holidayTitle: "MERRY CHRISTMAS\n& HAPPY NEW YEAR",
  holidayBody: "感谢您过去一年对 Avision Home 的信任与支持。\n新的一年，我们将继续为您提供最专业的大多伦多买卖与租赁服务。",
  rentalAudience: "official", // official | landlord | tenant
  rentalTitle: "Avision Home · 租赁 9 大服务指南",
  rentalSubtitle: "帮您找幸福栖息地 · 大多伦多专业租赁全流程护航",
  rentalPill: "我们可以为您提供……",
  rentalItems: "广泛客源基础：拥有广泛的客户网络和资源，能够迅速找到适合的租户或房源，为你提供更多选择\n社区建议：能够提供关于不同社区的建议和比较，帮助你选择适合的居住区域，考虑到你的需求和偏好\n法律和合同：了解租房过程中的法律要求和合同的内容。可以帮助你了解合同条款，确保你的权益得到保护。\n问题解决：如果在租房过程中遇到任何问题，例如房屋维修、租客权利等，专家能够提供帮助和解决方案\n谈判技巧：具备谈判租金和租约条件的技能，可以帮助你争取到合理的租金和灵活的租约条款\n正确定价：专家能够准确评估市场租金，确保你不会支付过高的租金，同时也不会错失优质租房机会\n租户筛选：有能力进行租户背景调查和筛选，以确保你的房产租给信誉良好、可靠的租户，减少出租风险\n全周在线服务：专家能够全周七天在线提供服务，包括快速响应、安排看房和处理紧急情况等，保证租房过程的顺利进行\n全面覆盖服务：无论是在租房市场的哪个阶段，专家能够提供全面覆盖的服务，从寻找房源、协商租约到租房管理和维护，确保你的租房经验无忧无虑。",

  preconName: "SEATON PHASE 2",
  preconDev: "Brookfield Residential",
  preconCity: "Pickering, ON",
  preconPrice: "From $799,900",
  preconIncentives: "• 首付仅需 10% 分期付款\n• 免费升级全屋石英石台面与木地板\n• 赠送交房前免费转让权 & 封顶开发费\n• AVISION VIP 首批内部选盘通道已开启",
  preconImg: "",

  pptPage: 1,
  pptStyle: "navy",
  pptCustomTitle: "",
  pptCustomBody: "",

  brochurePage: 1,
  brochureAgent2Id: "none",
  brochureCustomQrData: "",
  brochureBlankFrames: true,
  farmingFormat: "flyer",
  farmingSide: "front",
  farmingArea: "Markham Unionville & Cachet",
  farmingStats: "近期本区成交均价：$1,850,000 | 平均上市天数：11 天 | 超叫价成交率：74%",

  reportImpressions: "24,800",
  reportViews: "8,650",
  reportShowings: "14",
  reportVisitors: "26",
  reportNotes: "本周已完成小红书、Instagram Reels、微信朋友圈三端推广，周六日 Open House 共接待 26 组有效买家，目前已有 2 组客户正在跟进出价意向。",

  cardSide: "back",
  cardColorway: "blue",
  signType: "for_sale_sign",
  signColorway: "blue",
  signHeadline: "FOR SALE",
  ohDirection: "right",
  riderStyle: "branded",
  riderPreset: "open_house",
  riderSubline: "Sat & Sun 2-4PM",
  riderColorway: "blue",
  doorHangerSide: "front",
  doorHangerTemplate: "sold_over_asking",
  dhListPrice: "$1,288,000",
  dhSoldPrice: "$1,400,000",
  dhWithinDays: "9",
  printBleed: true,
  packageColorway: "blue",
  packageBleed: false,
  packagePreviewId: "pkg_cover",
  packageSelectedIds: [
    "pkg_cover",
    "card_front",
    "card_back",
    "email_sign",
    "for_sale_sign",
    "for_sale_square",
    "oh_a_frame",
    "oh_lawn",
    "rider",
    "feather_flag",
    "remove_shoes",
    "no_toilet",
    "lights_on",
    "oh_signin",
    "oh_door_hanger_front",
    "oh_door_hanger_back",
    "sold_door_hanger_front",
    "sold_door_hanger_back",
    "presentation_folder"
  ],
  packageProgress: "",
  recruitTplMode: "flyer",
  recruitFlyerPage: 1,
  recruitDeckPage: 1,
  recruitColorway: "blue",
  recruitCtaText: "Book A Coffee Chat · 预约 1 对 1 职业沟通",
  recruitCustomHeadline: "",
  recruitCustomSub: "",

  undoStack: [],
  logoImg: null,
  logoCache: {}
};

function toast(msg) {
  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.display = "block";
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.style.display = "none"; }, 2600);
}

function loadStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(fallback));
}

function saveStore(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
}

function pushUndo() {
  const snap = JSON.stringify({
    momentHeadlineTop: state.momentHeadlineTop,
    momentHeadlineBottom: state.momentHeadlineBottom,
    weeklyTitle: state.weeklyTitle,
    weeklySub: state.weeklySub,
    holidayTitle: state.holidayTitle,
    holidayBody: state.holidayBody,
    rentalTitle: state.rentalTitle,
    rentalSubtitle: state.rentalSubtitle,
    rentalPill: state.rentalPill,
    rentalItems: state.rentalItems,
    preconName: state.preconName,
    preconPrice: state.preconPrice,
    preconIncentives: state.preconIncentives,
    pptCustomTitle: state.pptCustomTitle,
    pptCustomBody: state.pptCustomBody,
    signHeadline: state.signHeadline,
    reportNotes: state.reportNotes
  });
  state.undoStack.push(snap);
  if (state.undoStack.length > 15) state.undoStack.shift();
}

window.performUndo = function () {
  if (!state.undoStack.length) return toast("没有可撤销的上一步修改");
  const prev = JSON.parse(state.undoStack.pop());
  Object.assign(state, prev);
  toast("已撤销上一步文字修改");
  renderApp();
};

function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    const useCors = window.location.protocol !== "file:" && !src.startsWith("data:");
    if (useCors) img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => {
      if (useCors) {
        const retry = new Image();
        retry.onload = () => resolve(retry);
        retry.onerror = () => resolve(null);
        retry.src = src;
      } else {
        resolve(null);
      }
    };
    img.src = src;
  });
}

function getTintedLogo(color) {
  if (!state.logoImg) return null;
  if (state.logoCache[color]) return state.logoCache[color];
  const img = state.logoImg;
  if (!state.logoTightBox) {
    const tmp = document.createElement("canvas");
    tmp.width = img.width;
    tmp.height = img.height;
    const tctx = tmp.getContext("2d");
    tctx.drawImage(img, 0, 0);
    let minX = 0, minY = 0, maxX = img.width - 1, maxY = img.height - 1;
    try {
      const data = tctx.getImageData(0, 0, img.width, img.height).data;
      minX = img.width; minY = img.height; maxX = 0; maxY = 0;
      for (let y = 0; y < img.height; y += 2) {
        for (let x = 0; x < img.width; x += 2) {
          if (data[(y * img.width + x) * 4 + 3] > 16) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX <= minX || maxY <= minY) { minX = 0; minY = 0; maxX = img.width - 1; maxY = img.height - 1; }
    } catch (e) {}
    state.logoTightBox = {
      x: Math.max(0, minX - 2),
      y: Math.max(0, minY - 2),
      w: Math.min(img.width - Math.max(0, minX - 2), maxX - minX + 5),
      h: Math.min(img.height - Math.max(0, minY - 2), maxY - minY + 5)
    };
  }
  const b = state.logoTightBox;
  const c = document.createElement("canvas");
  c.width = b.w;
  c.height = b.h;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, b.x, b.y, b.w, b.h, 0, 0, b.w, b.h);
  ctx.globalCompositeOperation = "source-in";
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, c.width, c.height);
  state.logoCache[color] = c;
  return c;
}

function getTintedLogoMark(color) {
  const base = getTintedLogo(color);
  if (!base) return null;
  state.logoMarkCache = state.logoMarkCache || {};
  if (state.logoMarkCache[color]) return state.logoMarkCache[color];

  const w = base.width, h = base.height;
  let splitY = Math.floor(h * 0.65);
  let minX = 0, maxX = w - 1, minY = 0, maxY = splitY - 1;

  try {
    const data = base.getContext("2d").getImageData(0, 0, w, h).data;
    for (let y = Math.floor(h * 0.5); y < Math.floor(h * 0.8); y++) {
      let rowHasPixel = false;
      for (let x = 0; x < w; x += 4) {
        if (data[(y * w + x) * 4 + 3] > 16) { rowHasPixel = true; break; }
      }
      if (!rowHasPixel) { splitY = y; break; }
    }
    minX = w; maxX = 0; minY = splitY; maxY = 0;
    for (let y = 0; y < splitY; y++) {
      for (let x = 0; x < w; x++) {
        if (data[(y * w + x) * 4 + 3] > 16) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX <= minX || maxY <= minY) { minX = 0; maxX = w - 1; minY = 0; maxY = splitY - 1; }
  } catch (e) {}

  const cw = maxX - minX + 1, ch = maxY - minY + 1;
  const out = document.createElement("canvas");
  out.width = cw; out.height = ch;
  out.getContext("2d").drawImage(base, minX, minY, cw, ch, 0, 0, cw, ch);
  state.logoMarkCache[color] = out;
  return out;
}

function drawCoverImage(ctx, img, x, y, w, h, placeholder = "请上传房源/经纪照片") {
  if (!img) {
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#64748b";
    ctx.font = "600 22px -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(placeholder, x + w / 2, y + h / 2);
    ctx.textAlign = "left";
    return;
  }
  const ir = img.width / img.height;
  const rr = w / h;
  let sx = 0, sy = 0, sw = img.width, sh = img.height;
  if (ir > rr) { sw = img.height * rr; sx = (img.width - sw) / 2; }
  else { sh = img.width / rr; sy = (img.height - sh) / 2; }
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  if (state.mktSub === "posters" && state.socialPhotoFilter && state.socialPhotoFilter !== "none") {
    if (state.socialPhotoFilter === "bright") ctx.filter = "brightness(1.08) contrast(1.04) saturate(1.08)";
    else if (state.socialPhotoFilter === "warm") ctx.filter = "brightness(1.04) sepia(0.14) saturate(1.12)";
    else if (state.socialPhotoFilter === "dramatic") ctx.filter = "contrast(1.16) saturate(1.06) brightness(0.96)";
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  ctx.restore();
}

function roundRectPath(ctx, x, y, w, h, r) {
  const rad = typeof r === "number" ? { tl: r, tr: r, br: r, bl: r } : r;
  ctx.beginPath();
  ctx.moveTo(x + rad.tl, y);
  ctx.lineTo(x + w - rad.tr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad.tr);
  ctx.lineTo(x + w, y + h - rad.br);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad.br, y + h);
  ctx.lineTo(x + rad.bl, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad.bl);
  ctx.lineTo(x, y + rad.tl);
  ctx.quadraticCurveTo(x, y, x + rad.tl, y);
  ctx.closePath();
}

function drawFittedText(ctx, text, x, y, maxW, fontFn, baseSize, minSize = 12) {
  const str = String(text || "");
  if (!str) return;
  let sz = Math.round(baseSize);
  ctx.font = fontFn(sz);
  if (maxW > 0) {
    const w = ctx.measureText(str).width;
    if (w > maxW) {
      sz = Math.max(Math.round(minSize), Math.floor(sz * (maxW / w)));
      ctx.font = fontFn(sz);
    }
    ctx.fillText(str, x, y, maxW);
  } else {
    ctx.fillText(str, x, y);
  }
}

function drawHalftoneWave(ctx, x, y, w, h, color, alpha = 0.16) {
  ctx.save();
  ctx.fillStyle = color;
  const cols = 38, rows = 9, dx = w / cols, dy = h / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const wave = Math.sin((c / cols) * Math.PI * 2.2 + r * 0.35);
      const radius = Math.max(1.2, (r / rows) * 4.5 + wave * 2.2);
      ctx.globalAlpha = alpha * (0.4 + 0.6 * (r / rows));
      ctx.beginPath();
      ctx.arc(x + c * dx + dx / 2, y + r * dy + dy / 2, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawQR(ctx, text, x, y, size) {
  ctx.save();
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(x, y, size, size);
  const matrix = window.generateQRMatrix ? window.generateQRMatrix(text) : null;
  if (!matrix) { ctx.restore(); return; }
  const count = matrix.length, pad = size * 0.07, cell = (size - pad * 2) / count;
  ctx.fillStyle = "#111827";
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (matrix[r][c]) ctx.fillRect(x + pad + c * cell, y + pad + r * cell, Math.ceil(cell), Math.ceil(cell));
    }
  }
  ctx.restore();
}

function drawIcon(ctx, type, x, y, size, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const fill24 = (pathStr, rule) => {
    ctx.translate(x, y);
    ctx.scale(size / 24, size / 24);
    const p = new Path2D(pathStr);
    if (rule) ctx.fill(p, rule);
    else ctx.fill(p);
  };

  if (type === "phone") {
    fill24("M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z");
  } else if (type === "email") {
    fill24("M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M20 7.4V5.7L12 10.9 4 5.7v1.7l8 5.2 8-5.2z", "evenodd");
  } else if (type === "ig") {
    fill24(
      "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2z " +
      "M12 6.8a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 1 0 0-10.4z " +
      "M12 8.9a3.1 3.1 0 1 1 0 6.2 3.1 3.1 0 1 1 0-6.2z " +
      "M17.3 5.45a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 1 0 0-2.5z",
      "evenodd"
    );
  } else if (type === "wechat") {
    const dim = Math.max(48, Math.ceil(size * 2));
    const off = document.createElement("canvas");
    off.width = dim;
    off.height = dim;
    const octx = off.getContext("2d");
    octx.scale(dim / 24, dim / 24);
    octx.fillStyle = color;

    // 1. Large top-left bubble + bottom-left speech tail
    octx.beginPath();
    octx.ellipse(9.2, 9.6, 7.4, 6.2, 0, 0, Math.PI * 2);
    octx.fill();
    octx.beginPath();
    octx.moveTo(4.0, 13.4);
    octx.lineTo(2.9, 16.9);
    octx.lineTo(6.8, 15.1);
    octx.closePath();
    octx.fill();

    // 2. Cut out eyes on large bubble + clean separation halo for small bubble
    octx.globalCompositeOperation = "destination-out";
    octx.beginPath();
    octx.arc(6.7, 9.1, 1.05, 0, Math.PI * 2);
    octx.arc(11.7, 9.1, 1.05, 0, Math.PI * 2);
    octx.fill();
    octx.beginPath();
    octx.ellipse(15.6, 15.1, 7.1, 6.0, 0, 0, Math.PI * 2);
    octx.fill();

    // 3. Small bottom-right bubble + bottom-right speech tail
    octx.globalCompositeOperation = "source-over";
    octx.beginPath();
    octx.ellipse(15.6, 15.1, 5.8, 4.7, 0, 0, Math.PI * 2);
    octx.fill();
    octx.beginPath();
    octx.moveTo(19.6, 18.0);
    octx.lineTo(20.8, 20.9);
    octx.lineTo(17.2, 19.3);
    octx.closePath();
    octx.fill();

    // 4. Cut out eyes on small bubble
    octx.globalCompositeOperation = "destination-out";
    octx.beginPath();
    octx.arc(13.8, 14.7, 0.85, 0, Math.PI * 2);
    octx.arc(17.4, 14.7, 0.85, 0, Math.PI * 2);
    octx.fill();

    ctx.drawImage(off, x, y, size, size);
  } else if (type === "pin") {
    fill24("M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z M12 11.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z", "evenodd");
  } else if (type === "globe") {
    const dim = Math.max(48, Math.ceil(size * 2));
    const off = document.createElement("canvas");
    off.width = dim;
    off.height = dim;
    const octx = off.getContext("2d");
    octx.scale(dim / 24, dim / 24);
    octx.fillStyle = color;
    octx.beginPath();
    octx.arc(12, 12, 9.5, 0, Math.PI * 2);
    octx.fill();
    octx.globalCompositeOperation = "destination-out";
    octx.strokeStyle = "#000";
    octx.lineWidth = 1.45;
    octx.beginPath();
    octx.ellipse(12, 12, 4.4, 9.5, 0, 0, Math.PI * 2);
    octx.stroke();
    octx.beginPath();
    octx.moveTo(2.5, 12); octx.lineTo(21.5, 12);
    octx.moveTo(4.0, 7.6); octx.lineTo(20.0, 7.6);
    octx.moveTo(4.0, 16.4); octx.lineTo(20.0, 16.4);
    octx.stroke();
    ctx.drawImage(off, x, y, size, size);
  } else if (type === "bed") {
    fill24("M2 12V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5h-2V8.5a1 1 0 0 0-1-1h-5.5a1 1 0 0 0-1 1V12h-1V8.5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1V12H2zm0 1h20v6h-2v-2H4v2H2v-6z");
  } else if (type === "bath") {
    fill24("M7 7a2 2 0 0 1 2-2c.8 0 1.4.4 1.8 1l-1.5 1.5.7.7 3.2-3.2-.7-.7-1.1 1.1A3.4 3.4 0 0 0 9 3.5 3.5 3.5 0 0 0 5.5 7v5H2v2h1v1a4 4 0 0 0 3 3.87V20h2v-1h8v1h2v-1.13A4 4 0 0 0 21 15v-1h1v-2H7V7z");
  } else if (type === "parking") {
    const dim = Math.max(48, Math.ceil(size * 2));
    const off = document.createElement("canvas");
    off.width = dim;
    off.height = dim;
    const octx = off.getContext("2d");
    octx.fillStyle = color;
    roundRectPath(octx, dim * 0.12, dim * 0.12, dim * 0.76, dim * 0.76, dim * 0.16);
    octx.fill();
    octx.globalCompositeOperation = "destination-out";
    octx.font = `900 ${Math.round(dim * 0.54)}px -apple-system, sans-serif`;
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillText("P", dim * 0.5, dim * 0.53);
    ctx.drawImage(off, x, y, size, size);
  }
  ctx.restore();
}

function getCurrentAgent() {
  return state.agents.find(a => a.id === state.selectedAgentId) || state.agents[0] || DEFAULT_AGENTS[0];
}

function getCurrentListing() {
  return state.listings.find(l => l.id === state.selectedListingId) || state.listings[0] || DEFAULT_LISTINGS[0];
}

function getSocialLang(tplOverride) {
  if (state.socialLang === "en" || state.socialLang === "zh") return state.socialLang;
  const tpl = tplOverride || state.socialTemplate;
  if (["classic_for_sale", "classic_for_rent", "classic_coming_soon", "classic_coming_soon_agent", "classic_sold", "classic_sold_over", "classic_leased_gold", "coming_soon"].includes(tpl)) return "en";
  if (tpl === "classic_leased") return "zh";
  if (["ig_4_5", "story_9_16", "fb_16_9", "li_191_1"].includes(state.socialSize)) return "en";
  return "zh";
}

function formatCityForLang(city, lang) {
  const raw = (city || "").trim();
  if (!raw) return "";
  if (lang === "en") {
    return raw.replace(/[\u4e00-\u9fff]+/g, "").replace(/\s*\/\s*/g, " / ").replace(/\s{2,}/g, " ").replace(/^[\s/·]+|[\s/·]+$/g, "").trim();
  }
  let out = raw
    .replace(/多伦多\s+Toronto/gi, "多伦多")
    .replace(/士嘉堡\s+Scarborough\s*\/\s*Toronto/gi, "士嘉堡")
    .replace(/士嘉堡\s+Scarborough/gi, "士嘉堡")
    .replace(/万锦市\s+Markham/gi, "万锦市")
    .replace(/列治文山\s+Richmond Hill/gi, "列治文山")
    .replace(/北约克\s+North York/gi, "北约克")
    .replace(/旺市\s+Vaughan/gi, "旺市")
    .replace(/\s{2,}/g, " ")
    .trim();
  if (!/[\u4e00-\u9fff]/.test(out)) {
    out = out
      .replace(/Scarborough/gi, "士嘉堡")
      .replace(/Richmond Hill/gi, "列治文山")
      .replace(/North York/gi, "北约克")
      .replace(/Markham/gi, "万锦市")
      .replace(/Vaughan/gi, "旺市")
      .replace(/Mississauga/gi, "密西沙加")
      .replace(/Oakville/gi, "奥克维尔")
      .replace(/Toronto/gi, "多伦多");
  }
  return out;
}

function formatPriceForLang(price, lang) {
  const p = (price || "").trim();
  if (!p) return "";
  if (lang === "en") {
    if (p.includes("咨询经纪")) return "Contact Agent";
    if (p.includes("待补充")) return "Price Upon Request";
    return p
      .replace(/\/\s*月/g, "/ mo")
      .replace(/\/\s*年/g, "/ yr")
      .replace(/挂牌\s*/g, "Listed ")
      .replace(/已售\s*Sold/gi, "SOLD")
      .replace(/已租\s*Leased/gi, "LEASED")
      .replace(/已售/g, "SOLD")
      .replace(/已租/g, "LEASED")
      .replace(/[\u4e00-\u9fff]+/g, "")
      .replace(/\s*·\s*$/g, "")
      .replace(/\s{2,}/g, " ")
      .trim();
  }
  return p
    .replace(/\/\s*mo\b/gi, "/ 月")
    .replace(/已售\s*Sold/gi, "已售")
    .replace(/已租\s*Leased/gi, "已租")
    .replace(/\bSold\b/gi, "已售")
    .replace(/\bLeased\b/gi, "已租")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function formatStatusForLang(status, lang) {
  const s = (status || "FOR SALE").trim().toUpperCase();
  if (lang === "en") {
    if (s.includes("即将") || s.includes("COMING")) return "COMING SOON";
    return s;
  }
  if (s.includes("SOLD OVER")) return "超叫价成交";
  if (s.includes("SOLD CONDITIONAL")) return "有条件售出";
  if (s.includes("SOLD FIRM")) return "确定售出";
  if (s.includes("SOLD")) return "已售成交";
  if (s.includes("LEASED CONDITIONAL")) return "有条件租出";
  if (s.includes("LEASED")) return "已成功出租";
  if (s.includes("FOR LEASE")) return "精选整租";
  if (s.includes("ASSIGNMENT")) return "楼花转让";
  if (s.includes("REDUCED")) return "最新调价";
  if (s.includes("OPEN HOUSE")) return "周末看房";
  if (s.includes("JUST LISTED")) return "新盘上市";
  if (s.includes("即将") || s.includes("COMING")) return "即将上市";
  if (s.includes("SUSPENDED")) return "暂停挂牌";
  if (s.includes("TERMINATED")) return "已撤盘";
  if (s.includes("EXPIRED")) return "挂牌到期";
  if (s.includes("FOR SALE")) return "精品在售";
  return status;
}

function formatAgentContactLine(agent, lang, includeEmail = true) {
  const parts = [];
  if (agent.phone) parts.push(agent.phone);
  if (lang === "zh" && agent.wechat) parts.push(`微信: ${agent.wechat}`);
  if (includeEmail && agent.email) parts.push(agent.email);
  return parts.join(" · ") || OFFICE.tel;
}

function getSocialMeta(listing, tplOverride) {
  const sz = SOCIAL_SIZES.find(s => s.id === state.socialSize) || SOCIAL_SIZES[0];
  const pt = SOCIAL_POST_TYPES.find(t => t.id === state.socialType) || SOCIAL_POST_TYPES[0];
  const customBadge = (state.socialCustomBadge || "").trim();
  const lang = getSocialLang(tplOverride);
  const activeTpl = tplOverride || state.socialTemplate;
  const isComingSoon = state.socialType === "coming_soon" || ["coming_soon", "classic_coming_soon", "classic_coming_soon_agent"].includes(activeTpl);
  const askVal = formatPriceForLang(listing.price, lang);
  const soldRaw = (listing.sold_price || "").trim() || listing.price;
  const soldVal = formatPriceForLang(soldRaw, lang);

  let price = askVal;
  let priceSub = "";
  if (isComingSoon) {
    price = "";
    priceSub = "";
  } else if (state.socialType === "sold") {
    price = soldVal ? (lang === "en" ? `SOLD ${soldVal}` : `成交价 ${soldVal}`) : "";
    priceSub = "";
  } else if (state.socialType === "sold_over") {
    price = soldVal ? (lang === "en" ? `SOLD ${soldVal}` : `成交价 ${soldVal}`) : "";
    priceSub = askVal ? (lang === "en" ? `Asking ${askVal}` : `原叫价 ${askVal}`) : "";
  }

  return {
    W: sz.w,
    H: sz.h,
    lang,
    badge: customBadge || (lang === "en" ? pt.badgeEn : pt.badgeZh),
    badgeColor: pt.color,
    city: formatCityForLang(listing.city, lang),
    price,
    priceSub,
    mls: isComingSoon ? "" : (listing.mls_number || ""),
    isComingSoon,
    specs: lang === "en"
      ? `${listing.beds || 1} Bed · ${listing.baths || 1} Bath · ${listing.parking || 0} Parking`
      : `${listing.beds || 1} 卧 · ${listing.baths || 1} 卫 · ${listing.parking || 0} 车位`
  };
}

function drawPortraitInCircle(ctx, img, cx, cy, r, borderW = 4, borderColor = "#ffffff") {
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.26)";
  ctx.shadowBlur = Math.round(r * 0.26);
  ctx.shadowOffsetY = Math.round(r * 0.08);
  ctx.beginPath();
  ctx.arc(cx, cy, r + borderW, 0, Math.PI * 2);
  ctx.fillStyle = borderColor;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = "#e2e8f0";
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  if (img) {
    const ir = img.width / img.height;
    let sx = 0, sy = 0, sw = img.width, sh = img.height;
    if (ir > 1) {
      sw = img.height;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width;
      // Top-bias vertical crop so head/forehead is never clipped off
      sy = Math.round((img.height - sh) * 0.08);
    }
    ctx.drawImage(img, sx, sy, sw, sh, cx - r, cy - r, r * 2, r * 2);
  }
  ctx.restore();
}

async function drawAgentCircleAvatar(ctx, agent, cx, cy, r, accent) {
  if (!state.socialShowAvatar) return;
  const avImg = await loadImage(agent.avatar_data || "");
  if (avImg) {
    drawPortraitInCircle(ctx, avImg, cx, cy, r, 4, "#ffffff");
    return;
  }
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.22)";
  ctx.shadowBlur = Math.round(r * 0.25);
  ctx.shadowOffsetY = Math.round(r * 0.08);
  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  {
    const grd = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    grd.addColorStop(0, accent || "#112041");
    grd.addColorStop(1, "#0b3b35");
    ctx.fillStyle = grd;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    ctx.fillStyle = "#ffffff";
    ctx.font = `900 ${Math.round(r * 0.72)}px -apple-system, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const initials = (agent.name || "AH").split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
    ctx.fillText(initials, cx, cy + 2);
  }
  ctx.restore();
}

// =====================================================================
// MASTER STUDIO CANVAS RENDERER
// =====================================================================
// Social Media 5-Second Animation & Video Export Engine
// =====================================================================
const SOCIAL_ANIM_MODES = [
  { id: "none", label: "静态" },
  { id: "float", label: "优雅上浮" },
  { id: "pan", label: "轻盈推拉" },
  { id: "breathe", label: "呼吸缩放" },
  { id: "slide", label: "杂志滑入" },
  { id: "fade", label: "极简淡入" }
];

const _socialAnim = {
  rafId: null,
  baseCanvas: null,
  durationMs: 5000,
  renderToken: 0
};

function stopSocialAnimLoop() {
  if (_socialAnim.rafId) {
    cancelAnimationFrame(_socialAnim.rafId);
    _socialAnim.rafId = null;
  }
}

function snapshotSocialBaseCanvas(canvas) {
  if (!canvas || !canvas.width || !canvas.height) return;
  if (!_socialAnim.baseCanvas) {
    _socialAnim.baseCanvas = document.createElement("canvas");
  }
  const base = _socialAnim.baseCanvas;
  base.width = canvas.width;
  base.height = canvas.height;
  const bctx = base.getContext("2d");
  bctx.clearRect(0, 0, base.width, base.height);
  bctx.drawImage(canvas, 0, 0);
}

function updateSocialAnimHud(elapsedSec) {
  const clamped = Math.max(0, Math.min(5.0, elapsedSec));
  state.socialAnimElapsed = clamped;
  const fill = document.getElementById("animProgressFill");
  if (fill) fill.style.width = `${(clamped / 5.0) * 100}%`;
  const label = document.getElementById("animTimeLabel");
  if (label) label.textContent = `${clamped.toFixed(1)}s / 5.0s`;
  if (state.socialAnimRecording) {
    const btn = document.getElementById("animExportBtn");
    if (btn) btn.textContent = `⏺ 录制中 ${clamped.toFixed(1)}s`;
  }
}

function syncSocialAnimPills() {
  document.querySelectorAll(".anim-mode-pill").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === state.socialAnim);
  });
}

function drawSocialAnimFrame(canvas, base, mode, elapsedSec) {
  if (!canvas || !base) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  const p = Math.max(0, Math.min(1, elapsedSec / 5.0));
  const easeOutCubic = x => 1 - Math.pow(1 - x, 3);
  const easeOutQuart = x => 1 - Math.pow(1 - x, 4);

  ctx.save();
  ctx.clearRect(0, 0, w, h);

  if (mode === "none") {
    ctx.drawImage(base, 0, 0);
    ctx.restore();
    return;
  }

  // Clean dark editorial backdrop during intro fades/slides
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, w, h);

  let scale = 1;
  let dx = 0;
  let dy = 0;
  let alpha = 1;
  let sheenPos = -1;

  if (mode === "float") {
    const tEnter = Math.min(1, elapsedSec / 1.35);
    const eEnter = easeOutCubic(tEnter);
    dy = (1 - eEnter) * Math.round(h * 0.045);
    scale = 1.045 - 0.045 * easeOutCubic(p);
    alpha = 0.08 + 0.92 * Math.min(1, elapsedSec / 0.85);
    if (elapsedSec >= 1.2 && elapsedSec <= 3.6) {
      sheenPos = (elapsedSec - 1.2) / 2.4;
    }
  } else if (mode === "pan") {
    scale = 1.0 + 0.085 * p;
    dx = (-0.018 + 0.036 * p) * w;
    alpha = 0.25 + 0.75 * Math.min(1, elapsedSec / 0.45);
  } else if (mode === "breathe") {
    const wave = Math.sin(Math.PI * p);
    scale = 1.0 + 0.048 * wave;
    alpha = 0.35 + 0.65 * Math.min(1, elapsedSec / 0.4);
    if (elapsedSec >= 1.0 && elapsedSec <= 4.0) {
      sheenPos = (elapsedSec - 1.0) / 3.0;
    }
  } else if (mode === "slide") {
    const tSlide = Math.min(1, elapsedSec / 1.25);
    const eSlide = easeOutQuart(tSlide);
    dx = (1 - eSlide) * Math.round(w * 0.11);
    scale = 1.03 - 0.03 * easeOutCubic(p);
    alpha = Math.min(1, elapsedSec / 0.65);
    if (elapsedSec >= 1.3 && elapsedSec <= 3.5) {
      sheenPos = (elapsedSec - 1.3) / 2.2;
    }
  } else if (mode === "fade") {
    alpha = easeOutCubic(Math.min(1, elapsedSec / 1.55));
    scale = 1.04 - 0.04 * easeOutCubic(p);
  }

  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.translate(w / 2 + dx, h / 2 + dy);
  ctx.scale(scale, scale);
  ctx.drawImage(base, -w / 2, -h / 2, w, h);
  ctx.restore();

  // Subtle luxury diagonal light sheen
  if (sheenPos >= 0 && sheenPos <= 1) {
    ctx.save();
    const sx = (sheenPos * 1.8 - 0.4) * w;
    const grad = ctx.createLinearGradient(sx - w * 0.18, 0, sx + w * 0.18, h * 0.45);
    grad.addColorStop(0, "rgba(255,255,255,0)");
    grad.addColorStop(0.5, "rgba(255,255,255,0.14)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }
}

function playSocialAnim(onComplete) {
  stopSocialAnimLoop();
  const canvas = document.getElementById("studioCanvas");
  const base = _socialAnim.baseCanvas;
  if (!canvas || !base) {
    if (onComplete) onComplete();
    return;
  }
  if (state.socialAnim === "none") {
    drawSocialAnimFrame(canvas, base, "none", 5.0);
    updateSocialAnimHud(5.0);
    if (onComplete) onComplete();
    return;
  }

  const startTs = performance.now();
  const mode = state.socialAnim;

  function tick(now) {
    const elapsedMs = now - startTs;
    const elapsedSec = Math.min(5.0, elapsedMs / 1000);
    drawSocialAnimFrame(canvas, base, mode, elapsedSec);
    updateSocialAnimHud(elapsedSec);
    if (elapsedMs < _socialAnim.durationMs) {
      _socialAnim.rafId = requestAnimationFrame(tick);
    } else {
      _socialAnim.rafId = null;
      drawSocialAnimFrame(canvas, base, mode, 5.0);
      updateSocialAnimHud(5.0);
      if (onComplete) onComplete();
    }
  }
  _socialAnim.rafId = requestAnimationFrame(tick);
}

window.setSocialAnim = function (mode) {
  if (state.socialAnimRecording) return;
  state.socialAnim = mode;
  syncSocialAnimPills();
  if (mode === "none") {
    stopSocialAnimLoop();
    const canvas = document.getElementById("studioCanvas");
    if (canvas && _socialAnim.baseCanvas) {
      drawSocialAnimFrame(canvas, _socialAnim.baseCanvas, "none", 5.0);
    }
    updateSocialAnimHud(5.0);
  } else {
    playSocialAnim();
  }
};

window.replaySocialAnim = function () {
  if (state.socialAnimRecording) return;
  if (state.socialAnim === "none") {
    state.socialAnim = "float";
    syncSocialAnimPills();
  }
  playSocialAnim();
};

window.exportSocialVideo5s = function () {
  if (state.socialAnimRecording) return;
  const canvas = document.getElementById("studioCanvas");
  if (!canvas || !_socialAnim.baseCanvas) return;
  if (typeof canvas.captureStream !== "function" || typeof MediaRecorder === "undefined") {
    return toast("当前浏览器暂不支持导出视频，建议使用 Chrome 或最新版 Safari");
  }

  if (state.socialAnim === "none") {
    state.socialAnim = "float";
    syncSocialAnimPills();
    toast("已自动启用「优雅上浮」动效，正在录制 5 秒视频…");
  } else {
    toast("正在录制 5 秒高清动效视频，请稍候…");
  }

  const mimeCandidates = [
    "video/mp4;codecs=avc1.42E01E",
    "video/mp4",
    "video/webm;codecs=vp9",
    "video/webm;codecs=vp8",
    "video/webm"
  ];
  const chosenMime = mimeCandidates.find(m => {
    try { return MediaRecorder.isTypeSupported(m); } catch (e) { return false; }
  }) || "";

  let stream;
  try {
    stream = canvas.captureStream(30);
  } catch (err) {
    return toast("当前图片受跨域限制无法录屏，请点击左侧「上传」使用本地照片后再导出视频");
  }

  let recorder;
  try {
    const opts = { videoBitsPerSecond: 6000000 };
    if (chosenMime) opts.mimeType = chosenMime;
    recorder = new MediaRecorder(stream, opts);
  } catch (err) {
    return toast("浏览器初始化视频录制器失败，请尝试使用 Chrome 导出");
  }

  const chunks = [];
  state.socialAnimRecording = true;
  const btn = document.getElementById("animExportBtn");
  if (btn) {
    btn.disabled = true;
    btn.textContent = "⏺ 录制中 0.0s";
  }

  recorder.ondataavailable = e => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  recorder.onstop = async () => {
    state.socialAnimRecording = false;
    const exportBtn = document.getElementById("animExportBtn");
    try {
      stream.getTracks().forEach(t => t.stop());
    } catch (e) {}
    if (!chunks.length) {
      if (exportBtn) { exportBtn.disabled = false; exportBtn.textContent = "🎬 导出 5 秒视频"; }
      return toast("视频录制未生成数据，请重试");
    }
    const finalMime = recorder.mimeType || chosenMime || "video/webm";
    const ext = finalMime.includes("mp4") ? "mp4" : "webm";
    const blob = new Blob(chunks, { type: finalMime });
    const l = getCurrentListing();
    const safeAddr = (l.address || "design").replace(/[^\w\u4e00-\u9fa5-]+/g, "_");
    const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const fname = `Avision_5s_${state.socialAnim}_${safeAddr}_${stamp}.${ext}`;
    if (window.isGoogleDriveConfigured && window.isGoogleDriveConfigured()) {
      if (exportBtn) { exportBtn.disabled = true; exportBtn.textContent = "☁️ 正在存入 Drive..."; }
      const uploaded = await window.uploadBlobToGoogleDrive(blob, fname, "5秒动效视频", null);
      if (exportBtn) { exportBtn.disabled = false; exportBtn.textContent = "🎬 导出 5 秒视频"; }
      if (uploaded) return;
    }
    if (exportBtn) { exportBtn.disabled = false; exportBtn.textContent = "🎬 导出 5 秒视频"; }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fname;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast(`已导出 5 秒动效视频（${ext.toUpperCase()}）：` + fname);
  };

  recorder.start(100);
  playSocialAnim(() => {
    setTimeout(() => {
      if (recorder.state !== "inactive") recorder.stop();
    }, 120);
  });
};

// =====================================================================
async function renderActiveStudioCanvas() {
  stopSocialAnimLoop();
  const canvas = document.getElementById("studioCanvas");
  if (!canvas) return;
  const myToken = ++_socialAnim.renderToken;
  const listing = getCurrentListing();
  const agent = getCurrentAgent();
  const cw = COLORWAYS[state.posterColorway] || COLORWAYS.blue;

  if (state.mktSub === "posters") {
    if (state.socialTemplate === "coming_soon") await renderComingSoonPoster(canvas, listing, agent, cw);
    else if (state.socialTemplate === "photo_overlay") await renderPhotoOverlay(canvas, listing, agent, cw);
    else if (state.socialTemplate === "magazine_bold") await renderMagazineBold(canvas, listing, agent, cw);
    else if (state.socialTemplate === "brand_triptych") await renderBrandTriptych(canvas, listing, agent, cw);
    else if (state.socialTemplate === "classic_for_rent") await renderClassicForRent(canvas, listing, agent, cw);
    else if (state.socialTemplate === "classic_for_sale") await renderClassicForSale(canvas, listing, agent, cw);
    else if (state.socialTemplate === "classic_coming_soon") await renderClassicComingSoon(canvas, listing, agent, cw);
    else if (state.socialTemplate === "classic_coming_soon_agent") await renderClassicComingSoonAgent(canvas, listing, agent, cw);
    else if (state.socialTemplate === "classic_sold") await renderClassicSold(canvas, listing, agent, cw);
    else if (state.socialTemplate === "classic_sold_over") await renderClassicSoldOver(canvas, listing, agent, cw);
    else if (state.socialTemplate === "classic_leased") await renderClassicLeased(canvas, listing, agent, cw);
    else if (state.socialTemplate === "classic_leased_gold") await renderClassicLeasedGold(canvas, listing, agent, cw);
    else await renderGradientPanel(canvas, listing, agent, cw);

    if (myToken !== _socialAnim.renderToken) return;
    snapshotSocialBaseCanvas(canvas);
    if (state.socialAnim !== "none") {
      playSocialAnim();
    } else {
      updateSocialAnimHud(5.0);
    }
    return;
  }
  if (state.mktSub === "weekly") return renderWeeklyPicks(canvas, agent, cw);
  if (state.mktSub === "holiday") return renderHolidayPoster(canvas, agent, cw);
  if (state.mktSub === "precon") return renderPreconPoster(canvas, agent, cw);
  if (state.mktSub === "ppt") return renderListingPpt(canvas, listing, agent);
  if (state.mktSub === "brochure") return renderOpenHouseBrochure(canvas, listing, agent, cw);
  if (state.mktSub === "farming") return renderFarmingFlyer(canvas, listing, agent, cw);
  if (state.mktSub === "report") return renderSellerReport(canvas, listing, agent, cw);
  if (state.mktSub === "cards") return renderBusinessCard(canvas, agent);
  if (state.mktSub === "signs") return renderSign(canvas, agent, listing);
  if (state.mktSub === "package") return renderPackagePage(state.packagePreviewId || "pkg_cover", agent, listing, canvas);
  if (state.mktSub === "recruiting") return renderRecruitingStudio(canvas, agent, cw);
}

// Emily-Style Template 1: 渐变面板 (Gradient Panel)
async function renderGradientPanel(canvas, listing, agent, cw) {
  const { W, H, lang, badge, city, price, priceSub, specs, mls } = getSocialMeta(listing);
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const accent = cw.primary === "#ffffff" ? "#112041" : cw.primary;
  const scale = Math.min(W, H) / 1080;
  const isWide = W > H * 1.2;

  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(0, 0, W, H);

  const photos = listing.photos && listing.photos.length ? listing.photos : [];
  const mainPhoto = await loadImage(photos[state.socialPhotoIndex % Math.max(1, photos.length)] || "");

  if (isWide) {
    const splitX = Math.round(W * 0.54);
    drawCoverImage(ctx, mainPhoto, 0, 0, splitX + 40, H);
    const grd = ctx.createLinearGradient(splitX - 100, 0, splitX + 40, 0);
    grd.addColorStop(0, "rgba(255,255,255,0)");
    grd.addColorStop(1, "#ffffff");
    ctx.fillStyle = grd;
    ctx.fillRect(splitX - 100, 0, 140, H);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(splitX + 38, 0, W - splitX, H);

    const lx = splitX + Math.round(36 * scale);
    const padY = Math.round(56 * scale);
    const maxColW = W - lx - Math.round(36 * scale);
    ctx.save();
    ctx.font = `800 ${Math.round(23 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
    const bw = Math.min(maxColW, Math.max(Math.round(240 * scale), ctx.measureText(badge).width + Math.round(44 * scale)));
    roundRectPath(ctx, lx, padY, bw, Math.round(48 * scale), 24 * scale);
    ctx.fillStyle = "#0f172a"; ctx.fill();
    ctx.fillStyle = "#ffffff";
    drawFittedText(ctx, badge, lx + 22 * scale, padY + 31 * scale, bw - 44 * scale, s => `800 ${s}px -apple-system, 'PingFang SC', sans-serif`, 23 * scale, 13 * scale);
    ctx.restore();

    ctx.fillStyle = "#0f172a";
    if (price) {
      drawFittedText(ctx, price, lx, padY + 124 * scale, maxColW, s => `900 ${s}px -apple-system, sans-serif`, 62 * scale, 30 * scale);
      if (priceSub) {
        ctx.fillStyle = "#b45309";
        drawFittedText(ctx, priceSub, lx, padY + 160 * scale, maxColW, s => `700 ${s}px -apple-system, 'PingFang SC', sans-serif`, 24 * scale, 14 * scale);
      }
    }
    const wOff = price ? (priceSub ? 204 : 184) : 122;
    ctx.fillStyle = "#0f172a";
    drawFittedText(ctx, (listing.address || "").toUpperCase(), lx, padY + wOff * scale, maxColW, s => `800 ${s}px -apple-system, 'PingFang SC', sans-serif`, price ? 32 * scale : 38 * scale, 18 * scale);
    ctx.fillStyle = "#475569";
    drawFittedText(ctx, city, lx, padY + (wOff + 44) * scale, maxColW, s => `600 ${s}px -apple-system, 'PingFang SC', sans-serif`, 25 * scale, 15 * scale);
    drawFittedText(ctx, specs, lx, padY + (wOff + 86) * scale, maxColW, s => `600 ${s}px -apple-system, sans-serif`, 23 * scale, 14 * scale);
    if (!price && mls) {
      ctx.fillStyle = "#64748b";
      drawFittedText(ctx, `MLS® ${mls}`, lx, padY + (wOff + 128) * scale, maxColW, s => `600 ${s}px -apple-system, sans-serif`, 21 * scale, 13 * scale);
    }

    const logoW = getTintedLogo("#ffffff");
    if (logoW) {
      const lh = Math.round(72 * scale), lw = (logoW.width / logoW.height) * lh;
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = 12;
      ctx.drawImage(logoW, 38 * scale, 34 * scale, lw, lh);
      ctx.restore();
    }

    const avR = Math.round(84 * scale);
    const avReserve = state.socialShowAvatar ? (avR * 2 + Math.round(32 * scale)) : 0;
    const footMaxW = Math.max(120, maxColW - avReserve);
    ctx.fillStyle = "#1e293b";
    drawFittedText(ctx, `${agent.name} · ${OFFICE.company}`, lx, H - 98 * scale, footMaxW, s => `700 ${s}px -apple-system, sans-serif`, 22 * scale, 13 * scale);
    ctx.fillStyle = "#64748b";
    drawFittedText(ctx, formatAgentContactLine(agent, lang), lx, H - 62 * scale, footMaxW, s => `500 ${s}px -apple-system, sans-serif`, 19 * scale, 12 * scale);

    await drawAgentCircleAvatar(ctx, agent, W - 36 * scale - avR, H - 108 * scale, avR, accent);
    return;
  }

  const photoH = Math.round(H * (price ? 0.61 : 0.67));
  drawCoverImage(ctx, mainPhoto, 0, 0, W, photoH);
  const grd = ctx.createLinearGradient(0, photoH - Math.round(140 * scale), 0, photoH + 10);
  grd.addColorStop(0, "rgba(255,255,255,0)");
  grd.addColorStop(0.75, "rgba(255,255,255,0.92)");
  grd.addColorStop(1, "#ffffff");
  ctx.fillStyle = grd;
  ctx.fillRect(0, photoH - Math.round(140 * scale), W, Math.round(150 * scale));

  const topLogo = getTintedLogo("#ffffff");
  if (topLogo) {
    const lh = Math.round(74 * scale), lw = (topLogo.width / topLogo.height) * lh;
    ctx.save(); ctx.shadowColor = "rgba(0,0,0,0.48)"; ctx.shadowBlur = 14;
    ctx.drawImage(topLogo, 44 * scale, 36 * scale, lw, lh);
    ctx.restore();
  }

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, photoH, W, H - photoH);

  const lx = Math.round(54 * scale);
  const fullW = W - lx * 2;
  const topY = photoH - Math.round(28 * scale);

  ctx.save();
  ctx.font = `800 ${Math.round(25 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  const bw = Math.min(fullW, Math.max(240 * scale, ctx.measureText(badge).width + 48 * scale));
  roundRectPath(ctx, lx, topY, bw, Math.round(50 * scale), 25 * scale);
  ctx.fillStyle = "#0f172a"; ctx.fill();
  ctx.fillStyle = "#ffffff";
  drawFittedText(ctx, badge, lx + 24 * scale, topY + 33 * scale, bw - 48 * scale, s => `800 ${s}px -apple-system, 'PingFang SC', sans-serif`, 25 * scale, 14 * scale);
  ctx.restore();

  const avR = Math.round(118 * scale);
  const avReserve = state.socialShowAvatar ? (avR * 2 + Math.round(28 * scale)) : 0;
  const qrReserve = state.socialShowQr ? Math.round(112 * scale) : 0;
  const textMaxW = Math.max(200, fullW - (state.socialShowAvatar ? avR * 2 + Math.round(24 * scale) : 0));
  const footMaxW = Math.max(180, fullW - avReserve - qrReserve);

  ctx.fillStyle = "#0f172a";
  if (price) {
    drawFittedText(ctx, price, lx, topY + 122 * scale, textMaxW, s => `900 ${s}px -apple-system, sans-serif`, 68 * scale, 32 * scale);
    if (priceSub) {
      ctx.fillStyle = "#b45309";
      drawFittedText(ctx, priceSub, lx, topY + 156 * scale, textMaxW, s => `700 ${s}px -apple-system, 'PingFang SC', sans-serif`, 24 * scale, 14 * scale);
    }
  }
  const pOff = price ? (priceSub ? 196 : 176) : 108;
  ctx.fillStyle = "#0f172a";
  drawFittedText(ctx, (listing.address || "").toUpperCase(), lx, topY + pOff * scale, textMaxW, s => `800 ${s}px -apple-system, 'PingFang SC', sans-serif`, price ? 32 * scale : 38 * scale, 18 * scale);

  ctx.fillStyle = "#475569";
  drawFittedText(ctx, `${city}  ·  ${specs}`, lx, topY + (pOff + 44) * scale, textMaxW, s => `600 ${s}px -apple-system, 'PingFang SC', sans-serif`, 26 * scale, 15 * scale);
  if (!price && mls) {
    ctx.fillStyle = "#64748b";
    drawFittedText(ctx, `MLS® ${mls}`, lx, topY + (pOff + 82) * scale, textMaxW, s => `600 ${s}px -apple-system, sans-serif`, 21 * scale, 13 * scale);
  }

  const sepY = H - Math.round(135 * scale);
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(lx, sepY); ctx.lineTo(lx + footMaxW, sepY); ctx.stroke();

  ctx.fillStyle = accent;
  drawFittedText(ctx, `${agent.name} · ${OFFICE.company}`, lx, sepY + 42 * scale, footMaxW, s => `800 ${s}px -apple-system, sans-serif`, 25 * scale, 14 * scale);
  ctx.fillStyle = "#64748b";
  drawFittedText(ctx, formatAgentContactLine(agent, lang), lx, sepY + 76 * scale, footMaxW, s => `500 ${s}px -apple-system, sans-serif`, 21 * scale, 12 * scale);

  if (state.socialShowDisclaimer) {
    ctx.fillStyle = "#94a3b8";
    drawFittedText(ctx, OFFICE.disclaimer, lx, H - 18 * scale, footMaxW, s => `500 ${s}px -apple-system, sans-serif`, 14 * scale, 10 * scale);
  }

  await drawAgentCircleAvatar(ctx, agent, W - lx - avR, H - Math.round(150 * scale), avR, accent);
  if (state.socialShowQr) {
    const qrSz = Math.round(92 * scale);
    const qrX = state.socialShowAvatar ? (W - lx - avR * 2 - qrSz - 18 * scale) : (W - lx - qrSz);
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", qrX, H - Math.round(170 * scale), qrSz);
  }
}

// Emily-Style Template 2: 照片叠字 (Photo Overlay)
async function renderPhotoOverlay(canvas, listing, agent, cw) {
  const { W, H, lang, badge, city, price, priceSub, specs } = getSocialMeta(listing);
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const accent = cw.primary === "#ffffff" ? "#112041" : cw.primary;
  const scale = Math.min(W, H) / 1080;

  const photos = listing.photos && listing.photos.length ? listing.photos : [];
  const mainPhoto = await loadImage(photos[state.socialPhotoIndex % Math.max(1, photos.length)] || "");
  drawCoverImage(ctx, mainPhoto, 0, 0, W, H);

  const grd = ctx.createLinearGradient(0, Math.round(H * 0.36), 0, H);
  grd.addColorStop(0, "rgba(15, 23, 42, 0)");
  grd.addColorStop(0.45, "rgba(15, 23, 42, 0.62)");
  grd.addColorStop(1, "rgba(10, 18, 32, 0.94)");
  ctx.fillStyle = grd;
  ctx.fillRect(0, Math.round(H * 0.36), W, Math.round(H * 0.64));

  const logo = getTintedLogo("#ffffff");
  if (logo) {
    const lh = Math.round(78 * scale), lw = (logo.width / logo.height) * lh;
    ctx.save(); ctx.globalAlpha = 0.95; ctx.shadowColor = "rgba(0,0,0,0.45)"; ctx.shadowBlur = 14;
    ctx.drawImage(logo, 48 * scale, 40 * scale, lw, lh);
    ctx.restore();
  }

  const lx = Math.round(54 * scale);
  const fullW = W - lx * 2;
  const avR = Math.round(116 * scale);
  const avReserve = state.socialShowAvatar ? (avR * 2 + Math.round(28 * scale)) : 0;
  const qrReserve = state.socialShowQr ? Math.round(112 * scale) : 0;
  const textMaxW = Math.max(200, fullW - (state.socialShowAvatar ? avR * 2 + Math.round(24 * scale) : 0));
  const footMaxW = Math.max(180, fullW - avReserve - qrReserve);
  const by = H - Math.round((price ? 345 : 292) * scale);

  ctx.save();
  ctx.font = `800 ${Math.round(25 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  const bw = Math.min(fullW, Math.max(240 * scale, ctx.measureText(badge).width + 46 * scale));
  roundRectPath(ctx, lx, by, bw, Math.round(50 * scale), 25 * scale);
  ctx.fillStyle = "rgba(255,255,255,0.22)"; ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = "#ffffff";
  drawFittedText(ctx, badge, lx + 23 * scale, by + 33 * scale, bw - 46 * scale, s => `800 ${s}px -apple-system, 'PingFang SC', sans-serif`, 25 * scale, 14 * scale);
  ctx.restore();

  ctx.fillStyle = "#ffffff";
  if (price) {
    drawFittedText(ctx, price, lx, by + 122 * scale, textMaxW, s => `900 ${s}px -apple-system, sans-serif`, 70 * scale, 32 * scale);
    if (priceSub) {
      ctx.fillStyle = "#fde047";
      drawFittedText(ctx, priceSub, lx, by + 156 * scale, textMaxW, s => `700 ${s}px -apple-system, 'PingFang SC', sans-serif`, 24 * scale, 14 * scale);
    }
  }
  const oOff = price ? (priceSub ? 196 : 176) : 108;
  ctx.fillStyle = "#ffffff";
  drawFittedText(ctx, (listing.address || "").toUpperCase(), lx, by + oOff * scale, textMaxW, s => `800 ${s}px -apple-system, 'PingFang SC', sans-serif`, price ? 32 * scale : 38 * scale, 18 * scale);
  ctx.fillStyle = "rgba(255,255,255,0.88)";
  drawFittedText(ctx, `${city}  ·  ${specs}`, lx, by + (oOff + 42) * scale, footMaxW, s => `600 ${s}px -apple-system, 'PingFang SC', sans-serif`, 26 * scale, 15 * scale);

  ctx.fillStyle = "#facc15";
  drawFittedText(ctx, `${agent.name} · ${OFFICE.company}`, lx, H - 82 * scale, footMaxW, s => `800 ${s}px -apple-system, sans-serif`, 25 * scale, 14 * scale);
  ctx.fillStyle = "rgba(255,255,255,0.82)";
  drawFittedText(ctx, formatAgentContactLine(agent, lang), lx, H - 46 * scale, footMaxW, s => `500 ${s}px -apple-system, sans-serif`, 21 * scale, 12 * scale);

  await drawAgentCircleAvatar(ctx, agent, W - lx - avR, H - Math.round(148 * scale), avR, accent);
  if (state.socialShowQr) {
    const qrSz = Math.round(90 * scale);
    const qrX = state.socialShowAvatar ? (W - lx - avR * 2 - qrSz - 18 * scale) : (W - lx - qrSz);
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", qrX, H - Math.round(168 * scale), qrSz);
  }
}

// Emily-Style Template 3: 杂志大字 (Magazine Bold)
async function renderMagazineBold(canvas, listing, agent, cw) {
  const { W, H, lang, badge, city, price, priceSub, specs, mls } = getSocialMeta(listing);
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const accent = cw.primary === "#ffffff" ? "#112041" : cw.primary;
  const scale = Math.min(W, H) / 1080;

  const photos = listing.photos && listing.photos.length ? listing.photos : [];
  const mainPhoto = await loadImage(photos[state.socialPhotoIndex % Math.max(1, photos.length)] || "");
  const splitY = Math.round(H * (price ? 0.56 : 0.62));
  drawCoverImage(ctx, mainPhoto, 0, 0, W, splitY);

  const logo = getTintedLogo("#ffffff");
  if (logo) {
    const lh = Math.round(74 * scale), lw = (logo.width / logo.height) * lh;
    ctx.save(); ctx.globalAlpha = 0.94; ctx.shadowColor = "rgba(0,0,0,0.48)"; ctx.shadowBlur = 14;
    ctx.drawImage(logo, 46 * scale, 36 * scale, lw, lh);
    ctx.restore();
  }

  ctx.fillStyle = "#0b0f17";
  ctx.fillRect(0, splitY, W, H - splitY);

  const lx = Math.round(54 * scale);
  const fullW = W - lx * 2;
  const avR = Math.round(112 * scale);
  const avReserve = state.socialShowAvatar ? (avR * 2 + Math.round(28 * scale)) : 0;
  const qrReserve = state.socialShowQr ? Math.round(112 * scale) : 0;
  const textMaxW = Math.max(200, fullW - (state.socialShowAvatar ? avR * 2 + Math.round(24 * scale) : 0));
  const footMaxW = Math.max(180, fullW - avReserve - qrReserve);

  const headText = badge.split("·")[0].trim();
  ctx.fillStyle = "#facc15";
  drawFittedText(ctx, headText, lx, splitY + (price ? 84 : 92) * scale, textMaxW, s => `900 ${s}px Impact, 'Arial Narrow', -apple-system, sans-serif`, price ? 76 * scale : 84 * scale, 38 * scale);

  ctx.fillStyle = "#ffffff";
  if (price) {
    drawFittedText(ctx, price, lx, splitY + 148 * scale, textMaxW, s => `900 ${s}px -apple-system, sans-serif`, 54 * scale, 28 * scale);
    if (priceSub) {
      ctx.fillStyle = "#fde047";
      drawFittedText(ctx, priceSub, lx, splitY + 180 * scale, footMaxW, s => `700 ${s}px -apple-system, 'PingFang SC', sans-serif`, 22 * scale, 13 * scale);
    }
  }
  const mOff = price ? (priceSub ? 218 : 200) : 154;
  ctx.fillStyle = "#f8fafc";
  drawFittedText(ctx, `${(listing.address || "").toUpperCase()} · ${city}`, lx, splitY + mOff * scale, footMaxW, s => `700 ${s}px -apple-system, 'PingFang SC', sans-serif`, price ? 28 * scale : 34 * scale, 16 * scale);

  ctx.fillStyle = "#94a3b8";
  drawFittedText(ctx, `${specs}${mls ? `  |  MLS® ${mls}` : ""}`, lx, splitY + (mOff + 44) * scale, footMaxW, s => `600 ${s}px -apple-system, sans-serif`, 24 * scale, 13 * scale);

  const divY = H - Math.round(92 * scale);
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(lx, divY); ctx.lineTo(lx + footMaxW, divY); ctx.stroke();

  ctx.fillStyle = "#ffffff";
  drawFittedText(ctx, `${agent.name} · ${OFFICE.company} · ${agent.phone}`, lx, H - 48 * scale, footMaxW, s => `800 ${s}px -apple-system, sans-serif`, 24 * scale, 13 * scale);

  await drawAgentCircleAvatar(ctx, agent, W - lx - avR, H - Math.round(146 * scale), avR, accent);
  if (state.socialShowQr) {
    const qrSz = Math.round(88 * scale);
    const qrX = state.socialShowAvatar ? (W - lx - avR * 2 - qrSz - 18 * scale) : (W - lx - qrSz);
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", qrX, H - Math.round(166 * scale), qrSz);
  }
}

// Emily-Style Template 4: 四宫格 (Four Grid)
async function renderFourGrid(canvas, listing, agent, cw) {
  const { W, H, badge, specs } = getSocialMeta(listing);
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const accent = cw.primary === "#ffffff" ? "#112041" : cw.primary;
  const scale = Math.min(W, H) / 1080;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  const photos = listing.photos && listing.photos.length ? listing.photos : [];
  const gridH = Math.round(H * 0.56);
  const gap = Math.round(12 * scale);
  const cellW = Math.round((W - gap * 3) / 2);
  const cellH = Math.round((gridH - gap * 3) / 2);

  for (let i = 0; i < 4; i++) {
    const col = i % 2, row = Math.floor(i / 2);
    const x = gap + col * (cellW + gap);
    const y = gap + row * (cellH + gap);
    const imgSrc = photos[i % Math.max(1, photos.length)] || "";
    const img = await loadImage(imgSrc);
    ctx.save();
    roundRectPath(ctx, x, y, cellW, cellH, 10 * scale);
    ctx.clip();
    drawCoverImage(ctx, img, x, y, cellW, cellH, `照片 ${i + 1}`);
    ctx.restore();
  }

  const lx = Math.round(54 * scale);
  const topY = gridH + Math.round(28 * scale);

  ctx.save();
  ctx.font = `800 ${Math.round(21 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  const bw = Math.max(250 * scale, ctx.measureText(badge).width + 40 * scale);
  roundRectPath(ctx, lx, topY, bw, Math.round(44 * scale), 22 * scale);
  ctx.fillStyle = "#0f172a"; ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.fillText(badge, lx + 20 * scale, topY + 29 * scale);
  ctx.restore();

  ctx.fillStyle = "#0f172a";
  ctx.font = `900 ${Math.round(70 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(listing.price || "", lx, topY + 116 * scale);
  ctx.font = `800 ${Math.round(30 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText((listing.address || "").toUpperCase(), lx, topY + 168 * scale);
  ctx.fillStyle = "#475569";
  ctx.font = `600 ${Math.round(24 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText(`${listing.city || ""}  ·  ${specs}`, lx, topY + 208 * scale);

  ctx.fillStyle = accent;
  ctx.font = `800 ${Math.round(23 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(`${agent.name} · ${OFFICE.company}`, lx, H - 76 * scale);
  ctx.fillStyle = "#64748b";
  ctx.font = `500 ${Math.round(20 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(`${agent.phone} · ${agent.email}`, lx, H - 42 * scale);

  const avR = Math.round(86 * scale);
  await drawAgentCircleAvatar(ctx, agent, W - lx - avR, H - Math.round(122 * scale), avR, accent);
}

// 1.5A Brand Editorial Split Card (品牌双拼卡片)
async function renderBrandEditorial(canvas, listing, agent, cw) {
  const ctx = canvas.getContext("2d");
  const { W, H, badge, specs } = getSocialMeta(listing);
  canvas.width = W; canvas.height = H;
  const scale = Math.min(W, H) / 1080;
  const isWide = W > H * 1.2;
  const isWhite = cw.primary.toLowerCase() === "#ffffff";
  const brandBg = isWhite ? "#f4f6f9" : cw.primary;
  const brandAccent = isWhite ? "#112041" : cw.primary;
  const brandInk = isWhite ? "#112041" : cw.textOnPrimary;

  ctx.fillStyle = brandBg;
  ctx.fillRect(0, 0, W, H);
  drawHalftoneWave(ctx, 0, 0, W, H, cw.secondary, isWhite ? 0.14 : 0.2);

  const photos = listing.photos || [];
  const heroUrl = photos.length ? photos[state.socialPhotoIndex % photos.length] : null;
  const img = await loadImage(heroUrl);
  const pad = Math.round(48 * scale);
  const logo = getTintedLogo(brandInk);

  if (isWide) {
    const leftW = Math.round(W * 0.56);
    const photoH = H - pad * 2;
    ctx.save();
    roundRectPath(ctx, pad, pad, leftW - pad, photoH, Math.round(20 * scale));
    ctx.clip();
    drawCoverImage(ctx, img, pad, pad, leftW - pad, photoH, "Property Photo");
    ctx.restore();
    ctx.strokeStyle = cw.secondary;
    ctx.lineWidth = Math.max(2, Math.round(3 * scale));
    roundRectPath(ctx, pad, pad, leftW - pad, photoH, Math.round(20 * scale));
    ctx.stroke();

    const cardX = leftW + Math.round(24 * scale);
    const cardW = W - cardX - pad;
    const cardH = H - pad * 2;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.16)";
    ctx.shadowBlur = Math.round(24 * scale);
    ctx.fillStyle = "#ffffff";
    roundRectPath(ctx, cardX, pad, cardW, cardH, Math.round(20 * scale));
    ctx.fill();
    ctx.restore();

    const inPad = Math.round(34 * scale);
    const cx = cardX + inPad;
    const darkLogo = getTintedLogo(brandAccent);
    if (darkLogo) {
      const lw = Math.round(145 * scale);
      const lh = Math.round((darkLogo.height / darkLogo.width) * lw);
      ctx.drawImage(darkLogo, cx, pad + inPad, lw, lh);
    }
    ctx.fillStyle = brandAccent;
    const badgeH = Math.round(38 * scale);
    ctx.font = `800 ${Math.round(18 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
    const bw = ctx.measureText(badge).width + Math.round(32 * scale);
    roundRectPath(ctx, cardX + cardW - inPad - bw, pad + inPad, bw, badgeH, Math.round(19 * scale));
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(badge, cardX + cardW - inPad - bw / 2, pad + inPad + Math.round(25 * scale));
    ctx.textAlign = "left";

    ctx.fillStyle = brandAccent;
    ctx.font = `900 ${Math.round(58 * scale)}px 'Playfair Display', Georgia, serif`;
    ctx.fillText(listing.price || "", cx, pad + Math.round(158 * scale));

    ctx.fillStyle = cw.ink;
    ctx.font = `700 ${Math.round(28 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
    ctx.fillText(listing.address || "", cx, pad + Math.round(204 * scale));
    ctx.fillStyle = cw.secondary;
    ctx.font = `600 ${Math.round(20 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
    ctx.fillText(listing.city || "", cx, pad + Math.round(238 * scale));

    ctx.fillStyle = brandBg;
    roundRectPath(ctx, cx, pad + Math.round(262 * scale), cardW - inPad * 2, Math.round(44 * scale), Math.round(10 * scale));
    ctx.fill();
    ctx.fillStyle = brandAccent;
    ctx.font = `700 ${Math.round(18 * scale)}px -apple-system, sans-serif`;
    ctx.fillText(specs, cx + Math.round(16 * scale), pad + Math.round(291 * scale));

    const footY = pad + cardH - inPad;
    const avR = Math.round(44 * scale);
    const avX = cx + avR;
    const avY = footY - avR - (state.socialShowDisclaimer ? Math.round(26 * scale) : 0);
    await drawAgentCircleAvatar(ctx, agent, avX, avY, avR, brandAccent);
    const textX = state.socialShowAvatar ? avX + avR + Math.round(18 * scale) : cx;
    ctx.fillStyle = brandAccent;
    ctx.font = `800 ${Math.round(22 * scale)}px -apple-system, sans-serif`;
    ctx.fillText(agent.name, textX, avY - Math.round(6 * scale));
    ctx.fillStyle = cw.ink;
    ctx.font = `500 ${Math.round(17 * scale)}px -apple-system, sans-serif`;
    ctx.fillText(agent.phone, textX, avY + Math.round(20 * scale));
    if (state.socialShowQr) {
      const qrSize = Math.round(74 * scale);
      drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", cardX + cardW - inPad - qrSize, avY - qrSize / 2, qrSize);
    }
    if (state.socialShowDisclaimer) {
      ctx.fillStyle = cw.secondary;
      ctx.font = `400 ${Math.round(11 * scale)}px -apple-system, sans-serif`;
      ctx.fillText(OFFICE.disclaimer, cx, footY);
    }
    return;
  }

  // Portrait / Square
  const topBarH = Math.round(108 * scale);
  if (logo) {
    const lw = Math.round(180 * scale);
    const lh = Math.round((logo.height / logo.width) * lw);
    ctx.drawImage(logo, pad, Math.round((topBarH - lh) / 2), lw, lh);
  }
  ctx.fillStyle = cw.secondary;
  const badgeH = Math.round(42 * scale);
  ctx.font = `800 ${Math.round(20 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  const bw = ctx.measureText(badge).width + Math.round(36 * scale);
  roundRectPath(ctx, W - pad - bw, Math.round((topBarH - badgeH) / 2), bw, badgeH, Math.round(21 * scale));
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.fillText(badge, W - pad - bw / 2, Math.round((topBarH + 14 * scale) / 2));
  ctx.textAlign = "left";

  const photoY = topBarH;
  const cardH = Math.round(370 * scale);
  const photoH = H - photoY - cardH + Math.round(46 * scale);
  ctx.save();
  roundRectPath(ctx, pad, photoY, W - pad * 2, photoH, Math.round(22 * scale));
  ctx.clip();
  drawCoverImage(ctx, img, pad, photoY, W - pad * 2, photoH, "Property Photo");
  ctx.restore();

  const cardX = pad + Math.round(24 * scale);
  const cardW = W - (pad + Math.round(24 * scale)) * 2;
  const cardY = H - cardH - pad;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.18)";
  ctx.shadowBlur = Math.round(26 * scale);
  ctx.fillStyle = "#ffffff";
  roundRectPath(ctx, cardX, cardY, cardW, cardH, Math.round(22 * scale));
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = brandAccent;
  ctx.fillRect(cardX + Math.round(28 * scale), cardY, Math.round(120 * scale), Math.round(6 * scale));

  const ix = cardX + Math.round(34 * scale);
  ctx.fillStyle = brandAccent;
  ctx.font = `900 ${Math.round(66 * scale)}px 'Playfair Display', Georgia, serif`;
  ctx.fillText(listing.price || "", ix, cardY + Math.round(86 * scale));
  ctx.fillStyle = cw.ink;
  ctx.font = `700 ${Math.round(32 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText(`${listing.address || ""} · ${listing.city || ""}`, ix, cardY + Math.round(134 * scale));
  ctx.fillStyle = cw.secondary;
  ctx.font = `600 ${Math.round(22 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(specs, ix, cardY + Math.round(174 * scale));

  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = Math.max(1, Math.round(2 * scale));
  ctx.beginPath();
  ctx.moveTo(ix, cardY + Math.round(202 * scale));
  ctx.lineTo(cardX + cardW - Math.round(34 * scale), cardY + Math.round(202 * scale));
  ctx.stroke();

  const avR = Math.round(48 * scale);
  const avY = cardY + Math.round(272 * scale);
  await drawAgentCircleAvatar(ctx, agent, ix + avR, avY, avR, brandAccent);
  const tx = state.socialShowAvatar ? ix + avR * 2 + Math.round(20 * scale) : ix;
  ctx.fillStyle = brandAccent;
  ctx.font = `800 ${Math.round(26 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(agent.name, tx, avY - Math.round(8 * scale));
  ctx.fillStyle = cw.ink;
  ctx.font = `500 ${Math.round(20 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(`${agent.title} · ${agent.phone}`, tx, avY + Math.round(24 * scale));

  if (state.socialShowQr) {
    const qrSize = Math.round(88 * scale);
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", cardX + cardW - Math.round(34 * scale) - qrSize, avY - qrSize / 2, qrSize);
  }
  if (state.socialShowDisclaimer) {
    ctx.fillStyle = cw.secondary;
    ctx.font = `400 ${Math.round(13 * scale)}px -apple-system, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(OFFICE.disclaimer, W / 2, H - Math.round(18 * scale));
    ctx.textAlign = "left";
  }
}

// 1.5B Brand Arch Editorial (品牌拱门画报)
async function renderBrandArch(canvas, listing, agent, cw) {
  const ctx = canvas.getContext("2d");
  const { W, H, badge, specs } = getSocialMeta(listing);
  canvas.width = W; canvas.height = H;
  const scale = Math.min(W, H) / 1080;
  const isWide = W > H * 1.2;
  const isWhite = cw.primary.toLowerCase() === "#ffffff";
  const bg = isWhite ? "#f8fafc" : cw.primary;
  const ink = isWhite ? "#112041" : cw.textOnPrimary;
  const accent = isWhite ? "#112041" : cw.secondary;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  drawHalftoneWave(ctx, 0, 0, W, H, cw.secondary, isWhite ? 0.14 : 0.22);

  const photos = listing.photos || [];
  const heroUrl = photos.length ? photos[state.socialPhotoIndex % photos.length] : null;
  const img = await loadImage(heroUrl);
  const pad = Math.round(52 * scale);
  const logo = getTintedLogo(ink);

  if (isWide) {
    const archW = Math.round(W * 0.44);
    const archH = H - pad * 2;
    const archX = W - pad - archW;
    const archY = pad;
    const rad = Math.round(archW / 2);
    ctx.save();
    roundRectPath(ctx, archX, archY, archW, archH, { tl: rad, tr: rad, br: Math.round(18 * scale), bl: Math.round(18 * scale) });
    ctx.clip();
    drawCoverImage(ctx, img, archX, archY, archW, archH, "Property Photo");
    ctx.restore();
    ctx.strokeStyle = accent;
    ctx.lineWidth = Math.max(3, Math.round(5 * scale));
    roundRectPath(ctx, archX, archY, archW, archH, { tl: rad, tr: rad, br: Math.round(18 * scale), bl: Math.round(18 * scale) });
    ctx.stroke();

    if (logo) {
      const lw = Math.round(190 * scale);
      const lh = Math.round((logo.height / logo.width) * lw);
      ctx.drawImage(logo, pad, pad, lw, lh);
    }
    ctx.fillStyle = accent;
    ctx.font = `800 ${Math.round(22 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
    ctx.fillText(badge, pad, pad + Math.round(118 * scale));
    ctx.fillStyle = ink;
    ctx.font = `900 ${Math.round(76 * scale)}px 'Playfair Display', Georgia, serif`;
    ctx.fillText(listing.price || "", pad, pad + Math.round(202 * scale));
    ctx.font = `700 ${Math.round(32 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
    ctx.fillText(listing.address || "", pad, pad + Math.round(256 * scale));
    ctx.fillStyle = accent;
    ctx.font = `500 ${Math.round(22 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
    ctx.fillText(`${listing.city || ""} · ${specs}`, pad, pad + Math.round(298 * scale));

    const avR = Math.round(48 * scale);
    const avY = H - pad - avR - (state.socialShowDisclaimer ? Math.round(28 * scale) : 0);
    await drawAgentCircleAvatar(ctx, agent, pad + avR, avY, avR, accent);
    const tx = state.socialShowAvatar ? pad + avR * 2 + Math.round(20 * scale) : pad;
    ctx.fillStyle = ink;
    ctx.font = `800 ${Math.round(24 * scale)}px -apple-system, sans-serif`;
    ctx.fillText(agent.name, tx, avY - Math.round(6 * scale));
    ctx.fillStyle = accent;
    ctx.font = `500 ${Math.round(18 * scale)}px -apple-system, sans-serif`;
    ctx.fillText(`${agent.phone} · ${OFFICE.company}`, tx, avY + Math.round(22 * scale));
    if (state.socialShowQr) {
      const qrSize = Math.round(80 * scale);
      drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", archX - qrSize - Math.round(24 * scale), avY - qrSize / 2, qrSize);
    }
    if (state.socialShowDisclaimer) {
      ctx.fillStyle = accent;
      ctx.font = `400 ${Math.round(12 * scale)}px -apple-system, sans-serif`;
      ctx.fillText(OFFICE.disclaimer, pad, H - Math.round(20 * scale));
    }
    return;
  }

  // Portrait / Square
  if (logo) {
    const lw = Math.round(200 * scale);
    const lh = Math.round((logo.height / logo.width) * lw);
    ctx.drawImage(logo, (W - lw) / 2, pad, lw, lh);
  }
  ctx.fillStyle = accent;
  ctx.font = `800 ${Math.round(24 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText(`— ${badge} —`, W / 2, pad + Math.round(98 * scale));
  ctx.textAlign = "left";

  const archX = Math.round(88 * scale);
  const archW = W - archX * 2;
  const archY = pad + Math.round(124 * scale);
  const archH = Math.round(H * 0.48);
  const rad = Math.round(archW / 2);
  ctx.save();
  roundRectPath(ctx, archX, archY, archW, archH, { tl: rad, tr: rad, br: Math.round(20 * scale), bl: Math.round(20 * scale) });
  ctx.clip();
  drawCoverImage(ctx, img, archX, archY, archW, archH, "Property Photo");
  ctx.restore();
  ctx.strokeStyle = accent;
  ctx.lineWidth = Math.max(3, Math.round(6 * scale));
  roundRectPath(ctx, archX, archY, archW, archH, { tl: rad, tr: rad, br: Math.round(20 * scale), bl: Math.round(20 * scale) });
  ctx.stroke();

  const infoY = archY + archH + Math.round(64 * scale);
  ctx.textAlign = "center";
  ctx.fillStyle = ink;
  ctx.font = `900 ${Math.round(74 * scale)}px 'Playfair Display', Georgia, serif`;
  ctx.fillText(listing.price || "", W / 2, infoY);
  ctx.font = `700 ${Math.round(34 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText(listing.address || "", W / 2, infoY + Math.round(50 * scale));
  ctx.fillStyle = accent;
  ctx.font = `600 ${Math.round(24 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText(`${listing.city || ""}  |  ${specs}`, W / 2, infoY + Math.round(88 * scale));
  ctx.textAlign = "left";

  const footY = H - pad - (state.socialShowDisclaimer ? Math.round(22 * scale) : 0);
  const avR = Math.round(50 * scale);
  await drawAgentCircleAvatar(ctx, agent, pad + avR, footY - avR, avR, accent);
  const tx = state.socialShowAvatar ? pad + avR * 2 + Math.round(20 * scale) : pad;
  ctx.fillStyle = ink;
  ctx.font = `800 ${Math.round(26 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(agent.name, tx, footY - avR - Math.round(6 * scale));
  ctx.fillStyle = accent;
  ctx.font = `500 ${Math.round(20 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(`${agent.phone} · ${OFFICE.company}`, tx, footY - avR + Math.round(24 * scale));
  if (state.socialShowQr) {
    const qrSize = Math.round(90 * scale);
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", W - pad - qrSize, footY - qrSize, qrSize);
  }
  if (state.socialShowDisclaimer) {
    ctx.fillStyle = accent;
    ctx.font = `400 ${Math.round(13 * scale)}px -apple-system, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(OFFICE.disclaimer, W / 2, H - Math.round(18 * scale));
    ctx.textAlign = "left";
  }
}

// 1.5C Brand Minimal Gallery Frame (品牌极简画框)
async function renderBrandMinimalFrame(canvas, listing, agent, cw) {
  const ctx = canvas.getContext("2d");
  const { W, H, badge, specs } = getSocialMeta(listing);
  canvas.width = W; canvas.height = H;
  const scale = Math.min(W, H) / 1080;
  const isWide = W > H * 1.2;
  const isWhite = cw.primary.toLowerCase() === "#ffffff";
  const matBg = isWhite ? "#ffffff" : cw.primary;
  const ink = isWhite ? "#112041" : cw.textOnPrimary;
  const hairline = isWhite ? "#112041" : cw.secondary;

  ctx.fillStyle = matBg;
  ctx.fillRect(0, 0, W, H);

  const pad = Math.round(44 * scale);
  const innerPad = Math.round(24 * scale);
  ctx.strokeStyle = hairline;
  ctx.lineWidth = Math.max(2, Math.round(2.5 * scale));
  ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);

  const photos = listing.photos || [];
  const heroUrl = photos.length ? photos[state.socialPhotoIndex % photos.length] : null;
  const img = await loadImage(heroUrl);
  const logo = getTintedLogo(ink);

  const ix = pad + innerPad;
  const iy = pad + innerPad;
  const iw = W - (pad + innerPad) * 2;
  const ih = H - (pad + innerPad) * 2;

  if (isWide) {
    const photoW = Math.round(iw * 0.54);
    drawCoverImage(ctx, img, ix, iy, photoW, ih, "Property Photo");
    const rx = ix + photoW + Math.round(36 * scale);
    if (logo) {
      const lw = Math.round(170 * scale);
      const lh = Math.round((logo.height / logo.width) * lw);
      ctx.drawImage(logo, rx, iy + Math.round(8 * scale), lw, lh);
    }
    ctx.fillStyle = cw.secondary;
    ctx.font = `800 ${Math.round(20 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
    ctx.fillText(badge, rx, iy + Math.round(110 * scale));
    ctx.fillStyle = ink;
    ctx.font = `900 ${Math.round(64 * scale)}px 'Playfair Display', Georgia, serif`;
    ctx.fillText(listing.price || "", rx, iy + Math.round(188 * scale));
    ctx.font = `700 ${Math.round(30 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
    ctx.fillText(listing.address || "", rx, iy + Math.round(238 * scale));
    ctx.fillStyle = cw.secondary;
    ctx.font = `500 ${Math.round(20 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
    ctx.fillText(listing.city || "", rx, iy + Math.round(272 * scale));
    ctx.fillText(specs, rx, iy + Math.round(308 * scale));

    const avR = Math.round(42 * scale);
    const avY = iy + ih - avR - (state.socialShowDisclaimer ? Math.round(24 * scale) : 0);
    await drawAgentCircleAvatar(ctx, agent, rx + avR, avY, avR, hairline);
    const tx = state.socialShowAvatar ? rx + avR * 2 + Math.round(18 * scale) : rx;
    ctx.fillStyle = ink;
    ctx.font = `800 ${Math.round(22 * scale)}px -apple-system, sans-serif`;
    ctx.fillText(agent.name, tx, avY - Math.round(4 * scale));
    ctx.fillStyle = cw.secondary;
    ctx.font = `500 ${Math.round(17 * scale)}px -apple-system, sans-serif`;
    ctx.fillText(agent.phone, tx, avY + Math.round(22 * scale));
    if (state.socialShowQr) {
      const qrSize = Math.round(76 * scale);
      drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", ix + iw - qrSize, avY - qrSize / 2, qrSize);
    }
    if (state.socialShowDisclaimer) {
      ctx.fillStyle = cw.secondary;
      ctx.font = `400 ${Math.round(11 * scale)}px -apple-system, sans-serif`;
      ctx.fillText(OFFICE.disclaimer, rx, iy + ih);
    }
    return;
  }

  // Portrait / Square
  const topH = Math.round(72 * scale);
  if (logo) {
    const lw = Math.round(170 * scale);
    const lh = Math.round((logo.height / logo.width) * lw);
    ctx.drawImage(logo, ix, iy + Math.round((topH - lh) / 2), lw, lh);
  }
  ctx.fillStyle = cw.secondary;
  ctx.font = `800 ${Math.round(20 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.textAlign = "right";
  ctx.fillText(badge, ix + iw, iy + Math.round(topH / 2 + 7 * scale));
  ctx.textAlign = "left";

  const footH = Math.round(270 * scale);
  const photoY = iy + topH + Math.round(12 * scale);
  const photoH = ih - topH - footH - Math.round(24 * scale);
  drawCoverImage(ctx, img, ix, photoY, iw, photoH, "Property Photo");

  const fy = photoY + photoH + Math.round(42 * scale);
  ctx.fillStyle = ink;
  ctx.font = `900 ${Math.round(64 * scale)}px 'Playfair Display', Georgia, serif`;
  ctx.fillText(listing.price || "", ix, fy + Math.round(22 * scale));
  ctx.font = `700 ${Math.round(30 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText(`${listing.address || ""} · ${listing.city || ""}`, ix, fy + Math.round(68 * scale));
  ctx.fillStyle = cw.secondary;
  ctx.font = `600 ${Math.round(21 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(specs, ix, fy + Math.round(104 * scale));

  const avR = Math.round(44 * scale);
  const avY = iy + ih - avR - (state.socialShowDisclaimer ? Math.round(22 * scale) : 0);
  await drawAgentCircleAvatar(ctx, agent, ix + avR, avY, avR, hairline);
  const tx = state.socialShowAvatar ? ix + avR * 2 + Math.round(18 * scale) : ix;
  ctx.fillStyle = ink;
  ctx.font = `800 ${Math.round(24 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(agent.name, tx, avY - Math.round(6 * scale));
  ctx.fillStyle = cw.secondary;
  ctx.font = `500 ${Math.round(19 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(`${agent.phone} · ${OFFICE.company}`, tx, avY + Math.round(22 * scale));
  if (state.socialShowQr) {
    const qrSize = Math.round(84 * scale);
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", ix + iw - qrSize, avY - qrSize / 2, qrSize);
  }
  if (state.socialShowDisclaimer) {
    ctx.fillStyle = cw.secondary;
    ctx.font = `400 ${Math.round(12 * scale)}px -apple-system, sans-serif`;
    ctx.fillText(OFFICE.disclaimer, ix, iy + ih);
  }
}

// 1.5D Brand Triptych Collage (品牌三图拼贴)
async function renderBrandTriptych(canvas, listing, agent, cw) {
  const ctx = canvas.getContext("2d");
  const { W, H, lang, badge, city, price, specs, mls } = getSocialMeta(listing);
  canvas.width = W; canvas.height = H;
  const scale = Math.min(W, H) / 1080;
  const isWide = W > H * 1.2;
  const isWhite = cw.primary.toLowerCase() === "#ffffff";
  const brandBg = isWhite ? "#f4f6f9" : cw.primary;
  const brandInk = isWhite ? "#112041" : cw.textOnPrimary;

  ctx.fillStyle = brandBg;
  ctx.fillRect(0, 0, W, H);
  drawHalftoneWave(ctx, 0, 0, W, H, cw.secondary, isWhite ? 0.12 : 0.18);

  const photos = listing.photos || [];
  const idx = state.socialPhotoIndex;
  const imgs = await Promise.all([
    loadImage(photos.length ? photos[idx % photos.length] : null),
    loadImage(photos.length ? photos[(idx + 1) % photos.length] : null),
    loadImage(photos.length ? photos[(idx + 2) % photos.length] : null)
  ]);
  const pad = Math.round(44 * scale);
  const gap = Math.round(16 * scale);
  const logo = getTintedLogo(brandInk);

  if (isWide) {
    const gridW = Math.round(W * 0.56);
    const mainW = Math.round(gridW * 0.62);
    const subW = gridW - mainW - gap;
    const gridH = H - pad * 2;
    const subH = Math.round((gridH - gap) / 2);

    ctx.save();
    roundRectPath(ctx, pad, pad, mainW, gridH, Math.round(16 * scale));
    ctx.clip();
    drawCoverImage(ctx, imgs[0], pad, pad, mainW, gridH, "Main Photo");
    ctx.restore();
    ctx.save();
    roundRectPath(ctx, pad + mainW + gap, pad, subW, subH, Math.round(16 * scale));
    ctx.clip();
    drawCoverImage(ctx, imgs[1], pad + mainW + gap, pad, subW, subH, "Photo 2");
    ctx.restore();
    ctx.save();
    roundRectPath(ctx, pad + mainW + gap, pad + subH + gap, subW, subH, Math.round(16 * scale));
    ctx.clip();
    drawCoverImage(ctx, imgs[2], pad + mainW + gap, pad + subH + gap, subW, subH, "Photo 3");
    ctx.restore();

    const rx = pad + gridW + Math.round(34 * scale);
    const maxColW = W - rx - pad;
    if (logo) {
      const lw = Math.round(170 * scale);
      const lh = Math.round((logo.height / logo.width) * lw);
      ctx.drawImage(logo, rx, pad, lw, lh);
    }
    ctx.fillStyle = cw.secondary;
    drawFittedText(ctx, badge, rx, pad + Math.round(110 * scale), maxColW, s => `800 ${s}px -apple-system, 'PingFang SC', sans-serif`, 20 * scale, 13 * scale);
    ctx.fillStyle = brandInk;
    drawFittedText(ctx, price, rx, pad + Math.round(186 * scale), maxColW, s => `900 ${s}px 'Playfair Display', Georgia, serif`, 62 * scale, 32 * scale);
    drawFittedText(ctx, listing.address || "", rx, pad + Math.round(234 * scale), maxColW, s => `700 ${s}px -apple-system, 'PingFang SC', sans-serif`, 28 * scale, 16 * scale);
    ctx.fillStyle = cw.secondary;
    drawFittedText(ctx, city, rx, pad + Math.round(268 * scale), maxColW, s => `500 ${s}px -apple-system, 'PingFang SC', sans-serif`, 20 * scale, 13 * scale);
    drawFittedText(ctx, specs, rx, pad + Math.round(304 * scale), maxColW, s => `500 ${s}px -apple-system, sans-serif`, 20 * scale, 13 * scale);

    const avR = Math.round(64 * scale);
    const avY = H - pad - avR - (state.socialShowDisclaimer ? Math.round(24 * scale) : 0);
    await drawAgentCircleAvatar(ctx, agent, rx + avR, avY, avR, cw.secondary);
    const tx = state.socialShowAvatar ? rx + avR * 2 + Math.round(18 * scale) : rx;
    const qrReserve = state.socialShowQr ? Math.round(92 * scale) : 0;
    const agentMaxW = Math.max(120, W - pad - qrReserve - tx);
    ctx.fillStyle = brandInk;
    drawFittedText(ctx, agent.name, tx, avY - Math.round(6 * scale), agentMaxW, s => `800 ${s}px -apple-system, sans-serif`, 22 * scale, 14 * scale);
    ctx.fillStyle = cw.secondary;
    drawFittedText(ctx, agent.phone, tx, avY + Math.round(20 * scale), agentMaxW, s => `500 ${s}px -apple-system, sans-serif`, 17 * scale, 12 * scale);
    if (state.socialShowQr) {
      const qrSize = Math.round(76 * scale);
      drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", W - pad - qrSize, avY - qrSize / 2, qrSize);
    }
    if (state.socialShowDisclaimer) {
      ctx.fillStyle = cw.secondary;
      drawFittedText(ctx, OFFICE.disclaimer, rx, H - Math.round(18 * scale), maxColW, s => `400 ${s}px -apple-system, sans-serif`, 11 * scale, 9 * scale);
    }
    return;
  }

  // Portrait / Square
  const topH = Math.round(96 * scale);
  let logoEndX = pad;
  if (logo) {
    const lh = Math.round(66 * scale);
    const lw = Math.round((logo.width / logo.height) * lh);
    ctx.drawImage(logo, pad, Math.round((topH - lh) / 2), lw, lh);
    logoEndX = pad + lw + Math.round(16 * scale);
  }
  ctx.save();
  ctx.font = `800 ${Math.round(23 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  const pillW = Math.min(Math.max(160 * scale, W - pad - logoEndX), Math.max(210 * scale, ctx.measureText(badge).width + 44 * scale));
  const pillH = Math.round(44 * scale);
  const pillX = W - pad - pillW;
  const pillY = Math.round((topH - pillH) / 2);
  roundRectPath(ctx, pillX, pillY, pillW, pillH, pillH / 2);
  ctx.fillStyle = isWhite ? "#112041" : "rgba(255,255,255,0.16)";
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  drawFittedText(ctx, badge, pillX + pillW / 2, pillY + Math.round(30 * scale), pillW - Math.round(24 * scale), s => `800 ${s}px -apple-system, 'PingFang SC', sans-serif`, 23 * scale, 13 * scale);
  ctx.textAlign = "left";
  ctx.restore();

  const footH = Math.round(288 * scale);
  const gridY = topH + Math.round(4 * scale);
  const gridH = H - gridY - footH - pad;
  const mainH = Math.round(gridH * 0.62);
  const subH = gridH - mainH - gap;
  const subW = Math.round((W - pad * 2 - gap) / 2);

  ctx.save();
  roundRectPath(ctx, pad, gridY, W - pad * 2, mainH, Math.round(18 * scale));
  ctx.clip();
  drawCoverImage(ctx, imgs[0], pad, gridY, W - pad * 2, mainH, "Main Photo");
  ctx.restore();
  ctx.save();
  roundRectPath(ctx, pad, gridY + mainH + gap, subW, subH, Math.round(16 * scale));
  ctx.clip();
  drawCoverImage(ctx, imgs[1], pad, gridY + mainH + gap, subW, subH, "Photo 2");
  ctx.restore();
  ctx.save();
  roundRectPath(ctx, pad + subW + gap, gridY + mainH + gap, subW, subH, Math.round(16 * scale));
  ctx.clip();
  drawCoverImage(ctx, imgs[2], pad + subW + gap, gridY + mainH + gap, subW, subH, "Photo 3");
  ctx.restore();

  const fullW = W - pad * 2;
  const avR = Math.round(86 * scale);
  const avX = W - pad - avR;
  const avY = H - pad - avR - (state.socialShowDisclaimer ? Math.round(22 * scale) : 0);
  const qrReserve = state.socialShowQr ? Math.round(104 * scale) : 0;
  const avReserve = state.socialShowAvatar ? (avR * 2 + Math.round(24 * scale)) : 0;
  const leftMaxW = Math.max(180, fullW - avReserve - qrReserve);

  const fy = gridY + gridH + Math.round(48 * scale);
  ctx.fillStyle = brandInk;
  if (price) {
    drawFittedText(ctx, price, pad, fy + Math.round(14 * scale), leftMaxW, s => `900 ${s}px 'Playfair Display', Georgia, serif`, 60 * scale, 30 * scale);
  }
  const addrY = fy + Math.round((price ? 58 : 12) * scale);
  drawFittedText(ctx, `${(listing.address || "").toUpperCase()} · ${city}`, pad, addrY, leftMaxW, s => `800 ${s}px -apple-system, 'PingFang SC', sans-serif`, price ? 30 * scale : 36 * scale, 16 * scale);
  ctx.fillStyle = cw.secondary;
  drawFittedText(ctx, `${specs}${mls ? `  |  MLS® ${mls}` : ""}`, pad, addrY + Math.round(40 * scale), leftMaxW, s => `600 ${s}px -apple-system, sans-serif`, 23 * scale, 14 * scale);

  const sepY = H - pad - Math.round(82 * scale) - (state.socialShowDisclaimer ? Math.round(20 * scale) : 0);
  ctx.strokeStyle = isWhite ? "rgba(17,32,65,0.14)" : "rgba(255,255,255,0.18)";
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(pad, sepY); ctx.lineTo(pad + leftMaxW, sepY); ctx.stroke();

  ctx.fillStyle = brandInk;
  drawFittedText(ctx, agent.name, pad, sepY + Math.round(34 * scale), leftMaxW, s => `800 ${s}px -apple-system, sans-serif`, 25 * scale, 14 * scale);
  ctx.fillStyle = cw.secondary;
  drawFittedText(ctx, `${agent.phone} · ${OFFICE.company}`, pad, sepY + Math.round(64 * scale), leftMaxW, s => `500 ${s}px -apple-system, sans-serif`, 20 * scale, 12 * scale);

  await drawAgentCircleAvatar(ctx, agent, avX, avY, avR, cw.secondary);
  if (state.socialShowQr) {
    const qrSize = Math.round(86 * scale);
    const qrX = state.socialShowAvatar ? (avX - avR - qrSize - Math.round(16 * scale)) : (W - pad - qrSize);
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", qrX, avY - qrSize / 2, qrSize);
  }
  if (state.socialShowDisclaimer) {
    ctx.fillStyle = cw.secondary;
    ctx.textAlign = "center";
    drawFittedText(ctx, OFFICE.disclaimer, W / 2, H - Math.round(16 * scale), fullW, s => `400 ${s}px -apple-system, sans-serif`, 12 * scale, 9 * scale);
    ctx.textAlign = "left";
  }
}

// 1.5E Classic Avision Shared Background, Header & 3-Panel Slanted Footer
function getClassicTheme() {
  const key = state.posterColorway || "blue";
  if (key === "white") {
    return {
      isLight: true,
      cTop: "#f8fafc", cMid: "#eef2f6", cBot: "#e2e8f0",
      ribbonBg: "#112041", ribbonEnd: "rgba(17,32,65,0.88)",
      subBg: "rgba(17,32,65,0.09)", subText: "#112041",
      headGrad: ["#112041", "#334155", "#112041"],
      footBase: "#eef2f6", footMid: "#e2e8f0", footLeft: ["#ffffff", "#f1f5f9"],
      footText: "#112041", footSub: "#475569", footIcon: "#112041", footCorner: "#112041",
      rentCardBg: "rgba(255,255,255,0.96)", diamondBg: "#112041",
      leasedTint: ["rgba(241,245,249,0.78)", "rgba(226,232,240,0.68)", "rgba(203,213,225,0.82)"],
      leasedRib: ["rgba(17,32,65,0.94)", "rgba(30,41,59,0.86)"]
    };
  }
  if (key === "green") {
    return {
      isLight: false,
      cTop: "#4a5451", cMid: "#697370", cBot: "#323a38",
      ribbonBg: "#242b29", ribbonEnd: "rgba(50,58,56,0.82)",
      subBg: "rgba(50,58,56,0.72)", subText: "#f1f5f9",
      headGrad: ["#ffffff", "#d1d5db", "#ffffff"],
      footBase: "#323a38", footMid: "#3e4745", footLeft: ["#525c59", "#2a312f"],
      footText: "#ffffff", footSub: "#e2e8f0", footIcon: "#e2e8f0", footCorner: "rgba(255,255,255,0.82)",
      rentCardBg: "rgba(58,68,65,0.92)", diamondBg: "#242b29",
      leasedTint: ["rgba(50,58,56,0.74)", "rgba(74,84,81,0.60)", "rgba(34,40,38,0.82)"],
      leasedRib: ["rgba(36,43,41,0.94)", "rgba(50,58,56,0.86)"]
    };
  }
  if (key === "darkGreen") {
    return {
      isLight: false,
      cTop: "#0A1E1A", cMid: "#2d4a44", cBot: "#071512",
      ribbonBg: "#061411", ribbonEnd: "rgba(10,30,26,0.85)",
      subBg: "rgba(10,30,26,0.76)", subText: "#ecfdf5",
      headGrad: ["#ffffff", "#cbd5d0", "#ffffff"],
      footBase: "#0A1E1A", footMid: "#122d27", footLeft: ["#1e423a", "#081714"],
      footText: "#ffffff", footSub: "#d1fae5", footIcon: "#d1fae5", footCorner: "rgba(255,255,255,0.82)",
      rentCardBg: "rgba(16,42,37,0.92)", diamondBg: "#0A1E1A",
      leasedTint: ["rgba(10,30,26,0.76)", "rgba(30,62,55,0.62)", "rgba(6,18,15,0.84)"],
      leasedRib: ["rgba(6,20,17,0.94)", "rgba(16,42,37,0.86)"]
    };
  }
  return {
    isLight: false,
    cTop: "#516279", cMid: "#6f8098", cBot: "#3f4e63",
    ribbonBg: "#1a2a46", ribbonEnd: "rgba(26,42,70,0.82)",
    subBg: "rgba(56,73,98,0.72)", subText: "#f1f5f9",
    headGrad: ["#ffffff", "#cbd5e1", "#ffffff"],
    footBase: "#3f4d62", footMid: "#48566b", footLeft: ["#5c6b80", "#374457"],
    footText: "#ffffff", footSub: "#e2e8f0", footIcon: "#e2e8f0", footCorner: "rgba(255,255,255,0.82)",
    rentCardBg: "rgba(64,82,107,0.90)", diamondBg: "#1d2b44",
    leasedTint: ["rgba(81,98,121,0.78)", "rgba(111,128,152,0.62)", "rgba(63,78,99,0.84)"],
    leasedRib: ["rgba(26,42,70,0.92)", "rgba(56,73,98,0.84)"]
  };
}

function drawClassicAvisionBackdrop(ctx, W, H, scale, cw) {
  const t = getClassicTheme();
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, t.cTop);
  grad.addColorStop(0.5, t.cMid);
  grad.addColorStop(1, t.cBot);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.fillStyle = t.isLight ? "rgba(17,32,65,0.04)" : "rgba(255,255,255,0.06)";
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(W * 0.65, 0); ctx.lineTo(W * 0.25, H * 0.45); ctx.lineTo(0, H * 0.35);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = t.isLight ? "rgba(17,32,65,0.06)" : "rgba(17,32,65,0.12)";
  ctx.beginPath();
  ctx.moveTo(W, H * 0.18); ctx.lineTo(W, H * 0.88); ctx.lineTo(W * 0.45, H * 0.52);
  ctx.closePath(); ctx.fill();
  [[0.22, 0.48, 42], [0.76, 0.68, 22], [0.95, 0.62, 34], [0.03, 0.72, 16]].forEach(([px, py, pr]) => {
    ctx.fillStyle = t.isLight ? "rgba(17,32,65,0.06)" : "rgba(255,255,255,0.12)";
    ctx.beginPath(); ctx.arc(W * px, H * py, pr * scale, 0, Math.PI * 2); ctx.fill();
  });
  ctx.restore();
}

function drawClassicAvisionHeader(ctx, W, scale, listing, headline, lang = "en") {
  const t = getClassicTheme();
  const ribbonBg = t.ribbonBg;
  const ribH = Math.round(48 * scale);
  const ribY = Math.round(28 * scale);
  const notch = Math.round(26 * scale);

  let headlineSize = Math.round((headline.length > 9 ? 84 : 102) * scale);
  const maxHeadlineW = Math.round(W * 0.44);
  let headlineFont = `900 ${headlineSize}px Impact, 'Arial Narrow', 'PingFang SC', -apple-system, sans-serif`;
  ctx.font = headlineFont;
  let headlineW = ctx.measureText(headline).width;
  if (headlineW > maxHeadlineW) {
    headlineSize = Math.max(Math.round(52 * scale), Math.floor(headlineSize * (maxHeadlineW / headlineW)));
    headlineFont = `900 ${headlineSize}px Impact, 'Arial Narrow', 'PingFang SC', -apple-system, sans-serif`;
    ctx.font = headlineFont;
    headlineW = ctx.measureText(headline).width;
  }
  const maxRight = Math.max(Math.round(W * 0.36), W - Math.round(44 * scale) - headlineW - Math.round(28 * scale));

  const addrText = (listing.address || "").replace(/\s*[（(]整租[)）]\s*/g, "").trim().toUpperCase();
  const addrX = Math.round(60 * scale);
  let addrFontSize = Math.round(30 * scale);
  const maxAddrTextW = Math.max(Math.round(120 * scale), maxRight - addrX - notch - Math.round(18 * scale));
  ctx.font = `800 ${addrFontSize}px -apple-system, 'PingFang SC', sans-serif`;
  let addrTextW = ctx.measureText(addrText).width;
  if (addrTextW > maxAddrTextW) {
    addrFontSize = Math.max(Math.round(18 * scale), Math.floor(addrFontSize * (maxAddrTextW / addrTextW)));
    ctx.font = `800 ${addrFontSize}px -apple-system, 'PingFang SC', sans-serif`;
    addrTextW = ctx.measureText(addrText).width;
  }
  const ribbonW = Math.min(maxRight, Math.max(Math.round(W * 0.51), addrX + addrTextW + notch + Math.round(20 * scale)));

  ctx.save();
  const rGrad = ctx.createLinearGradient(0, ribY, ribbonW, ribY);
  rGrad.addColorStop(0, ribbonBg);
  rGrad.addColorStop(1, t.ribbonEnd);
  ctx.fillStyle = rGrad;
  ctx.beginPath();
  ctx.moveTo(0, ribY);
  ctx.lineTo(ribbonW, ribY);
  ctx.lineTo(ribbonW - notch, ribY + ribH / 2);
  ctx.lineTo(ribbonW, ribY + ribH);
  ctx.lineTo(0, ribY + ribH);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = "#ffffff";
  ctx.font = `800 ${addrFontSize}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText(addrText, addrX, ribY + Math.round((ribH + addrFontSize * 0.72) / 2));

  const subY = ribY + ribH + Math.round(12 * scale);
  const subH = Math.round(42 * scale);
  const subX = Math.round(44 * scale);
  const subTextX = Math.round(60 * scale);
  const cityText = (formatCityForLang(listing.city, lang) || formatCityForLang(listing.city, "en")).toUpperCase();
  let subFontSize = Math.round(25 * scale);
  const maxCityTextW = Math.max(Math.round(120 * scale), maxRight - subTextX - Math.round(18 * scale));
  ctx.font = `600 ${subFontSize}px -apple-system, 'PingFang SC', sans-serif`;
  let cityTextW = ctx.measureText(cityText).width;
  if (cityTextW > maxCityTextW) {
    subFontSize = Math.max(Math.round(15 * scale), Math.floor(subFontSize * (maxCityTextW / cityTextW)));
    ctx.font = `600 ${subFontSize}px -apple-system, 'PingFang SC', sans-serif`;
    cityTextW = ctx.measureText(cityText).width;
  }
  const subW = Math.min(maxRight - subX, Math.max(Math.round(W * 0.45), (subTextX - subX) + cityTextW + Math.round(20 * scale)));

  ctx.fillStyle = t.subBg;
  ctx.fillRect(subX, subY, subW, subH);
  ctx.fillStyle = t.subText;
  ctx.font = `600 ${subFontSize}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText(cityText, subTextX, subY + Math.round((subH + subFontSize * 0.72) / 2));

  ctx.save();
  ctx.shadowColor = t.isLight ? "rgba(17,32,65,0.18)" : "rgba(0,0,0,0.48)";
  ctx.shadowBlur = Math.round(14 * scale);
  ctx.shadowOffsetY = Math.round(5 * scale);
  ctx.font = headlineFont;
  ctx.textAlign = "right";
  const hGrad = ctx.createLinearGradient(W - Math.round(420 * scale), Math.round(26 * scale), W - Math.round(40 * scale), Math.round(126 * scale));
  hGrad.addColorStop(0, t.headGrad[0]);
  hGrad.addColorStop(0.45, t.headGrad[1]);
  hGrad.addColorStop(1, t.headGrad[2]);
  ctx.fillStyle = hGrad;
  const headlineY = Math.round((80 + headlineSize * 0.35) * scale);
  ctx.fillText(headline, W - Math.round(44 * scale), headlineY);
  ctx.restore();
  ctx.textAlign = "left";
}

function drawClassicAvisionFooter(ctx, W, H, scale, listing) {
  const t = getClassicTheme();
  const footH = Math.round(142 * scale);
  const footY = H - footH;
  const slant = Math.round(36 * scale);

  // Base bar
  ctx.fillStyle = t.footBase;
  ctx.fillRect(0, footY, W, footH);

  // Middle slanted panel
  const p1End = Math.round(W * 0.305);
  const p2End = Math.round(W * 0.50);
  ctx.save();
  ctx.shadowColor = t.isLight ? "rgba(17,32,65,0.12)" : "rgba(0,0,0,0.35)";
  ctx.shadowBlur = Math.round(12 * scale);
  ctx.fillStyle = t.footMid;
  ctx.beginPath();
  ctx.moveTo(p1End - Math.round(20 * scale), footY - Math.round(8 * scale));
  ctx.lineTo(p2End, footY - Math.round(8 * scale));
  ctx.lineTo(p2End + slant, H);
  ctx.lineTo(p1End - Math.round(20 * scale), H);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Left slanted logo panel
  ctx.save();
  ctx.shadowColor = t.isLight ? "rgba(17,32,65,0.14)" : "rgba(0,0,0,0.42)";
  ctx.shadowBlur = Math.round(14 * scale);
  const lGrad = ctx.createLinearGradient(0, footY, p1End, H);
  lGrad.addColorStop(0, t.footLeft[0]);
  lGrad.addColorStop(1, t.footLeft[1]);
  ctx.fillStyle = lGrad;
  ctx.beginPath();
  ctx.moveTo(0, footY - Math.round(12 * scale));
  ctx.lineTo(p1End, footY - Math.round(12 * scale));
  ctx.lineTo(p1End + slant, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Rightmost subtle corner accent
  ctx.fillStyle = t.footCorner;
  ctx.beginPath();
  ctx.moveTo(W - Math.round(52 * scale), H);
  ctx.lineTo(W, footY + Math.round(40 * scale));
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fill();

  const logoMark = getTintedLogoMark(t.footText);
  const logoX = Math.round(24 * scale);
  let textX = logoX;
  if (logoMark) {
    const lh = Math.round(80 * scale);
    const lw = Math.round((logoMark.width / logoMark.height) * lh);
    const ly = footY + Math.round((footH - lh) / 2) - Math.round(4 * scale);
    ctx.drawImage(logoMark, logoX, ly, lw, lh);
    textX = logoX + lw + Math.round(14 * scale);
  }
  ctx.fillStyle = t.footText;
  ctx.font = `400 ${Math.round(25 * scale)}px -apple-system, 'Helvetica Neue', sans-serif`;
  let cx = textX;
  for (const ch of "AVISION") {
    ctx.fillText(ch, cx, footY + Math.round(64 * scale));
    cx += ctx.measureText(ch).width + Math.round(9 * scale);
  }
  ctx.font = `400 ${Math.round(17 * scale)}px -apple-system, 'Helvetica Neue', sans-serif`;
  cx = textX;
  for (const ch of "HOME") {
    ctx.fillText(ch, cx, footY + Math.round(92 * scale));
    cx += ctx.measureText(ch).width + Math.round(8 * scale);
  }

  // Middle icons + counts
  const ix = p1End + Math.round(34 * scale);
  const iconSz = Math.round(36 * scale);
  drawIcon(ctx, "bed", ix, footY + Math.round(9 * scale), iconSz, t.footIcon);
  drawIcon(ctx, "bath", ix, footY + Math.round(53 * scale), iconSz, t.footIcon);
  drawIcon(ctx, "parking", ix, footY + Math.round(97 * scale), iconSz, t.footIcon);
  ctx.fillStyle = t.footText;
  ctx.font = `700 ${Math.round(30 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(`|  ${listing.beds || "1"}`, ix + Math.round(52 * scale), footY + Math.round(37 * scale));
  ctx.fillText(`|  ${listing.baths || "1"}`, ix + Math.round(52 * scale), footY + Math.round(81 * scale));
  ctx.fillText(`|  ${listing.parking || "0"}`, ix + Math.round(52 * scale), footY + Math.round(125 * scale));

  // Right office details
  const rx = p2End + Math.round(48 * scale);
  ctx.fillStyle = t.footText;
  ctx.font = `900 ${Math.round(27 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(OFFICE.company, rx, footY + Math.round(30 * scale));
  ctx.font = `italic 700 ${Math.round(18 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(OFFICE.sub, rx, footY + Math.round(54 * scale));
  ctx.font = `400 ${Math.round(44 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(OFFICE.tel, rx, footY + Math.round(102 * scale));
  ctx.fillStyle = t.footSub;
  ctx.font = `500 ${Math.round(17 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(OFFICE.address, rx, footY + Math.round(128 * scale));
}

// 1.5F Classic Avision FOR RENT (1:1 复刻原版 For Rent 模版)
async function renderClassicForRent(canvas, listing, agent, cw) {
  const ctx = canvas.getContext("2d");
  const { W, H, lang } = getSocialMeta(listing, "classic_for_rent");
  canvas.width = W; canvas.height = H;
  const scale = Math.min(W, H) / 1080;

  drawClassicAvisionBackdrop(ctx, W, H, scale, cw);
  drawClassicAvisionHeader(ctx, W, scale, listing, lang === "zh" ? "精选整租" : "FOR RENT", lang);

  const t = getClassicTheme();
  const cardX = Math.round(40 * scale);
  const cardY = Math.round(146 * scale);
  const cardW = W - cardX * 2;
  const footH = Math.round(142 * scale);
  const cardH = H - cardY - footH - Math.round(24 * scale);

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.28)";
  ctx.shadowBlur = Math.round(22 * scale);
  ctx.fillStyle = t.rentCardBg;
  roundRectPath(ctx, cardX, cardY, cardW, cardH, Math.round(24 * scale));
  ctx.fill();
  if (t.isLight) {
    ctx.strokeStyle = "rgba(17,32,65,0.12)";
    ctx.lineWidth = Math.max(1.5, 2 * scale);
    ctx.stroke();
  }
  ctx.restore();

  const topStrip = Math.round(48 * scale);
  const botStrip = Math.round(64 * scale);
  const photos = listing.photos || [];
  const img = await loadImage(photos.length ? photos[state.socialPhotoIndex % photos.length] : null);
  drawCoverImage(ctx, img, cardX, cardY + topStrip, cardW, cardH - topStrip - botStrip, "Property Photo");

  // Rotated Diamond Price Badge (top-left on photo)
  const rawPrice = (formatPriceForLang(listing.price, lang) || (lang === "zh" ? "$2,300 / 月" : "$2,300 / mo")).trim();
  const parts = rawPrice.split("/");
  const mainPrice = parts[0].replace(/\s*·.*/, "").trim();
  const rawUnit = parts[1] ? parts[1].replace(/\s*·.*/, "").trim() : "";
  const subUnit = rawUnit
    ? (lang === "zh"
        ? `/ ${rawUnit.replace(/mo(nth)?/gi, "月")}`
        : `/ ${rawUnit.toUpperCase().replace(/MO\b/g, "MONTH").replace(/月/g, "MONTH")}`)
    : "";
  const dCx = cardX + Math.round(118 * scale);
  const dCy = cardY + topStrip + Math.round(78 * scale);
  const dSize = Math.round(142 * scale);

  ctx.save();
  ctx.translate(dCx, dCy);
  ctx.rotate(Math.PI / 4);
  ctx.shadowColor = "rgba(0,0,0,0.35)";
  ctx.shadowBlur = Math.round(16 * scale);
  ctx.fillStyle = t.diamondBg;
  roundRectPath(ctx, -dSize / 2, -dSize / 2, dSize, dSize, Math.round(22 * scale));
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.65)";
  ctx.lineWidth = Math.max(2, Math.round(4 * scale));
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.font = `900 ${Math.round(38 * scale)}px Impact, 'Arial Narrow', -apple-system, sans-serif`;
  ctx.fillText(mainPrice, dCx, subUnit ? dCy + Math.round(6 * scale) : dCy + Math.round(14 * scale));
  if (subUnit) {
    ctx.font = `700 ${Math.round(17 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
    ctx.fillText(subUnit, dCx, dCy + Math.round(34 * scale));
  }
  ctx.restore();

  // Bottom bar inside rounded card
  const rawHlLines = (listing.highlights || "").split("\n").map(s => s.trim()).filter(Boolean);
  const pickedHl = lang === "zh"
    ? rawHlLines.find(s => /[\u4e00-\u9fff]/.test(s))
    : rawHlLines.find(s => !/[\u4e00-\u9fff]/.test(s));
  const fallbackHl = lang === "zh"
    ? `${listing.beds || 1} 卧 · ${listing.baths || 1} 卫 · ${listing.parking || 0} 车位 · ${formatCityForLang(listing.city, "zh")}`
    : `${listing.beds || 1} BED · ${listing.baths || 1} BATH · ${listing.parking || 0} PARKING · ${formatCityForLang(listing.city, "en")}`;
  const firstHighlight = (pickedHl || fallbackHl).replace(/\s*[（(]整租[)）]\s*/g, "");
  ctx.fillStyle = t.isLight ? "#112041" : "#ffffff";
  ctx.font = `600 ${Math.round(20 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  const mlsText = listing.mls_number ? `MLS® ${listing.mls_number}` : "";
  const mlsW = mlsText ? ctx.measureText(mlsText).width + Math.round(28 * scale) : 0;
  const maxHlW = Math.max(120, cardW - Math.round(48 * scale) - mlsW);
  drawFittedText(ctx, lang === "en" ? firstHighlight.toUpperCase() : firstHighlight, cardX + Math.round(24 * scale), cardY + cardH - Math.round(24 * scale), maxHlW, s => `600 ${s}px -apple-system, 'PingFang SC', sans-serif`, 20 * scale, 13 * scale);
  if (mlsText) {
    ctx.font = `600 ${Math.round(20 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
    ctx.textAlign = "right";
    ctx.fillText(mlsText, cardX + cardW - Math.round(24 * scale), cardY + cardH - Math.round(24 * scale));
    ctx.textAlign = "left";
  }

  drawClassicAvisionFooter(ctx, W, H, scale, listing);
  if (state.socialShowQr) {
    const qrSize = Math.round(88 * scale);
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", W - qrSize - Math.round(18 * scale), cardY + cardH - botStrip - qrSize - Math.round(14 * scale), qrSize);
  }
}

// 1.5G Classic Avision FOR SALE (1:1 复刻原版 For Sale 模版)
async function renderClassicForSale(canvas, listing, agent, cw) {
  const ctx = canvas.getContext("2d");
  const { W, H, lang } = getSocialMeta(listing, "classic_for_sale");
  canvas.width = W; canvas.height = H;
  const scale = Math.min(W, H) / 1080;

  drawClassicAvisionBackdrop(ctx, W, H, scale, cw);
  drawClassicAvisionHeader(ctx, W, scale, listing, lang === "zh" ? "精品在售" : "FOR SALE", lang);

  const cardX = Math.round(42 * scale);
  const cardY = Math.round(146 * scale);
  const cardW = W - cardX * 2;
  const footH = Math.round(142 * scale);
  const cardH = H - cardY - footH - Math.round(22 * scale);

  const photos = listing.photos || [];
  const img = await loadImage(photos.length ? photos[state.socialPhotoIndex % photos.length] : null);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.32)";
  ctx.shadowBlur = Math.round(22 * scale);
  roundRectPath(ctx, cardX, cardY, cardW, cardH, Math.round(24 * scale));
  ctx.fillStyle = "#1e293b";
  ctx.fill();
  ctx.clip();
  drawCoverImage(ctx, img, cardX, cardY, cardW, cardH, "Property Photo");
  ctx.restore();

  // White Horizontal Price Banner (top-right overlapping photo)
  const banW = Math.round(W * 0.50);
  const banH = Math.round(78 * scale);
  const banX = W - banW;
  const banY = cardY + Math.round(32 * scale);

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.28)";
  ctx.shadowBlur = Math.round(16 * scale);
  ctx.fillStyle = "rgba(255,255,255,0.96)";
  roundRectPath(ctx, banX, banY, banW + Math.round(12 * scale), banH, { tl: Math.round(10 * scale), tr: 0, br: 0, bl: Math.round(10 * scale) });
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = "#334155";
  ctx.font = `700 ${Math.round(19 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText(lang === "zh" ? "挂牌" : "LISTING", banX + Math.round(22 * scale), banY + Math.round(34 * scale));
  ctx.fillText(lang === "zh" ? "价格" : "PRICE", banX + Math.round(22 * scale), banY + Math.round(58 * scale));

  const priceStr = (formatPriceForLang(listing.price, lang) || "$998,000").replace(/^\$/, "$ ");
  const maxPriceW = banW - Math.round(142 * scale);
  let priceSz = Math.round(52 * scale);
  ctx.font = `900 ${priceSz}px -apple-system, sans-serif`;
  const pW = ctx.measureText(priceStr).width;
  if (pW > maxPriceW) {
    priceSz = Math.max(Math.round(24 * scale), Math.floor(priceSz * (maxPriceW / pW)));
    ctx.font = `900 ${priceSz}px -apple-system, sans-serif`;
  }
  const priceY = banY + Math.round((banH + priceSz * 0.72) / 2);
  ctx.lineWidth = Math.max(2, Math.round(4 * scale));
  ctx.strokeStyle = "#334155";
  ctx.strokeText(priceStr, banX + Math.round(124 * scale), priceY, maxPriceW);
  ctx.fillStyle = "#facc15";
  ctx.fillText(priceStr, banX + Math.round(124 * scale), priceY, maxPriceW);

  drawClassicAvisionFooter(ctx, W, H, scale, listing);
  if (state.socialShowQr) {
    const qrSize = Math.round(88 * scale);
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", W - qrSize - Math.round(58 * scale), cardY + cardH - qrSize - Math.round(16 * scale), qrSize);
  }
}

// 1.5H Classic Avision LEASED / 已租出 (1:1 复刻原版 Leased 模版)
async function renderClassicLeased(canvas, listing, agent, cw) {
  const ctx = canvas.getContext("2d");
  const { W, H, lang } = getSocialMeta(listing, "classic_leased");
  canvas.width = W; canvas.height = H;
  const sx = W / 1080;
  const sy = H / 1350;
  const sc = Math.min(sx, sy);

  // 1. Top white logo bar
  const topBarH = Math.round(76 * sc);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, topBarH);

  const logoMark = getTintedLogoMark("#111827");
  const textBlockW = Math.round(118 * sc);
  const rightMargin = Math.round(28 * sc);
  const logoH = Math.round(48 * sc);
  const logoW = logoMark ? Math.round((logoMark.width / logoMark.height) * logoH) : 0;
  const lockupX = W - rightMargin - textBlockW - (logoW ? logoW + Math.round(10 * sc) : 0);
  if (logoMark) {
    ctx.drawImage(logoMark, lockupX, Math.round((topBarH - logoH) / 2), logoW, logoH);
  }
  const lxText = lockupX + (logoW ? logoW + Math.round(10 * sc) : 0);
  ctx.fillStyle = "#1f2937";
  ctx.font = `500 ${Math.round(21 * sc)}px -apple-system, 'Helvetica Neue', sans-serif`;
  let cx = lxText;
  for (const ch of "AVISION") {
    ctx.fillText(ch, cx, Math.round(topBarH * 0.46));
    cx += ctx.measureText(ch).width + Math.round(7 * sc);
  }
  ctx.font = `500 ${Math.round(14 * sc)}px -apple-system, 'Helvetica Neue', sans-serif`;
  cx = lxText;
  for (const ch of "HOME") {
    ctx.fillText(ch, cx, Math.round(topBarH * 0.72));
    cx += ctx.measureText(ch).width + Math.round(7 * sc);
  }

  // 2. Bottom crimson marquee strip
  const botBarH = Math.round(64 * sc);

  // 3. Warm cream / parchment backdrop
  const bgGrad = ctx.createLinearGradient(0, topBarH, W, H - botBarH);
  bgGrad.addColorStop(0, "#fdfbf6");
  bgGrad.addColorStop(0.5, "#f6f0e3");
  bgGrad.addColorStop(1, "#ede1cd");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, topBarH, W, H - topBarH - botBarH);

  ctx.save();
  const glow = ctx.createRadialGradient(W * 0.8, topBarH + H * 0.15, 20, W * 0.8, topBarH + H * 0.15, W * 0.45);
  glow.addColorStop(0, "rgba(218, 178, 108, 0.14)");
  glow.addColorStop(1, "rgba(218, 178, 108, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, topBarH, W, H - topBarH - botBarH);
  ctx.restore();

  // 4. Top-left hero headline: "这套已租出" / "JUST LEASED"
  const heroX = Math.round(44 * sx);
  const heroY = topBarH + Math.round(108 * sc);
  ctx.save();
  ctx.shadowColor = "rgba(90, 55, 19, 0.18)";
  ctx.shadowBlur = Math.round(10 * sc);
  ctx.shadowOffsetY = Math.round(4 * sc);
  const titleGrad = ctx.createLinearGradient(heroX, heroY - Math.round(80 * sc), heroX + Math.round(520 * sc), heroY);
  titleGrad.addColorStop(0, "#5c3916");
  titleGrad.addColorStop(0.45, "#b37e3c");
  titleGrad.addColorStop(1, "#5c3916");
  ctx.fillStyle = titleGrad;
  const heroTitle = lang === "en" ? "JUST LEASED" : "这套已租出";
  const sealLeftEdge = (W - Math.round(176 * sc)) - Math.round(114 * sc) * 1.15 - Math.round(36 * sc);
  let heroSz = Math.round(98 * sc);
  ctx.font = `900 ${heroSz}px ${lang === "en" ? "Impact, 'Arial Narrow', " : ""}'PingFang SC', 'Hiragino Sans GB', -apple-system, sans-serif`;
  const maxHeroW = Math.max(Math.round(300 * sc), sealLeftEdge - heroX);
  const hw = ctx.measureText(heroTitle).width;
  if (hw > maxHeroW) {
    heroSz = Math.max(Math.round(54 * sc), Math.floor(heroSz * (maxHeroW / hw)));
    ctx.font = `900 ${heroSz}px ${lang === "en" ? "Impact, 'Arial Narrow', " : ""}'PingFang SC', 'Hiragino Sans GB', -apple-system, sans-serif`;
  }
  ctx.fillText(heroTitle, heroX, heroY);
  ctx.restore();

  // Subtitle with golden laurel sprigs (auto-fitted away from gold seal)
  const subY = heroY + Math.round(48 * sc);
  const cityShort = (formatCityForLang(listing.city, lang) || (lang === "en" ? "Toronto" : "多伦多")).split("(")[0].trim();
  const subText = lang === "en"
    ? `${cityShort} | ${listing.beds || 1} Bed ${listing.baths || 1} Bath | Successfully Leased`
    : `${cityShort} | ${listing.beds || 1}房${listing.baths || 1}卫 | 已成功出租`;
  const subCenterX = heroX + Math.round(295 * sc);
  const sealLeftSafe = (W - Math.round(176 * sc)) - Math.round(114 * sc) * 1.15 - Math.round(54 * sc);
  const maxSubHalf = Math.max(Math.round(130 * sc), Math.min(subCenterX - Math.round(52 * sc), sealLeftSafe - subCenterX));
  const maxSubW = maxSubHalf * 2;
  let subSz = Math.round(31 * sc);
  ctx.font = `700 ${subSz}px -apple-system, 'PingFang SC', sans-serif`;
  let subTextW = ctx.measureText(subText).width;
  if (subTextW > maxSubW) {
    subSz = Math.max(Math.round(16 * sc), Math.floor(subSz * (maxSubW / subTextW)));
    ctx.font = `700 ${subSz}px -apple-system, 'PingFang SC', sans-serif`;
    subTextW = ctx.measureText(subText).width;
  }
  ctx.fillStyle = "#3f2e1d";
  ctx.textAlign = "center";
  ctx.fillText(subText, subCenterX, subY);
  ctx.textAlign = "left";

  // Small laurel curves flanking subtitle
  const drawLaurelSide = (bx, dir) => {
    ctx.save();
    ctx.strokeStyle = "#b08448";
    ctx.fillStyle = "#b08448";
    ctx.lineWidth = Math.max(1.5, 2 * sc);
    ctx.beginPath();
    ctx.moveTo(bx, subY + Math.round(6 * sc));
    ctx.quadraticCurveTo(bx + dir * Math.round(24 * sc), subY - Math.round(10 * sc), bx + dir * Math.round(30 * sc), subY - Math.round(40 * sc));
    ctx.stroke();
    for (let i = 0; i < 4; i++) {
      const t = (i + 1) / 4.5;
      const lx = bx + dir * Math.round(28 * sc * t);
      const ly = subY + Math.round(4 * sc) - Math.round(38 * sc * t);
      ctx.beginPath();
      ctx.ellipse(lx, ly, Math.round(6 * sc), Math.round(2.5 * sc), dir * -0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };
  drawLaurelSide(subCenterX - subTextW / 2 - Math.round(14 * sc), -1);
  drawLaurelSide(subCenterX + subTextW / 2 + Math.round(14 * sc), 1);

  // 5. Address brown gradient pill bar
  const pillX = Math.round(28 * sx);
  const pillY = subY + Math.round(22 * sc);
  const pillW = Math.min(W - Math.round(360 * sc), Math.round(688 * sx));
  const pillH = Math.round(52 * sc);
  ctx.save();
  const pillGrad = ctx.createLinearGradient(pillX, pillY, pillX + pillW, pillY);
  pillGrad.addColorStop(0, "#8f6f47");
  pillGrad.addColorStop(1, "#5c4224");
  ctx.fillStyle = pillGrad;
  roundRectPath(ctx, pillX, pillY, pillW, pillH, Math.round(26 * sc));
  ctx.fill();
  ctx.restore();

  drawIcon(ctx, "pin", pillX + Math.round(18 * sc), pillY + Math.round(13 * sc), Math.round(26 * sc), "#ffffff");
  const cleanAddr = (listing.address || "").replace(/\s*[（(]整租[)）]\s*/g, "").trim();
  const addrStr = `${cleanAddr}  |  ${formatCityForLang(listing.city, lang)}`;
  let addrSz = Math.round(26 * sc);
  ctx.font = `600 ${addrSz}px -apple-system, 'PingFang SC', sans-serif`;
  const maxPillTextW = pillW - Math.round(66 * sc);
  const measuredAddrW = ctx.measureText(addrStr).width;
  if (measuredAddrW > maxPillTextW) {
    addrSz = Math.max(Math.round(14 * sc), Math.floor(addrSz * (maxPillTextW / measuredAddrW)));
    ctx.font = `600 ${addrSz}px -apple-system, 'PingFang SC', sans-serif`;
  }
  ctx.fillStyle = "#ffffff";
  ctx.fillText(addrStr, pillX + Math.round(50 * sc), pillY + Math.round((pillH + addrSz * 0.72) / 2));

  // 6. Top-right Gold Seal ("已租出 / Rented")
  const sealR = Math.round(114 * sc);
  const sealX = W - Math.round(176 * sc);
  const sealY = topBarH + Math.round(134 * sc);

  // Folded red ribbon tails behind seal
  ctx.save();
  ctx.fillStyle = "#a31212";
  ctx.beginPath();
  ctx.moveTo(sealX - sealR * 0.85, sealY + sealR * 0.35);
  ctx.lineTo(sealX - sealR * 1.15, sealY + sealR * 0.92);
  ctx.lineTo(sealX - sealR * 0.72, sealY + sealR * 0.80);
  ctx.lineTo(sealX - sealR * 0.45, sealY + sealR * 1.05);
  ctx.lineTo(sealX - sealR * 0.25, sealY + sealR * 0.50);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Outer gold medal circle
  ctx.save();
  ctx.shadowColor = "rgba(90, 55, 15, 0.28)";
  ctx.shadowBlur = Math.round(16 * sc);
  ctx.shadowOffsetY = Math.round(6 * sc);
  const sealGrad = ctx.createLinearGradient(sealX - sealR, sealY - sealR, sealX + sealR, sealY + sealR);
  sealGrad.addColorStop(0, "#f5df96");
  sealGrad.addColorStop(0.35, "#c99642");
  sealGrad.addColorStop(0.65, "#f7e7ae");
  sealGrad.addColorStop(1, "#9a6c25");
  ctx.fillStyle = sealGrad;
  ctx.beginPath();
  ctx.arc(sealX, sealY, sealR, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Inner seal face & rings
  ctx.save();
  const innerGrad = ctx.createRadialGradient(sealX, sealY - sealR * 0.2, sealR * 0.1, sealX, sealY, sealR * 0.88);
  innerGrad.addColorStop(0, "#fdf2c7");
  innerGrad.addColorStop(0.65, "#dfc077");
  innerGrad.addColorStop(1, "#b48336");
  ctx.fillStyle = innerGrad;
  ctx.beginPath();
  ctx.arc(sealX, sealY, sealR * 0.88, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#7a5216";
  ctx.lineWidth = Math.max(1.5, 2 * sc);
  ctx.stroke();

  ctx.setLineDash([4 * sc, 4 * sc]);
  ctx.beginPath();
  ctx.arc(sealX, sealY, sealR * 0.80, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Small crown at top of seal
  ctx.fillStyle = "#6e4710";
  const crY = sealY - sealR * 0.56;
  ctx.beginPath();
  ctx.moveTo(sealX - 16 * sc, crY + 8 * sc);
  ctx.lineTo(sealX - 20 * sc, crY - 6 * sc);
  ctx.lineTo(sealX - 8 * sc, crY + 2 * sc);
  ctx.lineTo(sealX, crY - 10 * sc);
  ctx.lineTo(sealX + 8 * sc, crY + 2 * sc);
  ctx.lineTo(sealX + 20 * sc, crY - 6 * sc);
  ctx.lineTo(sealX + 16 * sc, crY + 8 * sc);
  ctx.closePath();
  ctx.fill();

  // Stars at bottom of seal
  ctx.font = `700 ${Math.round(13 * sc)}px -apple-system, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText("★ ★ ★ ★", sealX, sealY + sealR * 0.68);
  ctx.restore();

  // Tilted red ribbon across the seal
  ctx.save();
  ctx.translate(sealX, sealY + Math.round(4 * sc));
  ctx.rotate(-0.18);
  ctx.shadowColor = "rgba(0,0,0,0.28)";
  ctx.shadowBlur = Math.round(10 * sc);
  const ribW = sealR * 2.24;
  const ribH = Math.round(74 * sc);
  const redGrad = ctx.createLinearGradient(-ribW / 2, 0, ribW / 2, 0);
  redGrad.addColorStop(0, "#9e1313");
  redGrad.addColorStop(0.5, "#dc2626");
  redGrad.addColorStop(1, "#9e1313");
  ctx.fillStyle = redGrad;
  roundRectPath(ctx, -ribW / 2, -ribH / 2, ribW, ribH, Math.round(8 * sc));
  ctx.fill();
  ctx.strokeStyle = "#f5df96";
  ctx.lineWidth = Math.max(1.5, 2 * sc);
  ctx.stroke();

  ctx.shadowBlur = 0;
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.font = `900 ${Math.round((lang === "en" ? 42 : 46) * sc)}px 'PingFang SC', -apple-system, sans-serif`;
  ctx.fillText(lang === "en" ? "LEASED" : "已租出", 0, Math.round(15 * sc));

  ctx.fillStyle = "#fde68a";
  ctx.font = `italic 600 ${Math.round((lang === "en" ? 20 : 24) * sc)}px Georgia, serif`;
  ctx.fillText(lang === "en" ? "Successfully" : "Rented", 0, Math.round(62 * sc));
  ctx.restore();

  // Tagline below seal
  const tagY = sealY + sealR + Math.round(32 * sc);
  ctx.save();
  ctx.translate(sealX, tagY);
  ctx.rotate(-0.07);
  ctx.fillStyle = "#8a6a44";
  ctx.textAlign = "center";
  ctx.font = `italic 600 ${Math.round(38 * sc)}px Georgia, 'Times New Roman', serif`;
  ctx.fillText("Toronto Living", 0, 0);
  ctx.restore();

  ctx.fillStyle = "#4a3723";
  ctx.textAlign = "center";
  ctx.font = `700 ${Math.round((lang === "en" ? 19 : 22) * sc)}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText(lang === "en" ? "Ideal Rental Starts Here" : "理想租住 从这里开始", sealX, tagY + Math.round(28 * sc));
  ctx.textAlign = "left";

  // 7. Middle section: Main photo (left) + Price & Specs card (right)
  const midY = Math.max(pillY + pillH + Math.round(22 * sc), tagY + Math.round(42 * sc));
  const hlH = Math.round(284 * sy);
  const midH = Math.max(Math.round(280 * sc), H - botBarH - midY - hlH - Math.round(28 * sc));

  const photoX = Math.round(24 * sx);
  const photoW = Math.round(696 * sx);
  const photos = listing.photos || [];
  const img = await loadImage(photos.length ? photos[state.socialPhotoIndex % photos.length] : null);

  ctx.save();
  ctx.shadowColor = "rgba(60, 40, 15, 0.16)";
  ctx.shadowBlur = Math.round(16 * sc);
  ctx.fillStyle = "#ffffff";
  roundRectPath(ctx, photoX, midY, photoW, midH, Math.round(14 * sc));
  ctx.fill();
  ctx.clip();
  drawCoverImage(ctx, img, photoX + Math.round(4 * sc), midY + Math.round(4 * sc), photoW - Math.round(8 * sc), midH - Math.round(8 * sc), "Property Photo");
  ctx.restore();

  // Right Info Card
  const infoX = photoX + photoW + Math.round(18 * sx);
  const infoW = W - infoX - Math.round(24 * sx);
  const infoY = midY + Math.round(12 * sc);
  const infoH = midH - Math.round(12 * sc);

  ctx.save();
  ctx.shadowColor = "rgba(60, 40, 15, 0.10)";
  ctx.shadowBlur = Math.round(14 * sc);
  ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
  roundRectPath(ctx, infoX, infoY, infoW, infoH, Math.round(18 * sc));
  ctx.fill();
  ctx.strokeStyle = "#c4a982";
  ctx.lineWidth = Math.max(1.5, 2 * sc);
  ctx.stroke();
  ctx.restore();

  const ix = infoX + Math.round(22 * sc);
  ctx.fillStyle = "#3f2e1d";
  ctx.font = `700 ${Math.round((lang === "en" ? 27 : 30) * sc)}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText(lang === "en" ? "Leased Price:" : "租出价：", ix, infoY + Math.round(48 * sc));

  const rawPrice = (formatPriceForLang(listing.price, lang) || "$3,000 / mo").trim();
  const mainPrice = rawPrice.split("/")[0].replace(/\s*·.*/, "").trim();
  let priceSz = Math.round(68 * sc);
  ctx.font = `900 ${priceSz}px Impact, 'Arial Narrow', -apple-system, sans-serif`;
  const maxPriceW = infoW - Math.round(88 * sc);
  const pW = ctx.measureText(mainPrice).width;
  if (pW > maxPriceW) {
    priceSz = Math.max(Math.round(34 * sc), Math.floor(priceSz * (maxPriceW / pW)));
    ctx.font = `900 ${priceSz}px Impact, 'Arial Narrow', -apple-system, sans-serif`;
  }
  const priceY = infoY + Math.round(120 * sc);
  ctx.fillStyle = "#8a5a2b";
  ctx.fillText(mainPrice, ix, priceY);
  const actualPW = ctx.measureText(mainPrice).width;
  ctx.fillStyle = "#4a3723";
  ctx.font = `700 ${Math.round(28 * sc)}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText(lang === "en" ? "/mo" : "/月", ix + actualPW + Math.round(6 * sc), priceY - Math.round(4 * sc));

  const divY = infoY + Math.round(146 * sc);
  ctx.strokeStyle = "#e5d9c5";
  ctx.lineWidth = Math.max(1, 1.5 * sc);
  ctx.beginPath();
  ctx.moveTo(ix, divY);
  ctx.lineTo(infoX + infoW - Math.round(22 * sc), divY);
  ctx.stroke();

  // Extract sqft if present in highlights
  const sqftMatch = (listing.highlights || "").match(/(\d[\d,]*\s*[-–~]\s*\d[\d,]*\s*sq\s*ft|\d[\d,]*\s*sq\s*ft)/i);
  const areaLabel = sqftMatch
    ? (lang === "en" ? sqftMatch[1] : sqftMatch[1].replace(/sq\s*ft/i, "平方英尺"))
    : `MLS# ${listing.mls_number || (lang === "en" ? "Featured" : "精选房源")}`;

  const specRows = [
    { icon: "bed", text: lang === "en" ? `${listing.beds || 1} Bed · ${listing.baths || 1} Bath` : `${listing.beds || 1}房${listing.baths || 1}卫` },
    { icon: "home", text: areaLabel },
    { icon: "parking", text: lang === "en" ? `${listing.parking || 0} Parking` : `共${listing.parking || 0}个车位` }
  ];
  if (sqftMatch && listing.mls_number) {
    specRows.push({ icon: "tag", text: `MLS® ${listing.mls_number}` });
  }
  const availSpecH = Math.max(Math.round(180 * sc), infoY + infoH - divY - Math.round(18 * sc));
  const rowGap = Math.floor(availSpecH / specRows.length);
  const rowStart = divY + Math.round(rowGap * 0.54);

  specRows.forEach((row, idx) => {
    const cy = rowStart + idx * rowGap;
    const br = Math.round(25 * sc);
    const bcx = ix + br;
    ctx.fillStyle = "#8a6842";
    ctx.beginPath();
    ctx.arc(bcx, cy, br, 0, Math.PI * 2);
    ctx.fill();

    if (row.icon === "home") {
      ctx.save();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = Math.max(1.8, 2.4 * sc);
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(bcx - 11 * sc, cy + 1 * sc);
      ctx.lineTo(bcx, cy - 10 * sc);
      ctx.lineTo(bcx + 11 * sc, cy + 1 * sc);
      ctx.stroke();
      ctx.strokeRect(bcx - 8 * sc, cy + 1 * sc, 16 * sc, 10 * sc);
      ctx.restore();
    } else if (row.icon === "tag") {
      ctx.save();
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.font = `900 ${Math.round(16 * sc)}px -apple-system, sans-serif`;
      ctx.fillText("MLS", bcx, cy + Math.round(6 * sc));
      ctx.restore();
    } else {
      drawIcon(ctx, row.icon, bcx - Math.round(14 * sc), cy - Math.round(14 * sc), Math.round(28 * sc), "#ffffff");
    }

    ctx.fillStyle = "#3f2e1d";
    let lblSz = Math.round(30 * sc);
    ctx.font = `700 ${lblSz}px -apple-system, 'PingFang SC', sans-serif`;
    const maxLblW = infoX + infoW - (bcx + br + Math.round(24 * sc));
    const lw = ctx.measureText(row.text).width;
    if (lw > maxLblW) {
      lblSz = Math.max(Math.round(17 * sc), Math.floor(lblSz * (maxLblW / lw)));
      ctx.font = `700 ${lblSz}px -apple-system, 'PingFang SC', sans-serif`;
    }
    ctx.fillText(row.text, bcx + br + Math.round(14 * sc), cy + Math.round(lblSz * 0.35));
  });

  // 8. Bottom Highlights Card ("房源亮点")
  const hlX = Math.round(24 * sx);
  const hlW = W - hlX * 2;
  const hlY = midY + midH + Math.round(16 * sc);

  ctx.save();
  ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
  roundRectPath(ctx, hlX, hlY, hlW, hlH, Math.round(16 * sc));
  ctx.fill();
  ctx.strokeStyle = "#d6c2a5";
  ctx.lineWidth = Math.max(1.5, 2 * sc);
  ctx.stroke();
  ctx.restore();

  // Top-left "房源亮点" / "HIGHLIGHTS" bronze tab
  const tabW = Math.round(256 * sc);
  const tabH = Math.round(48 * sc);
  ctx.save();
  const tabGrad = ctx.createLinearGradient(hlX, hlY, hlX + tabW, hlY);
  tabGrad.addColorStop(0, "#5c3f20");
  tabGrad.addColorStop(1, "#85623c");
  ctx.fillStyle = tabGrad;
  roundRectPath(ctx, hlX, hlY, tabW, tabH, { tl: Math.round(16 * sc), tr: 0, br: Math.round(24 * sc), bl: 0 });
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = `800 ${Math.round(27 * sc)}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText(lang === "en" ? "HIGHLIGHTS" : "房源亮点", hlX + Math.round(40 * sc), hlY + Math.round(33 * sc));
  ctx.restore();

  // Right watermark inside highlights card
  ctx.save();
  ctx.translate(hlX + hlW - Math.round(86 * sc), hlY + Math.round(hlH * 0.44));
  ctx.rotate(-0.14);
  ctx.fillStyle = "rgba(138, 106, 68, 0.36)";
  ctx.textAlign = "center";
  ctx.font = `italic 600 ${Math.round((lang === "en" ? 21 : 23) * sc)}px Georgia, 'PingFang SC', serif`;
  ctx.fillText(lang === "en" ? "Better Living" : "家的美好", 0, 0);
  ctx.fillText(lang === "en" ? "Starts Here" : "从这里延续", 0, Math.round(28 * sc));
  ctx.restore();

  // Highlight bullet lines (dynamically scaled to fill the box)
  const allHl = (listing.highlights || "").split("\n").map(s => s.replace(/\s*[（(]整租[)）]\s*/g, "").trim()).filter(Boolean);
  const langHl = lang === "en" ? allHl.filter(s => !/[\u4e00-\u9fff]/.test(s)) : allHl;
  const hlLines = (langHl.length ? langHl : [
    `Listed & Leased by ${OFFICE.company}`,
    `${listing.beds || 1} Bed, ${listing.baths || 1} Bath, ${listing.parking || 0} Parking${sqftMatch ? ` · ${sqftMatch[1]}` : ""}`,
    `Prime Location in ${formatCityForLang(listing.city, "en") || "Greater Toronto Area"}`,
    `Successfully Leased · Contact ${agent.name} (${agent.phone})`
  ]).slice(0, 5);
  const availHlH = Math.max(Math.round(120 * sc), hlH - tabH - Math.round(48 * sc));
  const lineStep = Math.floor(availHlH / Math.max(1, hlLines.length));
  const lineStartY = hlY + tabH + Math.round(lineStep * 0.64);
  const maxTextW = hlW - Math.round(180 * sc);
  const baseHlSz = Math.min(Math.round(33 * sc), Math.max(Math.round(23 * sc), Math.floor(lineStep * 0.68)));

  hlLines.forEach((ln, idx) => {
    const ly = lineStartY + idx * lineStep;
    const cbx = hlX + Math.round(38 * sc);
    ctx.fillStyle = "#9a784d";
    ctx.beginPath();
    ctx.arc(cbx, ly - Math.round(9 * sc), Math.round(12 * sc), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = Math.max(1.5, 2.4 * sc);
    ctx.beginPath();
    ctx.moveTo(cbx - 5 * sc, ly - 9 * sc);
    ctx.lineTo(cbx - 1 * sc, ly - 5 * sc);
    ctx.lineTo(cbx + 6 * sc, ly - 12.5 * sc);
    ctx.stroke();

    ctx.fillStyle = "#3f2e1d";
    let hlSz = baseHlSz;
    ctx.font = `600 ${hlSz}px -apple-system, 'PingFang SC', sans-serif`;
    const measuredW = ctx.measureText(ln).width;
    if (measuredW > maxTextW) {
      hlSz = Math.max(Math.round(18 * sc), Math.floor(hlSz * (maxTextW / measuredW)));
      ctx.font = `600 ${hlSz}px -apple-system, 'PingFang SC', sans-serif`;
    }
    let out = ln;
    while (out.length > 6 && ctx.measureText(out).width > maxTextW) {
      out = out.slice(0, -1);
    }
    if (out !== ln) out = out.slice(0, -1) + "…";
    ctx.fillText(out, cbx + Math.round(24 * sc), ly);
  });

  // Bottom centered tagline inside highlights card
  const footNote = `${agent.name} · ${agent.phone} · ${OFFICE.company}`;
  const fnY = hlY + hlH - Math.round(15 * sc);
  ctx.font = `700 ${Math.round(24 * sc)}px -apple-system, 'PingFang SC', sans-serif`;
  const fnW = ctx.measureText(footNote).width;
  ctx.fillStyle = "#5c462e";
  ctx.textAlign = "center";
  ctx.fillText(footNote, W / 2, fnY);
  ctx.textAlign = "left";
  ctx.strokeStyle = "#c9b393";
  ctx.lineWidth = Math.max(1, 1.4 * sc);
  ctx.beginPath();
  ctx.moveTo(W / 2 - fnW / 2 - Math.round(72 * sc), fnY - Math.round(7 * sc));
  ctx.lineTo(W / 2 - fnW / 2 - Math.round(16 * sc), fnY - Math.round(7 * sc));
  ctx.moveTo(W / 2 + fnW / 2 + Math.round(16 * sc), fnY - Math.round(7 * sc));
  ctx.lineTo(W / 2 + fnW / 2 + Math.round(72 * sc), fnY - Math.round(7 * sc));
  ctx.stroke();

  // 9. Bottom crimson marquee strip: repeating "已租出"
  const botY = H - botBarH;
  const redBarGrad = ctx.createLinearGradient(0, botY, W, botY);
  redBarGrad.addColorStop(0, "#8c0000");
  redBarGrad.addColorStop(0.5, "#ad1115");
  redBarGrad.addColorStop(1, "#8c0000");
  ctx.fillStyle = redBarGrad;
  ctx.fillRect(0, botY, W, botBarH);

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, botY, W, botBarH);
  ctx.clip();
  ctx.fillStyle = "#ffffff";
  ctx.font = `900 ${Math.round(44 * sc)}px 'PingFang SC', -apple-system, sans-serif`;
  const marqueeText = lang === "en" ? "LEASED" : "已租出";
  const stepW = Math.round((lang === "en" ? 210 : 190) * sc);
  for (let mx = -Math.round(30 * sc); mx < W + stepW; mx += stepW) {
    ctx.fillText(marqueeText, mx, botY + Math.round(botBarH * 0.72));
  }
  ctx.restore();
}

function drawFourPointSparkle(ctx, cx, cy, r, alpha = 0.95) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.shadowColor = "rgba(253, 224, 71, 0.9)";
  ctx.shadowBlur = Math.max(4, r * 0.6);
  const inner = r * 0.22;
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
  grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
  grad.addColorStop(0.35, `rgba(253, 224, 71, ${alpha})`);
  grad.addColorStop(1, "rgba(245, 158, 11, 0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(inner * 0.5, -inner * 0.5, r, 0);
  ctx.quadraticCurveTo(inner * 0.5, inner * 0.5, 0, r);
  ctx.quadraticCurveTo(-inner * 0.5, inner * 0.5, -r, 0);
  ctx.quadraticCurveTo(-inner * 0.5, -inner * 0.5, 0, -r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// 1.5I Classic Avision LEASED Gold 3-Photo Collage (1:1 复刻三图拼贴金字 Leased 模版)
async function renderClassicLeasedGold(canvas, listing, agent, cw) {
  const ctx = canvas.getContext("2d");
  const { W, H, lang } = getSocialMeta(listing, "classic_leased_gold");
  canvas.width = W; canvas.height = H;
  const scale = Math.min(W, H) / 1080;

  const photos = listing.photos || [];
  const baseIdx = state.socialPhotoIndex || 0;
  const img1 = await loadImage(photos.length ? photos[baseIdx % photos.length] : null);
  const img2 = await loadImage(photos.length ? photos[(baseIdx + 1) % photos.length] : null);
  const img3 = await loadImage(photos.length ? photos[(baseIdx + 2) % photos.length] : null);

  const t = getClassicTheme();

  // 1. Official backdrop + subtle blurred photo texture so hue matches the exact steel gray-blue
  drawClassicAvisionBackdrop(ctx, W, H, scale, cw);
  if (img1) {
    ctx.save();
    ctx.globalAlpha = t.isLight ? 0.12 : 0.16;
    ctx.filter = `blur(${Math.round(14 * scale)}px) saturate(0)`;
    drawCoverImage(ctx, img1, -24, -24, W + 48, H + 48, "");
    ctx.restore();
  }

  // Soft outer bokeh circles
  ctx.save();
  [[0.12, 0.08, 22], [0.68, 0.09, 26], [0.97, 0.62, 18], [0.02, 0.72, 14]].forEach(([px, py, pr]) => {
    ctx.fillStyle = t.isLight ? "rgba(17,32,65,0.06)" : "rgba(255,255,255,0.08)";
    ctx.beginPath();
    ctx.arc(W * px, H * py, pr * scale, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // 2. Top-left ribbon address + city
  const ribY = Math.round(30 * scale);
  const ribH = Math.round(44 * scale);
  const addrX = Math.round(52 * scale);
  const addrText = (listing.address || "").replace(/\s*[（(]整租[)）]\s*/g, "").trim().toUpperCase();
  let addrFontSize = Math.round(31 * scale);
  const maxAddrW = W - Math.round(140 * scale);
  ctx.font = `700 ${addrFontSize}px -apple-system, 'PingFang SC', sans-serif`;
  const addrMeasured = ctx.measureText(addrText).width;
  if (addrMeasured > maxAddrW) {
    addrFontSize = Math.max(Math.round(18 * scale), Math.floor(addrFontSize * (maxAddrW / addrMeasured)));
    ctx.font = `700 ${addrFontSize}px -apple-system, 'PingFang SC', sans-serif`;
  }
  const ribW = Math.min(W - Math.round(60 * scale), Math.max(Math.round(W * 0.50), addrX + ctx.measureText(addrText).width + Math.round(44 * scale)));
  const rGrad = ctx.createLinearGradient(0, ribY, ribW, ribY);
  rGrad.addColorStop(0, t.leasedRib[0]);
  rGrad.addColorStop(0.82, t.leasedRib[1]);
  rGrad.addColorStop(1, "rgba(48, 58, 76, 0.0)");
  ctx.fillStyle = rGrad;
  ctx.fillRect(0, ribY, ribW, ribH);

  ctx.fillStyle = "#f8fafc";
  ctx.font = `700 ${addrFontSize}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText(addrText, addrX, ribY + Math.round((ribH + addrFontSize * 0.72) / 2));

  const cityText = (formatCityForLang(listing.city, lang) || formatCityForLang(listing.city, "en") || "TORONTO").toUpperCase();
  ctx.fillStyle = t.isLight ? "rgba(17, 32, 65, 0.85)" : "rgba(226, 232, 240, 0.85)";
  ctx.font = `500 ${Math.round(34 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText(cityText, addrX, ribY + ribH + Math.round(46 * scale));

  // 3. Center 3-photo rounded collage (1 tall left + 2 stacked right)
  const footH = Math.round(142 * scale);
  const cardX = Math.round(36 * scale);
  const cardY = Math.round(148 * scale);
  const cardW = W - cardX * 2;
  const cardH = H - cardY - footH - Math.round(20 * scale);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.34)";
  ctx.shadowBlur = Math.round(22 * scale);
  roundRectPath(ctx, cardX, cardY, cardW, cardH, Math.round(36 * scale));
  ctx.fillStyle = "#1e293b";
  ctx.fill();
  ctx.clip();

  drawCoverImage(ctx, img1, cardX, cardY, cardW, cardH, "Property Photo");

  // Subtle bokeh inside photo card
  [[0.46, 0.21, 20], [0.68, 0.19, 26], [0.95, 0.72, 22], [0.76, 0.85, 18], [0.35, 0.76, 16], [0.18, 0.90, 20]].forEach(([bx, by, br]) => {
    ctx.fillStyle = "rgba(255,255,255,0.10)";
    ctx.beginPath();
    ctx.arc(cardX + cardW * bx, cardY + cardH * by, br * scale, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // 4. Giant tilted gold LEASED stamp + 4-point sparkles
  const stampText = lang === "zh" ? "已成功出租" : "LEASED";
  const stampCx = cardX + cardW / 2;
  const stampCy = cardY + cardH * 0.50;
  ctx.save();
  ctx.translate(stampCx, stampCy);
  ctx.rotate(-0.13);
  const stampFontSize = lang === "zh" ? Math.round(156 * scale) : Math.round(238 * scale);
  ctx.font = `900 ${stampFontSize}px 'Arial Narrow', Impact, -apple-system, 'PingFang SC', sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.shadowColor = "rgba(0, 0, 0, 0.48)";
  ctx.shadowBlur = Math.round(22 * scale);
  ctx.shadowOffsetY = Math.round(10 * scale);
  ctx.lineJoin = "round";
  ctx.lineWidth = Math.max(4, Math.round(11 * scale));
  ctx.strokeStyle = "#854d0e";
  ctx.strokeText(stampText, 0, 0, cardW * 0.96);

  ctx.shadowColor = "transparent";
  const goldGrad = ctx.createLinearGradient(0, -stampFontSize * 0.52, 0, stampFontSize * 0.52);
  goldGrad.addColorStop(0, "#d97706");
  goldGrad.addColorStop(0.28, "#f59e0b");
  goldGrad.addColorStop(0.55, "#fde047");
  goldGrad.addColorStop(0.82, "#fbbf24");
  goldGrad.addColorStop(1, "#f59e0b");
  ctx.fillStyle = goldGrad;
  ctx.fillText(stampText, 0, 0, cardW * 0.96);

  ctx.lineWidth = Math.max(1.5, Math.round(2.5 * scale));
  ctx.strokeStyle = "rgba(254, 249, 195, 0.65)";
  ctx.strokeText(stampText, 0, 0, cardW * 0.96);
  ctx.restore();

  // Sparkles around the tilted LEASED stamp
  [
    [0.45, 0.27, 26], [0.59, 0.31, 24], [0.71, 0.30, 18],
    [0.24, 0.46, 22], [0.36, 0.48, 22], [0.47, 0.56, 20],
    [0.64, 0.45, 22], [0.74, 0.54, 24], [0.59, 0.62, 26],
    [0.37, 0.65, 22], [0.27, 0.72, 26], [0.49, 0.71, 22]
  ].forEach(([sx, sy, sr]) => {
    drawFourPointSparkle(ctx, cardX + cardW * sx, cardY + cardH * sy, sr * scale);
  });

  // 5. Classic 3-panel slanted Avision Home footer
  drawClassicAvisionFooter(ctx, W, H, scale, listing);
  if (state.socialShowQr) {
    const qrSize = Math.round(88 * scale);
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", W - qrSize - Math.round(26 * scale), cardY + cardH - qrSize - Math.round(16 * scale), qrSize);
  }
}

// 1.5J Classic Right-Aligned Ribbon Header (for SOLD & SOLD OVER ASKING)
function drawClassicRightHeader(ctx, W, scale, listing, lang = "en") {
  const t = getClassicTheme();
  const ribH = Math.round(48 * scale);
  const ribY = Math.round(28 * scale);
  const notch = Math.round(26 * scale);
  const rightPad = Math.round(56 * scale);

  const addrText = (listing.address || "").replace(/\s*[（(]整租[)）]\s*/g, "").trim();
  const displayAddr = lang === "en" ? addrText : addrText;
  let addrSz = Math.round(32 * scale);
  const maxAddrW = Math.round(W * 0.46);
  ctx.font = `700 ${addrSz}px -apple-system, 'PingFang SC', sans-serif`;
  let addrW = ctx.measureText(displayAddr).width;
  if (addrW > maxAddrW) {
    addrSz = Math.max(Math.round(18 * scale), Math.floor(addrSz * (maxAddrW / addrW)));
    ctx.font = `700 ${addrSz}px -apple-system, 'PingFang SC', sans-serif`;
    addrW = ctx.measureText(displayAddr).width;
  }
  const ribW = Math.max(Math.round(W * 0.40), addrW + rightPad + notch + Math.round(36 * scale));
  const ribX = W - ribW;

  ctx.save();
  const rGrad = ctx.createLinearGradient(ribX, ribY, W, ribY);
  rGrad.addColorStop(0, t.ribbonEnd);
  rGrad.addColorStop(1, t.ribbonBg);
  ctx.fillStyle = rGrad;
  ctx.beginPath();
  ctx.moveTo(ribX, ribY);
  ctx.lineTo(W, ribY);
  ctx.lineTo(W, ribY + ribH);
  ctx.lineTo(ribX, ribY + ribH);
  ctx.lineTo(ribX + notch, ribY + ribH / 2);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "right";
  ctx.font = `700 ${addrSz}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.fillText(displayAddr, W - rightPad, ribY + Math.round((ribH + addrSz * 0.72) / 2));

  const cityText = (formatCityForLang(listing.city, lang) || formatCityForLang(listing.city, "en") || "TORONTO").toUpperCase();
  ctx.fillStyle = t.isLight ? "#112041" : "#f8fafc";
  drawFittedText(ctx, cityText, W - rightPad, ribY + ribH + Math.round(44 * scale), Math.round(W * 0.44), sz => `600 ${sz}px -apple-system, 'PingFang SC', sans-serif`, 34 * scale, 18 * scale);
  ctx.textAlign = "left";
}

function drawGoldStrokeText(ctx, text, x, y, fontStr, maxW, lineW) {
  ctx.save();
  ctx.font = fontStr;
  ctx.shadowColor = "rgba(0, 0, 0, 0.46)";
  ctx.shadowBlur = Math.max(8, lineW * 3);
  ctx.shadowOffsetY = Math.max(3, lineW);
  ctx.lineJoin = "round";
  ctx.lineWidth = lineW;
  ctx.strokeStyle = "#854d0e";
  ctx.strokeText(text, x, y, maxW);

  ctx.shadowColor = "transparent";
  const m = ctx.measureText(text);
  const textH = Math.max(40, m.actualBoundingBoxAscent + m.actualBoundingBoxDescent || 100);
  const g = ctx.createLinearGradient(x, y - textH, x, y + 8);
  g.addColorStop(0, "#fef08a");
  g.addColorStop(0.32, "#facc15");
  g.addColorStop(0.55, "#ca8a04");
  g.addColorStop(0.82, "#fde047");
  g.addColorStop(1, "#f59e0b");
  ctx.fillStyle = g;
  ctx.fillText(text, x, y, maxW);

  ctx.lineWidth = Math.max(1, lineW * 0.25);
  ctx.strokeStyle = "rgba(254, 249, 195, 0.75)";
  ctx.strokeText(text, x, y, maxW);
  ctx.restore();
}

function drawSoldPricePill(ctx, W, scale, banY, priceText) {
  const banW = Math.round(W * 0.44);
  const banH = Math.round(78 * scale);
  const banX = W - banW;

  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.18)";
  ctx.shadowBlur = Math.round(14 * scale);
  const bg = ctx.createLinearGradient(banX, banY, W, banY);
  bg.addColorStop(0, "rgba(255, 255, 255, 0.72)");
  bg.addColorStop(0.35, "rgba(255, 255, 255, 0.92)");
  bg.addColorStop(1, "rgba(255, 255, 255, 0.98)");
  ctx.fillStyle = bg;
  roundRectPath(ctx, banX, banY, banW + Math.round(12 * scale), banH, { tl: Math.round(banH / 2), tr: 0, br: 0, bl: Math.round(banH / 2) });
  ctx.fill();
  ctx.restore();

  const cleanStr = (priceText || "$1,400,000").replace(/^\$/, "$ ").trim();
  const maxPW = banW - Math.round(74 * scale);
  let pSz = Math.round(52 * scale);
  ctx.font = `900 ${pSz}px -apple-system, 'PingFang SC', sans-serif`;
  const pW = ctx.measureText(cleanStr).width;
  if (pW > maxPW) {
    pSz = Math.max(Math.round(24 * scale), Math.floor(pSz * (maxPW / pW)));
    ctx.font = `900 ${pSz}px -apple-system, 'PingFang SC', sans-serif`;
  }
  const py = banY + Math.round((banH + pSz * 0.72) / 2);
  ctx.save();
  ctx.textAlign = "right";
  ctx.lineJoin = "round";
  ctx.lineWidth = Math.max(2, Math.round(4 * scale));
  ctx.strokeStyle = "#334155";
  ctx.strokeText(cleanStr, W - Math.round(52 * scale), py, maxPW);
  ctx.fillStyle = "#facc15";
  ctx.fillText(cleanStr, W - Math.round(52 * scale), py, maxPW);
  ctx.restore();
}

// 1.5K Classic Avision COMING SOON (Standard Footer)
async function renderClassicComingSoon(canvas, listing, agent, cw) {
  const ctx = canvas.getContext("2d");
  const { W, H, lang } = getSocialMeta(listing, "classic_coming_soon");
  canvas.width = W; canvas.height = H;
  const scale = Math.min(W, H) / 1080;

  drawClassicAvisionBackdrop(ctx, W, H, scale, cw);
  drawClassicAvisionHeader(ctx, W, scale, listing, lang === "zh" ? "即将上市" : "COMING SOON", lang);

  const cardX = Math.round(42 * scale);
  const cardY = Math.round(146 * scale);
  const cardW = W - cardX * 2;
  const footH = Math.round(142 * scale);
  const cardH = H - cardY - footH - Math.round(22 * scale);

  const photos = listing.photos || [];
  const img = await loadImage(photos.length ? photos[state.socialPhotoIndex % photos.length] : null);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.30)";
  ctx.shadowBlur = Math.round(22 * scale);
  roundRectPath(ctx, cardX, cardY, cardW, cardH, Math.round(24 * scale));
  ctx.fillStyle = "#1e293b";
  ctx.fill();
  ctx.clip();
  drawCoverImage(ctx, img, cardX, cardY, cardW, cardH, "Property Photo");

  // Subtle ambient bokeh circles
  [[0.46, 0.14, 18], [0.22, 0.36, 26], [0.76, 0.64, 16]].forEach(([bx, by, br]) => {
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.beginPath();
    ctx.arc(cardX + cardW * bx, cardY + cardH * by, br * scale, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  drawClassicAvisionFooter(ctx, W, H, scale, listing);
  if (state.socialShowQr) {
    const qrSize = Math.round(88 * scale);
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", W - qrSize - Math.round(58 * scale), cardY + cardH - qrSize - Math.round(16 * scale), qrSize);
  }
}

// 1.5L Classic Avision COMING SOON (Agent Portrait Edition)
async function renderClassicComingSoonAgent(canvas, listing, agent, cw) {
  const ctx = canvas.getContext("2d");
  const { W, H, lang } = getSocialMeta(listing, "classic_coming_soon_agent");
  canvas.width = W; canvas.height = H;
  const scale = Math.min(W, H) / 1080;
  const t = getClassicTheme();

  drawClassicAvisionBackdrop(ctx, W, H, scale, cw);
  drawClassicAvisionHeader(ctx, W, scale, listing, lang === "zh" ? "即将上市" : "COMING SOON", lang);

  const cardX = Math.round(42 * scale);
  const cardY = Math.round(146 * scale);
  const cardW = W - cardX * 2;
  const footH = Math.round(148 * scale);
  const cardH = H - cardY - footH - Math.round(22 * scale);

  const photos = listing.photos || [];
  const img = await loadImage(photos.length ? photos[state.socialPhotoIndex % photos.length] : null);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.30)";
  ctx.shadowBlur = Math.round(22 * scale);
  roundRectPath(ctx, cardX, cardY, cardW, cardH, Math.round(24 * scale));
  ctx.fillStyle = "#1e293b";
  ctx.fill();
  ctx.clip();
  drawCoverImage(ctx, img, cardX, cardY, cardW, cardH, "Property Photo");
  ctx.restore();

  // Top-right white horizontal specs bar overlapping photo
  const spW = Math.round(W * 0.49);
  const spH = Math.round(58 * scale);
  const spX = W - spW;
  const spY = cardY - Math.round(6 * scale);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.22)";
  ctx.shadowBlur = Math.round(14 * scale);
  ctx.fillStyle = "rgba(255,255,255,0.97)";
  roundRectPath(ctx, spX, spY, spW + Math.round(10 * scale), spH, { tl: Math.round(14 * scale), tr: 0, br: 0, bl: Math.round(14 * scale) });
  ctx.fill();
  ctx.restore();

  const icSz = Math.round(32 * scale);
  const spColW = Math.round((spW - Math.round(36 * scale)) / 3);
  const specsData = [
    { icon: "bath", val: listing.baths || "1" },
    { icon: "bed", val: listing.beds || "1" },
    { icon: "parking", val: listing.parking || "0" }
  ];
  specsData.forEach((sp, idx) => {
    const sx = spX + Math.round(24 * scale) + idx * spColW;
    const sy = spY + Math.round((spH - icSz) / 2);
    drawIcon(ctx, sp.icon, sx, sy, icSz, "#334155");
    ctx.fillStyle = "#1e293b";
    ctx.font = `700 ${Math.round(24 * scale)}px -apple-system, sans-serif`;
    ctx.fillText(`|  ${sp.val}`, sx + icSz + Math.round(10 * scale), spY + Math.round(38 * scale));
  });

  // Agent Slanted Footer
  const footY = H - footH;
  const slant = Math.round(42 * scale);
  const pRightStart = Math.round(W * 0.77);

  ctx.fillStyle = t.footBase;
  ctx.fillRect(0, footY, W, footH);

  ctx.save();
  ctx.shadowColor = t.isLight ? "rgba(17,32,65,0.14)" : "rgba(0,0,0,0.42)";
  ctx.shadowBlur = Math.round(14 * scale);
  const rGrad = ctx.createLinearGradient(pRightStart, footY, W, H);
  rGrad.addColorStop(0, t.footLeft[0]);
  rGrad.addColorStop(1, t.footLeft[1]);
  ctx.fillStyle = rGrad;
  ctx.beginPath();
  ctx.moveTo(pRightStart, footY - Math.round(10 * scale));
  ctx.lineTo(W, footY - Math.round(10 * scale));
  ctx.lineTo(W, H);
  ctx.lineTo(pRightStart - slant, H);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Rightmost logo + company
  const logoMark = getTintedLogoMark(t.footText);
  const rxLogo = pRightStart + Math.round(10 * scale);
  let rxText = rxLogo;
  if (logoMark) {
    const lh = Math.round(52 * scale);
    const lw = Math.round((logoMark.width / logoMark.height) * lh);
    ctx.drawImage(logoMark, rxLogo, footY + Math.round(26 * scale), lw, lh);
    rxText = rxLogo + lw + Math.round(10 * scale);
  }
  ctx.fillStyle = t.footText;
  ctx.font = `400 ${Math.round(18 * scale)}px -apple-system, 'Helvetica Neue', sans-serif`;
  let cx = rxText;
  for (const ch of "AVISION") {
    ctx.fillText(ch, cx, footY + Math.round(46 * scale));
    cx += ctx.measureText(ch).width + Math.round(5 * scale);
  }
  ctx.font = `400 ${Math.round(13 * scale)}px -apple-system, 'Helvetica Neue', sans-serif`;
  cx = rxText;
  for (const ch of "HOME") {
    ctx.fillText(ch, cx, footY + Math.round(68 * scale));
    cx += ctx.measureText(ch).width + Math.round(5 * scale);
  }
  ctx.font = `900 ${Math.round(12 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(OFFICE.company, rxLogo - Math.round(8 * scale), footY + Math.round(112 * scale));

  // Center-left Agent details
  const ax = Math.round(332 * scale);
  const maxAgentW = pRightStart - ax - Math.round(36 * scale);
  ctx.fillStyle = t.footText;
  ctx.font = `900 ${Math.round(46 * scale)}px Impact, 'Arial Narrow', -apple-system, sans-serif`;
  ctx.fillText(agent.name || "Kenny Liu", ax, footY + Math.round(46 * scale), maxAgentW * 0.62);
  const nameW = Math.min(maxAgentW * 0.62, ctx.measureText(agent.name || "Kenny Liu").width);
  ctx.font = `700 ${Math.round(18 * scale)}px -apple-system, sans-serif`;
  ctx.fillStyle = t.footSub;
  ctx.fillText(agent.title || "Broker of Record", ax + nameW + Math.round(16 * scale), footY + Math.round(44 * scale), maxAgentW - nameW - Math.round(16 * scale));

  drawIcon(ctx, "phone", ax - Math.round(4 * scale), footY + Math.round(58 * scale), Math.round(34 * scale), t.footIcon);
  ctx.fillStyle = t.footText;
  ctx.font = `400 ${Math.round(40 * scale)}px -apple-system, sans-serif`;
  ctx.fillText(agent.phone || OFFICE.tel, ax + Math.round(34 * scale), footY + Math.round(92 * scale), maxAgentW - Math.round(34 * scale));

  const contactItems = [
    { icon: "email", val: agent.email },
    { icon: "ig", val: agent.instagram },
    { icon: "wechat", val: agent.wechat }
  ].filter(it => it.val);
  let cix = ax;
  const ciy = footY + Math.round(110 * scale);
  ctx.font = `500 ${Math.round(16 * scale)}px -apple-system, sans-serif`;
  contactItems.forEach(it => {
    if (cix > pRightStart - Math.round(90 * scale)) return;
    drawIcon(ctx, it.icon, cix, ciy, Math.round(20 * scale), t.footIcon);
    ctx.fillStyle = t.footSub;
    ctx.fillText(it.val, cix + Math.round(24 * scale), ciy + Math.round(16 * scale));
    cix += Math.round(24 * scale) + ctx.measureText(it.val).width + Math.round(18 * scale);
  });

  // Bottom-left Agent Portrait inside clean circle
  const avImg = await loadImage(agent.avatar_data || "");
  if (avImg) {
    const r = Math.round(118 * scale);
    const cx = Math.round(166 * scale);
    const cy = H - Math.round(138 * scale);
    drawPortraitInCircle(ctx, avImg, cx, cy, r, Math.max(4, Math.round(6 * scale)), "#ffffff");
  } else {
    const pW = Math.round(220 * scale);
    const pH = Math.round(220 * scale);
    const pX = Math.round(36 * scale);
    const pY = H - pH - Math.round(24 * scale);
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.34)";
    ctx.shadowBlur = Math.round(18 * scale);
    ctx.fillStyle = t.ribbonBg;
    ctx.beginPath();
    ctx.arc(pX + pW / 2, pY + pH / 2, pW / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = `900 ${Math.round(76 * scale)}px -apple-system, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const initials = (agent.name || "AH").split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
    ctx.fillText(initials, pX + pW / 2, pY + pH / 2);
    ctx.restore();
  }
}

const PORTRAIT_CUTOUT_CACHE = new Map();
function trimTransparentCanvas(srcCanvas) {
  const w = srcCanvas.width, h = srcCanvas.height;
  const ctx = srcCanvas.getContext("2d");
  const data = ctx.getImageData(0, 0, w, h).data;
  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 20) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX || maxY < minY) return srcCanvas;
  const cw = maxX - minX + 1, ch = maxY - minY + 1;
  const out = document.createElement("canvas");
  out.width = cw; out.height = ch;
  out.getContext("2d").drawImage(srcCanvas, minX, minY, cw, ch, 0, 0, cw, ch);
  return out;
}

function getPortraitCutout(img) {
  if (!img || !img.width || !img.height) return null;
  const key = img.src || "";
  if (key && PORTRAIT_CUTOUT_CACHE.has(key)) return PORTRAIT_CUTOUT_CACHE.get(key);

  const maxDim = 640;
  const sc = Math.min(1, maxDim / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * sc));
  const h = Math.max(1, Math.round(img.height * sc));
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, w, h);
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;

  // Check if already has transparent background
  let borderTotal = 0, borderTrans = 0;
  for (let x = 0; x < w; x++) {
    borderTotal += 2;
    if (d[x * 4 + 3] < 245) borderTrans++;
    if (d[((h - 1) * w + x) * 4 + 3] < 245) borderTrans++;
  }
  for (let y = 0; y < h; y++) {
    borderTotal += 2;
    if (d[(y * w) * 4 + 3] < 245) borderTrans++;
    if (d[(y * w + (w - 1)) * 4 + 3] < 245) borderTrans++;
  }
  if (borderTrans / Math.max(1, borderTotal) >= 0.12) {
    const trimmed = trimTransparentCanvas(c);
    if (key) PORTRAIT_CUTOUT_CACHE.set(key, trimmed);
    return trimmed;
  }

  const n = w * h;
  const bgMask = new Uint8Array(n);
  const q = new Int32Array(n);
  let qh = 0, qt = 0;

  // Pass 1: Remove pure/near-white outer letterbox margins if present
  const isNearWhite = (i) => d[i * 4] > 240 && d[i * 4 + 1] > 240 && d[i * 4 + 2] > 240;
  const pushIfWhite = (idx) => {
    if (!bgMask[idx] && isNearWhite(idx)) { bgMask[idx] = 1; q[qt++] = idx; }
  };
  for (let x = 0; x < w; x++) { pushIfWhite(x); pushIfWhite((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { pushIfWhite(y * w); pushIfWhite(y * w + (w - 1)); }
  while (qh < qt) {
    const cur = q[qh++];
    const cx = cur % w, cy = (cur / w) | 0;
    if (cx > 0) pushIfWhite(cur - 1);
    if (cx < w - 1) pushIfWhite(cur + 1);
    if (cy > 0) pushIfWhite(cur - w);
    if (cy < h - 1) pushIfWhite(cur + w);
  }

  // Sample studio background color from non-white upper-left / upper-right perimeter
  let sr = 0, sg = 0, sb = 0, scnt = 0;
  for (let y = 0; y < Math.floor(h * 0.45); y++) {
    for (let x = 0; x < w; x++) {
      if (x > Math.floor(w * 0.12) && x < Math.floor(w * 0.88)) continue;
      const idx = y * w + x;
      if (bgMask[idx]) continue;
      const o = idx * 4;
      if (d[o] > 244 && d[o + 1] > 244 && d[o + 2] > 244) continue;
      sr += d[o]; sg += d[o + 1]; sb += d[o + 2]; scnt++;
    }
  }
  const bgR = scnt ? sr / scnt : d[0];
  const bgG = scnt ? sg / scnt : d[1];
  const bgB = scnt ? sb / scnt : d[2];

  // Pass 2: Seed BFS from outer edges and letterbox boundaries
  qh = 0; qt = 0;
  const colorDist = (i, r, g, b) => {
    const o = i * 4;
    const dr = d[o] - r, dg = d[o + 1] - g, db = d[o + 2] - b;
    return Math.sqrt(dr * dr + dg * dg + db * db);
  };
  const trySeed = (idx) => {
    if (bgMask[idx]) return;
    if (colorDist(idx, bgR, bgG, bgB) <= 38) {
      bgMask[idx] = 1;
      q[qt++] = idx;
    }
  };
  for (let x = 0; x < w; x++) { trySeed(x); trySeed((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { trySeed(y * w); trySeed(y * w + (w - 1)); }
  for (let i = 0; i < n; i++) {
    if (bgMask[i] === 1) {
      const cx = i % w, cy = (i / w) | 0;
      if (cx > 0) trySeed(i - 1);
      if (cx < w - 1) trySeed(i + 1);
      if (cy > 0) trySeed(i - w);
      if (cy < h - 1) trySeed(i + w);
    }
  }

  while (qh < qt) {
    const cur = q[qh++];
    const cx = cur % w, cy = (cur / w) | 0;
    const co = cur * 4;
    const cr = d[co], cg = d[co + 1], cb = d[co + 2];
    const checkNbr = (ni) => {
      if (bgMask[ni]) return;
      const nx = ni % w, ny = (ni / w) | 0;
      const inCore = nx > w * 0.28 && nx < w * 0.72 && ny > h * 0.20;
      const dStudio = colorDist(ni, bgR, bgG, bgB);
      const dLocal = colorDist(ni, cr, cg, cb);
      const maxStudio = inCore ? 20 : 36;
      const maxLocal = inCore ? 4.5 : 9;
      if (dStudio <= maxStudio && dLocal <= maxLocal) {
        bgMask[ni] = 1;
        q[qt++] = ni;
      }
    };
    if (cx > 0) checkNbr(cur - 1);
    if (cx < w - 1) checkNbr(cur + 1);
    if (cy > 0) checkNbr(cur - w);
    if (cy < h - 1) checkNbr(cur + w);
  }

  // Fill any enclosed foreground holes so suit/shirt/face never has missing chunks
  const fgVisit = new Uint8Array(n);
  const fq = new Int32Array(n);
  let fqh = 0, fqt = 0;
  for (let x = 0; x < w; x++) {
    if (bgMask[x] === 1) { fgVisit[x] = 1; fq[fqt++] = x; }
    const bi = (h - 1) * w + x;
    if (bgMask[bi] === 1 && !fgVisit[bi]) { fgVisit[bi] = 1; fq[fqt++] = bi; }
  }
  for (let y = 0; y < h; y++) {
    const li = y * w, ri = y * w + (w - 1);
    if (bgMask[li] === 1 && !fgVisit[li]) { fgVisit[li] = 1; fq[fqt++] = li; }
    if (bgMask[ri] === 1 && !fgVisit[ri]) { fgVisit[ri] = 1; fq[fqt++] = ri; }
  }
  while (fqh < fqt) {
    const cur = fq[fqh++];
    const cx = cur % w, cy = (cur / w) | 0;
    const pushBg = (ni) => { if (bgMask[ni] === 1 && !fgVisit[ni]) { fgVisit[ni] = 1; fq[fqt++] = ni; } };
    if (cx > 0) pushBg(cur - 1);
    if (cx < w - 1) pushBg(cur + 1);
    if (cy > 0) pushBg(cur - w);
    if (cy < h - 1) pushBg(cur + w);
  }
  for (let i = 0; i < n; i++) {
    if (bgMask[i] === 1 && !fgVisit[i]) bgMask[i] = 0;
  }

  // Apply alpha + soft 1px feathering on foreground boundary
  for (let i = 0; i < n; i++) {
    if (bgMask[i]) {
      d[i * 4 + 3] = 0;
    } else {
      const cx = i % w, cy = (i / w) | 0;
      let bgNeighbors = 0;
      if (cx > 0 && bgMask[i - 1]) bgNeighbors++;
      if (cx < w - 1 && bgMask[i + 1]) bgNeighbors++;
      if (cy > 0 && bgMask[i - w]) bgNeighbors++;
      if (cy < h - 1 && bgMask[i + w]) bgNeighbors++;
      if (bgNeighbors > 0) {
        const dStudio = colorDist(i, bgR, bgG, bgB);
        if (dStudio < 42) {
          const a = Math.max(0, Math.min(255, Math.round(((dStudio - 18) / 24) * 255)));
          d[i * 4 + 3] = Math.min(d[i * 4 + 3], a);
        } else if (bgNeighbors >= 2) {
          d[i * 4 + 3] = Math.min(d[i * 4 + 3], 210);
        }
      }
    }
  }
  ctx.putImageData(imgData, 0, 0);
  const trimmed = trimTransparentCanvas(c);
  if (key) PORTRAIT_CUTOUT_CACHE.set(key, trimmed);
  return trimmed;
}

// 1.5M Classic Avision SOLD (Only Sold Price, Top-Right Ribbon, Gold SOLD + Sparkles)
async function renderClassicSold(canvas, listing, agent, cw) {
  const ctx = canvas.getContext("2d");
  const { W, H, lang } = getSocialMeta(listing, "classic_sold");
  canvas.width = W; canvas.height = H;
  const scale = Math.min(W, H) / 1080;

  drawClassicAvisionBackdrop(ctx, W, H, scale, cw);
  drawClassicRightHeader(ctx, W, scale, listing, lang);

  const cardX = Math.round(42 * scale);
  const cardY = Math.round(146 * scale);
  const cardW = W - cardX * 2;
  const footH = Math.round(142 * scale);
  const cardH = H - cardY - footH - Math.round(22 * scale);

  const photos = listing.photos || [];
  const img = await loadImage(photos.length ? photos[state.socialPhotoIndex % photos.length] : null);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.32)";
  ctx.shadowBlur = Math.round(22 * scale);
  roundRectPath(ctx, cardX, cardY, cardW, cardH, Math.round(28 * scale));
  ctx.fillStyle = "#1e293b";
  ctx.fill();
  ctx.clip();
  drawCoverImage(ctx, img, cardX, cardY, cardW, cardH, "Property Photo");
  ctx.restore();

  // Giant Gold SOLD overlapping top-left of photo
  const soldLabel = lang === "zh" ? "成功售出" : "SOLD";
  const soldSz = lang === "zh" ? Math.round(112 * scale) : Math.round(168 * scale);
  const soldFont = `900 ${soldSz}px -apple-system, 'PingFang SC', sans-serif`;
  drawGoldStrokeText(ctx, soldLabel, Math.round(68 * scale), Math.round(244 * scale), soldFont, Math.round(W * 0.48), Math.max(3, Math.round(6 * scale)));

  // 4-point sparkles around SOLD
  [
    [0.24, 0.08, 30], [0.39, 0.09, 26], [0.47, 0.12, 22],
    [0.09, 0.21, 24], [0.24, 0.18, 22], [0.37, 0.19, 28],
    [0.50, 0.21, 24], [0.18, 0.28, 28], [0.34, 0.26, 24], [0.43, 0.30, 26]
  ].forEach(([sx, sy, sr]) => {
    drawFourPointSparkle(ctx, W * sx, H * sy, sr * scale);
  });

  // Sold Price ONLY (no asking price)
  const soldRaw = (listing.sold_price || "").trim() || listing.price || "$2,080,000";
  const soldFormatted = formatPriceForLang(soldRaw, lang).replace(/\s*·.*/, "").trim();
  drawSoldPricePill(ctx, W, scale, cardY + Math.round(68 * scale), soldFormatted);

  drawClassicAvisionFooter(ctx, W, H, scale, listing);
  if (state.socialShowQr) {
    const qrSize = Math.round(88 * scale);
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", W - qrSize - Math.round(58 * scale), cardY + cardH - qrSize - Math.round(16 * scale), qrSize);
  }
}

// 1.5N Classic Avision SOLD OVER ASKING (Asking Price Crossed Out + Sold Price Pill)
async function renderClassicSoldOver(canvas, listing, agent, cw) {
  const ctx = canvas.getContext("2d");
  const { W, H, lang } = getSocialMeta(listing, "classic_sold_over");
  canvas.width = W; canvas.height = H;
  const scale = Math.min(W, H) / 1080;
  const t = getClassicTheme();

  drawClassicAvisionBackdrop(ctx, W, H, scale, cw);
  drawClassicRightHeader(ctx, W, scale, listing, lang);

  const cardX = Math.round(42 * scale);
  const cardY = Math.round(146 * scale);
  const cardW = W - cardX * 2;
  const footH = Math.round(142 * scale);
  const cardH = H - cardY - footH - Math.round(22 * scale);

  const photos = listing.photos || [];
  const img = await loadImage(photos.length ? photos[state.socialPhotoIndex % photos.length] : null);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.32)";
  ctx.shadowBlur = Math.round(22 * scale);
  roundRectPath(ctx, cardX, cardY, cardW, cardH, Math.round(28 * scale));
  ctx.fillStyle = "#1e293b";
  ctx.fill();
  ctx.clip();
  drawCoverImage(ctx, img, cardX, cardY, cardW, cardH, "Property Photo");
  ctx.restore();

  // Giant Gold Stacked Headline: SOLD / OVER ASKING / WITHIN X DAYS
  const line1 = lang === "zh" ? "成功售出" : "SOLD";
  const line2 = lang === "zh" ? "超叫价成交" : "OVER ASKING";
  const rawDays = (listing.sold_days !== undefined ? listing.sold_days : "WITHIN 9 DAYS").trim();
  const line3 = rawDays
    ? (lang === "zh" ? rawDays.replace(/WITHIN\s+(\d+)\s+DAYS?/i, "$1天火速成交") : rawDays.toUpperCase())
    : "";

  const leftCx = Math.round(W * 0.29);
  ctx.save();
  ctx.textAlign = "center";
  drawGoldStrokeText(ctx, line1, leftCx, Math.round(192 * scale), `900 ${Math.round((lang === "zh" ? 104 : 154) * scale)}px -apple-system, 'PingFang SC', sans-serif`, Math.round(W * 0.46), Math.max(3, Math.round(5 * scale)));
  drawGoldStrokeText(ctx, line2, leftCx, Math.round(268 * scale), `900 ${Math.round((lang === "zh" ? 62 : 66) * scale)}px -apple-system, 'PingFang SC', sans-serif`, Math.round(W * 0.48), Math.max(2, Math.round(4 * scale)));
  if (line3) {
    drawGoldStrokeText(ctx, line3, leftCx, Math.round(326 * scale), `900 ${Math.round((lang === "zh" ? 42 : 46) * scale)}px -apple-system, 'PingFang SC', sans-serif`, Math.round(W * 0.44), Math.max(2, Math.round(3.5 * scale)));
  }
  ctx.restore();

  // Sparkles around SOLD OVER ASKING
  [
    [0.24, 0.08, 28], [0.39, 0.14, 24], [0.10, 0.22, 24],
    [0.29, 0.24, 24], [0.51, 0.21, 24], [0.17, 0.30, 26], [0.35, 0.28, 24]
  ].forEach(([sx, sy, sr]) => {
    drawFourPointSparkle(ctx, W * sx, H * sy, sr * scale);
  });

  // Asking Price (crossed out) + Sold Price Pill
  const askRaw = (listing.price || "$1,288,000").trim();
  const askFormatted = formatPriceForLang(askRaw, lang).replace(/\s*·.*/, "").trim();
  const askX = W - Math.round(64 * scale);
  const askY = cardY + Math.round(58 * scale);
  ctx.save();
  ctx.font = `italic 600 ${Math.round(34 * scale)}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.textAlign = "right";
  ctx.fillStyle = t.isLight ? "#1e293b" : "#334155";
  ctx.shadowColor = "rgba(255,255,255,0.85)";
  ctx.shadowBlur = 8;
  ctx.fillText(askFormatted, askX, askY);
  const askW = ctx.measureText(askFormatted).width;
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = Math.max(2, Math.round(3 * scale));
  ctx.beginPath();
  ctx.moveTo(askX - askW - Math.round(10 * scale), askY + Math.round(2 * scale));
  ctx.lineTo(askX + Math.round(8 * scale), askY - Math.round(22 * scale));
  ctx.stroke();
  ctx.restore();

  const soldRaw = (listing.sold_price || "").trim() || "$1,400,000";
  const soldFormatted = formatPriceForLang(soldRaw, lang).replace(/\s*·.*/, "").trim();
  drawSoldPricePill(ctx, W, scale, cardY + Math.round(78 * scale), soldFormatted);

  drawClassicAvisionFooter(ctx, W, H, scale, listing);
  if (state.socialShowQr) {
    const qrSize = Math.round(88 * scale);
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", W - qrSize - Math.round(58 * scale), cardY + cardH - qrSize - Math.round(16 * scale), qrSize);
  }
}

// 1A. Official Coming Soon / Just Listed Poster (exact comingSoon_avision_wechat.png)
async function renderComingSoonPoster(canvas, listing, agent, cw) {
  const W = 1275, H = 1650;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const { lang } = getSocialMeta(listing, "coming_soon");

  const t = getClassicTheme();
  const grad = ctx.createLinearGradient(0, 0, W, H);
  if (state.posterColorway === "blue") { grad.addColorStop(0, "#516279"); grad.addColorStop(0.5, "#6f8098"); grad.addColorStop(1, "#3f4e63"); }
  else if (state.posterColorway === "white") { grad.addColorStop(0, "#f8fafc"); grad.addColorStop(0.5, "#e8edf3"); grad.addColorStop(1, "#dbe3ec"); }
  else if (state.posterColorway === "darkGreen") { grad.addColorStop(0, "#0A1E1A"); grad.addColorStop(0.5, "#415A55"); grad.addColorStop(1, "#0A1E1A"); }
  else { grad.addColorStop(0, "#323a38"); grad.addColorStop(0.45, "#6b7572"); grad.addColorStop(1, "#262d2b"); }
  ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

  ctx.save(); ctx.fillStyle = t.isLight ? "rgba(17,32,65,0.05)" : "rgba(255,255,255,0.06)";
  ctx.beginPath(); ctx.arc(140, 140, 220, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1120, 1180, 260, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  const statusText = lang === "zh" ? "即将上市" : "COMING SOON";
  let statusSz = 112;
  const maxStatusW = 680;
  ctx.font = `900 ${statusSz}px -apple-system, 'PingFang SC', sans-serif`;
  let actualStatusW = ctx.measureText(statusText).width;
  if (actualStatusW > maxStatusW) {
    statusSz = Math.max(58, Math.floor(statusSz * (maxStatusW / actualStatusW)));
    ctx.font = `900 ${statusSz}px -apple-system, 'PingFang SC', sans-serif`;
    actualStatusW = ctx.measureText(statusText).width;
  }
  const leftMaxW = Math.max(300, W - 56 - actualStatusW - 68);

  ctx.fillStyle = t.isLight ? "#112041" : "#ffffff";
  const csAddr = (listing.address || "").replace(/\s*[（(]整租[)）]\s*/g, "").trim();
  drawFittedText(ctx, csAddr, 64, 88, leftMaxW, (sz) => `600 ${sz}px -apple-system, 'PingFang SC', sans-serif`, 42, 24);
  ctx.fillStyle = t.isLight ? "#475569" : "rgba(255,255,255,0.92)";
  drawFittedText(ctx, formatCityForLang(listing.city, lang), 64, 148, leftMaxW, (sz) => `500 ${sz}px -apple-system, 'PingFang SC', sans-serif`, 34, 20);

  ctx.save();
  ctx.shadowColor = t.isLight ? "rgba(17,32,65,0.18)" : "rgba(0,0,0,0.42)"; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  ctx.fillStyle = t.isLight ? "#112041" : "#ffffff";
  ctx.font = `900 ${statusSz}px -apple-system, 'PingFang SC', sans-serif`;
  ctx.textAlign = "right";
  ctx.fillText(statusText, W - 56, 150);
  ctx.restore();

  const photoImg = await loadImage((listing.photos && listing.photos[0]) || "");
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.28)"; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
  roundRectPath(ctx, 56, 200, W - 112, 864, 34);
  ctx.fillStyle = "#e2e8f0"; ctx.fill(); ctx.clip();
  drawCoverImage(ctx, photoImg, 56, 200, W - 112, 864);
  ctx.restore();

  // 即将上市模板不显示价格

  ctx.save();
  roundRectPath(ctx, 80, 1094, W - 160, 294, 28);
  ctx.fillStyle = "rgba(255,255,255,0.96)"; ctx.fill();
  if (t.isLight) {
    ctx.strokeStyle = "rgba(17,32,65,0.12)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.restore();

  const allCsHl = (listing.highlights || "").split("\n").map(s => s.replace(/\s*[（(]整租[)）]\s*/g, "").trim()).filter(Boolean);
  const rawLines = (lang === "zh" ? allCsHl : allCsHl.filter(s => !/[\u4e00-\u9fff]/.test(s))).slice(0, 5);
  const lines = rawLines.length ? rawLines : (lang === "zh" ? [
    `${listing.beds || 1} 卧 · ${listing.baths || 1} 卫 · ${listing.parking || 0} 车位`,
    `优越地段位于 ${formatCityForLang(listing.city, "zh") || "大多伦多地区"}`,
    `即将独家上市 · ${OFFICE.company}`,
    `欢迎预约私人看房：${agent.phone}`
  ] : [
    `${listing.beds || 1} Bedrooms · ${listing.baths || 1} Bathrooms · ${listing.parking || 0} Parking`,
    `Prime Location in ${formatCityForLang(listing.city, "en") || "Greater Toronto Area"}`,
    `Exclusive Coming Soon · ${OFFICE.company}`,
    `Book Your Private Showing Today: ${agent.phone}`
  ]);
  const stepY = lines.length <= 4 ? 58 : Math.max(44, Math.floor(225 / lines.length));
  const startY = 1094 + Math.round((294 - (lines.length - 1) * stepY) / 2) + 8;
  ctx.fillStyle = "#1e293b";
  lines.forEach((line, idx) => {
    const ly = startY + idx * stepY;
    ctx.beginPath(); ctx.arc(130, ly - 10, 5, 0, Math.PI * 2); ctx.fill();
    drawFittedText(ctx, line, 156, ly, W - 260, (sz) => `600 ${sz}px -apple-system, 'PingFang SC', sans-serif`, 30, 18);
  });

  ctx.fillStyle = t.isLight ? "#112041" : (state.posterColorway === "darkGreen" ? "rgba(6, 20, 17, 0.72)" : state.posterColorway === "green" ? "rgba(30, 36, 34, 0.68)" : "#3f4d62");
  ctx.fillRect(0, 1420, W, 230);
  const mark = getTintedLogoMark("#ffffff");
  if (mark) {
    const mh = 124;
    const mw = Math.round((mark.width / mark.height) * mh);
    const mx = 56;
    const my = 1473;
    ctx.drawImage(mark, mx, my, mw, mh);
    const tx = mx + mw + 22;
    ctx.fillStyle = "#ffffff";
    ctx.font = "600 33px -apple-system, 'Helvetica Neue', sans-serif";
    let cx = tx;
    for (const ch of "AVISION") {
      ctx.fillText(ch, cx, 1528);
      cx += ctx.measureText(ch).width + 9;
    }
    ctx.font = "500 22px -apple-system, 'Helvetica Neue', sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    cx = tx;
    for (const ch of "HOME") {
      ctx.fillText(ch, cx, 1568);
      cx += ctx.measureText(ch).width + 10;
    }
  } else {
    const logo = getTintedLogo("#ffffff");
    if (logo) { const lh = 178, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, 72, 1446, lw, lh); }
  }

  const specX = 415;
  drawIcon(ctx, "bath", specX, 1456, 38, "#ffffff");
  drawIcon(ctx, "bed", specX, 1516, 38, "#ffffff");
  drawIcon(ctx, "parking", specX, 1576, 38, "#ffffff");
  ctx.fillStyle = "#ffffff"; ctx.font = "600 30px -apple-system, sans-serif";
  ctx.fillText(`|   ${listing.baths || 2}`, specX + 52, 1486);
  ctx.fillText(`|   ${listing.beds || 3}`, specX + 52, 1546);
  ctx.fillText(`|   ${listing.parking || 1}`, specX + 52, 1606);

  ctx.fillStyle = "#ffffff"; ctx.font = "800 32px -apple-system, sans-serif";
  ctx.fillText(OFFICE.company, 650, 1474);
  ctx.font = "italic 600 22px -apple-system, sans-serif";
  ctx.fillText(`${OFFICE.sub} · ${agent.name} (${agent.phone})`, 650, 1506);
  ctx.font = "700 54px -apple-system, sans-serif";
  ctx.fillText(OFFICE.tel, 650, 1572);
  ctx.font = "500 22px -apple-system, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.88)";
  ctx.fillText(OFFICE.address, 650, 1612);
}

// 1B. Official WeChat Moment Square (exact wechat_moment_01.jpg)
async function renderWechatMoment(canvas, listing, agent, cw) {
  const W = 1080, H = 1080;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H);
  const accent = cw.primary === "#ffffff" ? "#112041" : cw.primary;
  drawHalftoneWave(ctx, 20, 40, 320, 320, cw.secondary || "#939FB1", 0.25);
  drawHalftoneWave(ctx, 640, 620, 400, 380, cw.secondary || "#939FB1", 0.25);

  ctx.fillStyle = accent;
  ctx.font = "900 94px Impact, 'Arial Narrow', -apple-system, sans-serif";
  (state.momentHeadlineTop || "READY\nTO SELL").split("\n").forEach((ln, i) => ctx.fillText(ln, 58, 142 + i * 96));

  const photo1 = await loadImage((listing.photos && listing.photos[0]) || "");
  const photo2 = await loadImage((listing.photos && (listing.photos[1] || listing.photos[0])) || "");
  ctx.save(); ctx.strokeStyle = accent; ctx.lineWidth = 8;
  roundRectPath(ctx, 430, 130, 560, 400, { tl: 140, tr: 0, br: 140, bl: 0 }); ctx.stroke();
  roundRectPath(ctx, 405, 110, 560, 400, { tl: 140, tr: 0, br: 140, bl: 0 }); ctx.clip();
  drawCoverImage(ctx, photo1, 405, 110, 560, 400); ctx.restore();

  ctx.save(); ctx.strokeStyle = accent; ctx.lineWidth = 8;
  roundRectPath(ctx, 90, 580, 560, 400, { tl: 140, tr: 0, br: 140, bl: 0 }); ctx.stroke();
  roundRectPath(ctx, 68, 560, 560, 400, { tl: 140, tr: 0, br: 140, bl: 0 }); ctx.clip();
  drawCoverImage(ctx, photo2, 68, 560, 560, 400); ctx.restore();

  ctx.fillStyle = accent; ctx.font = "900 94px Impact, 'Arial Narrow', -apple-system, sans-serif";
  (state.momentHeadlineBottom || "YOUR\nHOME").split("\n").forEach((ln, i) => ctx.fillText(ln, 680, 760 + i * 96));

  ctx.fillStyle = "#323232"; ctx.font = "700 24px -apple-system, sans-serif";
  ctx.fillText(`${listing.address || ""} · ${agent.name} ${agent.phone}`, 68, 1036);
  const logo = getTintedLogo(accent);
  if (logo) { const lh = 56, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, W - lw - 48, 995, lw, lh); }
}

// 1C. [NEW TEMPLATE] Just Listed Minimalist Luxury Poster
async function renderJustListedBanner(canvas, listing, agent, cw) {
  const W = 1200, H = 1500;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const accent = cw.primary === "#ffffff" ? "#112041" : cw.primary;
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = accent; ctx.fillRect(0, 0, W, 240);
  const logo = getTintedLogo("#ffffff");
  if (logo) { const lh = 90, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, 60, 75, lw, lh); }
  ctx.fillStyle = "#ffffff"; ctx.textAlign = "right";
  ctx.font = "900 68px Impact, 'Arial Narrow', sans-serif";
  ctx.fillText((listing.status || "JUST LISTED").toUpperCase(), W - 60, 125);
  ctx.font = "600 28px -apple-system, sans-serif";
  ctx.fillText(`${listing.city || ""} · ${listing.price || ""}`, W - 60, 180);
  ctx.textAlign = "left";

  const photo = await loadImage((listing.photos && listing.photos[0]) || "");
  drawCoverImage(ctx, photo, 60, 290, W - 120, 680);

  ctx.fillStyle = accent; ctx.font = "900 54px -apple-system, sans-serif";
  ctx.fillText(listing.address || "", 60, 1045);
  ctx.fillStyle = "#475569"; ctx.font = "700 28px -apple-system, sans-serif";
  ctx.fillText(`${listing.beds} Beds  |  ${listing.baths} Baths  |  ${listing.parking} Parking  |  MLS# ${listing.mls_number || "-"}`, 60, 1095);

  ctx.fillStyle = "#334155"; ctx.font = "500 24px -apple-system, 'PingFang SC', sans-serif";
  (listing.highlights || "").split("\n").filter(Boolean).slice(0, 4).forEach((ln, i) => {
    ctx.fillText("• " + ln, 60, 1160 + i * 40);
  });

  ctx.fillStyle = "#f1f5f9"; ctx.fillRect(0, 1340, W, 160);
  ctx.fillStyle = accent; ctx.font = "800 32px -apple-system, sans-serif";
  ctx.fillText(`${agent.name} (${agent.title})  ·  ${agent.phone}`, 60, 1410);
  ctx.fillStyle = "#64748b"; ctx.font = "600 22px -apple-system, sans-serif";
  ctx.fillText(`${OFFICE.company} · ${OFFICE.address}`, 60, 1455);
  drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", W - 180, 1358, 124);
}

// 1D. [NEW TEMPLATE] Open House Weekend Poster
async function renderOpenHousePoster(canvas, listing, agent, cw) {
  const W = 1200, H = 1500;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const accent = cw.primary === "#ffffff" ? "#112041" : cw.primary;
  ctx.fillStyle = accent; ctx.fillRect(0, 0, W, H);
  drawHalftoneWave(ctx, 0, 0, W, 240, "#ffffff", 0.12);

  ctx.fillStyle = "#facc15"; ctx.font = "900 105px Impact, 'Arial Narrow', sans-serif";
  ctx.fillText("OPEN HOUSE", 60, 140);
  ctx.fillStyle = "#ffffff"; ctx.font = "700 36px -apple-system, sans-serif";
  ctx.fillText(listing.open_house_time || "Sat & Sun 2:00 PM - 4:00 PM", 60, 200);

  const photo = await loadImage((listing.photos && listing.photos[0]) || "");
  ctx.save(); roundRectPath(ctx, 60, 250, W - 120, 680, 26); ctx.clip();
  drawCoverImage(ctx, photo, 60, 250, W - 120, 680); ctx.restore();

  ctx.save(); roundRectPath(ctx, 60, 965, W - 120, 310, 22);
  ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.restore();

  ctx.fillStyle = accent; ctx.font = "900 46px -apple-system, sans-serif";
  ctx.fillText(`${listing.address} · ${listing.price}`, 96, 1030);
  ctx.fillStyle = "#475569"; ctx.font = "600 26px -apple-system, sans-serif";
  ctx.fillText(`${listing.city}  |  ${listing.beds} Beds · ${listing.baths} Baths · ${listing.parking} Parking`, 96, 1080);

  ctx.fillStyle = "#1e293b"; ctx.font = "500 24px -apple-system, 'PingFang SC', sans-serif";
  (listing.highlights || "").split("\n").filter(Boolean).slice(0, 3).forEach((ln, i) => {
    ctx.fillText("✓ " + ln, 96, 1140 + i * 40);
  });

  const logo = getTintedLogo("#ffffff");
  if (logo) { const lh = 95, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, 60, 1340, lw, lh); }
  ctx.fillStyle = "#ffffff"; ctx.font = "800 30px -apple-system, sans-serif";
  ctx.fillText(`${agent.name} · ${agent.phone}`, 420, 1380);
  ctx.font = "500 22px -apple-system, sans-serif"; ctx.fillStyle = "#cbd5e1";
  ctx.fillText(`${OFFICE.company} · ${agent.email}`, 420, 1425);
  drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", W - 190, 1325, 130);
}

// 1E. [NEW TEMPLATE] Sold / Sold Over Asking Poster
async function renderSoldPoster(canvas, listing, agent, cw) {
  const W = 1200, H = 1500;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const accent = cw.primary === "#ffffff" ? "#112041" : cw.primary;
  ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#f59e0b"; ctx.font = "900 108px Impact, 'Arial Narrow', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(listing.status && listing.status.includes("SOLD") ? listing.status.toUpperCase() : "SOLD OVER ASKING", W / 2, 150);
  ctx.fillStyle = "#ffffff"; ctx.font = "700 34px -apple-system, sans-serif";
  ctx.fillText(`${listing.address} · ${listing.city}`, W / 2, 215);
  ctx.textAlign = "left";

  const photo = await loadImage((listing.photos && listing.photos[0]) || "");
  ctx.save(); roundRectPath(ctx, 70, 265, W - 140, 700, 24); ctx.clip();
  drawCoverImage(ctx, photo, 70, 265, W - 140, 700); ctx.restore();

  ctx.save(); roundRectPath(ctx, 180, 910, W - 360, 110, 55);
  ctx.fillStyle = "#f59e0b"; ctx.fill(); ctx.restore();
  ctx.fillStyle = "#111827"; ctx.textAlign = "center"; ctx.font = "900 44px -apple-system, sans-serif";
  ctx.fillText(`成交价 / 挂牌价：${listing.price || "$1,820,000"}`, W / 2, 980);
  ctx.textAlign = "left";

  ctx.fillStyle = "#e2e8f0"; ctx.font = "500 26px -apple-system, 'PingFang SC', sans-serif";
  (listing.highlights || "").split("\n").filter(Boolean).slice(0, 4).forEach((ln, i) => {
    ctx.fillText("★ " + ln, 80, 1085 + i * 44);
  });

  ctx.fillStyle = accent; ctx.fillRect(0, 1300, W, 200);
  const logo = getTintedLogo("#ffffff");
  if (logo) { const lh = 95, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, 60, 1352, lw, lh); }
  ctx.fillStyle = "#ffffff"; ctx.font = "800 32px -apple-system, sans-serif";
  ctx.fillText(`Represented by ${agent.name} · ${agent.phone}`, 430, 1390);
  ctx.font = "500 22px -apple-system, sans-serif"; ctx.fillStyle = "#cbd5e1";
  ctx.fillText(`${OFFICE.company} · Thinking of Selling? Call Today!`, 430, 1438);
}

// 2. Weekly Picks Multi-Listing Collage
function getWeeklyPicks() {
  const scope = state.weeklyScope || "active";
  if (scope === "all") return state.listings;
  if (scope === "sold_leased") {
    return state.listings.filter(l => {
      const s = (l.status || "").toUpperCase();
      return s.includes("SOLD") || s.includes("LEASED");
    });
  }
  if (scope === "custom") {
    const picked = state.listings.filter(l => (state.weeklyIds || []).includes(l.id));
    return picked.length ? picked : state.listings.slice(0, 6);
  }
  return state.listings.filter(l => {
    const s = (l.status || "").toUpperCase();
    return !s.includes("SOLD") && !s.includes("LEASED");
  });
}

async function renderWeeklyPicks(canvas, agent, cw) {
  const allPicks = getWeeklyPicks();
  const pageSize = 9;
  const totalPages = Math.max(1, Math.ceil(allPicks.length / pageSize));
  const page = Math.min(Math.max(1, state.weeklyPage || 1), totalPages);
  const picks = allPicks.slice((page - 1) * pageSize, page * pageSize);

  const W = 1200, H = 1600;
  const footerY = 1420;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const accent = cw.primary === "#ffffff" ? "#112041" : cw.primary;
  ctx.fillStyle = "#f8fafc"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = accent; ctx.fillRect(0, 0, W, 220);

  const logoMark = getTintedLogoMark("#ffffff");
  const logoX = 54;
  let logoTextX = logoX;
  if (logoMark) {
    const lh = 104;
    const lw = Math.round((logoMark.width / logoMark.height) * lh);
    ctx.drawImage(logoMark, logoX, Math.round((220 - lh) / 2), lw, lh);
    logoTextX = logoX + lw + 18;
  }
  ctx.fillStyle = "#ffffff";
  ctx.font = "500 34px -apple-system, 'Helvetica Neue', sans-serif";
  let lcx = logoTextX;
  for (const ch of "AVISION") {
    ctx.fillText(ch, lcx, 108);
    lcx += ctx.measureText(ch).width + 10;
  }
  ctx.font = "500 22px -apple-system, 'Helvetica Neue', sans-serif";
  lcx = logoTextX;
  for (const ch of "HOME") {
    ctx.fillText(ch, lcx, 144);
    lcx += ctx.measureText(ch).width + 9;
  }
  ctx.fillStyle = "#ffffff"; ctx.textAlign = "right";
  ctx.font = "900 54px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText(state.weeklyTitle || "本周精选房源合集", W - 54, 118);
  ctx.font = "600 24px -apple-system, sans-serif"; ctx.fillStyle = "#cbd5e1";
  const pageLabel = totalPages > 1 ? ` · 第 ${page}/${totalPages} 页` : "";
  ctx.fillText((state.weeklySub || OFFICE.company) + pageLabel, W - 54, 168);
  ctx.textAlign = "left";

  const n = picks.length;
  let cols = 2, cardW = 536, cardH = 548, gapX = 32, gapY = 26, imgH = 335, titleSz = 28, priceSz = 30, subSz = 20, pad = 16, padSide = 48;
  if (n > 6) {
    cols = 3; cardW = 352; cardH = 358; gapX = 24; gapY = 22; imgH = 198; titleSz = 20; priceSz = 22; subSz = 15; pad = 12; padSide = 48;
  } else if (n > 4) {
    cols = 2; cardW = 536; cardH = 358; gapX = 32; gapY = 22; imgH = 200; titleSz = 25; priceSz = 27; subSz = 18; pad = 14; padSide = 48;
  }

  for (let i = 0; i < picks.length; i++) {
    const col = i % cols, row = Math.floor(i / cols);
    const x = padSide + col * (cardW + gapX);
    const y = 248 + row * (cardH + gapY);
    const item = picks[i];
    ctx.save(); roundRectPath(ctx, x, y, cardW, cardH, 20);
    ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();

    const img = await loadImage((item.photos && item.photos[0]) || "");
    ctx.save(); roundRectPath(ctx, x + pad, y + pad, cardW - pad * 2, imgH, 14); ctx.clip();
    drawCoverImage(ctx, img, x + pad, y + pad, cardW - pad * 2, imgH, item.address); ctx.restore();

    const stRaw = (item.status || "FOR SALE").toUpperCase();
    const st = formatStatusForLang(stRaw, "zh");
    const stColor = stRaw.includes("SOLD") ? "#b45309" : (stRaw.includes("LEASED") ? "#0f766e" : (stRaw.includes("LEASE") ? "#1e3a8a" : accent));
    const badgeFontSz = cols === 3 ? 14 : 17;
    const badgeH = cols === 3 ? 30 : 36;
    ctx.font = `800 ${badgeFontSz}px -apple-system, 'PingFang SC', sans-serif`;
    const badgeW = Math.min(cardW - pad * 2 - 16, Math.max(cols === 3 ? 96 : 116, Math.ceil(ctx.measureText(st).width) + 28));
    ctx.save(); roundRectPath(ctx, x + pad + 10, y + pad + 10, badgeW, badgeH, badgeH / 2);
    ctx.fillStyle = stColor; ctx.fill(); ctx.restore();
    ctx.fillStyle = "#ffffff";
    ctx.fillText(st, x + pad + 24, y + pad + 10 + Math.round(badgeH * 0.68));

    const tx = x + pad + 4;
    const ty1 = y + pad + imgH + (cols === 3 ? 34 : (n > 4 ? 36 : 46));
    const ty2 = ty1 + (cols === 3 ? 34 : (n > 4 ? 36 : 44));
    const ty3 = ty2 + (cols === 3 ? 30 : (n > 4 ? 32 : 42));
    const maxAddrChars = cols === 3 ? 21 : 28;
    const maxSubChars = cols === 3 ? 25 : 36;

    ctx.fillStyle = accent; ctx.font = `800 ${titleSz}px -apple-system, sans-serif`;
    ctx.fillText((item.address || "").slice(0, maxAddrChars), tx, ty1);
    ctx.fillStyle = "#0b3b35"; ctx.font = `900 ${priceSz}px -apple-system, 'PingFang SC', sans-serif`;
    ctx.fillText(formatPriceForLang(item.price || "", "zh").slice(0, maxAddrChars), tx, ty2);
    ctx.fillStyle = "#64748b"; ctx.font = `600 ${subSz}px -apple-system, 'PingFang SC', sans-serif`;
    ctx.fillText(`${formatCityForLang(item.city, "zh")} · ${item.beds}卧 ${item.baths}卫 ${item.parking}车位`.slice(0, maxSubChars), tx, ty3);
  }

  ctx.fillStyle = accent; ctx.fillRect(0, footerY, W, 180);
  ctx.fillStyle = "#ffffff"; ctx.font = "800 30px -apple-system, sans-serif";
  ctx.fillText(`咨询 / 预约看房：${OFFICE.company}  ·  ${OFFICE.tel}`, 54, footerY + 66);
  ctx.font = "600 22px -apple-system, sans-serif"; ctx.fillStyle = "#e2e8f0";
  ctx.fillText(`Office: ${OFFICE.officeTel}  ·  Fax: ${OFFICE.fax}`, 54, footerY + 110);
  ctx.font = "500 20px -apple-system, sans-serif"; ctx.fillStyle = "#cbd5e1";
  ctx.fillText(`${OFFICE.address}  ·  www.avisionhome.com`, 54, footerY + 148);
  drawQR(ctx, "https://www.avisionhome.com", W - 184, footerY + 25, 130);
}

// 3. Holiday & Real Estate Tips Poster
async function renderHolidayPoster(canvas, agent, cw) {
  if (state.holidayTheme === "rental_guide") {
    return renderRentalGuidePoster(canvas, agent, cw);
  }
  const W = 1200, H = 1500;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const bgMap = { christmas: "#0A1E1A", lunar: "#7f1d1d", rate_cut: "#112041", buyer_tips: "#323a38" };
  ctx.fillStyle = bgMap[state.holidayTheme] || "#112041";
  ctx.fillRect(0, 0, W, H);
  drawHalftoneWave(ctx, 0, 80, W, 320, "#facc15", 0.14);

  const logo = getTintedLogo("#ffffff");
  if (logo) { const lh = 110, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, (W - lw) / 2, 110, lw, lh); }

  ctx.fillStyle = "#facc15"; ctx.textAlign = "center";
  ctx.font = "900 76px Impact, 'Arial Narrow', -apple-system, sans-serif";
  (state.holidayTitle || "").split("\n").forEach((ln, i) => ctx.fillText(ln, W / 2, 360 + i * 94));

  ctx.save(); roundRectPath(ctx, 110, 580, W - 220, 540, 28);
  ctx.fillStyle = "rgba(255,255,255,0.95)"; ctx.fill(); ctx.restore();

  ctx.fillStyle = "#1e293b"; ctx.font = "500 32px -apple-system, 'PingFang SC', sans-serif";
  (state.holidayBody || "").split("\n").forEach((ln, i) => {
    ctx.fillText(ln.slice(0, 34), W / 2, 680 + i * 56);
  });

  ctx.fillStyle = "#ffffff"; ctx.font = "800 34px -apple-system, sans-serif";
  ctx.fillText(`${agent.name} · ${agent.phone}`, W / 2, 1280);
  ctx.font = "500 24px -apple-system, sans-serif"; ctx.fillStyle = "#cbd5e1";
  ctx.fillText(`${OFFICE.company} · ${OFFICE.address}`, W / 2, 1335);
  ctx.textAlign = "left";
}

// 3b. Rental 9-Service Guide Infographic (from 租房指南.png)
async function renderRentalGuidePoster(canvas, agent, cw) {
  const W = 1200, H = 1660;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const isWhite = cw.primary === "#ffffff";
  const accentDark = isWhite ? "#112041" : cw.primary;
  const gold = "#facc15";

  ctx.fillStyle = isWhite ? "#F4F6FA" : cw.primary;
  ctx.fillRect(0, 0, W, H);

  if (isWhite) {
    ctx.fillStyle = "#112041";
    ctx.fillRect(0, 0, W, 12);
    drawHalftoneWave(ctx, 0, 12, W, 260, "#112041", 0.05);
  } else {
    drawHalftoneWave(ctx, 0, 0, W, 280, gold, 0.13);
  }

  // Header: Logo + Pill Badge + Title + Subtitle
  const logo = getTintedLogo(isWhite ? "#112041" : "#ffffff");
  if (logo) {
    const lh = 66, lw = (logo.width / logo.height) * lh;
    ctx.drawImage(logo, 56, 44, lw, lh);
  }

  const pillText = (state.rentalPill || "我们可以为您提供……").trim();
  ctx.font = "800 22px -apple-system, 'PingFang SC', sans-serif";
  const pillW = Math.max(250, Math.min(420, ctx.measureText(pillText).width + 56));
  const pillX = W - 56 - pillW, pillY = 52;
  ctx.save();
  roundRectPath(ctx, pillX, pillY, pillW, 48, 24);
  ctx.fillStyle = isWhite ? "#112041" : gold;
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = isWhite ? "#ffffff" : "#112041";
  ctx.textAlign = "center";
  ctx.fillText(pillText, pillX + pillW / 2, pillY + 32);

  ctx.textAlign = "left";
  ctx.fillStyle = isWhite ? "#112041" : "#ffffff";
  ctx.font = "900 48px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText((state.rentalTitle || "Avision Home · 租赁 9 大服务指南").slice(0, 26), 56, 178);

  ctx.fillStyle = isWhite ? "#475569" : "#e2e8f0";
  ctx.font = "600 25px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText((state.rentalSubtitle || "帮您找幸福栖息地 · 大多伦多专业租赁全流程护航").slice(0, 42), 56, 226);

  // Parse 9 items
  const defaultTitles = ["广泛客源基础", "社区建议", "法律和合同", "问题解决", "谈判技巧", "正确定价", "租户筛选", "全周在线服务", "全面覆盖服务"];
  const rawLines = (state.rentalItems || "").split("\n").map(s => s.trim()).filter(Boolean);
  const items = Array.from({ length: 9 }, (_, idx) => {
    const ln = rawLines[idx] || "";
    const sepIdx = ln.search(/[：:]/);
    if (sepIdx > 0 && sepIdx < 16) {
      return { title: ln.slice(0, sepIdx).trim(), desc: ln.slice(sepIdx + 1).trim() };
    }
    return { title: defaultTitles[idx], desc: ln || "专业经纪团队全程为您提供一对一租赁支持。" };
  });

  function wrapLines(text, maxW) {
    const lines = [];
    let cur = "";
    for (const ch of text) {
      if (ctx.measureText(cur + ch).width > maxW && cur.length > 0) {
        lines.push(cur);
        cur = ch;
      } else {
        cur += ch;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  // Grid 1..8 (2 columns x 4 rows)
  const marginX = 56, gapX = 28, colW = (W - marginX * 2 - gapX) / 2;
  const rowY0 = 268, cardH = 216, gapY = 22;

  for (let i = 0; i < 8; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const cx = marginX + col * (colW + gapX);
    const cy = rowY0 + row * (cardH + gapY);

    ctx.save();
    roundRectPath(ctx, cx, cy, colW, cardH, 20);
    ctx.fillStyle = isWhite ? "#ffffff" : "rgba(255,255,255,0.97)";
    ctx.shadowColor = "rgba(15,23,42,0.10)";
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 6;
    ctx.fill();
    ctx.restore();

    ctx.save();
    roundRectPath(ctx, cx, cy, colW, cardH, 20);
    ctx.strokeStyle = isWhite ? "#cbd5e1" : "rgba(255,255,255,0.35)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // Number badge
    const numStr = String(i + 1).padStart(2, "0");
    ctx.save();
    roundRectPath(ctx, cx + 22, cy + 20, 48, 48, 13);
    ctx.fillStyle = accentDark;
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = gold;
    ctx.font = "900 22px -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(numStr, cx + 46, cy + 52);

    // Card Title
    ctx.textAlign = "left";
    ctx.fillStyle = "#112041";
    ctx.font = "800 27px -apple-system, 'PingFang SC', sans-serif";
    ctx.fillText(items[i].title.slice(0, 14), cx + 84, cy + 54);

    // Subtle divider
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(cx + 22, cy + 82, colW - 44, 2);
    ctx.fillStyle = gold;
    ctx.fillRect(cx + 22, cy + 82, 64, 2);

    // Body text
    ctx.fillStyle = "#334155";
    ctx.font = "500 20px -apple-system, 'PingFang SC', sans-serif";
    const lines = wrapLines(items[i].desc, colW - 44).slice(0, 4);
    lines.forEach((ln, li) => {
      ctx.fillText(ln, cx + 22, cy + 116 + li * 29);
    });
  }

  // Card 9: Full-width culminating feature card
  const c9Y = rowY0 + 4 * (cardH + gapY); // 268 + 4*238 = 1220
  const c9W = W - marginX * 2, c9H = 188;
  ctx.save();
  roundRectPath(ctx, marginX, c9Y, c9W, c9H, 22);
  ctx.fillStyle = "#FFFDF5";
  ctx.shadowColor = "rgba(15,23,42,0.14)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  ctx.fill();
  ctx.restore();

  ctx.save();
  roundRectPath(ctx, marginX, c9Y, c9W, c9H, 22);
  ctx.strokeStyle = gold;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();

  // Badge 09
  ctx.save();
  roundRectPath(ctx, marginX + 26, c9Y + 26, 54, 54, 15);
  ctx.fillStyle = accentDark;
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = gold;
  ctx.font = "900 24px -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("09", marginX + 53, c9Y + 62);

  ctx.textAlign = "left";
  ctx.fillStyle = "#112041";
  ctx.font = "900 29px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText(items[8].title.slice(0, 18), marginX + 96, c9Y + 62);

  ctx.fillStyle = "#334155";
  ctx.font = "500 21px -apple-system, 'PingFang SC', sans-serif";
  wrapLines(items[8].desc, c9W - 124).slice(0, 3).forEach((ln, li) => {
    ctx.fillText(ln, marginX + 96, c9Y + 104 + li * 31);
  });

  // Footer Bar
  const footerY = 1440, footerH = H - footerY;
  ctx.fillStyle = isWhite ? "#112041" : "rgba(0,0,0,0.32)";
  ctx.fillRect(0, footerY, W, footerH);

  let infoX = 56;
  if (state.socialShowAvatar) {
    await drawAgentCircleAvatar(ctx, agent, 122, footerY + 110, 56, accentDark);
    infoX = 204;
  }

  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 30px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText(`${agent.name}  ·  ${agent.title}`, infoX, footerY + 66);

  ctx.fillStyle = gold;
  ctx.font = "700 22px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText(`Tel: ${agent.phone}   ·   WeChat: ${agent.wechat || "-"}`, infoX, footerY + 106);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "500 20px -apple-system, sans-serif";
  ctx.fillText(`www.avisionhome.com   ·   @avisionhome   ·   ${OFFICE.tel}`, infoX, footerY + 144);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 18px -apple-system, sans-serif";
  ctx.fillText(`${OFFICE.company}   ·   ${OFFICE.address}`, infoX, footerY + 178);

  drawQR(ctx, "https://www.avisionhome.com", W - 196, footerY + 42, 136);
}

// 4. Pre-Construction VIP Poster
async function renderPreconPoster(canvas, agent, cw) {
  const W = 1200, H = 1600;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const accent = cw.primary === "#ffffff" ? "#112041" : cw.primary;
  ctx.fillStyle = accent; ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#facc15"; ctx.font = "800 28px -apple-system, sans-serif";
  ctx.fillText("VIP PLATINUM PRE-CONSTRUCTION ACCESS", 60, 88);
  ctx.fillStyle = "#ffffff"; ctx.font = "900 68px Impact, 'Arial Narrow', sans-serif";
  ctx.fillText(state.preconName || "NEW PROJECT", 60, 168);
  ctx.font = "600 30px -apple-system, sans-serif"; ctx.fillStyle = "#cbd5e1";
  ctx.fillText(`${state.preconDev}  ·  ${state.preconCity}  ·  ${state.preconPrice}`, 60, 222);

  const img = await loadImage(state.preconImg || "");
  ctx.save(); roundRectPath(ctx, 60, 260, W - 120, 620, 24); ctx.clip();
  drawCoverImage(ctx, img, 60, 260, W - 120, 620, "请上传楼花项目效果图"); ctx.restore();

  ctx.save(); roundRectPath(ctx, 60, 920, W - 120, 410, 24);
  ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.restore();
  ctx.fillStyle = accent; ctx.font = "800 32px -apple-system, sans-serif";
  ctx.fillText("🔥 VVIP 限时优惠与核心卖点", 96, 980);
  ctx.fillStyle = "#334155"; ctx.font = "500 28px -apple-system, 'PingFang SC', sans-serif";
  (state.preconIncentives || "").split("\n").filter(Boolean).slice(0, 6).forEach((ln, i) => {
    ctx.fillText(ln, 96, 1040 + i * 48);
  });

  const logo = getTintedLogo("#ffffff");
  if (logo) { const lh = 95, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, 60, 1400, lw, lh); }
  ctx.fillStyle = "#ffffff"; ctx.font = "800 32px -apple-system, sans-serif";
  ctx.fillText(`VVIP 内部登记：${agent.name} · ${agent.phone}`, 410, 1440);
  ctx.font = "500 22px -apple-system, sans-serif"; ctx.fillStyle = "#cbd5e1";
  ctx.fillText(`${OFFICE.company} · WeChat: ${agent.wechat || "-"}`, 410, 1488);
  drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", W - 190, 1390, 130);
}

// 5. Listing PPT (8-Page Presentation Deck)
async function renderListingPpt(canvas, listing, agent) {
  const W = 1600, H = 900;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const bg = state.pptStyle === "darkGreen" ? "#0A1E1A" : (state.pptStyle === "charcoal" ? "#323a38" : "#112041");
  const pages = [
    { title: `LISTING PRESENTATION\n${listing.address}`, sub: `${listing.city} · Prepared Exclusively for Seller`, body: `Presented by ${agent.name} (${agent.title})\n${OFFICE.company}\n${agent.phone} · ${agent.email}` },
    { title: "WHO WE ARE\nAVISION HOME REALTY INC.", sub: "Brokerage Excellence Across Greater Toronto Area", body: "• 资深双语地产经纪团队，深耕 Markham / Richmond Hill / Toronto\n• 自有全媒体营销中心：小红书、Instagram、微信、YouTube 视频矩阵\n• 标准化上市前准备：Staging 软装、航拍视频、印刷级画册" },
    { title: "PROPERTY OVERVIEW\n房源核心优势定位", sub: `${listing.address} · ${listing.price}`, body: listing.highlights || "" },
    { title: "MARKET & PRICING STRATEGY\n精准定价与竞争分析", sub: "Data-Driven Valuation Strategy", body: "• 结合过去 90 天同小区 Active / Sold 成交数据进行科学定价\n• 阶梯式曝光策略：Coming Soon 预热 → 周末 Open House → 集中收 Offer\n• 最大化制造买家竞争，争取最优成交价格与交割条件" },
    { title: "360° MARKETING PLAN\n全方位推广矩阵", sub: "Online + Offline Integrated Campaign", body: "• 线上：MLS 同步全网、小红书/Instagram 爆款短视频、微信朋友圈精准触达\n• 线下：定制 Avision 原版 For Sale 路牌、Open House 4页精装手册、周边 500 户 Farming 派发" },
    { title: "OPEN HOUSE & BUYER EXPERIENCE\n开放屋体验与客户跟进", sub: "Turning Visitors Into Qualified Offers", body: `• 开放屋安排：${listing.open_house_time || "Sat & Sun 2:00 PM - 4:00 PM"}\n• 现场二维码一键登记 + 当日跟进回访机制\n• 专业讲解学区、交通、房屋维护与周边升值潜力` },
    { title: "WEEKLY SELLER REPORTING\n每周透明化战报反馈", sub: "Real-Time Transparency Every Week", body: "• 每周向您汇报社媒曝光量、视频播放量、带看组数与买家反馈\n• 实时追踪同区最新挂牌与成交动态，灵活优化推广节奏" },
    { title: "NEXT STEPS & TIMELINE\n上市筹备时间表", sub: "Let's Get Your Home Sold", body: `1. 签署 Listing Agreement 并确认上市日期\n2. 安排专业摄影、3D Virtual Tour 与宣传物料制作\n3. 正式上市推广\n\n联系顾问：${agent.name} · ${agent.phone}` }
  ];
  const p = pages[(state.pptPage - 1) % pages.length];
  const titleText = state.pptCustomTitle || p.title;
  const bodyText = state.pptCustomBody || p.body;

  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, 560, H);
  drawHalftoneWave(ctx, 0, 620, 560, 260, "#ffffff", 0.14);

  const logo = getTintedLogo("#ffffff");
  if (logo) { const lh = 95, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, 54, 60, lw, lh); }
  ctx.fillStyle = "#facc15"; ctx.font = "800 24px -apple-system, sans-serif";
  ctx.fillText(`PAGE ${state.pptPage} / 8`, 54, 240);
  ctx.fillStyle = "#ffffff"; ctx.font = "900 48px -apple-system, 'PingFang SC', sans-serif";
  titleText.split("\n").forEach((ln, i) => ctx.fillText(ln, 54, 320 + i * 64));
  ctx.fillStyle = "#cbd5e1"; ctx.font = "500 24px -apple-system, sans-serif";
  ctx.fillText(p.sub, 54, 520);

  if (state.pptPage === 1 || state.pptPage === 3) {
    const img = await loadImage((listing.photos && listing.photos[0]) || "");
    ctx.save(); roundRectPath(ctx, 620, 80, 910, 420, 20); ctx.clip();
    drawCoverImage(ctx, img, 620, 80, 910, 420); ctx.restore();
    ctx.fillStyle = "#1e293b"; ctx.font = "500 28px -apple-system, 'PingFang SC', sans-serif";
    bodyText.split("\n").filter(Boolean).slice(0, 5).forEach((ln, i) => ctx.fillText(ln, 620, 570 + i * 48));
  } else {
    ctx.fillStyle = "#1e293b"; ctx.font = "500 32px -apple-system, 'PingFang SC', sans-serif";
    bodyText.split("\n").filter(Boolean).slice(0, 8).forEach((ln, i) => ctx.fillText(ln, 630, 190 + i * 68));
  }
  ctx.fillStyle = "#94a3b8"; ctx.font = "600 20px -apple-system, sans-serif";
  ctx.fillText(`${OFFICE.company} · ${agent.name} (${agent.phone})`, 630, H - 46);
}

function drawBrochureHalftoneFooter(ctx, W, H, footY, footH) {
  ctx.fillStyle = "#112041";
  ctx.fillRect(0, footY, W, footH);
  ctx.save();
  for (let row = 0; row < 10; row++) {
    const r = Math.max(1.2, (10 - row) * 0.42);
    const alpha = 0.04 + (9 - row) * 0.012;
    ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
    const y = H - 10 - row * 12;
    for (let x = 14; x < W; x += 18) {
      ctx.beginPath();
      ctx.arc(x + (row % 2) * 9, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawBrochureChevrons(ctx, x, y, count, dir, size, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(2, size * 0.14);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (let i = 0; i < count; i++) {
    ctx.globalAlpha = 0.25 + (i / Math.max(1, count)) * 0.45;
    ctx.beginPath();
    if (dir === "right") {
      const cx = x + i * (size * 0.85);
      ctx.moveTo(cx, y - size * 0.45);
      ctx.lineTo(cx + size * 0.42, y);
      ctx.lineTo(cx, y + size * 0.45);
    } else {
      const cy = y + i * (size * 0.72);
      ctx.moveTo(x - size * 0.45, cy);
      ctx.lineTo(x, cy + size * 0.36);
      ctx.lineTo(x + size * 0.45, cy);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function drawBrochureServiceIcon(ctx, kind, x, y, sz) {
  ctx.save();
  ctx.strokeStyle = "#1e293b";
  ctx.fillStyle = "#1e293b";
  ctx.lineWidth = 2.4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (kind === "eval") {
    ctx.strokeRect(x + 8, y + 6, sz - 18, sz - 10);
    ctx.strokeRect(x + 16, y + 2, sz - 34, 8);
    for (let r = 0; r < 3; r++) {
      ctx.strokeRect(x + 14, y + 17 + r * 11, 7, 7);
      ctx.beginPath(); ctx.moveTo(x + 26, y + 21 + r * 11); ctx.lineTo(x + sz - 16, y + 21 + r * 11); ctx.stroke();
    }
  } else if (kind === "reloc") {
    ctx.beginPath(); ctx.arc(x + 16, y + 18, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + sz - 14, y + sz - 14, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 26, y + 16); ctx.bezierCurveTo(x + 42, y + 16, x + 16, y + sz - 14, x + sz - 24, y + sz - 14); ctx.stroke();
  } else if (kind === "staging") {
    ctx.strokeRect(x + 6, y + 8, sz - 12, sz - 16);
    ctx.beginPath(); ctx.moveTo(x + sz / 2, y + 8); ctx.lineTo(x + sz / 2, y + sz - 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 14, y + 8); ctx.quadraticCurveTo(x + 22, y + 28, x + 10, y + sz - 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + sz - 14, y + 8); ctx.quadraticCurveTo(x + sz - 22, y + 28, x + sz - 10, y + sz - 8); ctx.stroke();
  } else if (kind === "inspect") {
    ctx.beginPath(); ctx.moveTo(x + 6, y + 14); ctx.lineTo(x + sz / 2, y + 4); ctx.lineTo(x + sz - 6, y + 14); ctx.closePath(); ctx.stroke();
    ctx.strokeRect(x + 10, y + 14, sz - 20, sz - 20);
    ctx.beginPath(); ctx.arc(x + sz / 2, y + 24, 4.5, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + sz / 2 - 7, y + 42); ctx.lineTo(x + sz / 2 + 7, y + 42); ctx.lineTo(x + sz / 2 + 5, y + 31); ctx.lineTo(x + sz / 2 - 5, y + 31); ctx.closePath(); ctx.stroke();
  } else if (kind === "ad") {
    ctx.strokeRect(x + 6, y + 10, sz - 14, sz - 20);
    ctx.beginPath(); ctx.moveTo(x + 6, y + 18); ctx.lineTo(x + sz - 8, y + 18); ctx.stroke();
    ctx.font = "800 13px -apple-system, sans-serif"; ctx.fillText("AD", x + 13, y + 34);
    ctx.beginPath(); ctx.moveTo(x + 36, y + 32); ctx.lineTo(x + sz - 4, y + sz - 4); ctx.stroke();
  } else if (kind === "photo") {
    ctx.strokeRect(x + 6, y + 14, sz - 12, sz - 24);
    ctx.beginPath(); ctx.moveTo(x + 18, y + 14); ctx.lineTo(x + 22, y + 8); ctx.lineTo(x + sz - 22, y + 8); ctx.lineTo(x + sz - 18, y + 14); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + sz / 2, y + 27, 9, 0, Math.PI * 2); ctx.stroke();
  } else if (kind === "touch") {
    ctx.beginPath(); ctx.moveTo(x + 6, y + 24); ctx.lineTo(x + sz / 2, y + 6); ctx.lineTo(x + sz - 6, y + 24); ctx.lineTo(x + sz - 11, y + 24); ctx.lineTo(x + sz - 11, y + sz - 8); ctx.lineTo(x + 11, y + sz - 8); ctx.lineTo(x + 11, y + 24); ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + sz / 2, y + 30, 7, 0.3, Math.PI * 2 - 0.3); ctx.stroke();
  } else if (kind === "brochure") {
    ctx.strokeRect(x + 8, y + 8, sz - 22, sz - 14);
    ctx.strokeRect(x + 18, y + 12, sz - 22, sz - 14);
    ctx.beginPath(); ctx.moveTo(x + 24, y + 22); ctx.lineTo(x + sz - 12, y + 22); ctx.moveTo(x + 24, y + 30); ctx.lineTo(x + sz - 12, y + 30); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(x + 28, y + 6); ctx.lineTo(x + 28, y + 24); ctx.stroke();
    ctx.strokeRect(x + 12, y + 24, 32, 8);
    ctx.beginPath(); ctx.moveTo(x + 12, y + 32); ctx.lineTo(x + 8, y + sz - 8); ctx.lineTo(x + 48, y + sz - 8); ctx.lineTo(x + 44, y + 32); ctx.stroke();
  }
  ctx.restore();
}

// 6. Open House 4-Page Brochure (1:1 复刻公司官方四页 Open House Brochure)
async function renderOpenHouseBrochure(canvas, listing, agent, cw) {
  const W = 1200, H = 1650;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");

  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, "#f4f6f9");
  bgGrad.addColorStop(0.55, "#ebeef3");
  bgGrad.addColorStop(1, "#f1f4f8");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  const agent2 = state.brochureAgent2Id === "none"
    ? null
    : (state.brochureAgent2Id === "auto"
        ? (state.agents.find(x => x.id !== agent.id && (x.name || "").includes("Sylvia")) || state.agents.find(x => x.id !== agent.id) || null)
        : (state.agents.find(x => x.id === Number(state.brochureAgent2Id)) || null));

  const photos = listing.photos || [];
  const getPhoto = (idx) => (state.brochureBlankFrames ? "" : (photos[idx] || ""));
  const drawBlankPhotoFrame = (x, y, w, h, radius = 0) => {
    ctx.save();
    if (radius > 0) roundRectPath(ctx, x, y, w, h, radius);
    else { ctx.beginPath(); ctx.rect(x, y, w, h); }
    ctx.fillStyle = "#f8fafc";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#cbd5e1";
    ctx.stroke();
    const pad = Math.min(22, Math.round(Math.min(w, h) * 0.06));
    const innerR = Math.max(0, radius - pad * 0.5);
    if (innerR > 0) roundRectPath(ctx, x + pad, y + pad, w - pad * 2, h - pad * 2, innerR);
    else { ctx.beginPath(); ctx.rect(x + pad, y + pad, w - pad * 2, h - pad * 2); }
    ctx.setLineDash([10, 8]);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#cbd5e1";
    ctx.stroke();
    ctx.restore();
  };

  const drawBottomWaves = () => {
    ctx.save();
    ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(0, H - 60 + i * 12);
      ctx.bezierCurveTo(W * 0.32, H - 110 + i * 10, W * 0.68, H - 10 + i * 10, W, H - 70 + i * 12);
      ctx.stroke();
    }
    ctx.restore();
  };

  if (state.brochurePage === 1) {
    // Architectural background accents (top diagonal stripes + left bevel slab)
    ctx.save();
    ctx.fillStyle = "rgba(203, 213, 225, 0.35)";
    for (let s = 0; s < 3; s++) {
      const sx = 630 + s * 64;
      ctx.beginPath();
      ctx.moveTo(sx, 0); ctx.lineTo(sx + 34, 0); ctx.lineTo(sx - 96, 220); ctx.lineTo(sx - 130, 220);
      ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = "rgba(148, 163, 184, 0.28)";
    ctx.beginPath(); ctx.moveTo(0, 140); ctx.lineTo(130, 240); ctx.lineTo(130, 1252); ctx.lineTo(0, 1252); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 1252, W, 110);
    ctx.restore();

    // Hero Photo
    const heroImg = await loadImage(getPhoto(0));
    ctx.save();
    ctx.shadowColor = "rgba(15, 23, 42, 0.28)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(128, 184, 996, 1068);
    ctx.restore();
    if (heroImg) drawCoverImage(ctx, heroImg, 128, 184, 996, 1068, "");
    else drawBlankPhotoFrame(128, 184, 996, 1068, 0);

    // Top Metallic Silver Floating Banner
    ctx.save();
    ctx.shadowColor = "rgba(15, 23, 42, 0.22)";
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 6;
    const banGrad = ctx.createLinearGradient(68, 86, 1100, 232);
    banGrad.addColorStop(0, "#d8dee6");
    banGrad.addColorStop(0.5, "#f4f6f9");
    banGrad.addColorStop(1, "#dce2ea");
    ctx.fillStyle = banGrad;
    ctx.fillRect(68, 88, 1020, 166);
    ctx.restore();

    const addrTitle = (listing.address || "25 William Grant Rd").replace(/\s*[（(]整租[)）]\s*/g, "").trim();
    const cityTitle = formatCityForLang(listing.city, "en") || "Markham";
    ctx.fillStyle = "#112041";
    drawFittedText(ctx, addrTitle, 130, 160, 740, sz => `700 ${sz}px -apple-system, 'Helvetica Neue', sans-serif`, 58, 34);
    drawFittedText(ctx, cityTitle, 130, 224, 740, sz => `700 ${sz}px -apple-system, 'Helvetica Neue', sans-serif`, 54, 30);
    drawBrochureChevrons(ctx, 520, 250, 7, "right", 34, "#64748b");

    // Top-right HOUSE TOUR QR Badge
    const qrBoxX = 910, qrBoxY = 68, qrBoxW = 186, qrBoxH = 204;
    ctx.save();
    ctx.shadowColor = "rgba(15, 23, 42, 0.25)";
    ctx.shadowBlur = 16;
    roundRectPath(ctx, qrBoxX, qrBoxY, qrBoxW, qrBoxH, 46);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#112041";
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "#112041";
    ctx.textAlign = "center";
    ctx.font = "800 21px -apple-system, sans-serif";
    ctx.fillText("H O U S E", qrBoxX + qrBoxW / 2, qrBoxY + 34);
    ctx.fillText("T O U R", qrBoxX + qrBoxW / 2, qrBoxY + qrBoxH - 16);
    ctx.textAlign = "left";
    const customQrImg = state.brochureCustomQrData ? await loadImage(state.brochureCustomQrData) : null;
    if (customQrImg) {
      ctx.drawImage(customQrImg, qrBoxX + 35, qrBoxY + 46, 116, 116);
    } else {
      ctx.save();
      roundRectPath(ctx, qrBoxX + 32, qrBoxY + 45, 122, 116, 14);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = "#cbd5e1";
      ctx.stroke();
      ctx.restore();
    }

    // Bottom Navy Footer
    const footY = 1362, footH = H - footY;
    drawBrochureHalftoneFooter(ctx, W, H, footY, footH);

    const drawCoverAgent = async (ag, side) => {
      const isLeft = side === "left";
      const avImg = await loadImage(ag.avatar_data || "");
      const isDual = Boolean(agent2);
      const r = isDual ? 76 : 118;
      const acx = isDual ? (isLeft ? 108 : 696) : 178;
      const acy = isDual ? (footY + Math.round(footH / 2) - 4) : (footY + 104);

      if (avImg) {
        drawPortraitInCircle(ctx, avImg, acx, acy, r, isDual ? 5 : 7, "#ffffff");
      } else {
        ctx.save();
        ctx.beginPath();
        ctx.arc(acx, acy, r, 0, Math.PI * 2);
        ctx.fillStyle = "#1e3a5f";
        ctx.fill();
        ctx.lineWidth = isDual ? 5 : 7;
        ctx.strokeStyle = "#ffffff";
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.font = `900 ${Math.round(r * 0.68)}px -apple-system, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const initials = (ag.name || "AH").split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
        ctx.fillText(initials, acx, acy + 2);
        ctx.restore();
      }

      const bx = isDual ? (isLeft ? 204 : 792) : 374;
      const maxNameW = isDual ? 210 : 380;
      ctx.fillStyle = "#ffffff";
      ctx.font = isDual ? "900 44px Impact, 'Arial Narrow', -apple-system, sans-serif" : "900 62px Impact, 'Arial Narrow', -apple-system, sans-serif";
      ctx.fillText(ag.name || "", bx, footY + (isDual ? 74 : 78), maxNameW);
      const nmW = Math.min(maxNameW, ctx.measureText(ag.name || "").width);
      ctx.font = isDual ? "700 17px -apple-system, sans-serif" : "700 23px -apple-system, sans-serif";
      ctx.fillStyle = "#e2e8f0";
      const titleParts = (ag.title || "Broker").split(",");
      const titleMaxW = isDual ? 135 : 220;
      ctx.fillText(titleParts[0].trim(), bx + nmW + 14, footY + (isDual ? 58 : 58), titleMaxW);
      if (titleParts[1]) ctx.fillText(titleParts[1].trim(), bx + nmW + 14, footY + (isDual ? 78 : 84), titleMaxW);

      drawIcon(ctx, "phone", bx, footY + (isDual ? 102 : 104), isDual ? 24 : 32, "#cbd5e1");
      ctx.fillStyle = "#ffffff";
      ctx.font = isDual ? "400 28px -apple-system, sans-serif" : "400 36px -apple-system, sans-serif";
      ctx.fillText(ag.phone || OFFICE.tel, bx + (isDual ? 32 : 42), footY + (isDual ? 124 : 134), isDual ? 230 : 420);

      if (ag.email) {
        drawIcon(ctx, "email", bx, footY + (isDual ? 154 : 162), isDual ? 22 : 26, "#cbd5e1");
        ctx.fillStyle = "#e2e8f0";
        ctx.font = isDual ? "400 20px -apple-system, sans-serif" : "400 25px -apple-system, sans-serif";
        ctx.fillText(ag.email, bx + (isDual ? 30 : 38), footY + (isDual ? 172 : 184), isDual ? 235 : 430);
      }

      const logoMark = getTintedLogoMark("#ffffff");
      const lx = isDual ? (isLeft ? 444 : 1024) : 856;
      if (logoMark) {
        const lh = isDual ? 48 : 82, lw = Math.round((logoMark.width / logoMark.height) * lh);
        const ly = isDual ? (footY + 132) : (footY + Math.round((footH - lh) / 2) - 4);
        ctx.drawImage(logoMark, lx, ly, lw, lh);
        ctx.fillStyle = "#ffffff";
        ctx.font = isDual ? "400 15px -apple-system, sans-serif" : "400 26px -apple-system, sans-serif";
        let cx = lx + lw + (isDual ? 8 : 14);
        for (const ch of "AVISION") { ctx.fillText(ch, cx, ly + Math.round(lh * 0.44)); cx += ctx.measureText(ch).width + (isDual ? 3 : 7); }
        ctx.font = isDual ? "400 11px -apple-system, sans-serif" : "400 18px -apple-system, sans-serif";
        cx = lx + lw + (isDual ? 8 : 14);
        for (const ch of "HOME") { ctx.fillText(ch, cx, ly + Math.round(lh * 0.84)); cx += ctx.measureText(ch).width + (isDual ? 3 : 7); }
      }
    };

    await drawCoverAgent(agent, "left");
    if (agent2) {
      ctx.strokeStyle = "rgba(255,255,255,0.45)";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(596, footY + 34); ctx.lineTo(596, H - 56); ctx.stroke();
      await drawCoverAgent(agent2, "right");
    }
  } else if (state.brochurePage === 2) {
    drawBottomWaves();
    ctx.fillStyle = "#5d708a";
    ctx.fillRect(916, 0, 284, 90);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(692, 70, 320, 42);
    drawBrochureChevrons(ctx, 56, 754, 4, "down", 48, "#94a3b8");

    const img1 = await loadImage(getPhoto(1));
    ctx.save();
    ctx.shadowColor = "rgba(15,23,42,0.18)"; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
    ctx.fillStyle = "#e2e8f0"; ctx.fillRect(54, 94, W - 54, 780);
    ctx.restore();
    if (img1) drawCoverImage(ctx, img1, 54, 94, W - 54, 780, "");
    else drawBlankPhotoFrame(54, 94, W - 54, 780, 0);

    const spX = 554, spY = 822, spW = W - spX, spH = 92;
    ctx.save();
    ctx.shadowColor = "rgba(15,23,42,0.18)"; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
    ctx.fillStyle = "#ffffff";
    roundRectPath(ctx, spX, spY, spW + 20, spH, { tl: 26, tr: 0, br: 0, bl: 26 });
    ctx.fill();
    ctx.restore();
    const spItems = [
      { icon: "bed", val: listing.beds || "4+2" },
      { icon: "bath", val: listing.baths || "5" },
      { icon: "parking", val: listing.parking || "4" }
    ];
    spItems.forEach((sp, idx) => {
      const sx = spX + 52 + idx * 204;
      drawIcon(ctx, sp.icon, sx, spY + 20, 50, "#112041");
      ctx.fillStyle = "#1e293b";
      ctx.font = "700 32px -apple-system, sans-serif";
      ctx.fillText(String(sp.val), sx + 66, spY + 56);
    });

    const rawHl = (listing.highlights || "").split("\n").map(s => s.replace(/\s*[（(]整租[)）]\s*/g, "").trim()).filter(Boolean);
    const hlItems = rawHl.length ? rawHl.slice(0, 6) : [
      `Spacious & Bright Home: This ${listing.beds || 4} bed, ${listing.baths || 4} bath home features bright open-concept living and quality finishes throughout.`,
      `Upgraded Kitchen: Modern cabinetry, stone countertops, and stainless steel appliances, ideal for everyday living and entertaining.`,
      `Functional Layout: Generous principal rooms with abundant natural light and versatile space for work or family.`,
      `Prime Location: Situated in ${formatCityForLang(listing.city, "en") || "Greater Toronto Area"}, close to top schools, parks, transit, and shopping.`
    ];
    const zoneTop = 942, zoneBottom = 1200, availH = zoneBottom - zoneTop;
    const startX = 140, maxW = W - 190;

    const layoutHighlights = (fontSize) => {
      const lineH = Math.round(fontSize * 1.42);
      const itemGap = Math.round(fontSize * 0.42);
      const laidOut = [];
      let totalH = 0;
      for (const item of hlItems) {
        const colonIdx = item.indexOf(":") !== -1 ? item.indexOf(":") : item.indexOf("：");
        const prefix = colonIdx > 0 && colonIdx < 36 ? item.slice(0, colonIdx + 1) + " " : "";
        const rest = prefix ? item.slice(colonIdx + 1).trim() : item;
        let prefixW = 0;
        if (prefix) {
          ctx.font = `700 ${fontSize}px -apple-system, 'PingFang SC', sans-serif`;
          prefixW = ctx.measureText(prefix).width;
        }
        ctx.font = `400 ${fontSize}px -apple-system, 'PingFang SC', sans-serif`;
        const tokens = /[\u4e00-\u9fff]/.test(rest) ? rest.split("") : rest.split(/(\s+)/);
        const lines = [];
        let curLine = "", curStartOffset = prefixW;
        for (const tok of tokens) {
          const testW = ctx.measureText(curLine + tok).width;
          if (curStartOffset + testW > maxW && curLine) {
            lines.push({ text: curLine, xOffset: curStartOffset });
            curLine = tok.trimStart();
            curStartOffset = 0;
          } else {
            curLine += tok;
          }
        }
        if (curLine.trim() || lines.length === 0) {
          lines.push({ text: curLine, xOffset: curStartOffset });
        }
        laidOut.push({ prefix, lines });
        totalH += lines.length * lineH + itemGap;
      }
      if (laidOut.length > 0) totalH -= itemGap;
      return { fontSize, lineH, itemGap, laidOut, totalH };
    };

    let chosen = layoutHighlights(19);
    for (let fs = 34; fs >= 19; fs--) {
      const attempt = layoutHighlights(fs);
      if (attempt.totalH <= availH) {
        chosen = attempt;
        break;
      }
    }

    let hy = zoneTop + Math.max(0, Math.round((availH - chosen.totalH) / 2)) + Math.round(chosen.fontSize * 0.85);
    const dotR = Math.max(4, Math.round(chosen.fontSize * 0.17));
    chosen.laidOut.forEach(entry => {
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.arc(116, hy - Math.round(chosen.fontSize * 0.32), dotR, 0, Math.PI * 2);
      ctx.fill();
      if (entry.prefix) {
        ctx.font = `700 ${chosen.fontSize}px -apple-system, 'PingFang SC', sans-serif`;
        ctx.fillStyle = "#0f172a";
        ctx.fillText(entry.prefix, startX, hy);
      }
      ctx.font = `400 ${chosen.fontSize}px -apple-system, 'PingFang SC', sans-serif`;
      ctx.fillStyle = "#334155";
      entry.lines.forEach((ln, idx) => {
        if (hy <= zoneBottom + 8) {
          ctx.fillText(ln.text, startX + ln.xOffset, hy);
        }
        if (idx < entry.lines.length - 1) hy += chosen.lineH;
      });
      hy += chosen.lineH + chosen.itemGap;
    });

    const img2 = await loadImage(getPhoto(2));
    const img3 = await loadImage(getPhoto(3));
    [img2, img3].forEach((im, idx) => {
      const bx = 52 + idx * 556, by = 1228, bw = 540, bh = 352;
      ctx.save();
      ctx.shadowColor = "rgba(15,23,42,0.20)"; ctx.shadowBlur = 20; ctx.shadowOffsetY = 8;
      roundRectPath(ctx, bx, by, bw, bh, 32);
      ctx.fillStyle = "#e2e8f0"; ctx.fill();
      ctx.clip();
      if (im) drawCoverImage(ctx, im, bx, by, bw, bh, "");
      else drawBlankPhotoFrame(bx, by, bw, bh, 32);
      ctx.restore();
    });
  } else if (state.brochurePage === 3) {
    drawBottomWaves();
    ctx.save();
    const bandGrad = ctx.createLinearGradient(0, 380, W, 1180);
    bandGrad.addColorStop(0, "#5f7088");
    bandGrad.addColorStop(0.5, "#7e8ea5");
    bandGrad.addColorStop(1, "#5b6c84");
    ctx.fillStyle = bandGrad;
    ctx.beginPath();
    ctx.moveTo(0, 360); ctx.lineTo(W, 640); ctx.lineTo(W, 1210); ctx.lineTo(0, 960);
    ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.fillRect(46, 820, 6, 210);
    ctx.fillRect(46, 1044, 6, 10);
    ctx.fillRect(46, 1064, 6, 10);
    drawBrochureChevrons(ctx, W - 56, 260, 4, "down", 48, "#94a3b8");

    const colW = 516, colH = 340, gapY = 28;
    for (let i = 0; i < 8; i++) {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const px = col === 0 ? 64 : 620;
      const py = (col === 0 ? 48 : 142) + row * (colH + gapY);
      const im = await loadImage(getPhoto(4 + i));
      ctx.save();
      ctx.shadowColor = "rgba(15,23,42,0.24)"; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
      roundRectPath(ctx, px, py, colW, colH, 32);
      ctx.fillStyle = "#e2e8f0"; ctx.fill();
      ctx.clip();
      if (im) drawCoverImage(ctx, im, px, py, colW, colH, "");
      else drawBlankPhotoFrame(px, py, colW, colH, 32);
      ctx.restore();
    }
  } else {
    ctx.save();
    ctx.fillStyle = "rgba(203, 213, 225, 0.35)";
    ctx.beginPath(); ctx.moveTo(960, 0); ctx.lineTo(1000, 0); ctx.lineTo(900, 180); ctx.lineTo(860, 180); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(140, 1220); ctx.lineTo(185, 1220); ctx.lineTo(90, 1384); ctx.lineTo(45, 1384); ctx.closePath(); ctx.fill();
    const bandGrad = ctx.createLinearGradient(0, 460, W, 1180);
    bandGrad.addColorStop(0, "#5f7088");
    bandGrad.addColorStop(0.5, "#7e8ea5");
    bandGrad.addColorStop(1, "#5b6c84");
    ctx.fillStyle = bandGrad;
    ctx.beginPath();
    ctx.moveTo(0, 440); ctx.lineTo(W, 710); ctx.lineTo(W, 1240); ctx.lineTo(0, 990);
    ctx.closePath(); ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.shadowColor = "rgba(15,23,42,0.16)"; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
    ctx.fillStyle = "rgba(255,255,255,0.97)";
    roundRectPath(ctx, 84, 214, W - 84, 492, { tl: 28, tr: 0, br: 0, bl: 28 });
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.shadowColor = "rgba(15,23,42,0.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4;
    ctx.fillStyle = "#1e293b";
    ctx.font = "italic 900 50px Impact, 'Arial Narrow', -apple-system, sans-serif";
    ctx.fillText("WHY US?", 136, 294);
    ctx.restore();

    const whyEn = [
      ["10+ Years of Experience:", "Extensive expertise in the field"],
      ["Broad Network and Database:", "Accurate market analysis and wide property exposure"],
      ["Multimedia Promotion:", "High-quality photos, videos, and virtual tours"],
      ["Customized Sales Plans:", "Personalized strategies for quick, competitive sales"],
      ["Exceptional Service:", "Insightful, effective, and client-focused"]
    ];
    whyEn.forEach(([b, r], idx) => {
      const y = 342 + idx * 34;
      ctx.font = "700 22px -apple-system, sans-serif"; ctx.fillStyle = "#0f172a";
      ctx.fillText(b, 166, y);
      const bw = ctx.measureText(b).width;
      ctx.font = "400 22px -apple-system, sans-serif"; ctx.fillStyle = "#334155";
      ctx.fillText(" " + r, 166 + bw, y);
    });

    ctx.fillStyle = "#112041";
    ctx.font = "800 23px 'PingFang SC', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("精通", 214, 540);
    ctx.save();
    ctx.shadowColor = "rgba(15,23,42,0.24)"; ctx.shadowBlur = 12;
    roundRectPath(ctx, 174, 554, 80, 108, 16);
    ctx.fillStyle = "#ffffff"; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = "#112041"; ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "#112041"; ctx.font = "600 22px 'PingFang SC', sans-serif";
    ["国语", "粤语", "英语"].forEach((langTxt, idx) => ctx.fillText(langTxt, 214, 588 + idx * 30));
    ctx.textAlign = "left";

    const whyZh = [
      ["十多年经验：", "丰富的行业专业知识"],
      ["广泛的网络和数据库：", "精准的市场分析和广泛的房产曝光"],
      ["多媒体推广：", "高质量的照片、视频和虚拟现实展示"],
      ["量身定制的销售方案：", "个性化策略，确保快速且具有竞争力的成交"],
      ["卓越服务：", "洞察力强，推广效果佳，客户需求至上。"]
    ];
    whyZh.forEach(([b, r], idx) => {
      const y = 540 + idx * 33;
      ctx.font = "700 21px 'PingFang SC', sans-serif"; ctx.fillStyle = "#0f172a";
      ctx.fillText(b, 336, y);
      const bw = ctx.measureText(b).width;
      ctx.font = "400 21px 'PingFang SC', sans-serif"; ctx.fillStyle = "#334155";
      ctx.fillText(r, 336 + bw, y);
    });

    ctx.save();
    ctx.shadowColor = "rgba(15,23,42,0.16)"; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
    ctx.fillStyle = "rgba(255,255,255,0.97)";
    roundRectPath(ctx, 0, 792, 1020, 434, { tl: 0, tr: 28, br: 28, bl: 0 });
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.shadowColor = "rgba(15,23,42,0.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4;
    ctx.fillStyle = "#1e293b";
    ctx.font = "italic 900 46px Impact, 'Arial Narrow', -apple-system, sans-serif";
    ctx.fillText("OUR SERVICES", 140, 868);
    ctx.restore();

    const services = [
      ["eval", "Evaluation", "房屋估价"], ["reloc", "Relocation", "家具搬运"], ["staging", "Staging", "房屋装饰"],
      ["inspect", "Inspection", "验房服务"], ["ad", "Advertising", "网络广告"], ["photo", "Photographic", "专业拍照"],
      ["touch", "Touch Up", "房屋维护"], ["brochure", "Brochure", "精美房册"], ["clean", "Clean Up", "清洁服务"]
    ];
    services.forEach(([kind, en, zh], idx) => {
      const col = idx % 3, row = Math.floor(idx / 3);
      const sx = 54 + col * 316, sy = 908 + row * 98;
      drawBrochureServiceIcon(ctx, kind, sx, sy, 56);
      ctx.fillStyle = "#1e293b"; ctx.font = "500 25px -apple-system, sans-serif";
      ctx.fillText(en, sx + 74, sy + 24);
      ctx.fillStyle = "#475569"; ctx.font = "500 21px 'PingFang SC', sans-serif";
      ctx.fillText(zh, sx + 74, sy + 56);
    });

    const footY = 1384, footH = H - footY;
    drawBrochureHalftoneFooter(ctx, W, H, footY, footH);
    const logoMark = getTintedLogoMark("#ffffff");
    if (logoMark) {
      const lh = 76, lw = Math.round((logoMark.width / logoMark.height) * lh);
      ctx.drawImage(logoMark, 108, footY + 94, lw, lh);
      ctx.fillStyle = "#ffffff"; ctx.font = "400 26px -apple-system, sans-serif";
      let cx = 108 + lw + 18;
      for (const ch of "AVISION") { ctx.fillText(ch, cx, footY + 126); cx += ctx.measureText(ch).width + 8; }
      ctx.font = "400 20px -apple-system, sans-serif";
      cx = 108 + lw + 18;
      for (const ch of "HOME") { ctx.fillText(ch, cx, footY + 158); cx += ctx.measureText(ch).width + 8; }
    }
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px Impact, 'Arial Narrow', -apple-system, sans-serif";
    ctx.fillText(OFFICE.company, 756, footY + 70);
    drawIcon(ctx, "phone", 752, footY + 92, 30, "#ffffff");
    ctx.font = "500 24px -apple-system, sans-serif";
    ctx.fillText("(905)531-3388", 810, footY + 116);
    ctx.save();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.2;
    ctx.strokeRect(756, footY + 146, 22, 14);
    ctx.strokeRect(760, footY + 140, 14, 6);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(760, footY + 154, 14, 10);
    ctx.restore();
    ctx.fillText("(905)531-0608", 810, footY + 162);
    drawIcon(ctx, "pin", 752, footY + 188, 30, "#ffffff");
    ctx.font = "400 20px -apple-system, sans-serif";
    ctx.fillText("7100 Warden Ave #1A", 810, footY + 204);
    ctx.fillText("Markham, Ontario L3R 8B5", 810, footY + 230);
  }
}

async function renderSoldDoorHanger(canvas, listing, agent, cw, side) {
  const isFront = (side || "front") === "front";

      const W = 765, H = 1980;
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext("2d");

      const slateDark = state.posterColorway === "darkGreen" ? "#1e3a2f" : (state.posterColorway === "green" ? "#2f403b" : "#4b586e");
      const slateMid = state.posterColorway === "darkGreen" ? "#2d5243" : (state.posterColorway === "green" ? "#455952" : "#64748b");
      const slateBg = state.posterColorway === "darkGreen" ? "#244739" : (state.posterColorway === "green" ? "#3b4d47" : "#5e7087");

      // Soft light background + subtle diagonal architectural rays
      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      bgGrad.addColorStop(0, "#eef2f6");
      bgGrad.addColorStop(0.35, "#ffffff");
      bgGrad.addColorStop(1, "#f1f5f9");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.fillStyle = "rgba(148,163,184,0.11)";
      for (let rx = 380; rx < W + 240; rx += 95) {
        ctx.beginPath();
        ctx.moveTo(rx, 0);
        ctx.lineTo(rx + 46, 0);
        ctx.lineTo(rx - 220, 560);
        ctx.lineTo(rx - 266, 560);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      const drawHorizontalLogo = (lx, ly, lh, col) => {
        const lg = getTintedLogo(col);
        if (!lg) return;
        const lw = (lg.width / lg.height) * lh;
        ctx.drawImage(lg, lx, ly, lw, lh);
        ctx.fillStyle = col;
        ctx.font = `500 ${Math.round(lh * 0.42)}px 'Montserrat', -apple-system, sans-serif`;
        ctx.fillText("A V I S I O N", lx + lw + Math.round(lh * 0.25), ly + Math.round(lh * 0.48));
        ctx.font = `500 ${Math.round(lh * 0.30)}px 'Montserrat', -apple-system, sans-serif`;
        ctx.fillText("H O M E", lx + lw + Math.round(lh * 0.27), ly + Math.round(lh * 0.88));
      };

      const drawHole = () => {
        ctx.save();
        ctx.fillStyle = "#595959";
        ctx.beginPath();
        ctx.arc(W / 2, 316, 158, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };

      if (isFront) {
        drawHorizontalLogo(54, 44, 62, "#111827");
        drawHole();

        // Mid-section slate-blue angled backdrop behind 4 interior photos
        ctx.save();
        ctx.fillStyle = slateBg;
        ctx.beginPath();
        ctx.moveTo(0, 1140);
        ctx.lineTo(W, 1185);
        ctx.lineTo(W, 1755);
        ctx.lineTo(0, 1650);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Tiny downward chevrons on left edge below main photo
        drawBrochureChevrons(ctx, 32, 1188, 6, "down", 18, "#475569");

        // Main Property Photo Card
        const mx = 46, my = 502, mw = W - 92, mh = 682;
        ctx.save();
        ctx.shadowColor = "rgba(15,23,42,0.28)";
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 10;
        roundRectPath(ctx, mx, my, mw, mh, 20);
        ctx.fillStyle = "#cbd5e1";
        ctx.fill();
        ctx.restore();

        ctx.save();
        roundRectPath(ctx, mx, my, mw, mh, 20);
        ctx.clip();
        const photos = listing.photos || [];
        const mainImg = photos[0] ? await loadImage(photos[0]) : null;
        if (mainImg) {
          drawCoverImage(ctx, mainImg, mx, my, mw, mh);
        } else {
          ctx.fillStyle = "#cbd5e1";
          ctx.fillRect(mx, my, mw, mh);
        }

        // Bottom dark scrim for address readability
        const botScrim = ctx.createLinearGradient(0, my + mh - 135, 0, my + mh);
        botScrim.addColorStop(0, "rgba(15,23,42,0)");
        botScrim.addColorStop(1, "rgba(15,23,42,0.68)");
        ctx.fillStyle = botScrim;
        ctx.fillRect(mx, my + mh - 135, mw, 135);

        // Top-right price stack (crossed-out list price + white ribbon sold price)
        const listP = (state.dhListPrice || listing.price || "$1,288,000").trim();
        const soldP = (state.dhSoldPrice || "$1,400,000").trim();
        const daysTxt = (state.dhWithinDays || "9").trim();

        ctx.save();
        ctx.textAlign = "right";
        ctx.font = "800 32px 'Montserrat', -apple-system, sans-serif";
        ctx.fillStyle = "#334155";
        ctx.fillText(listP, mx + mw - 24, my + 78);
        const listW = ctx.measureText(listP).width;
        ctx.strokeStyle = "#1e293b";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(mx + mw - 24 - listW - 6, my + 67);
        ctx.lineTo(mx + mw - 18, my + 67);
        ctx.stroke();

        // White gradient ribbon for sold price
        const ribGrad = ctx.createLinearGradient(mx + mw - 380, 0, mx + mw, 0);
        ribGrad.addColorStop(0, "rgba(255,255,255,0)");
        ribGrad.addColorStop(0.28, "rgba(255,255,255,0.92)");
        ribGrad.addColorStop(1, "rgba(255,255,255,0.98)");
        ctx.fillStyle = ribGrad;
        ctx.fillRect(mx + mw - 380, my + 98, 380, 50);

        ctx.font = "900 40px 'Montserrat', -apple-system, sans-serif";
        ctx.fillStyle = "#d97706";
        ctx.fillText(soldP, mx + mw - 22, my + 137);
        ctx.restore();

        // Gold 3D Metallic "SOLD / OVER ASKING / WITHIN X DAYS"
        ctx.save();
        ctx.translate(mx + mw / 2, my + 390);
        ctx.rotate(-0.105);
        ctx.textAlign = "center";

        const drawGoldText = (txt, yOff, fontStr) => {
          ctx.font = fontStr;
          ctx.shadowColor = "rgba(0,0,0,0.65)";
          ctx.shadowBlur = 14;
          ctx.shadowOffsetY = 5;
          ctx.lineWidth = 7;
          ctx.strokeStyle = "#451a03";
          ctx.strokeText(txt, 0, yOff);
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 0;
          const g = ctx.createLinearGradient(0, yOff - 90, 0, yOff + 10);
          g.addColorStop(0, "#fef08a");
          g.addColorStop(0.45, "#facc15");
          g.addColorStop(0.8, "#ca8a04");
          g.addColorStop(1, "#fde047");
          ctx.fillStyle = g;
          ctx.fillText(txt, 0, yOff);
        };

        drawGoldText("SOLD", -32, "900 132px 'Montserrat', Impact, sans-serif");
        drawGoldText("OVER ASKING", 56, "900 72px 'Montserrat', Impact, sans-serif");

        ctx.save();
        ctx.shadowColor = "rgba(185,28,28,0.92)";
        ctx.shadowBlur = 16;
        ctx.fillStyle = "#fef08a";
        ctx.strokeStyle = "#7f1d1d";
        ctx.lineWidth = 5;
        ctx.textAlign = "left";
        ctx.font = "900 38px 'Montserrat', Impact, sans-serif";
        const w1 = "WITHIN ";
        const w3 = " DAYS";
        const w1W = ctx.measureText(w1).width;
        const w3W = ctx.measureText(w3).width;
        ctx.font = "900 58px 'Montserrat', Impact, sans-serif";
        const w2W = ctx.measureText(daysTxt).width;
        const totW = w1W + w2W + w3W;
        let wx = -totW / 2;
        ctx.font = "900 38px 'Montserrat', Impact, sans-serif";
        ctx.strokeText(w1, wx, 114); ctx.fillText(w1, wx, 114);
        wx += w1W;
        ctx.font = "900 58px 'Montserrat', Impact, sans-serif";
        ctx.strokeText(daysTxt, wx, 118); ctx.fillText(daysTxt, wx, 118);
        wx += w2W;
        ctx.font = "900 38px 'Montserrat', Impact, sans-serif";
        ctx.strokeText(w3, wx, 114); ctx.fillText(w3, wx, 114);
        ctx.restore();

        // Sparkle star flares
        const drawSparkle = (sx, sy, r) => {
          ctx.save();
          ctx.translate(sx, sy);
          const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.4);
          rg.addColorStop(0, "rgba(254,249,195,0.95)");
          rg.addColorStop(0.4, "rgba(250,204,21,0.5)");
          rg.addColorStop(1, "rgba(250,204,21,0)");
          ctx.fillStyle = rg;
          ctx.beginPath(); ctx.arc(0, 0, r * 1.4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.moveTo(0, -r); ctx.quadraticCurveTo(2, -2, r, 0);
          ctx.quadraticCurveTo(2, 2, 0, r); ctx.quadraticCurveTo(-2, 2, -r, 0);
          ctx.quadraticCurveTo(-2, -2, 0, -r);
          ctx.fill();
          ctx.restore();
        };
        drawSparkle(-142, -92, 24);
        drawSparkle(155, -75, 22);
        drawSparkle(-198, 42, 20);
        drawSparkle(190, 26, 22);
        drawSparkle(-55, 118, 22);
        ctx.restore();

        // Bottom-left pin + address
        drawIcon(ctx, "pin", mx + 36, my + mh - 66, 34, "#ffffff");
        ctx.fillStyle = "#ffffff";
        ctx.font = "700 28px -apple-system, sans-serif";
        ctx.fillText(listing.address || "25 William Grant Rd, Markham", mx + 82, my + mh - 38);
        ctx.restore();

        // 2x2 Asymmetric Leaf-Rounded Interior Photo Grid
        const asymRect = (x, y, w, h, tl, tr, br, bl) => {
          ctx.beginPath();
          ctx.moveTo(x + tl, y);
          ctx.lineTo(x + w - tr, y); ctx.quadraticCurveTo(x + w, y, x + w, y + tr);
          ctx.lineTo(x + w, y + h - br); ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
          ctx.lineTo(x + bl, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - bl);
          ctx.lineTo(x, y + tl); ctx.quadraticCurveTo(x, y, x + tl, y);
          ctx.closePath();
        };
        const gridY = 1218, gap = 18;
        const cw2 = (W - 92 - gap) / 2, ch2 = 226;
        for (let idx = 0; idx < 4; idx++) {
          const col = idx % 2, row = Math.floor(idx / 2);
          const gx = 46 + col * (cw2 + gap);
          const gy = gridY + row * (ch2 + gap);
          const rA = 46, rB = 14;
          const radii = col === 0 ? [rA, rB, rA, rB] : [rB, rA, rB, rA];
          ctx.save();
          ctx.shadowColor = "rgba(15,23,42,0.22)";
          ctx.shadowBlur = 16;
          ctx.shadowOffsetY = 6;
          asymRect(gx, gy, cw2, ch2, ...radii);
          ctx.fillStyle = "#e2e8f0";
          ctx.fill();
          ctx.restore();

          ctx.save();
          asymRect(gx, gy, cw2, ch2, ...radii);
          ctx.clip();
          const pUrl = photos[idx + 1] || photos[0] || "";
          const pImg = pUrl ? await loadImage(pUrl) : null;
          if (pImg) drawCoverImage(ctx, pImg, gx, gy, cw2, ch2);
          ctx.restore();
        }

        // Bottom Agent Footer Bar
        const footY = 1756, footH = H - footY;
        ctx.fillStyle = slateDark;
        ctx.fillRect(0, footY, W, footH);
        ctx.save();
        ctx.fillStyle = slateMid;
        ctx.beginPath();
        ctx.moveTo(150, footY);
        ctx.lineTo(545, footY);
        ctx.lineTo(445, H);
        ctx.lineTo(150, H);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Agent Circular Portrait on bottom-left
        const avSrc = agent.avatar_data || agent.avatar || "";
        const avImg = avSrc ? await loadImage(avSrc) : null;
        if (avImg) {
          const acx = 114, acy = footY + footH / 2, ar = 88;
          ctx.save();
          ctx.beginPath();
          ctx.arc(acx, acy, ar, 0, Math.PI * 2);
          ctx.clip();
          drawCoverImage(ctx, avImg, acx - ar, acy - ar, ar * 2, ar * 2, true);
          ctx.restore();
          ctx.save();
          ctx.beginPath();
          ctx.arc(acx, acy, ar, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(255,255,255,0.75)";
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.restore();
        }

        // Agent Name, Title & Phone (Center)
        ctx.fillStyle = "#ffffff";
        ctx.font = "900 42px Impact, 'Arial Narrow', sans-serif";
        ctx.fillText(agent.name || "Kenny Liu", 226, footY + 66, 275);
        ctx.font = "700 18px -apple-system, sans-serif";
        ctx.fillText(agent.title || "Broker of Record", 226, footY + 96, 275);
        drawIcon(ctx, "phone", 224, footY + 124, 28, "#cbd5e1");
        ctx.font = "700 31px -apple-system, sans-serif";
        ctx.fillText(agent.phone || "416-856-1997", 260, footY + 150, 240);

        // Right column: Email, IG, WeChat + mini white logo
        const rx = 516;
        const maxInfoW = W - rx - 38;
        ctx.font = "600 16.5px -apple-system, sans-serif";
        if (agent.email) {
          drawIcon(ctx, "email", rx, footY + 34, 20, "#cbd5e1");
          ctx.fillText(agent.email, rx + 26, footY + 50, maxInfoW);
        }
        if (agent.instagram) {
          drawIcon(ctx, "ig", rx, footY + 72, 20, "#cbd5e1");
          ctx.fillText(agent.instagram, rx + 26, footY + 88, maxInfoW);
        }
        if (agent.wechat) {
          drawIcon(ctx, "wechat", rx, footY + 110, 20, "#cbd5e1");
          ctx.fillText(agent.wechat, rx + 26, footY + 126, maxInfoW);
        }
        drawHorizontalLogo(rx, footY + 148, 38, "#ffffff");
        return;
      }

      // === BACK SIDE: WHY US? + OUR SERVICES ===
      drawHorizontalLogo(W - 310, 44, 62, "#111827");
      drawHole();

      // Middle slate-blue angled band behind card transition
      ctx.save();
      ctx.fillStyle = slateBg;
      ctx.beginPath();
      ctx.moveTo(0, 1080);
      ctx.lineTo(W, 1165);
      ctx.lineTo(W, 1520);
      ctx.lineTo(0, 1410);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Card 1: WHY US?
      ctx.save();
      ctx.shadowColor = "rgba(15,23,42,0.16)";
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 8;
      roundRectPath(ctx, 44, 492, W - 88, 680, 30);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = "#1e293b";
      ctx.font = "italic 900 54px 'Montserrat', 'Arial Black', sans-serif";
      ctx.fillText("WHY US?", 92, 578);

      const enPoints = [
        ["10+ Years of Experience:", "Extensive expertise in the field"],
        ["Broad Network and Database:", "Accurate market analysis and wide property exposure"],
        ["Multimedia Promotion:", "High-quality photos, videos, and virtual tours"],
        ["Customized Sales Plans:", "Personalized strategies for quick, competitive sales"],
        ["Exceptional Service:", "Insightful, effective, and client-focused"]
      ];
      let py = 626;
      enPoints.forEach(([title, desc]) => {
        ctx.fillStyle = "#0f172a";
        ctx.font = "800 20px -apple-system, sans-serif";
        ctx.fillText(title, 92, py, W - 160);
        ctx.fillStyle = "#475569";
        ctx.font = "500 18.5px -apple-system, sans-serif";
        ctx.fillText(desc, 92, py + 28, W - 160);
        py += 62;
      });

      const zhPoints = [
        ["十多年经验：", "丰富的行业专业知识"],
        ["广泛的网络和数据库：", "精准的市场分析和广泛的房产曝光"],
        ["多媒体推广：", "高质量的照片、视频和虚拟现实展示"],
        ["定制销售方案：", "个性化策略，实现快速、竞争力成交"],
        ["卓越服务：", "洞察力强，推广效果佳，客户需求至上"]
      ];
      py += 8;
      zhPoints.forEach(([title, desc]) => {
        ctx.fillStyle = "#0f172a";
        ctx.font = "700 19px -apple-system, 'PingFang SC', sans-serif";
        ctx.fillText(title, 92, py);
        const tw = ctx.measureText(title).width;
        ctx.fillStyle = "#475569";
        ctx.font = "400 18px -apple-system, 'PingFang SC', sans-serif";
        ctx.fillText(desc, 92 + tw, py, W - 160 - tw);
        py += 40;
      });

      // Card 2: OUR SERVICES
      ctx.save();
      ctx.shadowColor = "rgba(15,23,42,0.16)";
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 8;
      roundRectPath(ctx, 44, 1196, W - 88, 608, 30);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = "#1e293b";
      ctx.textAlign = "center";
      ctx.font = "italic 900 50px 'Montserrat', 'Arial Black', sans-serif";
      ctx.fillText("OUR SERVICES", W / 2, 1266);
      ctx.textAlign = "left";

      const leftSvcs = [
        ["eval", "Evaluation", "房屋估价"],
        ["inspect", "Inspection", "验房服务"],
        ["touch", "Touch Up", "房屋维护"],
        ["staging", "Staging", "房屋装饰"],
        ["clean", "Clean Up", "清洁服务"]
      ];
      const rightSvcs = [
        ["reloc", "Relocation", "家具搬运"],
        ["ad", "Advertising", "网络广告"],
        ["brochure", "Brochure", "精美房册"],
        ["photo", "Photographic", "专业拍照"]
      ];

      const drawSvcList = (items, sx) => {
        items.forEach(([kind, en, zh], i) => {
          const sy = 1300 + i * 94;
          drawBrochureServiceIcon(ctx, kind, sx, sy, 56);
          ctx.fillStyle = "#0f172a";
          ctx.font = "700 22px -apple-system, sans-serif";
          ctx.fillText(en, sx + 80, sy + 24);
          ctx.fillStyle = "#475569";
          ctx.font = "500 20px -apple-system, 'PingFang SC', sans-serif";
          ctx.fillText(zh, sx + 80, sy + 54);
        });
      };
      drawSvcList(leftSvcs, 120);
      drawSvcList(rightSvcs, 408);

      // Language pill at bottom-right of OUR SERVICES card
      ctx.fillStyle = "#0f172a";
      ctx.textAlign = "center";
      ctx.font = "700 24px -apple-system, 'PingFang SC', sans-serif";
      ctx.fillText("精  通", 520, 1705);
      ctx.save();
      ctx.shadowColor = "rgba(15,23,42,0.22)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 4;
      roundRectPath(ctx, 418, 1718, 204, 44, 10);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.restore();
      ctx.save();
      roundRectPath(ctx, 418, 1718, 204, 44, 10);
      ctx.strokeStyle = "#112041";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = "#0f172a";
      ctx.font = "700 20px -apple-system, 'PingFang SC', sans-serif";
      ctx.fillText("国语 粤语 英语", 520, 1747);
      ctx.textAlign = "left";

      // Back Bottom Brokerage Footer
      const bFootY = 1824;
      ctx.fillStyle = slateDark;
      ctx.fillRect(0, bFootY, W, H - bFootY);
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 24px -apple-system, sans-serif";
      ctx.fillText("AVISION HOME REALTY INC.", 34, bFootY + 34);
      const compW = ctx.measureText("AVISION HOME REALTY INC.").width;
      ctx.font = "italic 500 18px -apple-system, sans-serif";
      ctx.fillStyle = "#cbd5e1";
      ctx.fillText("BROKERAGE", 34 + compW + 10, bFootY + 34);

      ctx.strokeStyle = "rgba(255,255,255,0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(222, bFootY + 52); ctx.lineTo(222, H - 18);
      ctx.moveTo(490, bFootY + 52); ctx.lineTo(490, H - 18);
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "600 17px -apple-system, sans-serif";
      drawIcon(ctx, "phone", 52, bFootY + 54, 18, "#ffffff");
      ctx.fillText("905-531-3388", 78, bFootY + 69);
      drawIcon(ctx, "ig", 52, bFootY + 86, 18, "#ffffff");
      ctx.fillText("Avision Home", 78, bFootY + 101);
      drawIcon(ctx, "wechat", 52, bFootY + 118, 18, "#ffffff");
      ctx.fillText("Avision Home", 78, bFootY + 133);

      drawIcon(ctx, "globe", 236, bFootY + 54, 18, "#ffffff");
      ctx.fillText("www.avisionhome.com", 262, bFootY + 69);
      drawIcon(ctx, "pin", 236, bFootY + 90, 18, "#ffffff");
      ctx.font = "500 15px -apple-system, sans-serif";
      ctx.fillText("1A-7100 Warden Ave", 262, bFootY + 102);
      ctx.fillText("Markham, ON L3R 8B5", 262, bFootY + 123);

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "500 14.5px -apple-system, sans-serif";
      ctx.fillText("Not Intend to Solicit Properties", 506, bFootY + 72);
      ctx.fillText("Currently for Sale or Buyers", 506, bFootY + 94);
      ctx.fillText("Under Contract.", 506, bFootY + 116);
      return;
    
}

// 7. Farming Flyer & Door Hanger (Front & Back)
async function renderFarmingFlyer(canvas, listing, agent, cw) {
  if (state.farmingFormat === "door_hanger") {
    return renderSoldDoorHanger(canvas, listing, agent, cw, state.farmingSide);
  }
  const W = 1200, H = 1600;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const accent = cw.primary === "#ffffff" ? "#112041" : cw.primary;
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H);

  if (state.farmingSide === "front") {
    ctx.fillStyle = accent; ctx.fillRect(0, 0, W, 240);
    ctx.fillStyle = "#facc15"; ctx.font = "800 26px -apple-system, sans-serif";
    ctx.fillText("NEIGHBOURHOOD MARKET UPDATE", 60, 76);
    ctx.fillStyle = "#ffffff"; ctx.font = "900 62px -apple-system, sans-serif";
    ctx.fillText(state.farmingArea || "Markham Community", 60, 165);

    const img = await loadImage((listing.photos && listing.photos[0]) || "");
    drawCoverImage(ctx, img, 60, 280, W - 120, 640);
    ctx.fillStyle = accent; ctx.font = "900 44px -apple-system, sans-serif";
    ctx.fillText(`${listing.status}: ${listing.address} · ${listing.price}`, 60, 1000);
    ctx.fillStyle = "#334155"; ctx.font = "600 28px -apple-system, 'PingFang SC', sans-serif";
    ctx.fillText(state.farmingStats || "", 60, 1065);
    (listing.highlights || "").split("\n").filter(Boolean).slice(0, 3).forEach((ln, i) => {
      ctx.fillText("• " + ln, 60, 1140 + i * 48);
    });
  } else {
    ctx.fillStyle = accent; ctx.fillRect(0, 0, W, 300);
    ctx.fillStyle = "#ffffff"; ctx.font = "900 56px -apple-system, 'PingFang SC', sans-serif";
    ctx.fillText("想知道您的房子现在值多少钱？", 60, 135);
    ctx.fillStyle = "#facc15"; ctx.font = "700 32px -apple-system, sans-serif";
    ctx.fillText("扫码预约免费上门专业估价 · Free Home Evaluation", 60, 210);
    ctx.fillStyle = "#1e293b"; ctx.font = "600 30px -apple-system, 'PingFang SC', sans-serif";
    ctx.fillText(state.farmingStats || "", 60, 420);
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", (W - 320) / 2, 540, 320);
  }
  ctx.fillStyle = accent; ctx.fillRect(0, 1360, W, 240);
  const logo = getTintedLogo("#ffffff");
  if (logo) { const lh = 100, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, 60, 1430, lw, lh); }
  ctx.fillStyle = "#ffffff"; ctx.font = "800 34px -apple-system, sans-serif";
  ctx.fillText(`${agent.name} · ${agent.phone}`, 430, 1465);
  ctx.font = "500 24px -apple-system, sans-serif"; ctx.fillStyle = "#cbd5e1";
  ctx.fillText(`${OFFICE.company} · ${OFFICE.address}`, 430, 1515);
}

// 8. Weekly Seller Marketing Report (卖家战报)
async function renderSellerReport(canvas, listing, agent, cw) {
  const W = 1200, H = 1600;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const accent = cw.primary === "#ffffff" ? "#112041" : cw.primary;
  ctx.fillStyle = "#f8fafc"; ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = accent; ctx.fillRect(0, 0, W, 240);
  const logo = getTintedLogo("#ffffff");
  if (logo) { const lh = 84, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, 54, 72, lw, lh); }
  ctx.fillStyle = "#ffffff"; ctx.textAlign = "right";
  ctx.font = "900 48px -apple-system, 'PingFang SC', sans-serif";
  ctx.fillText("卖家每周营销战报", W - 54, 115);
  ctx.font = "600 26px -apple-system, sans-serif"; ctx.fillStyle = "#facc15";
  ctx.fillText(`${listing.address} · ${listing.city}`, W - 54, 168);
  ctx.textAlign = "left";

  const metrics = [
    ["社媒总曝光量", state.reportImpressions],
    ["短视频播放量", state.reportViews],
    ["本周预约带看", state.reportShowings + " 组"],
    ["Open House 访客", state.reportVisitors + " 组"]
  ];
  metrics.forEach(([lbl, val], i) => {
    const x = 54 + (i % 2) * 560, y = 280 + Math.floor(i / 2) * 190;
    ctx.save(); roundRectPath(ctx, x, y, 532, 160, 20);
    ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    ctx.fillStyle = "#64748b"; ctx.font = "700 24px -apple-system, sans-serif";
    ctx.fillText(lbl, x + 30, y + 54);
    ctx.fillStyle = accent; ctx.font = "900 56px -apple-system, sans-serif";
    ctx.fillText(val, x + 30, y + 126);
  });

  ctx.save(); roundRectPath(ctx, 54, 690, W - 108, 280, 20);
  ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  ctx.fillStyle = accent; ctx.font = "800 30px -apple-system, sans-serif";
  ctx.fillText("📋 本周推广进展与买家反馈总结", 88, 745);
  ctx.fillStyle = "#334155"; ctx.font = "500 25px -apple-system, 'PingFang SC', sans-serif";
  const note = state.reportNotes || "";
  for (let i = 0; i < 4; i++) {
    const chunk = note.slice(i * 34, (i + 1) * 34);
    if (chunk) ctx.fillText(chunk, 88, 800 + i * 42);
  }

  ctx.save(); roundRectPath(ctx, 54, 1000, W - 108, 330, 20);
  ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  ctx.fillStyle = accent; ctx.font = "800 30px -apple-system, sans-serif";
  ctx.fillText("✅ 已完成推广渠道清单", 88, 1058);
  const doneList = [
    "✓ MLS / Realtor.ca 全网同步与高清图集上线",
    "✓ 小红书 & Instagram Reels 房源推广视频发布",
    "✓ 微信朋友圈九宫格 & Avision 经纪网络群发",
    "✓ 本周末 Open House 现场接待与潜在买家登记"
  ];
  ctx.fillStyle = "#0b3b35"; ctx.font = "600 26px -apple-system, 'PingFang SC', sans-serif";
  doneList.forEach((d, i) => ctx.fillText(d, 88, 1118 + i * 50));

  ctx.fillStyle = accent; ctx.fillRect(0, 1390, W, 210);
  ctx.fillStyle = "#ffffff"; ctx.font = "800 32px -apple-system, sans-serif";
  ctx.fillText(`专属服务顾问：${agent.name} · ${agent.phone}`, 54, 1480);
  ctx.font = "500 22px -apple-system, sans-serif"; ctx.fillStyle = "#cbd5e1";
  ctx.fillText(`${OFFICE.company} · ${OFFICE.address}`, 54, 1530);
}

// 9. Official Business Card Front & Back (1:1 exact 4 colorways)
async function renderBusinessCard(canvas, agent) {
  const W = 1050, H = 600;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const key = state.cardColorway || "blue";

  // Exact 4 official card themes matching the 4 company templates
  const CARD_THEMES = {
    white: {
      bg: "#ffffff",
      isDark: false,
      wave: "rgba(148, 163, 184, 0.34)",
      halftone: "#94a3b8",
      photoBg: "#e5e7eb",
      logoColor: "#111111",
      nameColor: "#323232",
      subColor: "#323232",
      phoneColor: "#1e293b",
      metaColor: "#475569",
      iconColor: "#94a3b8",
      backText: "#475569"
    },
    blue: {
      bg: "#112041",
      isDark: true,
      wave: "rgba(147, 159, 177, 0.24)",
      halftone: "#64748b",
      photoBg: "#e5e7eb",
      logoColor: "#ffffff",
      nameColor: "#ffffff",
      subColor: "#e2e8f0",
      phoneColor: "#ffffff",
      metaColor: "#e2e8f0",
      iconColor: "#94a3b8",
      backText: "#e2e8f0"
    },
    green: {
      bg: "#ffffff",
      isDark: false,
      wave: "rgba(148, 163, 184, 0.34)",
      halftone: "#94a3b8",
      photoBg: "#8c9e9b",
      logoColor: "#111111",
      nameColor: "#323232",
      subColor: "#323232",
      phoneColor: "#1e293b",
      metaColor: "#475569",
      iconColor: "#94a3b8",
      backText: "#475569"
    },
    darkGreen: {
      bg: "#0e241f",
      isDark: true,
      wave: "rgba(148, 176, 168, 0.22)",
      halftone: "#415A55",
      photoBg: "#e5e7eb",
      logoColor: "#ffffff",
      nameColor: "#ffffff",
      subColor: "#dce7e4",
      phoneColor: "#ffffff",
      metaColor: "#dce7e4",
      iconColor: "#8fa8a1",
      backText: "#dce7e4"
    }
  };
  const ct = CARD_THEMES[key] || CARD_THEMES.blue;

  if (state.cardSide === "email_sign") {
    const W = 1600, H = 626;
    canvas.width = W; canvas.height = H;
    const isWhite = key === "white";
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);

    const bandY = 230;
    ctx.fillStyle = ct.bg;
    ctx.fillRect(0, bandY, W, H - bandY);
    if (isWhite) {
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, bandY); ctx.lineTo(W, bandY); ctx.stroke();
    }

    drawHalftoneWave(ctx, 410, 405, W - 410, 221, ct.halftone, ct.isDark ? 0.28 : 0.18);

    ctx.save();
    roundRectPath(ctx, 0, 145, 418, H - 145, { tl: 0, tr: 195, br: 0, bl: 0 });
    ctx.fillStyle = ct.isDark ? "#8a95a6" : ct.photoBg;
    ctx.fill();
    ctx.clip();

    const avatar = await loadImage(agent.avatar_data || "");
    if (avatar) {
      drawCoverImage(ctx, avatar, 0, 145, 418, H - 145);
    }
    ctx.restore();

    const rx = 460;
    ctx.fillStyle = ct.nameColor;
    ctx.font = "900 102px Impact, 'Arial Narrow', sans-serif";
    ctx.fillText(agent.name || "Kenny Liu", rx, 355, 620);
    ctx.fillStyle = ct.subColor;
    ctx.font = "800 32px Impact, 'Arial Narrow', sans-serif";
    ctx.fillText(agent.title || "Sales Representative", rx, 420, 520);

    ctx.fillStyle = ct.phoneColor;
    ctx.textAlign = "right";
    ctx.font = "900 84px Impact, 'Arial Narrow', sans-serif";
    ctx.fillText(agent.phone || "", W - 52, 424, 520);
    ctx.textAlign = "left";

    const logo = getTintedLogo(ct.logoColor);
    let curX = rx;
    if (logo) {
      const lh = 64, lw = (logo.width / logo.height) * lh;
      ctx.drawImage(logo, curX, 514, lw, lh);
      curX += lw + 36;
    }
    const items = [
      { icon: "email", val: agent.email },
      { icon: "ig", val: agent.instagram },
      { icon: "wechat", val: agent.wechat }
    ].filter(x => x.val);
    const availW = W - 40 - curX;
    const stepW = items.length ? Math.floor(availW / items.length) : 260;
    items.forEach((it, idx) => {
      const ix = curX + idx * stepW;
      drawIcon(ctx, it.icon, ix, 530, 32, ct.iconColor);
      ctx.fillStyle = ct.metaColor;
      ctx.font = "700 22px -apple-system, sans-serif";
      ctx.fillText(it.val, ix + 40, 554, stepW - 50);
    });
    return;
  }

  if (state.cardSide === "front") {
    ctx.fillStyle = ct.bg; ctx.fillRect(0, 0, W, H);
    drawHalftoneWave(ctx, 0, 350, W, 220, ct.halftone, ct.isDark ? 0.28 : 0.22);
    const logo = getTintedLogo(ct.logoColor);
    if (logo) { const lh = 220, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, (W - lw) / 2, 145, lw, lh); }
    ctx.fillStyle = ct.backText; ctx.font = "500 22px -apple-system, sans-serif"; ctx.textAlign = "center";
    ctx.fillText(`${OFFICE.address}  |  Tel: ${OFFICE.tel}`, W / 2, H - 36);
    ctx.textAlign = "left";
    return;
  }

  ctx.fillStyle = ct.bg; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.strokeStyle = ct.wave; ctx.lineWidth = 1.6;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); ctx.moveTo(0, 500 + i * 16);
    ctx.bezierCurveTo(350, 450 + i * 14, 700, 580 + i * 10, W, 480 + i * 14); ctx.stroke();
  }
  ctx.restore();

  const avatar = await loadImage(agent.avatar_data || "");
  ctx.save();
  roundRectPath(ctx, 56, 72, 315, 392, { tl: 0, tr: 120, br: 0, bl: 0 });
  ctx.fillStyle = ct.photoBg;
  ctx.fill();
  ctx.clip();
  if (avatar) {
    const ir = avatar.width / avatar.height;
    const rr = 315 / 392;
    let sx = 0, sy = 0, sw = avatar.width, sh = avatar.height;
    if (ir > rr) { sw = avatar.height * rr; sx = (avatar.width - sw) / 2; }
    else { sh = avatar.width / rr; sy = Math.round((avatar.height - sh) * 0.08); }
    ctx.drawImage(avatar, sx, sy, sw, sh, 56, 72, 315, 392);
  }
  ctx.restore();

  const logo = getTintedLogo(ct.logoColor);
  if (logo) { const lh = 76, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, 56, 495, lw, lh); }

  const rx = 470;
  ctx.fillStyle = ct.nameColor;
  ctx.font = "900 72px Impact, 'Arial Narrow', sans-serif";
  ctx.fillText(agent.name || "Kenny Liu", rx, 165, 520);
  ctx.fillStyle = ct.subColor;
  ctx.font = "800 22px Impact, 'Arial Narrow', sans-serif";
  ctx.fillText(agent.title || "Sales Representative", rx, 204, 520);

  drawIcon(ctx, "phone", rx - 4, 254, 42, ct.iconColor);
  ctx.fillStyle = ct.phoneColor;
  ctx.font = "500 50px -apple-system, sans-serif";
  ctx.fillText(agent.phone || "", rx + 50, 294, 480);

  [{ icon: "email", val: agent.email }, { icon: "ig", val: agent.instagram }, { icon: "wechat", val: agent.wechat }]
    .filter(x => x.val).forEach((it, idx) => {
      const iy = 352 + idx * 52;
      drawIcon(ctx, it.icon, rx + 46, iy, 32, ct.iconColor);
      ctx.fillStyle = ct.metaColor;
      ctx.font = "500 26px -apple-system, sans-serif";
      ctx.fillText(it.val, rx + 90, iy + 25, 440);
    });
}

// 10. Official For Sale / Open House / Lawn / Rider Sign
async function renderSign(canvas, agent, listing) {
  const cw = COLORWAYS[state.signColorway] || COLORWAYS.blue;
  const type = state.signType;

  if (type === "rider") {
    const rStyle = state.riderStyle || "branded";
    const rPreset = state.riderPreset || "open_house";
    const rSub = (state.riderSubline !== undefined ? state.riderSubline : "Sat & Sun 2-4PM").trim();
    const rHead = (state.signHeadline || "OPEN HOUSE").toUpperCase().trim();

    if (rStyle === "red_open_house") {
      const W = 1600, H = 400;
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#be1920";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.font = "900 175px 'Montserrat', 'Arial Black', sans-serif";
      ctx.fillText(rHead || "OPEN HOUSE", W / 2, 206);
      ctx.font = "800 94px 'Montserrat', 'Arial Black', sans-serif";
      ctx.fillText(rSub || "Sat & Sun 2PM-4PM", W / 2, 332);
      ctx.textAlign = "left";
      return;
    }

    if (rStyle === "red_sold_diamond") {
      const W = 1600, H = 560;
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#d91b24";
      ctx.fillRect(0, 0, W, H);
      // Bottom diamond lattice pattern
      ctx.save();
      for (let gx = 40; gx < W; gx += 76) {
        for (let row = 0; row < 4; row++) {
          const gy = 345 + row * 56;
          const r = 18;
          ctx.beginPath();
          ctx.moveTo(gx, gy - r); ctx.lineTo(gx + r, gy); ctx.lineTo(gx, gy + r); ctx.lineTo(gx - r, gy);
          ctx.closePath();
          if (row % 2 === 1) {
            ctx.fillStyle = "rgba(155, 12, 20, 0.55)";
            ctx.fill();
          } else {
            ctx.strokeStyle = "rgba(155, 12, 20, 0.65)";
            ctx.lineWidth = 2.5;
            ctx.stroke();
          }
        }
      }
      // Gold/cream corner curves
      ctx.strokeStyle = "rgba(255, 224, 178, 0.72)";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, 210); ctx.quadraticCurveTo(95, 420, 225, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 275); ctx.quadraticCurveTo(135, 420, 315, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W, 210); ctx.quadraticCurveTo(W - 95, 420, W - 225, H); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W, 275); ctx.quadraticCurveTo(W - 135, 420, W - 315, H); ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.font = "900 310px 'Montserrat', 'Arial Black', sans-serif";
      ctx.fillText("SOLD", W / 2, 388);
      ctx.textAlign = "left";
      return;
    }

    // Official Branded Bordered Rider (white / blue / green / darkGreen / red)
    const W = 1600, H = 720;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    const rColorMap = {
      white: { bg: "#ffffff", fg: "#0f172a" },
      blue: { bg: "#112041", fg: "#ffffff" },
      green: { bg: "#323a38", fg: "#ffffff" },
      darkGreen: { bg: "#0e241f", fg: "#ffffff" },
      red: { bg: "#c80000", fg: "#ffffff" }
    };
    const rc = rColorMap[state.riderColorway] || rColorMap.blue;
    ctx.fillStyle = rc.bg;
    ctx.fillRect(0, 0, W, H);

    const bx = 58, by = 195, bw = W - 116, bh = H - 245;
    ctx.strokeStyle = rc.fg;
    ctx.lineWidth = 6;
    ctx.strokeRect(bx, by, bw, bh);

    const mark = getTintedLogoMark(rc.fg) || getTintedLogo(rc.fg);
    if (mark) {
      const lh = 235;
      const lw = (mark.width / mark.height) * lh;
      const lx = (W - lw) / 2;
      const ly = 36;
      ctx.fillStyle = rc.bg;
      ctx.fillRect(lx - 14, by - 10, lw + 28, 20);
      ctx.drawImage(mark, lx, ly, lw, lh);
    }

    ctx.fillStyle = rc.fg;
    ctx.textAlign = "center";
    if (rPreset === "sold_over_asking" || (rPreset === "custom" && rHead.includes("OVER ASKING"))) {
      ctx.font = "italic 900 172px 'Montserrat', 'Arial Black', sans-serif";
      ctx.textAlign = "right";
      ctx.fillText("SOLD", W / 2 - 15, 515);
      ctx.textAlign = "left";
      ctx.font = "italic 900 72px 'Montserrat', 'Arial Black', sans-serif";
      ctx.fillText("OVER", W / 2 + 25, 435);
      ctx.fillText("ASKING", W / 2 + 125, 515);
    } else if (rPreset === "open_house" || (rPreset === "custom" && rSub)) {
      ctx.font = "italic 900 128px 'Montserrat', 'Arial Black', sans-serif";
      ctx.fillText(rPreset === "open_house" ? "OPEN HOUSE" : rHead, W / 2, 425);
      ctx.font = "700 66px 'Montserrat', 'Arial', sans-serif";
      ctx.fillText(rSub || "Sat & Sun 2-4PM", W / 2, 520);
    } else {
      const txt = rPreset === "coming_soon" ? "COMING SOON" : (rPreset === "sold_firm" ? "SOLD FIRM" : rHead);
      let fs = 148;
      ctx.font = `italic 900 ${fs}px 'Montserrat', 'Arial Black', sans-serif`;
      while (ctx.measureText(txt).width > bw - 120 && fs > 64) {
        fs -= 6;
        ctx.font = `italic 900 ${fs}px 'Montserrat', 'Arial Black', sans-serif`;
      }
      ctx.fillText(txt, W / 2, 475);
    }
    ctx.textAlign = "left";
    return;
  }

  if (type === "feather_flag" || type === "vvip_flag") {
    const W = 720, H = 2160;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    const isWhite = state.signColorway === "white";
    const bg = isWhite ? "#ffffff" : cw.primary;
    const fg = isWhite ? "#112041" : "#ffffff";
    const muted = isWhite ? "#64748b" : "#cbd5e1";
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 760);
    ctx.quadraticCurveTo(30, 80, W, 0);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fillStyle = bg;
    ctx.fill();
    if (isWhite) { ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 4; ctx.stroke(); }
    ctx.clip();

    ctx.fillStyle = fg;
    if (type === "vvip_flag") {
      ctx.textAlign = "right";
      ctx.font = "900 135px Impact, 'Arial Narrow', sans-serif";
      ctx.fillText("VVIP", W - 46, 225);
      ctx.fillText("SALES", W - 46, 360);
      ctx.fillText("EVENT", W - 46, 495);
      ctx.font = "700 84px 'Songti SC', 'Noto Serif SC', serif";
      ctx.fillText("楼花销售会", W - 46, 610);
      ctx.textAlign = "left";
    } else {
      ctx.textAlign = "right";
      ctx.font = "900 146px Impact, 'Arial Narrow', sans-serif";
      ctx.fillText("OPEN", W - 54, 345);
      ctx.fillText("HOUSE", W - 54, 490);
      ctx.textAlign = "left";
    }

    const chevY = type === "vvip_flag" ? 690 : 562;
    for (let i = 0; i < 6; i++) {
      const cx = 65 + i * 102;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, chevY - 58); ctx.lineTo(cx + 50, chevY - 58); ctx.lineTo(cx + 102, chevY);
      ctx.lineTo(cx + 50, chevY + 58); ctx.lineTo(cx, chevY + 58); ctx.lineTo(cx + 52, chevY);
      ctx.closePath();
      if (i === 0) {
        ctx.strokeStyle = isWhite ? "rgba(17,32,65,0.42)" : "rgba(255,255,255,0.45)";
        ctx.lineWidth = 2.5;
        ctx.stroke();
      } else {
        ctx.fillStyle = isWhite ? `rgba(17,32,65,${0.08 + i * 0.095})` : `rgba(255,255,255,${0.08 + i * 0.085})`;
        ctx.fill();
      }
      ctx.restore();
    }

    const infoY = type === "vvip_flag" ? 865 : 730;
    ctx.fillStyle = fg;
    ctx.textAlign = "right";
    ctx.font = "900 82px Impact, 'Arial Narrow', sans-serif";
    ctx.fillText(agent.name || "Kenny Liu", W - 44, infoY, W - 90);
    ctx.font = "800 28px Impact, 'Arial Narrow', sans-serif";
    ctx.fillText((agent.title || "SALES REPRESENTATIVE").toUpperCase(), W - 44, infoY + 46, W - 90);

    const phoneStr = agent.phone || "";
    ctx.font = "900 66px Impact, 'Arial Narrow', sans-serif";
    const phoneW = Math.min(ctx.measureText(phoneStr).width, 390);
    drawIcon(ctx, "phone", W - 44 - phoneW - 56, infoY + 86, 48, muted);
    ctx.fillText(phoneStr, W - 44, infoY + 135, 390);

    const emailStr = agent.email || "";
    ctx.font = "700 26px -apple-system, sans-serif";
    const emailW = Math.min(ctx.measureText(emailStr).width, 400);
    drawIcon(ctx, "email", W - 44 - emailW - 42, infoY + 180, 32, muted);
    ctx.fillText(emailStr, W - 44, infoY + 206, 400);
    ctx.textAlign = "left";

    const bandY = H - 280;
    const portY = infoY + 250;
    ctx.save();
    roundRectPath(ctx, 0, portY, 495, bandY - portY, { tl: 0, tr: 165, br: 0, bl: 0 });
    ctx.fillStyle = isWhite ? "#e2e8f0" : "rgba(148,163,184,0.34)";
    ctx.fill();
    ctx.clip();
    const avatar = await loadImage(agent.avatar_data || "");
    if (avatar) { drawCoverImage(ctx, avatar, 0, portY - 10, 495, bandY - portY + 10); }
    ctx.restore();

    const qrSize = 135, qrX = W - qrSize - 42, qrY = infoY + 245;
    ctx.fillStyle = "#ffffff"; ctx.fillRect(qrX - 6, qrY - 6, qrSize + 12, qrSize + 12);
    if (agent.qr_data) { const qImg = await loadImage(agent.qr_data); if (qImg) ctx.drawImage(qImg, qrX, qrY, qrSize, qrSize); }
    else drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", qrX, qrY, qrSize);

    ctx.fillStyle = isWhite ? "#112041" : "rgba(148,163,184,0.34)";
    ctx.fillRect(0, bandY, W, H - bandY);
    drawHalftoneWave(ctx, 0, bandY + 40, W, H - bandY - 40, "#ffffff", 0.14);
    const logo = getTintedLogo("#ffffff");
    if (logo) { const lh = 110, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, 32, bandY + 52, lw, lh); }
    drawIcon(ctx, "phone", 285, bandY + 44, 30, "#ffffff");
    drawIcon(ctx, "email", 285, bandY + 94, 30, "#ffffff");
    drawIcon(ctx, "pin", 285, bandY + 144, 30, "#ffffff");
    ctx.fillStyle = "#ffffff"; ctx.font = "700 26px -apple-system, sans-serif";
    ctx.fillText("(905) 531-3388", 328, bandY + 68);
    ctx.fillText(OFFICE.fax, 328, bandY + 118);
    ctx.font = "700 20px -apple-system, sans-serif";
    ctx.fillText("7100 WARDEN AVE #1A", 328, bandY + 162);
    ctx.fillText("MARKHAM, ON L3R 8B5", 328, bandY + 188);
    ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.font = "500 13px -apple-system, sans-serif";
    ctx.textAlign = "center"; ctx.fillText(OFFICE.disclaimer, W / 2, H - 18); ctx.textAlign = "left";
    ctx.restore();
    return;
  }

  if (type === "vvip_banner") {
    const W = 900, H = 2100;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    const isWhite = state.signColorway === "white";
    const bg = isWhite ? "#ffffff" : cw.primary;
    const fg = isWhite ? "#112041" : "#ffffff";
    const muted = isWhite ? "#64748b" : "#cbd5e1";
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = fg; ctx.textAlign = "center";
    ctx.font = "900 142px Impact, 'Arial Narrow', sans-serif";
    ctx.fillText("VVIP", W / 2, 185);
    ctx.fillText("SALES EVENT", W / 2, 330);
    ctx.font = "700 92px 'Songti SC', 'Noto Serif SC', serif";
    ctx.fillText("楼花销售会", W / 2, 455);
    ctx.textAlign = "left";

    for (let i = 0; i < 6; i++) {
      const cx = 65 + i * 130, cy = 555;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy - 72); ctx.lineTo(cx + 62, cy - 72); ctx.lineTo(cx + 126, cy);
      ctx.lineTo(cx + 62, cy + 72); ctx.lineTo(cx, cy + 72); ctx.lineTo(cx + 64, cy);
      ctx.closePath();
      if (i === 0) {
        ctx.strokeStyle = isWhite ? "rgba(17,32,65,0.42)" : "rgba(255,255,255,0.45)";
        ctx.lineWidth = 3;
        ctx.stroke();
      } else {
        ctx.fillStyle = isWhite ? `rgba(17,32,65,${0.08 + i * 0.095})` : `rgba(255,255,255,${0.08 + i * 0.085})`;
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.fillStyle = fg; ctx.textAlign = "right";
    ctx.font = "900 105px Impact, 'Arial Narrow', sans-serif";
    ctx.fillText(agent.name || "Kenny Liu", W - 46, 775, 580);
    ctx.font = "800 32px Impact, 'Arial Narrow', sans-serif";
    ctx.fillText((agent.title || "BROKER OF RECORD").toUpperCase(), W - 46, 828, 580);
    const bPhoneStr = agent.phone || "";
    ctx.font = "900 84px Impact, 'Arial Narrow', sans-serif";
    const bPhoneW = Math.min(ctx.measureText(bPhoneStr).width, 460);
    drawIcon(ctx, "phone", W - 46 - bPhoneW - 64, 868, 54, muted);
    ctx.fillText(bPhoneStr, W - 46, 922, 460);
    ctx.textAlign = "left";

    const bandY = H - 250;
    ctx.save();
    roundRectPath(ctx, 0, 1020, 505, bandY - 1020, { tl: 0, tr: 185, br: 0, bl: 0 });
    ctx.fillStyle = isWhite ? "#e2e8f0" : "rgba(148,163,184,0.34)";
    ctx.fill();
    ctx.clip();
    const avatar = await loadImage(agent.avatar_data || "");
    if (avatar) { drawCoverImage(ctx, avatar, 0, 1005, 505, bandY - 1005); }
    ctx.restore();

    const mx = 542;
    [{ icon: "email", val: agent.email }, { icon: "ig", val: agent.instagram }, { icon: "wechat", val: agent.wechat }]
      .filter(x => x.val).forEach((it, idx) => {
        const iy = 1235 + idx * 78;
        drawIcon(ctx, it.icon, mx, iy, 40, muted);
        ctx.fillStyle = fg; ctx.font = "700 28px Impact, 'Arial Narrow', sans-serif";
        ctx.fillText(it.val, mx + 52, iy + 32, W - mx - 70);
      });

    ctx.fillStyle = isWhite ? "#112041" : "rgba(148,163,184,0.34)";
    ctx.fillRect(0, bandY, W, H - bandY);
    drawHalftoneWave(ctx, 0, bandY + 35, W, H - bandY - 35, "#ffffff", 0.14);
    const logo = getTintedLogo("#ffffff");
    if (logo) { const lh = 105, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, 36, bandY + 52, lw, lh); }
    drawIcon(ctx, "phone", 310, bandY + 42, 32, "#ffffff");
    drawIcon(ctx, "email", 310, bandY + 92, 32, "#ffffff");
    drawIcon(ctx, "pin", 310, bandY + 142, 32, "#ffffff");
    ctx.fillStyle = "#ffffff"; ctx.font = "700 26px -apple-system, sans-serif";
    ctx.fillText("(905) 531-3388", 354, bandY + 66);
    ctx.fillText(OFFICE.fax, 354, bandY + 116);
    ctx.font = "700 21px -apple-system, sans-serif";
    ctx.fillText("7100 WARDEN AVE #1A", 354, bandY + 162);
    ctx.fillText("MARKHAM, Ontario L3R8B5", 354, bandY + 190);
    const qrSize = 148, qrX = W - qrSize - 38, qrY = bandY + 38;
    ctx.fillStyle = "#ffffff"; ctx.fillRect(qrX - 4, qrY - 4, qrSize + 8, qrSize + 8);
    if (agent.qr_data) { const qImg = await loadImage(agent.qr_data); if (qImg) ctx.drawImage(qImg, qrX, qrY, qrSize, qrSize); }
    else drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", qrX, qrY, qrSize);
    ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.font = "500 15px -apple-system, sans-serif";
    ctx.textAlign = "center"; ctx.fillText(OFFICE.disclaimer, W / 2, H - 16); ctx.textAlign = "left";
    return;
  }

  if (type === "vvip_sandwich") {
    const W = 1200, H = 1800;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    const isWhite = state.signColorway === "white";
    const bg = isWhite ? "#ffffff" : cw.primary;
    const fg = isWhite ? "#112041" : "#ffffff";
    const muted = isWhite ? "#64748b" : "#cbd5e1";
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = fg; ctx.textAlign = "center";
    ctx.font = "900 148px Impact, 'Arial Narrow', sans-serif";
    ctx.fillText("VVIP", W / 2, 185);
    ctx.fillText("SALES EVENT", W / 2, 335);
    ctx.font = "700 94px 'Songti SC', 'Noto Serif SC', serif";
    ctx.fillText("楼花销售会", W / 2, 465);
    ctx.textAlign = "left";

    for (let i = 0; i < 6; i++) {
      const cx = 125 + i * 160, cy = 565;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy - 84); ctx.lineTo(cx + 72, cy - 84); ctx.lineTo(cx + 148, cy);
      ctx.lineTo(cx + 72, cy + 84); ctx.lineTo(cx, cy + 84); ctx.lineTo(cx + 76, cy);
      ctx.closePath();
      if (i === 0) {
        ctx.strokeStyle = isWhite ? "rgba(17,32,65,0.42)" : "rgba(255,255,255,0.45)";
        ctx.lineWidth = 3;
        ctx.stroke();
      } else {
        ctx.fillStyle = isWhite ? `rgba(17,32,65,${0.08 + i * 0.095})` : `rgba(255,255,255,${0.08 + i * 0.085})`;
        ctx.fill();
      }
      ctx.restore();
    }

    const bandY = H - 300;
    ctx.save();
    roundRectPath(ctx, 0, 860, 470, bandY - 860, { tl: 0, tr: 195, br: 0, bl: 0 });
    ctx.fillStyle = isWhite ? "#e2e8f0" : "rgba(148,163,184,0.34)";
    ctx.fill();
    ctx.clip();
    const avatar = await loadImage(agent.avatar_data || "");
    if (avatar) { drawCoverImage(ctx, avatar, 0, 845, 470, bandY - 845); }
    ctx.restore();

    const rx = 515;
    ctx.fillStyle = fg;
    ctx.font = "900 112px Impact, 'Arial Narrow', sans-serif";
    ctx.fillText(agent.name || "Kenny Liu", rx, 780, 660);
    ctx.font = "800 34px Impact, 'Arial Narrow', sans-serif";
    ctx.fillText((agent.title || "BROKER OF RECORD").toUpperCase(), rx, 835, 660);
    drawIcon(ctx, "phone", rx, 892, 62, muted);
    ctx.font = "900 94px Impact, 'Arial Narrow', sans-serif";
    ctx.fillText(agent.phone || "", rx + 72, 958, 590);

    [{ icon: "email", val: agent.email }, { icon: "ig", val: agent.instagram }, { icon: "wechat", val: agent.wechat }]
      .filter(x => x.val).forEach((it, idx) => {
        const iy = 1095 + idx * 88;
        drawIcon(ctx, it.icon, rx + 110, iy, 46, muted);
        ctx.fillStyle = fg; ctx.font = "700 38px Impact, 'Arial Narrow', sans-serif";
        ctx.fillText(it.val, rx + 170, iy + 38, 490);
      });

    ctx.fillStyle = isWhite ? "#112041" : "rgba(148,163,184,0.34)";
    ctx.fillRect(0, bandY, W, H - bandY);
    drawHalftoneWave(ctx, 0, bandY + 40, W, H - bandY - 40, "#ffffff", 0.14);
    const logo = getTintedLogo("#ffffff");
    if (logo) { const lh = 135, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, 48, bandY + 54, lw, lh); }
    drawIcon(ctx, "phone", 400, bandY + 50, 38, "#ffffff");
    drawIcon(ctx, "email", 400, bandY + 106, 38, "#ffffff");
    drawIcon(ctx, "pin", 400, bandY + 162, 38, "#ffffff");
    ctx.fillStyle = "#ffffff"; ctx.font = "700 30px -apple-system, sans-serif";
    ctx.fillText("(905) 531-3388", 452, bandY + 78);
    ctx.fillText(OFFICE.fax, 452, bandY + 134);
    ctx.font = "700 24px -apple-system, sans-serif";
    ctx.fillText("7100 WARDEN AVE #1A", 452, bandY + 186);
    ctx.fillText("MARKHAM, Ontario L3R8B5", 452, bandY + 218);
    const qrSize = 180, qrX = W - qrSize - 46, qrY = bandY + 42;
    ctx.fillStyle = "#ffffff"; ctx.fillRect(qrX - 4, qrY - 4, qrSize + 8, qrSize + 8);
    if (agent.qr_data) { const qImg = await loadImage(agent.qr_data); if (qImg) ctx.drawImage(qImg, qrX, qrY, qrSize, qrSize); }
    else drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", qrX, qrY, qrSize);
    ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.font = "500 18px -apple-system, sans-serif";
    ctx.textAlign = "center"; ctx.fillText(OFFICE.disclaimer, W / 2, H - 20); ctx.textAlign = "left";
    return;
  }

  if (type === "remove_shoes") {
    const W = 900, H = 1800;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    const isWhite = state.signColorway === "white";
    const bg = isWhite ? "#ffffff" : cw.primary;
    const fg = isWhite ? "#112041" : "#ffffff";
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    const logo = getTintedLogo(fg);
    if (logo) { const lh = 165, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, (W - lw) / 2, 130, lw, lh); }

    ctx.strokeStyle = fg; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(205, 515); ctx.lineTo(80, 515); ctx.lineTo(80, 1580); ctx.lineTo(W - 80, 1580);
    ctx.lineTo(W - 80, 515); ctx.lineTo(W - 205, 515);
    ctx.stroke();

    ctx.save();
    ctx.fillStyle = isWhite ? "rgba(17,32,65,0.06)" : "rgba(255,255,255,0.08)";
    ctx.beginPath(); ctx.moveTo(0, 1340); ctx.quadraticCurveTo(260, 1490, 410, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
    ctx.restore();
    drawHalftoneWave(ctx, 0, 1520, W, 280, cw.secondary, 0.16);

    ctx.fillStyle = fg; ctx.textAlign = "center";
    ctx.font = "700 128px 'Georgia', 'Times New Roman', serif";
    ["PLEASE", "REMOVE", "YOUR", "SHOES"].forEach((word, i) => {
      ctx.fillText(word, W / 2, 765 + i * 200);
    });
    ctx.textAlign = "left";
    return;
  }

  if (type === "no_toilet") {
    const W = 1200, H = 1552;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    const isWhite = state.signColorway === "white";
    const bg = isWhite ? "#ffffff" : cw.primary;
    const fg = isWhite ? "#112041" : "#ffffff";
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    const logo = getTintedLogo(fg);
    if (logo) { const lh = 92, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, W - lw - 54, 48, lw, lh); }

    const cx = W / 2, cy = 675, cr = 460;
    ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    ctx.fillStyle = isWhite ? "#e2e8f0" : "rgba(255,255,255,0.16)";
    ctx.fill();

    ctx.save(); ctx.translate(cx, cy);
    ctx.fillStyle = isWhite ? "#112041" : "#ffffff";
    ctx.beginPath(); ctx.arc(0, -295, 70, 0, Math.PI * 2); ctx.fill();
    roundRectPath(ctx, -225, -135, 130, 320, 24); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-225, 65); ctx.lineTo(145, 65); ctx.quadraticCurveTo(145, 195, 25, 215);
    ctx.lineTo(0, 265); ctx.lineTo(-200, 265); ctx.lineTo(-225, 185); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = isWhite ? "#112041" : "#ffffff"; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.lineWidth = 42;
    ctx.beginPath(); ctx.moveTo(-12, -175); ctx.lineTo(-12, 18); ctx.lineTo(145, 18); ctx.lineTo(185, 220); ctx.stroke();
    ctx.lineWidth = 34;
    ctx.beginPath(); ctx.moveTo(-12, -135); ctx.lineTo(195, -5); ctx.stroke();
    ctx.strokeStyle = bg; ctx.lineWidth = 22;
    ctx.beginPath(); ctx.moveTo(-285, -285); ctx.lineTo(285, 225); ctx.stroke();
    ctx.restore();

    ctx.fillStyle = fg; ctx.textAlign = "center";
    ctx.font = "900 94px 'Montserrat', 'Arial Black', sans-serif";
    ctx.fillText("PLEASE DO NOT", W / 2, 1320);
    ctx.fillText("USE TOILET", W / 2, 1435);
    ctx.textAlign = "left";
    return;
  }

  if (type === "lights_on") {
    const W = 1200, H = 928;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H);
    const bg = state.signColorway === "white" ? "#112041" : cw.primary;
    roundRectPath(ctx, 28, 28, W - 56, H - 56, 72);
    ctx.fillStyle = bg; ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 92px 'Montserrat', 'Arial Black', sans-serif";
    ["PLEASE", "LEAVE", "LIGHTS", "ON"].forEach((w, i) => ctx.fillText(w, 125, 200 + i * 112));

    ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(295, 535); ctx.lineTo(665, 535); ctx.stroke();

    const bx = 845, by = 535;
    for (let r = 210; r >= 120; r -= 45) {
      ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.06)"; ctx.fill();
    }
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 5; ctx.lineCap = "round";
    for (let a = -125; a <= 125; a += 25) {
      const rad = (a * Math.PI) / 180;
      ctx.beginPath();
      ctx.moveTo(bx + Math.cos(rad) * 128, by + Math.sin(rad) * 128);
      ctx.lineTo(bx + Math.cos(rad) * 155, by + Math.sin(rad) * 155);
      ctx.stroke();
    }
    ctx.fillStyle = "#1e293b";
    roundRectPath(ctx, bx - 165, by - 36, 48, 72, 12); ctx.fill();
    ctx.fillStyle = "#facc15";
    ctx.beginPath(); ctx.arc(bx, by, 96, -Math.PI * 0.72, Math.PI * 0.72); ctx.lineTo(bx - 118, by + 44); ctx.lineTo(bx - 118, by - 44); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(bx + 4, by, 68, -Math.PI * 0.42, -Math.PI * 0.08); ctx.stroke();

    const logo = getTintedLogo("#ffffff");
    if (logo) { const lh = 90, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, 125, H - 185, lw, lh); }
    return;
  }

  if (type === "oh_signin") {
    const W = 1650, H = 1275;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H);

    const hdrBg = state.signColorway === "white" ? "#112041" : cw.primary;
    ctx.fillStyle = hdrBg; ctx.fillRect(0, 0, W, 245);

    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, W, 245); ctx.clip();
    ctx.strokeStyle = "rgba(255,255,255,0.11)";
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 24; i++) {
      ctx.beginPath();
      ctx.moveTo(580 + i * 26, 260);
      ctx.bezierCurveTo(850 + i * 18, 90, 1280 + i * 24, 210, W + 60, -10 + i * 14);
      ctx.stroke();
    }
    ctx.restore();

    const logo = getTintedLogo("#ffffff");
    if (logo) { const lh = 135, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, 76, 54, lw, lh); }

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(615, 76, 4, 94);

    ctx.font = "900 72px 'Montserrat', 'Arial Black', sans-serif";
    ctx.fillText("OPEN HOUSE", 705, 118);
    ctx.fillText("SIGN IN", 705, 198);

    const barGrad = ctx.createLinearGradient(0, 0, W, 0);
    barGrad.addColorStop(0, "#2f3d56");
    barGrad.addColorStop(0.82, "#4d5768");
    barGrad.addColorStop(1, "#e2e8f0");
    ctx.fillStyle = barGrad; ctx.fillRect(0, 245, W, 22);

    ctx.fillStyle = "#0f172a";
    ctx.font = "italic 700 40px -apple-system, sans-serif";
    ctx.fillText("Address:", 76, 336);
    ctx.fillText("Date:", 1090, 336);
    if (listing.address) {
      ctx.font = "600 32px -apple-system, sans-serif";
      ctx.fillText(listing.address, 268, 334, 720);
    }
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(256, 342); ctx.lineTo(990, 342); ctx.moveTo(1216, 342); ctx.lineTo(W - 76, 342); ctx.stroke();

    const tx = 76, ty = 382, tw = W - 152, headH = 74, rowH = 78, rows = 9;
    const cols = [0, 298, 596, 956, 1200, tw];
    const headers = ["FIRST NAME", "LAST NAME", "EMAIL", "PHONE", "WITH AGENT?"];

    ctx.fillStyle = "#4d5768"; ctx.fillRect(tx, ty, tw, headH);
    for (let r = 0; r < rows; r++) {
      const ry = ty + headH + r * rowH;
      ctx.fillStyle = r % 2 === 1 ? "#d5d8de" : "#ffffff";
      ctx.fillRect(tx, ry, tw, rowH);
    }

    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.2;
    ctx.strokeRect(tx, ty, tw, headH + rows * rowH);
    for (let c = 1; c < cols.length - 1; c++) {
      ctx.beginPath(); ctx.moveTo(tx + cols[c], ty); ctx.lineTo(tx + cols[c], ty + headH + rows * rowH); ctx.stroke();
    }

    ctx.fillStyle = "#ffffff"; ctx.font = "900 28px 'Montserrat', 'Arial Black', sans-serif"; ctx.textAlign = "center";
    headers.forEach((h, i) => ctx.fillText(h, tx + (cols[i] + cols[i + 1]) / 2, ty + 47));
    ctx.textAlign = "left";

    for (let r = 0; r < rows; r++) {
      const ry = ty + headH + r * rowH;
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(tx, ry); ctx.lineTo(tx + tw, ry); ctx.stroke();
      const ax = tx + cols[4];
      ctx.lineWidth = 2.2;
      ctx.strokeRect(ax + 30, ry + 20, 38, 38);
      ctx.strokeRect(ax + 168, ry + 20, 38, 38);
      ctx.font = "700 22px -apple-system, sans-serif"; ctx.fillStyle = "#0f172a";
      ctx.fillText("YES", ax + 84, ry + 47);
      ctx.fillText("NO", ax + 222, ry + 47);
    }
    return;
  }

  if (type === "door_hanger") {
    const isFront = (state.doorHangerSide || "front") === "front";
    const W = 750, H = 1800;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    const bandBg = state.signColorway === "white" ? "#112041" : cw.primary;
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 635);
    ctx.quadraticCurveTo(W / 2, 815, 0, 635);
    ctx.closePath();
    ctx.fillStyle = bandBg;
    ctx.fill();
    ctx.clip();

    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.beginPath(); ctx.arc(40, 150, 420, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#525252";
    ctx.beginPath(); ctx.arc(W / 2, 290, 148, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.18)"; ctx.lineWidth = 4; ctx.stroke();

    const logoTop = getTintedLogo("#ffffff");
    if (logoTop) { const lh = 104, lw = (logoTop.width / logoTop.height) * lh; ctx.drawImage(logoTop, (W - lw) / 2, 515, lw, lh); }
    ctx.restore();

    const drawDoubleLinesAmp = (cy) => {
      ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(125, cy - 10); ctx.lineTo(325, cy - 10);
      ctx.moveTo(125, cy + 8); ctx.lineTo(325, cy + 8);
      ctx.moveTo(425, cy - 10); ctx.lineTo(625, cy - 10);
      ctx.moveTo(425, cy + 8); ctx.lineTo(625, cy + 8);
      ctx.stroke();
      ctx.fillStyle = "#1e293b"; ctx.textAlign = "center";
      ctx.font = "900 54px Impact, 'Arial Narrow', sans-serif";
      ctx.fillText("&", W / 2, cy + 18);
    };

    ctx.fillStyle = "#1e293b"; ctx.textAlign = "center";
    if (isFront) {
      ctx.font = "italic 900 94px 'Montserrat', 'Arial Black', sans-serif";
      ctx.fillText("PLEASE", W / 2, 920);
      ctx.font = "900 165px Impact, 'Arial Narrow', sans-serif";
      ctx.fillText("COME IN!", W / 2, 1082);
      drawDoubleLinesAmp(1132);
      ctx.font = "900 84px 'Montserrat', 'Arial Black', sans-serif";
      ctx.fillText("ENJOY THE", W / 2, 1245);
      ctx.font = "900 128px Impact, 'Arial Narrow', sans-serif";
      ctx.fillText("OPEN HOUSE", W / 2, 1380);
    } else {
      ctx.font = "900 128px Impact, 'Arial Narrow', sans-serif";
      ctx.fillText("OPEN HOUSE", W / 2, 935);
      ctx.font = "900 82px 'Montserrat', 'Arial Black', sans-serif";
      ctx.fillText("IN PROGRESS", W / 2, 1042);
      drawDoubleLinesAmp(1115);
      ctx.font = "900 72px 'Montserrat', 'Arial Black', sans-serif";
      ctx.fillText("PLEASE COME", W / 2, 1230);
      ctx.font = "900 148px Impact, 'Arial Narrow', sans-serif";
      ctx.fillText("RIGHT IN!", W / 2, 1378);
    }
    ctx.textAlign = "left";

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 1565);
    ctx.quadraticCurveTo(W / 2, 1385, W, 1565);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
    ctx.fillStyle = bandBg; ctx.fill();
    ctx.clip();
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.beginPath(); ctx.arc(W - 80, H - 10, 340, 0, Math.PI * 2); ctx.fill();

    const logoBot = getTintedLogo("#ffffff");
    if (logoBot) { const lh = 132, lw = (logoBot.width / logoBot.height) * lh; ctx.drawImage(logoBot, 76, 1575, lw, lh); }
    ctx.fillStyle = "#ffffff";
    ctx.font = "600 32px -apple-system, sans-serif";
    ctx.fillText("Avision Home Realty Inc.", 268, 1575);
    ctx.fillText("Tel: 905-531-3388", 268, 1625);
    ctx.fillText("1A-7100 Warden Ave", 268, 1675);
    ctx.fillText("Markham, ON L3R 8B5", 268, 1725);
    ctx.restore();
    return;
  }

  if (type === "presentation_folder") {
    const W = 2400, H = 1600;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    const halfW = W / 2;

    // Respect official colorways (default Navy Blue)
    const darkBase = state.signColorway === "darkGreen" ? "#0b241c" : (state.signColorway === "green" ? "#1e2e2a" : "#0a152e");
    const darkMid = state.signColorway === "darkGreen" ? "#12382b" : (state.signColorway === "green" ? "#2c403b" : "#162a4f");
    const darkLight = state.signColorway === "darkGreen" ? "#265947" : (state.signColorway === "green" ? "#47615a" : "#344c75");

    // === LEFT PANEL: BACK COVER (0 .. 1200) ===
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, halfW, H);
    ctx.clip();

    const backGrad = ctx.createLinearGradient(0, 0, halfW, H);
    backGrad.addColorStop(0, darkMid);
    backGrad.addColorStop(0.55, darkBase);
    backGrad.addColorStop(1, darkMid);
    ctx.fillStyle = backGrad;
    ctx.fillRect(0, 0, halfW, H);

    // Soft metallic radial highlights on back cover
    const glowTopRight = ctx.createRadialGradient(halfW * 0.92, H * 0.06, 20, halfW * 0.92, H * 0.06, 520);
    glowTopRight.addColorStop(0, "rgba(255,255,255,0.22)");
    glowTopRight.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glowTopRight;
    ctx.fillRect(0, 0, halfW, H);

    const glowCenter = ctx.createRadialGradient(halfW * 0.44, H * 0.44, 10, halfW * 0.44, H * 0.44, 340);
    glowCenter.addColorStop(0, "rgba(255,255,255,0.16)");
    glowCenter.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = glowCenter;
    ctx.fillRect(0, 0, halfW, H);

    // Flowing contour wave mesh in lower half of back cover
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.11)";
    ctx.lineWidth = 1.35;
    for (let i = 0; i < 20; i++) {
      const t = i / 19;
      ctx.beginPath();
      const y0 = 1020 + t * 230;
      const y1 = 1360 - t * 180;
      const y2 = 1060 + t * 340;
      const y3 = 1480 - t * 220;
      ctx.moveTo(-20, y0);
      ctx.bezierCurveTo(340 + t * 60, y1, 760 - t * 80, y2, halfW + 20, y3);
      ctx.stroke();
    }
    ctx.restore();

    // Centered white Avision Home horizontal logo on back cover
    const logoBack = getTintedLogo("#ffffff");
    if (logoBack) {
      const lh = 138;
      const lw = (logoBack.width / logoBack.height) * lh;
      const textStartX = halfW * 0.46;
      const iconX = textStartX - lw - 28;
      ctx.drawImage(logoBack, iconX, 650, lw, lh);
      ctx.fillStyle = "#ffffff";
      ctx.font = "400 48px 'Montserrat', -apple-system, sans-serif";
      ctx.fillText("A V I S I O N", textStartX, 706);
      ctx.font = "400 34px 'Montserrat', -apple-system, sans-serif";
      ctx.fillText("H O M E", textStartX + 2, 766);
    }

    // Bottom-left brokerage address on back cover
    ctx.fillStyle = "rgba(255,255,255,0.84)";
    ctx.font = "500 18px -apple-system, sans-serif";
    ctx.fillText("AVISION HOME REALTY INC. Brokerage", 136, 1465);
    ctx.fillText("1A-7100 Warden Ave, Markham, ON L3R 8B5", 136, 1495);
    ctx.restore();

    // === RIGHT PANEL: FRONT COVER (1200 .. 2400) ===
    ctx.save();
    ctx.beginPath();
    ctx.rect(halfW, 0, halfW, H);
    ctx.clip();

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(halfW, 0, halfW, H);

    // Top-left slate-navy angled wash behind photo diamond
    const topLeftWash = ctx.createLinearGradient(halfW, 0, halfW + 460, 460);
    topLeftWash.addColorStop(0, darkLight);
    topLeftWash.addColorStop(1, darkMid);
    ctx.fillStyle = topLeftWash;
    ctx.beginPath();
    ctx.moveTo(halfW, 0);
    ctx.lineTo(halfW + 460, 0);
    ctx.lineTo(halfW, 460);
    ctx.closePath();
    ctx.fill();

    // Top-right dark navy rounded diamond with stacked white Avision Home logo
    ctx.save();
    ctx.translate(W - 135, 110);
    ctx.rotate(Math.PI / 4);
    roundRectPath(ctx, -340, -340, 680, 680, 44);
    const trGrad = ctx.createLinearGradient(-300, -300, 300, 300);
    trGrad.addColorStop(0, darkMid);
    trGrad.addColorStop(0.5, darkBase);
    trGrad.addColorStop(1, "#070e20");
    ctx.fillStyle = trGrad;
    ctx.fill();
    ctx.restore();

    // Stacked white logo in top-right corner
    const logoTR = getTintedLogo("#ffffff");
    if (logoTR) {
      const lh = 96;
      const lw = (logoTR.width / logoTR.height) * lh;
      const lx = W - 210 - lw / 2;
      ctx.drawImage(logoTR, lx, 86, lw, lh);
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.font = "500 20px 'Montserrat', -apple-system, sans-serif";
      ctx.fillText("A V I S I O N", W - 210, 212);
      ctx.font = "500 13px 'Montserrat', -apple-system, sans-serif";
      ctx.fillText("H O M E", W - 210, 234);
      ctx.textAlign = "left";
    }

    // Secondary tilted metallic-bordered dark diamond peeking behind right side
    ctx.save();
    ctx.translate(halfW + 520, 680);
    ctx.rotate(Math.PI / 4);
    roundRectPath(ctx, -320, -320, 640, 640, 42);
    const secGrad = ctx.createLinearGradient(-320, -320, 320, 320);
    secGrad.addColorStop(0, "#64748b");
    secGrad.addColorStop(0.35, darkMid);
    secGrad.addColorStop(1, darkBase);
    ctx.fillStyle = secGrad;
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();

    // Main Photo Diamond (Toronto CN Tower flanked by dark glass skyscrapers)
    const dCx = halfW + 305, dCy = 685, dSize = 720;
    ctx.save();
    ctx.translate(dCx, dCy);
    ctx.rotate(Math.PI / 4);
    roundRectPath(ctx, -dSize / 2, -dSize / 2, dSize, dSize, 42);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 28;
    ctx.stroke();
    ctx.clip();

    // Un-rotate and draw the real official CN Tower & glass skyscrapers photograph
    ctx.rotate(-Math.PI / 4);
    const span = dSize * 0.72;
    const cnImg = await loadImage("cn_tower_official.jpg");
    if (cnImg) {
      drawCoverImage(ctx, cnImg, -span, -span, span * 2, span * 2);
    } else {
      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(-span, -span, span * 2, span * 2);
    }
    ctx.restore();

    // === BOTTOM-RIGHT BRANDING PILL & CONTACT GRID ===
    const pillX = halfW + 422, pillY = 1270, pillW = W - pillX, pillH = 74;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pillX + 18, pillY);
    ctx.lineTo(W, pillY);
    ctx.lineTo(W, pillY + pillH);
    ctx.lineTo(pillX + 18, pillY + pillH);
    ctx.quadraticCurveTo(pillX, pillY + pillH, pillX, pillY + pillH - 18);
    ctx.lineTo(pillX, pillY + 18);
    ctx.quadraticCurveTo(pillX, pillY, pillX + 18, pillY);
    ctx.closePath();
    const pillGrad = ctx.createLinearGradient(pillX, 0, W, 0);
    pillGrad.addColorStop(0, darkBase);
    pillGrad.addColorStop(0.75, darkMid);
    pillGrad.addColorStop(0.93, "#64748b");
    pillGrad.addColorStop(1, "#e2e8f0");
    ctx.fillStyle = pillGrad;
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = "#ffffff";
    ctx.font = "400 46px Georgia, 'Times New Roman', serif";
    ctx.fillText("A V I S I O N   H O M E", pillX + 42, pillY + 53);

    // Thin divider rule below pill
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pillX, pillY + pillH + 16);
    ctx.lineTo(W, pillY + pillH + 16);
    ctx.stroke();

    // 2x2 Contact Grid
    const cY1 = 1412, cY2 = 1478;
    const cCol1 = pillX + 38, cCol2 = pillX + 365;
    const iconCol = "#1e293b";
    ctx.fillStyle = "#1e293b";
    ctx.font = "700 22px -apple-system, sans-serif";

    drawIcon(ctx, "phone", cCol1, cY1 - 22, 28, iconCol);
    ctx.fillText("905-531-3388", cCol1 + 44, cY1);

    drawIcon(ctx, "globe", cCol2, cY1 - 22, 28, iconCol);
    ctx.fillText("www.avisionhome.com", cCol2 + 44, cY1);

    drawIcon(ctx, "ig", cCol1, cY2 - 22, 28, iconCol);
    ctx.fillText("Avision Home", cCol1 + 44, cY2);

    drawIcon(ctx, "wechat", cCol2, cY2 - 22, 28, iconCol);
    ctx.fillText("Avision Home", cCol2 + 44, cY2);

    ctx.restore();
    return;
  }

  const isSquare = type === "for_sale_square", isLawn = type === "oh_lawn";
  const W = isLawn ? 1600 : 1200;
  const H = isSquare ? 1200 : (isLawn ? 1200 : (type === "oh_a_frame" ? 1800 : 1600));
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");

  const topDark = (state.signColorway === "green" || state.signColorway === "darkGreen") ? cw.primary : "#ffffff";
  const isDarkTop = topDark !== "#ffffff";
  ctx.fillStyle = topDark; ctx.fillRect(0, 0, W, H);
  const headColor = isDarkTop ? "#ffffff" : "#112041";
  const bodyColor = isDarkTop ? "#ffffff" : "#323232";
  const mutedColor = isDarkTop ? "#cbd5e1" : "#64748b";

  ctx.fillStyle = headColor;
  if (type === "oh_a_frame" || type === "oh_lawn") {
    const ohFont = isLawn ? 155 : 175;
    const ohY1 = isLawn ? 175 : 210;
    const ohY2 = isLawn ? 325 : 385;
    ctx.font = `900 ${ohFont}px Impact, 'Arial Narrow', sans-serif`;
    ctx.fillText("OPEN", 68, ohY1); ctx.fillText("HOUSE", 68, ohY2);
    const dir = state.ohDirection === "left" ? -1 : 1;
    for (let i = 0; i < 3; i++) {
      const cx = (isLawn ? 640 : 620) + i * 160, cy = isLawn ? 205 : 225;
      ctx.save(); ctx.fillStyle = isDarkTop ? "rgba(255,255,255,0.28)" : `rgba(17, 32, 65, ${0.15 + i * 0.12})`;
      ctx.beginPath();
      if (dir === 1) { ctx.moveTo(cx, cy - 110); ctx.lineTo(cx + 85, cy - 110); ctx.lineTo(cx + 175, cy); ctx.lineTo(cx + 85, cy + 110); ctx.lineTo(cx, cy + 110); ctx.lineTo(cx + 90, cy); }
      else { ctx.moveTo(cx + 175, cy - 110); ctx.lineTo(cx + 90, cy - 110); ctx.lineTo(cx, cy); ctx.lineTo(cx + 90, cy + 110); ctx.lineTo(cx + 175, cy + 110); ctx.lineTo(cx + 85, cy); }
      ctx.closePath(); ctx.fill(); ctx.restore();
    }
    if (listing.open_house_time) { ctx.font = "700 32px -apple-system, sans-serif"; ctx.fillText(listing.open_house_time, 68, isLawn ? 385 : 445); }
  } else {
    ctx.font = `900 ${isSquare ? 265 : 295}px Impact, 'Arial Narrow', sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText((state.signHeadline || "FOR SALE").toUpperCase(), W / 2, isSquare ? 248 : 295, W - 120);
    ctx.textAlign = "left";
  }

  const bandY = H - (isSquare ? 260 : 310);
  const midY = type === "oh_a_frame" ? 470 : (isLawn ? 430 : (isSquare ? 295 : 355));
  const avRight = isSquare ? 450 : (isLawn ? 460 : 480);

  ctx.save();
  roundRectPath(ctx, 0, midY + (isLawn ? 25 : 45), avRight, bandY - (midY + (isLawn ? 25 : 45)), { tl: 0, tr: isSquare ? 225 : (isLawn ? 210 : 250), br: 0, bl: 0 });
  ctx.fillStyle = isDarkTop ? "rgba(255,255,255,0.14)" : "#7c8798";
  ctx.fill();
  ctx.restore();

  const avatar = await loadImage(agent.avatar_data || "");
  if (avatar) {
    ctx.save();
    roundRectPath(ctx, 0, midY, avRight, bandY - midY, { tl: 0, tr: isSquare ? 225 : (isLawn ? 210 : 250), br: 0, bl: 0 });
    ctx.clip();
    drawCoverImage(ctx, avatar, 0, midY, avRight, bandY - midY);
    ctx.restore();
  }

  const rx = isLawn ? 620 : (isSquare ? 510 : 540);
  const maxRW = W - rx - 48;
  ctx.fillStyle = bodyColor;
  ctx.font = `900 ${isSquare ? 124 : (isLawn ? 114 : 134)}px Impact, 'Arial Narrow', sans-serif`;
  ctx.fillText(agent.name || "Kenny Liu", rx, midY + (isLawn ? 115 : 135), maxRW);
  ctx.font = "800 36px Impact, 'Arial Narrow', sans-serif";
  ctx.fillText(agent.title || "Sales Representative", rx, midY + (isLawn ? 165 : 188), maxRW);

  const phoneY = midY + (isSquare ? 315 : (isLawn ? 280 : 335));
  drawIcon(ctx, "phone", rx, phoneY - 64, 62, mutedColor);
  ctx.font = `900 ${isSquare ? 94 : (isLawn ? 92 : 104)}px Impact, 'Arial Narrow', sans-serif`;
  ctx.fillText(agent.phone || "", rx + 70, phoneY, maxRW - 70);

  const contactItems = (isSquare || isLawn)
    ? [{ icon: "email", val: agent.email }].filter(x => x.val)
    : [{ icon: "email", val: agent.email }, { icon: "ig", val: agent.instagram }, { icon: "wechat", val: agent.wechat }].filter(x => x.val);
  contactItems.forEach((c, idx) => {
    const cy = phoneY + (isLawn ? 76 : 86) + idx * 72;
    if (cy + 36 > bandY - 18) return;
    drawIcon(ctx, c.icon, rx + 70, cy - 32, 42, mutedColor);
    ctx.fillStyle = bodyColor; ctx.font = "700 38px Impact, 'Arial Narrow', sans-serif";
    ctx.fillText(c.val, rx + 124, cy + 4, maxRW - 124);
  });

  const bandBg = isDarkTop ? "rgba(148,163,184,0.34)" : "#112041";
  ctx.fillStyle = bandBg; ctx.fillRect(0, bandY, W, H - bandY);
  drawHalftoneWave(ctx, 0, bandY + 40, W, H - bandY - 40, cw.secondary, 0.22);

  const logo = getTintedLogo("#ffffff");
  if (logo) { const lh = isSquare ? 122 : 135, lw = (logo.width / logo.height) * lh; ctx.drawImage(logo, 54, bandY + 54, lw, lh); }

  const ox = isLawn ? 540 : (isSquare ? 445 : 445);
  drawIcon(ctx, "phone", ox, bandY + 34, 36, "#ffffff");
  drawIcon(ctx, "email", ox, bandY + 88, 36, "#ffffff");
  drawIcon(ctx, "pin", ox, bandY + 144, 36, "#ffffff");
  ctx.fillStyle = "#ffffff"; ctx.font = "700 28px -apple-system, sans-serif";
  ctx.fillText("(905) 531-3388", ox + 52, bandY + 62);
  ctx.fillText(OFFICE.fax, ox + 52, bandY + 116);
  ctx.font = "700 24px -apple-system, sans-serif";
  ctx.fillText("7100 WARDEN AVE #1A", ox + 52, bandY + 168);
  ctx.fillText("MARKHAM, Ontario L3R8B5", ox + 52, bandY + 198);

  const qrSize = isSquare ? 155 : 180, qrX = W - qrSize - 46, qrY = bandY + 36;
  ctx.fillStyle = "#ffffff"; ctx.fillRect(qrX - 6, qrY - 6, qrSize + 12, qrSize + 12);
  if (agent.qr_data) {
    const qImg = await loadImage(agent.qr_data);
    if (qImg) ctx.drawImage(qImg, qrX, qrY, qrSize, qrSize);
    else drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", qrX, qrY, qrSize);
  } else {
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", qrX, qrY, qrSize);
  }
  ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.font = "500 18px -apple-system, sans-serif";
  ctx.textAlign = "center"; ctx.fillText(OFFICE.disclaimer, W / 2, H - 16); ctx.textAlign = "left";
}

// =====================================================================
// ACTIONS, SHORTCUTS & STORAGE
// =====================================================================
window.switchMainTab = function (t) { state.mainTab = t; renderApp(); };
window.switchMktGroup = function (gid) {
  state.mktGroup = gid;
  const g = MKT_GROUPS.find(x => x.id === gid);
  if (g && !g.items.some(i => i.id === state.mktSub)) state.mktSub = g.items[0].id;
  renderApp();
};
window.switchMktSub = function (sid) {
  state.mktSub = sid;
  for (const g of MKT_GROUPS) {
    if (g.items.some(i => i.id === sid)) { state.mktGroup = g.id; break; }
  }
  renderApp();
};

function mapListingStatusToSocialType(status) {
  const s = String(status || "").toUpperCase();
  if (s.includes("COMING") || s.includes("即将")) return "coming_soon";
  if (s.includes("OPEN HOUSE") || s.includes("看房")) return "open_house";
  if (s.includes("LEASED") || s.includes("已租")) return "leased";
  if (s.includes("LEASE") || s.includes("RENT") || s.includes("租")) return "for_lease";
  if (s.includes("SOLD OVER") || s.includes("超叫价")) return "sold_over";
  if (s.includes("SOLD") || s.includes("已售")) return "sold";
  if (s.includes("SALE") || s.includes("售")) return "for_sale";
  return "just_listed";
}

window.selectSocialListing = function (listingId) {
  state.selectedListingId = Number(listingId);
  state.socialPhotoIndex = 0;
  const l = getCurrentListing();
  const mappedType = mapListingStatusToSocialType(l && l.status);
  state.socialType = mappedType;
  const curTpl = SOCIAL_TEMPLATES.find(t => t.id === state.socialTemplate);
  if (curTpl && curTpl.fixedType && curTpl.fixedType !== mappedType) {
    const matchedFixed = SOCIAL_TEMPLATES.find(t => t.fixedType === mappedType);
    state.socialTemplate = matchedFixed ? matchedFixed.id : "gradient_panel";
  }
  renderApp();
};

window.selectSocialType = function (typeId) {
  state.socialType = typeId;
  const curTpl = SOCIAL_TEMPLATES.find(t => t.id === state.socialTemplate);
  if (curTpl && curTpl.fixedType && curTpl.fixedType !== typeId) {
    const matchedFixed = SOCIAL_TEMPLATES.find(t => t.fixedType === typeId);
    const nextTplId = matchedFixed ? matchedFixed.id : "gradient_panel";
    state.socialTemplate = nextTplId;
    const nextTpl = SOCIAL_TEMPLATES.find(t => t.id === nextTplId);
    toast(`当前为固定状态模板，已自动切换为「${nextTpl ? nextTpl.name : "渐变面板"}」`);
  }
  renderApp();
};

window.selectSocialTemplate = function (tplId) {
  state.socialTemplate = tplId;
  const tpl = SOCIAL_TEMPLATES.find(t => t.id === tplId);
  if (tpl && tpl.fixedType) {
    state.socialType = tpl.fixedType;
    const pt = SOCIAL_POST_TYPES.find(p => p.id === tpl.fixedType);
    toast(`「${tpl.name}」为固定状态模板，已同步状态为 ${pt ? pt.label : tpl.fixedType}`);
  }
  renderApp();
};

window.quickLaunch = function (listingId, targetSub) {
  state.selectedListingId = Number(listingId);
  const l = getCurrentListing();
  if (l && l.agent_id && state.agents.some(a => a.id === l.agent_id)) {
    state.selectedAgentId = l.agent_id;
  }
  if (targetSub === "signs") {
    state.signHeadline = (l.status || "FOR SALE").toUpperCase();
  }
  if (targetSub === "posters") {
    const mappedType = mapListingStatusToSocialType(l && l.status);
    state.socialType = mappedType;
    const curTpl = SOCIAL_TEMPLATES.find(t => t.id === state.socialTemplate);
    if (curTpl && curTpl.fixedType && curTpl.fixedType !== mappedType) {
      const matchedFixed = SOCIAL_TEMPLATES.find(t => t.fixedType === mappedType);
      state.socialTemplate = matchedFixed ? matchedFixed.id : "gradient_panel";
    }
  }
  state.mainTab = "marketing";
  window.switchMktSub(targetSub);
  toast(`已载入「${l.address}」（经纪：${getCurrentAgent().name}）`);
};

window.switchActiveAgent = function (agentId) {
  state.selectedAgentId = Number(agentId);
  const a = getCurrentAgent();
  toast(`已切换当前出图经纪为：${a.name} (${a.title})`);
  renderApp();
};

window.deleteAgentProfile = function (agentId) {
  if (state.agents.length <= 1) return toast("至少保留一位经纪人档案");
  state.agents = state.agents.filter(a => a.id !== Number(agentId));
  saveStore(STORAGE_AGENTS_KEY, state.agents);
  if (state.selectedAgentId === Number(agentId)) state.selectedAgentId = state.agents[0].id;
  toast("已删除该经纪人档案");
  renderApp();
};

window.clearAgentFormForNew = function () {
  ["aName", "aTitle", "aPhone", "aEmail", "aIg", "aWechat"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = id === "aTitle" ? "SALES REPRESENTATIVE" : "";
  });
  const qr = document.getElementById("aQrUrl");
  if (qr) qr.value = "https://www.avisionhome.com";
  toast("已清空表单，请填写新经纪资料后点「➕ 另存为新经纪人」");
};

window.changeListingStatus = function (listingId, newStatus) {
  state.listings = state.listings.map(l => {
    if (l.id === Number(listingId)) {
      const dealType = String(newStatus || "").toUpperCase().includes("LEASE") ? "lease" : "sale";
      return { ...l, status: newStatus, deal_type: dealType };
    }
    return l;
  });
  saveStore(STORAGE_LISTINGS_KEY, state.listings);
  toast(`状态已更新为：${newStatus}`);
  renderApp();
};

window.changeListingAgent = function (listingId, agentId) {
  const nextId = agentId ? Number(agentId) : null;
  const ag = nextId ? state.agents.find(a => a.id === nextId) : null;
  state.listings = state.listings.map(l => {
    if (l.id === Number(listingId)) {
      return { ...l, agent_id: nextId };
    }
    return l;
  });
  saveStore(STORAGE_LISTINGS_KEY, state.listings);
  toast(ag ? `代理经纪已指派为：${ag.name}` : "已设为待指派（公司挂牌）");
  renderApp();
};

window.openListingModal = function (id) {
  state.editingListingId = id ? Number(id) : null;
  state.showListingModal = true;
  renderApp();
};
window.closeListingModal = function () { state.showListingModal = false; renderApp(); };

function parseMlsPrefixInfo(mls) {
  const code = (mls || "").trim().toUpperCase();
  let city = "大多伦多 GTA";
  if (code.startsWith("C") || code.startsWith("W")) city = "多伦多 Toronto";
  else if (code.startsWith("E")) city = "多伦多东区 / 士嘉堡";
  else if (code.startsWith("N")) city = "约克区 Markham / Richmond Hill";
  return { code, city };
}

window.lookupMlsAndFill = function (rawMls) {
  const code = (rawMls || (document.getElementById("mQuickMls") && document.getElementById("mQuickMls").value) || "").trim().toUpperCase();
  if (!code) return toast("请先输入 MLS# 编号，例如 C14250870");
  const known = KNOWN_MLS_DB[code];
  const mlsEl = document.getElementById("mMls");
  if (mlsEl) mlsEl.value = code;
  if (known) {
    if (document.getElementById("mAddr")) document.getElementById("mAddr").value = known.address;
    if (document.getElementById("mCity")) document.getElementById("mCity").value = known.city;
    if (document.getElementById("mPrice")) document.getElementById("mPrice").value = known.price;
    if (document.getElementById("mStatus")) document.getElementById("mStatus").value = known.status;
    if (document.getElementById("mBeds")) document.getElementById("mBeds").value = known.beds;
    if (document.getElementById("mBaths")) document.getElementById("mBaths").value = known.baths;
    if (document.getElementById("mPark")) document.getElementById("mPark").value = known.parking;
    if (document.getElementById("mOh")) document.getElementById("mOh").value = known.open_house_time || "";
    if (document.getElementById("mHigh")) document.getElementById("mHigh").value = known.highlights || "";
    toast(`已从公司 MLS 库自动填充 ${code}（${known.address}）！`);
  } else {
    const info = parseMlsPrefixInfo(code);
    if (document.getElementById("mCity") && !document.getElementById("mCity").value) {
      document.getElementById("mCity").value = info.city;
    }
    if (document.getElementById("mAddr") && !document.getElementById("mAddr").value) {
      document.getElementById("mAddr").value = `MLS# ${code} 待补全地址`;
    }
    toast(`已填入 MLS# ${code}（已按前缀识别区域，可直接点「仅凭 MLS# 建立」或粘贴挂牌文本解析）`);
  }
};

window.parseMlsPastedText = function () {
  const rawEl = document.getElementById("mPasteRaw");
  const text = (rawEl ? rawEl.value : "").trim();
  if (!text) return toast("请先粘贴 MLS / 挂牌页面复制的房源文字");

  const mlsMatch = text.match(/\b([CNEW]\d{7,8}|[A-Z]\d{7,8})\b/i);
  const priceMatch = text.match(/\$\s?[\d,]+(?:\s?\/\s?mo(?:nth)?)?/i);
  const bedMatch = text.match(/(\d+(?:\+\d+)?)\s*(?:Bed(?:room)?s?|卧|房)/i);
  const bathMatch = text.match(/(\d+)\s*(?:Bath(?:room)?s?|卫|浴)/i);
  const parkMatch = text.match(/(\d+)\s*(?:Parking|Garage|车位)/i);
  const firstLine = text.split(/\n|\|/)[0].trim();

  if (mlsMatch && document.getElementById("mMls")) document.getElementById("mMls").value = mlsMatch[1].toUpperCase();
  if (priceMatch && document.getElementById("mPrice")) {
    const p = priceMatch[0].replace(/\s+/g, "");
    document.getElementById("mPrice").value = p;
    if (p.toLowerCase().includes("/mo") && document.getElementById("mStatus")) {
      document.getElementById("mStatus").value = "FOR LEASE";
    }
  }
  if (bedMatch && document.getElementById("mBeds")) document.getElementById("mBeds").value = bedMatch[1];
  if (bathMatch && document.getElementById("mBaths")) document.getElementById("mBaths").value = bathMatch[1];
  if (parkMatch && document.getElementById("mPark")) document.getElementById("mPark").value = parkMatch[1];
  if (firstLine && firstLine.length < 80 && document.getElementById("mAddr")) {
    document.getElementById("mAddr").value = firstLine.replace(/\$\s?[\d,]+.*/, "").trim();
  }
  if (/Markham/i.test(text)) document.getElementById("mCity").value = "万锦市 Markham";
  else if (/Richmond Hill/i.test(text)) document.getElementById("mCity").value = "列治文山 Richmond Hill";
  else if (/North York/i.test(text)) document.getElementById("mCity").value = "北约克 North York";
  else if (/Scarborough/i.test(text)) document.getElementById("mCity").value = "士嘉堡 Scarborough";
  else if (/Toronto/i.test(text)) document.getElementById("mCity").value = "多伦多 Toronto";

  toast("已智能提取 MLS#、价格、卧室/卫浴与城市信息！");
};

window.quickCreateByMls = function (rawInput) {
  const code = (rawInput || (document.getElementById("mQuickMls") && document.getElementById("mQuickMls").value) || "").trim().toUpperCase();
  if (!code) return toast("请输入 MLS# 编号后再建档");

  const existing = state.listings.find(l => (l.mls_number || "").toUpperCase() === code);
  if (existing) {
    state.selectedListingId = existing.id;
    state.showListingModal = false;
    toast(`MLS# ${code} 已在房源库中，已为您定位到该房源！`);
    renderApp();
    return;
  }

  const known = KNOWN_MLS_DB[code];
  const info = parseMlsPrefixInfo(code);
  const newId = Math.max(0, ...state.listings.map(x => x.id || 0)) + 1;
  const record = known ? {
    ...JSON.parse(JSON.stringify(known)),
    id: newId,
    agent_id: getCurrentAgent().id
  } : {
    id: newId,
    mls_number: code,
    address: `MLS# ${code} 新建房源`,
    city: info.city,
    price: "待补充报价",
    status: "FOR SALE",
    deal_type: "sale",
    beds: "2",
    baths: "2",
    parking: "1",
    open_house_time: "By Appointment",
    highlights: `MLS# ${code} 快速建档房源\n可通过「✏️ 编辑」补充地址、售价与上传实景照片\nAvision Home Realty Inc. 经纪推广专用`,
    photos: [],
    agent_id: getCurrentAgent().id
  };

  state.listings.unshift(record);
  saveStore(STORAGE_LISTINGS_KEY, state.listings);
  state.selectedListingId = record.id;
  state.showListingModal = false;
  toast(known ? `已凭 MLS# ${code} 自动建档完整房源！` : `已凭 MLS# ${code} 直接建立房源卡片，可随时点 ✏️ 补充详情！`);
  renderApp();
};

window.resetToCompanyListings = function () {
  state.listings = JSON.parse(JSON.stringify(DEFAULT_LISTINGS));
  saveStore(STORAGE_LISTINGS_KEY, state.listings);
  if (state.listings[0]) state.selectedListingId = state.listings[0].id;
  toast("已同步 Avision Home 最新公司挂牌房源！");
  renderApp();
};

window.saveListingModal = async function () {
  const isNew = !state.editingListingId;
  const existing = isNew ? { photos: [] } : (state.listings.find(l => l.id === state.editingListingId) || { photos: [] });
  const statusVal = document.getElementById("mStatus").value;
  const mAgentEl = document.getElementById("mAgent");
  const record = {
    id: isNew ? (Math.max(0, ...state.listings.map(x => x.id || 0)) + 1) : existing.id,
    mls_number: document.getElementById("mMls").value.trim().toUpperCase(),
    address: document.getElementById("mAddr").value,
    city: document.getElementById("mCity").value,
    price: document.getElementById("mPrice").value,
    status: statusVal,
    deal_type: (statusVal === "FOR LEASE" || statusVal === "LEASED") ? "lease" : "sale",
    beds: document.getElementById("mBeds").value,
    baths: document.getElementById("mBaths").value,
    parking: document.getElementById("mPark").value,
    open_house_time: document.getElementById("mOh").value,
    highlights: document.getElementById("mHigh").value,
    photos: window._modalPhotos || existing.photos || [],
    agent_id: mAgentEl ? Number(mAgentEl.value) : getCurrentAgent().id
  };
  if (isNew) state.listings.unshift(record);
  else state.listings = state.listings.map(l => l.id === record.id ? record : l);
  window._modalPhotos = null;
  saveStore(STORAGE_LISTINGS_KEY, state.listings);
  state.selectedListingId = record.id;
  state.showListingModal = false;
  toast(isNew ? "已添加公司新房源！" : "房源信息已更新！");
  renderApp();
};

window.deleteListing = function (id) {
  if (state.listings.length <= 1) return toast("至少保留一条房源记录");
  state.listings = state.listings.filter(l => l.id !== Number(id));
  saveStore(STORAGE_LISTINGS_KEY, state.listings);
  if (state.selectedListingId === Number(id)) state.selectedListingId = state.listings[0].id;
  toast("房源已删除");
  renderApp();
};

function readFileAsDataURL(file) {
  return new Promise((resolve) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.readAsDataURL(file);
  });
}

window.onUploadModalPhotos = async function (input) {
  const files = Array.from(input.files || []);
  if (!files.length) return;
  const urls = [];
  for (const f of files) urls.push(await readFileAsDataURL(f));
  window._modalPhotos = urls;
  toast(`已加载 ${urls.length} 张房源照片，点击保存即可`);
};

window.onUploadStudioPhoto = async function (input) {
  const files = Array.from(input.files || []);
  if (!files.length) return;
  const urls = [];
  for (const f of files) urls.push(await readFileAsDataURL(f));
  const l = getCurrentListing();
  l.photos = urls.concat(l.photos || []).slice(0, 6);
  saveStore(STORAGE_LISTINGS_KEY, state.listings);
  toast(`已更新「${l.address}」的房源照片`);
  renderActiveStudioCanvas();
};

window.onUploadPreconImg = async function (input) {
  const f = input.files && input.files[0];
  if (!f) return;
  state.preconImg = await readFileAsDataURL(f);
  toast("楼花效果图已载入");
  renderActiveStudioCanvas();
};

window.onUploadAgentImg = async function (input, field) {
  const f = input.files && input.files[0];
  if (!f) return;
  const a = getCurrentAgent();
  a[field] = await readFileAsDataURL(f);
  saveStore(STORAGE_AGENTS_KEY, state.agents);
  toast("图片已保存");
  renderApp();
};

window.saveAgentProfile = function (asNew) {
  const cur = getCurrentAgent();
  const payload = {
    id: asNew ? (Math.max(0, ...state.agents.map(x => x.id || 0)) + 1) : cur.id,
    name: document.getElementById("aName").value,
    title: document.getElementById("aTitle").value,
    phone: document.getElementById("aPhone").value,
    email: document.getElementById("aEmail").value,
    instagram: document.getElementById("aIg").value,
    wechat: document.getElementById("aWechat").value,
    qr_url: document.getElementById("aQrUrl").value,
    avatar_data: cur.avatar_data || "",
    qr_data: cur.qr_data || ""
  };
  if (asNew) state.agents.push(payload);
  else state.agents = state.agents.map(a => a.id === payload.id ? payload : a);
  saveStore(STORAGE_AGENTS_KEY, state.agents);
  state.selectedAgentId = payload.id;
  toast(asNew ? "已新增经纪人！" : "经纪人资料已保存！");
  renderApp();
};

const PRINT_SPECS = {
  business_card: { name: "官方名片 (Business Card)", widthIn: 3.5, heightIn: 2.0, bleedIn: 0.125, material: "16pt / 350gsm 哑膜或触感膜铜版纸 (双面)" },
  for_sale_sign: { name: "For Sale 竖版主牌", widthIn: 24, heightIn: 32, bleedIn: 0.125, material: "4mm Coroplast 户外防晒中空板 / 铝塑板" },
  for_sale_square: { name: "For Sale 方版挂牌", widthIn: 24, heightIn: 24, bleedIn: 0.125, material: "4mm / 6mm Coroplast 户外中空板" },
  oh_a_frame: { name: "Open House A-Frame 展板", widthIn: 18, heightIn: 24, bleedIn: 0.125, material: "4mm Coroplast 插入式展板" },
  oh_lawn: { name: "Open House 草地方向牌", widthIn: 24, heightIn: 18, bleedIn: 0.125, material: "4mm Coroplast 配 H 型铁支架" },
  rider: { name: "Rider 顶部挂牌", widthIn: 24, heightIn: 6, bleedIn: 0.125, material: "4mm Coroplast 顶部插牌 (双面)" },
  feather_flag: { name: "Open House 刀旗", widthIn: 30, heightIn: 108, bleedIn: 0.5, material: "110g 户外防风经编旗帜布 (热升华)" },
  vvip_flag: { name: "VVIP 楼花刀旗", widthIn: 30, heightIn: 108, bleedIn: 0.5, material: "110g 户外防风经编旗帜布 (热升华)" },
  vvip_banner: { name: "VVIP 易拉宝展架", widthIn: 33, heightIn: 80, bleedIn: 0.25, material: "240g 防卷曲哑光 PP 合成纸 / PET 灰背" },
  vvip_sandwich: { name: "VVIP A-Frame 展板", widthIn: 24, heightIn: 36, bleedIn: 0.125, material: "4mm Coroplast 户外防晒展板" },
  remove_shoes: { name: "请脱鞋提示牌", widthIn: 8.5, heightIn: 11, bleedIn: 0.125, material: "300gsm 哑光铜版纸 + 覆膜 / 亚克力台牌" },
  no_toilet: { name: "勿用洗手间提示牌", widthIn: 8.5, heightIn: 11, bleedIn: 0.125, material: "300gsm 哑光铜版纸 + 覆膜 / 亚克力台牌" },
  lights_on: { name: "请保持开灯提示牌", widthIn: 8.5, heightIn: 11, bleedIn: 0.125, material: "300gsm 哑光铜版纸 + 覆膜 / 亚克力台牌" },
  oh_signin: { name: "访客签到表", widthIn: 8.5, heightIn: 11, bleedIn: 0.125, material: "120gsm 易书写双胶纸 (US Letter)" },
  door_hanger: { name: "门挂 Door Hanger", widthIn: 4.25, heightIn: 11, bleedIn: 0.125, material: "14pt / 300gsm 铜版纸 + 模切门孔" },
  presentation_folder: { name: "展示文件夹 (展开双面)", widthIn: 18, heightIn: 12, bleedIn: 0.125, material: "14pt / 350gsm 哑膜铜版纸 (18\"×12\" 展开 + 内袋模切)" }
};

PRINT_SPECS.farming_flyer = { name: "Farming 社区传单", widthIn: 8.5, heightIn: 11, bleedIn: 0.125, material: "100lb / 150gsm 铜版纸 (双面)" };
PRINT_SPECS.farming_door_hanger = { name: "Farming 门挂 (Door Hanger)", widthIn: 4.25, heightIn: 11, bleedIn: 0.125, material: "14pt / 300gsm 铜版纸 + 模切门孔" };

function getActivePrintSpec() {
  if (state.mktSub === "cards") return PRINT_SPECS.business_card;
  if (state.mktSub === "signs") return PRINT_SPECS[state.signType] || null;
  if (state.mktSub === "farming") return state.farmingFormat === "door_hanger" ? PRINT_SPECS.farming_door_hanger : PRINT_SPECS.farming_flyer;
  return null;
}

function buildPrintReadyCanvas(srcCanvas, spec, includeBleedAndMarks) {
  const maxDim = Math.max(srcCanvas.width, srcCanvas.height);
  const scale = maxDim <= 2000 ? 2 : Math.max(1, Math.min(2, Math.floor(4000 / maxDim)));
  const trimW = Math.round(srcCanvas.width * scale);
  const trimH = Math.round(srcCanvas.height * scale);

  if (!includeBleedAndMarks || !spec) {
    const out = document.createElement("canvas");
    out.width = trimW;
    out.height = trimH;
    const ctx = out.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(srcCanvas, 0, 0, trimW, trimH);
    return {
      canvas: out,
      widthIn: spec ? spec.widthIn : +(srcCanvas.width / 150).toFixed(2),
      heightIn: spec ? spec.heightIn : +(srcCanvas.height / 150).toFixed(2)
    };
  }

  const pxPerInX = trimW / spec.widthIn;
  const pxPerInY = trimH / spec.heightIn;
  const bleedPxX = Math.max(4, Math.round(spec.bleedIn * pxPerInX));
  const bleedPxY = Math.max(4, Math.round(spec.bleedIn * pxPerInY));
  const marginPx = Math.max(18, Math.round(0.25 * Math.min(pxPerInX, pxPerInY)));

  const outW = trimW + 2 * (bleedPxX + marginPx);
  const outH = trimH + 2 * (bleedPxY + marginPx);
  const out = document.createElement("canvas");
  out.width = outW;
  out.height = outH;
  const ctx = out.getContext("2d");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, outW, outH);

  const tx = marginPx + bleedPxX;
  const ty = marginPx + bleedPxY;

  // Extend artwork edges into bleed zone so trimming never leaves white hairlines
  ctx.drawImage(srcCanvas, 0, 0, 1, 1, marginPx, marginPx, bleedPxX, bleedPxY);
  ctx.drawImage(srcCanvas, srcCanvas.width - 1, 0, 1, 1, tx + trimW, marginPx, bleedPxX, bleedPxY);
  ctx.drawImage(srcCanvas, 0, srcCanvas.height - 1, 1, 1, marginPx, ty + trimH, bleedPxX, bleedPxY);
  ctx.drawImage(srcCanvas, srcCanvas.width - 1, srcCanvas.height - 1, 1, 1, tx + trimW, ty + trimH, bleedPxX, bleedPxY);

  ctx.drawImage(srcCanvas, 0, 0, srcCanvas.width, 1, tx, marginPx, trimW, bleedPxY);
  ctx.drawImage(srcCanvas, 0, srcCanvas.height - 1, srcCanvas.width, 1, tx, ty + trimH, trimW, bleedPxY);
  ctx.drawImage(srcCanvas, 0, 0, 1, srcCanvas.height, marginPx, ty, bleedPxX, trimH);
  ctx.drawImage(srcCanvas, srcCanvas.width - 1, 0, 1, srcCanvas.height, tx + trimW, ty, bleedPxX, trimH);

  // Main artwork
  ctx.drawImage(srcCanvas, tx, ty, trimW, trimH);

  // Corner crop / trim marks outside bleed
  const markLen = Math.max(12, Math.round(marginPx * 0.72));
  const markGap = Math.max(3, Math.round(marginPx * 0.15));
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = Math.max(1.5, Math.round(scale));
  const x0 = tx, y0 = ty, x1 = tx + trimW, y1 = ty + trimH;
  const bx0 = marginPx, by0 = marginPx, bx1 = outW - marginPx, by1 = outH - marginPx;

  ctx.beginPath();
  // Top-left
  ctx.moveTo(x0, by0 - markGap); ctx.lineTo(x0, by0 - markGap - markLen);
  ctx.moveTo(bx0 - markGap, y0); ctx.lineTo(bx0 - markGap - markLen, y0);
  // Top-right
  ctx.moveTo(x1, by0 - markGap); ctx.lineTo(x1, by0 - markGap - markLen);
  ctx.moveTo(bx1 + markGap, y0); ctx.lineTo(bx1 + markGap + markLen, y0);
  // Bottom-left
  ctx.moveTo(x0, by1 + markGap); ctx.lineTo(x0, by1 + markGap + markLen);
  ctx.moveTo(bx0 - markGap, y1); ctx.lineTo(bx0 - markGap - markLen, y1);
  // Bottom-right
  ctx.moveTo(x1, by1 + markGap); ctx.lineTo(x1, by1 + markGap + markLen);
  ctx.moveTo(bx1 + markGap, y1); ctx.lineTo(bx1 + markGap + markLen, y1);
  ctx.stroke();

  return {
    canvas: out,
    widthIn: outW / pxPerInX,
    heightIn: outH / pxPerInY
  };
}

function buildPdfFromJpeg(jpegBytes, pxW, pxH, widthIn, heightIn) {
  const enc = new TextEncoder();
  const ptW = +(widthIn * 72).toFixed(2);
  const ptH = +(heightIn * 72).toFixed(2);
  const contentStr = "q\n" + ptW + " 0 0 " + ptH + " 0 0 cm\n/Im0 Do\nQ\n";

  const chunks = [];
  const offsets = [0];
  let pos = 0;
  const pushBytes = (u8) => { chunks.push(u8); pos += u8.length; };
  const pushStr = (s) => pushBytes(enc.encode(s));

  pushStr("%PDF-1.4\n");
  pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));
  offsets.push(pos);
  pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
  offsets.push(pos);
  pushStr("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n");
  offsets.push(pos);
  pushStr("3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + ptW + " " + ptH + "] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n");
  offsets.push(pos);
  pushStr("4 0 obj\n<< /Type /XObject /Subtype /Image /Width " + pxW + " /Height " + pxH + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpegBytes.length + " >>\nstream\n");
  pushBytes(jpegBytes);
  pushStr("\nendstream\nendobj\n");
  offsets.push(pos);
  pushStr("5 0 obj\n<< /Length " + contentStr.length + " >>\nstream\n" + contentStr + "endstream\nendobj\n");

  const xrefPos = pos;
  pushStr("xref\n0 " + offsets.length + "\n0000000000 65535 f \n");
  for (let i = 1; i < offsets.length; i++) {
    pushStr(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
  }
  pushStr("trailer\n<< /Size " + offsets.length + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF");
  return new Blob(chunks, { type: "application/pdf" });
}

window.downloadPrintPDF = async function () {
  const canvas = document.getElementById("studioCanvas");
  if (!canvas) return;
  const spec = getActivePrintSpec();
  const l = getCurrentListing();
  const agent = getCurrentAgent();
  const useBleed = !!spec && !!state.printBleed;
  const ready = buildPrintReadyCanvas(canvas, spec, useBleed);
  const dataUrl = ready.canvas.toDataURL("image/jpeg", 0.96);
  const b64 = dataUrl.split(",")[1];
  const binStr = atob(b64);
  const bytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);

  const blob = buildPdfFromJpeg(bytes, ready.canvas.width, ready.canvas.height, ready.widthIn, ready.heightIn);
  const tag = state.mktSub === "cards" ? `Card_${(agent.name || "Agent").replace(/\s+/g, "_")}` : `${state.signType}_${(l.address || "design").replace(/\s+/g, "_")}`;
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const fname = `Avision_Print_${tag}${useBleed ? "_Bleed" : ""}_${stamp}.pdf`;
  if (window.isGoogleDriveConfigured && window.isGoogleDriveConfigured()) {
    toast("☁️ 正在将印厂 PDF 存入 Google Drive...");
    const uploaded = await window.uploadBlobToGoogleDrive(blob, fname, "印厂PDF物料", null);
    if (uploaded) return;
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.download = fname;
  a.href = url;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  if (spec) {
    toast(`已导出印厂 PDF（${spec.widthIn}" × ${spec.heightIn}"${useBleed ? `，含 ${spec.bleedIn}" 出血与裁切线` : ""}）：${fname}`);
  } else {
    toast(`已导出高清 PDF：${fname}`);
  }
};

window.downloadStudioCanvas = async function () {
  const canvas = (state.mktSub === "posters" && _socialAnim.baseCanvas) ? _socialAnim.baseCanvas : document.getElementById("studioCanvas");
  if (!canvas) return;
  const l = getCurrentListing();
  const spec = getActivePrintSpec();
  const ext = (state.mktSub === "posters" && state.socialExportFormat === "jpg") ? "jpg" : "png";
  const mime = ext === "jpg" ? "image/jpeg" : "image/png";
  const outCanvas = spec ? buildPrintReadyCanvas(canvas, spec, false).canvas : canvas;
  const subfolder = window.getStudioSubfolderName ? window.getStudioSubfolderName() : "其他海报";
  const safeAddr = (l && l.address ? l.address : "design").replace(/[^\w\u4e00-\u9fa5-]+/g, "_").slice(0, 40);
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const fname = `Avision_${subfolder}_${safeAddr}_${stamp}.${ext}`;
  let dataUrl;
  try {
    dataUrl = outCanvas.toDataURL(mime, ext === "jpg" ? 0.94 : 1.0);
  } catch (e) {
    return toast("当前图片受跨域限制，请先使用本地上传图片后再导出");
  }
  if (window.isGoogleDriveConfigured && window.isGoogleDriveConfigured()) {
    toast(`☁️ 正在存入 Google Drive「${subfolder}」...`);
    const uploaded = await window.uploadDataUrlToGoogleDrive(dataUrl, fname, subfolder, null, mime);
    if (uploaded) return;
  }
  const a = document.createElement("a");
  a.download = fname;
  a.href = dataUrl;
  a.click();
  toast(`已导出${spec ? " 2x 超清 " : "高清 "}${ext.toUpperCase()}：` + fname);
};

const PACKAGE_ITEMS = [
  { id: "pkg_cover", label: "📘 物料合集封面 (Cover Sheet)", category: "封面", widthIn: 8.5, heightIn: 11, bleedIn: 0.125 },
  { id: "card_front", label: "🪪 名片正面 (Business Card Front)", category: "名片与签名", specKey: "business_card" },
  { id: "card_back", label: "🪪 名片背面 (Business Card Back)", category: "名片与签名", specKey: "business_card" },
  { id: "email_sign", label: "✉️ 邮件签名 (Email Signature)", category: "名片与签名", widthIn: 8.5, heightIn: 3.33, bleedIn: 0 },
  { id: "for_sale_sign", label: "🪧 For Sale 竖版主牌 (24×32\")", category: "路牌与挂牌", specKey: "for_sale_sign" },
  { id: "for_sale_square", label: "🪧 For Sale 方版挂牌 (24×24\")", category: "路牌与挂牌", specKey: "for_sale_square" },
  { id: "oh_a_frame", label: "🏡 Open House A-Frame (18×24\")", category: "路牌与挂牌", specKey: "oh_a_frame" },
  { id: "oh_lawn", label: "🏡 Open House 草地方向牌 (24×18\")", category: "路牌与挂牌", specKey: "oh_lawn" },
  { id: "rider", label: "🏷️ Rider 顶部挂牌 (24×6\")", category: "路牌与挂牌", specKey: "rider" },
  { id: "feather_flag", label: "🚩 Open House 刀旗 (30×108\")", category: "刀旗与展架", specKey: "feather_flag" },
  { id: "vvip_flag", label: "🚩 VVIP 楼花刀旗 (30×108\")", category: "刀旗与展架", specKey: "vvip_flag" },
  { id: "vvip_banner", label: "🖼️ VVIP 易拉宝展架 (33×80\")", category: "刀旗与展架", specKey: "vvip_banner" },
  { id: "vvip_sandwich", label: "🪧 VVIP A-Frame 展板 (24×36\")", category: "刀旗与展架", specKey: "vvip_sandwich" },
  { id: "remove_shoes", label: "👟 请脱鞋提示牌 (8.5×11\")", category: "Open House 现场", specKey: "remove_shoes" },
  { id: "no_toilet", label: "🚫 勿用洗手间提示牌 (8.5×11\")", category: "Open House 现场", specKey: "no_toilet" },
  { id: "lights_on", label: "💡 请保持开灯提示牌 (8.5×11\")", category: "Open House 现场", specKey: "lights_on" },
  { id: "oh_signin", label: "📋 访客签到表 (8.5×11\")", category: "Open House 现场", specKey: "oh_signin" },
  { id: "oh_door_hanger_front", label: "🚪 Open House 门挂正面 (4.25×11\")", category: "门挂与文件夹", specKey: "door_hanger" },
  { id: "oh_door_hanger_back", label: "🚪 Open House 门挂背面 (4.25×11\")", category: "门挂与文件夹", specKey: "door_hanger" },
  { id: "sold_door_hanger_front", label: "🏆 Farming Sold 门挂正面 (4.25×11\")", category: "门挂与文件夹", specKey: "farming_door_hanger" },
  { id: "sold_door_hanger_back", label: "🏆 Farming Sold 门挂背面 (4.25×11\")", category: "门挂与文件夹", specKey: "farming_door_hanger" },
  { id: "presentation_folder", label: "📁 官方展示文件夹 (18×12\")", category: "门挂与文件夹", specKey: "presentation_folder" }
];

function getPackageItemSpec(itemId) {
  const item = PACKAGE_ITEMS.find(x => x.id === itemId);
  if (!item) return null;
  if (item.specKey && PRINT_SPECS[item.specKey]) return PRINT_SPECS[item.specKey];
  return { name: item.label, widthIn: item.widthIn || 8.5, heightIn: item.heightIn || 11, bleedIn: item.bleedIn || 0 };
}

function buildMultiPagePdfFromJpegs(pages) {
  const enc = new TextEncoder();
  const chunks = [];
  const offsets = [0];
  let pos = 0;
  const pushBytes = (u8) => { chunks.push(u8); pos += u8.length; };
  const pushStr = (s) => pushBytes(enc.encode(s));

  pushStr("%PDF-1.4\n");
  pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

  // 1: Catalog
  offsets.push(pos);
  pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  // 2: Pages
  const kidsRefs = pages.map((_, idx) => `${3 + idx * 3} 0 R`).join(" ");
  offsets.push(pos);
  pushStr(`2 0 obj\n<< /Type /Pages /Kids [${kidsRefs}] /Count ${pages.length} >>\nendobj\n`);

  for (let i = 0; i < pages.length; i++) {
    const p = pages[i];
    const pageObj = 3 + i * 3;
    const imgObj = 4 + i * 3;
    const contentObj = 5 + i * 3;
    const ptW = +(p.widthIn * 72).toFixed(2);
    const ptH = +(p.heightIn * 72).toFixed(2);
    const contentStr = "q\n" + ptW + " 0 0 " + ptH + " 0 0 cm\n/Im0 Do\nQ\n";

    offsets.push(pos);
    pushStr(`${pageObj} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${ptW} ${ptH}] /Resources << /XObject << /Im0 ${imgObj} 0 R >> >> /Contents ${contentObj} 0 R >>\nendobj\n`);

    offsets.push(pos);
    pushStr(`${imgObj} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.pxW} /Height ${p.pxH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.bytes.length} >>\nstream\n`);
    pushBytes(p.bytes);
    pushStr("\nendstream\nendobj\n");

    offsets.push(pos);
    pushStr(`${contentObj} 0 obj\n<< /Length ${contentStr.length} >>\nstream\n${contentStr}endstream\nendobj\n`);
  }

  const xrefPos = pos;
  pushStr("xref\n0 " + offsets.length + "\n0000000000 65535 f \n");
  for (let i = 1; i < offsets.length; i++) {
    pushStr(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
  }
  pushStr("trailer\n<< /Size " + offsets.length + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF");
  return new Blob(chunks, { type: "application/pdf" });
}

async function renderPackageCoverPage(canvas, agent, cw) {
  const W = 1275, H = 1650;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const isWhite = (state.packageColorway || "blue") === "white";
  const primary = isWhite ? "#112041" : cw.primary;
  const accent = "#b8964e";

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Top hero band
  const heroH = 540;
  const grad = ctx.createLinearGradient(0, 0, W, heroH);
  grad.addColorStop(0, primary);
  grad.addColorStop(1, isWhite ? "#1e3a6e" : (cw.secondary || primary));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, heroH);

  // Subtle decorative diagonal stripes
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 2;
  for (let x = -200; x < W + 400; x += 48) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x - 220, heroH); ctx.stroke();
  }
  ctx.restore();

  // Official Logo (sized by height so square/tall logo never overlaps headline)
  const pkgLogo = getTintedLogo("#ffffff");
  if (pkgLogo) {
    const lh = 96;
    const lw = (pkgLogo.width / pkgLogo.height) * lh;
    ctx.drawImage(pkgLogo, 84, 52, lw, lh);
  }

  const leftMaxW = 810;
  ctx.textAlign = "left";
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.font = "700 22px 'Montserrat', sans-serif";
  ctx.fillText("AGENT MARKETING PACKAGE BROCHURE", 84, 206, leftMaxW);

  ctx.fillStyle = "#ffffff";
  ctx.font = "900 56px 'Montserrat', 'Arial Black', sans-serif";
  ctx.fillText("BRAND & PRINT", 84, 280, leftMaxW);
  ctx.fillText("COMPLETE KIT", 84, 344, leftMaxW);

  ctx.fillStyle = accent;
  ctx.fillRect(84, 378, 110, 6);

  ctx.fillStyle = "rgba(255,255,255,0.92)";
  drawFittedText(ctx, `Prepared Exclusively for ${agent.name}`, 84, 430, leftMaxW, (sz) => `600 ${sz}px 'Montserrat', sans-serif`, 24, 16);
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  drawFittedText(ctx, `${agent.title || "Sales Representative"}  ·  AVISION HOME REALTY INC., Brokerage`, 84, 470, leftMaxW, (sz) => `400 ${sz}px 'Montserrat', sans-serif`, 20, 14);

  // Agent Avatar on top-right
  const avX = 945, avY = 125, avR = 132;
  ctx.save();
  ctx.beginPath();
  ctx.arc(avX + avR, avY + avR, avR + 8, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(avX + avR, avY + avR, avR, 0, Math.PI * 2);
  ctx.clip();
  if (agent.avatar_data) {
    const avImg = await loadImage(agent.avatar_data);
    if (avImg) {
      const s = Math.max((avR * 2) / avImg.width, (avR * 2) / avImg.height);
      const dw = avImg.width * s, dh = avImg.height * s;
      ctx.drawImage(avImg, avX + avR - dw / 2, avY + avR - dh * 0.42, dw, dh);
    } else {
      ctx.fillStyle = "#cbd5e1"; ctx.fillRect(avX, avY, avR * 2, avR * 2);
    }
  } else {
    ctx.fillStyle = "#334155"; ctx.fillRect(avX, avY, avR * 2, avR * 2);
    ctx.fillStyle = "#ffffff"; ctx.font = "800 72px 'Montserrat', sans-serif"; ctx.textAlign = "center";
    ctx.fillText((agent.name || "AH").slice(0, 2).toUpperCase(), avX + avR, avY + avR + 24);
    ctx.textAlign = "left";
  }
  ctx.restore();

  // Contact Card Strip
  const cardY = 580;
  ctx.fillStyle = "#f8fafc";
  roundRectPath(ctx, 84, cardY, W - 168, 200, 18);
  ctx.fill();
  ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2;
  ctx.stroke();

  const hasQr = !!agent.qr_data;
  const textAreaRight = hasQr ? (W - 290) : (W - 120);
  const col1MaxW = hasQr ? 440 : 520;
  const col2X = 120 + col1MaxW + 30;
  const col2MaxW = Math.max(220, textAreaRight - col2X);

  ctx.fillStyle = primary;
  drawFittedText(ctx, agent.name, 120, cardY + 54, textAreaRight - 120, (sz) => `800 ${sz}px 'Montserrat', sans-serif`, 32, 20);
  ctx.fillStyle = "#64748b";
  drawFittedText(ctx, agent.title || "Sales Representative", 120, cardY + 88, textAreaRight - 120, (sz) => `600 ${sz}px 'Montserrat', sans-serif`, 20, 14);

  ctx.fillStyle = "#1e293b";
  drawFittedText(ctx, `Tel: ${agent.phone || "-"}`, 120, cardY + 132, col1MaxW, (sz) => `600 ${sz}px 'Montserrat', sans-serif`, 20, 14);
  drawFittedText(ctx, `Email: ${agent.email || "-"}`, 120, cardY + 168, col1MaxW, (sz) => `600 ${sz}px 'Montserrat', sans-serif`, 20, 13);

  drawFittedText(ctx, `WeChat: ${agent.wechat || "-"}`, col2X, cardY + 132, col2MaxW, (sz) => `600 ${sz}px 'Montserrat', sans-serif`, 20, 14);
  if (agent.instagram) {
    drawFittedText(ctx, `Instagram: @${agent.instagram}`, col2X, cardY + 168, col2MaxW, (sz) => `600 ${sz}px 'Montserrat', sans-serif`, 20, 13);
  }

  // WeChat QR on right of contact strip if available
  if (agent.qr_data) {
    const qrImg = await loadImage(agent.qr_data);
    if (qrImg) {
      ctx.fillStyle = "#ffffff";
      roundRectPath(ctx, W - 265, cardY + 22, 156, 156, 10);
      ctx.fill();
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.drawImage(qrImg, W - 257, cardY + 30, 140, 140);
    }
  }

  // Included Materials Index
  const idxY = 830;
  ctx.fillStyle = primary;
  ctx.font = "800 26px 'Montserrat', sans-serif";
  ctx.fillText("INCLUDED MARKETING MATERIALS", 84, idxY);
  ctx.fillStyle = accent;
  ctx.fillRect(84, idxY + 14, 72, 4);

  const selected = (state.packageSelectedIds || []).filter(id => id !== "pkg_cover");
  const listItems = PACKAGE_ITEMS.filter(it => selected.includes(it.id));
  const rowH = 48;
  const colW = (W - 196) / 2;
  listItems.slice(0, 22).forEach((it, idx) => {
    const col = Math.floor(idx / 11);
    const row = idx % 11;
    const ix = 84 + col * (colW + 28);
    const iy = idxY + 60 + row * rowH;
    ctx.fillStyle = primary;
    ctx.beginPath(); ctx.arc(ix + 10, iy - 7, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1e293b";
    const cleanLbl = it.label.replace(/^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\s]+/u, "");
    drawFittedText(ctx, cleanLbl, ix + 26, iy, colW - 34, (sz) => `600 ${sz}px 'Montserrat', sans-serif`, 19, 13);
  });

  // Footer
  ctx.fillStyle = primary;
  ctx.fillRect(0, H - 110, W, 110);
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 20px 'Montserrat', sans-serif";
  ctx.fillText("AVISION HOME REALTY INC., Brokerage", 84, H - 62);
  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.font = "500 17px 'Montserrat', sans-serif";
  ctx.fillText("1A-7100 Warden Ave, Markham, ON L3R 8B5  ·  905-531-3388  ·  www.avisionhome.com", 84, H - 30);
}
async function renderPackagePage(itemId, agent, listing, canvas) {
  const pkgCwKey = state.packageColorway || "blue";
  const cw = COLORWAYS[pkgCwKey] || COLORWAYS.blue;

  if (itemId === "pkg_cover") {
    return await renderPackageCoverPage(canvas, agent, cw);
  }

  const prev = {
    cardSide: state.cardSide,
    cardColorway: state.cardColorway,
    signType: state.signType,
    signColorway: state.signColorway,
    posterColorway: state.posterColorway,
    doorHangerSide: state.doorHangerSide,
    signHeadline: state.signHeadline,
    riderColorway: state.riderColorway
  };

  try {
    state.cardColorway = pkgCwKey;
    state.signColorway = pkgCwKey;
    state.posterColorway = pkgCwKey;
    if (pkgCwKey !== "white") state.riderColorway = pkgCwKey;

    if (itemId === "card_front") {
      state.cardSide = "front";
      return await renderBusinessCard(canvas, agent);
    }
    if (itemId === "card_back") {
      state.cardSide = "back";
      return await renderBusinessCard(canvas, agent);
    }
    if (itemId === "email_sign") {
      state.cardSide = "email_sign";
      return await renderBusinessCard(canvas, agent);
    }
    if (itemId === "sold_door_hanger_front") {
      return await renderSoldDoorHanger(canvas, listing, agent, cw, "front");
    }
    if (itemId === "sold_door_hanger_back") {
      return await renderSoldDoorHanger(canvas, listing, agent, cw, "back");
    }
    if (itemId === "oh_door_hanger_front") {
      state.signType = "door_hanger";
      state.doorHangerSide = "front";
      return await renderSign(canvas, agent, listing);
    }
    if (itemId === "oh_door_hanger_back") {
      state.signType = "door_hanger";
      state.doorHangerSide = "back";
      return await renderSign(canvas, agent, listing);
    }

    state.signType = itemId;
    if (itemId === "vvip_flag" || itemId === "vvip_banner" || itemId === "vvip_sandwich") {
      state.signHeadline = "VVIP SALES EVENT";
    } else if (itemId === "oh_a_frame" || itemId === "oh_lawn" || itemId === "feather_flag") {
      state.signHeadline = "OPEN HOUSE";
    } else if (itemId === "for_sale_sign" || itemId === "for_sale_square") {
      state.signHeadline = "FOR SALE";
    }
    return await renderSign(canvas, agent, listing);
  } finally {
    Object.assign(state, prev);
  }
}

window.togglePackageItem = function (id) {
  const arr = state.packageSelectedIds || [];
  if (arr.includes(id)) {
    state.packageSelectedIds = arr.filter(x => x !== id);
  } else {
    state.packageSelectedIds = [...arr, id];
  }
  renderApp();
};

window.setPackagePreset = function (mode) {
  if (mode === "all") {
    state.packageSelectedIds = PACKAGE_ITEMS.map(x => x.id);
  } else if (mode === "none") {
    state.packageSelectedIds = [];
  } else if (mode === "essential") {
    state.packageSelectedIds = [
      "pkg_cover", "card_front", "card_back", "email_sign",
      "for_sale_sign", "oh_a_frame", "oh_lawn", "feather_flag",
      "oh_door_hanger_front", "oh_door_hanger_back", "presentation_folder"
    ];
  }
  renderApp();
};

window.downloadAgentMarketingPackagePDF = async function () {
  const selectedIds = PACKAGE_ITEMS.map(x => x.id).filter(id => (state.packageSelectedIds || []).includes(id));
  if (selectedIds.length === 0) {
    toast("请至少勾选 1 项物料后再生成 PDF");
    return;
  }
  const agent = getCurrentAgent();
  const listing = getCurrentListing();
  const offCanvas = document.createElement("canvas");
  const pages = [];

  for (let i = 0; i < selectedIds.length; i++) {
    const id = selectedIds[i];
    state.packageProgress = `正在生成第 ${i + 1} / ${selectedIds.length} 页...`;
    const progEl = document.getElementById("pkgProgressText");
    if (progEl) progEl.textContent = state.packageProgress;

    await renderPackagePage(id, agent, listing, offCanvas);
    const spec = getPackageItemSpec(id);
    const ready = buildPrintReadyCanvas(offCanvas, spec, !!state.packageBleed);
    const dataUrl = ready.canvas.toDataURL("image/jpeg", 0.92);
    const b64 = dataUrl.split(",")[1];
    const binStr = atob(b64);
    const bytes = new Uint8Array(binStr.length);
    for (let j = 0; j < binStr.length; j++) bytes[j] = binStr.charCodeAt(j);
    pages.push({
      bytes,
      pxW: ready.canvas.width,
      pxH: ready.canvas.height,
      widthIn: ready.widthIn,
      heightIn: ready.heightIn
    });
  }

  const blob = buildMultiPagePdfFromJpegs(pages);
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const fname = `Avision_${(agent.name || "Agent").replace(/\s+/g, "_")}_Marketing_Package_${stamp}.pdf`;
  const progEl = document.getElementById("pkgProgressText");
  if (window.isGoogleDriveConfigured && window.isGoogleDriveConfigured()) {
    state.packageProgress = "☁️ 正在上传到 Google Drive「经纪人物料包PDF」...";
    if (progEl) progEl.textContent = state.packageProgress;
    const uploaded = await window.uploadBlobToGoogleDrive(blob, fname, "经纪人物料包PDF", null);
    state.packageProgress = "";
    if (progEl) progEl.textContent = "";
    if (uploaded) return;
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.download = fname;
  a.href = url;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  state.packageProgress = "";
  if (progEl) progEl.textContent = "";
  toast(`已生成 ${pages.length} 页经纪人全套物料合集 PDF：${fname}`);
};

window.copyStudioCanvasToClipboard = async function () {
  const canvas = (state.mktSub === "posters" && _socialAnim.baseCanvas) ? _socialAnim.baseCanvas : document.getElementById("studioCanvas");
  if (!canvas) return;
  try {
    const blob = await new Promise(res => canvas.toBlob(res, "image/png", 1.0));
    if (navigator.clipboard && window.ClipboardItem && blob) {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      return toast("已复制高清图片到剪贴板，可直接粘贴到微信 / 小红书！");
    }
  } catch (e) {}
  toast("当前浏览器限制直接复制图片，请点击「⬇️ 导出高清」保存使用");
};

window.saveToVaultSnapshots = async function () {
  const canvas = (state.mktSub === "posters" && _socialAnim.baseCanvas) ? _socialAnim.baseCanvas : document.getElementById("studioCanvas");
  if (!canvas) return;
  const l = getCurrentListing();
  const dataUrl = canvas.toDataURL("image/png", 0.9);
  const subfolder = window.getStudioSubfolderName ? window.getStudioSubfolderName() : "已存素材归档";
  const safeAddr = (l && l.address ? l.address : "Avision").replace(/[^\w\u4e00-\u9fa5-]+/g, "_").slice(0, 40);
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const item = {
    id: Date.now(),
    title: `${l.address} · ${subfolder}`,
    date: new Date().toLocaleString(),
    dataUrl
  };
  state.savedAssets.unshift(item);
  saveStore(STORAGE_SAVED_KEY, state.savedAssets);
  if (window.isGoogleDriveConfigured && window.isGoogleDriveConfigured()) {
    toast(`☁️ 正在同步到 Google Drive「${subfolder}」...`);
    await window.uploadDataUrlToGoogleDrive(dataUrl, `Avision_${subfolder}_${safeAddr}_${stamp}.png`, subfolder, null, "image/png");
  } else {
    toast("已保存到「📁 已存素材」！");
  }
};

window.deleteSavedSnapshot = function (id) {
  state.savedAssets = state.savedAssets.filter(x => x.id !== Number(id));
  saveStore(STORAGE_SAVED_KEY, state.savedAssets);
  renderApp();
};

// =====================================================================
// GOOGLE DRIVE CLOUD SAVE BRIDGE (ZERO LOCAL DISK USAGE)
// =====================================================================
const GDRIVE_POSTER_FOLDER_URL = "https://drive.google.com/drive/folders/1mL2n_M00zTb8Kips-0VYO6isTpkGNfur";
const STORAGE_GDRIVE_WEBHOOK_KEY = "avision_gdrive_webhook_url_v1";
const DEFAULT_GDRIVE_WEBHOOK_URL = "";

window.getGoogleDriveWebhookUrl = function () {
  try {
    const v = (localStorage.getItem(STORAGE_GDRIVE_WEBHOOK_KEY) || "").trim();
    return v || DEFAULT_GDRIVE_WEBHOOK_URL;
  } catch (e) {
    return DEFAULT_GDRIVE_WEBHOOK_URL;
  }
};

window.openGoogleDriveConfigModal = function () {
  const existing = document.getElementById("gdriveConfigModal");
  if (existing) existing.remove();
  const curUrl = window.getGoogleDriveWebhookUrl();
  const wrap = document.createElement("div");
  wrap.id = "gdriveConfigModal";
  wrap.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.58);display:flex;align-items:center;justify-content:center;padding:16px;";
  wrap.innerHTML = `
    <div style="background:#fff;border-radius:16px;max-width:560px;width:100%;padding:24px;box-shadow:0 24px 60px rgba(15,23,42,0.3);font-family:-apple-system,'PingFang SC',sans-serif;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 style="margin:0;font-size:1.1rem;color:#0f172a;">☁️ Google Drive 云端海报库设置</h3>
        <button onclick="document.getElementById('gdriveConfigModal').remove()" style="border:none;background:none;font-size:1.2rem;cursor:pointer;color:#64748b;">✕</button>
      </div>
      <p style="margin:0 0 12px;font-size:0.86rem;color:#475569;line-height:1.55;">
        绑定你的 Google Apps Script 接收网址后，系统内所有生成的海报、画册、名片都将<b>直接上传到 Google Drive</b>（不占电脑空间），并按模块自动分文件夹归档。
      </p>
      <div style="margin-bottom:14px;">
        <label style="display:block;font-size:0.8rem;font-weight:700;color:#1e293b;margin-bottom:6px;">Google Apps Script Web App URL</label>
        <input id="gdriveWebhookInput" type="url" value="${curUrl.replace(/"/g, '&quot;')}" placeholder="粘贴部署后生成的 Web App 网址" style="width:100%;box-sizing:border-box;padding:10px 12px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:0.88rem;" />
      </div>
      <div style="display:flex;gap:8px;justify-content:space-between;align-items:center;flex-wrap:wrap;">
        <a href="${GDRIVE_POSTER_FOLDER_URL}" target="_blank" rel="noopener" style="font-size:0.84rem;color:#2563eb;font-weight:600;text-decoration:none;">📂 打开 Google Drive 海报库 ↗</a>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-sm btn-outline" onclick="document.getElementById('gdriveConfigModal').remove()">取消</button>
          <button class="btn btn-sm btn-primary" onclick="window.saveGoogleDriveWebhookUrl()">保存并启用</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);
};

window.saveGoogleDriveWebhookUrl = function () {
  const inp = document.getElementById("gdriveWebhookInput");
  const val = (inp ? inp.value : "").trim();
  if (val && !val.startsWith("https://")) {
    return toast("请粘贴有效的 https:// Web App 网址");
  }
  try { localStorage.setItem(STORAGE_GDRIVE_WEBHOOK_KEY, val); } catch (e) {}
  const modal = document.getElementById("gdriveConfigModal");
  if (modal) modal.remove();
  toast(val ? "已绑定 Google Drive 云端海报库！现在可以直接一键保存" : "已清除 Google Drive 绑定网址");
};

window.isGoogleDriveConfigured = function () {
  return Boolean(window.getGoogleDriveWebhookUrl());
};

window.getStudioSubfolderName = function (mktSubOverride) {
  const key = mktSubOverride || state.mktSub;
  const subMap = {
    posters: "房源社媒海报",
    weekly: "周选合集",
    holiday: "节日与干货",
    precon: "楼花推广",
    ppt: "Listing_PPT",
    brochure: "Open_House画册",
    farming: "Farming传单",
    report: "卖家战报",
    cards: "个人名片",
    signs: "路牌与现场物料",
    package: "经纪人物料包PDF",
    recruiting: "招募与公司简介"
  };
  return subMap[key] || "其他生成物料";
};

async function uploadDataUrlToGoogleDrive(dataUrl, fileName, subfolder, btnEl, mimeTypeOverride, silent) {
  const webhook = window.getGoogleDriveWebhookUrl();
  if (!webhook) {
    if (!silent) {
      window.openGoogleDriveConfigModal();
      toast("请先粘贴 Google Apps Script 网址完成一次性绑定");
    }
    return false;
  }
  const origText = btnEl ? btnEl.textContent : "";
  if (btnEl) { btnEl.disabled = true; btnEl.textContent = "☁️ 上传中..."; }
  try {
    const str = String(dataUrl || "");
    const mimeMatch = str.match(/^data:([^;]+);base64,/i);
    const mimeType = mimeTypeOverride || (mimeMatch ? mimeMatch[1] : "image/png");
    const base64 = str.replace(/^data:[^;]+;base64,/i, "");
    const res = await fetch(webhook, {
      method: "POST",
      mode: "cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ fileName, mimeType, subfolder, base64 })
    });
    const data = await res.json();
    if (data && data.ok) {
      if (!silent) toast(`☁️ 已直接存到 Google Drive「${subfolder}」：${data.fileName || fileName}`);
      return data;
    }
    if (!silent) toast("上传失败：" + ((data && data.error) || "请检查 Apps Script 部署权限是否设为「所有人」"));
    return false;
  } catch (err) {
    if (!silent) toast("连接 Google Drive 失败，请检查网址或网络后重试");
    return false;
  } finally {
    if (btnEl) { btnEl.disabled = false; btnEl.textContent = origText; }
  }
}
window.uploadDataUrlToGoogleDrive = uploadDataUrlToGoogleDrive;

window.uploadBlobToGoogleDrive = function (blob, fileName, subfolder, btnEl, silent) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onloadend = async () => {
      const res = await uploadDataUrlToGoogleDrive(
        reader.result,
        fileName,
        subfolder,
        btnEl,
        (blob && blob.type) || "application/octet-stream",
        silent
      );
      resolve(res);
    };
    reader.onerror = () => resolve(false);
    reader.readAsDataURL(blob);
  });
};

window.saveStudioCanvasToGoogleDrive = async function (btnEl) {
  const canvas = (state.mktSub === "posters" && _socialAnim.baseCanvas) ? _socialAnim.baseCanvas : document.getElementById("studioCanvas");
  if (!canvas) return toast("当前没有可保存的海报画布");
  const l = getCurrentListing();
  const safeAddr = (l && l.address ? l.address : "Avision").replace(/[^\w\u4e00-\u9fa5-]+/g, "_").slice(0, 40);
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const subfolder = window.getStudioSubfolderName();
  const fileName = `Avision_${subfolder}_${safeAddr}_${stamp}.png`;
  let dataUrl;
  try {
    dataUrl = canvas.toDataURL("image/png", 1.0);
  } catch (e) {
    return toast("当前房源图受跨域限制，请先点击左侧「上传」使用本地图片后再存到 Drive");
  }
  await uploadDataUrlToGoogleDrive(dataUrl, fileName, subfolder, btnEl, "image/png");
};

window.uploadSavedSnapshotToGoogleDrive = async function (id, btnEl) {
  const s = state.savedAssets.find(x => x.id === Number(id));
  if (!s) return;
  const safeTitle = (s.title || "Snapshot").replace(/[^\w\u4e00-\u9fa5-]+/g, "_").slice(0, 50);
  await uploadDataUrlToGoogleDrive(s.dataUrl, `Avision_${safeTitle}.png`, "已存素材归档", btnEl, "image/png");
};

function generateSocialCopy(listing, agent) {
  const pts = (listing.highlights || "").split("\n").filter(Boolean).map(s => "✅ " + s).join("\n");
  const stZh = formatStatusForLang(listing.status, "zh");
  const cityZh = formatCityForLang(listing.city, "zh");
  const priceZh = formatPriceForLang(listing.price, "zh");
  const stEn = formatStatusForLang(listing.status, "en");
  const cityEn = formatCityForLang(listing.city, "en");
  const priceEn = formatPriceForLang(listing.price, "en");
  const xhs = `🏡 ${stZh} | ${cityZh}\n📍 ${listing.address}\n💰 ${priceZh}\n🛏 ${listing.beds}房 · 🛁 ${listing.baths}卫 · 🚗 ${listing.parking}车位\n\n${pts}\n\n📩 预约看房：\n${agent.name} (${agent.title}) · 📞 ${agent.phone}\n🏢 ${OFFICE.company}\n#AvisionHome #多伦多买房 #大多伦多地产`;
  const wx = `【${stZh}】${cityZh} · ${listing.address}（${priceZh}）\n${listing.beds}卧${listing.baths}卫${listing.parking}车位，欢迎联系 ${agent.name} ${agent.phone} 预约看房！`;
  const isCsCopy = state.socialType === "coming_soon" || (listing.status || "").toUpperCase().includes("COMING SOON");
  const enMlsLine = (!isCsCopy && listing.mls_number) ? `\nMLS® ${listing.mls_number}` : "";
  const en = `✨ ${stEn} | ${listing.address}\n📍 ${cityEn} · ${priceEn}\n🛏 ${listing.beds} Bed  |  🛁 ${listing.baths} Bath  |  🚗 ${listing.parking} Parking${enMlsLine}\n\nDM or call ${agent.name} (${agent.title}) at ${agent.phone} for a private showing.\n${OFFICE.company}\n#TorontoRealEstate #GTARealEstate #AvisionHome`;
  const sellerRpt = `您好，为您汇报 ${listing.address} 本周营销战报：\n📊 社媒曝光 ${state.reportImpressions} 次 | 视频播放 ${state.reportViews} 次 | 预约带看 ${state.reportShowings} 组 | Open House 访客 ${state.reportVisitors} 组。\n${state.reportNotes}`;
  return { xhs, wx, en, sellerRpt };
}

window.copyTextVal = function (id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.select(); document.execCommand("copy");
  toast("已复制到剪贴板！");
};

// =====================================================================
// UI RENDERER
// =====================================================================
function getListingAgent(l) {
  if (!l || !l.agent_id) return null;
  return state.agents.find(a => a.id === Number(l.agent_id)) || null;
}

function isOffMarketStatus(s) {
  return s.includes("SUSPEND") || s.includes("TERMINAT") || s.includes("EXPIR");
}

function getFilteredListings() {
  return state.listings.filter(l => {
    const s = (l.status || "").toUpperCase();
    if (state.listingFilter === "sale" && (l.deal_type === "lease" || s.includes("LEASE") || s.includes("SOLD") || isOffMarketStatus(s))) return false;
    if (state.listingFilter === "lease" && !(s === "FOR LEASE" || (l.deal_type === "lease" && !s.includes("LEASED") && !s.includes("SOLD") && !isOffMarketStatus(s)))) return false;
    if (state.listingFilter === "coming" && !s.includes("即将") && !s.includes("COMING")) return false;
    if (state.listingFilter === "oh" && !s.includes("OPEN HOUSE")) return false;
    if (state.listingFilter === "conditional" && !s.includes("CONDITIONAL")) return false;
    if (state.listingFilter === "sold" && !s.includes("SOLD")) return false;
    if (state.listingFilter === "leased" && !s.includes("LEASED")) return false;
    if (state.listingFilter === "offmarket" && !isOffMarketStatus(s)) return false;
    if (state.listingAgentFilter === "unassigned") {
      if (l.agent_id) return false;
    } else if (state.listingAgentFilter && state.listingAgentFilter !== "all") {
      if (Number(l.agent_id || 0) !== Number(state.listingAgentFilter)) return false;
    }
    if (state.listingSearch) {
      const q = state.listingSearch.toLowerCase();
      const ag = getListingAgent(l);
      return (l.address + " " + l.city + " " + l.mls_number + " " + (ag ? ag.name : "待指派")).toLowerCase().includes(q);
    }
    return true;
  });
}

const RECRUIT_FOCUS_ITEMS = [
  { tag: "01", title: "100% COMMISSION PLAN", sub: "Flexible Plan · 透明高效分佣结构", desc: "告别隐形月费与复杂阶梯扣点，让每一分业绩最大程度留在自己手中。" },
  { tag: "02", title: "PROFESSIONAL MARKETING", sub: "In-House Design & Campaign Support", desc: "专属内部设计与营销系统支持，社媒海报、路牌、印刷传单与视频模板一键出图。" },
  { tag: "03", title: "SUCCESS MENTORING", sub: "Structured Bootcamp · 实战训练营", desc: "系统化新人与进阶训练营，覆盖表格法规、谈判技巧与客户开发全流程。" },
  { tag: "04", title: "1:1 COACHING", sub: "Tailored Breakthrough Plans", desc: "Broker 1 对 1 制定个人突破计划，针对卡点精准拆解，加速开单与业绩跃迁。" },
  { tag: "05", title: "PLATINUM PRE-CONSTRUCTION", sub: "First-Release Access Across GTA", desc: "大多伦多各大开发商 Platinum VIP 首批内部拿盘通道，抢占楼花先机。" },
  { tag: "06", title: "OPEN-HOUSE TRAINING", sub: "Real Hosting Reps & Peer Exchange", desc: "真实 Open House 现场带教与同行复盘，快速积累实战接待与转化经验。" }
];

const RECRUIT_ACHIEVEMENTS = [
  { num: "01", title: "STEADY REFERRAL-LED GROWTH IN THE GTA", desc: "立足大多伦多市场，凭借长期口碑与专业交付实现稳健的转介绍增长。" },
  { num: "02", title: "HANDS-ON DEAL DESK", desc: "从下 Offer 到交房 Closing 全程把关：表格合规审查、关键时间节点提醒与高效审批。" },
  { num: "03", title: "RESPONSIVE LEADERSHIP", desc: "交易节奏紧迫时，管理团队第一时间响应支持，关键问题不隔夜。" },
  { num: "04", title: "MARKETING THAT SHIPS", desc: "传单、社媒物料与房源视觉均由内部团队标准化快速交付，让经纪人专注服务客户。" },
  { num: "05", title: "TRAINING THAT STICKS", desc: "每周基于真实交易的案例诊所（Weekly Clinics），搭配首单 1 对 1 实战护航。" }
];

const COMPANY_2027_CHAPTERS = [
  {
    part: "PART 01",
    title: "公司简介",
    enTitle: "COMPANY PROFILE",
    subtitle: "定位与核心价值：「无缝房地产交易体验」",
    lead: "在买卖与租赁房产的全流程中消除复杂性与障碍，通过专业支持、技术创新与高效协作，为客户打造流畅、高效且无压力的服务体验。",
    cards: [
      { head: "01 经验团队与专属支持", body: "经验丰富的经纪人团队、一对一专属支持与高效跨部门协作，确保交易全程专业可靠。" },
      { head: "02 个性化匹配与 24/7 响应", body: "结合个性化房产搜索与深度市场分析，提供全天候高效沟通与快速响应。" },
      { head: "03 数字化透明追踪", body: "通过实时进度跟踪、资源整合与数字化文书处理，减少客户协调负担。" },
      { head: "04 AI 与 VR 技术赋能", body: "运用 AI 精准匹配房源与 VR 虚拟看房，全面简化交易流程，提升安全与效率。" }
    ]
  },
  {
    part: "PART 02",
    title: "服务亮点",
    enTitle: "SERVICE HIGHLIGHTS",
    subtitle: "覆盖买方、卖方与交易全周期的标准化交付",
    lead: "以客户目标为导向，将市场研判、视觉营销与交易合规整合为一套可复制的高标准服务体系。",
    cards: [
      { head: "买方服务 · BUYER SERVICES", body: "提供定制房产搜索与精准房源匹配；结合专业市场分析把握投资机遇；全程谈判支持争取最优交易条件。" },
      { head: "卖方服务 · SELLER SERVICES", body: "精准市场评估定位房产价值；量身打造定制化全媒体营销方案提升曝光；专业 Staging 布置建议助力快速高价成交。" },
      { head: "交易全程跟踪 · DEAL TRACKING", body: "注重每个交易细节，整合律师、贷款与验房资源，确保从签约到交割无缝衔接、省心省力。" }
    ]
  },
  {
    part: "PART 03",
    title: "专业优势",
    enTitle: "PROFESSIONAL ADVANTAGE",
    subtitle: "专业团队 · 市场洞察 · 创新技术三轮驱动",
    lead: "把复杂的房地产交易拆解为数据决策、精准执行与透明沟通，帮客户在多变的市场中把握先机。",
    cards: [
      { head: "01 专业团队 · Experienced Team", body: "深谙大多伦多市场动态与 TRREB 交易规范，以客户为中心贯穿服务始终，确保每笔交易顺利落地。" },
      { head: "02 市场洞察与分析 · Market Insights", body: "依托深度市场数据支持与趋势预测能力，为自住与投资客户提供清晰的决策依据。" },
      { head: "03 创新与技术 · Tech & Social Media", body: "运用 AI 与社交媒体矩阵优化客户触达，搭建高效透明的内部交易系统，大幅提升服务效率。" }
    ]
  },
  {
    part: "PART 04",
    title: "团队发展",
    enTitle: "TEAM DEVELOPMENT",
    subtitle: "全面培训 · 职业支持 · 协作共赢的团队文化",
    lead: "Avision Home 不仅是经纪人的执业平台，更是一所注重实战复盘与长期成长的职业学院。",
    cards: [
      { head: "全面培训体系 · Training System", body: "系统化培训覆盖市场趋势分析、AI/数字化工具运用与人脉拓展，帮助新人与资深经纪快速突破。" },
      { head: "职业发展支持 · Career Coaching", body: "通过成功策略指导与 1 对 1 职业规划，全力助力经纪人提升行业竞争力与业绩上限。" },
      { head: "团队文化 · Collaborative Culture", body: "倡导团结协作、开放复盘与经验分享，营造共同成长的环境，激发每一位成员的潜力。" }
    ]
  },
  {
    part: "PART 05",
    title: "市场表现",
    enTitle: "MARKET PERFORMANCE",
    subtitle: "真实成交战绩与客户高口碑双轮印证",
    lead: "覆盖独立屋、镇屋、高层公寓、楼花及商业租赁，以持续稳定的成交案例赢得 GTA 客户信赖。",
    cards: [
      { head: "过往成功案例展示", body: "丰富的买卖与租赁成交记录直观展现团队在定价策略、曝光推广与谈判成交上的专业实力。" },
      { head: "数据化成果与效率", body: "以清晰的成交数据、市场占有率与周转天数验证营销投入产出，奠定行业标杆口碑。" },
      { head: "客户满意度与转介绍", body: "高度的客户认可与持续转介绍，源于我们对细节把控、快速响应与客户利益至上的坚持。" }
    ]
  },
  {
    part: "PART 06",
    title: "差异化优势",
    enTitle: "DIFFERENTIATION",
    subtitle: "技术与人性化结合，超越传统中介的服务标准",
    lead: "拒绝千篇一律的流水线操作，用高效率系统解放经纪人生产力，把更多时间留给高价值客户服务。",
    cards: [
      { head: "创新服务模式 · Seamless Experience", body: "从 VR 虚拟看房、在线电子签署合同到实时交易状态跟踪，每一环都以提升客户体验为核心。" },
      { head: "高效率交付 · Time-Saving System", body: "内部标准化营销与 Deal Desk 协同，为客户与经纪人节省大量沟通与筹备时间，远超传统模式。" },
      { head: "量身定制方案 · Tailored Solutions", body: "针对每套物业与每位客户的独特需求制定专属策略，真正实现「服务贴心，交易省心」。" }
    ]
  },
  {
    part: "PART 07",
    title: "未来愿景",
    enTitle: "FUTURE VISION",
    subtitle: "2027 战略版图 · AI 地产科技 · 打造顶尖团队",
    lead: "持续投入技术研发与人才梯队建设，引领大多伦多新一代科技赋能型地产经纪公司的发展方向。",
    cards: [
      { head: "01 市场扩展计划", body: "稳步进入更多潜力区域与细分蓝海市场，拓展国际买家与多元化高净值客户群体。" },
      { head: "02 AI 技术发展方向", body: "持续投资 AI 数据分析、智能房源匹配与自动化营销系统，实现更智能、更精准的房产交易。" },
      { head: "03 团队成长目标", body: "汇聚更多有志向、重专业的优秀经纪人，打造行业内极具口碑与影响力的顶尖房地产团队。" }
    ]
  },
  {
    part: "PART 08",
    title: "总结与号召",
    enTitle: "JOIN AVISION HOME",
    subtitle: "2027 启航换道 · 欢迎预约 1 对 1 咖啡约谈",
    lead: "无论您是正在考牌/刚入行的新人，还是寻求系统赋能与更好发展空间的资深经纪，Avision Home 都为您提供坚实平台。",
    cards: [
      { head: "我们的承诺 · Our Promise", body: "坚持专业、高效、无缝的服务体验，关注每一个交易细节，让客户在置业与售房全程安心无忧。" },
      { head: "核心竞争优势 · Why Clients Choose Us", body: "专业能力、创新技术与客户至上的服务理念，确保每位客户获得量身定制的卓越交付。" },
      { head: "加入我们 · Join Our Team", body: "2027 年度招募开放：100% 灵活分佣方案 + 1 对 1 导师辅导 + 内部 AI 营销中心 + 白金楼花通道，欢迎预约咖啡私聊。" }
    ]
  }
];

async function renderRecruitingStudio(canvas, agent, cw) {
  const rKey = state.recruitColorway || "blue";
  const rCw = COLORWAYS[rKey] || COLORWAYS.blue;
  const isWhite = rKey === "white";
  const primary = isWhite ? "#112041" : rCw.primary;
  const secondary = isWhite ? "#475569" : (rCw.secondary || "#64748b");
  const gold = "#b8964e";

  if (state.recruitTplMode === "deck") {
    // 16:9 2027 Company Introduction & Recruiting Deck (8 Chapters)
    const W = 1600, H = 900;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    const chIdx = Math.max(0, Math.min(7, (state.recruitDeckPage || 1) - 1));
    const ch = COMPANY_2027_CHAPTERS[chIdx];

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, W, H);

    // Left Brand Sidebar
    const sideW = 500;
    const sGrad = ctx.createLinearGradient(0, 0, sideW, H);
    sGrad.addColorStop(0, primary);
    sGrad.addColorStop(1, isWhite ? "#1e3a6e" : "#0b1528");
    ctx.fillStyle = sGrad;
    ctx.fillRect(0, 0, sideW, H);
    drawHalftoneWave(ctx, 0, 620, sideW, 260, "#ffffff", 0.12);

    const logo = getTintedLogo("#ffffff");
    if (logo) {
      const lh = 76, lw = (logo.width / logo.height) * lh;
      ctx.drawImage(logo, 48, 44, lw, lh);
    }

    ctx.fillStyle = "#facc15";
    drawFittedText(ctx, `${ch.part}  ·  ${ch.enTitle}`, 48, 176, sideW - 96, sz => `800 ${sz}px 'Montserrat', sans-serif`, 24, 15);

    ctx.fillStyle = "#ffffff";
    const mainTitle = (state.recruitCustomHeadline || "").trim() || ch.title;
    drawFittedText(ctx, mainTitle, 48, 250, sideW - 96, sz => `900 ${sz}px -apple-system, 'PingFang SC', sans-serif`, 58, 34);

    ctx.fillStyle = gold;
    ctx.fillRect(48, 276, 86, 5);

    ctx.fillStyle = "rgba(255,255,255,0.94)";
    const subTxt = (state.recruitCustomSub || "").trim() || ch.subtitle;
    drawWrappedLines(ctx, subTxt, 48, 328, sideW - 96, 36, "700 25px -apple-system, 'PingFang SC', sans-serif");

    ctx.fillStyle = "rgba(226,232,240,0.88)";
    drawWrappedLines(ctx, ch.lead, 48, 442, sideW - 96, 34, "400 21px -apple-system, 'PingFang SC', sans-serif");

    // Progress dots at bottom-left
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i === chIdx ? "#facc15" : "rgba(255,255,255,0.28)";
      ctx.beginPath();
      ctx.arc(54 + i * 21, H - 56, i === chIdx ? 7 : 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "rgba(255,255,255,0.82)";
    drawFittedText(ctx, `AVISION HOME 2027  ·  ${chIdx + 1} / 8`, 240, H - 50, sideW - 268, sz => `700 ${sz}px 'Montserrat', sans-serif`, 17, 13);

    // Right Content Area
    const rx = sideW + 52;
    const rw = W - rx - 52;
    ctx.fillStyle = primary;
    drawFittedText(ctx, `迈向卓越的房地产服务  ·  ${ch.part} ${ch.title}`, rx, 76, rw, sz => `800 ${sz}px -apple-system, 'PingFang SC', sans-serif`, 27, 17);

    const cards = ch.cards;
    const cols = cards.length === 4 ? 2 : 1;
    const isCompactDeck = cards.length >= 4;
    const gap = 24;
    const cardW = cols === 2 ? (rw - gap) / 2 : rw;
    const topY = 112;
    const areaH = H - topY - 128;
    const rows = Math.ceil(cards.length / cols);
    const cardH = (areaH - gap * (rows - 1)) / rows;

    cards.forEach((c, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cx = rx + col * (cardW + gap);
      const cy = topY + row * (cardH + gap);

      ctx.save();
      ctx.shadowColor = "rgba(15,23,42,0.06)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 4;
      roundRectPath(ctx, cx, cy, cardW, cardH, 18);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = primary;
      ctx.fillRect(cx + 28, cy + 30, 7, 34);
      drawFittedText(ctx, c.head, cx + 48, cy + 56, cardW - 76, sz => `800 ${sz}px -apple-system, 'PingFang SC', sans-serif`, isCompactDeck ? 28 : 32, 18);

      ctx.fillStyle = "#334155";
      const bodySz = isCompactDeck ? 23 : 26;
      const bodyLH = isCompactDeck ? 36 : 40;
      drawWrappedLines(ctx, c.body, cx + 28, cy + 108, cardW - 56, bodyLH, `500 ${bodySz}px -apple-system, 'PingFang SC', sans-serif`);
    });

    // Bottom Agent & Office Bar
    const footY = H - 98;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(sideW, footY, W - sideW, 98);
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(sideW, footY); ctx.lineTo(W, footY); ctx.stroke();

    ctx.fillStyle = primary;
    drawFittedText(ctx, `${agent.name} (${agent.title || "Broker"})  ·  ${agent.phone || OFFICE.tel}`, rx, footY + 40, rw, sz => `800 ${sz}px -apple-system, sans-serif`, 22, 15);
    ctx.fillStyle = "#64748b";
    drawFittedText(ctx, `${OFFICE.company}  ·  ${OFFICE.address}  ·  www.avisionhome.com`, rx, footY + 72, rw, sz => `500 ${sz}px -apple-system, sans-serif`, 18, 13);
    return;
  }

  // 8.5 x 11" Recruiting Flyer (2 Pages, grounded in Avision 合作模式与支持.pdf)
  const W = 1275, H = 1650;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const isFront = (state.recruitFlyerPage || 1) === 1;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Top Hero Header
  const heroH = 385;
  const hGrad = ctx.createLinearGradient(0, 0, W, heroH);
  hGrad.addColorStop(0, primary);
  hGrad.addColorStop(1, isWhite ? "#1e3a6e" : "#0b1528");
  ctx.fillStyle = hGrad;
  ctx.fillRect(0, 0, W, heroH);
  drawHalftoneWave(ctx, W - 460, 40, 440, 300, "#ffffff", 0.10);

  const logo = getTintedLogo("#ffffff");
  if (logo) {
    const lh = 84, lw = (logo.width / logo.height) * lh;
    ctx.drawImage(logo, 72, 46, lw, lh);
  }

  ctx.fillStyle = "#facc15";
  ctx.font = "800 21px 'Montserrat', sans-serif";
  ctx.fillText(isFront ? "GROW WITH THE RIGHT SYSTEM · JOIN AVISION HOME REALTY" : "SYSTEM DESIGNED FOR MOMENTUM · OUR ACHIEVEMENTS", 72, 176);

  ctx.fillStyle = "#ffffff";
  const heroTitle = (state.recruitCustomHeadline || "").trim() || (isFront ? "MEET YOUR NEW TEAM!" : "WHY AVISION HOME?");
  drawFittedText(ctx, heroTitle, 72, 246, W - 144, sz => `900 ${sz}px 'Montserrat', 'Arial Black', sans-serif`, 64, 34);

  ctx.fillStyle = "rgba(255,255,255,0.90)";
  const heroSub = (state.recruitCustomSub || "").trim() || (isFront
    ? "Avision Home Realty Inc. isn't simply hiring. We provide a proven growth path, practical tools, and a team culture that treats debriefs as a habit — so your effort turns into predictable results."
    : "Spend time on clients and closings. Everything else is covered by consistent lead routing, CRM milestones, checklists, templates, and hands-on leadership.");
  drawWrappedLines(ctx, heroSub, 72, 286, W - 144, 34, "400 23px 'Montserrat', 'PingFang SC', sans-serif");

  if (isFront) {
    // OUR FOCUS (6-Card Grid)
    ctx.fillStyle = primary;
    ctx.font = "900 34px 'Montserrat', sans-serif";
    ctx.fillText("OUR FOCUS · 六大核心赋能支持", 72, 452);
    ctx.fillStyle = gold;
    ctx.fillRect(72, 468, 108, 5);

    const cardW = (W - 144 - 28) / 2;
    const cardH = 224;
    RECRUIT_FOCUS_ITEMS.forEach((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = 72 + col * (cardW + 28);
      const cy = 500 + row * (cardH + 22);

      ctx.save();
      roundRectPath(ctx, cx, cy, cardW, cardH, 16);
      ctx.fillStyle = "#f8fafc";
      ctx.fill();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = primary;
      roundRectPath(ctx, cx + 24, cy + 22, 52, 38, 8);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 19px 'Montserrat', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(item.tag, cx + 50, cy + 48);
      ctx.textAlign = "left";

      ctx.fillStyle = primary;
      drawFittedText(ctx, item.title, cx + 90, cy + 49, cardW - 114, sz => `900 ${sz}px 'Montserrat', sans-serif`, 25, 16);
      ctx.fillStyle = gold;
      drawFittedText(ctx, item.sub, cx + 24, cy + 92, cardW - 48, sz => `700 ${sz}px -apple-system, 'PingFang SC', sans-serif`, 19.5, 14);
      ctx.fillStyle = "#334155";
      drawWrappedLines(ctx, item.desc, cx + 24, cy + 132, cardW - 48, 32, "500 22px -apple-system, 'PingFang SC', sans-serif");
    });
  } else {
    // OUR ACHIEVEMENTS (5 Pillars)
    ctx.fillStyle = primary;
    ctx.font = "900 34px 'Montserrat', sans-serif";
    ctx.fillText("OUR ACHIEVEMENTS · 团队交付与实战支持", 72, 452);
    ctx.fillStyle = gold;
    ctx.fillRect(72, 468, 108, 5);

    const rowH = 136;
    RECRUIT_ACHIEVEMENTS.forEach((item, idx) => {
      const cy = 496 + idx * (rowH + 16);
      ctx.save();
      roundRectPath(ctx, 72, cy, W - 144, rowH, 16);
      ctx.fillStyle = "#f8fafc";
      ctx.fill();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = primary;
      ctx.beginPath();
      ctx.arc(124, cy + rowH / 2, 31, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 22px 'Montserrat', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(item.num, 124, cy + rowH / 2 + 8);
      ctx.textAlign = "left";

      ctx.fillStyle = primary;
      drawFittedText(ctx, item.title, 178, cy + 50, W - 274, sz => `900 ${sz}px 'Montserrat', sans-serif`, 26, 16);
      ctx.fillStyle = "#334155";
      drawWrappedLines(ctx, item.desc, 178, cy + 88, W - 274, 30, "500 21.5px -apple-system, 'PingFang SC', sans-serif");
    });
  }

  // Bottom CTA + Agent Contact Card + Brokerage Footer
  const ctaY = 1270;
  ctx.fillStyle = "#f1f5f9";
  roundRectPath(ctx, 72, ctaY, W - 144, 222, 18);
  ctx.fill();
  ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 1.5; ctx.stroke();

  const avImg = await loadImage(agent.avatar_data || "");
  if (avImg) {
    drawPortraitInCircle(ctx, avImg, 168, ctaY + 111, 72, 4, "#ffffff");
  }

  const tx = avImg ? 268 : 108;
  const maxCtaW = W - 284 - tx;
  ctx.fillStyle = primary;
  drawFittedText(ctx, "READY TO START?  " + (state.recruitCtaText || "Book A Coffee Chat"), tx, ctaY + 54, maxCtaW, sz => `900 ${sz}px 'Montserrat', 'PingFang SC', sans-serif`, 26, 13);
  ctx.fillStyle = "#1e293b";
  drawFittedText(ctx, `${agent.name}  ·  ${agent.title || "Broker of Record"}`, tx, ctaY + 102, maxCtaW, sz => `800 ${sz}px 'Montserrat', sans-serif`, 27, 16);
  ctx.fillStyle = "#475569";
  drawFittedText(ctx, `Tel: ${agent.phone || OFFICE.tel}   ·   Email: ${agent.email || "info@avisionhome.com"}`, tx, ctaY + 146, maxCtaW, sz => `600 ${sz}px 'Montserrat', sans-serif`, 22, 14);
  if (agent.wechat) {
    drawFittedText(ctx, `WeChat: ${agent.wechat}   ·   www.avisionhome.com`, tx, ctaY + 184, maxCtaW, sz => `600 ${sz}px 'Montserrat', sans-serif`, 21, 14);
  }

  if (agent.qr_data) {
    const qrImg = await loadImage(agent.qr_data);
    if (qrImg) {
      ctx.fillStyle = "#ffffff";
      roundRectPath(ctx, W - 256, ctaY + 29, 164, 164, 10);
      ctx.fill();
      ctx.drawImage(qrImg, W - 248, ctaY + 37, 148, 148);
    }
  } else {
    drawQR(ctx, agent.qr_url || "https://www.avisionhome.com", W - 256, ctaY + 29, 164);
  }

  ctx.fillStyle = primary;
  ctx.fillRect(0, H - 114, W, 114);
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 24px 'Montserrat', sans-serif";
  ctx.fillText("AVISION HOME REALTY INC., Brokerage", 72, H - 64);
  ctx.fillStyle = "rgba(255,255,255,0.86)";
  ctx.font = "500 19px 'Montserrat', sans-serif";
  ctx.fillText("1A-7100 Warden Ave, Markham, ON L3R 8B5  ·  905-531-3388  ·  www.avisionhome.com", 72, H - 30);
}

function drawWrappedLines(ctx, text, x, y, maxW, lineH, fontStr) {
  ctx.font = fontStr;
  const str = String(text || "");
  if (!str) return;
  const tokens = /[\u4e00-\u9fff]/.test(str) ? str.split("") : str.split(/(\s+)/);
  let line = "";
  let curY = y;
  for (const tok of tokens) {
    const test = line + tok;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line.trimEnd(), x, curY);
      line = tok.trimStart();
      curY += lineH;
    } else {
      line = test;
    }
  }
  if (line.trim()) ctx.fillText(line.trimEnd(), x, curY);
}

window.downloadRecruitingPDF = async function () {
  const agent = getCurrentAgent();
  const cw = COLORWAYS[state.recruitColorway || "blue"] || COLORWAYS.blue;
  const isDeck = state.recruitTplMode === "deck";
  const totalPages = isDeck ? 8 : 2;
  const widthIn = isDeck ? 16 : 8.5;
  const heightIn = isDeck ? 9 : 11;
  const offCanvas = document.createElement("canvas");
  const pages = [];
  const prevFlyer = state.recruitFlyerPage;
  const prevDeck = state.recruitDeckPage;

  try {
    for (let p = 1; p <= totalPages; p++) {
      if (isDeck) state.recruitDeckPage = p;
      else state.recruitFlyerPage = p;
      await renderRecruitingStudio(offCanvas, agent, cw);
      const dataUrl = offCanvas.toDataURL("image/jpeg", 0.93);
      const b64 = dataUrl.split(",")[1];
      const binStr = atob(b64);
      const bytes = new Uint8Array(binStr.length);
      for (let j = 0; j < binStr.length; j++) bytes[j] = binStr.charCodeAt(j);
      pages.push({ bytes, pxW: offCanvas.width, pxH: offCanvas.height, widthIn, heightIn });
    }
  } finally {
    state.recruitFlyerPage = prevFlyer;
    state.recruitDeckPage = prevDeck;
  }

  const blob = buildMultiPagePdfFromJpegs(pages);
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const fname = isDeck
    ? `Avision_2027_Company_Brochure_${(agent.name || "Team").replace(/\s+/g, "_")}_${stamp}.pdf`
    : `Avision_Recruiting_Flyer_${(agent.name || "Team").replace(/\s+/g, "_")}_${stamp}.pdf`;
  if (window.isGoogleDriveConfigured && window.isGoogleDriveConfigured()) {
    toast("☁️ 正在将招聘画册 PDF 存入 Google Drive「招募与公司简介」...");
    const uploaded = await window.uploadBlobToGoogleDrive(blob, fname, "招募与公司简介", null);
    if (uploaded) return;
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.download = fname;
  a.href = url;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  toast(`已生成 ${totalPages} 页 PDF：${fname}`);
};

function renderDrawerContent() {
  const l = getCurrentListing();
  const a = getCurrentAgent();
  const copy = generateSocialCopy(l, a);

  if ((state.mktSub === "cards" || state.mktSub === "signs" || state.mktSub === "package" || state.mktSub === "recruiting") && (state.railTab === "sync" || state.railTab === "copy")) {
    state.railTab = "edit";
  }
  if (state.railTab === "sync") {
    return `
      <div class="drawer-heading">🔄 同步公司房源与经纪</div>
      <div class="fg"><label>选择公司房源</label>
        <select class="inp" onchange="state.selectedListingId=Number(this.value); renderApp();">
          ${state.listings.map(x => `<option value="${x.id}" ${x.id === l.id ? "selected" : ""}>${x.address} (${x.status})</option>`).join("")}
        </select>
      </div>
      <div class="fg"><label>选择 Brokerage 经纪人</label>
        <select class="inp" onchange="state.selectedAgentId=Number(this.value); renderApp();">
          ${state.agents.map(x => `<option value="${x.id}" ${x.id === a.id ? "selected" : ""}>${x.name} (${x.title})</option>`).join("")}
        </select>
      </div>
      <div class="fg"><label>快捷更改当前房源 Status</label>
        <select class="inp" onchange="changeListingStatus(${l.id}, this.value)">
          ${LISTING_STATUSES.map(st => `<option ${l.status === st ? "selected" : ""}>${st}</option>`).join("")}
        </select>
      </div>
      <div class="fg"><label>上传/替换当前房源照片</label>
        <input type="file" accept="image/*" multiple class="inp" onchange="onUploadStudioPhoto(this)" />
      </div>
      <button class="btn btn-primary" style="width:100%;margin-top:6px;" onclick="renderActiveStudioCanvas(); toast('已同步最新房源与经纪数据');">🔄 立即刷新画布</button>
    `;
  }

  if (state.railTab === "style") {
    return `
      <div class="drawer-heading">🎨 官方配色与版式风格</div>
      <div class="fg"><label>Avision 官方原版色系（不可改设计）</label>
        <div class="colorway-pills">
          ${Object.entries(COLORWAYS).map(([k, v]) => `
            <button class="color-pill ${(state.mktSub === "cards" ? state.cardColorway : (state.mktSub === "signs" ? state.signColorway : state.posterColorway)) === k ? "active" : ""}"
              onclick="if(state.mktSub==='cards') state.cardColorway='${k}'; else if(state.mktSub==='signs') state.signColorway='${k}'; else state.posterColorway='${k}'; renderApp();">
              <span class="swatch" style="background:${v.primary};"></span>${v.name}
            </button>
          `).join("")}
        </div>
      </div>
      ${state.mktSub === "posters" ? `
        <div class="fg"><label>选择海报模板（含原版 + 新增）</label>
          <select class="inp" onchange="state.posterType=this.value; renderApp();">
            <option value="coming_soon" ${state.posterType === "coming_soon" ? "selected" : ""}>★ 官方原版 Coming Soon / Just Listed</option>
            <option value="wechat_moment" ${state.posterType === "wechat_moment" ? "selected" : ""}>★ 官方原版 朋友圈 / IG 方图</option>
            <option value="just_listed_banner" ${state.posterType === "just_listed_banner" ? "selected" : ""}>🆕 Just Listed 极简横幅海报</option>
            <option value="open_house_poster" ${state.posterType === "open_house_poster" ? "selected" : ""}>🆕 Open House 周末看房海报</option>
            <option value="sold_celebration" ${state.posterType === "sold_celebration" ? "selected" : ""}>🆕 Sold Over Asking 成交喜报</option>
          </select>
        </div>
      ` : ""}
      ${state.mktSub === "ppt" ? `
        <div class="fg"><label>PPT 封面/侧栏风格</label>
          <select class="inp" onchange="state.pptStyle=this.value; renderActiveStudioCanvas();">
            <option value="navy" ${state.pptStyle === "navy" ? "selected" : ""}>Avision 深海蓝</option>
            <option value="darkGreen" ${state.pptStyle === "darkGreen" ? "selected" : ""}>Avision 墨玉绿</option>
            <option value="charcoal" ${state.pptStyle === "charcoal" ? "selected" : ""}>Avision 高级灰绿</option>
          </select>
        </div>
      ` : ""}
    `;
  }

  if (state.railTab === "copy") {
    return `
      <div class="drawer-heading">✍️ 一键复制社媒/汇报文案</div>
      <div class="fg"><label>小红书 / IG 文案 <button class="btn btn-sm btn-outline" onclick="copyTextVal('drwXhs')">复制</button></label>
        <textarea id="drwXhs" style="min-height:160px;">${copy.xhs}</textarea>
      </div>
      <div class="fg"><label>微信朋友圈文案 <button class="btn btn-sm btn-outline" onclick="copyTextVal('drwWx')">复制</button></label>
        <textarea id="drwWx" style="min-height:90px;">${copy.wx}</textarea>
      </div>
      ${state.mktSub === "report" ? `
        <div class="fg"><label>发给卖家的周报话术 <button class="btn btn-sm btn-outline" onclick="copyTextVal('drwRpt')">复制</button></label>
          <textarea id="drwRpt" style="min-height:110px;">${copy.sellerRpt}</textarea>
        </div>
      ` : ""}
    `;
  }

  // Default: "edit" drawer tailored to active workshop
  if (state.mktSub === "posters") {
    return `
      <div class="drawer-heading">✏️ 房源海报内容编辑</div>
      <div class="fg"><label>海报模板</label>
        <select class="inp" onchange="state.posterType=this.value; renderApp();">
          <option value="coming_soon" ${state.posterType === "coming_soon" ? "selected" : ""}>★ 官方原版 Coming Soon / Just Listed</option>
          <option value="wechat_moment" ${state.posterType === "wechat_moment" ? "selected" : ""}>★ 官方原版 朋友圈 / IG 方图</option>
          <option value="just_listed_banner" ${state.posterType === "just_listed_banner" ? "selected" : ""}>🆕 Just Listed 极简横幅海报</option>
          <option value="open_house_poster" ${state.posterType === "open_house_poster" ? "selected" : ""}>🆕 Open House 周末看房海报</option>
          <option value="sold_celebration" ${state.posterType === "sold_celebration" ? "selected" : ""}>🆕 Sold Over Asking 成交喜报</option>
        </select>
      </div>
      <div class="fg"><label>房源状态 Status</label>
        <select class="inp" onchange="changeListingStatus(${l.id}, this.value)">
          ${LISTING_STATUSES.map(st => `<option ${l.status === st ? "selected" : ""}>${st}</option>`).join("")}
        </select>
      </div>
      ${state.posterType === "wechat_moment" ? `
        <div class="fg"><label>左上角标题</label><textarea class="inp" onfocus="pushUndo()" oninput="state.momentHeadlineTop=this.value; renderActiveStudioCanvas();">${state.momentHeadlineTop}</textarea></div>
        <div class="fg"><label>右下角标题</label><textarea class="inp" onfocus="pushUndo()" oninput="state.momentHeadlineBottom=this.value; renderActiveStudioCanvas();">${state.momentHeadlineBottom}</textarea></div>
      ` : `
        <div class="fg"><label>价格显示</label><input class="inp" value="${l.price || ""}" oninput="getCurrentListing().price=this.value; saveStore('${STORAGE_LISTINGS_KEY}', state.listings); renderActiveStudioCanvas();" /></div>
        <div class="fg"><label>房源卖点（每行一条）</label><textarea class="inp" oninput="getCurrentListing().highlights=this.value; saveStore('${STORAGE_LISTINGS_KEY}', state.listings); renderActiveStudioCanvas();">${l.highlights || ""}</textarea></div>
      `}
      <div class="fg"><label>更换房源照片</label><input type="file" accept="image/*" class="inp" onchange="onUploadStudioPhoto(this)" /></div>
    `;
  }
  if (state.mktSub === "weekly") {
    const activeCnt = state.listings.filter(x => !((x.status || "").toUpperCase().includes("SOLD") || (x.status || "").toUpperCase().includes("LEASED"))).length;
    const slCnt = state.listings.filter(x => (x.status || "").toUpperCase().includes("SOLD") || (x.status || "").toUpperCase().includes("LEASED")).length;
    const allPicks = getWeeklyPicks();
    const totalPages = Math.max(1, Math.ceil(allPicks.length / 9));
    const curPage = Math.min(Math.max(1, state.weeklyPage || 1), totalPages);
    return `
      <div class="drawer-heading">📋 周选合集设置</div>
      <div class="fg"><label>合集主标题</label><input class="inp" value="${state.weeklyTitle}" onfocus="pushUndo()" oninput="state.weeklyTitle=this.value; renderActiveStudioCanvas();" /></div>
      <div class="fg"><label>副标题</label><input class="inp" value="${state.weeklySub}" onfocus="pushUndo()" oninput="state.weeklySub=this.value; renderActiveStudioCanvas();" /></div>
      <div class="fg"><label>展示房源范围</label>
        <select class="inp" onchange="state.weeklyScope=this.value; state.weeklyPage=1; renderApp();">
          <option value="active" ${state.weeklyScope === "active" ? "selected" : ""}>🏷️ 在售 + 在租精选 (${activeCnt} 套)</option>
          <option value="sold_leased" ${state.weeklyScope === "sold_leased" ? "selected" : ""}>🏆 已售 + 已租战报 (${slCnt} 套)</option>
          <option value="all" ${state.weeklyScope === "all" ? "selected" : ""}>🏢 公司全部房源 (${state.listings.length} 套)</option>
          <option value="custom" ${state.weeklyScope === "custom" ? "selected" : ""}>✅ 自定义勾选 (${(state.weeklyIds || []).length} 套)</option>
        </select>
      </div>
      ${totalPages > 1 ? `
        <div class="fg"><label>合集分页（固定 1200×1600 每页最多 9 套）</label>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#f8fafc;padding:6px 10px;border-radius:10px;border:1px solid #cbd5e1;">
            <button class="btn btn-sm btn-outline" ${curPage <= 1 ? "disabled" : ""} onclick="state.weeklyPage=Math.max(1,${curPage}-1); renderApp();">◀ 上一页</button>
            <span style="font-size:0.8rem;font-weight:700;color:#1e293b;">第 ${curPage} / ${totalPages} 页</span>
            <button class="btn btn-sm btn-outline" ${curPage >= totalPages ? "disabled" : ""} onclick="state.weeklyPage=Math.min(${totalPages},${curPage}+1); renderApp();">下一页 ▶</button>
          </div>
        </div>
      ` : ""}
      <div class="fg"><label>自定义勾选房源（勾选即切换为自定义）</label>
        <div style="max-height:210px;overflow:auto;border:1px solid #e2e8f0;border-radius:10px;padding:8px;background:#f8fafc;display:flex;flex-direction:column;gap:6px;">
          ${state.listings.map(x => {
            const checked = (state.weeklyIds || []).includes(x.id);
            return `<label style="display:flex;align-items:center;gap:6px;font-size:0.75rem;color:#334155;cursor:pointer;">
              <input type="checkbox" ${checked ? "checked" : ""} onchange="state.weeklyScope='custom'; state.weeklyPage=1; if(this.checked){if(!state.weeklyIds.includes(${x.id}))state.weeklyIds.push(${x.id});}else{state.weeklyIds=state.weeklyIds.filter(id=>id!==${x.id});} renderApp();" />
              <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${x.address}</span>
              <span style="font-size:0.68rem;color:#64748b;">${x.status}</span>
            </label>`;
          }).join("")}
        </div>
      </div>
      <p style="font-size:0.75rem;color:#64748b;">画布固定 1200×1600：1-4 套大卡片、5-6 套双列三行、7-9 套三列九宫格，超过 9 套自动分页。</p>
    `;
  }
  if (state.mktSub === "holiday") {
    const isRental = state.holidayTheme === "rental_guide";
    return `
      <div class="drawer-heading">🎉 节日 / 干货模板</div>
      <div class="fg"><label>主题预设</label>
        <select class="inp" onchange="state.holidayTheme=this.value; if(this.value==='lunar'){state.holidayTitle='HAPPY LUNAR\\nNEW YEAR';}else if(this.value==='rate_cut'){state.holidayTitle='BANK OF CANADA\\nRATE UPDATE';}else if(this.value==='buyer_tips'){state.holidayTitle='5 TIPS FOR\\nGTA BUYERS';}else if(this.value==='christmas'){state.holidayTitle='MERRY CHRISTMAS\\n& HAPPY NEW YEAR';} renderApp();">
          <option value="christmas" ${state.holidayTheme === "christmas" ? "selected" : ""}>🎄 圣诞 & 新年问候</option>
          <option value="lunar" ${state.holidayTheme === "lunar" ? "selected" : ""}>🧧 农历新年祝福</option>
          <option value="rate_cut" ${state.holidayTheme === "rate_cut" ? "selected" : ""}>🏦 央行利率速递</option>
          <option value="buyer_tips" ${state.holidayTheme === "buyer_tips" ? "selected" : ""}>💡 买家置业干货</option>
          <option value="rental_guide" ${isRental ? "selected" : ""}>🏠 租赁 9 大服务指南（官方干货图）</option>
        </select>
      </div>
      ${isRental ? `
        <div class="fg"><label>受众视角</label>
          <select class="inp" onchange="state.rentalAudience=this.value; if(this.value==='landlord'){state.rentalTitle='Avision Home · 房东委托 9 大保障';state.rentalSubtitle='帮您严选优质租客 · 专业定价与租约管理';state.rentalPill='我们为房东提供……';}else if(this.value==='tenant'){state.rentalTitle='Avision Home · 租客找房 9 大护航';state.rentalSubtitle='帮您找幸福栖息地 · 安心签约不踩坑';state.rentalPill='我们为租客提供……';}else{state.rentalTitle='Avision Home · 租赁 9 大服务指南';state.rentalSubtitle='帮您找幸福栖息地 · 大多伦多专业租赁全流程护航';state.rentalPill='我们可以为您提供……';} renderApp();">
            <option value="official" ${state.rentalAudience === "official" ? "selected" : ""}>★ 官方原版（房东 / 租客通用）</option>
            <option value="landlord" ${state.rentalAudience === "landlord" ? "selected" : ""}>🔑 房东招租委托版</option>
            <option value="tenant" ${state.rentalAudience === "tenant" ? "selected" : ""}>🧳 租客安心找房版</option>
          </select>
        </div>
        <div class="fg"><label>官方 4 色配色</label>
          <div class="colorway-pills">
            ${Object.entries(COLORWAYS).map(([k, v]) => `<button class="color-pill ${state.posterColorway === k ? "active" : ""}" onclick="state.posterColorway='${k}'; renderApp();"><span class="swatch" style="background:${v.primary};"></span>${v.name}</button>`).join("")}
          </div>
        </div>
        <div class="fg"><label>顶部胶囊标签</label><input class="inp" value="${state.rentalPill}" onfocus="pushUndo()" oninput="state.rentalPill=this.value; renderActiveStudioCanvas();" /></div>
        <div class="fg"><label>主标题</label><input class="inp" value="${state.rentalTitle}" onfocus="pushUndo()" oninput="state.rentalTitle=this.value; renderActiveStudioCanvas();" /></div>
        <div class="fg"><label>副标题</label><input class="inp" value="${state.rentalSubtitle}" onfocus="pushUndo()" oninput="state.rentalSubtitle=this.value; renderActiveStudioCanvas();" /></div>
        <div class="fg"><label>9 大服务条目（每行一条：标题：说明）</label>
          <textarea class="inp" style="min-height:190px;font-size:0.78rem;line-height:1.45;" onfocus="pushUndo()" oninput="state.rentalItems=this.value; renderActiveStudioCanvas();">${state.rentalItems}</textarea>
        </div>
        <button class="btn btn-outline btn-sm" onclick="state.rentalAudience='official';state.rentalTitle='Avision Home · 租赁 9 大服务指南';state.rentalSubtitle='帮您找幸福栖息地 · 大多伦多专业租赁全流程护航';state.rentalPill='我们可以为您提供……';state.rentalItems='广泛客源基础：拥有广泛的客户网络和资源，能够迅速找到适合的租户或房源，为你提供更多选择\\n社区建议：能够提供关于不同社区的建议和比较，帮助你选择适合的居住区域，考虑到你的需求和偏好\\n法律和合同：了解租房过程中的法律要求和合同的内容。可以帮助你了解合同条款，确保你的权益得到保护。\\n问题解决：如果在租房过程中遇到任何问题，例如房屋维修、租客权利等，专家能够提供帮助和解决方案\\n谈判技巧：具备谈判租金和租约条件的技能，可以帮助你争取到合理的租金和灵活的租约条款\\n正确定价：专家能够准确评估市场租金，确保你不会支付过高的租金，同时也不会错失优质租房机会\\n租户筛选：有能力进行租户背景调查和筛选，以确保你的房产租给信誉良好、可靠的租户，减少出租风险\\n全周在线服务：专家能够全周七天在线提供服务，包括快速响应、安排看房和处理紧急情况等，保证租房过程的顺利进行\\n全面覆盖服务：无论是在租房市场的哪个阶段，专家能够提供全面覆盖的服务，从寻找房源、协商租约到租房管理和维护，确保你的租房经验无忧无虑。';renderApp();">恢复官方 9 大服务原版</button>
      ` : `
        <div class="fg"><label>大标题</label><textarea class="inp" onfocus="pushUndo()" oninput="state.holidayTitle=this.value; renderActiveStudioCanvas();">${state.holidayTitle}</textarea></div>
        <div class="fg"><label>正文内容</label><textarea class="inp" style="min-height:110px;" onfocus="pushUndo()" oninput="state.holidayBody=this.value; renderActiveStudioCanvas();">${state.holidayBody}</textarea></div>
      `}
    `;
  }
  if (state.mktSub === "precon") {
    return `
      <div class="drawer-heading">🏢 楼花推广项目</div>
      <div class="fg"><label>项目名称</label><input class="inp" value="${state.preconName}" oninput="state.preconName=this.value; renderActiveStudioCanvas();" /></div>
      <div class="row-2">
        <div class="fg"><label>开发商</label><input class="inp" value="${state.preconDev}" oninput="state.preconDev=this.value; renderActiveStudioCanvas();" /></div>
        <div class="fg"><label>城市</label><input class="inp" value="${state.preconCity}" oninput="state.preconCity=this.value; renderActiveStudioCanvas();" /></div>
      </div>
      <div class="fg"><label>起步价</label><input class="inp" value="${state.preconPrice}" oninput="state.preconPrice=this.value; renderActiveStudioCanvas();" /></div>
      <div class="fg"><label>VVIP 优惠与卖点</label><textarea class="inp" style="min-height:100px;" oninput="state.preconIncentives=this.value; renderActiveStudioCanvas();">${state.preconIncentives}</textarea></div>
      <div class="fg"><label>上传楼花效果图</label><input type="file" accept="image/*" class="inp" onchange="onUploadPreconImg(this)" /></div>
    `;
  }
  if (state.mktSub === "ppt") {
    return `
      <div class="drawer-heading">📊 Listing PPT 编辑 (第 ${state.pptPage}/8 页)</div>
      <div class="fg"><label>覆盖本页标题（留空则使用默认）</label><textarea class="inp" onfocus="pushUndo()" oninput="state.pptCustomTitle=this.value; renderActiveStudioCanvas();" placeholder="输入自定义标题...">${state.pptCustomTitle}</textarea></div>
      <div class="fg"><label>覆盖本页正文（留空则自动同步房源）</label><textarea class="inp" style="min-height:130px;" onfocus="pushUndo()" oninput="state.pptCustomBody=this.value; renderActiveStudioCanvas();" placeholder="输入自定义要点...">${state.pptCustomBody}</textarea></div>
      <button class="btn btn-outline btn-sm" onclick="state.pptCustomTitle=''; state.pptCustomBody=''; renderApp();">恢复本页默认数据</button>
    `;
  }
  if (state.mktSub === "brochure") {
    return `
      <div class="drawer-heading">🏡 Open House 册 (第 ${state.brochurePage}/4 页)</div>
      <div class="fg"><label>切换页面（1:1 官方四页版式）</label>
        <div class="colorway-pills">
          ${[1, 2, 3, 4].map(n => `<button class="color-pill ${state.brochurePage === n ? "active" : ""}" onclick="state.brochurePage=${n}; renderApp();">第 ${n} 页</button>`).join("")}
        </div>
      </div>
      <div class="fg"><label>主经纪人（封面左侧透明底人像）</label>
        <select class="inp" onchange="state.selectedAgentId=Number(this.value); renderApp();">
          ${state.agents.map(x => `<option value="${x.id}" ${x.id === a.id ? "selected" : ""}>${x.name} (${x.title})</option>`).join("")}
        </select>
      </div>
      <div class="fg"><label>联合经纪人 Co-list（可选加第二位经纪）</label>
        <select class="inp" onchange="state.brochureAgent2Id=this.value; renderApp();">
          <option value="none" ${state.brochureAgent2Id === "none" ? "selected" : ""}>仅单人经纪（默认）</option>
          ${state.agents.filter(x => x.id !== a.id).map(x => `<option value="${x.id}" ${String(state.brochureAgent2Id) === String(x.id) ? "selected" : ""}>Co-list: ${x.name} (${x.title})</option>`).join("")}
        </select>
      </div>
      <div class="fg"><label>House Tour 二维码框（默认空白相框，可上传新二维码）</label>
        <input type="file" accept="image/*" class="inp" onchange="const f=this.files&&this.files[0]; if(!f)return; const r=new FileReader(); r.onload=ev=>{state.brochureCustomQrData=ev.target.result; renderApp();}; r.readAsDataURL(f);" />
        ${state.brochureCustomQrData ? `<button class="btn btn-sm" style="margin-top:6px;" onclick="state.brochureCustomQrData=''; renderApp();">清空恢复空白相框</button>` : ""}
      </div>
      <div class="fg"><label>房源亮点文案（每行一条，冒号前自动加粗）</label><textarea class="inp" style="min-height:110px;" oninput="getCurrentListing().highlights=this.value; saveStore('${STORAGE_LISTINGS_KEY}', state.listings); renderActiveStudioCanvas();">${l.highlights || ""}</textarea></div>
            <div class="fg"><label>房源照片框显示模式</label>
        <label style="display:flex;align-items:center;gap:8px;font-weight:500;cursor:pointer;">
          <input type="checkbox" ${state.brochureBlankFrames ? "checked" : ""} onchange="state.brochureBlankFrames=this.checked; renderApp();" />
          <span>保留为空白相框（方便后期放新照片）</span>
        </label>
      </div>
<div class="fg"><label>上传多张房源照片（当前 ${(l.photos || []).length} 张，建议上传 10+ 张填满第 3 页 8 宫格）</label><input type="file" accept="image/*" multiple class="inp" onchange="onUploadStudioPhoto(this)" /></div>
    `;
  }
  if (state.mktSub === "farming") {
    const fSpec = getActivePrintSpec();
    return `
      <div class="drawer-heading">📬 Farming 社区营销物料</div>
      <div class="fg"><label>物料形式（非单一传单）</label>
        <div class="colorway-pills">
          <button class="color-pill ${state.farmingFormat === "flyer" ? "active" : ""}" onclick="state.farmingFormat='flyer'; renderApp();">📬 社区传单 (Flyer)</button>
          <button class="color-pill ${state.farmingFormat === "door_hanger" ? "active" : ""}" onclick="state.farmingFormat='door_hanger'; renderApp();">🚪 门挂 (Door Hanger)</button>
        </div>
      </div>
      <div class="fg"><label>正反面切换</label>
        <div class="colorway-pills">
          <button class="color-pill ${state.farmingSide === "front" ? "active" : ""}" onclick="state.farmingSide='front'; renderApp();">${state.farmingFormat === "door_hanger" ? "正面 (SOLD 战报)" : "正面（房源主打）"}</button>
          <button class="color-pill ${state.farmingSide === "back" ? "active" : ""}" onclick="state.farmingSide='back'; renderApp();">${state.farmingFormat === "door_hanger" ? "背面 (WHY US & 服务)" : "背面（免费估价 CTA）"}</button>
        </div>
      </div>
      ${state.farmingFormat === "door_hanger" ? `
        <div class="fg"><label>原挂牌价（划线价）</label><input class="inp" value="${state.dhListPrice}" onfocus="pushUndo()" oninput="state.dhListPrice=this.value; renderActiveStudioCanvas();" /></div>
        <div class="fg"><label>高价成交价</label><input class="inp" value="${state.dhSoldPrice}" onfocus="pushUndo()" oninput="state.dhSoldPrice=this.value; renderActiveStudioCanvas();" /></div>
        <div class="fg"><label>成交天数 (WITHIN X DAYS)</label><input class="inp" value="${state.dhWithinDays}" onfocus="pushUndo()" oninput="state.dhWithinDays=this.value; renderActiveStudioCanvas();" /></div>
      ` : `
        <div class="fg"><label>目标派发社区</label><input class="inp" value="${state.farmingArea}" oninput="state.farmingArea=this.value; renderActiveStudioCanvas();" /></div>
        <div class="fg"><label>区域成交战绩</label><textarea class="inp" oninput="state.farmingStats=this.value; renderActiveStudioCanvas();">${state.farmingStats}</textarea></div>
      `}
      ${fSpec ? `
        <div class="fg" style="margin-top:14px;padding:12px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;">
          <div style="font-weight:800;font-size:0.82rem;color:#0f172a;margin-bottom:8px;">🖨️ 印刷落地规格（可直接送印）</div>
          <div style="font-size:0.78rem;color:#334155;line-height:1.55;margin-bottom:8px;">
            <div><strong>成品尺寸：</strong>${fSpec.widthIn}" × ${fSpec.heightIn}"</div>
            <div><strong>推荐材质：</strong>${fSpec.material}</div>
          </div>
          <label style="display:flex;align-items:center;gap:6px;font-size:0.78rem;color:#1e293b;cursor:pointer;margin-bottom:10px;">
            <input type="checkbox" ${state.printBleed ? "checked" : ""} onchange="state.printBleed=this.checked; renderApp();" />
            <span>导出含 ${fSpec.bleedIn}" 出血位与裁切线 (Crop Marks)</span>
          </label>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-sm btn-primary" style="flex:1;" onclick="downloadPrintPDF()">📄 导出印厂 PDF</button>
            <button class="btn btn-sm btn-outline" style="flex:1;" onclick="downloadStudioCanvas()">⬇️ 2x 超清 PNG</button>
          </div>
        </div>
      ` : ``}
    `;
  }
  if (state.mktSub === "report") {
    return `
      <div class="drawer-heading">📈 卖家每周战报数据</div>
      <div class="row-2">
        <div class="fg"><label>社媒曝光</label><input class="inp" value="${state.reportImpressions}" oninput="state.reportImpressions=this.value; renderActiveStudioCanvas();" /></div>
        <div class="fg"><label>视频播放</label><input class="inp" value="${state.reportViews}" oninput="state.reportViews=this.value; renderActiveStudioCanvas();" /></div>
      </div>
      <div class="row-2">
        <div class="fg"><label>带看组数</label><input class="inp" value="${state.reportShowings}" oninput="state.reportShowings=this.value; renderActiveStudioCanvas();" /></div>
        <div class="fg"><label>开放屋访客</label><input class="inp" value="${state.reportVisitors}" oninput="state.reportVisitors=this.value; renderActiveStudioCanvas();" /></div>
      </div>
      <div class="fg"><label>本周反馈总结</label><textarea class="inp" style="min-height:110px;" oninput="state.reportNotes=this.value; renderActiveStudioCanvas();">${state.reportNotes}</textarea></div>
    `;
  }
  if (state.mktSub === "recruiting") {
    const isDeck = state.recruitTplMode === "deck";
    return `
      <div class="drawer-heading">🤝 招募传单 & 2027 公司简介册</div>
      <div class="fg"><label>模板类型</label>
        <div class="colorway-pills">
          <button class="color-pill ${!isDeck ? "active" : ""}" onclick="state.recruitTplMode='flyer'; renderApp();">📄 Recruiting 招募传单 (2页)</button>
          <button class="color-pill ${isDeck ? "active" : ""}" onclick="state.recruitTplMode='deck'; renderApp();">📘 2027 公司简介册 (8页)</button>
        </div>
      </div>
      <div class="fg"><label>${isDeck ? "章节导航 (8 大章节)" : "正反面切换"}</label>
        <div class="colorway-pills">
          ${isDeck ? COMPANY_2027_CHAPTERS.map((ch, idx) => `
            <button class="color-pill ${(state.recruitDeckPage || 1) === idx + 1 ? "active" : ""}" onclick="state.recruitDeckPage=${idx + 1}; renderApp();">${idx + 1}. ${ch.title}</button>
          `).join("") : `
            <button class="color-pill ${(state.recruitFlyerPage || 1) === 1 ? "active" : ""}" onclick="state.recruitFlyerPage=1; renderApp();">正面 · 6大核心支持</button>
            <button class="color-pill ${(state.recruitFlyerPage || 1) === 2 ? "active" : ""}" onclick="state.recruitFlyerPage=2; renderApp();">背面 · 5大系统保障</button>
          `}
        </div>
      </div>
      <div class="fg"><label>官方 4 色配色</label>
        <div class="colorway-pills">
          ${Object.entries(COLORWAYS).map(([k, v]) => `<button class="color-pill ${state.recruitColorway === k ? "active" : ""}" onclick="state.recruitColorway='${k}'; renderApp();"><span class="swatch" style="background:${v.primary};"></span>${v.name}</button>`).join("")}
        </div>
      </div>
      <div class="fg"><label>自定义主标题（留空用默认）</label>
        <input class="inp" placeholder="${isDeck ? "当前章节标题" : "MEET YOUR NEW TEAM!"}" value="${state.recruitCustomHeadline || ""}" onfocus="pushUndo()" oninput="state.recruitCustomHeadline=this.value; renderActiveStudioCanvas();" />
      </div>
      <div class="fg"><label>自定义副标题 / 引言（留空用默认）</label>
        <textarea class="inp" rows="2" placeholder="留空使用官方原版文案" onfocus="pushUndo()" oninput="state.recruitCustomSub=this.value; renderActiveStudioCanvas();">${state.recruitCustomSub || ""}</textarea>
      </div>
      ${!isDeck ? `
        <div class="fg"><label>底部约谈号召语 (CTA)</label>
          <input class="inp" value="${state.recruitCtaText || ""}" onfocus="pushUndo()" oninput="state.recruitCtaText=this.value; renderActiveStudioCanvas();" />
        </div>
      ` : ""}
      <div style="margin-top:12px;">
        <button class="btn btn-primary" style="width:100%;" onclick="downloadRecruitingPDF()">📄 一键导出全套 ${isDeck ? "8" : "2"} 页 PDF</button>
      </div>
    `;
  }
  if (state.mktSub === "package") {
    const cats = [...new Set(PACKAGE_ITEMS.map(x => x.category))];
    const selCount = (state.packageSelectedIds || []).length;
    return `
      <div class="drawer-heading">📦 经纪人全套物料包 PDF</div>
      <div class="fg"><label>出图经纪人</label>
        <select class="inp" onchange="switchActiveAgent(this.value)">
          ${state.agents.map(x => `<option value="${x.id}" ${x.id === a.id ? "selected" : ""}>${x.name} (${x.title})</option>`).join("")}
        </select>
      </div>
      <div class="fg"><label>统一品牌配色</label>
        <div class="colorway-pills">
          ${Object.entries(COLORWAYS).map(([k, v]) => `<button class="color-pill ${state.packageColorway === k ? "active" : ""}" onclick="state.packageColorway='${k}'; renderApp();"><span class="swatch" style="background:${v.primary};"></span>${v.name}</button>`).join("")}
        </div>
      </div>
      <div class="fg"><label>快捷预设</label>
        <div class="colorway-pills">
          <button class="color-pill" onclick="setPackagePreset('all')">全选 (${PACKAGE_ITEMS.length})</button>
          <button class="color-pill" onclick="setPackagePreset('essential')">个人基础包 (11)</button>
          <button class="color-pill" onclick="setPackagePreset('none')">清空</button>
        </div>
      </div>
      <div class="fg" style="display:flex;align-items:center;gap:8px;padding:8px 10px;background:#f8fafc;border-radius:8px;border:1px solid #e2e8f0;">
        <input type="checkbox" id="pkgBleedChk" style="width:auto;flex-shrink:0;margin:0;" ${state.packageBleed ? "checked" : ""} onchange="state.packageBleed=this.checked; renderApp();" />
        <label for="pkgBleedChk" style="margin:0;font-size:0.78rem;cursor:pointer;">含印厂出血位与裁切线 (Bleed & Crop Marks)</label>
      </div>
      ${cats.map(cat => `
        <div class="fg">
          <label>${cat}</label>
          <div style="display:flex;flex-direction:column;gap:5px;">
            ${PACKAGE_ITEMS.filter(it => it.category === cat).map(it => {
              const checked = (state.packageSelectedIds || []).includes(it.id);
              const isPrev = (state.packagePreviewId || "pkg_cover") === it.id;
              return `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;border-radius:8px;border:1px solid ${isPrev ? "#112041" : "#e2e8f0"};background:${isPrev ? "#eff6ff" : "#ffffff"};">
                  <label style="display:flex;align-items:center;gap:6px;margin:0;font-size:0.77rem;font-weight:600;cursor:pointer;flex:1;">
                    <input type="checkbox" style="width:auto;flex-shrink:0;margin:0;" ${checked ? "checked" : ""} onchange="togglePackageItem('${it.id}')" />
                    <span>${it.label}</span>
                  </label>
                  <button type="button" class="btn btn-sm btn-outline" style="padding:2px 7px;font-size:0.7rem;" onclick="state.packagePreviewId='${it.id}'; renderApp();">预览</button>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `).join("")}
      <div style="position:sticky;bottom:0;background:#ffffff;padding-top:10px;border-top:1px solid #e2e8f0;">
        <button class="btn btn-primary" style="width:100%;" onclick="downloadAgentMarketingPackagePDF()">📄 生成并下载合集 PDF (${selCount} 页)</button>
        <div id="pkgProgressText" style="font-size:0.75rem;color:#0f172a;text-align:center;margin-top:6px;font-weight:600;">${state.packageProgress || ""}</div>
      </div>
    `;
  }
  if (state.mktSub === "cards") {
    return `
      <div class="drawer-heading">🪪 官方原版名片 & 邮件签名</div>
      <div class="fg"><label>设计类型</label>
        <div class="colorway-pills">
          <button class="color-pill ${state.cardSide === "back" ? "active" : ""}" onclick="state.cardSide='back'; renderApp();">名片背面</button>
          <button class="color-pill ${state.cardSide === "front" ? "active" : ""}" onclick="state.cardSide='front'; renderApp();">名片正面</button>
          <button class="color-pill ${state.cardSide === "email_sign" ? "active" : ""}" onclick="state.cardSide='email_sign'; renderApp();">邮件签名</button>
        </div>
      </div>
      <div class="fg"><label>官方 4 色配色</label>
        <div class="colorway-pills">
          ${Object.entries(COLORWAYS).map(([k, v]) => `<button class="color-pill ${state.cardColorway === k ? "active" : ""}" onclick="state.cardColorway='${k}'; renderApp();"><span class="swatch" style="background:${v.primary};"></span>${v.name}</button>`).join("")}
        </div>
      </div>
      <div class="fg"><label>切换经纪人</label>
        <select class="inp" onchange="state.selectedAgentId=Number(this.value); renderApp();">
          ${state.agents.map(x => `<option value="${x.id}" ${x.id === a.id ? "selected" : ""}>${x.name} (${x.title})</option>`).join("")}
        </select>
      </div>
    `;
  }
  if (state.mktSub === "signs") {
    const signGroups = [
      ["路牌 & 挂牌", [
        ["for_sale_sign", "For Sale 竖版"],
        ["for_sale_square", "For Sale 方版"],
        ["oh_a_frame", "Open House A-Frame"],
        ["oh_lawn", "Open House 草地牌"],
        ["rider", "Rider 顶部挂牌"]
      ]],
      ["刀旗 & VVIP 展架", [
        ["feather_flag", "Open House 刀旗"],
        ["vvip_flag", "VVIP 楼花刀旗"],
        ["vvip_banner", "VVIP 展架易拉宝"],
        ["vvip_sandwich", "VVIP A-Frame"]
      ]],
      ["Open House 现场 & 文件夹", [
        ["remove_shoes", "请脱鞋提示牌"],
        ["no_toilet", "勿用洗手间"],
        ["lights_on", "请保持开灯"],
        ["oh_signin", "访客签到表"],
        ["door_hanger", "门挂 Door Hanger"],
        ["presentation_folder", "展示文件夹"]
      ]]
    ];
    return `
      <div class="drawer-heading">🪧 官方原版路牌、旗帜 & 现场物料</div>
      ${signGroups.map(([grp, items]) => `
        <div class="fg"><label>${grp}</label>
          <div class="colorway-pills">
            ${items.map(([k, lbl]) => `<button class="color-pill ${state.signType === k ? "active" : ""}" onclick="state.signType='${k}'; if('${k}'==='vvip_flag'||'${k}'==='vvip_banner'||'${k}'==='vvip_sandwich'){state.signHeadline='VVIP SALES EVENT';} else if('${k}'==='oh_a_frame'||'${k}'==='oh_lawn'||'${k}'==='feather_flag'){state.signHeadline='OPEN HOUSE';} else if('${k}'==='for_sale_sign'||'${k}'==='for_sale_square'){state.signHeadline='FOR SALE';} renderApp();">${lbl}</button>`).join("")}
          </div>
        </div>
      `).join("")}
      ${state.signType === "rider" ? `
        <div class="fg"><label>Rider 设计款式</label>
          <div class="colorway-pills">
            ${[
              ["branded", "官方镶框 Logo 版 (5色)"],
              ["red_open_house", "大红 Open House 横条"],
              ["red_sold_diamond", "菱格金线大红 SOLD"]
            ].map(([k, lbl]) => `<button class="color-pill ${state.riderStyle === k ? "active" : ""}" onclick="state.riderStyle='${k}'; if('${k}'==='red_open_house'){state.signHeadline='OPEN HOUSE'; state.riderSubline='Sat & Sun 2PM-4PM';} else if('${k}'==='red_sold_diamond'){state.signHeadline='SOLD';} renderApp();">${lbl}</button>`).join("")}
          </div>
        </div>
        ${state.riderStyle === "branded" ? `
          <div class="fg"><label>Rider 文案预设</label>
            <div class="colorway-pills">
              ${[
                ["open_house", "OPEN HOUSE", "OPEN HOUSE", "Sat & Sun 2-4PM"],
                ["coming_soon", "COMING SOON", "COMING SOON", ""],
                ["sold_firm", "SOLD FIRM", "SOLD FIRM", ""],
                ["sold_over_asking", "SOLD OVER ASKING", "SOLD OVER ASKING", ""],
                ["custom", "自定义", "", ""]
              ].map(([k, lbl, hl, sl]) => `<button class="color-pill ${state.riderPreset === k ? "active" : ""}" onclick="state.riderPreset='${k}'; if('${hl}'){state.signHeadline='${hl}';} if('${k}'==='open_house'){state.riderSubline='${sl}';} renderApp();">${lbl}</button>`).join("")}
            </div>
          </div>
          ${(state.riderPreset === "open_house" || state.riderPreset === "custom") ? `
            ${state.riderPreset === "custom" ? `<div class="fg"><label>大标题</label><input class="inp" value="${state.signHeadline}" onfocus="pushUndo()" oninput="state.signHeadline=this.value; renderActiveStudioCanvas();" /></div>` : ""}
            <div class="fg"><label>副标题 / 看房时间</label><input class="inp" value="${state.riderSubline}" onfocus="pushUndo()" oninput="state.riderSubline=this.value; renderActiveStudioCanvas();" /></div>
          ` : ""}
          <div class="fg"><label>官方 5 色配色</label>
            <div class="colorway-pills">
              ${[
                ["white", "Pure White", "#ffffff"],
                ["blue", "Navy Blue", "#112041"],
                ["green", "Charcoal Green", "#323a38"],
                ["darkGreen", "Deep Forest", "#0e241f"],
                ["red", "Classic Red", "#c80000"]
              ].map(([k, n, hex]) => `<button class="color-pill ${state.riderColorway === k ? "active" : ""}" onclick="state.riderColorway='${k}'; renderApp();"><span class="swatch" style="background:${hex};"></span>${n}</button>`).join("")}
            </div>
          </div>
        ` : state.riderStyle === "red_open_house" ? `
          <div class="fg"><label>大标题</label><input class="inp" value="${state.signHeadline}" onfocus="pushUndo()" oninput="state.signHeadline=this.value; renderActiveStudioCanvas();" /></div>
          <div class="fg"><label>看房时间预设</label>
            <div class="colorway-pills">
              ${["Sat & Sun 2PM-4PM", "Sat & Sun 2PM-5PM", "Sat & Sun 1PM-5PM"].map(t => `<button class="color-pill ${state.riderSubline === t ? "active" : ""}" onclick="state.riderSubline='${t}'; renderApp();">${t.replace("Sat & Sun ", "")}</button>`).join("")}
            </div>
          </div>
          <div class="fg"><label>自定义时间</label><input class="inp" value="${state.riderSubline}" onfocus="pushUndo()" oninput="state.riderSubline=this.value; renderActiveStudioCanvas();" /></div>
        ` : ``}
      ` : state.signType === "door_hanger" ? `
        <div class="fg"><label>门挂正反面</label>
          <div class="colorway-pills">
            <button class="color-pill ${state.doorHangerSide === "front" ? "active" : ""}" onclick="state.doorHangerSide='front'; renderApp();">正面 (COME IN!)</button>
            <button class="color-pill ${state.doorHangerSide === "back" ? "active" : ""}" onclick="state.doorHangerSide='back'; renderApp();">背面 (IN PROGRESS)</button>
          </div>
        </div>
        <div class="fg"><label>官方 4 色配色</label>
          <div class="colorway-pills">
            ${Object.entries(COLORWAYS).map(([k, v]) => `<button class="color-pill ${state.signColorway === k ? "active" : ""}" onclick="state.signColorway='${k}'; renderApp();"><span class="swatch" style="background:${v.primary};"></span>${v.name}</button>`).join("")}
          </div>
        </div>
      ` : (state.signType === "oh_a_frame" || state.signType === "oh_lawn") ? `
        <div class="fg"><label>箭头方向</label>
          <div class="colorway-pills">
            <button class="color-pill ${state.ohDirection === "right" ? "active" : ""}" onclick="state.ohDirection='right'; renderApp();">向右 &gt;&gt;&gt;</button>
            <button class="color-pill ${state.ohDirection === "left" ? "active" : ""}" onclick="state.ohDirection='left'; renderApp();">向左 &lt;&lt;&lt;</button>
          </div>
        </div>
        <div class="fg"><label>官方 4 色配色</label>
          <div class="colorway-pills">
            ${Object.entries(COLORWAYS).map(([k, v]) => `<button class="color-pill ${state.signColorway === k ? "active" : ""}" onclick="state.signColorway='${k}'; renderApp();"><span class="swatch" style="background:${v.primary};"></span>${v.name}</button>`).join("")}
          </div>
        </div>
      ` : (state.signType === "for_sale_sign" || state.signType === "for_sale_square") ? `
        <div class="fg"><label>大标题</label><input class="inp" value="${state.signHeadline}" onfocus="pushUndo()" oninput="state.signHeadline=this.value; renderActiveStudioCanvas();" /></div>
        <div class="fg"><label>官方 4 色配色</label>
          <div class="colorway-pills">
            ${Object.entries(COLORWAYS).map(([k, v]) => `<button class="color-pill ${state.signColorway === k ? "active" : ""}" onclick="state.signColorway='${k}'; renderApp();"><span class="swatch" style="background:${v.primary};"></span>${v.name}</button>`).join("")}
          </div>
        </div>
      ` : `
        <div class="fg"><label>官方 4 色配色</label>
          <div class="colorway-pills">
            ${Object.entries(COLORWAYS).map(([k, v]) => `<button class="color-pill ${state.signColorway === k ? "active" : ""}" onclick="state.signColorway='${k}'; renderApp();"><span class="swatch" style="background:${v.primary};"></span>${v.name}</button>`).join("")}
          </div>
        </div>
      `}
      <div class="fg" style="margin-top:14px;padding:12px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0;">
        <div style="font-weight:800;font-size:0.82rem;color:#0f172a;margin-bottom:8px;">🖨️ 印刷落地规格（可直接送印）</div>
        ${(() => {
          const ps = PRINT_SPECS[state.signType];
          if (!ps) return "";
          return `
            <div style="font-size:0.78rem;color:#334155;line-height:1.55;margin-bottom:8px;">
              <div><strong>成品尺寸：</strong>${ps.widthIn}" × ${ps.heightIn}"</div>
              <div><strong>推荐材质：</strong>${ps.material}</div>
            </div>
            <label style="display:flex;align-items:center;gap:6px;font-size:0.78rem;color:#1e293b;cursor:pointer;margin-bottom:10px;">
              <input type="checkbox" ${state.printBleed ? "checked" : ""} onchange="state.printBleed=this.checked; renderApp();" />
              <span>导出含 ${ps.bleedIn}" 出血位与裁切线 (Crop Marks)</span>
            </label>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="btn btn-sm btn-primary" style="flex:1;" onclick="downloadPrintPDF()">📄 导出印厂 PDF</button>
              <button class="btn btn-sm btn-outline" style="flex:1;" onclick="downloadStudioCanvas()">⬇️ 2x 超清 PNG</button>
            </div>
          `;
        })()}
      </div>
    `;
  }
  return `<div class="drawer-heading">工具面板</div>`;
}

function renderSocialThumbPreview(tplId, l) {
  const photo = (l.photos && l.photos[0]) || "";
  const bgStyle = photo ? `background-image:url('${photo}');background-size:cover;background-position:center;` : `background:linear-gradient(135deg,#cbd5e1,#94a3b8);`;
  const meta = getSocialMeta(l, tplId);
  if (tplId === "gradient_panel") {
    return `<div class="tpl-thumb" style="display:flex;flex-direction:column;background:#fff;">
      <div style="height:60%;${bgStyle}"></div>
      <div style="padding:5px 7px;text-align:left;background:linear-gradient(180deg,rgba(255,255,255,0.85),#fff);margin-top:-10px;">
        <div style="display:inline-block;background:#0f172a;color:#fff;font-size:6px;padding:1px 4px;border-radius:6px;font-weight:800;">${meta.badge}</div>
        ${meta.price ? `<div style="font-size:8px;font-weight:900;color:#0f172a;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${meta.price}</div>` : ""}
        <div style="font-size:6px;color:#475569;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:1px;">${l.address || ""}</div>
      </div>
    </div>`;
  }
  if (tplId === "photo_overlay") {
    return `<div class="tpl-thumb" style="${bgStyle}position:relative;">
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0.05) 30%,rgba(10,18,32,0.88) 100%);display:flex;flex-direction:column;justify-content:flex-end;padding:7px;text-align:left;">
        <div style="font-size:6px;color:#facc15;font-weight:800;">${meta.badge}</div>
        ${meta.price ? `<div style="font-size:8px;color:#fff;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${meta.price}</div>` : ""}
        <div style="font-size:6px;color:#e2e8f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${l.address || ""}</div>
      </div>
    </div>`;
  }
  if (tplId === "magazine_bold") {
    return `<div class="tpl-thumb" style="display:flex;flex-direction:column;background:#0b0f17;">
      <div style="height:56%;${bgStyle}"></div>
      <div style="padding:5px 7px;text-align:left;">
        <div style="font-size:8px;font-weight:900;color:#facc15;letter-spacing:0.3px;">${meta.badge}</div>
        ${meta.price ? `<div style="font-size:8px;font-weight:900;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${meta.price}</div>` : ""}
        <div style="font-size:6px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${l.address || ""}</div>
      </div>
    </div>`;
  }
  if (tplId === "four_grid") {
    return `<div class="tpl-thumb" style="display:flex;flex-direction:column;background:#fff;padding:3px;gap:3px;">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:2px;height:56%;">
        <div style="${bgStyle}border-radius:3px;"></div>
        <div style="${bgStyle}border-radius:3px;"></div>
        <div style="${bgStyle}border-radius:3px;"></div>
        <div style="${bgStyle}border-radius:3px;"></div>
      </div>
      <div style="padding:2px 4px;text-align:left;">
        <div style="font-size:8px;font-weight:900;color:#0f172a;">${l.price || "$2,550"}</div>
        <div style="font-size:6px;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${l.address || ""}</div>
      </div>
    </div>`;
  }
  if (tplId === "coming_soon") {
    return `<div class="tpl-thumb" style="background:linear-gradient(135deg,#112041,#4b5a75);padding:5px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;">
      <div style="font-size:7px;font-weight:900;color:#fff;text-align:right;">官方原版</div>
      <div style="height:54%;${bgStyle}border-radius:5px;"></div>
      <div style="background:rgba(255,255,255,0.92);border-radius:4px;padding:3px 5px;font-size:6px;color:#112041;font-weight:700;">Coming Soon 传单</div>
    </div>`;
  }
  if (tplId === "brand_editorial") {
    return `<div class="tpl-thumb" style="background:#112041;padding:5px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;">
      <div style="font-size:6px;font-weight:800;color:#939FB1;letter-spacing:0.4px;">AVISION</div>
      <div style="height:46%;${bgStyle}border-radius:4px;"></div>
      <div style="background:#fff;border-radius:4px;padding:3px 5px;border-top:2px solid #112041;">
        <div style="font-size:7px;font-weight:900;color:#112041;">${l.price || "$2,550"}</div>
        <div style="font-size:5px;color:#323232;">品牌双拼卡片</div>
      </div>
    </div>`;
  }
  if (tplId === "brand_arch") {
    return `<div class="tpl-thumb" style="background:#0A1E1A;padding:6px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">
      <div style="font-size:6px;font-weight:800;color:#989C9B;">AVISION</div>
      <div style="width:78%;height:56%;${bgStyle}border-radius:26px 26px 4px 4px;border:1.5px solid #415A55;"></div>
      <div style="font-size:7px;font-weight:900;color:#fff;">${l.price || "$2,550"}</div>
    </div>`;
  }
  if (tplId === "brand_minimal_frame") {
    return `<div class="tpl-thumb" style="background:#323a38;padding:6px;display:flex;">
      <div style="flex:1;border:1px solid #989C9B;padding:4px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;">
        <div style="height:62%;${bgStyle}"></div>
        <div>
          <div style="font-size:7px;font-weight:900;color:#fff;">${l.price || "$2,550"}</div>
          <div style="font-size:5px;color:#989C9B;">品牌极简画框</div>
        </div>
      </div>
    </div>`;
  }
  if (tplId === "brand_triptych") {
    return `<div class="tpl-thumb" style="background:#112041;padding:5px;display:flex;flex-direction:column;justify-content:space-between;gap:3px;text-align:left;">
      <div style="height:48%;${bgStyle}border-radius:3px;"></div>
      <div style="height:26%;display:grid;grid-template-columns:1fr 1fr;gap:3px;">
        <div style="${bgStyle}border-radius:3px;opacity:0.88;"></div>
        <div style="${bgStyle}border-radius:3px;opacity:0.76;"></div>
      </div>
      <div style="font-size:7px;font-weight:900;color:#fff;">${l.price || "$2,550"}</div>
    </div>`;
  }
  if (tplId === "classic_for_rent") {
    return `<div class="tpl-thumb" style="background:linear-gradient(135deg,#516279,#3f4e63);padding:4px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="background:#1a2a46;color:#fff;font-size:5px;font-weight:800;padding:1px 4px;">ADDRESS</span>
        <span style="color:#e2e8f0;font-size:7px;font-weight:900;">FOR RENT</span>
      </div>
      <div style="height:58%;${bgStyle}border-radius:4px;position:relative;border:2px solid #40526b;">
        <div style="position:absolute;top:3px;left:4px;background:#1d2b44;color:#fff;font-size:5px;font-weight:900;padding:2px 4px;border-radius:3px;">${l.price || "$2,300"}</div>
      </div>
      <div style="background:#374457;color:#fff;font-size:5px;font-weight:800;padding:2px 4px;border-radius:2px;">AVISION HOME · 905-531-3388</div>
    </div>`;
  }
  if (tplId === "classic_for_sale") {
    return `<div class="tpl-thumb" style="background:linear-gradient(135deg,#516279,#3f4e63);padding:4px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="background:#1a2a46;color:#fff;font-size:5px;font-weight:800;padding:1px 4px;">ADDRESS</span>
        <span style="color:#e2e8f0;font-size:7px;font-weight:900;">FOR SALE</span>
      </div>
      <div style="height:58%;${bgStyle}border-radius:4px;position:relative;">
        <div style="position:absolute;top:4px;right:0;background:#fff;color:#d97706;font-size:6px;font-weight:900;padding:1px 4px;border-radius:3px 0 0 3px;">${l.price || "$998,000"}</div>
      </div>
      <div style="background:#374457;color:#fff;font-size:5px;font-weight:800;padding:2px 4px;border-radius:2px;">AVISION HOME · 905-531-3388</div>
    </div>`;
  }
  if (tplId === "classic_coming_soon") {
    return `<div class="tpl-thumb" style="background:linear-gradient(135deg,#516279,#3f4e63);padding:4px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="background:#1a2a46;color:#fff;font-size:5px;font-weight:800;padding:1px 4px;">ADDRESS</span>
        <span style="color:#fff;font-size:6px;font-weight:900;">COMING SOON</span>
      </div>
      <div style="height:58%;${bgStyle}border-radius:4px;"></div>
      <div style="background:#374457;color:#fff;font-size:5px;font-weight:800;padding:2px 4px;border-radius:2px;">AVISION HOME · 905-531-3388</div>
    </div>`;
  }
  if (tplId === "classic_coming_soon_agent") {
    return `<div class="tpl-thumb" style="background:linear-gradient(135deg,#516279,#3f4e63);padding:4px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;position:relative;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="background:#1a2a46;color:#fff;font-size:5px;font-weight:800;padding:1px 4px;">ADDRESS</span>
        <span style="color:#fff;font-size:6px;font-weight:900;">COMING SOON</span>
      </div>
      <div style="height:56%;${bgStyle}border-radius:4px;position:relative;">
        <div style="position:absolute;top:0;right:0;background:#fff;color:#1e293b;font-size:5px;font-weight:800;padding:1px 4px;border-radius:0 0 0 4px;">${l.beds || 2}B · ${l.baths || 1}BA · ${l.parking || 1}P</div>
      </div>
      <div style="background:#374457;color:#fff;font-size:5px;font-weight:800;padding:2px 4px;border-radius:2px;">👤 经纪人个人名片底栏</div>
    </div>`;
  }
  if (tplId === "classic_sold") {
    return `<div class="tpl-thumb" style="background:linear-gradient(135deg,#516279,#3f4e63);padding:4px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;">
      <div style="display:flex;justify-content:flex-end;">
        <span style="background:#1a2a46;color:#fff;font-size:5px;font-weight:800;padding:1px 4px;">ADDRESS</span>
      </div>
      <div style="height:60%;${bgStyle}border-radius:5px;position:relative;">
        <div style="position:absolute;top:2px;left:4px;color:#facc15;font-size:11px;font-weight:900;text-shadow:0 1px 2px rgba(0,0,0,0.7);">SOLD</div>
        <div style="position:absolute;top:8px;right:0;background:rgba(255,255,255,0.92);color:#d97706;font-size:6px;font-weight:900;padding:1px 4px;border-radius:4px 0 0 4px;">${l.sold_price || l.price || "$2,080,000"}</div>
      </div>
      <div style="background:#374457;color:#fff;font-size:5px;font-weight:800;padding:2px 4px;border-radius:2px;">AVISION HOME · 905-531-3388</div>
    </div>`;
  }
  if (tplId === "classic_sold_over") {
    return `<div class="tpl-thumb" style="background:linear-gradient(135deg,#516279,#3f4e63);padding:4px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;">
      <div style="display:flex;justify-content:flex-end;">
        <span style="background:#1a2a46;color:#fff;font-size:5px;font-weight:800;padding:1px 4px;">ADDRESS</span>
      </div>
      <div style="height:60%;${bgStyle}border-radius:5px;position:relative;">
        <div style="position:absolute;top:2px;left:4px;color:#facc15;font-size:9px;font-weight:900;line-height:1;text-shadow:0 1px 2px rgba(0,0,0,0.7);">SOLD<br/><span style="font-size:5px;">OVER ASKING</span></div>
        <div style="position:absolute;top:12px;right:0;background:rgba(255,255,255,0.92);color:#d97706;font-size:6px;font-weight:900;padding:1px 4px;border-radius:4px 0 0 4px;">${l.sold_price || "$1,400,000"}</div>
      </div>
      <div style="background:#374457;color:#fff;font-size:5px;font-weight:800;padding:2px 4px;border-radius:2px;">AVISION HOME · 905-531-3388</div>
    </div>`;
  }
  if (tplId === "classic_leased") {
    return `<div class="tpl-thumb" style="background:linear-gradient(180deg,#fdfbf6,#ede1cd);padding:4px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;position:relative;overflow:hidden;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="color:#7a4e1d;font-size:8px;font-weight:900;">这套已租出</span>
        <span style="background:#b91c1c;color:#fff;font-size:5px;font-weight:900;padding:1px 4px;border-radius:6px;border:1px solid #f5df96;">已租出</span>
      </div>
      <div style="display:grid;grid-template-columns:1.8fr 1fr;gap:3px;height:52%;">
        <div style="${bgStyle}border-radius:3px;border:1px solid #fff;"></div>
        <div style="background:#fff;border-radius:3px;border:1px solid #c4a982;padding:2px;font-size:5px;color:#8a5a2b;font-weight:900;">${l.price || "$3,000"}</div>
      </div>
      <div style="background:#9e1313;color:#fff;font-size:5px;font-weight:900;padding:1px 4px;text-align:center;letter-spacing:1px;">已租出 已租出</div>
    </div>`;
  }
  if (tplId === "classic_leased_gold") {
    return `<div class="tpl-thumb" style="background:#36404e;padding:4px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;position:relative;overflow:hidden;">
      <div style="background:#1c2638;color:#fff;font-size:5px;font-weight:800;padding:1px 4px;width:72%;">${(l.address || "ADDRESS").slice(0, 18)}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;height:62%;border-radius:6px;overflow:hidden;position:relative;">
        <div style="${bgStyle}"></div>
        <div style="display:grid;grid-template-rows:1fr 1fr;">
          <div style="${bgStyle}filter:brightness(0.9);"></div>
          <div style="${bgStyle}filter:brightness(0.8);"></div>
        </div>
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transform:rotate(-8deg);font-size:14px;font-weight:900;color:#fbbf24;text-shadow:0 1px 3px rgba(0,0,0,0.75);letter-spacing:0.5px;">LEASED</div>
      </div>
      <div style="background:#3f4d62;color:#fff;font-size:5px;font-weight:800;padding:2px 4px;border-radius:2px;">AVISION HOME · 905-531-3388</div>
    </div>`;
  }
  return `<div class="tpl-thumb" style="background:#fff;padding:6px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;">
    <div style="font-size:8px;font-weight:900;color:#112041;line-height:1.1;">READY<br/>TO SELL</div>
    <div style="height:44%;${bgStyle}border-radius:14px 0 14px 0;border:2px solid #112041;"></div>
    <div style="font-size:7px;font-weight:900;color:#112041;text-align:right;">YOUR HOME</div>
  </div>`;
}

function renderSocialDrawerContent() {
  const l = getCurrentListing();
  const a = getCurrentAgent();
  const copy = generateSocialCopy(l, a);
  const tab = state.socialRailTab || "templates";

  if (tab === "listings") {
    return `
      <div class="drawer-heading">🏠 选择公司房源 <span style="font-size:0.72rem;color:#64748b;font-weight:600;">共 ${state.listings.length} 套</span></div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${state.listings.map(x => `
          <button type="button" onclick="selectSocialListing(${x.id})"
            style="text-align:left;padding:9px 10px;border-radius:10px;border:${x.id === l.id ? "2px solid #112041" : "1px solid #e2e8f0"};background:${x.id === l.id ? "#f1f5f9" : "#fff"};cursor:pointer;">
            <div style="font-size:0.8rem;font-weight:800;color:#0f172a;">${x.address}</div>
            <div style="font-size:0.72rem;color:#64748b;margin-top:2px;">${x.status} · ${x.price || ""} · MLS# ${x.mls_number || "-"}</div>
          </button>
        `).join("")}
      </div>
      <button class="btn btn-outline btn-sm" style="width:100%;margin-top:12px;" onclick="switchMainTab('listings')">➕ 去官网与房源新增 / 按 MLS# 建档</button>
    `;
  }

  if (tab === "photos") {
    const photos = l.photos || [];
    return `
      <div class="drawer-heading">🖼️ 房源照片与调色</div>
      ${photos.length === 0 ? `<p style="font-size:0.78rem;color:#64748b;margin-bottom:10px;">当前房源暂无照片，请点击下方上传。</p>` : `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
          ${photos.map((src, idx) => `
            <div onclick="state.socialPhotoIndex=${idx}; renderApp();"
              style="border-radius:8px;overflow:hidden;border:${(state.socialPhotoIndex % photos.length) === idx ? "2px solid #112041" : "1px solid #e2e8f0"};cursor:pointer;aspect-ratio:4/3;">
              <img src="${src}" style="width:100%;height:100%;object-fit:cover;display:block;" />
            </div>
          `).join("")}
        </div>
      `}
      <div class="fg"><label>照片调色滤镜（非破坏性实时渲染）</label>
        <div class="tpl-cat-pills">
          ${[
            ["none", "原图直出"],
            ["bright", "明亮通透"],
            ["warm", "暖金质感"],
            ["dramatic", "高级对比"]
          ].map(([fid, flbl]) => `
            <button type="button" class="tpl-cat-pill ${state.socialPhotoFilter === fid ? "active" : ""}"
              onclick="state.socialPhotoFilter='${fid}'; renderApp();">${flbl}</button>
          `).join("")}
        </div>
      </div>
      <div class="fg"><label>上传 / 追加房源照片</label>
        <input type="file" accept="image/*" multiple class="inp" onchange="onUploadStudioPhoto(this)" />
      </div>
    `;
  }

  if (tab === "text") {
    return `
      <div class="drawer-heading">T 排版文案实时编辑</div>
      ${state.socialTemplate === "wechat_moment" ? `
        <div class="fg"><label>左上角标题</label><textarea class="inp" onfocus="pushUndo()" oninput="state.momentHeadlineTop=this.value; renderActiveStudioCanvas();">${state.momentHeadlineTop}</textarea></div>
        <div class="fg"><label>右下角标题</label><textarea class="inp" onfocus="pushUndo()" oninput="state.momentHeadlineBottom=this.value; renderActiveStudioCanvas();">${state.momentHeadlineBottom}</textarea></div>
      ` : `
        <div class="fg"><label>角标文案（留空则自动按类型显示）</label><input class="inp" value="${state.socialCustomBadge || ""}" placeholder="例如：JUST LISTED · 独家代理" oninput="state.socialCustomBadge=this.value; renderActiveStudioCanvas();" /></div>
        ${(state.socialType === "coming_soon" || ["coming_soon", "classic_coming_soon", "classic_coming_soon_agent"].includes(state.socialTemplate)) ? `
          <div style="font-size:0.75rem;color:#64748b;background:#f1f5f9;padding:7px 10px;border-radius:8px;margin-bottom:10px;">✨ 即将上市模板不显示价格</div>
        ` : state.socialType === "sold" ? `
          <div class="fg"><label>成交价 (Sold Price · 仅显示成交价)</label><input class="inp" value="${l.sold_price || ""}" placeholder="例如：${l.price || "$898,000"}" oninput="getCurrentListing().sold_price=this.value; saveStore('${STORAGE_LISTINGS_KEY}', state.listings); renderActiveStudioCanvas();" /></div>
        ` : state.socialType === "sold_over" ? `
          <div class="row-2">
            <div class="fg"><label>原叫价 (Asking)</label><input class="inp" value="${l.price || ""}" placeholder="$898,000" oninput="getCurrentListing().price=this.value; saveStore('${STORAGE_LISTINGS_KEY}', state.listings); renderActiveStudioCanvas();" /></div>
            <div class="fg"><label>成交价 (Sold)</label><input class="inp" value="${l.sold_price || ""}" placeholder="$950,000" oninput="getCurrentListing().sold_price=this.value; saveStore('${STORAGE_LISTINGS_KEY}', state.listings); renderActiveStudioCanvas();" /></div>
          </div>
          ${state.socialTemplate === "classic_sold_over" ? `
            <div class="fg"><label>成交天数副标 (留空则不显示)</label><input class="inp" value="${l.sold_days !== undefined ? l.sold_days : "WITHIN 9 DAYS"}" placeholder="例如：WITHIN 9 DAYS" oninput="getCurrentListing().sold_days=this.value; saveStore('${STORAGE_LISTINGS_KEY}', state.listings); renderActiveStudioCanvas();" /></div>
          ` : ""}
        ` : `
          <div class="fg"><label>价格显示</label><input class="inp" value="${l.price || ""}" oninput="getCurrentListing().price=this.value; saveStore('${STORAGE_LISTINGS_KEY}', state.listings); renderActiveStudioCanvas();" /></div>
        `}
        <div class="fg"><label>街道地址</label><input class="inp" value="${l.address || ""}" oninput="getCurrentListing().address=this.value; saveStore('${STORAGE_LISTINGS_KEY}', state.listings); renderActiveStudioCanvas();" /></div>
        <div class="fg"><label>城市 / 区域</label><input class="inp" value="${l.city || ""}" oninput="getCurrentListing().city=this.value; saveStore('${STORAGE_LISTINGS_KEY}', state.listings); renderActiveStudioCanvas();" /></div>
        <div class="row-3">
          <div class="fg"><label>卧</label><input class="inp" value="${l.beds || ""}" oninput="getCurrentListing().beds=this.value; saveStore('${STORAGE_LISTINGS_KEY}', state.listings); renderActiveStudioCanvas();" /></div>
          <div class="fg"><label>卫</label><input class="inp" value="${l.baths || ""}" oninput="getCurrentListing().baths=this.value; saveStore('${STORAGE_LISTINGS_KEY}', state.listings); renderActiveStudioCanvas();" /></div>
          <div class="fg"><label>车位</label><input class="inp" value="${l.parking || ""}" oninput="getCurrentListing().parking=this.value; saveStore('${STORAGE_LISTINGS_KEY}', state.listings); renderActiveStudioCanvas();" /></div>
        </div>
        ${(state.socialTemplate === "coming_soon" || state.socialTemplate === "classic_leased" || state.socialTemplate === "classic_for_rent") ? `
          <div class="fg"><label>房源卖点（每行一条）</label><textarea class="inp" style="min-height:110px;" oninput="getCurrentListing().highlights=this.value; saveStore('${STORAGE_LISTINGS_KEY}', state.listings); renderActiveStudioCanvas();">${l.highlights || ""}</textarea></div>
        ` : ""}
      `}
    `;
  }

  if (tab === "elements") {
    return `
      <div class="drawer-heading">🎨 品牌色系、组件与导出</div>
      <div class="fg"><label>Avision 官方品牌色系</label>
        <div class="colorway-pills">
          ${Object.entries(COLORWAYS).map(([k, v]) => `
            <button class="color-pill ${state.posterColorway === k ? "active" : ""}"
              onclick="state.posterColorway='${k}'; renderApp();">
              <span class="swatch" style="background:${v.primary};"></span>${v.name}
            </button>
          `).join("")}
        </div>
      </div>
      <div class="fg" style="margin-top:12px;"><label>出图经纪人（可随时切换）</label>
        <select class="inp" onchange="state.selectedAgentId=Number(this.value); renderApp();">
          ${state.agents.map(x => `<option value="${x.id}" ${x.id === a.id ? "selected" : ""}>${x.name} (${x.title})</option>`).join("")}
        </select>
      </div>
      <div class="fg" style="display:flex;flex-direction:column;gap:9px;margin-top:12px;">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:0.8rem;font-weight:600;color:#0f172a;">
          <input type="checkbox" ${state.socialShowAvatar ? "checked" : ""} onchange="state.socialShowAvatar=this.checked; renderActiveStudioCanvas();" />
          显示出图经纪圆形头像（${a.name}）
        </label>
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:0.8rem;font-weight:600;color:#0f172a;">
          <input type="checkbox" ${state.socialShowQr ? "checked" : ""} onchange="state.socialShowQr=this.checked; renderActiveStudioCanvas();" />
          显示个人二维码
        </label>
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:0.8rem;font-weight:600;color:#0f172a;">
          <input type="checkbox" ${state.socialShowDisclaimer ? "checked" : ""} onchange="state.socialShowDisclaimer=this.checked; renderActiveStudioCanvas();" />
          显示底部经纪协会合规声明
        </label>
      </div>
      <div class="fg" style="margin-top:14px;"><label>导出格式</label>
        <div class="tpl-cat-pills">
          <button type="button" class="tpl-cat-pill ${state.socialExportFormat === "png" ? "active" : ""}" onclick="state.socialExportFormat='png'; renderApp();">PNG 无损高清</button>
          <button type="button" class="tpl-cat-pill ${state.socialExportFormat === "jpg" ? "active" : ""}" onclick="state.socialExportFormat='jpg'; renderApp();">JPG 社媒轻量</button>
        </div>
      </div>
    `;
  }

  if (tab === "upload") {
    return `
      <div class="drawer-heading">⬆️ 上传房源图 / 经纪头像</div>
      <div class="fg"><label>上传当前房源照片（支持多选）</label>
        <input type="file" accept="image/*" multiple class="inp" onchange="onUploadStudioPhoto(this)" />
      </div>
      <div class="fg"><label>上传 / 更换「${a.name}」的头像</label>
        <input type="file" accept="image/*" class="inp" onchange="onUploadAgentImg(this, 'avatar_data')" />
      </div>
      <div class="fg"><label>上传「${a.name}」自定义二维码</label>
        <input type="file" accept="image/*" class="inp" onchange="onUploadAgentImg(this, 'qr_data')" />
      </div>
    `;
  }

  if (tab === "copy") {
    return `
      <div class="drawer-heading">✍️ 一键生成三端社媒文案</div>
      <div class="fg"><label>小红书 / 中文 IG <button class="btn btn-sm btn-outline" onclick="copyTextVal('drwXhs')">复制</button></label>
        <textarea id="drwXhs" style="min-height:145px;">${copy.xhs}</textarea>
      </div>
      <div class="fg"><label>微信朋友圈短文案 <button class="btn btn-sm btn-outline" onclick="copyTextVal('drwWx')">复制</button></label>
        <textarea id="drwWx" style="min-height:80px;">${copy.wx}</textarea>
      </div>
      <div class="fg"><label>Instagram / FB 英文文案 <button class="btn btn-sm btn-outline" onclick="copyTextVal('drwEn')">复制</button></label>
        <textarea id="drwEn" style="min-height:125px;">${copy.en}</textarea>
      </div>
    `;
  }

  // Default: "templates"
  const cat = state.socialTplCat || "all";
  const visibleTpls = cat === "all" ? SOCIAL_TEMPLATES : SOCIAL_TEMPLATES.filter(t => (t.cats || []).includes(cat));
  return `
    <div class="drawer-heading">🎛️ 版式模板库 <span style="font-size:0.72rem;color:#64748b;font-weight:600;">${visibleTpls.length} 套</span></div>
    <div class="tpl-cat-pills">
      ${[
        ["all", "全部"],
        ["fixed", "🔒 固定状态"],
        ["universal", "✨ 全状态通用"],
        ["sale", "出售"],
        ["rent", "招租"],
        ["leased", "已租"],
        ["sold", "已售"]
      ].map(([cid, clbl]) => `
        <button type="button" class="tpl-cat-pill ${cat === cid ? "active" : ""}"
          onclick="state.socialTplCat='${cid}'; renderApp();">${clbl}</button>
      `).join("")}
    </div>
    <div class="tpl-grid-2">
      ${visibleTpls.map(tpl => `
        <button type="button" class="tpl-card ${state.socialTemplate === tpl.id ? "active" : ""}"
          onclick="selectSocialTemplate('${tpl.id}')">
          ${renderSocialThumbPreview(tpl.id, l)}
          <div class="tpl-name">${tpl.name}</div>
          <div class="tpl-tag ${tpl.fixedType ? "fixed" : "universal"}">${tpl.tag || ""}</div>
        </button>
      `).join("")}
    </div>
  `;
}

function renderMarketingSection() {
  const activeGroup = MKT_GROUPS.find(g => g.id === state.mktGroup) || MKT_GROUPS[0];
  const activeSub = activeGroup.items.find(i => i.id === state.mktSub) || activeGroup.items[0];
  const isVault = state.mktSub === "vault";
  const isSaved = state.mktSub === "saved";
  const isSocialStudio = state.mktSub === "posters";
  const curAgent = getCurrentAgent();
  const curListing = getCurrentListing();

  const hasPaging = state.mktSub === "ppt" || state.mktSub === "brochure" || state.mktSub === "farming" || state.mktSub === "recruiting";
  let pageLabel = "";
  if (state.mktSub === "ppt") pageLabel = `第 ${state.pptPage} / 8 页`;
  if (state.mktSub === "brochure") pageLabel = `第 ${state.brochurePage} / 4 页`;
  if (state.mktSub === "farming") pageLabel = state.farmingSide === "front" ? "第 1 / 2 页（正面）" : "第 2 / 2 页（背面）";
  if (state.mktSub === "recruiting") pageLabel = state.recruitTplMode === "deck" ? `第 ${state.recruitDeckPage} / 8 章` : `第 ${state.recruitFlyerPage} / 2 页`;

  return `
    <!-- Two-Tier Emily-Style Navigation -->
    <div class="mkt-nav-shell no-print">
      <div class="mkt-tier1">
        ${MKT_GROUPS.map(g => `
          <button class="tier1-btn ${state.mktGroup === g.id ? "active" : ""}" onclick="switchMktGroup('${g.id}')">
            <span>${g.label}</span>
            <span class="tier1-count">${g.items.length}</span>
          </button>
        `).join("")}
      </div>
      <div class="mkt-tier2">
        ${activeGroup.items.map(it => `
          <button class="tier2-btn ${state.mktSub === it.id ? "active" : ""}" onclick="switchMktSub('${it.id}')">${it.label}</button>
        `).join("")}
      </div>
    </div>

    ${isVault ? `
      <div class="card">
        <h2>🎨 Avision Home 官方原版设计资产库（直接同步自 Google Drive / Avision Home，零修改）</h2>
        <div class="assets-grid">
          ${OFFICIAL_ASSETS.map(a => `
            <div class="asset-card">
              <img src="${a.url}" alt="${a.filename}" />
              <div class="meta">
                <div><span class="badge">${a.category}</span><div style="margin-top:4px;font-weight:700;">${a.filename}</div></div>
                <a class="btn btn-sm btn-outline" href="${a.url}" download="${a.filename}">下载</a>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    ` : isSaved ? `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <h2 style="margin:0;">📁 已存营销素材快照（${state.savedAssets.length}）</h2>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a class="btn btn-sm btn-primary" href="${GDRIVE_POSTER_FOLDER_URL}" target="_blank" rel="noopener">☁️ 打开 Google Drive 海报库 ↗</a>
            <button class="btn btn-sm btn-outline" onclick="openGoogleDriveConfigModal()">⚙️ 设置 Drive 自动保存</button>
          </div>
        </div>
        ${state.savedAssets.length === 0 ? `<p style="color:#64748b;font-size:0.88rem;">暂无本地缓存素材。在任意设计工坊点击「☁️ 存到 Google Drive」可直接保存到云端（不占电脑空间）。</p>` : `
          <div class="assets-grid">
            ${state.savedAssets.map(s => `
              <div class="asset-card">
                <img src="${s.dataUrl}" alt="${s.title}" />
                <div class="meta">
                  <div><div style="font-weight:700;">${s.title}</div><div style="color:#64748b;font-size:0.7rem;">${s.date}</div></div>
                  <div style="display:flex;gap:4px;">
                    <button class="btn btn-sm btn-primary" onclick="uploadSavedSnapshotToGoogleDrive(${s.id}, this)" title="传到 Google Drive">☁️ Drive</button>
                    <a class="btn btn-sm btn-outline" href="${s.dataUrl}" download="Avision_${s.id}.png">下载</a>
                    <button class="btn btn-sm btn-danger" onclick="deleteSavedSnapshot(${s.id})">删</button>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        `}
      </div>
    ` : isSocialStudio ? `
      <div class="studio-shell">
        <div class="studio-banner no-print">
          <div>
            <div class="studio-banner-title">
              <span>Avision 社媒设计工作台</span>
              <span class="studio-pro-badge">PRO STUDIO</span>
            </div>
            <div class="studio-banner-sub">${curListing.address} · ${SOCIAL_SIZES.find(s => s.id === state.socialSize)?.w || 1080} × ${SOCIAL_SIZES.find(s => s.id === state.socialSize)?.h || 1080} px · ${curAgent.name}</div>
          </div>
          <div class="studio-banner-actions">
            <button class="btn-banner" onclick="performUndo()">↩️ 撤销</button>
            <button class="btn-banner" onclick="saveStudioCanvasToGoogleDrive(this)" title="直接上传到 Google Drive 海报库（不占电脑空间）">☁️ 存到 Drive</button>
            <button class="btn-banner" onclick="openGoogleDriveConfigModal()" title="设置 Google Drive 自动保存网址">⚙️</button>
            <button class="btn-banner" onclick="saveToVaultSnapshots()">💾 存素材</button>
            <button class="btn-banner" onclick="copyStudioCanvasToClipboard()">📋 复制图片</button>
            <button class="btn-banner-gold" onclick="downloadStudioCanvas()">⬇️ 导出 ${(state.socialExportFormat || "png").toUpperCase()}</button>
          </div>
        </div>
        <div class="studio-controls-bar no-print">
          <div class="ctrl-group">
            <span class="ctrl-lbl">房源</span>
            <select class="ctrl-select-pro" onchange="selectSocialListing(this.value)">
              ${state.listings.map(x => `<option value="${x.id}" ${x.id === curListing.id ? "selected" : ""}>${x.address} (${x.status})</option>`).join("")}
            </select>
          </div>
          <div class="ctrl-group">
            <span class="ctrl-lbl">类型</span>
            <select class="ctrl-pill-dark" onchange="selectSocialType(this.value)">
              ${SOCIAL_POST_TYPES.map(pt => `<option value="${pt.id}" ${state.socialType === pt.id ? "selected" : ""}>${pt.label}</option>`).join("")}
            </select>
            ${(() => {
              const activeTplObj = SOCIAL_TEMPLATES.find(t => t.id === state.socialTemplate);
              return activeTplObj && activeTplObj.fixedType
                ? `<span class="ctrl-lock-hint locked" title="当前模板绑定了固定状态，切换类型将自动切换至对应或通用模板">🔒 固定状态</span>`
                : `<span class="ctrl-lock-hint" title="当前通用模板支持自由切换任何状态">✨ 自由切换</span>`;
            })()}
          </div>
          <div class="ctrl-group">
            <span class="ctrl-lbl">画布尺寸</span>
            <select class="ctrl-select-pro" onchange="state.socialSize=this.value; renderApp();">
              ${SOCIAL_SIZES.map(sz => `<option value="${sz.id}" ${state.socialSize === sz.id ? "selected" : ""}>${sz.label}</option>`).join("")}
            </select>
          </div>
          <div class="ctrl-group">
            <span class="ctrl-lbl">模板语言</span>
            <select class="ctrl-pill-dark" onchange="state.socialLang=this.value; renderApp();">
              <option value="auto" ${state.socialLang === "auto" ? "selected" : ""}>🌐 自动(按平台)</option>
              <option value="en" ${state.socialLang === "en" ? "selected" : ""}>🇬🇧 纯英文 EN</option>
              <option value="zh" ${state.socialLang === "zh" ? "selected" : ""}>🇨🇳 纯中文 ZH</option>
            </select>
          </div>
          <div class="ctrl-group">
            <span class="ctrl-lbl">出图经纪</span>
            <select class="ctrl-pill-agent" onchange="switchActiveAgent(this.value)">
              ${state.agents.map(ag => `<option value="${ag.id}" ${ag.id === curAgent.id ? "selected" : ""}>${ag.name} (${ag.title})</option>`).join("")}
            </select>
          </div>
          <div class="ctrl-group">
            <span class="ctrl-lbl">品牌配色</span>
            <div style="display:flex;align-items:center;gap:5px;">
              ${Object.entries(COLORWAYS).map(([k, v]) => `
                <button type="button" title="${v.label}" onclick="state.posterColorway='${k}'; renderApp();"
                  style="width:24px;height:24px;border-radius:50%;border:${state.posterColorway === k ? "2.5px solid #38bdf8" : "1.5px solid rgba(255,255,255,0.45)"};background:${v.primary};cursor:pointer;box-shadow:${state.posterColorway === k ? "0 0 0 2px rgba(56,189,248,0.35)" : "none"};padding:0;transition:transform .12s;"
                ></button>
              `).join("")}
            </div>
          </div>
        </div>
        <div class="studio-body">
          <div class="icon-rail no-print">
            <button class="rail-btn ${state.socialRailTab === "templates" ? "active" : ""}" onclick="state.socialRailTab='templates'; renderApp();"><span class="rico">🎛️</span><span>模板</span></button>
            <button class="rail-btn ${state.socialRailTab === "listings" ? "active" : ""}" onclick="state.socialRailTab='listings'; renderApp();"><span class="rico">🏠</span><span>房源</span></button>
            <button class="rail-btn ${state.socialRailTab === "photos" ? "active" : ""}" onclick="state.socialRailTab='photos'; renderApp();"><span class="rico">🖼️</span><span>照片</span></button>
            <button class="rail-btn ${state.socialRailTab === "text" ? "active" : ""}" onclick="state.socialRailTab='text'; renderApp();"><span class="rico">T</span><span>文字</span></button>
            <button class="rail-btn ${state.socialRailTab === "elements" ? "active" : ""}" onclick="state.socialRailTab='elements'; renderApp();"><span class="rico">🎨</span><span>品牌</span></button>
            <button class="rail-btn ${state.socialRailTab === "upload" ? "active" : ""}" onclick="state.socialRailTab='upload'; renderApp();"><span class="rico">⬆️</span><span>上传</span></button>
            <button class="rail-btn ${state.socialRailTab === "copy" ? "active" : ""}" onclick="state.socialRailTab='copy'; renderApp();"><span class="rico">✍️</span><span>文案</span></button>
          </div>
          <div class="studio-drawer no-print">
            ${renderSocialDrawerContent()}
          </div>
          <div class="pro-stage">
            <div class="anim-pill-bar no-print">
              <span class="anim-bar-label">✨ 5秒动效</span>
              <div class="anim-mode-group">
                ${SOCIAL_ANIM_MODES.map(m => `
                  <button type="button" class="anim-mode-pill ${state.socialAnim === m.id ? "active" : ""}" data-mode="${m.id}" onclick="setSocialAnim('${m.id}')">${m.label}</button>
                `).join("")}
              </div>
              <button type="button" class="anim-replay-btn" onclick="replaySocialAnim()">▶ 重播 5 秒</button>
              <div class="anim-progress-wrap">
                <div class="anim-progress-track">
                  <div id="animProgressFill" class="anim-progress-fill" style="width:${((state.socialAnimElapsed || 5.0) / 5.0) * 100}%"></div>
                </div>
                <span id="animTimeLabel" class="anim-time-label">${(state.socialAnimElapsed || 5.0).toFixed(1)}s / 5.0s</span>
              </div>
              <button type="button" id="animExportBtn" class="anim-export-btn" ${state.socialAnimRecording ? "disabled" : ""} onclick="exportSocialVideo5s()">${state.socialAnimRecording ? "⏺ 录制中..." : "🎬 导出 5 秒视频"}</button>
            </div>
            <div class="canvas-frame-wrap zoom-${state.socialZoom || "fit"}">
              <canvas id="studioCanvas"></canvas>
              ${state.socialShowGuides ? `<div class="guide-overlay"><div class="guide-grid-lines"></div></div>` : ""}
            </div>
            <div class="canvas-hud no-print">
              <span>${SOCIAL_SIZES.find(s => s.id === state.socialSize)?.w || 1080} × ${SOCIAL_SIZES.find(s => s.id === state.socialSize)?.h || 1080} px</span>
              <button type="button" class="hud-btn ${state.socialShowGuides ? "active" : ""}" onclick="state.socialShowGuides=!state.socialShowGuides; renderApp();">📐 参考线</button>
              ${[["fit", "适合"], ["50", "50%"], ["75", "75%"], ["100", "100%"]].map(([zv, zl]) => `
                <button type="button" class="hud-btn ${(state.socialZoom || "fit") === zv ? "active" : ""}" onclick="state.socialZoom='${zv}'; renderApp();">${zl}</button>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    ` : `
      <div class="studio-shell">
        <div class="studio-topbar no-print">
          <div class="studio-title">
            <span>${activeSub.label}</span>
            ${hasPaging ? `
              <button class="btn btn-sm btn-outline" onclick="if(state.mktSub==='ppt') state.pptPage=Math.max(1,state.pptPage-1); else if(state.mktSub==='brochure') state.brochurePage=Math.max(1,state.brochurePage-1); else if(state.mktSub==='recruiting'){if(state.recruitTplMode==='deck') state.recruitDeckPage=Math.max(1,state.recruitDeckPage-1); else state.recruitFlyerPage=1;} else state.farmingSide='front'; renderApp();">‹ 上一页</button>
              <span style="font-size:0.84rem;color:#475569;">${pageLabel}</span>
              <button class="btn btn-sm btn-outline" onclick="if(state.mktSub==='ppt') state.pptPage=Math.min(8,state.pptPage+1); else if(state.mktSub==='brochure') state.brochurePage=Math.min(4,state.brochurePage+1); else if(state.mktSub==='recruiting'){if(state.recruitTplMode==='deck') state.recruitDeckPage=Math.min(8,state.recruitDeckPage+1); else state.recruitFlyerPage=2;} else state.farmingSide='back'; renderApp();">下一页 ›</button>
            ` : (state.mktSub === "cards" ? `<span style="font-size:0.8rem;color:#64748b;font-weight:600;">3.5" × 2" 官方名片 · ${curAgent.name}</span>` : (state.mktSub === "signs" && PRINT_SPECS[state.signType] ? `<span style="font-size:0.8rem;color:#64748b;font-weight:600;">${PRINT_SPECS[state.signType].widthIn}" × ${PRINT_SPECS[state.signType].heightIn}" 印厂规格 · ${curListing.address}</span>` : `<span style="font-size:0.8rem;color:#64748b;font-weight:600;">当前房源：${curListing.address}</span>`))}
          </div>
          <div class="studio-actions">
            <div class="ctrl-group" style="margin-right:4px;">
              <span class="ctrl-lbl">出图经纪</span>
              <select class="ctrl-pill-agent" onchange="switchActiveAgent(this.value)">
                ${state.agents.map(ag => `<option value="${ag.id}" ${ag.id === curAgent.id ? "selected" : ""}>${ag.name} (${ag.title})</option>`).join("")}
              </select>
            </div>
            <button class="btn btn-sm btn-outline" onclick="performUndo()">↩️ 撤销</button>
            <button class="btn btn-sm btn-outline" style="border-color:#2563eb;color:#1d4ed8;font-weight:700;" onclick="saveStudioCanvasToGoogleDrive(this)" title="直接保存到 Google Drive 海报库（不占电脑空间）">☁️ 存到 Google Drive</button>
            <button class="btn btn-sm btn-gold" onclick="saveToVaultSnapshots()">💾 存到素材库</button>
            ${(state.mktSub === "signs" || state.mktSub === "cards" || state.mktSub === "farming" || state.mktSub === "package" || state.mktSub === "recruiting") ? `
              ${state.mktSub === "package" ? `<button class="btn btn-sm btn-primary" onclick="downloadAgentMarketingPackagePDF()">📄 一键导出全套物料包 PDF (${(state.packageSelectedIds || []).length} 页)</button>` : (state.mktSub === "recruiting" ? `<button class="btn btn-sm btn-primary" onclick="downloadRecruitingPDF()">📄 导出全套多页 PDF</button>` : `<button class="btn btn-sm btn-outline" onclick="downloadPrintPDF()">📄 导出印厂 PDF</button>`)}
              <button class="btn btn-sm btn-primary" onclick="downloadStudioCanvas()">⬇️ 2x 超清 PNG</button>
            ` : `
              <button class="btn btn-sm btn-outline" onclick="window.print()">🖨️ 打印 / PDF</button>
              <button class="btn btn-sm btn-primary" onclick="downloadStudioCanvas()">⬇️ 导出高清 PNG</button>
            `}
          </div>
        </div>
        <div class="studio-body">
          <div class="icon-rail no-print">
            <button class="rail-btn ${(state.railTab === "edit" || ((state.mktSub === "cards" || state.mktSub === "signs" || state.mktSub === "package" || state.mktSub === "recruiting") && (state.railTab === "sync" || state.railTab === "copy"))) ? "active" : ""}" onclick="state.railTab='edit'; renderApp();"><span class="rico">✏️</span><span>编辑改字</span></button>
            ${(state.mktSub === "cards" || state.mktSub === "signs" || state.mktSub === "package" || state.mktSub === "recruiting") ? "" : `<button class="rail-btn ${state.railTab === "sync" ? "active" : ""}" onclick="state.railTab='sync'; renderApp();"><span class="rico">🔄</span><span>同步数据</span></button>`}
            <button class="rail-btn ${state.railTab === "style" ? "active" : ""}" onclick="state.railTab='style'; renderApp();"><span class="rico">🎨</span><span>排版风格</span></button>
            ${(state.mktSub === "cards" || state.mktSub === "signs" || state.mktSub === "package" || state.mktSub === "recruiting") ? "" : `<button class="rail-btn ${state.railTab === "copy" ? "active" : ""}" onclick="state.railTab='copy'; renderApp();"><span class="rico">✍️</span><span>社媒文案</span></button>`}
          </div>
          <div class="studio-drawer no-print">
            ${renderDrawerContent()}
          </div>
          <div class="checker-stage">
            <canvas id="studioCanvas"></canvas>
          </div>
        </div>
      </div>
    `}
  `;
}

function renderListingsHomepage() {
  const filtered = getFilteredListings();
  const saleCount = state.listings.filter(l => {
    const st = (l.status || "").toUpperCase();
    return l.deal_type !== "lease" && !st.includes("LEASE") && !st.includes("SOLD") && !isOffMarketStatus(st);
  }).length;
  const leaseCount = state.listings.filter(l => {
    const st = (l.status || "").toUpperCase();
    return st === "FOR LEASE" || (l.deal_type === "lease" && !st.includes("LEASED") && !st.includes("SOLD") && !isOffMarketStatus(st));
  }).length;
  const condCount = state.listings.filter(l => (l.status || "").toUpperCase().includes("CONDITIONAL")).length;
  const soldCount = state.listings.filter(l => (l.status || "").toUpperCase().includes("SOLD")).length;
  const leasedCount = state.listings.filter(l => (l.status || "").toUpperCase().includes("LEASED")).length;
  const offMarketCount = state.listings.filter(l => isOffMarketStatus((l.status || "").toUpperCase())).length;

  return `
    <div class="stats-row">
      <div class="stat-card"><div class="lbl">公司正在出售（For Sale）</div><div class="val">${saleCount}</div><div class="sub">含即将上市 / Open House</div></div>
      <div class="stat-card"><div class="lbl">公司正在出租（For Lease）</div><div class="val">${leaseCount}</div><div class="sub">住宅 / 公寓整租</div></div>
      <div class="stat-card"><div class="lbl">已售 Sold / 已租 Leased</div><div class="val">${soldCount} / ${leasedCount}</div><div class="sub">${soldCount} 套买卖成交 · ${leasedCount} 套成功出租</div></div>
      <div class="stat-card"><div class="lbl">Brokerage 经纪团队</div><div class="val">${state.agents.length}</div><div class="sub">当前执业经纪：${getCurrentAgent().name}</div></div>
    </div>

    <div class="toolbar-card">
      <div class="filter-pills">
        ${[
          ["all", `全部房源 (${state.listings.length})`],
          ["sale", `🏷️ 出售中 For Sale (${saleCount})`],
          ["lease", `🔑 出租中 For Lease (${leaseCount})`],
          ["coming", "✨ 即将上市"],
          ["oh", "🏡 Open House"],
          ["conditional", `⏳ 有条件成交 (${condCount})`],
          ["sold", `🏆 已售 Sold (${soldCount})`],
          ["leased", `✅ 已租 Leased (${leasedCount})`],
          ["offmarket", `⏸️ 暂停/撤盘 (${offMarketCount})`] 
        ].map(([id, lbl]) => `
          <button class="filter-pill ${state.listingFilter === id ? "active" : ""}" onclick="state.listingFilter='${id}'; renderApp();">${lbl}</button>
        `).join("")}
      </div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <select class="inp" style="width:180px;font-weight:700;" onchange="state.listingAgentFilter=this.value; renderApp();">
          <option value="all" ${state.listingAgentFilter === "all" ? "selected" : ""}>👤 全部代理经纪 (${state.listings.length})</option>
          <option value="unassigned" ${state.listingAgentFilter === "unassigned" ? "selected" : ""}>⏳ 待指派经纪 (${state.listings.filter(item => !item.agent_id).length})</option>
          ${state.agents.map(ag => {
            const cnt = state.listings.filter(item => Number(item.agent_id || 0) === ag.id).length;
            return `<option value="${ag.id}" ${String(state.listingAgentFilter) === String(ag.id) ? "selected" : ""}>${ag.name} (${cnt})</option>`;
          }).join("")}
        </select>
        <input class="inp" style="width:185px;" placeholder="搜索地址 / 城市 / MLS# / 经纪..." value="${state.listingSearch}" oninput="state.listingSearch=this.value; renderApp();" />
        <div style="display:flex;gap:6px;align-items:center;background:#f8fafc;padding:4px 6px;border-radius:10px;border:1px solid #cbd5e1;">
          <input id="homeQuickMls" class="inp" style="width:150px;padding:6px 10px;border:none;background:transparent;" placeholder="输入 MLS# 直接建档..." onkeydown="if(event.key==='Enter') quickCreateByMls(this.value)" />
          <button class="btn btn-sm btn-gold" onclick="quickCreateByMls(document.getElementById('homeQuickMls').value)">⚡ 按 MLS# 建立</button>
        </div>
        <button class="btn btn-primary" onclick="openListingModal(null)">➕ 新增公司房源</button>
        <button class="btn btn-outline btn-sm" onclick="resetToCompanyListings()" title="重置为公司最新挂牌">🔄 同步公司挂牌</button>
      </div>
    </div>

    <div class="listings-grid">
      ${filtered.map(l => {
        const s = (l.status || "").toUpperCase();
        const badgeCls = isOffMarketStatus(s) ? "offmarket" : (s.includes("CONDITIONAL") ? "cond" : (s.includes("LEASED") ? "leased" : (s.includes("LEASE") ? "lease" : (s.includes("SOLD") ? "sold" : (s.includes("OPEN") ? "oh" : (s.includes("COMING") || s.includes("即将") ? "coming" : (s.includes("REDUCED") ? "reduced" : (s.includes("ASSIGNMENT") ? "assign" : ""))))))));
        const thumb = (l.photos && l.photos[0]) ? `<img src="${l.photos[0]}" alt="${l.address}" />` : `<span>📷 暂未上传照片（可点编辑上传）</span>`;
        const ag = getListingAgent(l);
        const agAv = ag && ag.avatar_data
          ? `<img src="${ag.avatar_data}" alt="${ag.name}" class="listing-agent-av" />`
          : `<span class="listing-agent-av-ph">${ag ? (ag.name || "A").slice(0, 2).toUpperCase() : "AH"}</span>`;
        return `
          <div class="listing-card">
            <div class="listing-thumb">
              ${thumb}
              <span class="status-badge ${badgeCls}">${l.status}</span>
              ${l.price ? `<span class="price-tag">${l.price}</span>` : ""}
            </div>
            <div class="listing-body">
              <div>
                <div class="listing-title">${l.address}</div>
                <div class="listing-sub">${l.city}  ·  MLS# ${l.mls_number || "-"}</div>
              </div>
              <div class="listing-agent-chip ${ag ? "" : "unassigned"}">
                ${agAv}
                <span class="listing-agent-name">${ag ? `代理经纪：<strong>${ag.name}</strong>` : "🏢 公司挂牌 · <strong>待指派经纪</strong>"}</span>
                ${ag && ag.title ? `<span class="listing-agent-role">${ag.title}</span>` : ""}
              </div>
              <div class="listing-specs">
                <span>🛏 ${l.beds} 卧</span>
                <span>🛁 ${l.baths} 卫</span>
                <span>🚗 ${l.parking} 车位</span>
                ${l.open_house_time ? `<span>⏰ ${l.open_house_time}</span>` : ""}
              </div>
              <div class="listing-status-row">
                <label>快速改 Status：</label>
                <select class="inp" onchange="changeListingStatus(${l.id}, this.value)">
                  ${LISTING_STATUSES.map(st => `<option ${l.status === st ? "selected" : ""}>${st}</option>`).join("")}
                </select>
              </div>
              <div class="listing-status-row">
                <label>指派代理经纪：</label>
                <select class="inp" onchange="changeListingAgent(${l.id}, this.value)">
                  <option value="" ${!l.agent_id ? "selected" : ""}>— 待指派（公司挂牌）—</option>
                  ${state.agents.map(aOpt => `<option value="${aOpt.id}" ${Number(l.agent_id || 0) === aOpt.id ? "selected" : ""}>${aOpt.name}</option>`).join("")}
                </select>
              </div>
              <div class="shortcut-bar">
                <button class="btn btn-sm btn-primary" onclick="quickLaunch(${l.id}, 'posters')">✨ 生成海报</button>
                <button class="btn btn-sm btn-outline" onclick="quickLaunch(${l.id}, 'brochure')">🏡 OH 册</button>
                <button class="btn btn-sm btn-outline" onclick="quickLaunch(${l.id}, 'signs')">🪧 路牌</button>
                <button class="btn btn-sm btn-outline" onclick="quickLaunch(${l.id}, 'report')">📈 战报</button>
                <button class="btn btn-sm btn-outline" onclick="openListingModal(${l.id})">✏️</button>
                <button class="btn btn-sm btn-danger" onclick="deleteListing(${l.id})">🗑️</button>
              </div>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function renderAgentsTab() {
  const a = getCurrentAgent();
  return `
    <div class="card" style="margin-bottom:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <div>
          <h2 style="margin-bottom:2px;">👥 Avision Home 经纪人 Profile 库（助理出图一键切换）</h2>
          <p style="font-size:0.8rem;color:#64748b;">点击任意经纪人卡片上的「✅ 设为当前出图经纪」，即可在海报、名片、For Sale 路牌、Open House 册、PPT 中自动套用该经纪人资料与头像。</p>
        </div>
        <button class="btn btn-sm btn-navy" onclick="clearAgentFormForNew()">➕ 准备新建经纪档案</button>
      </div>
      <div class="agents-roster-grid">
        ${state.agents.map(ag => {
          const isCur = ag.id === a.id;
          const av = ag.avatar_data
            ? `<img src="${ag.avatar_data}" alt="${ag.name}" class="agent-av-img" />`
            : `<div class="agent-av-ph">${(ag.name || "A").slice(0, 2).toUpperCase()}</div>`;
          return `
            <div class="agent-roster-card ${isCur ? "active" : ""}">
              <div style="display:flex;gap:12px;align-items:center;">
                ${av}
                <div style="flex:1;min-width:0;">
                  <div style="font-weight:800;font-size:0.96rem;color:var(--navy);display:flex;align-items:center;gap:6px;">
                    <span>${ag.name}</span>
                    ${isCur ? `<span class="badge" style="background:var(--emily-green);color:#fff;">当前出图</span>` : ""}
                  </div>
                  <div style="font-size:0.74rem;color:#64748b;font-weight:700;">${ag.title || "BROKER"}</div>
                  <div style="font-size:0.78rem;color:#334155;margin-top:4px;">📞 ${ag.phone || "-"} · 💬 ${ag.wechat || "-"}</div>
                  <div style="font-size:0.74rem;color:#64748b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">✉️ ${ag.email || "-"}</div>
                </div>
              </div>
              <div style="display:flex;gap:6px;margin-top:10px;">
                <button class="btn btn-sm ${isCur ? "btn-primary" : "btn-outline"}" style="flex:1;" onclick="switchActiveAgent(${ag.id})">${isCur ? "✅ 当前使用中" : "🔄 切换为该经纪"}</button>
                <button class="btn btn-sm btn-outline" onclick="switchActiveAgent(${ag.id})">✏️</button>
                <button class="btn btn-sm btn-danger" onclick="deleteAgentProfile(${ag.id})">🗑️</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(360px, 1fr));gap:20px;">
      <div class="card">
        <h2>✏️ 编辑当前经纪人 Profile（${a.name}）</h2>
        <div class="fg"><label>切换要编辑的经纪人</label>
          <select class="inp" onchange="switchActiveAgent(this.value)">
            ${state.agents.map(x => `<option value="${x.id}" ${x.id === a.id ? "selected" : ""}>${x.name} (${x.title})</option>`).join("")}
          </select>
        </div>
        <div class="row-2">
          <div class="fg"><label>姓名 Name</label><input id="aName" class="inp" value="${a.name || ""}"></div>
          <div class="fg"><label>头衔 Title</label><input id="aTitle" class="inp" value="${a.title || "BROKER"}"></div>
        </div>
        <div class="row-2">
          <div class="fg"><label>电话 Phone</label><input id="aPhone" class="inp" value="${a.phone || ""}"></div>
          <div class="fg"><label>邮箱 Email</label><input id="aEmail" class="inp" value="${a.email || ""}"></div>
        </div>
        <div class="row-2">
          <div class="fg"><label>Instagram</label><input id="aIg" class="inp" value="${a.instagram || ""}"></div>
          <div class="fg"><label>微信号 WeChat</label><input id="aWechat" class="inp" value="${a.wechat || ""}"></div>
        </div>
        <div class="fg"><label>个人网站 / 二维码跳转链接</label><input id="aQrUrl" class="inp" value="${a.qr_url || "https://www.avisionhome.com"}"></div>
        <div class="row-2">
          <div class="fg"><label>上传经纪头像（用于名片与路牌）</label><input type="file" accept="image/*" class="inp" onchange="onUploadAgentImg(this, 'avatar_data')"></div>
          <div class="fg"><label>上传自定义二维码（可选）</label><input type="file" accept="image/*" class="inp" onchange="onUploadAgentImg(this, 'qr_data')"></div>
        </div>
        <div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="saveAgentProfile(false)">💾 保存修改到当前经纪</button>
          <button class="btn btn-navy" onclick="saveAgentProfile(true)">➕ 另存为新经纪人</button>
        </div>
      </div>
      <div class="card">
        <h2>🏢 公司 Brokerage 固定信息</h2>
        <p style="font-size:0.86rem;color:#475569;line-height:1.8;">
          <strong>公司名称：</strong>${OFFICE.company} (${OFFICE.sub})<br/>
          <strong>公司总机：</strong>${OFFICE.tel} / ${OFFICE.officeTel}<br/>
          <strong>传真：</strong>${OFFICE.fax}<br/>
          <strong>地址：</strong>${OFFICE.address}<br/>
          <strong>合规免责声明：</strong>${OFFICE.disclaimer}
        </p>
        <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-outline" onclick="switchMainTab('marketing'); switchMktSub('cards');">🪪 生成 ${a.name} 的官方名片</button>
          <button class="btn btn-outline" onclick="switchMainTab('marketing'); switchMktSub('signs');">🪧 生成 ${a.name} 的 For Sale 路牌</button>
        </div>
      </div>
    </div>
  `;
}

function renderListingModal() {
  if (!state.showListingModal) return "";
  const isNew = !state.editingListingId;
  const l = isNew ? { address: "", city: "万锦市 Markham", price: "", status: "FOR SALE", mls_number: "", beds: "3", baths: "2", parking: "1", open_house_time: "", highlights: "", agent_id: getCurrentAgent().id }
    : (state.listings.find(x => x.id === state.editingListingId) || {});
  return `
    <div class="modal-backdrop" onclick="if(event.target===this) closeListingModal()">
      <div class="modal-box">
        <h2 style="margin-bottom:12px;color:var(--navy);">${isNew ? "➕ 新增公司出售 / 出租房源" : "✏️ 编辑房源信息"}</h2>

        ${isNew ? `
          <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:12px 14px;margin-bottom:14px;">
            <div style="font-size:0.82rem;font-weight:800;color:#0b3b35;margin-bottom:8px;">⚡ 方式一：输入 MLS# 快速建档</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <input id="mQuickMls" class="inp" style="flex:1;min-width:160px;background:#fff;" placeholder="输入 MLS#，如 C14250870 或 N14136176" onkeydown="if(event.key==='Enter') lookupMlsAndFill(this.value)" />
              <button type="button" class="btn btn-sm btn-outline" onclick="lookupMlsAndFill()">🔍 查询填充</button>
              <button type="button" class="btn btn-sm btn-gold" onclick="quickCreateByMls()">⚡ 仅凭 MLS# 直接建立</button>
            </div>
            <div style="margin-top:10px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <span style="font-size:0.74rem;color:#475569;font-weight:600;">📋 或从 MLS / 挂牌页面复制整段文字粘贴到这里，自动提取字段：</span>
                <button type="button" class="btn btn-sm btn-outline" style="padding:3px 10px;font-size:0.72rem;" onclick="parseMlsPastedText()">✨ 智能解析填充</button>
              </div>
              <textarea id="mPasteRaw" class="inp" style="min-height:48px;background:#fff;font-size:0.76rem;" placeholder="粘贴例如：20 Prince Arthur Ave #5F, Toronto, ON · $2,550/mo · MLS® C14250870 · 1 Bed 1 Bath"></textarea>
            </div>
          </div>
        ` : ""}

        <div class="row-2">
          <div class="fg"><label>街道地址 Address</label><input id="mAddr" class="inp" value="${l.address || ""}"></div>
          <div class="fg"><label>城市 City</label><input id="mCity" class="inp" value="${l.city || ""}"></div>
        </div>
        <div class="row-3">
          <div class="fg"><label>状态 Status</label>
            <select id="mStatus" class="inp">
              ${LISTING_STATUSES.map(s => `<option ${l.status === s ? "selected" : ""}>${s}</option>`).join("")}
            </select>
          </div>
          <div class="fg"><label>价格 Price</label><input id="mPrice" class="inp" value="${l.price || ""}" placeholder="$1,680,000 或 $3,500/mo"></div>
          <div class="fg"><label>MLS#</label><input id="mMls" class="inp" value="${l.mls_number || ""}"></div>
        </div>
        <div class="row-3">
          <div class="fg"><label>卧室 Beds</label><input id="mBeds" class="inp" value="${l.beds || "3"}"></div>
          <div class="fg"><label>卫浴 Baths</label><input id="mBaths" class="inp" value="${l.baths || "2"}"></div>
          <div class="fg"><label>车位 Parking</label><input id="mPark" class="inp" value="${l.parking || "1"}"></div>
        </div>
        <div class="row-2">
          <div class="fg"><label>Open House 时间（可选）</label><input id="mOh" class="inp" value="${l.open_house_time || ""}"></div>
          <div class="fg"><label>负责经纪人 Agent</label>
            <select id="mAgent" class="inp">
              ${state.agents.map(ag => `<option value="${ag.id}" ${(l.agent_id || getCurrentAgent().id) === ag.id ? "selected" : ""}>${ag.name} (${ag.title})</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="fg"><label>核心卖点（每行一条）</label><textarea id="mHigh">${l.highlights || ""}</textarea></div>
        <div class="fg"><label>上传房源照片（支持多选）</label><input type="file" accept="image/*" multiple class="inp" onchange="onUploadModalPhotos(this)"></div>
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px;">
          <button class="btn btn-outline" onclick="closeListingModal()">取消</button>
          <button class="btn btn-primary" onclick="saveListingModal()">💾 保存房源</button>
        </div>
      </div>
    </div>
  `;
}

// =====================================================================
// 公司招聘 (Agent Recruitment Hub — 6 大招募路线 + 56 张海报合集)
// =====================================================================
window.setRecruitRoute = function (routeId) {
  state.recruitRoute = routeId;
  state.recruitView = "gallery";
  renderApp();
};

window.setRecruitLang = function (lang) {
  state.recruitLang = lang;
  renderApp();
};

window.setRecruitQuery = function (val) {
  state.recruitQuery = val || "";
  renderApp();
};

window.toggleRecruitPrimaryOnly = function () {
  state.recruitPrimaryOnly = !state.recruitPrimaryOnly;
  renderApp();
};

window.setRecruitView = function (view) {
  state.recruitView = view;
  renderApp();
};

window.openRecruitLightbox = function (id) {
  state.recruitLightboxId = id;
  renderApp();
};

window.closeRecruitLightbox = function () {
  state.recruitLightboxId = null;
  renderApp();
};

function copyTextWithFallback(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).catch(() => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    });
  }
  return new Promise((resolve, reject) => {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      resolve();
    } catch (err) {
      reject(err);
    }
  });
}

const STORAGE_RECRUIT_COPY_OVERRIDES_KEY = "avision_recruit_copy_overrides_v1";
const _recruitCopyUndoStack = {};

function getRecruitCopyOverrides() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_RECRUIT_COPY_OVERRIDES_KEY) || "{}") || {};
  } catch (e) { return {}; }
}

function saveRecruitCopyOverrides(map) {
  try { localStorage.setItem(STORAGE_RECRUIT_COPY_OVERRIDES_KEY, JSON.stringify(map || {})); } catch (e) {}
}

function getEffectiveRecruitAdCopy(p) {
  if (!p) return "";
  const ov = getRecruitCopyOverrides();
  return (typeof ov[p.id] === "string") ? ov[p.id] : (p.adCopy || "");
}

window.saveRecruitAdCopy = function (id) {
  const posters = window.RECRUITMENT_POSTERS || [];
  const p = posters.find(x => x.id === id);
  const ta = document.getElementById("recruitAdCopyEditor");
  if (!p || !ta) return;
  const prev = getEffectiveRecruitAdCopy(p);
  const next = ta.value;
  if (next === prev) return toast("文案内容没有变化");
  _recruitCopyUndoStack[id] = _recruitCopyUndoStack[id] || [];
  _recruitCopyUndoStack[id].push(prev);
  if (_recruitCopyUndoStack[id].length > 30) _recruitCopyUndoStack[id].shift();
  const ov = getRecruitCopyOverrides();
  ov[id] = next;
  saveRecruitCopyOverrides(ov);
  toast("💾 文案修改已保存！如需撤销可点「↩️ 上一步」");
  renderApp();
};

window.undoRecruitAdCopy = function (id) {
  const posters = window.RECRUITMENT_POSTERS || [];
  const p = posters.find(x => x.id === id);
  const ta = document.getElementById("recruitAdCopyEditor");
  if (!p) return;
  const saved = getEffectiveRecruitAdCopy(p);
  if (ta && ta.value !== saved) {
    ta.value = saved;
    return toast("↩️ 已恢复到上次保存的版本");
  }
  const stack = _recruitCopyUndoStack[id] || [];
  if (!stack.length) return toast("已经是最早一步了，如需回到原版可点「🔄 恢复默认」");
  const prev = stack.pop();
  const ov = getRecruitCopyOverrides();
  if (prev === (p.adCopy || "")) delete ov[id];
  else ov[id] = prev;
  saveRecruitCopyOverrides(ov);
  toast("↩️ 已撤销到上一步文案！");
  renderApp();
};

window.resetRecruitAdCopy = function (id) {
  const posters = window.RECRUITMENT_POSTERS || [];
  const p = posters.find(x => x.id === id);
  if (!p) return;
  const cur = getEffectiveRecruitAdCopy(p);
  if (cur !== (p.adCopy || "")) {
    _recruitCopyUndoStack[id] = _recruitCopyUndoStack[id] || [];
    _recruitCopyUndoStack[id].push(cur);
  }
  const ov = getRecruitCopyOverrides();
  delete ov[id];
  saveRecruitCopyOverrides(ov);
  toast("🔄 已恢复为系统默认文案");
  renderApp();
};

window.copyRecruitAdCopy = async function (id) {
  const posters = window.RECRUITMENT_POSTERS || [];
  const p = posters.find(x => x.id === id);
  const ta = (state.recruitLightboxId === id) ? document.getElementById("recruitAdCopyEditor") : null;
  const copyText = ta ? ta.value : getEffectiveRecruitAdCopy(p);
  if (!p || !copyText) return toast("该海报暂无广告文案");
  const platHint = p.platform === "xiaohongshu" ? "小红书合规文案已复制（已避开敏感词与联系方式）！" : p.platform === "instagram" ? "Instagram 英文文案已复制！" : "微信完整版文案已复制！";
  try {
    await copyTextWithFallback(copyText);
    toast("🔥 " + platHint);
  } catch (e) {
    toast("复制失败，请点击「看大图与文案」手动选中复制");
  }
};

window.saveRecruitPosterToGoogleDrive = async function (id, btnEl) {
  const posters = window.RECRUITMENT_POSTERS || [];
  const p = posters.find(x => x.id === id);
  if (!p) return;
  const subMap = { xiaohongshu: "小红书招聘海报", wechat: "微信招聘海报", instagram: "Instagram招聘海报" };
  const subfolder = subMap[p.platform] || "招募与公司简介";
  try {
    const res = await fetch(`assets/recruitment/${p.file}?v=20261217d`);
    const blob = await res.blob();
    if (window.isGoogleDriveConfigured && window.isGoogleDriveConfigured()) {
      const ok = await window.uploadBlobToGoogleDrive(blob, `Avision_${p.platform || 'recruit'}_${p.file}`, subfolder, btnEl);
      if (ok) return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Avision_${p.platform || 'recruit'}_${p.file}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  } catch (e) {
    toast("保存失败，请重试");
  }
};

function getRecruitPlatformBadge(p) {
  if (p.platform === "xiaohongshu") return "📕 小红书";
  if (p.platform === "instagram") return "📸 Instagram";
  return "💬 微信";
}

function getRecruitSetSiblings(p) {
  if (!p || !p.setId) return [];
  const posters = window.RECRUITMENT_POSTERS || [];
  const order = { xiaohongshu: 1, wechat: 2, instagram: 3 };
  return posters.filter(x => x.setId === p.setId).sort((a, b) => (order[a.platform] || 9) - (order[b.platform] || 9));
}

window.copyRouteDesignPrompt = async function (routeId) {
  const routes = window.RECRUITMENT_ROUTES || [];
  const r = routes.find(x => x.id === routeId);
  if (!r) return;
  const topics = (r.futureTopics || []).map((t, i) => `${i + 1}. ${t}`).join("\n");
  const text = `请帮我为 Avision Home 招聘路线【${r.code}：${r.name}】设计 2–3 张全新招聘海报并配爆款可直接 COPY 的广告文案：\n- 目标人群：${r.targetAudience}\n- 核心打法：${r.coreGoal}\n- 推荐 CTA：${r.ctaDirection}\n- 优先选题方向：\n${topics}\n请用 AVISION 杂志封面级高级视觉风格，结合 Kenny 头像与动作，输出海报并加入系统！`;
  try {
    await copyTextWithFallback(text);
    toast(`✨ 已复制「${r.shortName}」专属海报创作指令！直接粘贴发给 AI 即可开工`);
  } catch (e) {
    toast("复制失败，请手动查看路线选题");
  }
};

window.copyRecruitPrompt = async function (id) {
  const posters = window.RECRUITMENT_POSTERS || [];
  const routes = window.RECRUITMENT_ROUTES || [];
  const p = posters.find(x => x.id === id);
  if (!p) return;
  const route = routes.find(r => r.id === p.routeId);
  const text = `请参考 Avision Home 招聘海报《${p.title}》（文件：${p.file}）\n- 招募路线：${route ? route.code + ' ' + route.name : p.routeId}\n- 选题方向：${p.topic}（${p.lang}）\n- 视觉风格：${p.style}\n- 原海报核心卖点：${p.hook}\n请帮我延展设计 1–3 张同风格的新招聘海报选题，并配小红书 / Instagram 中英双语文案与行动引导（CTA）。`;
  try {
    await copyTextWithFallback(text);
    toast("已复制创作参考指令！直接粘贴发给 AI 即可生成同类型新海报与文案");
  } catch (e) {
    toast("复制失败，请手动查看海报详情中的延展建议");
  }
};

function renderRecruitmentTab() {
  const routes = window.RECRUITMENT_ROUTES || [];
  const posters = window.RECRUITMENT_POSTERS || [];
  const routeMap = Object.fromEntries(routes.map(r => [r.id, r]));

  const activePlatform = ["xiaohongshu", "wechat", "instagram"].includes(state.recruitLang) ? state.recruitLang : "xiaohongshu";
  state.recruitLang = activePlatform;
  const platformPosters = posters.filter(p => p.platform === activePlatform);
  const q = (state.recruitQuery || "").trim().toLowerCase();
  const filtered = platformPosters.filter(p => {
    if (state.recruitRoute !== "all" && p.routeId !== state.recruitRoute) return false;
    if (state.recruitPrimaryOnly && !p.isPrimary) return false;
    if (q) {
      const r = routeMap[p.routeId];
      const hay = `${p.title} ${p.topic} ${p.style} ${p.hook} ${p.copyIdea} ${p.adCopy || ""} ${p.file} ${p.platformLabel || ""} ${r ? r.name : ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const xhsCount = posters.filter(p => p.platform === "xiaohongshu").length;
  const wcCount = posters.filter(p => p.platform === "wechat").length;
  const igCount = posters.filter(p => p.platform === "instagram").length;
  const activeRouteObj = state.recruitRoute !== "all" ? routeMap[state.recruitRoute] : null;

  return `
    <section class="recruit-shell">
      <div class="recruit-hero">
        <div class="recruit-hero-main">
          <div class="recruit-eyebrow">AVISION HOME · AGENT RECRUITMENT HUB</div>
          <h2>公司招聘海报库 & ${routes.length} 大经纪招募路线</h2>
          <p>按发布平台独立分流：<strong>📕 小红书合规防限流 ${xhsCount} 张</strong>（已去电话、地址、公司全称与敏感词）｜<strong>💬 微信完整版 ${wcCount} 张</strong>（保留全部原版公司与联系方式）｜<strong>📸 Instagram 英文版 ${igCount} 张</strong>，均配专属平台文案一键复制。</p>
        </div>
        <div class="recruit-hero-actions">
          <div class="recruit-view-switch">
            <button class="recruit-view-btn ${state.recruitView === "gallery" ? "active" : ""}" onclick="setRecruitView('gallery')">🖼️ 海报分类图库 (${posters.length})</button>
            <button class="recruit-view-btn ${state.recruitView === "playbook" ? "active" : ""}" onclick="setRecruitView('playbook')">🗺️ ${routes.length} 大招募路线战略图</button>
          </div>
        </div>
      </div>

      <div class="recruit-route-strip">
        <button class="recruit-route-card ${state.recruitRoute === "all" && state.recruitView === "gallery" ? "active" : ""}" onclick="setRecruitRoute('all')">
          <div class="rrc-top">
            <span class="rrc-code">全部路线</span>
            <span class="rrc-count">${platformPosters.length} 张</span>
          </div>
          <div class="rrc-name">查看当前平台全部素材</div>
          <div class="rrc-desc">10 大路线均配齐三平台版本</div>
        </button>
        ${routes.map(r => {
          const cnt = platformPosters.filter(p => p.routeId === r.id).length;
          const isAct = state.recruitRoute === r.id && state.recruitView === "gallery";
          return `
            <button class="recruit-route-card ${isAct ? "active" : ""}" style="--route-color:${r.color};--route-bg:${r.bg};" onclick="setRecruitRoute('${r.id}')">
              <div class="rrc-top">
                <span class="rrc-code" style="color:${r.color};background:${r.bg};">${r.code} · ${r.badge}</span>
                <span class="rrc-count">${cnt} 张</span>
              </div>
              <div class="rrc-name">${r.shortName}</div>
              <div class="rrc-desc">${r.targetAudience.slice(0, 22)}…</div>
            </button>
          `;
        }).join("")}
      </div>

      ${state.recruitView === "playbook" ? `
        <div class="recruit-playbook-grid">
          ${routes.map(r => {
            const rPosters = posters.filter(p => p.routeId === r.id);
            const rPrimary = rPosters.filter(p => p.isPrimary);
            return `
              <article class="playbook-card" style="border-top: 4px solid ${r.color};">
                <div class="playbook-head">
                  <span class="playbook-badge" style="color:${r.color};background:${r.bg};">${r.code} · ${r.badge}</span>
                  <span class="playbook-stat">${rPosters.length > 0 ? `精选 ${rPosters.length} 张独立海报` : `🆕 新增路线 · 待设计首批海报`}</span>
                </div>
                <h3>${r.name}</h3>
                <div class="playbook-meta">
                  <div><strong>🎯 目标人群：</strong>${r.targetAudience}</div>
                  <div><strong>💡 核心打法：</strong>${r.coreGoal}</div>
                  <div><strong>📩 转化 CTA：</strong>${r.ctaDirection}</div>
                </div>
                ${rPrimary.length > 0 ? `
                  <div class="playbook-thumbs">
                    ${rPrimary.slice(0, 4).map(p => `
                      <img src="assets/recruitment/${p.file}?v=20261216k" alt="${p.title}" title="${p.title}" onclick="openRecruitLightbox('${p.id}')" loading="lazy" />
                    `).join("")}
                  </div>
                ` : ""}
                <div class="playbook-next">
                  <div class="playbook-next-title">✨ ${rPosters.length > 0 ? "下一步建议扩充的同类型新选题" : "已规划好的首批待设计海报选题"}</div>
                  <ul>
                    ${r.futureTopics.map(t => `<li>${t}</li>`).join("")}
                  </ul>
                </div>
                ${rPosters.length > 0 ? `
                  <button class="btn btn-outline btn-sm" style="width:100%;margin-top:12px;" onclick="setRecruitRoute('${r.id}')">查看本路线全部 ${rPosters.length} 张海报 →</button>
                ` : `
                  <button class="btn btn-primary btn-sm" style="width:100%;margin-top:12px;" onclick="copyRouteDesignPrompt('${r.id}')">✨ 复制本路线海报创作指令</button>
                `}
              </article>
            `;
          }).join("")}
        </div>
      ` : `
        ${activeRouteObj ? `
          <div class="recruit-route-banner" style="border-left:4px solid ${activeRouteObj.color};background:${activeRouteObj.bg};">
            <div class="rrb-main">
              <div class="rrb-title">
                <span class="rrb-tag" style="background:${activeRouteObj.color};">${activeRouteObj.code}</span>
                <strong>${activeRouteObj.name}</strong>
              </div>
              <p><strong>🎯 目标人群：</strong>${activeRouteObj.targetAudience}　|　<strong>💡 策略目标：</strong>${activeRouteObj.coreGoal}</p>
              <p><strong>📩 推荐转化 CTA：</strong>${activeRouteObj.ctaDirection}</p>
            </div>
          </div>
        ` : ""}

        <div class="recruit-toolbar">
          <div class="recruit-filter-group">
            <button class="recruit-chip ${activePlatform === "xiaohongshu" ? "active" : ""}" onclick="setRecruitLang('xiaohongshu')">📕 小红书 · 合规防限流 (${xhsCount})</button>
            <button class="recruit-chip ${activePlatform === "wechat" ? "active" : ""}" onclick="setRecruitLang('wechat')">💬 微信 · 完整版 (${wcCount})</button>
            <button class="recruit-chip ${activePlatform === "instagram" ? "active" : ""}" onclick="setRecruitLang('instagram')">📸 Instagram · English (${igCount})</button>
          </div>
          <div class="recruit-search-box">
            <input type="text" value="${(state.recruitQuery || "").replace(/"/g, "&quot;")}" placeholder="搜索题目、关键词（如 英文、抽成、AI、RECO、新手味）…" oninput="setRecruitQuery(this.value)" />
            <span class="recruit-result-count">显示 ${filtered.length} 张</span>
          </div>
        </div>
        ${state.recruitLang === "xiaohongshu" ? `
          <div style="margin:-4px 0 14px;padding:10px 14px;border-radius:10px;background:#fff1f2;border:1px solid #fecdd3;color:#9f1239;font-size:12.5px;line-height:1.55;">
            🛡️ <strong>小红书合规防限流专区：</strong>本栏全部 ${xhsCount} 张海报与专属笔记文案均已移除公司地址、电话号码、公司全称、网址及站外引流敏感词（如私信/加微/招募/绝对化用语），可直接发布图文笔记，降低限流与封号风险。
          </div>
        ` : state.recruitLang === "wechat" ? `
          <div style="margin:-4px 0 14px;padding:10px 14px;border-radius:10px;background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;font-size:12.5px;line-height:1.55;">
            💬 <strong>微信朋友圈 / 公众号完整版专区：</strong>保留全部原版公司名称、万锦办公室地址、联系电话（905-531-3388）及直接转化文案，适合发微信朋友圈、微信群与公众号。
          </div>
        ` : state.recruitLang === "instagram" ? `
          <div style="margin:-4px 0 14px;padding:10px 14px;border-radius:10px;background:#f5f3ff;border:1px solid #ddd6fe;color:#5b21b6;font-size:12.5px;line-height:1.55;">
            📸 <strong>Instagram English Edition:</strong> All ${igCount} English recruitment &amp; value posters with ready-to-paste Instagram captions &amp; GTA hashtags.
          </div>
        ` : ""}

        ${filtered.length === 0 ? `
          <div class="recruit-empty">
            ${activeRouteObj && !q && state.recruitLang === "all" ? `
              <div style="max-width:640px;margin:0 auto;text-align:left;">
                <div style="font-size:16px;font-weight:800;color:#0f172a;margin-bottom:8px;">🆕 「${activeRouteObj.code} · ${activeRouteObj.name}」已建好独立路线！</div>
                <p style="font-size:13.5px;color:#475569;margin-bottom:12px;">本路线暂未生成首批海报，以下是规划好的专属海报选题，随时可以开始出图：</p>
                <ul style="padding-left:20px;font-size:13px;color:#334155;line-height:1.75;margin-bottom:16px;">
                  ${(activeRouteObj.futureTopics || []).map(t => `<li>${t}</li>`).join("")}
                </ul>
                <button class="btn btn-primary btn-sm" onclick="copyRouteDesignPrompt('${activeRouteObj.id}')">✨ 一键复制本路线海报创作指令</button>
              </div>
            ` : `没有找到匹配的招聘海报，试试清空搜索词或切换平台/路线。`}
          </div>
        ` : `
          <div class="recruit-gallery-grid">
            ${filtered.map(p => {
              const r = routeMap[p.routeId] || { code: "", shortName: "", color: "#0b3b35", bg: "#ecfdf5" };
              const sibs = getRecruitSetSiblings(p);
              return `
                <article class="recruit-poster-card">
                  <div class="rpc-img-wrap" onclick="openRecruitLightbox('${p.id}')">
                    <img src="assets/recruitment/${p.file}?v=20261217d" alt="${p.title}" loading="lazy" />
                    <div class="rpc-badges">
                      <span class="rpc-lang">${getRecruitPlatformBadge(p)}</span>
                      ${p.isXhsSafe ? `<span class="rpc-new-mag" style="background:#e11d48;">🛡️ 防限流版</span>` : (p.isNewMagazine ? `<span class="rpc-new-mag">✨ 杂志封面</span>` : (!p.isPrimary ? `<span class="rpc-variant">同系列变体</span>` : `<span class="rpc-primary">精选主版</span>`))}
                    </div>
                  </div>
                  <div class="rpc-body">
                    <div class="rpc-route-row">
                      <span class="rpc-route-pill" style="color:${r.color};background:${r.bg};">${r.code} · ${r.shortName}</span>
                      <span class="rpc-file">${p.file.replace('.jpg', '')}</span>
                    </div>
                    <h3 class="rpc-title" onclick="openRecruitLightbox('${p.id}')">${p.title}</h3>
                    ${sibs.length > 1 ? `
                      <div style="display:flex;gap:5px;flex-wrap:wrap;margin:4px 0 6px;">
                        ${sibs.map(s => `<button type="button" onclick="openRecruitLightbox('${s.id}')" style="border:1px solid ${s.id === p.id ? '#0f172a' : '#cbd5e1'};background:${s.id === p.id ? '#0f172a' : '#f8fafc'};color:${s.id === p.id ? '#fff' : '#334155'};border-radius:99px;padding:2px 8px;font-size:11px;font-weight:700;cursor:pointer;">${getRecruitPlatformBadge(s)}</button>`).join("")}
                      </div>
                    ` : ""}
                    <div class="rpc-topic-line">🏷️ ${p.topic} · 🎨 ${p.style}</div>
                    <p class="rpc-hook">${p.hook}</p>
                    <div class="rpc-actions">
                      <button class="btn btn-outline btn-xs" onclick="openRecruitLightbox('${p.id}')">✏️ 看图与改文案</button>
                      <button class="btn btn-primary btn-xs" onclick="copyRecruitAdCopy('${p.id}')">🔥 复制${p.platformLabel || ''}文案</button>
                    </div>
                  </div>
                </article>
              `;
            }).join("")}
          </div>
        `}
      `}
    </section>
  `;
}

function renderRecruitmentLightbox() {
  if (!state.recruitLightboxId) return "";
  const posters = window.RECRUITMENT_POSTERS || [];
  const routes = window.RECRUITMENT_ROUTES || [];
  const p = posters.find(x => x.id === state.recruitLightboxId);
  if (!p) return "";
  const r = routes.find(x => x.id === p.routeId) || {};
  const sibs = getRecruitSetSiblings(p);
  const effectiveCopy = getEffectiveRecruitAdCopy(p);
  const isEdited = effectiveCopy !== (p.adCopy || "");
  const undoCount = (_recruitCopyUndoStack[p.id] || []).length;
  const copyTitle = p.platform === "xiaohongshu" ? "📕 小红书合规笔记文案（可直接修改保存）" : p.platform === "instagram" ? "📸 Instagram English Caption（可直接修改保存）" : "💬 微信朋友圈 / 公众号完整版文案（可直接修改保存）";
  return `
    <div class="recruit-modal-backdrop" onclick="if(event.target===this) closeRecruitLightbox()">
      <div class="recruit-modal">
        <button class="recruit-modal-close" onclick="closeRecruitLightbox()">✕</button>
        <div class="recruit-modal-img">
          <img src="assets/recruitment/${p.file}?v=20261217d" alt="${p.title}" />
        </div>
        <div class="recruit-modal-info">
          ${sibs.length > 1 ? `
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:10px;padding:8px 10px;border-radius:10px;background:#f1f5f9;border:1px solid #e2e8f0;">
              <span style="font-size:12px;font-weight:700;color:#475569;margin-right:2px;">同一主题三平台切换：</span>
              ${sibs.map(s => `<button type="button" onclick="openRecruitLightbox('${s.id}')" style="border:1.5px solid ${s.id === p.id ? '#0b3b35' : '#cbd5e1'};background:${s.id === p.id ? '#0b3b35' : '#fff'};color:${s.id === p.id ? '#fff' : '#1e293b'};border-radius:8px;padding:4px 10px;font-size:12px;font-weight:700;cursor:pointer;">${getRecruitPlatformBadge(s)}</button>`).join("")}
            </div>
          ` : ""}
          <div class="rmi-tags">
            <span class="rpc-route-pill" style="color:${r.color || '#0b3b35'};background:${r.bg || '#ecfdf5'};">${r.code || ''} · ${r.name || ''}</span>
            <span class="rmi-lang">${getRecruitPlatformBadge(p)}</span>
            ${isEdited ? `<span class="rmi-lang" style="background:#fef3c7;color:#92400e;">✏️ 已自定义保存</span>` : ""}
            <span class="rmi-file">${p.file.replace('.jpg', '.png')}</span>
          </div>
          <h3>${p.title}</h3>
          <div class="rmi-block rmi-adcopy-block">
            <div class="rmi-adcopy-head" style="flex-wrap:wrap;gap:6px;">
              <div class="rmi-label" style="margin-bottom:0;">${copyTitle}</div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;">
                <button class="btn btn-primary btn-xs" onclick="saveRecruitAdCopy('${p.id}')">💾 保存修改</button>
                <button class="btn btn-outline btn-xs" onclick="undoRecruitAdCopy('${p.id}')" title="撤销上一步修改">↩️ 上一步${undoCount ? ` (${undoCount})` : ''}</button>
                ${isEdited ? `<button class="btn btn-outline btn-xs" onclick="resetRecruitAdCopy('${p.id}')" title="恢复为系统默认文案">🔄 恢复默认</button>` : ""}
                <button class="btn btn-outline btn-xs" onclick="copyRecruitAdCopy('${p.id}')">📋 一键复制</button>
              </div>
            </div>
            <textarea id="recruitAdCopyEditor" class="rmi-adcopy-box" rows="10" style="width:100%;box-sizing:border-box;resize:vertical;font-family:inherit;line-height:1.6;cursor:text;">${effectiveCopy.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</textarea>
          </div>
          <div class="rmi-block">
            <div class="rmi-label">🏷️ 招聘方向与视觉风格</div>
            <p>${p.topic} ｜ ${p.style}</p>
          </div>
          <div class="rmi-block">
            <div class="rmi-label">🎯 原海报核心钩子（Hook）</div>
            <p>${p.hook}</p>
          </div>
          <div class="rmi-block">
            <div class="rmi-label">✍️ 平台发布说明</div>
            <p>${p.copyIdea}</p>
          </div>
          <div class="rmi-footer">
            <button class="btn btn-primary" style="flex:1.2;" onclick="copyRecruitAdCopy('${p.id}')">🔥 一键复制${p.platformLabel || ''}文案</button>
            <button class="btn btn-outline" onclick="saveRecruitPosterToGoogleDrive('${p.id}', this)">☁️ 存到 Drive</button>
            <button class="btn btn-outline" onclick="copyRecruitPrompt('${p.id}')">✨ 同款参考指令</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderApp() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <header class="topbar no-print">
      <div class="brand">
        <img src="${window.AVISION_LOGO_DATA_URL || '../design_assets/logo/avision_logo_transparent.png'}" alt="AVISION HOME" />
        <div class="brand-text">
          <h1>AVISION HOME REALTY INC.</h1>
          <p>Brokerage 房源中心 & 营销设计工作台（保留公司原版设计）</p>
        </div>
      </div>
      <nav class="nav-tabs">
        <button class="nav-tab ${state.mainTab === "listings" ? "active" : ""}" onclick="switchMainTab('listings')">🏠 官网与房源</button>
        <button class="nav-tab ${state.mainTab === "recruitment" ? "active" : ""}" onclick="switchMainTab('recruitment')">🎯 公司招聘</button>
        <button class="nav-tab ${state.mainTab === "marketing" ? "active" : ""}" onclick="switchMainTab('marketing')">📣 营销与设计</button>
        <button class="nav-tab ${state.mainTab === "agents" ? "active" : ""}" onclick="switchMainTab('agents')">👤 经纪 Profile</button>
      </nav>
    </header>
    <main class="container ${state.mainTab === "marketing" ? "container-fullscreen" : ""}">
      ${state.mainTab === "listings" ? renderListingsHomepage() : ""}
      ${state.mainTab === "recruitment" ? renderRecruitmentTab() : ""}
      ${state.mainTab === "marketing" ? renderMarketingSection() : ""}
      ${state.mainTab === "agents" ? renderAgentsTab() : ""}
    </main>
    ${renderListingModal()}
    ${renderRecruitmentLightbox()}
  `;

  if (state.mainTab === "marketing" && state.mktSub !== "vault" && state.mktSub !== "saved") {
    renderActiveStudioCanvas();
  }
}

(async function init() {
  state.logoImg = await loadImage(window.AVISION_LOGO_DATA_URL || "../design_assets/logo/avision_logo_transparent.png");
  state.agents = loadStore(STORAGE_AGENTS_KEY, DEFAULT_AGENTS);
  const needOrigSync = !localStorage.getItem("avision_orig_avatar_hd_v4");
  let agentsUpdated = false;
  state.agents.forEach(ag => {
    if (ag.id === 1 && window.KENNY_AVATAR_DATA_URL && (needOrigSync || !ag.avatar_data)) {
      ag.avatar_data = window.KENNY_AVATAR_DATA_URL;
      agentsUpdated = true;
    } else if (window.AGENT_AVATARS_DATA && window.AGENT_AVATARS_DATA[ag.name] && (needOrigSync || !ag.avatar_data)) {
      ag.avatar_data = window.AGENT_AVATARS_DATA[ag.name];
      agentsUpdated = true;
    }
  });
  if (agentsUpdated) saveStore(STORAGE_AGENTS_KEY, state.agents);
  if (needOrigSync) localStorage.setItem("avision_orig_avatar_hd_v4", "1");
  if (!localStorage.getItem("avision_drive_agents_v2")) {
    const driveProfiles = {
      "Aaron Jiang": { title: "Sales Representative", phone: "226-239-0815", email: "aaronj.realtor@gmail.com", instagram: "aaron_b_jiang", wechat: "Aaron_yyxwz" },
      "Joanne Chen": { title: "Sales Representative", phone: "647-983-6323", email: "joannechen668@gmail.com", instagram: "", wechat: "A6479836323" },
      "Eddie Lin": { title: "Sales Representative", phone: "416-876-6666", email: "eddiezhaolin@gmail.com", instagram: "eddieinrealty", wechat: "edleddie" },
      "William Huang": { title: "Sales Representative", phone: "647-963-7968", email: "will.toronto.realtor@gmail.com", instagram: "will.toronto.realtor", wechat: "will13" },
      "Sylvia Xie": { title: "Sales Representative", phone: "647-973-9212", email: "sylvia.xieyiwei@gmail.com", instagram: "sylviaxie.to", wechat: "xiexiaoweiwei" }
    };
    let dUpdated = false;
    state.agents.forEach(ag => {
      const p = driveProfiles[ag.name];
      if (p) {
        Object.assign(ag, p);
        dUpdated = true;
      }
      if (window.AGENT_AVATARS_DATA && window.AGENT_AVATARS_DATA[ag.name]) {
        ag.avatar_data = window.AGENT_AVATARS_DATA[ag.name];
        dUpdated = true;
      }
    });
    if (dUpdated) saveStore(STORAGE_AGENTS_KEY, state.agents);
    localStorage.setItem("avision_drive_agents_v2", "1");
  }
  if (!localStorage.getItem("avision_seed_nicole_v2")) {
    const nicoleDef = DEFAULT_AGENTS.find(ag => ag.name === "Nicole Wang");
    if (nicoleDef) {
      const existing = state.agents.find(ag => ag.name === "Nicole Wang");
      if (existing) {
        Object.assign(existing, {
          title: nicoleDef.title,
          phone: nicoleDef.phone,
          email: nicoleDef.email,
          wechat: nicoleDef.wechat,
          avatar_data: nicoleDef.avatar_data || existing.avatar_data,
          qr_data: nicoleDef.qr_data || existing.qr_data
        });
      } else {
        state.agents.push({ ...nicoleDef });
      }
      saveStore(STORAGE_AGENTS_KEY, state.agents);
    }
    localStorage.setItem("avision_seed_nicole_v2", "1");
  }
  state.listings = loadStore(STORAGE_LISTINGS_KEY, DEFAULT_LISTINGS);
  if (!localStorage.getItem("avision_seed_n14267358_v2")) {
    const newMls = "N14267358";
    const defItem = DEFAULT_LISTINGS.find(x => x.mls_number === newMls);
    if (defItem) {
      const existing = state.listings.find(x => (x.mls_number || "").toUpperCase() === newMls);
      if (existing) {
        existing.photos = [...defItem.photos];
        if (!existing.agent_id) existing.agent_id = defItem.agent_id;
      } else {
        state.listings.unshift({ ...defItem, photos: [...defItem.photos] });
      }
      saveStore(STORAGE_LISTINGS_KEY, state.listings);
    }
    localStorage.setItem("avision_seed_n14267358_v2", "1");
  }
  state.savedAssets = loadStore(STORAGE_SAVED_KEY, []);
  if (state.agents[0]) state.selectedAgentId = state.agents[0].id;
  if (state.listings[0]) state.selectedListingId = state.listings[0].id;
  renderApp();
})();
