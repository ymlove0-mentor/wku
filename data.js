const restaurants = [
  {
    id: 1,
    name: "등촌샤브칼국수 원광대점",
    category: "한식",
    menus: [
      { name: "버섯칼국수", price: 9000 },
      { name: "소고기 샤브", price: 9000 },
      { name: "볶음밥", price: 3000 }
    ],
    priceLevel: "₩₩",
    lat: 35.9623,
    lng: 126.9569,
    address: "전북 익산시 익산대로68길 54",
    rating: 4.6,
    reviews: 320,
    image: "https://images.unsplash.com/photo-1582260662234-a135a51a8047?auto=format&fit=crop&w=400&q=80",
    foodDescription: "얼큰한 버섯 국물에 미나리를 듬뿍 넣고 소고기를 데쳐 먹은 후, 칼국수와 볶음밥까지 코스로 즐기는 전골 요리입니다.",
    cultureTip: "한국인들은 국물 요리를 먹은 후 남은 국물에 밥을 볶아 먹는 것을 'K-디저트'라고 부르며 필수로 생각합니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=등촌샤브칼국수+먹방"
  },
  {
    id: 2,
    name: "소룡각",
    category: "중식",
    menus: [
      { name: "짜장면", price: 7000 },
      { name: "해물짬뽕", price: 10000 },
      { name: "탕수육(소)", price: 18000 }
    ],
    priceLevel: "₩₩",
    lat: 35.9615,
    lng: 126.9565,
    address: "전북 익산시 무왕로4길 12-17",
    rating: 4.5,
    reviews: 410,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80",
    foodDescription: "진한 고기 국물 베이스의 얼큰한 짬뽕과 바삭한 탕수육이 일품인 원광대 대표 중식당입니다.",
    cultureTip: "한국식 중화요리는 배달 문화와 함께 발전했습니다. 이사하는 날이나 졸업식 날 짜장면을 먹는 전통이 있습니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=한국+짬뽕+탕수육+먹방"
  },
  {
    id: 3,
    name: "엠브로돈까스 익산신동점",
    category: "양식",
    menus: [
      { name: "엠브로 돈까스", price: 8900 },
      { name: "치즈 돈까스", price: 10900 },
      { name: "땡초 돈까스", price: 9500 }
    ],
    priceLevel: "₩",
    lat: 35.9637,
    lng: 126.9560,
    address: "전북 익산시 익산대로70길 25",
    rating: 4.7,
    reviews: 280,
    image: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&w=400&q=80",
    foodDescription: "바삭하고 큼직한 한국식 경양식 돈까스를 가성비 좋게 제공하는 식당입니다.",
    cultureTip: "한국의 경양식 돈까스는 밥, 김치, 단무지와 함께 접시에 담겨 나오는 것이 특징입니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=엠브로돈까스+먹방"
  },
  {
    id: 4,
    name: "EU 피자&파스타 익산점",
    category: "양식",
    menus: [
      { name: "마르게리따 피자", price: 15000 },
      { name: "까르보나라", price: 13000 },
      { name: "새우 로제 파스타", price: 14000 }
    ],
    priceLevel: "₩₩₩",
    lat: 35.9605,
    lng: 126.9632,
    address: "전북 익산시 익산대로68길",
    rating: 4.8,
    reviews: 190,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=400&q=80",
    foodDescription: "화덕에서 구워낸 쫄깃한 피자와 꾸덕한 파스타를 즐길 수 있는 이탈리안 레스토랑입니다.",
    cultureTip: "한국의 이탈리안 식당에서는 보통 피클을 무료 반찬(기본 제공)으로 무한 리필해 줍니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=화덕피자+파스타+먹방"
  },
  {
    id: 5,
    name: "우화마라탕 원광대",
    category: "중식",
    menus: [
      { name: "마라탕 (100g)", price: 1900 },
      { name: "꿔바로우", price: 15000 },
      { name: "마라샹궈", price: 18000 }
    ],
    priceLevel: "₩₩",
    lat: 35.9622,
    lng: 126.9568,
    address: "전북 익산시 익산대로68길 36",
    rating: 4.6,
    reviews: 520,
    image: "https://images.unsplash.com/photo-1628189874811-06798e4f1a66?auto=format&fit=crop&w=400&q=80",
    foodDescription: "원하는 재료를 직접 골라 담아 맵고 알싸한 국물에 끓여 먹는 중국식 요리입니다.",
    cultureTip: "마라탕은 한국 대학생들의 소울푸드로 자리 잡았으며, 마라탕을 먹고 탕후루를 먹는 것이 유행입니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=마라탕+꿔바로우+먹방"
  },
  {
    id: 6,
    name: "원대 닭갈비",
    category: "한식",
    menus: [
      { name: "치즈 닭갈비", price: 12000 },
      { name: "일반 닭갈비", price: 10000 },
      { name: "날치알 볶음밥", price: 3000 }
    ],
    priceLevel: "₩₩",
    lat: 35.9590,
    lng: 126.9573,
    address: "전북 익산시 동서로",
    rating: 4.7,
    reviews: 150,
    image: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?auto=format&fit=crop&w=400&q=80",
    foodDescription: "매콤한 양념에 재운 닭고기와 양배추 등을 철판에 볶아 먹는 요리입니다.",
    cultureTip: "철판 요리의 마무리는 볶음밥입니다. 치즈를 추가하면 더욱 맛있습니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=한국+닭갈비+먹방"
  },
  {
    id: 7,
    name: "블루본즈 익산",
    category: "카페",
    menus: [
      { name: "소금빵", price: 3500 },
      { name: "아메리카노", price: 4500 },
      { name: "블루본즈 라떼", price: 6000 }
    ],
    priceLevel: "₩",
    lat: 35.9601,
    lng: 126.9603,
    address: "전북 익산시 동서로5길 116",
    rating: 4.9,
    reviews: 600,
    image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=400&q=80",
    foodDescription: "겉은 바삭하고 속은 촉촉한 짭짤한 소금빵이 가장 유명한 감성 카페입니다.",
    cultureTip: "한국의 2030 세대에게 빵과 커피를 함께 즐기는 '카페 투어'는 중요한 여가 문화입니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=한국+소금빵+카페+브이로그"
  },
  {
    id: 8,
    name: "프랭크커핀바 익산점",
    category: "카페",
    menus: [
      { name: "에스프레소", price: 3000 },
      { name: "크로플", price: 8000 },
      { name: "프랭크 커피", price: 5500 }
    ],
    priceLevel: "₩₩",
    lat: 35.9604,
    lng: 126.9591,
    address: "전북 익산시 동서로5길 106",
    rating: 4.8,
    reviews: 430,
    image: "https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&w=400&q=80",
    foodDescription: "유럽 감성의 인테리어에서 진한 에스프레소와 바삭한 크로플을 즐길 수 있는 바입니다.",
    cultureTip: "크로플은 크루아상 생지를 와플 기계에 눌러 구운 한국의 인기 디저트입니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=크로플+에스프레소+카페"
  },
  {
    id: 9,
    name: "차마시는뜰 익산",
    category: "카페",
    menus: [
      { name: "흑임자 아이스크림", price: 6500 },
      { name: "쌍화차", price: 7000 },
      { name: "오미자차", price: 6000 }
    ],
    priceLevel: "₩₩",
    lat: 35.9619,
    lng: 126.9580,
    address: "전북 익산시 신동 대학로",
    rating: 4.7,
    reviews: 120,
    image: "https://images.unsplash.com/photo-1576092762791-dd9e2220afa1?auto=format&fit=crop&w=400&q=80",
    foodDescription: "전통 차와 고소한 흑임자 디저트를 현대적인 분위기에서 즐길 수 있는 찻집입니다.",
    cultureTip: "최근 한국 젊은 층 사이에서 흑임자, 쑥 등 전통 식재료를 활용한 디저트(할매니얼)가 인기입니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=전통차+카페"
  },
  {
    id: 10,
    name: "원광카츠",
    category: "일식",
    menus: [
      { name: "로스카츠(등심)", price: 11000 },
      { name: "히레카츠(안심)", price: 12000 },
      { name: "냉소바", price: 8000 }
    ],
    priceLevel: "₩₩",
    lat: 35.9590,
    lng: 126.9560,
    address: "전북 익산시 신동 77-1",
    rating: 4.6,
    reviews: 240,
    image: "https://images.unsplash.com/photo-1626804475297-41609ea004eb?auto=format&fit=crop&w=400&q=80",
    foodDescription: "두툼한 고기와 바삭한 튀김옷이 특징인 일본식 정통 돈카츠 전문점입니다.",
    cultureTip: "와사비나 소금을 살짝 찍어 고기 본연의 맛을 즐기는 것이 트렌드입니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=히레카츠+먹방"
  },
  {
    id: 11,
    name: "초미당 본점",
    category: "일식",
    menus: [
      { name: "초미당 스시(10p)", price: 18000 },
      { name: "연어 스시(10p)", price: 19000 },
      { name: "우동", price: 7000 }
    ],
    priceLevel: "₩₩₩",
    lat: 35.9500,
    lng: 126.9549,
    address: "전북 익산시 선화로33길 76",
    rating: 4.7,
    reviews: 300,
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80",
    foodDescription: "매일 신선한 재료로 정성껏 쥐어내는 초밥을 맛볼 수 있는 곳입니다.",
    cultureTip: "깔끔하고 고급스러운 한 끼가 필요할 때 자주 찾는 일식당입니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=연어초밥+먹방"
  },
  {
    id: 12,
    name: "스텔라떡볶이 익산신동점",
    category: "한식",
    menus: [
      { name: "스텔라 떡볶이", price: 8900 },
      { name: "로제 떡볶이", price: 10900 },
      { name: "모둠튀김", price: 5000 }
    ],
    priceLevel: "₩",
    lat: 35.9620,
    lng: 126.9566,
    address: "전북 익산시 익산대로",
    rating: 4.5,
    reviews: 220,
    image: "https://images.unsplash.com/photo-1649911961623-e18987b7a702?auto=format&fit=crop&w=400&q=80",
    foodDescription: "별 모양 튀김 부스러기에 찍어 먹는 독특한 식감의 떡볶이입니다.",
    cultureTip: "한국인들은 떡볶이 국물에 튀김과 순대를 찍어 먹는 것을 아주 좋아합니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=별튀김+떡볶이+먹방"
  },
  {
    id: 13,
    name: "청솔분식",
    category: "한식",
    menus: [
      { name: "라볶이", price: 6000 },
      { name: "김밥", price: 3500 },
      { name: "돈까스", price: 8000 }
    ],
    priceLevel: "₩",
    lat: 35.9619,
    lng: 126.9579,
    address: "전북 익산시 원광대길 15",
    rating: 4.4,
    reviews: 180,
    image: "https://images.unsplash.com/photo-1541095945892-db048a1d7fce?auto=format&fit=crop&w=400&q=80",
    foodDescription: "떡볶이에 라면 사리가 듬뿍 들어간 라볶이와 분식을 파는 정겨운 식당입니다.",
    cultureTip: "저렴한 가격으로 배불리 먹을 수 있어 대학생들의 소울푸드 식당입니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=라볶이+김밥+먹방"
  },
  {
    id: 14,
    name: "익산 삼겹살",
    category: "한식",
    menus: [
      { name: "생삼겹살(200g)", price: 14000 },
      { name: "목살", price: 14000 },
      { name: "물냉면", price: 6000 }
    ],
    priceLevel: "₩₩₩",
    lat: 35.9559,
    lng: 126.9608,
    address: "전북 익산시 신동 대학로 12",
    rating: 4.8,
    reviews: 450,
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=400&q=80",
    foodDescription: "불판에 직접 구워 먹는 두툼한 돼지고기 구이입니다. 쌈을 싸서 먹습니다.",
    cultureTip: "한국 회식의 꽃입니다. 고기를 먹은 후 시원한 물냉면으로 마무리하는 것이 정석입니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=삼겹살+냉면+먹방"
  },
  {
    id: 15,
    name: "1708아카이브",
    category: "카페",
    menus: [
      { name: "아카이브 라떼", price: 6000 },
      { name: "밀크티", price: 5500 },
      { name: "초코케이크", price: 7000 }
    ],
    priceLevel: "₩₩",
    lat: 35.9545,
    lng: 126.9548,
    address: "전북 익산시 동서로 25",
    rating: 4.7,
    reviews: 150,
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=400&q=80",
    foodDescription: "깔끔하고 세련된 분위기에서 사진 찍기 좋은 감성 카페입니다.",
    cultureTip: "한국 대학생들은 카페에서 공부를 하거나 예쁜 사진을 찍어 SNS에 공유합니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=감성카페+브이로그"
  },
  {
    id: 16,
    name: "미토네",
    category: "카페",
    menus: [
      { name: "말차 갸또", price: 6500 },
      { name: "아인슈페너", price: 5500 },
      { name: "바닐라빈 라떼", price: 5000 }
    ],
    priceLevel: "₩₩",
    lat: 35.9560,
    lng: 126.9609,
    address: "전북 익산시 신동로 66",
    rating: 4.8,
    reviews: 310,
    image: "https://images.unsplash.com/photo-1559598467-f8b76c8155d0?auto=format&fit=crop&w=400&q=80",
    foodDescription: "따뜻한 우드톤 인테리어와 수제 디저트(갸또)가 일품인 아늑한 카페입니다.",
    cultureTip: "조용히 대화를 나누거나 감성적인 사진을 남기고 싶을 때 추천합니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=디저트+카페+브이로그"
  },
  {
    id: 17,
    name: "릴렉스인더블랙브릭",
    category: "카페",
    menus: [
      { name: "시그니처 라떼", price: 6500 },
      { name: "브라우니", price: 5000 },
      { name: "아메리카노", price: 4000 }
    ],
    priceLevel: "₩₩",
    lat: 35.9621,
    lng: 126.9567,
    address: "전북 익산시 원광대길 20",
    rating: 4.6,
    reviews: 180,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80",
    foodDescription: "어두운 벽돌 느낌의 외관과 차분한 분위기가 매력적인 로스터리 카페입니다.",
    cultureTip: "과제나 독서 등 집중이 필요할 때 대학생들이 많이 찾는 카공 명소입니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=카공+브이로그"
  },
  {
    id: 18,
    name: "동서네낙지 본점",
    category: "한식",
    menus: [
      { name: "소곱창낙지볶음", price: 28000 },
      { name: "낙지볶음", price: 24000 },
      { name: "우동사리", price: 2000 }
    ],
    priceLevel: "₩₩₩",
    lat: 35.9546,
    lng: 126.9549,
    address: "전북 익산시 동서로 300",
    rating: 4.7,
    reviews: 580,
    image: "https://images.unsplash.com/photo-1644334336181-df9bfb1b7ab8?auto=format&fit=crop&w=400&q=80",
    foodDescription: "쫄깃한 낙지와 고소한 소곱창을 매콤하게 볶아낸 익산의 대표 맛집입니다.",
    cultureTip: "매콤한 양념에 우동 사리를 비벼 먹고 볶음밥으로 마무리하는 것이 국룰입니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=동서네낙지+먹방"
  },
  {
    id: 19,
    name: "다사랑치킨 원대본점",
    category: "한식",
    menus: [
      { name: "다사랑 후라이드", price: 18000 },
      { name: "순살 양념치킨", price: 19000 },
      { name: "치즈볼", price: 5000 }
    ],
    priceLevel: "₩₩",
    lat: 35.9604,
    lng: 126.9596,
    address: "전북 익산시 동서로5길 94",
    rating: 4.5,
    reviews: 800,
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=400&q=80",
    foodDescription: "특유의 숙성된 향과 바삭함으로 익산 시민들의 사랑을 받는 치킨 본점입니다.",
    cultureTip: "한국의 치맥(치킨+맥주) 문화는 전 세계적으로 유명합니다. 야식으로 강력 추천합니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=치맥+먹방"
  },
  {
    id: 20,
    name: "요쿠야마치 익산본점",
    category: "일식",
    menus: [
      { name: "요쿠야 텐동", price: 10000 },
      { name: "에비 텐동", price: 13000 },
      { name: "스페셜 텐동", price: 16000 }
    ],
    priceLevel: "₩₩",
    lat: 35.9519,
    lng: 126.9394,
    address: "전북 익산시 선화로3길 39-13",
    rating: 4.6,
    reviews: 290,
    image: "https://images.unsplash.com/photo-1617196035154-1e7e6e28b0db?auto=format&fit=crop&w=400&q=80",
    foodDescription: "새우, 연근, 단호박 등 바삭한 튀김이 밥 위에 가득 올라간 일본식 덮밥(텐동)입니다.",
    cultureTip: "그릇 뚜껑에 튀김을 덜어내고 온천계란과 간장을 밥에 비벼 튀김과 함께 즐기세요.",
    youtubeLink: "https://www.youtube.com/results?search_query=텐동+먹방"
  },
  {
    id: 21,
    name: "코쿠미 익산점",
    category: "양식",
    menus: [
      { name: "명란 크림 파스타", price: 12000 },
      { name: "항정살 덮밥", price: 11000 },
      { name: "스테이크 로제 파스타", price: 15000 }
    ],
    priceLevel: "₩₩",
    lat: 35.9633,
    lng: 126.9557,
    address: "전북 익산시 동서로 10길 20",
    rating: 4.5,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1621510456681-2330135e5871?auto=format&fit=crop&w=400&q=80",
    foodDescription: "일본 가정식과 이탈리안이 결합된 퓨전 양식을 아기자기한 감성으로 선보입니다.",
    cultureTip: "아기자기한 플레이팅 덕분에 인스타그램 사진용(인스타그래머블)으로 인기가 좋습니다.",
    youtubeLink: "https://www.youtube.com/results?search_query=명란파스타+먹방"
  }
];

const courses = [
  {
    id: "c1",
    name: "감성 한 스푼 데이트 🤎",
    description: "우드톤 카페 미토네에서 디저트, 요쿠야마치에서 바삭한 텐동!",
    places: [16, 20]
  },
  {
    id: "c2",
    name: "익산 필수 맛집 코스 ✨",
    description: "동서네낙지 본점에서 밥 볶아먹고, 1708아카이브에서 커피 타임.",
    places: [18, 15]
  },
  {
    id: "c3",
    name: "완벽한 카공 & 야식 📚",
    description: "블랙브릭에서 집중해서 과제하고 다사랑 본점에서 치맥!",
    places: [17, 19]
  }
];
