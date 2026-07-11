const imageSets = {
  appleMobile: [
    "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=900&q=80"
  ],
  samsungMobile: [
    "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1618478594486-c65b899c4936?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=900&q=80"
  ],
  oneplusMobile: [
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1598965402089-897ce52e8355?auto=format&fit=crop&w=900&q=80"
  ],
  vivoMobile: [
    "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=900&q=80"
  ],
  xiaomiMobile: [
    "https://images.unsplash.com/photo-1581993192008-63e896f4f744?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=900&q=80"
  ],
  mobile: [
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1618478594486-c65b899c4936?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1581993192008-63e896f4f744?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1616410011236-7a42121dd981?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1620288627223-53302f4e8c74?auto=format&fit=crop&w=900&q=80"
  ],
  appleWatch: [
    "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80"
  ],
  smartwatch: [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80"
  ],
  appleHeadphones: [
    "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1610438235354-a6ae5528385c?auto=format&fit=crop&w=900&q=80"
  ],
  sonyHeadphones: [
    "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80"
  ],
  headphones: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1545127398-14699f92334b?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80"
  ],
  lenovoLaptop: [
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80"
  ],
  hpLaptop: [
    "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1484788984921-03950022c9ef?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80"
  ],
  dellLaptop: [
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80"
  ],
  asusLaptop: [
    "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=80"
  ],
  laptop: [
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"
  ],
  camera: [
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?auto=format&fit=crop&w=900&q=80"
  ],
  tv: [
    "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1461151304267-38535e780c79?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80"
  ],
  shoes: [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1605408499391-6368c628ef42?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=80"
  ],
  fashion: [
    "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80"
  ],
  furniture: [
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1493663284031-b7e3aaa4cab7?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1617103996702-96ff29b1c467?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1602872030490-4a484a7b3ba6?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80"
  ],
  gaming: [
    "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=900&q=80"
  ],
  default: [
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1607083206968-13611e3d76db?auto=format&fit=crop&w=900&q=80"
  ]
};

const labels = {
  appleMobile: "Apple iPhone",
  samsungMobile: "Samsung Mobile",
  oneplusMobile: "OnePlus Mobile",
  vivoMobile: "Vivo Mobile",
  xiaomiMobile: "Xiaomi Mobile",
  mobile: "Smartphone",
  appleWatch: "Apple Watch",
  smartwatch: "Smartwatch",
  appleHeadphones: "Apple Headphones",
  sonyHeadphones: "Sony Headphones",
  headphones: "Headphones",
  lenovoLaptop: "Lenovo Laptop",
  hpLaptop: "HP Laptop",
  dellLaptop: "Dell Laptop",
  asusLaptop: "ASUS Laptop",
  laptop: "Laptop",
  camera: "Camera",
  tv: "TV",
  shoes: "Shoes",
  fashion: "Fashion",
  furniture: "Furniture",
  gaming: "Gaming",
  default: "SmartBuy AI"
};

const mobileProductDesigns = {
  "iphone 17 lavender": { brand: "iPhone", color: "#eadcf7", accent: "#8b5cf6", screen: "#f3e8ff", cameraCount: 2 },
  "iphone 17 pro titanium blue": { brand: "iPhone Pro", color: "#8fa6bf", accent: "#1e3a8a", screen: "#dbeafe", cameraCount: 3 },
  "iphone 16 pink": { brand: "iPhone", color: "#f9c2d1", accent: "#db2777", screen: "#ffe4e6", cameraCount: 2 },
  "iphone 16e midnight": { brand: "iPhone", color: "#111827", accent: "#94a3b8", screen: "#0f172a", cameraCount: 1 },
  "samsung galaxy s26 ultra silver": { brand: "Galaxy Ultra", color: "#d8dde6", accent: "#334155", screen: "#e0f2fe", cameraCount: 4 },
  "samsung galaxy s26 mint": { brand: "Galaxy", color: "#b9f5d0", accent: "#16a34a", screen: "#dcfce7", cameraCount: 3 },
  "samsung galaxy a56 navy": { brand: "Galaxy A", color: "#172554", accent: "#60a5fa", screen: "#dbeafe", cameraCount: 3 },
  "samsung galaxy m56 graphite": { brand: "Galaxy M", color: "#374151", accent: "#9ca3af", screen: "#e5e7eb", cameraCount: 3 },
  "oneplus 14 emerald green": { brand: "OnePlus", color: "#047857", accent: "#34d399", screen: "#d1fae5", cameraCount: 3 },
  "oneplus nord 6 marble white": { brand: "OnePlus Nord", color: "#f8fafc", accent: "#2563eb", screen: "#e0f2fe", cameraCount: 2 },
  "vivo v50 aura light": { brand: "Vivo", color: "#f5f3ff", accent: "#7c3aed", screen: "#ede9fe", cameraCount: 2 },
  "vivo y400 ocean blue": { brand: "Vivo", color: "#38bdf8", accent: "#0369a1", screen: "#e0f2fe", cameraCount: 2 },
  "xiaomi 16 pro ceramic black": { brand: "Xiaomi", color: "#111827", accent: "#f97316", screen: "#fed7aa", cameraCount: 3 },
  "redmi note 16 pro sunrise gold": { brand: "Redmi", color: "#facc15", accent: "#ea580c", screen: "#fef3c7", cameraCount: 3 },
  "realme gt 8 racing yellow": { brand: "Realme GT", color: "#fde047", accent: "#111827", screen: "#fef9c3", cameraCount: 3 },
  "realme narzo 90 ice blue": { brand: "Realme", color: "#bfdbfe", accent: "#2563eb", screen: "#eff6ff", cameraCount: 2 },
  "oppo reno 14 pearl white": { brand: "Oppo", color: "#fff7ed", accent: "#fb923c", screen: "#ffedd5", cameraCount: 2 },
  "motorola edge 70 forest green": { brand: "Motorola", color: "#14532d", accent: "#86efac", screen: "#dcfce7", cameraCount: 2 },
  "nothing phone 4 transparent": { brand: "Nothing", color: "#f8fafc", accent: "#ef4444", screen: "#fee2e2", cameraCount: 2 },
  "google pixel 11 obsidian": { brand: "Pixel", color: "#111827", accent: "#22c55e", screen: "#dcfce7", cameraCount: 2 }
};

