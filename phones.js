// phones.js - Catálogo 2021-2026 con puntuación de rendimiento actual (0 a 100)

function getPhoneImage(brand, model, code) {
  const q = encodeURIComponent(`${brand} ${model} phone`);
  return `https://tse1.mm.bing.net/th?q=${q}&w=320&h=320&c=7&rs=1`;
}

function getPhoneFallbackImage(code) {
  return `https://placehold.co/240x240/FFFFFF/121317?text=${encodeURIComponent(code)}`;
}

// Campos:
// [brand, subbrand, model, year, featured, code, priceARS,
//  currentPerf, cpu, cpuScore, gpu, gpuScore,
//  ram, ramType, storage, camera, camScore, battery, screen, screenScore, tags]
const RAW_PHONES = [
  // ================= SAMSUNG (2021 - 2026) =================
  ["Samsung", "Galaxy S", "Galaxy S26 Ultra", 2026, true, "S26U", 2399000, 99, "Snapdragon 8 Elite Gen 5", 99, "Adreno 840", 99, 16, "LPDDR5X", 512, "200 MP + 50 MP + 50 MP", 98, 5200, "6.9\" LTPO AMOLED 120Hz", 98, ["camara", "potencia", "bateria", "memoria", "pantalla"]],
  ["Samsung", "Galaxy S", "Galaxy S25 Ultra", 2025, false, "S25U", 1990000, 97, "Snapdragon 8 Elite", 97, "Adreno 830", 97, 12, "LPDDR5X", 256, "200 MP + 50 MP + 50 MP", 96, 5000, "6.9\" LTPO AMOLED 120Hz", 97, ["camara", "potencia", "bateria", "pantalla"]],
  ["Samsung", "Galaxy S", "Galaxy S24 Ultra", 2024, false, "S24U", 1520000, 92, "Snapdragon 8 Gen 3", 92, "Adreno 750", 93, 12, "LPDDR5X", 256, "200 MP + 50 MP + 12 MP", 94, 5000, "6.8\" LTPO AMOLED 120Hz", 96, ["camara", "potencia", "bateria", "pantalla"]],
  ["Samsung", "Galaxy S", "Galaxy S23 Ultra", 2023, false, "S23U", 1180000, 86, "Snapdragon 8 Gen 2", 86, "Adreno 740", 87, 12, "LPDDR5X", 256, "200 MP + 10 MP + 12 MP", 90, 5000, "6.8\" AMOLED 120Hz", 94, ["camara", "potencia", "bateria", "pantalla"]],
  ["Samsung", "Galaxy S", "Galaxy S22 Ultra", 2022, false, "S22U", 890000, 78, "Snapdragon 8 Gen 1", 78, "Adreno 730", 79, 12, "LPDDR5", 256, "108 MP + 10 MP + 12 MP", 85, 5000, "6.8\" AMOLED 120Hz", 92, ["camara", "bateria", "pantalla"]],
  ["Samsung", "Galaxy S", "Galaxy S21 Ultra", 2021, false, "S21U", 680000, 71, "Exynos 2100", 70, "Mali-G78 MP14", 71, 12, "LPDDR5", 256, "108 MP + 10 MP + 12 MP", 82, 5000, "6.8\" AMOLED 120Hz", 90, ["camara", "bateria", "barato"]],
  ["Samsung", "Galaxy S", "Galaxy S21 FE", 2021, false, "S21FE", 540000, 69, "Snapdragon 888", 72, "Adreno 660", 72, 8, "LPDDR5", 128, "12 MP + 12 MP + 8 MP", 77, 4500, "6.4\" AMOLED 120Hz", 86, ["barato", "pantalla"]],
  ["Samsung", "Galaxy Z", "Galaxy Z Fold6", 2024, false, "ZF6", 2550000, 92, "Snapdragon 8 Gen 3", 92, "Adreno 750", 93, 12, "LPDDR5X", 512, "50 MP + 12 MP + 10 MP", 87, 4400, "7.6\" Fold AMOLED 120Hz", 97, ["potencia", "memoria", "pantalla"]],
  ["Samsung", "Galaxy Z", "Galaxy Z Flip6", 2024, false, "ZFL6", 1450000, 90, "Snapdragon 8 Gen 3", 92, "Adreno 750", 93, 12, "LPDDR5X", 256, "50 MP + 12 MP", 84, 4000, "6.7\" Fold AMOLED 120Hz", 92, ["potencia", "pantalla"]],
  ["Samsung", "Galaxy Z", "Galaxy Z Fold3", 2021, false, "ZF3", 860000, 72, "Snapdragon 888", 72, "Adreno 660", 72, 12, "LPDDR5", 256, "12 MP + 12 MP + 12 MP", 76, 4400, "7.6\" Fold AMOLED 120Hz", 88, ["memoria", "pantalla"]],
  ["Samsung", "Galaxy A", "Galaxy A55 5G", 2024, false, "A55", 630000, 74, "Exynos 1480", 72, "Xclipse 530", 75, 8, "LPDDR5", 256, "50 MP OIS + 12 MP", 80, 5000, "6.6\" Super AMOLED 120Hz", 85, ["barato", "bateria", "pantalla"]],
  ["Samsung", "Galaxy A", "Galaxy A35 5G", 2024, false, "A35", 470000, 68, "Exynos 1380", 66, "Mali-G68 MP5", 68, 8, "LPDDR4X", 128, "50 MP OIS + 8 MP", 74, 5000, "6.6\" Super AMOLED 120Hz", 83, ["barato", "bateria"]],
  ["Samsung", "Galaxy A", "Galaxy A52s 5G", 2021, false, "A52S", 420000, 67, "Snapdragon 778G", 68, "Adreno 642L", 67, 6, "LPDDR4X", 128, "64 MP OIS + 12 MP", 76, 4500, "6.5\" Super AMOLED 120Hz", 82, ["barato", "camara"]],

  // ================= XIAOMI / REDMI / POCO (2021 - 2026) =================
  ["Xiaomi", "Xiaomi", "Xiaomi 18 Ultra", 2026, true, "X18U", 1990000, 99, "Snapdragon 8 Elite Gen 5", 99, "Adreno 840", 99, 16, "LPDDR5X", 512, "50 MP Leica 1\" + 200 MP", 99, 5600, "6.73\" LTPO AMOLED 120Hz", 96, ["camara", "potencia", "bateria", "memoria", "pantalla"]],
  ["Xiaomi", "Xiaomi", "Xiaomi 15 Ultra", 2025, false, "X15U", 1790000, 97, "Snapdragon 8 Elite", 97, "Adreno 830", 97, 16, "LPDDR5X", 512, "50 MP 1\" + 200 MP Leica", 99, 6000, "6.73\" LTPO AMOLED 120Hz", 96, ["camara", "potencia", "bateria", "memoria", "pantalla"]],
  ["Xiaomi", "Xiaomi", "Xiaomi 14 Ultra", 2024, false, "X14U", 1650000, 93, "Snapdragon 8 Gen 3", 92, "Adreno 750", 93, 16, "LPDDR5X", 512, "50 MP Cuádruple Leica", 98, 5000, "6.73\" LTPO AMOLED 120Hz", 95, ["camara", "potencia", "memoria", "pantalla"]],
  ["Xiaomi", "Xiaomi", "Xiaomi 13 Ultra", 2023, false, "X13U", 1380000, 88, "Snapdragon 8 Gen 2", 86, "Adreno 740", 87, 16, "LPDDR5X", 512, "50 MP Cuádruple Leica", 96, 5000, "6.73\" LTPO AMOLED 120Hz", 94, ["camara", "memoria", "pantalla"]],
  ["Xiaomi", "Xiaomi", "Xiaomi 12S Ultra", 2022, false, "12SU", 1150000, 82, "Snapdragon 8+ Gen 1", 82, "Adreno 730", 83, 12, "LPDDR5", 256, "50.3 MP 1\" Leica + 48 MP", 94, 4860, "6.73\" LTPO AMOLED 120Hz", 92, ["camara", "potencia"]],
  ["Xiaomi", "Xiaomi", "Mi 11 Ultra", 2021, false, "M11U", 890000, 75, "Snapdragon 888", 72, "Adreno 660", 72, 12, "LPDDR5", 256, "50 MP + 48 MP + 48 MP", 90, 5000, "6.81\" AMOLED 120Hz", 90, ["camara", "bateria"]],
  ["Xiaomi", "Redmi", "Redmi Note 14 Pro", 2025, false, "RN14P", 520000, 73, "Dimensity 7300 Ultra", 71, "Mali-G615 MC2", 72, 8, "LPDDR4X", 256, "200 MP + 8 MP", 81, 5500, "6.67\" AMOLED 120Hz", 86, ["barato", "bateria", "camara"]],
  ["Xiaomi", "Redmi", "Redmi Note 13 Pro+ 5G", 2023, false, "RN13PP", 640000, 75, "Dimensity 7200 Ultra", 73, "Mali-G610 MC4", 74, 12, "LPDDR5", 256, "200 MP OIS + 8 MP", 84, 5000, "6.67\" AMOLED 120Hz", 87, ["camara", "bateria", "barato"]],
  ["Xiaomi", "Redmi", "Redmi Note 10 Pro", 2021, false, "RN10P", 360000, 63, "Snapdragon 732G", 60, "Adreno 618", 60, 8, "LPDDR4X", 128, "108 MP + 8 MP", 76, 5020, "6.67\" AMOLED 120Hz", 80, ["barato", "camara", "bateria"]],
  ["Xiaomi", "POCO", "POCO F7 Ultra", 2025, false, "PF7U", 1320000, 96, "Snapdragon 8 Elite", 97, "Adreno 830", 97, 16, "LPDDR5X", 512, "50 MP + 50 MP + 32 MP", 89, 5300, "6.67\" AMOLED 120Hz", 94, ["potencia", "memoria", "bateria"]],
  ["Xiaomi", "POCO", "POCO X7 Pro", 2025, false, "PX7P", 680000, 83, "Dimensity 8400 Ultra", 84, "Mali-G720 MC7", 85, 12, "LPDDR5X", 256, "50 MP OIS + 8 MP", 80, 6000, "6.67\" AMOLED 120Hz", 88, ["potencia", "bateria", "barato"]],
  ["Xiaomi", "POCO", "POCO F3", 2021, false, "PF3", 450000, 71, "Snapdragon 870", 71, "Adreno 650", 72, 8, "LPDDR5", 128, "48 MP + 8 MP + 5 MP", 73, 4520, "6.67\" AMOLED 120Hz", 83, ["potencia", "barato"]],

  // ================= APPLE / IPHONE (2021 - 2026) =================
  ["iPhone", "iPhone", "iPhone 18 Pro Max", 2026, true, "i18PM", 2650000, 99, "Apple A20 Pro", 99, "Apple GPU 6-core", 99, 12, "LPDDR5X", 512, "48 MP Triple ProRAW", 98, 4950, "6.9\" LTPO OLED 120Hz", 97, ["camara", "potencia", "memoria", "pantalla"]],
  ["iPhone", "iPhone", "iPhone 17 Pro Max", 2025, false, "i17PM", 2290000, 97, "Apple A19 Pro", 97, "Apple GPU 6-core", 97, 12, "LPDDR5X", 256, "48 MP Triple ProRAW", 97, 4850, "6.9\" LTPO OLED 120Hz", 97, ["camara", "potencia", "pantalla"]],
  ["iPhone", "iPhone", "iPhone 16 Pro Max", 2024, false, "i16PM", 1920000, 93, "Apple A18 Pro", 93, "Apple GPU 6-core", 93, 8, "LPDDR5", 256, "48 MP + 48 MP + 12 MP", 95, 4685, "6.9\" LTPO OLED 120Hz", 96, ["camara", "potencia", "pantalla"]],
  ["iPhone", "iPhone", "iPhone 15 Pro Max", 2023, false, "i15PM", 1590000, 88, "Apple A17 Pro", 88, "Apple GPU 6-core", 89, 8, "LPDDR5", 256, "48 MP + 12 MP + 12 MP", 92, 4441, "6.7\" LTPO OLED 120Hz", 94, ["camara", "potencia"]],
  ["iPhone", "iPhone", "iPhone 14 Pro Max", 2022, false, "i14PM", 1240000, 82, "Apple A16 Bionic", 82, "Apple GPU 5-core", 82, 6, "LPDDR5", 128, "48 MP + 12 MP + 12 MP", 88, 4323, "6.7\" LTPO OLED 120Hz", 92, ["camara", "potencia"]],
  ["iPhone", "iPhone", "iPhone 13 Pro Max", 2021, false, "i13PM", 960000, 77, "Apple A15 Bionic", 77, "Apple GPU 5-core", 77, 6, "LPDDR4X", 128, "12 MP + 12 MP + 12 MP", 84, 4352, "6.7\" OLED 120Hz", 90, ["camara", "bateria"]],

  // ================= VIVO / IQOO (2021 - 2026) =================
  ["vivo", "X Series", "vivo X300 Ultra", 2026, true, "V300U", 1850000, 98, "Dimensity 9500", 97, "Immortalis-G925", 97, 16, "LPDDR5X", 512, "50 MP ZEISS + 200 MP", 99, 5700, "6.78\" LTPO AMOLED 120Hz", 96, ["camara", "potencia", "bateria", "memoria", "pantalla"]],
  ["vivo", "X Series", "vivo X200 Pro", 2024, false, "V200P", 1420000, 93, "Dimensity 9400", 93, "Immortalis-G925", 94, 16, "LPDDR5X", 512, "50 MP ZEISS + 200 MP APO", 97, 6000, "6.78\" LTPO AMOLED 120Hz", 95, ["camara", "potencia", "bateria", "memoria"]],
  ["vivo", "X Series", "vivo X100 Pro", 2023, false, "V100P", 1180000, 88, "Dimensity 9300", 89, "Immortalis-G720", 89, 16, "LPDDR5X", 512, "50 MP 1\" ZEISS + 50 MP", 94, 5400, "6.78\" LTPO AMOLED 120Hz", 93, ["camara", "potencia", "bateria", "memoria"]],
  ["vivo", "X Series", "vivo X70 Pro+", 2021, false, "V70PP", 790000, 74, "Snapdragon 888+", 73, "Adreno 660", 73, 12, "LPDDR5", 256, "50 MP GN1 + 48 MP Gimbal", 88, 4500, "6.78\" AMOLED 120Hz", 88, ["camara", "memoria"]],
  ["vivo", "iQOO", "iQOO 13", 2024, false, "IQ13", 1290000, 94, "Snapdragon 8 Elite", 96, "Adreno 830", 96, 16, "LPDDR5X", 512, "50 MP + 50 MP + 50 MP", 88, 6150, "6.82\" LTPO AMOLED 144Hz", 95, ["potencia", "bateria", "memoria", "pantalla"]],

  // ================= NOTHING PHONE / CMF (2021 - 2026) =================
  ["Nothing Phone", "Phone", "Nothing Phone (3)", 2025, false, "NP3", 980000, 86, "Snapdragon 8s Gen 3", 86, "Adreno 735", 86, 12, "LPDDR5X", 256, "50 MP + 50 MP + 50 MP", 86, 5000, "6.7\" OLED 120Hz", 90, ["potencia", "bateria"]],
  ["Nothing Phone", "Phone", "Nothing Phone (2)", 2023, false, "NP2", 820000, 81, "Snapdragon 8+ Gen 1", 82, "Adreno 730", 83, 12, "LPDDR5", 256, "50 MP IMX890 + 50 MP", 83, 4700, "6.7\" LTPO OLED 120Hz", 89, ["potencia", "pantalla"]],
  ["Nothing Phone", "Phone", "Nothing Phone (1)", 2022, false, "NP1", 610000, 73, "Snapdragon 778G+", 72, "Adreno 642L", 72, 8, "LPDDR5", 128, "50 MP IMX766 + 50 MP", 79, 4500, "6.55\" OLED 120Hz", 85, ["barato", "pantalla"]],
  ["Nothing Phone", "CMF", "CMF Phone (1)", 2024, false, "CMF1", 410000, 68, "Dimensity 7300", 69, "Mali-G615 MC2", 70, 8, "LPDDR4X", 128, "50 MP + 2 MP", 72, 5000, "6.67\" AMOLED 120Hz", 83, ["barato", "bateria"]],

  // ================= MOTOROLA (2021 - 2026) =================
  ["Motorola", "Edge", "Motorola Edge 50 Ultra", 2024, false, "ME50U", 1120000, 86, "Snapdragon 8s Gen 3", 86, "Adreno 735", 86, 12, "LPDDR5X", 512, "50 MP + 64 MP Telefoto", 89, 4500, "6.7\" pOLED 144Hz", 91, ["camara", "potencia", "memoria", "pantalla"]],
  ["Motorola", "Edge", "Motorola Edge 40 Pro", 2023, false, "ME40P", 890000, 82, "Snapdragon 8 Gen 2", 84, "Adreno 740", 85, 12, "LPDDR5X", 256, "50 MP + 50 MP + 12 MP", 84, 4600, "6.67\" OLED 165Hz", 91, ["potencia", "pantalla"]],
  ["Motorola", "Edge", "Motorola Edge 20 Pro", 2021, false, "ME20P", 540000, 70, "Snapdragon 870", 71, "Adreno 650", 72, 12, "LPDDR5", 256, "108 MP + 8 MP Periscopio + 16 MP", 78, 4500, "6.7\" OLED 144Hz", 85, ["camara", "memoria", "barato"]],
  ["Motorola", "Moto G", "Motorola Moto G85 5G", 2024, false, "MG85", 430000, 67, "Snapdragon 6s Gen 3", 64, "Adreno 619", 65, 8, "LPDDR4X", 256, "50 MP OIS + 8 MP", 74, 5000, "6.67\" pOLED 120Hz", 82, ["barato", "bateria"]],

  // ================= GOOGLE PIXEL (2021 - 2026) =================
  ["Google Pixel", "Pixel Pro", "Google Pixel 10 Pro", 2025, false, "PX10P", 1580000, 91, "Google Tensor G5", 86, "Img PowerVR D-series", 86, 16, "LPDDR5X", 256, "50 MP + 48 MP + 48 MP", 98, 4900, "6.3\" LTPO OLED 120Hz", 94, ["camara", "memoria", "pantalla"]],
  ["Google Pixel", "Pixel Pro", "Google Pixel 9 Pro", 2024, false, "PX9P", 1320000, 87, "Google Tensor G4", 82, "Mali-G715 MC7", 83, 16, "LPDDR5X", 256, "50 MP + 48 MP + 48 MP", 96, 4700, "6.3\" LTPO OLED 120Hz", 93, ["camara", "memoria", "pantalla"]],
  ["Google Pixel", "Pixel Pro", "Google Pixel 8 Pro", 2023, false, "PX8P", 1040000, 81, "Google Tensor G3", 77, "Mali-G715 MC7", 78, 12, "LPDDR5X", 128, "50 MP + 48 MP + 48 MP", 93, 5050, "6.7\" LTPO OLED 120Hz", 91, ["camara", "bateria"]],
  ["Google Pixel", "Pixel Pro", "Google Pixel 6 Pro", 2021, false, "PX6P", 640000, 71, "Google Tensor", 67, "Mali-G78 MP20", 68, 12, "LPDDR5", 128, "50 MP + 48 MP + 12 MP", 87, 5003, "6.7\" LTPO OLED 120Hz", 88, ["camara", "bateria", "barato"]]
];

const PHONES = RAW_PHONES.map(r => {
  const [
    brand, subbrand, model, year, featured, code, priceARS,
    currentPerf, cpu, cpuScore, gpu, gpuScore,
    ram, ramType, storage, camera, camScore, battery, screen, screenScore, tags
  ] = r;

  const gamingScore = Math.round((cpuScore + gpuScore) / 2);

  return {
    id: `${brand}-${model}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    brand,
    subbrand,
    name: model,
    year,
    featured,
    code,
    priceARS,
    currentPerf,
    cpu,
    cpuScore,
    gpu,
    gpuScore,
    gamingScore,
    ram,
    ramType,
    storage,
    camera,
    camScore,
    battery,
    screen,
    screenScore,
    tags,
    img: getPhoneImage(brand, model, code),
    fallbackImg: getPhoneFallbackImage(code)
  };
});
