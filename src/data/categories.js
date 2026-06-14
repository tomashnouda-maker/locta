import {
  FaCar,
  FaHome,
  FaMobileAlt,
  FaLaptop,
  FaCouch,
  FaTshirt,
  FaBriefcase,
  FaDog,
  FaTools,
  FaChild,
  FaFutbol,
  FaBook,
  FaBuilding,
  FaIndustry,
} from "react-icons/fa";

const categories = [
  {
    id: "vehicles",
    name: "سيارات",
    nameEn: "Vehicles",
    icon: FaCar,
    color: "#002f34",
    subcategories: [
      {
        id: "cars-for-sale",
        name: "سيارات للبيع",
        fields: ["brand", "model", "year", "km", "fuel", "transmission", "color", "cc"],
      },
      {
        id: "cars-for-rent",
        name: "سيارات للإيجار",
        fields: ["brand", "model", "year", "rentalType", "fuel"],
      },
      {
        id: "motorcycles",
        name: "موتوسيكلات وسكوتر",
        fields: ["brand", "model", "year", "km", "cc"],
      },
      {
        id: "trucks",
        name: "شاحنات ومعدات ثقيلة",
        fields: ["type", "brand", "year", "km"],
      },
      {
        id: "boats",
        name: "قوارب ويخوت",
        fields: ["type", "length", "year"],
      },
      {
        id: "accessories",
        name: "اكسسوارات وقطع غيار",
        fields: ["type", "brand", "condition"],
      },
    ],
  },
  {
    id: "properties",
    name: "عقارات",
    nameEn: "Properties",
    icon: FaHome,
    color: "#3a77ff",
    subcategories: [
      {
        id: "apartments-sale",
        name: "شقق للبيع",
        fields: ["area", "rooms", "bathrooms", "floor", "finish", "furnished"],
      },
      {
        id: "apartments-rent",
        name: "شقق للإيجار",
        fields: ["area", "rooms", "bathrooms", "floor", "finish", "furnished", "rentalPeriod"],
      },
      {
        id: "villas-sale",
        name: "فلل للبيع",
        fields: ["area", "rooms", "bathrooms", "floors", "garden"],
      },
      {
        id: "villas-rent",
        name: "فلل للإيجار",
        fields: ["area", "rooms", "bathrooms", "floors", "garden", "rentalPeriod"],
      },
      {
        id: "land",
        name: "أراضي",
        fields: ["area", "landType"],
      },
      {
        id: "commercial",
        name: "محلات تجارية",
        fields: ["area", "type", "floor"],
      },
      {
        id: "offices",
        name: "مكاتب وعيادات",
        fields: ["area", "floor", "furnished"],
      },
      {
        id: "chalets",
        name: "شاليهات",
        fields: ["area", "rooms", "finish", "view"],
      },
      {
        id: "buildings",
        name: "عمارات كاملة",
        fields: ["area", "floors", "units"],
      },
    ],
  },
  {
    id: "mobiles",
    name: "موبايلات وتابلت",
    nameEn: "Mobiles & Tablets",
    icon: FaMobileAlt,
    color: "#e8b600",
    subcategories: [
      {
        id: "mobile-phones",
        name: "موبايلات",
        fields: ["brand", "model", "storage", "condition", "color"],
      },
      {
        id: "tablets",
        name: "تابلت",
        fields: ["brand", "model", "storage", "condition"],
      },
      {
        id: "mobile-accessories",
        name: "اكسسوارات موبايل",
        fields: ["type", "brand", "condition"],
      },
      {
        id: "smart-watches",
        name: "ساعات ذكية",
        fields: ["brand", "model", "condition"],
      },
      {
        id: "mobile-numbers",
        name: "أرقام مميزة",
        fields: ["network", "type"],
      },
    ],
  },
  {
    id: "electronics",
    name: "إلكترونيات وأجهزة منزلية",
    nameEn: "Electronics & Home Appliances",
    icon: FaLaptop,
    color: "#ff6f00",
    subcategories: [
      {
        id: "computers-laptops",
        name: "كمبيوتر ولابتوب",
        fields: ["brand", "type", "processor", "ram", "storage", "condition"],
      },
      {
        id: "tvs",
        name: "تليفزيونات وشاشات",
        fields: ["brand", "size", "type", "condition"],
      },
      {
        id: "gaming",
        name: "ألعاب فيديو وملحقاتها",
        fields: ["platform", "type", "condition"],
      },
      {
        id: "cameras",
        name: "كاميرات وتصوير",
        fields: ["brand", "type", "condition"],
      },
      {
        id: "home-appliances",
        name: "أجهزة منزلية",
        fields: ["type", "brand", "condition"],
      },
      {
        id: "ac-heating",
        name: "تكييفات وتدفئة",
        fields: ["brand", "type", "power", "condition"],
      },
      {
        id: "printers-scanners",
        name: "طابعات وماسحات ضوئية",
        fields: ["brand", "type", "condition"],
      },
    ],
  },
  {
    id: "furniture",
    name: "أثاث ومفروشات",
    nameEn: "Furniture & Decor",
    icon: FaCouch,
    color: "#8b5e3c",
    subcategories: [
      {
        id: "living-room",
        name: "أثاث غرفة المعيشة",
        fields: ["type", "condition", "material"],
      },
      {
        id: "bedroom",
        name: "أثاث غرفة النوم",
        fields: ["type", "condition", "material"],
      },
      {
        id: "kitchen",
        name: "أثاث المطبخ",
        fields: ["type", "condition"],
      },
      {
        id: "office-furniture",
        name: "أثاث مكتبي",
        fields: ["type", "condition"],
      },
      {
        id: "outdoor-furniture",
        name: "أثاث حدائق وأماكن خارجية",
        fields: ["type", "condition", "material"],
      },
      {
        id: "carpets",
        name: "سجاد وموكيت",
        fields: ["type", "size", "condition"],
      },
      {
        id: "curtains",
        name: "ستائر ومفروشات",
        fields: ["type", "condition"],
      },
      {
        id: "lighting",
        name: "إضاءة وديكور",
        fields: ["type", "condition"],
      },
    ],
  },
  {
    id: "fashion",
    name: "أزياء وموضة",
    nameEn: "Fashion & Beauty",
    icon: FaTshirt,
    color: "#e91e63",
    subcategories: [
      {
        id: "mens-clothing",
        name: "ملابس رجالي",
        fields: ["type", "size", "condition"],
      },
      {
        id: "womens-clothing",
        name: "ملابس حريمي",
        fields: ["type", "size", "condition"],
      },
      {
        id: "kids-clothing",
        name: "ملابس أطفال",
        fields: ["type", "size", "age", "condition"],
      },
      {
        id: "shoes",
        name: "أحذية",
        fields: ["type", "size", "gender", "condition"],
      },
      {
        id: "bags",
        name: "شنط وحقائب",
        fields: ["type", "brand", "condition"],
      },
      {
        id: "watches",
        name: "ساعات",
        fields: ["brand", "type", "condition"],
      },
      {
        id: "accessories-fashion",
        name: "اكسسوارات ومجوهرات",
        fields: ["type", "material", "condition"],
      },
      {
        id: "beauty",
        name: "مستحضرات تجميل وعناية",
        fields: ["type", "brand", "condition"],
      },
    ],
  },
  {
    id: "jobs",
    name: "وظائف وخدمات",
    nameEn: "Jobs & Services",
    icon: FaBriefcase,
    color: "#4caf50",
    subcategories: [
      {
        id: "accounting",
        name: "محاسبة ومالية",
        fields: ["jobType", "experience", "education"],
      },
      {
        id: "engineering",
        name: "هندسة",
        fields: ["jobType", "experience", "specialization"],
      },
      {
        id: "it-jobs",
        name: "تكنولوجيا المعلومات",
        fields: ["jobType", "experience", "specialization"],
      },
      {
        id: "marketing",
        name: "تسويق ومبيعات",
        fields: ["jobType", "experience"],
      },
      {
        id: "medical",
        name: "طب وصحة",
        fields: ["jobType", "experience", "specialization"],
      },
      {
        id: "education-jobs",
        name: "تعليم ودروس خصوصية",
        fields: ["jobType", "subject", "level"],
      },
      {
        id: "drivers",
        name: "سائقين",
        fields: ["jobType", "licenseType"],
      },
      {
        id: "crafts",
        name: "حرف وصناعات يدوية",
        fields: ["jobType", "specialization"],
      },
      {
        id: "restaurants-hotels",
        name: "مطاعم وفنادق",
        fields: ["jobType", "experience"],
      },
      {
        id: "other-jobs",
        name: "وظائف أخرى",
        fields: ["jobType", "experience"],
      },
    ],
  },
  {
    id: "pets",
    name: "حيوانات أليفة",
    nameEn: "Pets",
    icon: FaDog,
    color: "#795548",
    subcategories: [
      {
        id: "cats",
        name: "قطط",
        fields: ["breed", "age", "gender", "vaccinated"],
      },
      {
        id: "dogs",
        name: "كلاب",
        fields: ["breed", "age", "gender", "vaccinated"],
      },
      {
        id: "birds",
        name: "طيور",
        fields: ["type", "age"],
      },
      {
        id: "fish",
        name: "أسماك",
        fields: ["type"],
      },
      {
        id: "pet-food",
        name: "طعام حيوانات",
        fields: ["type", "brand"],
      },
      {
        id: "pet-accessories",
        name: "مستلزمات حيوانات",
        fields: ["type"],
      },
    ],
  },
  {
    id: "services",
    name: "خدمات",
    nameEn: "Services",
    icon: FaTools,
    color: "#607d8b",
    subcategories: [
      {
        id: "maintenance",
        name: "صيانة وإصلاح",
        fields: ["serviceType"],
      },
      {
        id: "cleaning",
        name: "تنظيف ونظافة",
        fields: ["serviceType"],
      },
      {
        id: "transport",
        name: "نقل وشحن",
        fields: ["serviceType"],
      },
      {
        id: "events",
        name: "تنظيم حفلات ومناسبات",
        fields: ["serviceType"],
      },
      {
        id: "design",
        name: "تصميم وجرافيك",
        fields: ["serviceType"],
      },
      {
        id: "legal",
        name: "خدمات قانونية",
        fields: ["serviceType"],
      },
      {
        id: "health",
        name: "خدمات صحية",
        fields: ["serviceType"],
      },
      {
        id: "other-services",
        name: "خدمات أخرى",
        fields: ["serviceType"],
      },
    ],
  },
  {
    id: "kids",
    name: "أطفال ورضع",
    nameEn: "Kids & Babies",
    icon: FaChild,
    color: "#ff5722",
    subcategories: [
      {
        id: "baby-clothes",
        name: "ملابس أطفال",
        fields: ["type", "age", "gender", "condition"],
      },
      {
        id: "strollers",
        name: "عربيات وكراسي أطفال",
        fields: ["brand", "condition"],
      },
      {
        id: "toys",
        name: "ألعاب أطفال",
        fields: ["type", "age", "condition"],
      },
      {
        id: "baby-care",
        name: "مستلزمات أطفال",
        fields: ["type", "condition"],
      },
      {
        id: "nursery-furniture",
        name: "أثاث أطفال",
        fields: ["type", "condition"],
      },
    ],
  },
  {
    id: "sports",
    name: "رياضة ولياقة",
    nameEn: "Sports & Fitness",
    icon: FaFutbol,
    color: "#009688",
    subcategories: [
      {
        id: "gym-equipment",
        name: "أجهزة رياضية",
        fields: ["type", "brand", "condition"],
      },
      {
        id: "bicycles",
        name: "دراجات",
        fields: ["type", "brand", "size", "condition"],
      },
      {
        id: "sports-wear",
        name: "ملابس رياضية",
        fields: ["type", "size", "condition"],
      },
      {
        id: "sports-equipment",
        name: "معدات رياضية",
        fields: ["sport", "type", "condition"],
      },
      {
        id: "supplements",
        name: "مكملات غذائية",
        fields: ["type", "brand"],
      },
    ],
  },
  {
    id: "books",
    name: "كتب وتعليم وهوايات",
    nameEn: "Books, Education & Hobbies",
    icon: FaBook,
    color: "#673ab7",
    subcategories: [
      {
        id: "books-sale",
        name: "كتب",
        fields: ["type", "language", "condition"],
      },
      {
        id: "musical-instruments",
        name: "آلات موسيقية",
        fields: ["type", "brand", "condition"],
      },
      {
        id: "art-crafts",
        name: "فنون وحرف",
        fields: ["type", "condition"],
      },
      {
        id: "courses",
        name: "دورات تدريبية",
        fields: ["subject", "level", "duration"],
      },
      {
        id: "collectibles",
        name: "مقتنيات وتحف",
        fields: ["type", "era", "condition"],
      },
    ],
  },
  {
    id: "business",
    name: "تجارة وصناعة",
    nameEn: "Business & Industrial",
    icon: FaBuilding,
    color: "#455a64",
    subcategories: [
      {
        id: "business-equipment",
        name: "معدات تجارية",
        fields: ["type", "condition"],
      },
      {
        id: "raw-materials",
        name: "مواد خام",
        fields: ["type"],
      },
      {
        id: "medical-equipment",
        name: "معدات طبية",
        fields: ["type", "brand", "condition"],
      },
      {
        id: "restaurant-equipment",
        name: "معدات مطاعم",
        fields: ["type", "condition"],
      },
      {
        id: "business-sale",
        name: "بيع بالجملة",
        fields: ["type", "quantity"],
      },
    ],
  },
  {
    id: "industrial",
    name: "معدات صناعية",
    nameEn: "Industrial Equipment",
    icon: FaIndustry,
    color: "#37474f",
    subcategories: [
      {
        id: "heavy-machinery",
        name: "آلات ثقيلة",
        fields: ["type", "brand", "year", "condition"],
      },
      {
        id: "generators",
        name: "مولدات كهرباء",
        fields: ["brand", "power", "condition"],
      },
      {
        id: "welding",
        name: "لحام ومعدات",
        fields: ["type", "brand", "condition"],
      },
      {
        id: "safety-equipment",
        name: "معدات سلامة",
        fields: ["type", "condition"],
      },
    ],
  },
];