const realProductImages = {
  "iphone 17 lavender": "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=90",
  "iphone 17 pro titanium blue": "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=900&q=90",
  "iphone 16 pink": "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=900&q=90",
  "iphone 16e midnight": "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=900&q=90",
  "samsung galaxy s26 ultra silver": "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=90",
  "samsung galaxy s26 mint": "https://images.unsplash.com/photo-1618478594486-c65b899c4936?auto=format&fit=crop&w=900&q=90",
  "samsung galaxy a56 navy": "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=900&q=90",
  "samsung galaxy m56 graphite": "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=90",
  "oneplus 14 emerald green": "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=900&q=90",
  "oneplus nord 6 marble white": "https://images.unsplash.com/photo-1598965402089-897ce52e8355?auto=format&fit=crop&w=900&q=90",
  "vivo v50 aura light": "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=900&q=90",
  "vivo y400 ocean blue": "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=900&q=90",
  "xiaomi 16 pro ceramic black": "https://images.unsplash.com/photo-1581993192008-63e896f4f744?auto=format&fit=crop&w=900&q=90",
  "redmi note 16 pro sunrise gold": "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=90",
  "realme gt 8 racing yellow": "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?auto=format&fit=crop&w=900&q=90",
  "realme narzo 90 ice blue": "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=900&q=90",
  "oppo reno 14 pearl white": "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=900&q=90",
  "motorola edge 70 forest green": "https://images.unsplash.com/photo-1616410011236-7a42121dd981?auto=format&fit=crop&w=900&q=90",
  "nothing phone 4 transparent": "https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?auto=format&fit=crop&w=900&q=90",
  "google pixel 11 obsidian": "https://images.unsplash.com/photo-1620288627223-53302f4e8c74?auto=format&fit=crop&w=900&q=90"
};

const normalizeText = (value = "") => String(value).toLowerCase();

const getSearchText = (product = {}) => [
  product.name,
  product.brand,
  product.category,
  product.description
].map(normalizeText).join(" ");

const getMobileProductDesign = (product = {}) => {
  const name = normalizeText(product.name);
  const text = getSearchText(product);

  if (mobileProductDesigns[name]) {
    return mobileProductDesigns[name];
  }

  if (text.includes("apple") || text.includes("iphone")) {
    return { brand: "iPhone", color: "#f8fafc", accent: "#64748b", screen: "#e0f2fe", cameraCount: 2 };
  }

  if (text.includes("samsung")) {
    return { brand: "Galaxy", color: "#dbeafe", accent: "#2563eb", screen: "#eff6ff", cameraCount: 3 };
  }

  if (text.includes("oneplus")) {
    return { brand: "OnePlus", color: "#f8fafc", accent: "#dc2626", screen: "#fee2e2", cameraCount: 2 };
  }

  if (text.includes("vivo")) {
    return { brand: "Vivo", color: "#dbeafe", accent: "#7c3aed", screen: "#ede9fe", cameraCount: 2 };
  }

  if (text.includes("xiaomi") || text.includes("redmi")) {
    return { brand: "Xiaomi", color: "#111827", accent: "#f97316", screen: "#ffedd5", cameraCount: 3 };
  }

  if (text.includes("realme")) {
    return { brand: "Realme", color: "#fef08a", accent: "#111827", screen: "#fef9c3", cameraCount: 2 };
  }

  if (text.includes("oppo")) {
    return { brand: "Oppo", color: "#dcfce7", accent: "#16a34a", screen: "#f0fdf4", cameraCount: 2 };
  }

  if (text.includes("motorola")) {
    return { brand: "Motorola", color: "#bbf7d0", accent: "#166534", screen: "#dcfce7", cameraCount: 2 };
  }

  if (text.includes("pixel") || text.includes("google")) {
    return { brand: "Pixel", color: "#111827", accent: "#22c55e", screen: "#dcfce7", cameraCount: 2 };
  }

  if (text.includes("mobile") || text.includes("smartphone") || text.includes("phone")) {
    return { brand: product.brand || "Smartphone", color: "#e0f2fe", accent: "#2563eb", screen: "#eff6ff", cameraCount: 2 };
  }

  return null;
};

