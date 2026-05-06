const https = require('https');
const fs = require('fs');

const addresses = [
  { id: 1, name: "등촌샤브칼국수", address: "전북특별자치도 익산시 익산대로68길 54" },
  { id: 2, name: "소룡각", address: "전북특별자치도 익산시 무왕로4길 12-17" },
  { id: 3, name: "엠브로돈까스", address: "전북특별자치도 익산시 익산대로70길 25" },
  { id: 4, name: "EU 피자&파스타", address: "전북특별자치도 익산시 익산대로68길 53" },
  { id: 5, name: "우화마라탕", address: "전북특별자치도 익산시 익산대로68길 36" },
  { id: 6, name: "원대 닭갈비", address: "전북특별자치도 익산시 동서로19길 73" },
  { id: 7, name: "블루본즈", address: "전북특별자치도 익산시 동서로5길 116" },
  { id: 8, name: "프랭크커핀바", address: "전북특별자치도 익산시 동서로5길 106" },
  { id: 9, name: "차마시는뜰", address: "전북특별자치도 익산시 익산대로68길 42" },
  { id: 10, name: "원광카츠", address: "전북특별자치도 익산시 익산대로54길 77" },
  { id: 11, name: "초미당 본점", address: "전북특별자치도 익산시 선화로33길 76" },
  { id: 12, name: "스텔라떡볶이", address: "전북특별자치도 익산시 무왕로4길 24" },
  { id: 13, name: "청솔분식", address: "전북특별자치도 익산시 익산대로68길 40" },
  { id: 14, name: "익산 삼겹살", address: "전북특별자치도 익산시 신동로 115" },
  { id: 15, name: "1708아카이브", address: "전북특별자치도 익산시 동서로 300" },
  { id: 16, name: "미토네", address: "전북특별자치도 익산시 신동로 66" },
  { id: 17, name: "릴렉스인더블랙브릭", address: "전북특별자치도 익산시 익산대로68길 15" },
  { id: 18, name: "동서네낙지", address: "전북특별자치도 익산시 동서로 300" },
  { id: 19, name: "다사랑치킨", address: "전북특별자치도 익산시 동서로5길 94" },
  { id: 20, name: "요쿠야마치", address: "전북특별자치도 익산시 선화로3길 39-13" },
  { id: 21, name: "코쿠미", address: "전북특별자치도 익산시 무왕로4길 12" }
];

function geocode(addressObj) {
  return new Promise((resolve) => {
    // extract street and number for better nominatim matches
    let match = addressObj.address.match(/(익산대로|무왕로|동서로|선화로|신동로)[0-9]*길?\s*[0-9-]*/);
    let query = match ? "익산시 " + match[0] : addressObj.address;
    
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`;
    
    https.get(url, { headers: { 'User-Agent': 'NodeApp/1.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.length > 0) {
            resolve({ id: addressObj.id, name: addressObj.name, lat: parseFloat(json[0].lat), lng: parseFloat(json[0].lon) });
          } else {
            resolve({ id: addressObj.id, name: addressObj.name, lat: null, lng: null });
          }
        } catch(e) {
          resolve({ id: addressObj.id, name: addressObj.name, lat: null, lng: null });
        }
      });
    }).on('error', () => resolve({ id: addressObj.id, name: addressObj.name, lat: null, lng: null }));
  });
}

async function run() {
  const results = [];
  for (let addr of addresses) {
    const res = await geocode(addr);
    results.push(res);
    await new Promise(r => setTimeout(r, 1000)); // Rate limit 1 req/sec for Nominatim
  }
  fs.writeFileSync('geocoded.json', JSON.stringify(results, null, 2));
  console.log('Geocoding complete');
}

run();