export const egyptLocations = [
  { id: "cairo", name: "القاهرة" },
  { id: "giza", name: "الجيزة" },
  { id: "alex", name: "الإسكندرية" },
  { id: "sharkia", name: "الشرقية" },
  { id: "dakahlia", name: "الدقهلية" },
  { id: "beheira", name: "البحيرة" },
  { id: "qalyubia", name: "القليوبية" },
  { id: "minya", name: "المنيا" },
  { id: "mansoura", name: "المنصورة" },
  { id: "gharbia", name: "الغربية" },
  { id: "fayoum", name: "الفيوم" },
  { id: "sohag", name: "سوهاج" },
  { id: "asyut", name: "أسيوط" },
  { id: "ismailia", name: "الإسماعيلية" },
  { id: "kafr-el-sheikh", name: "كفر الشيخ" },
  { id: "beni-suef", name: "بني سويف" },
  { id: "qena", name: "قنا" },
  { id: "damietta", name: "دمياط" },
  { id: "aswan", name: "أسوان" },
  { id: "monufia", name: "المنوفية" },
  { id: "port-said", name: "بورسعيد" },
  { id: "suez", name: "السويس" },
  { id: "luxor", name: "الأقصر" },
  { id: "matrouh", name: "مطروح" },
  { id: "red-sea", name: "البحر الأحمر" },
  { id: "north-sinai", name: "شمال سيناء" },
  { id: "south-sinai", name: "جنوب سيناء" },
  { id: "new-valley", name: "الوادي الجديد" },
  { id: "sixth-october", name: "السادس من أكتوبر" },
  { id: "new-cairo", name: "القاهرة الجديدة" },
  { id: "obour", name: "العبور" },
  { id: "shorouk", name: "الشروق" },
  { id: "madinaty", name: "مدينتي" },
  { id: "nasr-city", name: "مدينة نصر" },
  { id: "heliopolis", name: "مصر الجديدة" },
  { id: "downtown", name: "وسط البلد" },
  { id: "maadi", name: "المعادي" },
  { id: "zamalek", name: "الزمالك" },
  { id: "mohandessin", name: "المهندسين" },
  { id: "dokki", name: "الدقي" },
];

export default categories;