const getRealProductImage = (product = {}) => {
  const name = normalizeText(product.name);

  return realProductImages[name] || "";
};

const getImageSetKey = (product = {}) => {
  const text = getSearchText(product);

  if (text.includes("apple") && (text.includes("watch") || text.includes("smartwatch"))) return "appleWatch";
  if (text.includes("watch") || text.includes("smartwatch")) return "smartwatch";

  if (text.includes("apple") && (text.includes("headphone") || text.includes("earbud") || text.includes("airpods"))) return "appleHeadphones";
  if (text.includes("sony") && (text.includes("headphone") || text.includes("earphone") || text.includes("audio"))) return "sonyHeadphones";
  if (text.includes("headphone") || text.includes("earphone") || text.includes("earbud") || text.includes("audio")) return "headphones";

  if (text.includes("mobile") || text.includes("smartphone") || text.includes("iphone") || text.includes("phone")) return "mobile";

  if (text.includes("lenovo") && text.includes("laptop")) return "lenovoLaptop";
  if (text.includes("hp") && text.includes("laptop")) return "hpLaptop";
  if (text.includes("dell") && text.includes("laptop")) return "dellLaptop";
  if (text.includes("asus") && text.includes("laptop")) return "asusLaptop";
  if (text.includes("laptop") || text.includes("notebook")) return "laptop";

  if (text.includes("camera") || text.includes("canon") || text.includes("nikon")) return "camera";
  if (text.includes("tv") || text.includes("television")) return "tv";
  if (text.includes("shoe") || text.includes("sneaker") || text.includes("nike")) return "shoes";
  if (text.includes("fashion") || text.includes("shirt") || text.includes("dress") || text.includes("jeans")) return "fashion";
  if (text.includes("furniture") || text.includes("sofa") || text.includes("chair")) return "furniture";
  if (text.includes("gaming") || text.includes("console") || text.includes("controller")) return "gaming";

  return "default";
};

const getProductSeed = (product = {}) => {
  const seed = String(product._id || product.id || product.name || product.brand || product.category || "default");
  const numberedId = seed.match(/-(\d+)$/);

  if (numberedId) {
    return Number(numberedId[1]) - 1;
  }

  return seed.split("").reduce((total, char) => total + char.charCodeAt(0), 0);
};

const getImageFromSet = (product = {}) => {
  const key = getImageSetKey(product);
  const images = imageSets[key] || imageSets.default;
  const index = getProductSeed(product) % images.length;

  return images[index];
};

const escapeSvgText = (text) => String(text || "")
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

const getCameraCircles = (count = 2) => {
  const positions = [
    [280, 248],
    [350, 248],
    [280, 318],
    [350, 318]
  ];

  return positions.slice(0, count).map(([cx, cy]) => `
    <circle cx="${cx}" cy="${cy}" r="28" fill="#111827"/>
    <circle cx="${cx}" cy="${cy}" r="14" fill="#64748B"/>
    <circle cx="${cx - 8}" cy="${cy - 8}" r="5" fill="#F8FAFC" opacity=".9"/>
  `).join("");
};

const createMobileProductImage = (product = {}, design) => {
  const safeName = escapeSvgText(product.name || "Smartphone").slice(0, 36);
  const safeBrand = escapeSvgText(design.brand || product.brand || "Smartphone").slice(0, 22);

  const svg = `
    <svg width="900" height="900" viewBox="0 0 900 900" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="phoneBack" x1="210" y1="125" x2="500" y2="720" gradientUnits="userSpaceOnUse">
          <stop stop-color="#FFFFFF" stop-opacity=".72"/>
          <stop offset=".36" stop-color="${design.color}"/>
          <stop offset="1" stop-color="${design.accent}" stop-opacity=".42"/>
        </linearGradient>
        <linearGradient id="screenGlow" x1="450" y1="140" x2="650" y2="700" gradientUnits="userSpaceOnUse">
          <stop stop-color="#FFFFFF"/>
          <stop offset=".45" stop-color="${design.screen}"/>
          <stop offset="1" stop-color="${design.accent}" stop-opacity=".34"/>
        </linearGradient>
        <filter id="softShadow" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="28" stdDeviation="30" flood-color="#0F172A" flood-opacity=".18"/>
        </filter>
      </defs>
      <rect width="900" height="900" fill="#FFFFFF"/>
      <circle cx="654" cy="228" r="154" fill="${design.screen}" opacity=".5"/>
      <circle cx="238" cy="640" r="170" fill="${design.color}" opacity=".28"/>
      <ellipse cx="450" cy="768" rx="260" ry="38" fill="#0F172A" opacity=".1"/>

      <g filter="url(#softShadow)">
        <rect x="230" y="138" width="268" height="568" rx="58" fill="url(#phoneBack)" stroke="#D7DEE9" stroke-width="5"/>
        <rect x="263" y="206" width="138" height="158" rx="38" fill="#FFFFFF" opacity=".38"/>
        ${getCameraCircles(design.cameraCount)}
        <circle cx="410" cy="250" r="9" fill="#F8FAFC" opacity=".95"/>
        <path d="M334 474c25-19 55-19 80 0c-12 33-68 33-80 0Z" fill="${design.accent}" opacity=".36"/>
        <text x="364" y="548" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="32" font-weight="900" fill="${design.accent}" opacity=".9">${safeBrand}</text>

        <rect x="418" y="118" width="258" height="598" rx="62" fill="#0B1020"/>
        <rect x="435" y="139" width="224" height="556" rx="46" fill="url(#screenGlow)"/>
        <rect x="501" y="158" width="92" height="24" rx="12" fill="#0B1020"/>
        <circle cx="606" cy="170" r="5" fill="#172033"/>
        <path d="M466 535C508 436 587 432 633 520C596 502 557 513 530 551C506 512 486 501 466 535Z" fill="${design.accent}" opacity=".62"/>
        <path d="M471 380C518 274 589 292 633 375C584 348 520 350 471 380Z" fill="#FFFFFF" opacity=".58"/>
        <path d="M473 246c42-30 111-28 151 0" stroke="#FFFFFF" stroke-width="18" stroke-linecap="round" opacity=".55"/>
      </g>

      <text x="450" y="813" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="900" fill="#0F172A">${safeName}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const createFallbackImage = (label) => {
  const safeLabel = escapeSvgText(label || labels.default).slice(0, 28);

  const svg = `
    <svg width="720" height="720" viewBox="0 0 720 720" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="720" rx="36" fill="#F8FAFC"/>
      <rect x="84" y="84" width="552" height="552" rx="30" fill="#EAF1FB"/>
      <path d="M184 458h352l-36 62H220l-36-62Z" fill="#111827"/>
      <rect x="220" y="202" width="280" height="220" rx="30" fill="#2563EB"/>
      <rect x="252" y="234" width="216" height="144" rx="18" fill="#DBEAFE"/>
      <circle cx="360" cy="306" r="44" fill="#16A34A" fill-opacity=".85"/>
      <text x="360" y="580" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="800" fill="#0F172A">${safeLabel}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const isUsableImage = (image = "") => {
  const value = String(image || "").trim();

  return (
    value &&
    !value.includes("example.com") &&
    !value.includes("placeholder") &&
    !value.startsWith("data:image/svg+xml")
  );
};

export const getProductImageFallback = (product = {}) => {
  const realProductImage = getRealProductImage(product);

  if (realProductImage) {
    return realProductImage;
  }

  const mobileDesign = getMobileProductDesign(product);

  if (mobileDesign) {
    return createMobileProductImage(product, mobileDesign);
  }

  return getImageFromSet(product);
};

export const getProductImagePlaceholder = (product = {}) => {
  const key = getImageSetKey(product);

  return createFallbackImage(labels[key] || product.name || labels.default);
};

export const handleProductImageError = (event, product = {}) => {
  const fallbackImage = getProductImageFallback(product);
  const currentImage = event.currentTarget.src;

  if (currentImage !== fallbackImage) {
    event.currentTarget.src = fallbackImage;

    return;
  }

  event.currentTarget.src = getProductImagePlaceholder(product);
  event.currentTarget.alt = "";
};

export const getProductImage = (product = {}) => {
  const realProductImage = getRealProductImage(product);

  if (realProductImage) {
    return realProductImage;
  }

  const mobileDesign = getMobileProductDesign(product);

  if (mobileDesign) {
    return createMobileProductImage(product, mobileDesign);
  }

  const productImage = product.images?.find(isUsableImage) || product.image;

  if (isUsableImage(productImage)) {
    return productImage;
  }

  return getProductImageFallback(product);
};
