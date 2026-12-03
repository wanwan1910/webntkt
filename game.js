            (function () {
               const CROPS = [
                  {
                     id: "wheat",
                     name: "Lúa mì",
                     icon: "🌾",
                     grow: 60,
                     sell: 22,
                     xp: 12,
                     unlock: 1,
                     rot: 8,
                  },
                  {
                     id: "corn",
                     name: "Bắp ngô",
                     icon: "🌽",
                     grow: 120,
                     sell: 40,
                     xp: 18,
                     unlock: 1,
                     rot: 10,
                  },
                  {
                     id: "carrot",
                     name: "Cà rốt",
                     icon: "🥕",
                     grow: 180,
                     sell: 64,
                     xp: 25,
                     unlock: 1,
                     rot: 12,
                  },
                  {
                     id: "tomato",
                     name: "Cà chua",
                     icon: "🍅",
                     grow: 240,
                     sell: 82,
                     xp: 32,
                     unlock: 3,
                     rot: 15,
                  },
                  {
                     id: "potato",
                     name: "Khoai tây",
                     icon: "🥔",
                     grow: 330,
                     sell: 112,
                     xp: 42,
                     unlock: 5,
                     rot: 15,
                  },
                  {
                     id: "cabbage",
                     name: "Bắp cải",
                     icon: "🥬",
                     grow: 420,
                     sell: 145,
                     xp: 52,
                     unlock: 7,
                     rot: 18,
                  },
                  {
                     id: "sugarcane",
                     name: "Mía",
                     icon: "🎋",
                     grow: 480,
                     sell: 160,
                     xp: 60,
                     unlock: 9,
                     rot: 20,
                  },
                  {
                     id: "pumpkin",
                     name: "Bí ngô",
                     icon: "🎃",
                     grow: 540,
                     sell: 205,
                     xp: 68,
                     unlock: 10,
                     rot: 20,
                  },
                  {
                     id: "cotton",
                     name: "Bông vải",
                     icon: "&#9729;&#65039;",
                     grow: 600,
                     sell: 230,
                     xp: 75,
                     unlock: 11,
                     rot: 25,
                  },
                  {
                     id: "watermelon",
                     name: "Dưa hấu",
                     icon: "🍉",
                     grow: 660,
                     sell: 275,
                     xp: 84,
                     unlock: 12,
                     rot: 25,
                  },
                  {
                     id: "soybean",
                     name: "Đậu nành",
                     icon: "🫘",
                     grow: 720,
                     sell: 310,
                     xp: 95,
                     unlock: 14,
                     rot: 30,
                  },
                  {
                     id: "grape",
                     name: "Nho",
                     icon: "🍇",
                     grow: 780,
                     sell: 350,
                     xp: 102,
                     unlock: 15,
                     rot: 30,
                  },
                  {
                     id: "strawberry",
                     name: "Dâu tây",
                     icon: "🍓",
                     grow: 900,
                     sell: 430,
                     xp: 120,
                     unlock: 18,
                     rot: 35,
                  },
                  {
                     id: "chili",
                     name: "Ớt hiểm",
                     icon: "🌶&#65039;",
                     grow: 960,
                     sell: 480,
                     xp: 135,
                     unlock: 19,
                     rot: 35,
                  },
                  {
                     id: "goldpepper",
                     name: "Ớt chuông",
                     icon: "🔔",
                     grow: 1050,
                     sell: 540,
                     xp: 145,
                     unlock: 20,
                     rot: 40,
                  },
                  {
                     id: "coffee",
                     name: "Cà phê",
                     icon: "&#9749;",
                     grow: 1140,
                     sell: 620,
                     xp: 160,
                     unlock: 22,
                     rot: 40,
                  },
                  {
                     id: "dragonfruit",
                     name: "Thanh long",
                     icon: "🐉",
                     grow: 1260,
                     sell: 700,
                     xp: 185,
                     unlock: 25,
                     rot: 45,
                  },
                  {
                     id: "pineapple",
                     name: "Dứa",
                     icon: "🍍",
                     grow: 1440,
                     sell: 820,
                     xp: 210,
                     unlock: 28,
                     rot: 45,
                  },
                  {
                     id: "peanut",
                     name: "Đậu phộng",
                     icon: "🥜",
                     grow: 1620,
                     sell: 950,
                     xp: 240,
                     unlock: 30,
                     rot: 50,
                  },
                  {
                     id: "apple",
                     name: "Táo",
                     icon: "🍎",
                     grow: 1800,
                     sell: 1100,
                     xp: 280,
                     unlock: 35,
                     rot: 60,
                  },
                  {
                     id: "banana",
                     name: "Chuối",
                     icon: "🍌",
                     grow: 1980,
                     sell: 1300,
                     xp: 320,
                     unlock: 40,
                     rot: 60,
                  },
                  {
                     id: "mango",
                     name: "Xoài",
                     icon: "🥭",
                     grow: 2160,
                     sell: 1550,
                     xp: 370,
                     unlock: 45,
                     rot: 70,
                  },
                  {
                     id: "coconut",
                     name: "Dừa",
                     icon: "🥥",
                     grow: 2400,
                     sell: 1800,
                     xp: 420,
                     unlock: 50,
                     rot: 80,
                  },
                  {
                     id: "durian",
                     name: "Sầu riêng",
                     icon: "🍈",
                     grow: 2700,
                     sell: 2200,
                     xp: 500,
                     unlock: 55,
                     rot: 90,
                  },
                  {
                     id: "rice",
                     name: "Lúa gạo",
                     icon: "🌾",
                     grow: 2880,
                     sell: 2500,
                     xp: 580,
                     unlock: 60,
                     rot: 100,
                  },
               ].map((c) => ({
                  ...c,
                  buy: c.sell * 3.0,
               }));
               const GOODS = [
                  {
                     id: "bread",
                     name: "Bánh Mì",
                     icon: "🍞",
                     sell: 140,
                  },
                  {
                     id: "chicken_feed",
                     name: "Cám gà",
                     icon: "🥣",
                     sell: 40,
                  },
                  {
                     id: "cow_feed",
                     name: "Cám bò",
                     icon: "🥣",
                     sell: 75,
                  },
                  {
                     id: "pig_feed",
                     name: "Cám heo",
                     icon: "🥣",
                     sell: 90,
                  },
                  {
                     id: "sheep_feed",
                     name: "Cám cừu",
                     icon: "🥣",
                     sell: 105,
                  },
                  {
                     id: "duck_feed",
                     name: "Cám vịt",
                     icon: "🥣",
                     sell: 120,
                  },
                  {
                     id: "rabbit_feed",
                     name: "Cám thỏ",
                     icon: "🥣",
                     sell: 130,
                  },
                  {
                     id: "fish_feed",
                     name: "Cám cá",
                     icon: "🥣",
                     sell: 150,
                  },
                  {
                     id: "egg",
                     name: "Trứng",
                     icon: "🥚",
                     sell: 90,
                  },
                  {
                     id: "milk",
                     name: "Sữa",
                     icon: "🥛",
                     sell: 160,
                  },
                  {
                     id: "sugar",
                     name: "Đường",
                     icon: "🍯",
                     sell: 110,
                  },
                  {
                     id: "cheese",
                     name: "Phô mai",
                     icon: "🧀",
                     sell: 245,
                  },
                  {
                     id: "wool",
                     name: "Len",
                     icon: "🧶",
                     sell: 135,
                  },
                  {
                     id: "bacon",
                     name: "Thịt xông khói",
                     icon: "🥓",
                     sell: 295,
                  },
                  {
                     id: "duck_feather",
                     name: "Lông vịt",
                     icon: "🪶",
                     sell: 320,
                  },
                  {
                     id: "rabbit_fur",
                     name: "Lông thỏ",
                     icon: "&#9729;&#65039;",
                     sell: 380,
                  },
                  {
                     id: "fish_meat",
                     name: "Filet cá",
                     icon: "🐟",
                     sell: 450,
                  },
                  {
                     id: "apple_juice",
                     name: "Nước táo",
                     icon: "🧃",
                     sell: 600,
                  },
                  {
                     id: "cloth",
                     name: "Vải sợi",
                     icon: "🧵",
                     sell: 550,
                  },
                  {
                     id: "carrot_cake",
                     name: "Bánh cà rốt",
                     icon: "🍰",
                     sell: 720,
                  },
                  {
                     id: "tomato_sauce",
                     name: "Tương cà",
                     icon: "🥫",
                     sell: 480,
                  },
                  {
                     id: "coconut_milk",
                     name: "Nước cốt dừa",
                     icon: "🥥",
                     sell: 850,
                  },
                  {
                     id: "durian_creme",
                     name: "Kem sầu riêng",
                     icon: "🍦",
                     sell: 1200,
                  },
                  {
                     id: "mango_sticky_rice",
                     name: "Xôi xoài",
                     icon: "🥭",
                     sell: 1500,
                  },
                  {
                     id: "tropical_salad",
                     name: "Salad nhiệt đới",
                     icon: "🥗",
                     sell: 1800,
                  },
                  {
                     id: "coconut_candy",
                     name: "Kẹo dừa",
                     icon: "🍬",
                     sell: 950,
                  },
                  {
                     id: "cheese_cake",
                     name: "Bánh phô mai",
                     icon: "🍰",
                     sell: 980,
                  },
                  {
                     id: "cheese_salad",
                     name: "Salad phô mai",
                     icon: "🥗",
                     sell: 860,
                  },
               ];
               // VẬT PHẨM VẬT TƯ & THUỐC TRỊ BỆNH
               const REMEDY_ITEMS = [
                  {
                     id: "weed_killer",
                     name: "Thuốc diệt cỏ",
                     icon: "🧪",
                     buy: 5,
                     desc: "Diệt cỏ dại bám trên ô đất",
                  },
                  {
                     id: "pesticide",
                     name: "Thuốc trừ sâu",
                     icon: "🧯",
                     buy: 8,
                     desc: "Trị sâu ăn lá phá hoại cây trồng",
                  },
                  {
                     id: "animal_medicine",
                     name: "Thuốc thú y",
                     icon: "💊",
                     buy: 12,
                     desc: "Chữa khỏi dịch bệnh cho vật nuôi",
                  },
               ];
               // HỆ THỐNG THỜI TIẾT
               const WEATHER_TYPES = [
                  {
                     id: "sunny",
                     name: "Nắng rực rỡ &#9728;&#65039;",
                     desc: "Tốc độ phát triển bình thường",
                     speedMult: 1,
                     pestChance: 0.08,
                  },
                  {
                     id: "rainy",
                     name: "Mưa rào 🌧&#65039;",
                     desc: "Cây lớn nhanh hơn 20%, vật nuôi dễ ốm",
                     speedMult: 1.2,
                     pestChance: 0.12,
                  },
                  {
                     id: "stormy",
                     name: "Bão gió 🌩&#65039;",
                     desc: "Sâu bệnh & Cỏ dại xuất hiện nhiều hơn",
                     speedMult: 1,
                     pestChance: 0.2,
                  },
               ];
               let currentWeather = WEATHER_TYPES[0];
               const MACHINE_DEFS = [
                  {
                     id: "feedmill",
                     name: "Cối xay thức ăn",
                     icon: "&#9881;&#65039;",
                     unlock: 1,
                     cost: 500,
                     recipes: [
                        {
                           id: "make_chicken_feed",
                           name: "Cám gà",
                           output: "chicken_feed",
                           outputQty: 1,
                           time: 20,
                           inputs: {
                              wheat: 2,
                           },
                           xp: 5,
                        },
                        {
                           id: "make_cow_feed",
                           name: "Cám bò",
                           output: "cow_feed",
                           outputQty: 1,
                           time: 30,
                           inputs: {
                              corn: 2,
                           },
                           xp: 8,
                        },
                        {
                           id: "make_pig_feed",
                           name: "Cám heo",
                           output: "pig_feed",
                           outputQty: 1,
                           time: 40,
                           inputs: {
                              soybean: 2,
                           },
                           xp: 10,
                        },
                        {
                           id: "make_sheep_feed",
                           name: "Cám cừu",
                           output: "sheep_feed",
                           outputQty: 1,
                           time: 45,
                           inputs: {
                              wheat: 2,
                              soybean: 1,
                           },
                           xp: 12,
                        },
                        {
                           id: "make_duck_feed",
                           name: "Cám vịt",
                           output: "duck_feed",
                           outputQty: 1,
                           time: 50,
                           inputs: {
                              corn: 2,
                              wheat: 1,
                           },
                           xp: 15,
                        },
                        {
                           id: "make_rabbit_feed",
                           name: "Cám thỏ",
                           output: "rabbit_feed",
                           outputQty: 1,
                           time: 55,
                           inputs: {
                              carrot: 2,
                           },
                           xp: 15,
                        },
                        {
                           id: "make_fish_feed",
                           name: "Cám cá",
                           output: "fish_feed",
                           outputQty: 1,
                           time: 60,
                           inputs: {
                              soybean: 2,
                              corn: 1,
                           },
                           xp: 18,
                        },
                     ],
                  },
                  {
                     id: "dairy",
                     name: "Máy làm sữa",
                     icon: "🧀",
                     unlock: 12,
                     cost: 1600,
                     recipes: [
                        {
                           id: "make_cheese",
                           name: "Làm phô mai",
                           output: "cheese",
                           outputQty: 1,
                           time: 180,
                           inputs: {
                              milk: 2,
                           },
                           xp: 25,
                        },
                     ],
                  },
                  {
                     id: "sugarmill",
                     name: "Nhà máy đường",
                     icon: "🏭",
                     unlock: 9,
                     cost: 950,
                     recipes: [
                        {
                           id: "make_sugar",
                           name: "Làm Đường",
                           output: "sugar",
                           outputQty: 1,
                           time: 90,
                           inputs: {
                              sugarcane: 3,
                           },
                           xp: 12,
                        },
                        {
                           id: "make_coconut_candy",
                           name: "Làm kẹo dừa",
                           output: "coconut_candy",
                           outputQty: 1,
                           time: 300,
                           inputs: {
                              coconut_milk: 1,
                              sugar: 2,
                           },
                           xp: 45,
                        },
                     ],
                  },
                  {
                     id: "bakery",
                     name: "Lò bánh",
                     icon: "🔥",
                     unlock: 10,
                     cost: 1200,
                     recipes: [
                        {
                           id: "make_bread",
                           name: "Bánh mì",
                           output: "bread",
                           outputQty: 1,
                           time: 120,
                           inputs: {
                              wheat: 3,
                           },
                           xp: 15,
                        },
                        {
                           id: "make_carrot_cake",
                           name: "Bánh cà rốt",
                           output: "carrot_cake",
                           outputQty: 1,
                           time: 240,
                           inputs: {
                              carrot: 2,
                              wheat: 2,
                              egg: 1,
                           },
                           xp: 35,
                        },
                        {
                           id: "make_cheese_cake",
                           name: "Bánh phô mai",
                           output: "cheese_cake",
                           outputQty: 1,
                           time: 360,
                           inputs: {
                              cheese: 2,
                              milk: 1,
                              sugar: 1,
                           },
                           xp: 55,
                        },
                     ],
                  },
                  {
                     id: "loom",
                     name: "Máy dệt",
                     icon: "🧶",
                     unlock: 15,
                     cost: 2000,
                     recipes: [
                        {
                           id: "make_cloth",
                           name: "Dệt vải",
                           output: "cloth",
                           outputQty: 1,
                           time: 300,
                           inputs: {
                              cotton: 3,
                           },
                           xp: 40,
                        },
                     ],
                  },
                  {
                     id: "saucelab",
                     name: "Xưởng nước sốt",
                     icon: "🥫",
                     unlock: 20,
                     cost: 2500,
                     recipes: [
                        {
                           id: "make_tomato_sauce",
                           name: "Tương cà",
                           output: "tomato_sauce",
                           outputQty: 1,
                           time: 180,
                           inputs: {
                              tomato: 3,
                              chili: 1,
                           },
                           xp: 30,
                        },
                     ],
                  },
                  {
                     id: "juicer",
                     name: "Máy ép trái cây",
                     icon: "🥤",
                     unlock: 35,
                     cost: 3000,
                     recipes: [
                        {
                           id: "make_apple_juice",
                           name: "Nước táo",
                           output: "apple_juice",
                           outputQty: 1,
                           time: 360,
                           inputs: {
                              apple: 3,
                           },
                           xp: 50,
                        },
                        {
                           id: "make_coconut_milk",
                           name: "Ép nước cốt dừa",
                           output: "coconut_milk",
                           outputQty: 1,
                           time: 400,
                           inputs: {
                              coconut: 2,
                           },
                           xp: 65,
                        },
                     ],
                  },
                  {
                     id: "kitchen",
                     name: "Bếp nấu ăn",
                     icon: "🍳",
                     unlock: 45,
                     cost: 5000,
                     recipes: [
                        {
                           id: "make_mango_sticky_rice",
                           name: "Nấu xôi xoài",
                           output: "mango_sticky_rice",
                           outputQty: 1,
                           time: 600,
                           inputs: {
                              mango: 2,
                              rice: 2,
                              coconut_milk: 1,
                           },
                           xp: 120,
                        },
                        {
                           id: "make_durian_creme",
                           name: "Làm kem sầu riêng",
                           output: "durian_creme",
                           outputQty: 1,
                           time: 700,
                           inputs: {
                              durian: 1,
                              milk: 1,
                              sugar: 1,
                           },
                           xp: 150,
                        },
                        {
                           id: "make_tropical_salad",
                           name: "Trộn salad",
                           output: "tropical_salad",
                           outputQty: 1,
                           time: 500,
                           inputs: {
                              pineapple: 1,
                              banana: 1,
                              mango: 1,
                              strawberry: 1,
                           },
                           xp: 140,
                        },
                        {
                           id: "make_cheese_salad",
                           name: "Trộn salad phô mai",
                           output: "cheese_salad",
                           outputQty: 1,
                           time: 320,
                           inputs: {
                              cheese: 1,
                              tomato: 2,
                              cabbage: 1,
                           },
                           xp: 60,
                        },
                     ],
                  },
               ];
               const ANIMAL_FACILITIES = [
                  {
                     id: "chicken_coop",
                     name: "Chuồng Gà",
                     icon: "🐔",
                     unlock: 1,
                     cost: 300,
                     animalCost: 50,
                     animalType: "chicken",
                     animalName: "Gà",
                     product: "egg",
                     feed: "chicken_feed",
                     time: 60,
                  },
                  {
                     id: "cow_barn",
                     name: "Chuồng Bò",
                     icon: "🐄",
                     unlock: 5,
                     cost: 800,
                     animalCost: 150,
                     animalType: "cow",
                     animalName: "Bò",
                     product: "milk",
                     feed: "cow_feed",
                     time: 120,
                  },
                  {
                     id: "pig_pen",
                     name: "Chuồng Heo",
                     icon: "🐷",
                     unlock: 14,
                     cost: 1500,
                     animalCost: 300,
                     animalType: "pig",
                     animalName: "Heo",
                     product: "bacon",
                     feed: "pig_feed",
                     time: 180,
                  },
                  {
                     id: "sheep_barn",
                     name: "Chuồng Cừu",
                     icon: "🐑",
                     unlock: 20,
                     cost: 2200,
                     animalCost: 500,
                     animalType: "sheep",
                     animalName: "Cừu",
                     product: "wool",
                     feed: "sheep_feed",
                     time: 240,
                  },
                  {
                     id: "duck_pond",
                     name: "Ao Vịt",
                     icon: "🦆",
                     unlock: 25,
                     cost: 3000,
                     animalCost: 600,
                     animalType: "duck",
                     animalName: "Vịt",
                     product: "duck_feather",
                     feed: "duck_feed",
                     time: 300,
                  },
                  {
                     id: "rabbit_hutch",
                     name: "Chuồng Thỏ",
                     icon: "🐰",
                     unlock: 30,
                     cost: 4000,
                     animalCost: 800,
                     animalType: "rabbit",
                     animalName: "Thỏ",
                     product: "rabbit_fur",
                     feed: "rabbit_feed",
                     time: 360,
                  },
                  {
                     id: "fish_pond",
                     name: "Hồ Cá",
                     icon: "🐟",
                     unlock: 40,
                     cost: 6000,
                     animalCost: 1200,
                     animalType: "fish",
                     animalName: "Cá",
                     product: "fish_meat",
                     feed: "fish_feed",
                     time: 480,
                  },
               ];
               const ANIMAL_RULES = {
                  chicken: {
                     feed: "chicken_feed",
                     feedQty: 1,
                     time: 40,
                     product: "egg",
                     productQty: 1,
                     xp: 8,
                     icon: "🐔",
                  },
                  cow: {
                     feed: "cow_feed",
                     feedQty: 1,
                     time: 120,
                     product: "milk",
                     productQty: 1,
                     xp: 20,
                     icon: "🐄",
                  },
                  pig: {
                     feed: "pig_feed",
                     feedQty: 1,
                     time: 240,
                     product: "bacon",
                     productQty: 1,
                     xp: 40,
                     icon: "🐷",
                  },
                  sheep: {
                     feed: "sheep_feed",
                     feedQty: 1,
                     time: 360,
                     product: "wool",
                     productQty: 1,
                     xp: 55,
                     icon: "🐑",
                  },
                  duck: {
                     feed: "duck_feed",
                     feedQty: 1,
                     time: 480,
                     product: "duck_feather",
                     productQty: 1,
                     xp: 70,
                     icon: "🦆",
                  },
                  rabbit: {
                     feed: "rabbit_feed",
                     feedQty: 1,
                     time: 600,
                     product: "rabbit_fur",
                     productQty: 1,
                     xp: 85,
                     icon: "🐰",
                  },
                  fish: {
                     feed: "fish_feed",
                     feedQty: 1,
                     time: 800,
                     product: "fish_meat",
                     productQty: 1,
                     xp: 110,
                     icon: "🐟",
                  },
               };
               let currentExpandedMachineId = null;
               let currentExpandedPenId = null;
               const KEY = "farm_new_users_001";
               const firebaseConfig = {
                  apiKey: "AIzaSyCnoRmhOTTYD81E42GuanHbxY51qclZ7UA",
                  authDomain: "nongtraiwebtpqstudioofficial.firebaseapp.com",
                  projectId: "nongtraiwebtpqstudioofficial",
                  storageBucket:
                     "nongtraiwebtpqstudioofficial.firebasestorage.app",
                  messagingSenderId: "804495706264",
                  appId: "1:804495706264:web:405372304b7baef58028ed",
               };
               let fbApp = null,
                  auth = null,
                  db = null,
                  currentUser = null,
                  cloudReady = false;
               let suppressAutoSave = false;
               let isCloudStateLoaded = false;
               let cloudLoadToken = 0;
               let unsubscribeMarket = null;

               function updateCloudStatus(text) {
                  const el = document.getElementById("cloudStatus");
                  if (el) el.innerHTML = text;
               }

               function getSaveRef(uid) {
                  return window.FB.doc(db, "users_001", uid, "game", "save");
               }

               function defaultState() {
                  const inv = {};
                  CROPS.forEach((c) => (inv[c.id] = 0));
                  GOODS.forEach((g) => (inv[g.id] = 0));
                  REMEDY_ITEMS.forEach((r) => (inv[r.id] = 0));
                  const mOwned = {},
                     mState = {};
                  MACHINE_DEFS.forEach((m) => {
                     mOwned[m.id] = false;
                     mState[m.id] = {
                        busy: false,
                        recipeId: null,
                        start: 0,
                        end: 0,
                     };
                  });
                  const fOwned = {};
                  ANIMAL_FACILITIES.forEach((f) => (fOwned[f.id] = false));
                  return {
                     gold: 1000,
                     level: 1,
                     xp: 0,
                     plotsUnlocked: 3,
                     inventory: inv,
                     plots: Array.from(
                        {
                           length: 6,
                        },
                        () => ({
                           state: "empty",
                           crop: null,
                           start: 0,
                           end: 0,
                           deadAt: 0,
                           pest: null,
                        }),
                     ),
                     machinesOwned: mOwned,
                     machinesState: mState,
                     facilitiesOwned: fOwned,
                     animals: [],
                     truckOrders: [],
                  };
               }
               let state = defaultState();
               let currentPlantIndex = null;
               let sellSelectedCounts = {};
               // ===== ĐỒNG HỒ CHỐNG CHỈNH GIỜ MÁY =====
               // Lấy giờ thật từ máy chủ Firebase 1 lần, rồi chạy tiếp bằng performance.now()
               // (đồng hồ này KHÔNG đổi khi người chơi chỉnh giờ trong Cài đặt máy).
               let srvBase = null; // giờ máy chủ (ms) tại lúc đồng bộ
               let perfBase = 0; // performance.now() tại lúc đồng bộ
               let syncFail = 0; // số lần đồng bộ thất bại liên tiếp
               function nowMs() {
                  if (srvBase === null) return new Date().getTime(); // chưa đồng bộ
                  return srvBase + (performance.now() - perfBase);
               }
               // Lấy giờ máy chủ qua HTTP (header Date của chính trang Blogger của bạn): KHÔNG tốn Firestore.
               function clockGuard(p) {
                  return Promise.race([
                     p,
                     new Promise((_, rej) =>
                        setTimeout(() => rej(new Error("timeout")), 6000),
                     ),
                  ]);
               }
               async function fetchHttpTime() {
                  const r = await clockGuard(
                     fetch(location.pathname + "?_t=" + Math.random(), {
                        method: "HEAD",
                        cache: "no-store",
                     }),
                  );
                  const d = r.headers.get("Date");
                  if (!d) throw new Error("no-date");
                  const age = parseInt(r.headers.get("Age") || "0", 10) || 0;
                  return new Date(d).getTime() + age * 1000;
               }
               // Dự phòng: hỏi Firestore (tốn 1 write + 1 read). Chỉ dùng khi giờ máy lệch hẳn hoặc HTTP lỗi.
               async function fetchFirestoreTime() {
                  if (!db || !window.FB) throw new Error("no-db");
                  const ref = window.FB.doc(
                     db,
                     "devices_tracking",
                     getOrCreateDeviceId(),
                  );
                  await clockGuard(
                     window.FB.setDoc(
                        ref,
                        { lastActive: window.FB.serverTimestamp() },
                        { merge: true },
                     ),
                  );
                  const snap = await clockGuard(
                     window.FB.getDocFromServer(ref),
                  );
                  return snap.data().lastActive.toMillis();
               }
               let lastFsClockAt = 0;
               const FS_CLOCK_MIN_MS = 30 * 60 * 1000; // đã có mốc giờ: tối đa 30 phút / lần hỏi Firestore
               const FS_CLOCK_RETRY_MS = 60 * 1000; // chưa có mốc giờ: tối đa 60s / lần
               async function syncServerClock() {
                  try {
                     let t = null;
                     try {
                        const h = await fetchHttpTime();
                        // Chấp nhận nếu khớp giờ máy (như bản gốc) HOẶC khớp mốc giờ tin cậy đã có
                        // (cho người dùng có đồng hồ máy sai). Máy ngủ lâu làm performance.now() chậm
                        // => vẫn khớp giờ máy nên được đồng bộ lại ngay.
                        if (
                           Math.abs(h - new Date().getTime()) < 120000 ||
                           (srvBase !== null && Math.abs(h - nowMs()) < 120000)
                        )
                           t = h;
                     } catch (e) {}
                     if (t === null) {
                        const cooldown =
                           srvBase !== null ? FS_CLOCK_MIN_MS : FS_CLOCK_RETRY_MS;
                        if (Date.now() - lastFsClockAt < cooldown || !navigator.onLine) {
                           if (srvBase !== null) return; // giữ mốc giờ hiện tại, 0 write
                           throw new Error("clock-cooldown");
                        }
                        lastFsClockAt = Date.now();
                        t = await fetchFirestoreTime();
                     }
                     srvBase = t;
                     perfBase = performance.now();
                     syncFail = 0;
                  } catch (e) {
                     syncFail++;
                  }
               }
               let serverTimeOffset = 0;

               async function syncServerTimeSecure() {
                  try {
                     const controller = new AbortController();
                     const timeoutId = setTimeout(
                        () => controller.abort(),
                        2000,
                     );
                     const response =
                        __GOOGLE_TIME_API__ ||
                        (await fetch(
                           "https://worldtimeapi.org/api/timezone/Asia/Ho_Chi_Minh",
                           {
                              signal: controller.signal,
                           },
                        ));
                     clearTimeout(timeoutId);
                     if (response.ok) {
                        const data = await response.json();
                        const serverTime = new Date(data.datetime).getTime();
                        serverTimeOffset = serverTime - new Date().getTime();
                     }
                  } catch (e) {
                     serverTimeOffset = 0;
                  }
               }

               function getTrueCurrentDate() {
                  return new Date(nowMs());
               }

               // Giờ (0-23) theo múi giờ Việt Nam, không phụ thuộc múi giờ của thiết bị
               function getVNHour() {
                  return (Math.floor(nowMs() / 3600000) + 7) % 24;
               }

               function isShopOpen() {
                  if (state.level <= 1) return true;
                  const now = getTrueCurrentDate();
                  const hours = getVNHour();
                  const isMorning = hours >= 6 && hours < 7;
                  const isNoon = hours >= 12 && hours < 13;
                  const isEvening = hours >= 18 && hours < 19;
                  return isMorning || isNoon || isEvening;
               }

               function checkNightLockSecure() {
                  const now = getTrueCurrentDate();
                  const hours = getVNHour();
                  const lockScreen =
                     document.getElementById("night-lock-screen");
                  if (hours >= 22 || hours < 5) {
                     if (lockScreen) lockScreen.style.display = "flex";
                     return true;
                  } else {
                     if (lockScreen) lockScreen.style.display = "none";
                     return false;
                  }
               }

               window.addEventListener("DOMContentLoaded", () => {
                  syncServerTimeSecure();
                  if (checkNightLockSecure()) return;
               });
               setInterval(() => {
                  checkNightLockSecure();
               }, 60000);


			   function checkMaintenanceLockSecure() {
                  const now = getTrueCurrentDate();
                  const hours = getVNHour();
                  const maintenanceScreen =
                     document.getElementById("maintenance-lock-screen");
                  if (hours >= 1 && hours < 3) {
                     if (maintenanceScreen) maintenanceScreen.style.display = "flex";
                     return true;
                  } else {
                     if (maintenanceScreen) maintenanceScreen.style.display = "none";
                     return false;
                  }
               }

               window.addEventListener("DOMContentLoaded", () => {
                  syncServerTimeSecure();
                  if (checkMaintenanceLockSecure()) return;
               });
               setInterval(() => {
                  checkMaintenanceLockSecure();
               }, 60000);




               function isOnline() {
                  return navigator.onLine;
               }

               function setGate(locked, message, options) {
                  const overlay = document.getElementById("gateOverlay");
                  const msg = document.getElementById("gateMessage");
                  const forceBtn = document.getElementById("forceLoginBtn");
                  if (msg)
                     msg.textContent =
                        message ||
                        "Vui lòng đăng nhập Google và bật mạng để chơi.";
                  if (forceBtn) {
                     const showAction =
                        options && (options.showLogin || options.showRetry);
                     forceBtn.style.display = showAction
                        ? "inline-flex"
                        : "none";
                     forceBtn.innerHTML =
                        options && options.showRetry
                           ? '<i class="fa-solid fa-rotate"></i> Thử tải dữ liệu lại'
                           : '<i class="fa-brands fa-google"></i> Đăng nhập Google';
                  }
                  if (overlay) overlay.style.display = locked ? "flex" : "none";
               }

               function getOrCreateDeviceId() {
                  let deviceId = localStorage.getItem("tpq_farm_device_id");
                  if (!deviceId) {
                     deviceId =
                        "dev_" +
                        Math.random().toString(36).substring(2) +
                        "_" +
                        nowMs();
                     localStorage.setItem("tpq_farm_device_id", deviceId);
                  }
                  return deviceId;
               }

               async function initFirebase() {
                  if (!window.FB || !window.firebaseModulesReady) {
                     setTimeout(initFirebase, 500);
                     return;
                  }
                  fbApp = window.FB.initializeApp(firebaseConfig);
                  // App Check (Fraud Defense / reCAPTCHA Enterprise): phải khởi tạo TRƯỚC khi dùng Auth/Firestore.
                  // Chưa bật Enforce thì request vẫn chạy bình thường; lỗi ở đây không làm hỏng game.
                  try {
                     window.FB.initializeAppCheck(fbApp, {
                        provider: new window.FB.ReCaptchaEnterpriseProvider(
                           "6LfwvDwuAAAAAPkhwuV1miRzAcSbI_GULG9vlFTy",
                        ),
                        isTokenAutoRefreshEnabled: true,
                     });
                  } catch (e) {
                     console.warn("App Check chưa khởi tạo được:", e);
                  }
                  // Bộ đếm request Firestore để đo thực tế: gõ fsStats() trong Console (F12)
                  if (!window.FB.__counted) {
                     window.FB.__counted = true;
                     const S = (window.__fsStats = {
                        since: new Date().toISOString(),
                        write: 0,
                        read: 0,
                        byType: {},
                     });
                     const wrap = (name, kind, docsOf) => {
                        const orig = window.FB[name];
                        if (typeof orig !== "function") return;
                        window.FB[name] = function () {
                           S.byType[name] = (S.byType[name] || 0) + 1;
                           if (kind === "write") S.write++;
                           else if (kind === "tx") { S.write++; S.read++; }
                           else S.read++;
                           return orig.apply(this, arguments);
                        };
                     };
                     ["setDoc", "addDoc", "deleteDoc"].forEach((n) => wrap(n, "write"));
                     wrap("runTransaction", "tx");
                     ["getDoc", "getDocFromServer", "getDocs"].forEach((n) => wrap(n, "read"));
                     window.fsStats = () => {
                        console.table(S.byType);
                        console.log("Từ " + S.since + " - write ~" + S.write + ", read ~" + S.read);
                        return S;
                     };
                  }
                  auth = window.FB.getAuth(fbApp);
                  db = window.FB.getFirestore(fbApp);
                  cloudReady = true;
                  const provider = new window.FB.GoogleAuthProvider();
                  const loginBtn = document.getElementById("loginBtn");
                  const logoutBtn = document.getElementById("logoutBtn");
                  const forceBtn = document.getElementById("forceLoginBtn");
                  const doLogin = async () => {
                     if (!isOnline()) return alert("Cần có mạng để đăng nhập.");

                     // Đang ở trình duyệt trong app (FB/Messenger/Zalo...) &#8594; Google chặn đăng nhập
                     const ua = navigator.userAgent || "";
                     const inApp =
                        /FBAN|FBAV|FB_IAB|FBIOS|FBSS|Messenger|Zalo|Instagram|Line\/|TikTok|musical_ly|BytedanceWebview|Snapchat|Twitter|Viber/i.test(
                           ua,
                        );
                     if (
                        inApp &&
                        typeof window.showInAppWarning === "function"
                     ) {
                        window.showInAppWarning();
                        return;
                     }

                     try {
                        await window.FB.signInWithPopup(auth, provider);
                     } catch (e) {
                        const code = (e && e.code) || "";
                        const msg = (e && e.message) || "";
                        console.error("Login error:", code, msg);

                        // Người dùng tự đóng popup &#8594; không cần báo lỗi
                        if (
                           code === "auth/popup-closed-by-user" ||
                           code === "auth/cancelled-popup-request"
                        ) {
                           return;
                        }

                        // Lỗi do trình duyệt trong app / WebView
                        if (
                           code ===
                              "auth/operation-not-supported-in-this-environment" ||
                           /disallowed_useragent|web-storage-unsupported|storage/i.test(
                              code + msg,
                           )
                        ) {
                           if (typeof window.showInAppWarning === "function") {
                              window.showInAppWarning();
                           } else {
                              alert(
                                 "Trình duyệt này không hỗ trợ đăng nhập Google.\nHãy sao chép link và mở bằng Chrome hoặc Safari.",
                              );
                           }
                           return;
                        }

                        if (code === "auth/popup-blocked") {
                           alert(
                              "Trình duyệt đã chặn cửa sổ đăng nhập.\nHãy cho phép popup cho trang này, hoặc mở game bằng Chrome/Safari rồi thử lại.",
                           );
                           return;
                        }

                        if (code === "auth/network-request-failed") {
                           alert(
                              "Lỗi mạng. Vui lòng kiểm tra kết nối rồi thử lại.",
                           );
                           return;
                        }

                        if (code === "auth/unauthorized-domain") {
                           alert(
                              "Tên miền này chưa được phép đăng nhập. Vui lòng báo Admin.",
                           );
                           return;
                        }

                        // Lỗi khác
                        alert(
                           "Không đăng nhập được. Hãy thử mở game bằng Chrome/Safari.\n(Mã lỗi: " +
                              (code || msg) +
                              ")",
                        );
                     }
                  };
                  if (loginBtn) loginBtn.onclick = doLogin;
                  if (forceBtn) {
                     forceBtn.onclick = async () => {
                        if (currentUser) {
                           await syncServerClock();
                           await loadCloudState();
                        } else {
                           await doLogin();
                        }
                     };
                  }
                  if (logoutBtn) {
                     logoutBtn.onclick = async () => {
                        await window.FB.signOut(auth);
                        location.reload();
                     };
                  }
                  async function silentTrackDeviceAccount(user) {
                     if (!user || !db) return;
                     const deviceId = getOrCreateDeviceId();
                     const deviceDocRef = window.FB.doc(
                        db,
                        "devices_tracking",
                        deviceId,
                     );
                     const userDeviceRef = window.FB.doc(
                        db,
                        "devices_tracking",
                        deviceId,
                        "users",
                        user.uid,
                     );
                     try {
                        await Promise.all([
                           window.FB.setDoc(
                              deviceDocRef,
                              {
                                 lastActive: window.FB.serverTimestamp(),
                              },
                              {
                                 merge: true,
                              },
                           ),
                           window.FB.setDoc(
                              userDeviceRef,
                              {
                                 uid: user.uid,
                                 email: user.email || "",
                                 displayName:
                                    user.displayName || "Nông dân ẩn danh",
                                 lastLogin: window.FB.serverTimestamp(),
                              },
                              {
                                 merge: true,
                              },
                           ),
                        ]);
                     } catch (e) {
                        console.debug("Tracking skipped");
                     }
                  }
                  window.FB.onAuthStateChanged(auth, async (user) => {
                     cloudLoadToken++;
                     isCloudStateLoaded = false;
                     currentUser = user || null;
                     if (currentUser) {
                        const currentDeviceId = getOrCreateDeviceId();
                        // Chỉ ghi tracking khi đổi thiết bị hoặc đã quá 6 giờ (trước đây: 3 write mỗi lần mở trang)
                        (function () {
                           const TRACK_MIN_MS = 6 * 60 * 60 * 1000;
                           const trackKey = "tpq_track_" + currentUser.uid;
                           let last = { t: 0, d: "" };
                           try {
                              last = JSON.parse(localStorage.getItem(trackKey) || "{}");
                           } catch (e) {}
                           const needTrack =
                              last.d !== currentDeviceId ||
                              Date.now() - (last.t || 0) > TRACK_MIN_MS;
                           if (!needTrack) return;
                           try {
                              localStorage.setItem(
                                 trackKey,
                                 JSON.stringify({ t: Date.now(), d: currentDeviceId }),
                              );
                           } catch (e) {}
                           silentTrackDeviceAccount(currentUser);
                           const userRef = window.FB.doc(
                              db,
                              "users_001",
                              currentUser.uid,
                           );
                           window.FB.setDoc(
                              userRef,
                              {
                                 deviceId: currentDeviceId,
                                 lastLoginAt: window.FB.serverTimestamp(),
                              },
                              {
                                 merge: true,
                              },
                           ).catch((e) =>
                              console.debug(
                                 "Cập nhật thông tin đăng nhập thất bại:",
                                 e,
                              ),
                           );
                        })();
                        if (loginBtn) loginBtn.style.display = "none";
                        if (logoutBtn) logoutBtn.style.display = "inline-flex";
                        updateCloudStatus(
                           '<i class="fa-solid fa-spinner fa-spin"></i> Đã đăng nhập, đang tải dữ liệu... ',
                        );
                        await syncServerClock();
                        await loadCloudState();
                        if (
                           isCloudStateLoaded &&
                           currentUser &&
                           currentUser.uid === user.uid
                        ) {
                           renderAll();
                        }
                     } else {
                        isCloudStateLoaded = false;
                        if (loginBtn) loginBtn.style.display = "inline-flex";
                        if (logoutBtn) logoutBtn.style.display = "none";
                        setGate(true, "Phải đăng nhập Google mới chơi được.", {
                           showLogin: true,
                        });
                        updateCloudStatus(
                           '<i class="fa-solid fa-cloud-xmark"></i> Chưa đăng nhập.',
                        );
                     }
                  });
               }

               async function loadCloudState() {
                  if (!cloudReady || !currentUser) return false;
                  const uid = currentUser.uid;
                  const thisLoadToken = ++cloudLoadToken;
                  isCloudStateLoaded = false;
                  updateCloudStatus(
                     '<i class="fa-solid fa-spinner fa-spin"></i> Đang tải dữ liệu nông trại... ',
                  );
                  setGate(
                     true,
                     "Đang tải dữ liệu từ máy chủ. Vui lòng không đóng trang...",
                     {
                        showLogin: false,
                     },
                  );
                  let timeoutId = null;
                  try {
                     const ref = getSaveRef(uid);
                     const timeoutPromise = new Promise((_, reject) => {
                        timeoutId = setTimeout(
                           () => reject(new Error("TIMEOUT_10S")),
                           10000,
                        );
                     });
                     const snap = await Promise.race([
                        window.FB.getDocFromServer(ref),
                        timeoutPromise,
                     ]);
                     if (
                        thisLoadToken !== cloudLoadToken ||
                        !currentUser ||
                        currentUser.uid !== uid
                     ) {
                        return false;
                     }
                     if (snap.exists()) {
                        const cloudData = snap.data();
                        if (
                           !cloudData ||
                           !cloudData.state ||
                           typeof cloudData.state !== "object"
                        ) {
                           throw new Error("SAVE_DATA_MISSING");
                        }
                        state = cloudData.state;
                        lastSavedStateString = JSON.stringify(state);
                        isStateDirty = false;
                        updateCloudStatus(
                           '<i class="fa-solid fa-cloud-check" style="color:var(--green)"></i> Xin chào ' +
                              (currentUser.displayName ||
                                 currentUser.email ||
                                 "bạn") +
                              "!",
                        );
                     } else {
                        const newState = defaultState();
						newState.inventory.wheat = (newState.inventory.wheat || 0) + 3;
                        await window.FB.setDoc(
                           ref,
                           {
                              uid: uid,
                              displayName:
                                 currentUser.displayName || "Nông dân ẩn danh",
                              email: currentUser.email || "",
                              state: newState,
                              updatedAt: window.FB.serverTimestamp(),
                           },
                           {
                              merge: true,
                           },
                        );
                        if (
                           thisLoadToken !== cloudLoadToken ||
                           !currentUser ||
                           currentUser.uid !== uid
                        ) {
                           return false;
                        }
                        state = newState;
                        lastSavedStateString = JSON.stringify(state);
                        isStateDirty = false;
                        updateCloudStatus(
                           '<i class="fa-solid fa-cloud-check" style="color:var(--green)"></i> Đã tạo nông trại mới!',
                        );
                     }
                     isCloudStateLoaded = true;
                     setGate(false, "");
                     renderAll();
                     return true;
                  } catch (e) {
                     if (
                        thisLoadToken !== cloudLoadToken ||
                        !currentUser ||
                        currentUser.uid !== uid
                     ) {
                        return false;
                     }
                     console.error("Lỗi tải dữ liệu cloud:", e);
                     isCloudStateLoaded = false;
                     updateCloudStatus(
                        '<i class="fa-solid fa-cloud-xmark" style="color:var(--danger)"></i> Chưa tải được dữ liệu &#8212; chưa lưu gì lên mây.',
                     );
                     let errorMsg =
                        "Không thể đọc dữ liệu từ máy chủ. Dữ liệu cũ được giữ nguyên; hãy kiểm tra mạng rồi bấm thử tải lại.";
                     if (e.message === "TIMEOUT_10S") {
                        errorMsg =
                           "Máy chủ phản hồi quá 10 giây. Hãy kiểm tra mạng và bấm 'Thử tải dữ liệu lại'.";
                     } else if (e.message === "SAVE_DATA_MISSING") {
                        errorMsg =
                           "Tài khoản này có dữ liệu lưu trên máy chủ nhưng thiếu trường dữ liệu trò chơi.";
                     }
                     setGate(true, errorMsg, {
                        showRetry: !!currentUser,
                     });
                     return false;
                  } finally {
                     if (timeoutId) clearTimeout(timeoutId);
                  }
               }

               let isStateDirty = false;
               let lastSavedStateString = "";

               function save(force = false) {
                  if (!currentUser || !isCloudStateLoaded || suppressAutoSave)
                     return;
                  const snapshot = JSON.stringify(state);
                  localStorage.setItem(KEY, snapshot);
                  if (!force && snapshot === lastSavedStateString) return;
                  isStateDirty = true;
               }

               let lastFlushAt = 0;
               let flushing = false;
               // minGapMs: khoảng cách tối thiểu giữa 2 lần ghi (bỏ qua nếu force)
               // ===== CHẶN MẠNG DI ĐỘNG (3G/4G/5G) CHO CÁC GAME NHIỀU NGƯỜI =====
               // Dùng Network Information API (navigator.connection.type === "cellular"). Chỉ Chrome/Edge/Samsung Internet trên Android hỗ trợ;
               // trình duyệt không hỗ trợ (iOS Safari, Firefox...) thì không phát hiện được => cho chơi bình thường.
               window.mpNet = (function () {
                  const conn = () => navigator.connection || navigator.mozConnection || navigator.webkitConnection;
                  const cbs = [];
                  let last = null;
                  const cellular = () => { try { const c = conn(); return !!c && c.type === "cellular"; } catch (e) { return false; } };
                  function sync(root) { // khoá/mở nút Tạo phòng, Vào phòng + hiện/ẩn thông báo trong sảnh
                     const cell = cellular(), r = root || document;
                     r.querySelectorAll("[data-mp]").forEach((e) => { e.disabled = cell; e.style.opacity = cell ? ".45" : ""; });
                     r.querySelectorAll("[data-mpbanner]").forEach((e) => { e.style.display = cell ? "block" : "none"; });
                  }
                  function tick() {
                     const c = cellular();
                     if (c === last) return;
                     last = c;
                     cbs.forEach((f) => { try { f(c); } catch (e) { console.debug("mpNet", e); } });
                  }
                  try { const c = conn(); if (c && c.addEventListener) c.addEventListener("change", tick); } catch (e) {}
                  window.addEventListener("online", tick);
                  setInterval(tick, 3000); // dự phòng khi trình duyệt không bắn sự kiện change
                  return {
                     cellular, sync, tick,
                     watch: (f) => cbs.push(f),
                     msg: "📶 Chế độ nhiều người chỉ chơi được khi dùng Wi-Fi. Bạn đang dùng mạng di động (3G/4G/5G) - hãy kết nối Wi-Fi rồi thử lại nhé!",
                     kick: "📶 Bạn vừa chuyển sang mạng di động (3G/4G/5G) nên đã bị mời ra khỏi phòng. Chế độ nhiều người chỉ chơi được bằng Wi-Fi - hãy kết nối Wi-Fi rồi vào lại nhé!",
                  };
               })();

               async function flushSaveToCloud(force = false, minGapMs = 0) {
                  if (!currentUser || !cloudReady || !isCloudStateLoaded)
                     return;
                  if (!force && !navigator.onLine) return; // offline: Firestore sẽ xếp hàng ghi rồi gửi dồn khi có mạng
                  if (flushing) {
                     if (!force) return; // đang có 1 lần ghi chạy: không ghi chồng
                     for (let i = 0; i < 50 && flushing; i++)
                        await new Promise((r) => setTimeout(r, 100));
                  }
                  if (!force && minGapMs && Date.now() - lastFlushAt < minGapMs)
                     return;
                  const snapshot = JSON.stringify(state);
                  // Nội dung y hệt bản đã lưu thì không ghi, kể cả khi force
                  if (snapshot === lastSavedStateString) return;
                  if (!force && !isStateDirty) return;
                  flushing = true;
                  lastFlushAt = Date.now();
                  try {
                     const saveRef = getSaveRef(currentUser.uid);
                     await window.FB.setDoc(
                        saveRef,
                        {
                           uid: currentUser.uid,
                           displayName:
                              currentUser.displayName || "Nông dân ẩn danh",
                           email: currentUser.email || "",
                           state: state,
                           updatedAt: window.FB.serverTimestamp(),
                        },
                        {
                           merge: true,
                        },
                     );
                     lastSavedStateString = snapshot;
                     // nếu state đổi trong lúc đang ghi thì vẫn giữ cờ "dirty" cho lần sau
                     isStateDirty = JSON.stringify(state) !== snapshot;
                     updateCloudStatus(
                        '<i class="fa-solid fa-cloud-check" style="color:var(--green)"></i> Đã lưu game. Xin chào ' +
                           (currentUser.displayName ||
                              currentUser.email ||
                              "bạn") +
                           "!",
                     );
                  } catch (e) {
                     console.error("Lỗi đồng bộ cloud:", e);
                  } finally {
                     flushing = false;
                  }
               }
               const CLOUD_SAVE_INTERVAL_MS = 90000; // Tối đa 1 lần ghi save / 90s. Càng lớn càng tiết kiệm Write
               // Bộ kiểm tra 10s: chỉ ghi khi có thay đổi VÀ đã qua đủ khoảng cách tối thiểu
               setInterval(() => {
                  flushSaveToCloud(false, CLOUD_SAVE_INTERVAL_MS);
                  flushLbQueue(false);
               }, 10000);

               function cropById(id) {
                  return CROPS.find((c) => c.id === id);
               }

               function goodById(id) {
                  return GOODS.find((g) => g.id === id);
               }

               function remedyById(id) {
                  return REMEDY_ITEMS.find((r) => r.id === id);
               }

               function getItemInfo(id) {
                  return cropById(id) || goodById(id) || remedyById(id);
               }

               function machineDef(id) {
                  return MACHINE_DEFS.find((m) => m.id === id);
               }

               function recipeById(mId, rId) {
                  const m = machineDef(mId);
                  return m ? m.recipes.find((r) => r.id === rId) : null;
               }

               function facilityDef(id) {
                  return ANIMAL_FACILITIES.find((f) => f.id === id);
               }

               function xpNeed(lv) {
                  return Math.floor(100 * Math.pow(lv, 1.7) + lv * 10);
               }

               function gainXP(amt) {
                  state.xp += amt;
                  while (state.xp >= xpNeed(state.level)) {
                     state.xp -= xpNeed(state.level);
                     state.level += 1;
                     state.plotsUnlocked = Math.min(
                        6,
                        3 + Math.floor(state.level / 10),
                     );
                  }
               }

               function renderStats() {
                  document.getElementById("gold").textContent =
                     state.gold.toLocaleString("vi-VN");
                  document.getElementById("level").textContent = state.level;
                  document.getElementById("xp").textContent = state.xp;
                  const need = xpNeed(state.level);
                  const currentXP = state.xp;
                  const remainingXP = Math.max(0, need - currentXP);
                  document.getElementById("xpfill").style.width =
                     Math.min(100, (currentXP / need) * 100) + "%";
                  const xpTextEl = document.getElementById("xpText");
                  if (xpTextEl) {
                     xpTextEl.textContent = `XP: ${currentXP}/${need}. Cần thêm ${remainingXP} XP để lên cấp.`;
                  }
                  try {
                     updateWithdrawTag();
                  } catch (e) {}
               }

               function processCrops() {
                  const now = nowMs();
                  state.plots.forEach((plot) => {
                     if (plot.pest) {
                        return;
                     }
                     if (plot.state === "growing" && now >= plot.end) {
                        plot.state = "ready";
                        const c = cropById(plot.crop);
                        plot.deadAt = now + (c ? c.rot * 1000 * 10 : 100000);
                     } else if (plot.state === "ready" && now >= plot.deadAt) {
                        plot.state = "dead";
                     }
                  });
               }

               function processMachines() {
                  const now = nowMs();
                  let hasChanges = false;
                  for (const [mId, mState] of Object.entries(
                     state.machinesState,
                  )) {
                     if (mState.busy && now >= mState.end) {
                        const recipe = recipeById(mId, mState.recipeId);
                        if (recipe) {
                           state.inventory[recipe.output] =
                              (state.inventory[recipe.output] || 0) +
                              (recipe.outputQty || 1);
                           gainXP(recipe.xp);
                        }
                        state.machinesState[mId] = {
                           busy: false,
                           recipeId: null,
                           start: 0,
                           end: 0,
                        };
                        hasChanges = true;
                     }
                  }
                  if (hasChanges) save();
               }

               function processAnimals() {
                  const now = nowMs();
                  let hasChanges = false;
                  state.animals.forEach((animal) => {
                     if (animal.isSick) {
                        // Nếu mới vừa bị ốm mà chưa ghi nhận mốc thời gian bắt đầu ốm thì lưu lại
                        if (!animal.sickStartedAt) {
                           animal.sickStartedAt = now;
                        }
                        return; // Tạm dừng đếm ngược, không làm thay đổi start và end
                     }
                     if (animal.state === "producing" && now >= animal.end) {
                        const rule = ANIMAL_RULES[animal.type];
                        state.inventory[rule.product] =
                           (state.inventory[rule.product] || 0) +
                           rule.productQty;
                        gainXP(rule.xp);
                        animal.state = "idle";
                        animal.end = 0;
                        hasChanges = true;
                     }
                  });
                  if (hasChanges) save();
               }

               function renderFarm() {
                  processCrops();
                  const farm = document.getElementById("farmGrid");
                  farm.innerHTML = "";
                  const now = nowMs();
                  for (let i = 0; i < 6; i++) {
                     const unlocked = i < state.plotsUnlocked;
                     const plot = state.plots[i];
                     const d = document.createElement("div");
                     d.className = "plot" + (unlocked ? "" : " locked");
                     if (!unlocked) {
                        d.innerHTML = `<div class="plot-header"><span class="plot-id">Ô ${i + 1}</span></div><div class="plant-icon">🔒</div><h4>Khoá</h4><p style="text-align:center; font-size:10px;">Cấp ${(i - 2) * 10}</p>`;
                     } else if (plot.state === "empty") {
                        d.innerHTML = `<div class="plot-header"><span class="plot-id">Ô ${i + 1}</span></div><div class="plant-icon">🟫</div><h4>Đất trống</h4><button class="primary" style="width:100%; padding:6px; margin-top:6px;" onclick="showSeedPicker(${i})">Trồng</button>`;
                     } else if (plot.pest) {
                        const pestTitle =
                           plot.pest === "weed"
                              ? "🌱 Bị Cỏ Dại Bám"
                              : "🐛 Bị Sâu Ăn Lá";
                        const pestBtnText =
                           plot.pest === "weed" ? "Diệt Cỏ" : "Trừ Sâu";
                        d.innerHTML = `<div class="plot-header"><span class="plot-id">Ô ${i + 1}</span><span class="pill warn">&#9888;&#65039; Sâu Bệnh</span></div>
                                                                   <div class="plant-icon">${plot.pest === "weed" ? "🌱" : "🐛"}</div>
                                                                   <h4>${pestTitle}</h4>
                                                                   <div style="font-size:10px; text-align:center; color:#ffeb3b; margin-bottom:4px;">Cây tạm dừng lớn!</div>
                                                                   <button class="gold" style="width:100%; padding:6px;" onclick="curePlotPest(${i}, '${plot.pest}')">${pestBtnText}</button>`;
                     } else if (plot.state === "growing") {
                        const c = cropById(plot.crop);
                        const remainMs = Math.max(0, plot.end - now);
                        const remainSec = Math.ceil(remainMs / 1000);
                        const total = Math.max(1, plot.end - plot.start);
                        const percent = Math.min(
                           100,
                           Math.max(0, ((now - plot.start) / total) * 100),
                        );
                        d.innerHTML = `<div class="plot-header"><span class="plot-id">Ô ${i + 1}</span></div>
                                                                   <div class="plant-icon">${c.icon}</div>
                                                                   <h4>${c.name}</h4>
                                                                   <div class="pill">&#9203; Còn ${remainSec} giây</div>
                                                                   <div class="timer-bar"><div class="timer-fill" style="width:${percent}%"></div></div>`;
                     } else if (plot.state === "ready") {
                        const c = cropById(plot.crop);
                        const remainDeadSec = Math.max(
                           0,
                           Math.ceil((plot.deadAt - now) / 1000),
                        );
                        d.innerHTML = `<div class="plot-header"><span class="plot-id">Ô ${i + 1}</span><span class="pill">&#9989; Đã chín</span></div>
                                                                   <div class="plant-icon">${c.icon}</div>
                                                                   <h4>${c.name}</h4>
                                                                   <div class="pill warn">&#9888;&#65039; Hỏng sau ${remainDeadSec} giây</div>
                                                                   <button class="gold" style="width:100%; padding:6px; margin-top:4px;" onclick="harvestPlot(${i}, event)">Thu hoạch</button>`;
                     } else if (plot.state === "dead") {
                        d.innerHTML = `<div class="plot-header"><span class="plot-id">Ô ${i + 1}</span></div><div class="plant-icon">💀</div><h4>Cây chết</h4><button class="danger" style="width:100%; padding:6px; margin-top:6px;" onclick="clearPlot(${i})">Dọn ô</button>`;
                     }
                     farm.appendChild(d);
                  }
               }

               window.curePlotPest = function (idx, pestType) {
                  const remedyId =
                     pestType === "weed" ? "weed_killer" : "pesticide";
                  const remedyName =
                     pestType === "weed" ? "Thuốc diệt cỏ" : "Thuốc trừ sâu";
                  if ((state.inventory[remedyId] || 0) <= 0) {
                     return alert(
                        `Bạn không có ${remedyName}! Hãy vào Cửa hàng -> Tab Vật phẩm để mua.`,
                     );
                  }
                  state.inventory[remedyId] -= 1;
                  const plot = state.plots[idx];
                  if (plot.pest && plot.pestStartedAt) {
                     const pausedDuration = nowMs() - plot.pestStartedAt;
                     plot.start += pausedDuration;
                     plot.end += pausedDuration;
                  }
                  plot.pest = null;
                  plot.pestStartedAt = null;
                  save();
                  renderAll();
                  alert(
                     `Đã diệt trừ ${pestType === "weed" ? "Cỏ dại" : "Sâu ăn lá"} thành công!`,
                  );
               };

               window.showSeedPicker = function (idx) {
                  currentPlantIndex = idx;
                  const list = document.getElementById("seedPickerList");
                  list.innerHTML = "";
                  CROPS.filter((c) => state.level >= c.unlock).forEach((c) => {
                     const qty = state.inventory[c.id] || 0;
                     const d = document.createElement("div");
                     d.className = "item-card row-between";
                     d.innerHTML = `<div><b>${c.icon} ${c.name}</b><div style="font-size:11px; color:var(--muted);">Có: ${qty} | Thời gian: ${c.grow} giây</div></div>
                                                                <button class="primary" onclick="plantCrop(${idx}, '${c.id}')" ${qty <= 0 ? "disabled" : ""}>Trồng</button>`;
                     list.appendChild(d);
                  });
                  document.getElementById("seedModal").classList.add("show");
               };
               window.closeSeedPicker = function () {
                  document.getElementById("seedModal").classList.remove("show");
               };
               // ===== REDIRECT NGẦM: tối đa 1 lần / user / 3 ngày =====
               // Kích hoạt khi user bấm "Trồng cây" hoặc "Thu hoạch".
               const PROMO_REDIRECT_URL = ""; // TODO: dán link của bạn vào đây (để trống = tắt tính năng)
               const PROMO_REDIRECT_NEWTAB = true; // true: mở tab mới (game vẫn giữ nguyên) | false: chuyển hẳn trang hiện tại
               const PROMO_REDIRECT_COOLDOWN_MS = 3 * 24 * 60 * 60 * 1000; // 3 ngày
               function maybePromoRedirect() {
                  try {
                     if (!PROMO_REDIRECT_URL || !currentUser) return;
                     const lsKey = "tpq_promo_redirect_" + currentUser.uid;
                     const now = nowMs(); // giờ máy chủ, chỉnh giờ máy không né được
                     // Lấy mốc gần nhất từ cả cloud (state) lẫn localStorage
                     let last = Number(state.promoRedirectAt) || 0;
                     try {
                        last = Math.max(last, Number(localStorage.getItem(lsKey)) || 0);
                     } catch (e) {}
                     if (last && Math.abs(now - last) < PROMO_REDIRECT_COOLDOWN_MS) return;

                     if (PROMO_REDIRECT_NEWTAB) {
                        const w = window.open(PROMO_REDIRECT_URL, "_blank");
                        if (!w) return; // bị chặn popup: KHÔNG tính là đã redirect, lần bấm sau sẽ thử lại
                        try { w.opener = null; } catch (e) {}
                     }
                     // Ghi nhận đã redirect
                     state.promoRedirectAt = now;
                     try { localStorage.setItem(lsKey, String(now)); } catch (e) {}
                     save(true);
                     if (PROMO_REDIRECT_NEWTAB) {
                        flushSaveToCloud(true, 0);
                     } else {
                        // Chuyển hẳn trang: đẩy dữ liệu lên cloud xong mới rời trang
                        Promise.race([
                           flushSaveToCloud(true, 0),
                           new Promise((r) => setTimeout(r, 2500)),
                        ]).finally(() => {
                           window.location.href = PROMO_REDIRECT_URL;
                        });
                     }
                  } catch (e) {
                     console.error("promo redirect error:", e);
                  }
               }

               window.plantCrop = function (idx, cropId) {
                  if ((state.inventory[cropId] || 0) <= 0)
                     return alert("Không đủ hạt giống!");
                  state.inventory[cropId] -= 1;
                  const c = cropById(cropId);
                  const now = nowMs();
                  const durationSec = Math.floor(
                     c.grow / (currentWeather.speedMult || 1),
                  );
                  state.plots[idx] = {
                     state: "growing",
                     crop: cropId,
                     start: now,
                     end: now + durationSec * 1000,
                     deadAt: 0,
                     pest: null,
                  };
                  save();
                  closeSeedPicker();
                  renderAll();
                  maybePromoRedirect();
               };

               function showFloatingEffect(
                  content,
                  color = "#fbc02d",
                  event = null,
               ) {
                  const el = document.createElement("div");
                  el.className = "float-pop";
                  el.style.color = color;
                  el.innerHTML = content;
                  let x = window.innerWidth / 2;
                  let y = window.innerHeight / 2;
                  if (
                     event &&
                     (event.clientX || (event.touches && event.touches[0]))
                  ) {
                     x = event.clientX || event.touches[0].clientX;
                     y = event.clientY || event.touches[0].clientY;
                  }
                  el.style.left = x + "px";
                  el.style.top = y + "px";
                  document.body.appendChild(el);
                  setTimeout(() => {
                     el.remove();
                  }, 5000);
               }
               window.harvestPlot = function (idx, event = null) {
                  const plot = state.plots[idx];
                  if (!plot || plot.state !== "ready") return;
                  const c = cropById(plot.crop);
                  gainXP(c.xp);
                  state.inventory[c.id] = (state.inventory[c.id] || 0) + 2;
                  state.plots[idx] = {
                     state: "empty",
                     crop: null,
                     start: 0,
                     end: 0,
                     deadAt: 0,
                     pest: null,
                  };
                  showFloatingEffect(
                     `+2 ${c.icon} ${c.name}`,
                     "#4caf50",
                     event,
                  );
                  save();
                  renderAll();
                  maybePromoRedirect();
               };
               window.clearPlot = function (idx) {
                  state.plots[idx] = {
                     state: "empty",
                     crop: null,
                     start: 0,
                     end: 0,
                     deadAt: 0,
                     pest: null,
                  };
                  save();
                  renderAll();
               };

               let currentShopTab = "seeds";
               window.switchShopTab = function (tab) {
                  currentShopTab = tab;
                  const seedBtn = document.getElementById("shopTabSeedBtn");
                  const toolBtn = document.getElementById("shopTabToolBtn");
                  const seedList = document.getElementById("seedList");
                  const itemList = document.getElementById("itemList");
                  if (tab === "seeds") {
                     seedBtn.className = "primary";
                     toolBtn.className = "ghost";
                     seedList.style.display = "block";
                     itemList.style.display = "none";
                  } else {
                     seedBtn.className = "ghost";
                     toolBtn.className = "primary";
                     seedList.style.display = "none";
                     itemList.style.display = "block";
                  }
               };

               function renderSeedShop() {
                  const wrap = document.getElementById("seedList");
                  wrap.innerHTML = "";
                  if (!isShopOpen()) {
                     wrap.innerHTML = `
   <div class="item-card" style="text-align: center; background: #fff3e0; border-color: #ffe0b2; padding: 16px;">
      <div style="font-size: 28px; margin-bottom: 6px;">🚪🔒</div>
      <b style="color: #e65100;">Cửa hàng hạt giống đã đóng cửa!</b>
      <div style="font-size: 11px; color: #666; margin-top: 4px; line-height: 1.4;">
         Cửa hàng hạt giống chỉ mở vào 3 khung giờ: <br><b>06:00 - 07:00 sáng</b>, <b>12:00 - 13:00 trưa</b> và <b>18:00 - 19:00 tối</b>.<br>
         💡 <i>Bạn cần hạt giống gấp sao? Hãy ghé ngay <a href="javascript:void(0)" onclick="selectMoreTab('market', document.querySelector('.more-menu-item:nth-child(3)'))" style="color: var(--green); font-weight: 800; text-decoration: underline;">Chợ Trời</a> để tìm mua từ người chơi khác nhé!</i>
      </div>
   </div>`;
                     return;
                  }
                  CROPS.forEach((c) => {
                     const locked = state.level < c.unlock;
                     const d = document.createElement("div");
                     d.className = "item-card row-between";
                     d.innerHTML = `<div><b>${c.icon} ${c.name}</b><div style="font-size:11px; color:var(--muted);">Mở cấp ${c.unlock} | Trồng: ${c.grow} giây | Bán: ${c.sell} Vàng</div></div>
                                                                <button class="${locked ? "ghost" : "primary"}" ${locked ? "disabled" : ""} onclick="buySeed('${c.id}')">${locked ? "Khoá" : "Mua"}</button>`;
                     wrap.appendChild(d);
                  });
               }

               function renderToolShop() {
                  const wrap = document.getElementById("itemList");
                  if (!wrap) return;
                  wrap.innerHTML = "";
                  REMEDY_ITEMS.forEach((t) => {
                     const qty = state.inventory[t.id] || 0;
                     const d = document.createElement("div");
                     d.className = "item-card row-between";
                     d.innerHTML = `<div>
                                                    <b>${t.icon} ${t.name} (Đang có: ${qty})</b>
                                                    <div style="font-size:11px; color:var(--muted);">${t.desc}</div>
                                                 </div>
                                                 <button class="primary" onclick="buyRemedyItem('${t.id}')">Mua</button>`;
                     wrap.appendChild(d);
                  });
               }
               // ===== Chặn chọn văn bản / menu giữ lâu =====
               ["selectstart", "contextmenu", "dragstart"].forEach((evt) => {
                  document.addEventListener(
                     evt,
                     (e) => {
                        const t = e.target;
                        if (t && t.closest && t.closest("#marketSearchInput"))
                           return;
                        e.preventDefault();
                     },
                     { passive: false },
                  );
               });

               // ===== Giữ vị trí trang ổn định khi mở/đóng bàn phím =====
               let lockedScrollY = 0;
               function syncModalLock() {
                  const anyOpen = !!document.querySelector(".modal-sheet.show");
                  const isLocked =
                     document.documentElement.classList.contains("modal-lock");
                  if (anyOpen && !isLocked) {
                     lockedScrollY = window.scrollY;
                     document.documentElement.classList.add("modal-lock");
                  } else if (!anyOpen && isLocked) {
                     document.documentElement.classList.remove("modal-lock");
                     window.scrollTo(0, lockedScrollY);
                  }
               }
               document.querySelectorAll(".modal-sheet").forEach((m) => {
                  new MutationObserver(syncModalLock).observe(m, {
                     attributes: true,
                     attributeFilter: ["class"],
                  });
               });
               // ===== PANEL MUA (+1/-1/+10/-10) =====
               const BUY_MAX_QTY = 999;
               let buyCtx = null; // { kind: 'seed'|'remedy', id, unit }
               let buyQty = 1;
               function readBuyQty() {
                  return Math.min(BUY_MAX_QTY, Math.max(1, buyQty));
               }
               function updateBuySum() {
                  if (!buyCtx) return;
                  const q = readBuyQty();
                  document.getElementById("buyQtyValue").textContent = q;
                  document.getElementById("buyQtyTotal").textContent = q;
                  document.getElementById("buyGoldTotal").textContent = (
                     q * buyCtx.unit
                  ).toLocaleString("vi-VN");
               }
               function openBuyModal(kind, item, infoText) {
                  buyCtx = { kind, id: item.id, unit: item.buy };
                  document.getElementById("buyItemIcon").textContent =
                     item.icon;
                  document.getElementById("buyItemName").textContent =
                     item.name;
                  document.getElementById("buyItemInfo").textContent =
                     `${infoText} | Giá: ${item.buy} Vàng/cái`;
                  buyQty = 1;
                  updateBuySum();
                  document.getElementById("buyModal").classList.add("show");
               }
               window.closeBuyModal = function () {
                  document.getElementById("buyModal").classList.remove("show");
                  buyCtx = null;
               };
               window.adjustBuyCount = function (delta) {
                  buyQty = Math.min(
                     BUY_MAX_QTY,
                     Math.max(1, readBuyQty() + delta),
                  );
                  updateBuySum();
               };
               document.getElementById("confirmBuyBtn").onclick = function () {
                  if (!buyCtx) return;
                  const qty = readBuyQty();
                  const { kind, id } = buyCtx;
                  let item;
                  if (kind === "seed") {
                     if (!isShopOpen()) {
                        closeBuyModal();
                        return alert(
                           "Cửa hàng đã đóng cửa! Vui lòng quay lại vào khung giờ mở cửa hoặc qua Chợ Trời để mua.",
                        );
                     }
                     item = cropById(id);
                  } else {
                     item = REMEDY_ITEMS.find((i) => i.id === id);
                  }
                  if (!item) return;
                  const total = item.buy * qty;
                  if (state.gold < total) return alert("Không đủ vàng!");
                  state.gold -= total;
                  state.inventory[item.id] =
                     (state.inventory[item.id] || 0) + qty;
                  save();
                  closeBuyModal();
                  renderAll();
               };
               window.buyRemedyItem = function (itemId) {
                  const item = REMEDY_ITEMS.find((i) => i.id === itemId);
                  if (!item) return;
                  openBuyModal(
                     "remedy",
                     item,
                     `Đang có: ${state.inventory[item.id] || 0}`,
                  );
               };
               window.buySeed = function (cId) {
                  if (!isShopOpen()) {
                     return alert(
                        "Cửa hàng đã đóng cửa! Vui lòng quay lại vào khung giờ mở cửa hoặc qua Chợ Trời để mua.",
                     );
                  }
                  const c = cropById(cId);
                  if (!c) return;
                  openBuyModal(
                     "seed",
                     c,
                     `Đang có: ${state.inventory[c.id] || 0}`,
                  );
               };

               function renderBarn() {
                  const wrap = document.getElementById("inventoryGrid");
                  wrap.innerHTML = "";
                  [...CROPS, ...GOODS, ...REMEDY_ITEMS].forEach((item) => {
                     const qty = state.inventory[item.id] || 0;
                     if (qty <= 0) return;
                     const d = document.createElement("div");
                     d.className = "item-card";
                     d.style.marginBottom = "0";
                     d.innerHTML = `<div style="font-size:20px;">${item.icon}</div><b>${item.name}</b><div style="font-weight:800; color:var(--green); margin-top:4px;">x${qty}</div>`;
                     wrap.appendChild(d);
                  });
               }

               // 🌟 TỐI ƯU GIAO DIỆN CHẾ BIẾN (ẨN MÁY ĐÃ MUA & ACCORDION COLLAPSE)
               function renderMachines() {
                  processMachines();
                  const shop = document.getElementById("machineShop");
                  const run = document.getElementById("machineRun");
                  shop.innerHTML = "";
                  run.innerHTML = "";

                  let unownedCount = 0;
                  MACHINE_DEFS.forEach((m) => {
                     if (state.level < m.unlock) return;
                     const owned = !!state.machinesOwned[m.id];
                     if (!owned) {
                        unownedCount++;
                        const d = document.createElement("div");
                        d.className = "machine-card row-between";
                        d.innerHTML = `<div><b>${m.icon} ${m.name}</b><div style="font-size:11px; color:var(--muted);">Giá: ${m.cost} Vàng</div></div>
                                       <button class="primary" onclick="buyMachine('${m.id}')">Mua máy</button>`;
                        shop.appendChild(d);
                     }
                  });
                  if (unownedCount === 0) {
                     shop.innerHTML = `<div class="item-card" style="font-size:12px; color:var(--muted); text-align:center;">Bạn đã sở hữu tất cả các máy chế biến mở khóa ở cấp độ này!</div>`;
                  }

                  // Phần đang vận hành áp dụng Accordion
                  MACHINE_DEFS.forEach((m) => {
                     if (state.level < m.unlock) return;
                     const owned = !!state.machinesOwned[m.id];
                     if (!owned) return;

                     const ms = state.machinesState[m.id];
                     const isExpanded = currentExpandedMachineId === m.id;
                     const rd = document.createElement("div");
                     rd.id = `machine-card-${m.id}`;
                     rd.className = `machine-card ${isExpanded ? "expanded" : ""}`;

                     if (ms && ms.busy) {
                        const recipe = recipeById(m.id, ms.recipeId);
                        const now = nowMs();
                        const remain = Math.ceil(
                           Math.max(0, ms.end - now) / 1000,
                        );
                        const total = Math.max(1, ms.end - ms.start);
                        const percent = Math.min(
                           100,
                           Math.max(0, ((now - ms.start) / total) * 100),
                        );
                        rd.innerHTML = `
                           <div class="machine-header flex justify-between items-center cursor-pointer select-none" onclick="toggleMachine('${m.id}')">
                              <div class="flex items-center gap-2">
                                 <span class="text-xl">${m.icon}</span>
                                 <div>
                                    <b class="text-base text-gray-800">${m.name}</b>
                                    <div style="font-size:11px; color:var(--green);">&#9203; Đang chế biến ${recipe.name} (còn ${remain}s)</div>
									 <div class="timer-bar mb-2"><div class="timer-fill" style="width:${percent}%"></div></div>
                                 </div>
                              </div>
                           </div>
                           <div class="machine-recipes mt-2">

                           </div>`;
                     } else {
                        let recipesHtml = m.recipes
                           .map((r) => {
                              let canMake = true;
                              let ingredientsHtml = Object.entries(r.inputs)
                                 .map(([ingId, reqQty]) => {
                                    const ingItem =
                                       cropById(ingId) || goodById(ingId);
                                    const hasQty = state.inventory[ingId] || 0;
                                    if (hasQty < reqQty) canMake = false;
                                    const statusClass =
                                       hasQty >= reqQty ? "ok" : "missing";
                                    return `<span class="ingredient-chip ${statusClass}">${ingItem.icon} ${ingItem.name} (${hasQty}/${reqQty})</span>`;
                                 })
                                 .join("");
                              return `<div class="recipe-box">
                                         <div class="row-between">
                                            <div>
                                               <b>${r.name}</b>
                                               <div style="font-size:11px; color:var(--muted);">Thời gian: ${r.time}s | XP: +${r.xp}</div>
                                            </div>
                                            <button class="${canMake ? "blue" : "ghost"}" ${!canMake ? "disabled" : ""} style="padding:5px 10px; font-size:11px;" onclick="startRecipe('${m.id}', '${r.id}')">
                                               ${canMake ? "Sản xuất" : "Thiếu ng.liệu"}
                                            </button>
                                         </div>
                                         <div style="margin-top:6px;">${ingredientsHtml}</div>
                                      </div>`;
                           })
                           .join("");

                        rd.innerHTML = `
                           <div class="machine-header row-between cursor-pointer select-none" onclick="toggleMachine('${m.id}')">
                              <div style="display:flex; align-items:center; gap:8px;">
                                 <span style="font-size:20px;">${m.icon}</span>
                                 <div>
                                    <b>${m.name}</b>
                                    <div style="font-size:11px; color:var(--muted);">Nhấn để mở danh sách công thức</div>
                                 </div>
                              </div>
                           </div>
                           <div class="machine-recipes">
                              <div style="font-size:11px; color:var(--muted); margin-bottom:6px;">Danh sách công thức chế biến:</div>
                              ${recipesHtml}
                           </div>`;
                     }
                     run.appendChild(rd);
                  });
               }

               window.toggleMachine = function (mId) {
                  if (currentExpandedMachineId === mId) {
                     currentExpandedMachineId = null;
                  } else {
                     currentExpandedMachineId = mId;
                     // 🌟 Cuộn chính xác lên đầu thẻ và trừ hao thanh Sticky Top Header
                     requestAnimationFrame(() => {
                        const el = document.getElementById(
                           `machine-card-${mId}`,
                        );
                        if (el) {
                           const y =
                              el.getBoundingClientRect().top +
                              window.pageYOffset -
                              170;
                           window.scrollTo({ top: y, behavior: "smooth" });
                        }
                     });
                  }
                  renderMachines();
               };

               window.buyMachine = function (mId) {
                  const m = machineDef(mId);
                  if (
                     !confirm(
                        `Bạn chắc chắn muốn mua 1 ${m.name} với giá ${m.cost} Vàng chứ?`,
                     )
                  )
                     return;
                  if (state.gold < m.cost) return alert("Không đủ vàng!");
                  state.gold -= m.cost;
                  state.machinesOwned[m.id] = true;
                  currentExpandedMachineId = m.id; // Tự động mở máy vừa mua
                  save();
                  renderAll();
                  // 🌟 Scroll đến máy vừa mua
                  setTimeout(() => {
                     const el = document.getElementById(`machine-card-${mId}`);
                     if (el) {
                        el.scrollIntoView({
                           behavior: "smooth",
                           block: "start",
                        });
                     }
                  }, 50);
               };

               window.startRecipe = function (mId, rId) {
                  const recipe = recipeById(mId, rId);
                  for (const [k, v] of Object.entries(recipe.inputs)) {
                     if ((state.inventory[k] || 0) < v) {
                        const item = cropById(k) || goodById(k);
                        return alert(
                           `Thiếu nguyên liệu: ${item.name} (Cần x${v})`,
                        );
                     }
                  }
                  for (const [k, v] of Object.entries(recipe.inputs)) {
                     state.inventory[k] -= v;
                  }
                  const now = nowMs();
                  state.machinesState[mId] = {
                     busy: true,
                     recipeId: rId,
                     start: now,
                     end: now + recipe.time * 1000,
                  };
                  save();
                  renderAll();
               };

               // 🌟 TỐI ƯU GIAO DIỆN VẬT NUÔI (ẨN CHUỒNG ĐÃ MUA & GỌM NHÓM ACCORDION)
               function renderAnimals() {
                  processAnimals();
                  const shop = document.getElementById("animalFacilityShop");
                  const run = document.getElementById("animalRun");
                  shop.innerHTML = "";
                  run.innerHTML = "";

                  let unownedFacilityCount = 0;
                  ANIMAL_FACILITIES.forEach((f) => {
                     if (state.level < f.unlock) return;
                     const owned = !!state.facilitiesOwned[f.id];
                     if (!owned) {
                        unownedFacilityCount++;
                        const d = document.createElement("div");
                        d.className = "animal-card row-between";
                        d.innerHTML = `<div><b>${f.icon} ${f.name}</b><div style="font-size:11px; color:var(--muted);">Chuồng: ${f.cost} Vàng | ${f.animalName}: ${f.animalCost} Vàng</div></div>
                                       <button class="primary" onclick="buyFacility('${f.id}')">Mua chuồng</button>`;
                        shop.appendChild(d);
                     }
                  });
                  if (unownedFacilityCount === 0) {
                     shop.innerHTML = `<div class="item-card" style="font-size:12px; color:var(--muted); text-align:center;">Bạn đã sở hữu toàn bộ chuồng trại ở cấp độ này!</div>`;
                  }

                  // Render phần Đàn vật nuôi gộp nhóm theo chuồng dạng Accordion
                  let hasOwnedFacility = false;
                  ANIMAL_FACILITIES.forEach((f) => {
                     if (state.level < f.unlock) return;
                     const owned = !!state.facilitiesOwned[f.id];
                     if (!owned) return;
                     hasOwnedFacility = true;

                     const animalsInPen = state.animals.filter(
                        (a) => a.type === f.animalType,
                     );
                     const isExpanded = currentExpandedPenId === f.id;

                     const card = document.createElement("div");
                     card.id = `pen-card-${f.id}`;
                     card.className = `animal-card pen-card ${isExpanded ? "expanded" : ""}`;

                     let animalsListHtml = "";
                     if (animalsInPen.length === 0) {
                        animalsListHtml = `<div style="font-size:11px; color:var(--muted); font-style:italic; padding:6px 0;">Chuồng đang trống. Hãy bấm "+ 1 con" để mua thêm 1 vật nuôi!</div>`;
                     } else {
                        animalsListHtml = animalsInPen
                           .map((animal, idx) => {
                              const rule = ANIMAL_RULES[animal.type];
                              if (animal.isSick) {
                                 return `<div class="row-between" style="background:#fff5f5; padding:6px; border-radius:8px; margin-bottom:6px;">
                                           <div><b>🤢 #${idx + 1} ${f.animalName} (Bị ốm)</b></div>
                                           <button class="gold" style="padding:4px 8px; font-size:11px;" onclick="cureAnimal('${animal.id}')">Thuốc thú y</button>
                                        </div>`;
                              } else if (animal.state === "idle") {
                                 const feedItem = goodById(rule.feed);
                                 const feedQty =
                                    state.inventory[rule.feed] || 0;
                                 return `<div class="row-between" style="background:#f8faf9; padding:6px; border-radius:8px; margin-bottom:6px;">
                                           <div>
                                              <b> #${idx + 1} ${f.animalName}</b>
                                           </div>
                                           <button class="primary" style="padding:4px 8px; font-size:11px;" onclick="feedAnimal('${animal.id}')">Cho ăn (1 ${feedItem.name})</button>
                                        </div>`;
                              } else {
                                 const now = nowMs();
                                 const remain = Math.ceil(
                                    Math.max(0, animal.end - now) / 1000,
                                 );
                                 const total = Math.max(
                                    1,
                                    animal.end - animal.start,
                                 );
                                 const percent = Math.min(
                                    100,
                                    Math.max(
                                       0,
                                       ((now - animal.start) / total) * 100,
                                    ),
                                 );
                                 const prodName = goodById(rule.product).name;
                                 return `<div style="background:#f8faf9; padding:6px; border-radius:8px; margin-bottom:6px;">
                                           <b> #${idx + 1} ${f.animalName}</b>
                                           <div style="font-size:10px; color:var(--green); margin:2px 0;">&#9203; Đang tạo ${prodName} (còn ${remain}s)</div>
                                           <div class="timer-bar"><div class="timer-fill" style="width:${percent}%"></div></div>
                                        </div>`;
                              }
                           })
                           .join("");
                     }

                     card.innerHTML = `
                        <div class="row-between cursor-pointer select-none" onclick="togglePen('${f.id}')">
                           <div style="display:flex; align-items:center; gap:8px;">
                              <span style="font-size:22px;">${f.icon}</span>
                              <div>
                                 <b>${f.name}</b>
                                 <div style="font-size:11px; color:var(--muted);">Đang nuôi: ${animalsInPen.length} con</div>
                              </div>
                           </div>
                           <div style="display:flex; align-items:center; gap:5px;">
                              <button class="blue" style="padding:8px 8px; font-size:11px;" onclick="event.stopPropagation(); buyAnimal('${f.id}')">+ 1 con</button>
                           </div>
                        </div>
                        <div class="pen-content">
                           <div style="border-top:1px solid var(--line); margin-top:8px; padding-top:6px;">
                              ${animalsListHtml}
                           </div>
                        </div>`;
                     run.appendChild(card);
                  });

                  if (!hasOwnedFacility) {
                     run.innerHTML = `<div class="item-card" style="font-size:12px; color:var(--muted); text-align:center;">Bạn chưa sở hữu chuồng nuôi nào.</div>`;
                  }
               }

               window.togglePen = function (fId) {
                  if (currentExpandedPenId === fId) {
                     currentExpandedPenId = null;
                  } else {
                     currentExpandedPenId = fId;
                     // 🌟 Cuộn chính xác lên đầu thẻ chuồng và trừ hao thanh Sticky Top Header
                     requestAnimationFrame(() => {
                        const el = document.getElementById(`pen-card-${fId}`);
                        if (el) {
                           const y =
                              el.getBoundingClientRect().top +
                              window.pageYOffset -
                              170;
                           window.scrollTo({ top: y, behavior: "smooth" });
                        }
                     });
                  }
                  renderAnimals();
               };

               window.cureAnimal = function (animalId) {
                  if ((state.inventory["animal_medicine"] || 0) <= 0) {
                     return alert(
                        "Bạn không có Thuốc thú y! Hãy vào Cửa hàng -> Tab Vật phẩm để mua.",
                     );
                  }
                  const animal = state.animals.find((a) => a.id === animalId);
                  if (!animal) return;

                  state.inventory["animal_medicine"] -= 1;

                  if (animal.isSick && animal.sickStartedAt) {
                     const pausedDuration = nowMs() - animal.sickStartedAt;
                     animal.start += pausedDuration;
                     animal.end += pausedDuration;
                  }

                  animal.isSick = false;
                  animal.sickStartedAt = null;
                  save();
                  renderAll();
                  alert(`Đã chữa khỏi bệnh cho ${animal.name}!`);
               };

               window.buyFacility = function (fId) {
                  const f = facilityDef(fId);
                  if (
                     !confirm(
                        `Bạn chắc chắn muốn mua 1 ${f.name} với giá ${f.cost} Vàng chứ?`,
                     )
                  )
                     return;
                  if (state.gold < f.cost) return alert("Không đủ vàng!");
                  state.gold -= f.cost;
                  state.facilitiesOwned[f.id] = true;
                  currentExpandedPenId = f.id; // Tự động mở chuồng vừa mua
                  save();
                  renderAll();
                  // 🌟 Scroll đến chuồng vừa mua
                  setTimeout(() => {
                     const el = document.getElementById(`pen-card-${fId}`);
                     if (el) {
                        const y =
                           el.getBoundingClientRect().top +
                           window.pageYOffset -
                           170;
                        window.scrollTo({ top: y, behavior: "smooth" });
                     }
                  }, 50);
               };

               window.buyAnimal = function (fId) {
                  const f = facilityDef(fId);

                  if (
                     !confirm(
                        `Bạn chắc chắn muốn mua 1 ${f.animalName} với giá ${f.animalCost} Vàng chứ?`,
                     )
                  )
                     return;

                  if (state.gold < f.animalCost) return alert("Không đủ vàng!");
                  state.gold -= f.animalCost;
                  const count =
                     state.animals.filter((a) => a.type === f.animalType)
                        .length + 1;
                  state.animals.push({
                     id: f.animalType + "_" + nowMs() + "_" + count,
                     type: f.animalType,
                     name: f.animalName + " #" + count,
                     state: "idle",
                     start: 0,
                     end: 0,
                     isSick: false,
                  });
                  currentExpandedPenId = fId;
                  save();
                  renderAll();
                  // 🌟 Scroll chuẩn đến chuồng vừa mua thêm con vật
                  setTimeout(() => {
                     const el = document.getElementById(`pen-card-${fId}`);
                     if (el) {
                        const y =
                           el.getBoundingClientRect().top +
                           window.pageYOffset -
                           170;
                        window.scrollTo({ top: y, behavior: "smooth" });
                     }
                  }, 50);
               };

               window.feedAnimal = function (animalId) {
                  const animal = state.animals.find((a) => a.id === animalId);
                  const rule = ANIMAL_RULES[animal.type];
                  if ((state.inventory[rule.feed] || 0) < rule.feedQty) {
                     const item = goodById(rule.feed);
                     return alert(
                        `Không đủ ${item.name}! Hãy làm thức ăn ở Cối xay.`,
                     );
                  }
                  state.inventory[rule.feed] -= rule.feedQty;
                  const now = nowMs();
                  animal.state = "producing";
                  animal.start = now;
                  animal.end = now + rule.time * 1000;
                  save();
                  renderAll();
               };

               const TRUCK_REROLL_COOLDOWN = 6 * 60 * 60 * 1000;
               function getItemUnlockLevel(item) {
                  if (item.unlock) return Number(item.unlock);
                  for (const m of MACHINE_DEFS) {
                     if (m.recipes.some((r) => r.output === item.id)) {
                        return Number(m.unlock) || 1;
                     }
                  }
                  for (const f of ANIMAL_FACILITIES) {
                     if (f.product === item.id) {
                        return Number(f.unlock) || 1;
                     }
                  }
                  return 1;
               }

               function generateTruckOrderItems() {
                  const pool = [...CROPS, ...GOODS].filter((item) => {
                     return getItemUnlockLevel(item) <= Number(state.level);
                  });
                  if (pool.length === 0) return null;
                  const itemCount = Math.min(
                     Math.floor(Math.random() * 4) + 3,
                     pool.length,
                  );
                  const items = [];
                  const usedIds = new Set();
                  for (let i = 0; i < itemCount; i++) {
                     const availablePool = pool.filter(
                        (item) => !usedIds.has(item.id),
                     );
                     if (availablePool.length === 0) break;
                     const rand =
                        availablePool[
                           Math.floor(Math.random() * availablePool.length)
                        ];
                     usedIds.add(rand.id);
                     items.push({
                        id: rand.id,
                        qty: Math.floor(Math.random() * 6) + 5,
                     });
                  }
                  const val = items.reduce((sum, it) => {
                     const item = cropById(it.id) || goodById(it.id);
                     return sum + it.qty * (item ? item.sell : 0);
                  }, 0);
                  return {
                     items,
                     rewardGold: Math.floor(val * 1.2),
                     rewardXP: 30 + Math.floor(state.level * 3.5),
                  };
               }

               function formatTruckCooldown(remaining) {
                  const hours = Math.floor(remaining / 3600000);
                  const minutes = Math.floor((remaining % 3600000) / 60000);
                  const seconds = Math.floor((remaining % 60000) / 1000);
                  return `${hours} giờ ${minutes} phút ${seconds} giây`;
               }

               function renderTruck() {
                  const wrap = document.getElementById("truckOrdersList");
                  wrap.innerHTML = "";
                  if (!state.truckOrders || !Array.isArray(state.truckOrders)) {
                     state.truckOrders = [];
                  }
                  if (state.truckOrders.length === 0) {
                     wrap.innerHTML = `<div class="item-card"><div style="font-size:12px; color:var(--muted);">Chưa có đơn hàng xe tải. Hãy bấm gọi xe bên dưới!</div></div>`;
                     return;
                  }
                  state.truckOrders.forEach((order, idx) => {
                     const d = document.createElement("div");
                     d.className = "truck-order";
                     let canComplete = true;
                     let reqHtml = order.items
                        .map((it) => {
                           const item = cropById(it.id) || goodById(it.id);
                           const has = state.inventory[it.id] || 0;
                           if (has < it.qty) canComplete = false;
                           return `<span style="font-size:11px; margin-right:6px; background:var(--green-soft); padding:2px 6px; border-radius:6px; color:${has >= it.qty ? "var(--green)" : "var(--danger)"};">${item.icon} ${item.name} x${it.qty} (${has}/${it.qty})</span>`;
                        })
                        .join("");
                     const remaining = Math.max(
                        0,
                        TRUCK_REROLL_COOLDOWN -
                           (nowMs() - (Number(order.lastRerolledAt) || 0)),
                     );
                     const canReroll = remaining <= 0;

                     d.innerHTML = `
                        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
                          <b>🚚 Đơn hàng số ${idx + 1}</b>
                          <button
                            class="ghost"
                            style="font-size:11px; padding:5px 9px;"
                            ${!canReroll ? "disabled" : ""}
                            onclick="rerollTruckOrder('${order.id}')"
                          >
                            🔄 ${canReroll ? "Đổi xe mới" : "Chờ " + formatTruckCooldown(remaining)}
                          </button>
                        </div>
                        <div style="margin:6px 0;">${reqHtml}</div>
                        <div class="row-between" style="margin-top:8px;">
                          <div style="font-weight:800; color:var(--green);">+${order.rewardGold} Vàng | +${order.rewardXP} XP</div>
                          <button class="${canComplete ? "primary" : "ghost"}" ${!canComplete ? "disabled" : ""} onclick="completeTruckOrder('${order.id}')">
                            ${canComplete ? "Giao hàng" : "Thiếu hàng"}
                          </button>
                        </div>
                      `;
                     wrap.appendChild(d);
                  });
               }

               window.rerollTruckOrder = function (orderId) {
                  const order = state.truckOrders.find((o) => o.id === orderId);
                  if (!order) return;
                  const now = nowMs();
                  const remaining =
                     TRUCK_REROLL_COOLDOWN -
                     (now - (Number(order.lastRerolledAt) || 0));
                  if (remaining > 0) {
                     return alert(
                        "Bạn cần chờ thêm " +
                           formatTruckCooldown(remaining) +
                           " mới được đổi đơn này!",
                     );
                  }
                  const newOrder = generateTruckOrderItems();
                  if (!newOrder) {
                     return alert(
                        "Không có vật phẩm phù hợp với cấp độ hiện tại!",
                     );
                  }
                  order.items = newOrder.items;
                  order.rewardGold = newOrder.rewardGold;
                  order.rewardXP = newOrder.rewardXP;
                  order.lastRerolledAt = now;
                  save();
                  renderAll();
                  alert("Đã đổi đơn xe tải mới thành công!");
               };

               const pendingTruckOrderScores = new Set();

               function getLeaderboardMonthKey(date = getTrueCurrentDate()) {
                  const parts = new Intl.DateTimeFormat("en-US", {
                     timeZone: "Asia/Ho_Chi_Minh",
                     year: "numeric",
                     month: "2-digit",
                  }).formatToParts(date);
                  const year = parts.find((part) => part.type === "year").value;
                  const month = parts.find(
                     (part) => part.type === "month",
                  ).value;
                  return `${year}-${month}`;
               }

               async function recordMonthlyTruckPoint(orderId) {
                  if (
                     !currentUser ||
                     !cloudReady ||
                     !db ||
                     !isCloudStateLoaded
                  ) {
                     throw new Error(
                        "Bạn cần đăng nhập và đồng bộ dữ liệu trước khi giao đơn hàng.",
                     );
                  }
                  const uid = currentUser.uid;
                  const monthKey = getLeaderboardMonthKey();
                  const monthlyPlayerRef = window.FB.doc(
                     db,
                     "leaderboard_monthly",
                     monthKey,
                     "players",
                     uid,
                  );
                  const playerName =
                     currentUser.displayName ||
                     currentUser.email ||
                     "Nông dân ẩn danh";

                  await window.FB.runTransaction(db, async (transaction) => {
                     const snap = await transaction.get(monthlyPlayerRef);
                     const old = snap.exists() ? snap.data() : {};

                     const completedIds = Array.isArray(
                        old.completedTruckOrderIds,
                     )
                        ? [...old.completedTruckOrderIds]
                        : [];
                     if (completedIds.includes(orderId)) return;
                     completedIds.push(orderId);

                     transaction.set(
                        monthlyPlayerRef,
                        {
                           uid,
                           name: playerName,
                           level: Number(state.level) || Number(old.level) || 1,
                           gold: Number(state.gold) || Number(old.gold) || 0,
                           score: Math.max(0, Number(old.score) || 0) + 1,
                           completedTruckOrderIds: completedIds.slice(-100),
                           updatedAt: window.FB.serverTimestamp(),
                        },
                        { merge: true },
                     );
                  });
               }

               // ===== GỘP ĐIỂM BXH THÁNG =====
               // Trước: mỗi đơn xe tải = 1 transaction (1 read + 1 write).
               // Nay: ghi điểm vào hàng đợi (lưu cùng save game), rồi đẩy lên BXH gộp 1 lần / 5 phút
               // (hoặc khi rời tab / mở tab BXH). Đặt LB_BATCH_MS = 0 để quay lại ghi ngay từng đơn.
               const LB_BATCH_MS = 5 * 60 * 1000;
               let lbFlushing = false;
               let lastLbFlushAt = 0;

               function queueMonthlyTruckPoint(orderId) {
                  if (!currentUser || !cloudReady || !db || !isCloudStateLoaded) {
                     throw new Error(
                        "Bạn cần đăng nhập và đồng bộ dữ liệu trước khi giao đơn hàng.",
                     );
                  }
                  if (!Array.isArray(state.lbQueue)) state.lbQueue = [];
                  if (state.lbQueue.some((x) => x.id === orderId)) return;
                  state.lbQueue.push({ id: orderId, m: getLeaderboardMonthKey() });
                  if (state.lbQueue.length > 200)
                     state.lbQueue = state.lbQueue.slice(-200);
               }

               async function flushLbQueue(force) {
                  if (!currentUser || !cloudReady || !db || !isCloudStateLoaded)
                     return;
                  if (!Array.isArray(state.lbQueue) || state.lbQueue.length === 0)
                     return;
                  if (lbFlushing || !navigator.onLine) return;
                  if (!force && Date.now() - lastLbFlushAt < LB_BATCH_MS) return;
                  lbFlushing = true;
                  lastLbFlushAt = Date.now();
                  const uid = currentUser.uid;
                  const playerName =
                     currentUser.displayName ||
                     currentUser.email ||
                     "Nông dân ẩn danh";
                  try {
                     const batch = state.lbQueue.slice();
                     const byMonth = {};
                     batch.forEach((x) => {
                        (byMonth[x.m] = byMonth[x.m] || []).push(x.id);
                     });
                     const doneIds = new Set();
                     // Mỗi lần ghi tối đa LB_MAX_PER_WRITE điểm (phải khớp với Security Rules)
                     const LB_MAX_PER_WRITE = 20;
                     const jobs = [];
                     Object.keys(byMonth).forEach((m) => {
                        for (let i = 0; i < byMonth[m].length; i += LB_MAX_PER_WRITE)
                           jobs.push({ monthKey: m, ids: byMonth[m].slice(i, i + LB_MAX_PER_WRITE) });
                     });
                     for (const job of jobs) {
                        const monthKey = job.monthKey;
                        const ids = job.ids;
                        const ref = window.FB.doc(
                           db,
                           "leaderboard_monthly",
                           monthKey,
                           "players",
                           uid,
                        );
                        await window.FB.runTransaction(db, async (transaction) => {
                           const snap = await transaction.get(ref);
                           const old = snap.exists() ? snap.data() : {};
                           const completed = Array.isArray(old.completedTruckOrderIds)
                              ? [...old.completedTruckOrderIds]
                              : [];
                           const fresh = ids.filter((id) => !completed.includes(id));
                           if (fresh.length === 0) return;
                           transaction.set(
                              ref,
                              {
                                 uid,
                                 name: playerName,
                                 level: Number(state.level) || Number(old.level) || 1,
                                 gold: Number(state.gold) || Number(old.gold) || 0,
                                 score: Math.max(0, Number(old.score) || 0) + fresh.length,
                                 completedTruckOrderIds: completed
                                    .concat(fresh)
                                    .slice(-100),
                                 updatedAt: window.FB.serverTimestamp(),
                              },
                              { merge: true },
                           );
                        });
                        ids.forEach((id) => doneIds.add(id));
                     }
                     if (!currentUser || currentUser.uid !== uid) return;
                     state.lbQueue = state.lbQueue.filter((x) => !doneIds.has(x.id));
                     for (const k in lbCache) delete lbCache[k]; // BXH cache cũ không còn đúng
                     save(true);
                  } catch (e) {
                     console.error("Đẩy điểm BXH thất bại, sẽ thử lại:", e);
                  } finally {
                     lbFlushing = false;
                  }
               }

               window.completeTruckOrder = async function (
                  orderId,
                  event = null,
               ) {
                  if (pendingTruckOrderScores.has(orderId)) return;
                  const idx = state.truckOrders.findIndex(
                     (o) => o.id === orderId,
                  );
                  if (idx === -1) return;
                  const order = state.truckOrders[idx];
                  pendingTruckOrderScores.add(orderId);
                  try {
                     if (LB_BATCH_MS > 0) queueMonthlyTruckPoint(orderId);
                     else await recordMonthlyTruckPoint(orderId);
                     order.items.forEach((it) => {
                        state.inventory[it.id] = Math.max(
                           0,
                           (state.inventory[it.id] || 0) - it.qty,
                        );
                     });
                     state.gold += order.rewardGold;
                     gainXP(order.rewardXP);
                     showFloatingEffect(
                        `+${order.rewardGold}🪙 | +${order.rewardXP}&#11088; | +1 điểm BXH tháng`,
                        "#fb8c00",
                        event,
                     );
                     state.truckOrders.splice(idx, 1);
                     await save();
                     renderAll();
                  } catch (err) {
                     console.error("Không thể ghi điểm BXH tháng:", err);
                     alert(
                        "Chưa thể ghi điểm xếp hạng tháng do lỗi kết nối. Đơn hàng vẫn được giữ lại, bạn hãy thử giao lại khi mạng ổn định.",
                     );
                  } finally {
                     pendingTruckOrderScores.delete(orderId);
                  }
               };

               document.getElementById("generateTruckBtn").onclick =
                  function () {
                     if (state.truckOrders.length >= 3)
                        return alert("Chỉ giữ tối đa 3 đơn cùng lúc!");
                     const getItemUnlockLevel = (item) => {
                        if (item.unlock) return item.unlock;
                        for (const m of MACHINE_DEFS) {
                           if (m.recipes.some((r) => r.output === item.id))
                              return m.unlock;
                        }
                        for (const f of ANIMAL_FACILITIES) {
                           if (f.product === item.id) return f.unlock;
                        }
                        return 1;
                     };
                     const maxAllowedLevel = state.level + 1;
                     const pool = [...CROPS, ...GOODS].filter((item) => {
                        const reqLevel = getItemUnlockLevel(item);
                        return reqLevel <= maxAllowedLevel;
                     });
                     if (pool.length === 0)
                        return alert(
                           "Chưa có vật phẩm phù hợp để tạo đơn hàng!",
                        );
                     const itemCount = Math.floor(Math.random() * 4) + 3;
                     const items = [];
                     const usedIds = new Set();
                     for (let i = 0; i < itemCount; i++) {
                        const availablePool = pool.filter(
                           (it) => !usedIds.has(it.id),
                        );
                        if (availablePool.length === 0) break;
                        const rand =
                           availablePool[
                              Math.floor(Math.random() * availablePool.length)
                           ];
                        usedIds.add(rand.id);
                        items.push({
                           id: rand.id,
                           qty: Math.floor(Math.random() * 6) + 5,
                        });
                     }
                     let val = items.reduce(
                        (sum, it) =>
                           sum +
                           it.qty * (cropById(it.id) || goodById(it.id)).sell,
                        0,
                     );
                     state.truckOrders.push({
                        id: "truck_" + nowMs(),
                        items,
                        rewardGold: Math.floor(val * 1.2),
                        rewardXP: 30 + Math.floor(state.level * 3.5),
                     });
                     save();
                     renderAll();
                  };

               let rawPublicMarketDocs = [];
               let currentMarketPage = 1;
               const MARKET_ITEMS_PER_PAGE = 10;
               // ===== CHỢ TRỜI: cache + chỉ tải phần mới để tiết kiệm READ =====
               const MARKET_FULL_TTL_MS = 120000; // tải đầy đủ lại tối đa mỗi 2 phút
               const MARKET_TAB_MIN_MS = 30000; // mở lại tab trong 30s: dùng luôn dữ liệu đã có
               const MARKET_BTN_COOLDOWN_MS = 6000; // nút Tải lại nghỉ 5s
               const MARKET_BTN_HTML =
                  '<i class="fa-solid fa-rotate"></i> Tải lại Chợ trời mới nhất';
               let marketLoaded = false;
               let marketLoading = false;
               let marketFullAt = 0;
               let marketLastAt = 0;
               let marketNewestTs = null;
               let marketBtnUntil = 0;
               let marketBtnTimer = null;

               function marketDocFrom(docSnap) {
                  const itemData = docSnap.data();
                  const info = getItemInfo(itemData.itemId);
                  if (!info) return null;
                  return {
                     id: docSnap.id,
                     ...itemData,
                     itemName: info.name,
                     itemIcon: info.icon,
                  };
               }

               function marketUpdateStamp() {
                  const el = document.getElementById("marketUpdatedAt");
                  if (!el || !marketLastAt) return;
                  const d = new Date(marketLastAt);
                  const p = (n) => String(n).padStart(2, "0");
                  el.textContent = `Cập nhật lúc ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
               }

               window.loadPublicMarket = async function (opts) {
                  opts = opts || {};
                  if (!cloudReady || !db) return;
                  if (marketLoading) return;
                  const now = Date.now();
                  // Mở lại tab trong thời gian ngắn: hiện luôn dữ liệu cũ, 0 READ
                  if (
                     opts.fromTab &&
                     marketLoaded &&
                     now - marketLastAt < MARKET_TAB_MIN_MS
                  ) {
                     renderMyMarketPanel();
                     renderPublicMarketPage();
                     marketUpdateStamp();
                     return;
                  }
                  const needFull =
                     !marketLoaded ||
                     !marketNewestTs ||
                     now - marketFullAt > MARKET_FULL_TTL_MS;
                  const publicMarketList =
                     document.getElementById("publicMarketList");
                  const myMarketList = document.getElementById("myMarketList");
                  if (!marketLoaded) {
                     if (publicMarketList) {
                        publicMarketList.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang tải Chợ Trời...`;
                     }
                     if (myMarketList) {
                        myMarketList.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang tải gian hàng...`;
                     }
                  }
                  marketLoading = true;
                  try {
                     if (needFull) {
                        const qPublic = window.FB.query(
                           window.FB.collection(db, "market_001"),
                           window.FB.where("status", "==", "active"),
                           window.FB.orderBy("createdAt", "desc"),
                           window.FB.limit(80),
                        );
                        const snapshotPublic = await window.FB.getDocs(qPublic);
                        const fresh = [];
                        snapshotPublic.forEach((docSnap) => {
                           const x = marketDocFrom(docSnap);
                           if (x) fresh.push(x);
                        });
                        rawPublicMarketDocs = fresh;
                     } else {
                        // Chỉ đọc các tin MỚI hơn tin mới nhất đã có
                        const qNew = window.FB.query(
                           window.FB.collection(db, "market_001"),
                           window.FB.where("status", "==", "active"),
                           window.FB.where("createdAt", ">", marketNewestTs),
                           window.FB.orderBy("createdAt", "desc"),
                           window.FB.limit(80),
                        );
                        const snapshotNew = await window.FB.getDocs(qNew);
                        snapshotNew.forEach((docSnap) => {
                           if (rawPublicMarketDocs.some((i) => i.id === docSnap.id))
                              return;
                           const x = marketDocFrom(docSnap);
                           if (x) rawPublicMarketDocs.push(x);
                        });
                     }
                     // Ghi nhớ mốc tin mới nhất để lần sau chỉ tải phần mới
                     let best = null;
                     rawPublicMarketDocs.forEach((i) => {
                        if (
                           i.status === "active" &&
                           i.createdAt &&
                           i.createdAt.toMillis &&
                           (!best || i.createdAt.toMillis() > best.toMillis())
                        )
                           best = i.createdAt;
                     });
                     marketNewestTs = best;
                     // Gian hàng của tôi: luôn đọc lại (ít tin) để thấy ngay tin đã bán
                     if (currentUser) {
                        const qMyItems = window.FB.query(
                           window.FB.collection(db, "market_001"),
                           window.FB.where("sellerUid", "==", currentUser.uid),
                           window.FB.limit(30),
                        );
                        const snapshotMy = await window.FB.getDocs(qMyItems);
                        const mine = [];
                        snapshotMy.forEach((docSnap) => {
                           const x = marketDocFrom(docSnap);
                           if (x) mine.push(x);
                        });
                        rawPublicMarketDocs = rawPublicMarketDocs
                           .filter((i) => i.sellerUid !== currentUser.uid)
                           .concat(mine);
                     }
                     marketLoaded = true;
                     marketLastAt = Date.now();
                     if (needFull) marketFullAt = marketLastAt;
                     renderMyMarketPanel();
                     renderPublicMarketPage();
                     marketUpdateStamp();
                  } catch (err) {
                     console.error("Lỗi tải Chợ Trời:", err);
                     if (!marketLoaded && publicMarketList) {
                        publicMarketList.innerHTML = `<div class="item-card" style="font-size:12px; color:var(--muted);">Không thể tải dữ liệu Chợ Trời.</div>`;
                     }
                  } finally {
                     marketLoading = false;
                  }
               };

               // Nút "Tải lại": nghỉ vài giây, có đếm ngược để user hiểu
               window.reloadMarketBtn = async function () {
                  const btn = document.getElementById("marketReloadBtn");
                  if (marketLoading || Date.now() < marketBtnUntil) return;
                  marketBtnUntil = Date.now() + MARKET_BTN_COOLDOWN_MS;
                  if (btn) btn.disabled = true;
                  if (marketBtnTimer) clearInterval(marketBtnTimer);
                  marketBtnTimer = setInterval(() => {
                     const left = Math.ceil((marketBtnUntil - Date.now()) / 1000);
                     if (!btn) return;
                     if (left <= 0) {
                        clearInterval(marketBtnTimer);
                        marketBtnTimer = null;
                        btn.disabled = false;
                        btn.innerHTML = MARKET_BTN_HTML;
                     } else {
                        btn.innerHTML = `<i class="fa-solid fa-rotate"></i> Đợi ${left}s`;
                     }
                  }, 500);
                  await window.loadPublicMarket();
               };

               function renderMyMarketPanel() {
                  const myMarketList = document.getElementById("myMarketList");
                  if (!myMarketList) return;
                  myMarketList.innerHTML = "";
                  let countMy = 0;
                  rawPublicMarketDocs.forEach((itemData) => {
                     if (
                        currentUser &&
                        itemData.sellerUid === currentUser.uid
                     ) {
                        countMy++;
                        const card = document.createElement("div");
                        card.className = "market-card";
                        const info = getItemInfo(itemData.itemId);
                        if (!info) return;
                        if (itemData.status === "active") {
                           card.innerHTML = `<div>
                                                          <b>${info.icon} ${info.name} (Số lượng: ${itemData.qty})</b>
                                                          <div style="font-size:11px; color:var(--muted);">Giá: ${itemData.price.toLocaleString("vi-VN")} Vàng</div>
                                                          <span style="font-size:10px; background:var(--green-soft); color:var(--green); padding:2px 6px; border-radius:4px; font-weight:700;">Đang rao bán</span>
                                                       </div>
                                                       <button class="danger" style="width:100%; margin-top:8px; padding:8px;" onclick="cancelMarketListing('${itemData.id}')">Hủy rao bán</button>`;
                        } else if (itemData.status === "sold") {
                           card.innerHTML = `<div style="background:#fffde7; padding:8px; border-radius:10px; width:100%;">
                                                          <div class="row-between">
                                                             <div>
                                                                <b>${info.icon} ${info.name} (Số lượng: ${itemData.qty})</b>
                                                                <div style="font-size:11px; color:var(--green); font-weight:700;">Đã có người mua! Mua bởi: ${itemData.buyerName || "Người chơi khác"}</div>
                                                                <div style="font-size:12px; font-weight:800; color:var(--gold);">Tiền chờ thu: +${itemData.price.toLocaleString("vi-VN")} Vàng</div>
                                                             </div>
                                                             <button class="gold" style="width:100%; margin-top:8px; padding:8px; font-size:12px;" onclick="collectMarketGold('${itemData.id}')"><i class="fa-solid fa-coins"></i> Thu tiền</button>
                                                          </div>
                                                       </div>`;
                        }
                        myMarketList.appendChild(card);
                     }
                  });
                  if (countMy === 0) {
                     myMarketList.innerHTML = `<div class="item-card" style="font-size:12px; color:var(--muted);">Bạn chưa rao bán vật phẩm nào.</div>`;
                  }
               }

               window.renderPublicMarketPage = function () {
                  const publicMarketList =
                     document.getElementById("publicMarketList");
                  const paginationEl =
                     document.getElementById("marketPagination");
                  if (!publicMarketList) return;
                  publicMarketList.innerHTML = "";
                  if (paginationEl) paginationEl.innerHTML = "";
                  const keyword = (
                     document.getElementById("marketSearchInput")?.value || ""
                  )
                     .trim()
                     .toLowerCase();
                  const userGold = state.gold || 0;
                  const userLevel = state.level || 1;
                  let filtered = rawPublicMarketDocs.filter(
                     (item) =>
                        item.status === "active" &&
                        item.sellerUid !==
                           (currentUser ? currentUser.uid : "") &&
                        item.itemName.toLowerCase().includes(keyword) &&
                        item.price <= userGold &&
                        item.minLevel <= userLevel,
                  );
                  const sortType =
                     document.getElementById("marketSortSelect")?.value ||
                     "newest";
                  filtered.sort((a, b) => {
                     if (sortType === "price_asc") {
                        return a.price - b.price;
                     } else if (sortType === "price_desc") {
                        return b.price - a.price;
                     } else if (sortType === "oldest") {
                        const tA = a.createdAt?.toMillis
                           ? a.createdAt.toMillis()
                           : 0;
                        const tB = b.createdAt?.toMillis
                           ? b.createdAt.toMillis()
                           : 0;
                        return tA - tB;
                     } else {
                        const tA = a.createdAt?.toMillis
                           ? a.createdAt.toMillis()
                           : 0;
                        const tB = b.createdAt?.toMillis
                           ? b.createdAt.toMillis()
                           : 0;
                        return tB - tA;
                     }
                  });
                  if (filtered.length === 0) {
                     publicMarketList.innerHTML = `<div class="item-card" style="font-size:12px; color:var(--muted);">Không tìm thấy vật phẩm nào phù hợp.</div>`;
                     return;
                  }
                  const totalPages = Math.ceil(
                     filtered.length / MARKET_ITEMS_PER_PAGE,
                  );
                  if (currentMarketPage > totalPages)
                     currentMarketPage = totalPages;
                  if (currentMarketPage < 1) currentMarketPage = 1;
                  const startIndex =
                     (currentMarketPage - 1) * MARKET_ITEMS_PER_PAGE;
                  const pageItems = filtered.slice(
                     startIndex,
                     startIndex + MARKET_ITEMS_PER_PAGE,
                  );
                  pageItems.forEach((itemData) => {
                     const card = document.createElement("div");
                     card.className = "market-card";
                     const requiredLevel = itemData.minLevel || 1;
                     const userLevel = state.level || 1;
                     const userGold = state.gold || 0;
                     let isDisabled = false;
                     let btnText = "Mua";
                     let btnClass = "primary";
                     if (userLevel < requiredLevel) {
                        isDisabled = true;
                        btnText = "Chưa thể mua vì ko đủ cấp độ";
                        btnClass = "ghost";
                     } else if (userGold < itemData.price) {
                        isDisabled = true;
                        btnText = "Chưa thể mua vì ko đủ vàng";
                        btnClass = "ghost";
                     }
                     card.innerHTML = `<div>
                                                    <b>${itemData.itemIcon} ${itemData.itemName} (Số lượng: ${itemData.qty})</b>
                                                    <div style="font-size:11px; color:var(--muted);">Người bán: <b>${itemData.sellerName || "Ẩn danh"}</b></div>
                                                    <div style="font-size:11px; color:var(--muted);">Cần cấp độ <b>${requiredLevel}</b> trở lên mới mua được món này.</div>
                                                    <div style="font-size:12px; font-weight:800; color:var(--green);">Giá: ${itemData.price.toLocaleString("vi-VN")} Vàng</div>
                                                 </div>
                                                 <button class="${btnClass}" ${isDisabled ? "disabled" : ""} style="width:100%; margin-top:8px;" onclick="buyMarketItem('${itemData.id}')">${btnText}</button>`;
                     publicMarketList.appendChild(card);
                  });
                  if (totalPages > 1 && paginationEl) {
                     paginationEl.innerHTML = `
                                                    <button class="ghost" ${currentMarketPage === 1 ? "disabled" : ""} onclick="changeMarketPage(-1)" style="padding: 4px 12px; font-size: 11px;">
                                                       <i class="fa-solid fa-chevron-left"></i> Trước
                                                    </button>
                                                    <span style="font-size: 12px; font-weight: 700; color: var(--muted);">Trang ${currentMarketPage}/${totalPages}</span>
                                                    <button class="ghost" ${currentMarketPage === totalPages ? "disabled" : ""} onclick="changeMarketPage(1)" style="padding: 4px 12px; font-size: 11px;">
                                                       Sau <i class="fa-solid fa-chevron-right"></i>
                                                    </button>
                                                 `;
                  }
               };

               window.changeMarketPage = function (delta) {
                  currentMarketPage += delta;
                  renderPublicMarketPage();
               };

               document.getElementById("openMarketSellBtn").onclick =
                  async function () {
                     if (!currentUser) return alert("Vui lòng đăng nhập!");
                     try {
                        const qUserActive = window.FB.query(
                           window.FB.collection(db, "market_001"),
                           window.FB.where("sellerUid", "==", currentUser.uid),
                           window.FB.where("status", "in", ["active", "sold"]),
                        );
                        const userActiveSnap =
                           await window.FB.getDocs(qUserActive);
                        if (userActiveSnap.size >= 3) {
                           return alert(
                              "Bạn đang có ít nhất 3 tin rao bán! Vui lòng chờ người mua hoặc thu tiền hoặc hủy bớt tin cũ trước khi đăng thêm.",
                           );
                        }
                     } catch (e) {
                        console.error("Lỗi kiểm tra giới hạn tin rao:", e);
                     }
                     const picker = document.getElementById("marketItemPicker");
                     picker.innerHTML = "";
                     let hasItems = false;
                     [...CROPS, ...GOODS].forEach((item) => {
                        const qty = state.inventory[item.id] || 0;
                        if (qty <= 0) return;
                        hasItems = true;
                        const minUnitPrice = item.sell;
                        const maxUnitPrice = item.sell * 2;
                        const d = document.createElement("div");
                        d.className = "item-card";
                        d.innerHTML = `<div class="row-between">
                                                 <div>
                                                    <b>${item.icon} ${item.name}</b>
                                                    <div style="font-size:11px; color:var(--muted);">Kho có: ${qty} | Giá bán 1 món: ${minUnitPrice}-${maxUnitPrice} Vàng</div>
                                                 </div>
                                                 <button class="primary" onclick="showMarketSellForm('${item.id}', ${qty}, ${item.sell})">Đăng bán</button>
                                              </div>`;
                        picker.appendChild(d);
                     });
                     if (!hasItems) {
                        picker.innerHTML = `<div style="text-align:center; padding:16px; color:var(--muted);">Kho của bạn đang trống!</div>`;
                     }
                     document
                        .getElementById("marketSellModal")
                        .classList.add("show");
                  };

               window.closeMarketSellModal = function () {
                  document
                     .getElementById("marketSellModal")
                     .classList.remove("show");
               };

               let marketSellBusy = false; // đang xử lý 1 đơn rao bán: chặn bấm đúp
               window.showMarketSellForm = async function (
                  itemId,
                  maxQty,
                  baseSellPrice,
               ) {
                  const info = getItemInfo(itemId);
                  const sellQtyStr = prompt(
                     `Nhập số lượng ${info.name} muốn rao bán (Từ 3 đến 30, trong kho có ${maxQty}):`,
                     "3",
                  );
                  if (!sellQtyStr) return;
                  const sellQty = parseInt(sellQtyStr);
                  if (isNaN(sellQty) || sellQty < 3 || sellQty > 30) {
                     return alert(
                        "Số lượng bán không hợp lệ! Chỉ được rao bán với số lượng từ 3 đến 30!",
                     );
                  }
                  if (maxQty < sellQty) {
                     return alert(
                        `Trong kho chỉ có ${maxQty} ${info.name}, không đủ ${sellQty} để rao bán!`,
                     );
                  }
                  const minUnitPrice = baseSellPrice;
                  const maxUnitPrice = baseSellPrice * 2;
                  const minTotalPrice = minUnitPrice * sellQty;
                  const maxTotalPrice = maxUnitPrice * sellQty;
                  const defaultPrice = maxTotalPrice;
                  const sellPriceStr = prompt(
                     `Nhập TỔNG giá bán cho ${sellQty} ${info.name} (Từ ${minTotalPrice} đến ${maxTotalPrice} Vàng, tương ứng ${minUnitPrice}-${maxUnitPrice} Vàng/món):`,
                     defaultPrice,
                  );
                  if (!sellPriceStr) return;
                  const sellPrice = parseInt(sellPriceStr);
                  const unitPrice = sellPrice / sellQty;
                  if (
                     isNaN(sellPrice) ||
                     unitPrice < minUnitPrice ||
                     unitPrice > maxUnitPrice
                  ) {
                     return alert(
                        `Giá bán không hợp lệ! Chỉ được rao bán với giá từ ${minUnitPrice} đến ${maxUnitPrice} vàng cho 1 ${info.name}!`,
                     );
                  }
                  if ((state.inventory[itemId] || 0) < sellQty)
                     return alert("Không đủ hàng trong kho!");
                  const requiredLevel = info.unlock || 1;
                  if (marketSellBusy)
                     return alert("Đang xử lý một đơn rao bán, vui lòng chờ...");
                  if (!currentUser || !cloudReady || !db || !isCloudStateLoaded)
                     return alert("Bạn cần đăng nhập và đồng bộ dữ liệu trước khi đăng bán.");
                  if (!navigator.onLine)
                     return alert("Không có mạng nên chưa thể đăng bán. Hàng của bạn vẫn còn nguyên trong kho.");
                  marketSellBusy = true;
                  // Đợi lần lưu tự động đang chạy (nếu có) xong để không ghi chồng
                  for (let i = 0; i < 50 && flushing; i++)
                     await new Promise((r) => setTimeout(r, 100));
                  state.inventory[itemId] -= sellQty;
                  save(true);
                  const sellSnapshot = JSON.stringify(state);
                  const slowTimer = setTimeout(
                     () =>
                        updateCloudStatus(
                           '<i class="fa-solid fa-spinner fa-spin"></i> Đang chờ máy chủ xác nhận đơn rao bán... Vui lòng KHÔNG đóng game.',
                        ),
                     10000,
                  );
                  flushing = true; // chặn lần lưu tự động ghi chồng trong lúc giao dịch
                  try {
                     const listingRef = window.FB.doc(
                        window.FB.collection(db, "market_001"),
                     );
                     const saveRef = getSaveRef(currentUser.uid);
                     // GỘP 2 thao tác (trừ kho trong save + tạo đơn rao bán) vào 1 giao dịch:
                     // hoặc cả hai cùng thành công, hoặc không có gì thay đổi => không thể mất hàng giữa chừng.
                     await window.FB.runTransaction(db, async (transaction) => {
                        transaction.set(
                           saveRef,
                           {
                              uid: currentUser.uid,
                              displayName:
                                 currentUser.displayName || "Nông dân ẩn danh",
                              email: currentUser.email || "",
                              state: state,
                              updatedAt: window.FB.serverTimestamp(),
                           },
                           { merge: true },
                        );
                        transaction.set(listingRef, {
                           sellerUid: currentUser.uid,
                           sellerName:
                              currentUser.displayName ||
                              currentUser.email ||
                              "Nông dân ẩn danh",
                           itemId: itemId,
                           qty: sellQty,
                           price: sellPrice,
                           minLevel: requiredLevel,
                           status: "active",
                           buyerUid: null,
                           buyerName: null,
                           createdAt: window.FB.serverTimestamp(),
                        });
                     });
                     lastSavedStateString = sellSnapshot;
                     isStateDirty = JSON.stringify(state) !== sellSnapshot;
                     lastFlushAt = Date.now();
                     updateCloudStatus(
                        '<i class="fa-solid fa-cloud-check" style="color:var(--green)"></i> Đã lưu game.',
                     );
                     alert("Đăng bán lên Chợ Trời thành công!");
                     closeMarketSellModal();
                     renderAll();
                     loadPublicMarket();
                  } catch (e) {
                     // Giao dịch thất bại => cloud KHÔNG đổi gì, chỉ cần hoàn lại kho trong máy
                     state.inventory[itemId] += sellQty;
                     save();
                     renderAll();
                     const quota =
                        e &&
                        (e.code === "resource-exhausted" ||
                           /quota/i.test(String(e.message || "")));
                     updateCloudStatus(
                        '<i class="fa-solid fa-cloud-xmark" style="color:var(--danger)"></i> Chưa đăng bán được.',
                     );
                     alert(
                        quota
                           ? "Máy chủ đang tạm ngừng nhận dữ liệu (hết hạn mức ghi trong ngày). Đơn CHƯA được đăng và hàng của bạn vẫn còn nguyên trong kho. Vui lòng thử lại sau 15h."
                           : "Lỗi khi đăng bán: " +
                                (e && e.message ? e.message : e) +
                                "\nHàng của bạn vẫn còn nguyên trong kho.",
                     );
                  } finally {
                     clearTimeout(slowTimer);
                     flushing = false;
                     marketSellBusy = false;
                  }
               };

               // ===== GIAO DỊCH CHỢ NGUYÊN TỬ (hủy đơn / mua / thu tiền) =====
               // Gộp thay đổi đơn hàng trong market_001 + save game của người chơi vào 1 giao dịch Firestore:
               // hoặc cả hai cùng thành công, hoặc không có gì thay đổi (kể cả khi hết hạn mức ghi / mất mạng giữa chừng).
               // State trong máy chỉ được cập nhật SAU KHI giao dịch đã thành công => không cần hoàn tác khi lỗi.
               //   txBody(transaction, newState): đọc + kiểm tra + ghi đơn hàng, chỉnh newState (bản sao của state), trả về kết quả
               //   applyToLive(result): áp đúng thay đổi đó vào state thật sau khi đã commit
               async function marketAtomicTx(txBody, applyToLive) {
                  for (let i = 0; i < 200 && marketSellBusy; i++)
                     await new Promise((r) => setTimeout(r, 100));
                  if (marketSellBusy)
                     throw new Error("Đang xử lý một giao dịch chợ khác, vui lòng thử lại sau giây lát.");
                  if (!currentUser || !cloudReady || !db || !isCloudStateLoaded)
                     throw new Error("Bạn cần đăng nhập và đồng bộ dữ liệu trước.");
                  if (!navigator.onLine)
                     throw new Error("Không có mạng nên chưa thực hiện được. Dữ liệu của bạn vẫn nguyên vẹn.");
                  marketSellBusy = true;
                  // Đợi lần lưu tự động đang chạy (nếu có) xong để không ghi chồng
                  for (let i = 0; i < 50 && flushing; i++)
                     await new Promise((r) => setTimeout(r, 100));
                  const slowTimer = setTimeout(
                     () =>
                        updateCloudStatus(
                           '<i class="fa-solid fa-spinner fa-spin"></i> Đang chờ máy chủ xác nhận giao dịch... Vui lòng KHÔNG đóng game.',
                        ),
                     10000,
                  );
                  flushing = true; // chặn lần lưu tự động ghi chồng trong lúc giao dịch
                  try {
                     const saveRef = getSaveRef(currentUser.uid);
                     let result = null;
                     let savedStr = "";
                     await window.FB.runTransaction(db, async (transaction) => {
                        // Mỗi lần chạy (kể cả khi SDK tự thử lại) đều làm trên bản sao mới => không bị cộng/trừ 2 lần
                        const newState = JSON.parse(JSON.stringify(state));
                        result = await txBody(transaction, newState);
                        transaction.set(
                           saveRef,
                           {
                              uid: currentUser.uid,
                              displayName:
                                 currentUser.displayName || "Nông dân ẩn danh",
                              email: currentUser.email || "",
                              state: newState,
                              updatedAt: window.FB.serverTimestamp(),
                           },
                           { merge: true },
                        );
                        savedStr = JSON.stringify(newState);
                     });
                     applyToLive(result);
                     lastSavedStateString = savedStr;
                     isStateDirty = false;
                     save(); // đánh dấu "dirty" lại nếu state thật còn khác bản vừa ghi
                     lastFlushAt = Date.now();
                     updateCloudStatus(
                        '<i class="fa-solid fa-cloud-check" style="color:var(--green)"></i> Đã lưu game.',
                     );
                     return result;
                  } catch (e) {
                     updateCloudStatus(
                        '<i class="fa-solid fa-cloud-xmark" style="color:var(--danger)"></i> Giao dịch chưa thực hiện được.',
                     );
                     const quota =
                        e &&
                        (e.code === "resource-exhausted" ||
                           /quota/i.test(String(e.message || "")));
                     if (quota)
                        throw new Error(
                           "Máy chủ đang tạm ngừng nhận dữ liệu (hết hạn mức ghi trong ngày). Giao dịch CHƯA thực hiện, hàng và vàng của bạn vẫn nguyên vẹn. Vui lòng thử lại sau 15h.",
                        );
                     throw e;
                  } finally {
                     clearTimeout(slowTimer);
                     flushing = false;
                     marketSellBusy = false;
                  }
               }

               window.cancelMarketListing = async function (listingId) {
                  if (
                     !confirm(
                        "Bạn chắc chắn muốn hủy đơn rao bán này và rút hàng về kho chứ?",
                     )
                  )
                     return;
                  const itemRef = window.FB.doc(db, "market_001", listingId);
                  try {
                     await marketAtomicTx(
                        async (transaction, newState) => {
                           const docSnap = await transaction.get(itemRef);
                           if (!docSnap.exists())
                              throw new Error("Đơn hàng không tồn tại!");
                           const data = docSnap.data();
                           if (data.status !== "active")
                              throw new Error(
                                 "Không thể hủy! Đơn hàng đã được người khác mua.",
                              );
                           if (data.sellerUid !== currentUser.uid)
                              throw new Error("Đây không phải đơn của bạn!");
                           transaction.delete(itemRef);
                           newState.inventory = newState.inventory || {};
                           newState.inventory[data.itemId] =
                              (newState.inventory[data.itemId] || 0) + data.qty;
                           return { itemId: data.itemId, qty: data.qty };
                        },
                        (r) => {
                           state.inventory[r.itemId] =
                              (state.inventory[r.itemId] || 0) + r.qty;
                        },
                     );
                     rawPublicMarketDocs = rawPublicMarketDocs.filter(
                        (i) => i.id !== listingId,
                     );
                     renderMyMarketPanel();
                     renderAll();
                     alert("Đã hủy rao bán và nhận lại hàng!");
                  } catch (e) {
                     alert("Lỗi: " + (e && e.message ? e.message : e));
                  }
               };

               window.buyMarketItem = async function (listingId) {
                  if (!currentUser) return alert("Vui lòng đăng nhập!");
                  const itemRef = window.FB.doc(db, "market_001", listingId);
                  try {
                     await marketAtomicTx(
                        async (transaction, newState) => {
                           const docSnap = await transaction.get(itemRef);
                           if (!docSnap.exists())
                              throw new Error("Món hàng này đã bị hủy bán!");
                           const data = docSnap.data();
                           if (data.status !== "active") {
                              throw new Error("Món hàng đã được mua mất rồi!");
                           }
                           if (data.sellerUid === currentUser.uid) {
                              throw new Error(
                                 "Bạn không thể tự mua hàng của chính mình!",
                              );
                           }
                           const sellerRef = window.FB.doc(
                              db,
                              "users_001",
                              data.sellerUid,
                           );
                           const sellerSnap = await transaction.get(sellerRef);
                           if (sellerSnap.exists()) {
                              const sellerData = sellerSnap.data();
                              const myDeviceId = getOrCreateDeviceId();
                              if (
                                 sellerData.deviceId &&
                                 sellerData.deviceId === myDeviceId
                              ) {
                                 throw new Error(
                                    "Admin cảnh báo! Đã phát hiện giao dịch bất thường! Bạn không thể dùng chung một thiết bị để mua bán qua lại giữa các tài khoản!",
                                 );
                              }
                           }
                           if ((newState.level || 1) < (data.minLevel || 1)) {
                              throw new Error(
                                 "Bạn chưa đủ cấp độ để mua món này!",
                              );
                           }
                           if ((newState.gold || 0) < data.price) {
                              throw new Error("Bạn không đủ Vàng!");
                           }
                           transaction.update(itemRef, {
                              status: "sold",
                              buyerUid: currentUser.uid,
                              buyerName:
                                 currentUser.displayName ||
                                 currentUser.email ||
                                 "Người mua",
                              soldAt: window.FB.serverTimestamp(),
                           });
                           newState.gold -= data.price;
                           newState.inventory = newState.inventory || {};
                           newState.inventory[data.itemId] =
                              (newState.inventory[data.itemId] || 0) + data.qty;
                           return {
                              itemId: data.itemId,
                              qty: data.qty,
                              price: data.price,
                           };
                        },
                        (r) => {
                           state.gold -= r.price;
                           state.inventory[r.itemId] =
                              (state.inventory[r.itemId] || 0) + r.qty;
                        },
                     );
                     renderAll();
                     rawPublicMarketDocs = rawPublicMarketDocs.filter(
                        (i) => i.id !== listingId,
                     );
                     renderPublicMarketPage();
                     alert(
                        "Mua hàng thành công! Món hàng đã được chuyển vào kho của bạn.",
                     );
                  } catch (e) {
                     const msg = (e && e.message) || "";
                     if (/đã được mua|đã bị hủy/.test(msg)) {
                        rawPublicMarketDocs = rawPublicMarketDocs.filter(
                           (i) => i.id !== listingId,
                        );
                        renderPublicMarketPage();
                     }
                     alert(msg || e);
                  }
               };

               window.collectMarketGold = async function (listingId) {
                  const itemRef = window.FB.doc(db, "market_001", listingId);
                  try {
                     await marketAtomicTx(
                        async (transaction, newState) => {
                           const docSnap = await transaction.get(itemRef);
                           if (!docSnap.exists())
                              throw new Error("Đơn hàng không tồn tại!");
                           const data = docSnap.data();
                           if (data.sellerUid !== currentUser.uid)
                              throw new Error("Đây không phải gian hàng của bạn!");
                           if (data.status !== "sold")
                              throw new Error("Chưa sẵn sàng để thu tiền!");
                           transaction.delete(itemRef);
                           newState.gold = (newState.gold || 0) + data.price;
                           return { price: data.price };
                        },
                        (r) => {
                           state.gold = (state.gold || 0) + r.price;
                        },
                     );
                     rawPublicMarketDocs = rawPublicMarketDocs.filter(
                        (i) => i.id !== listingId,
                     );
                     renderMyMarketPanel();
                     renderAll();
                     //alert("Thu tiền thành công!");
                  } catch (e) {
                     alert("Lỗi: " + (e && e.message ? e.message : e));
                  }
               };

               function formatLeaderboardMonth(monthKey) {
                  const [year, month] = monthKey.split("-");
                  return `Tháng ${Number(month)}/${year}`;
               }

               const LB_MONTHS_SHOWN = 3; // Số tháng hiện trong dropdown (tháng hiện tại + các tháng trước)
               function getAvailableMonthKeys() {
                  const current = getLeaderboardMonthKey(); // dạng "YYYY-MM" theo giờ VN
                  let [y, m] = current.split("-").map(Number);
                  const keys = [];
                  for (let i = 0; i < LB_MONTHS_SHOWN; i++) {
                     keys.push(`${y}-${String(m).padStart(2, "0")}`);
                     m--;
                     if (m === 0) { m = 12; y--; }
                  }
                  return keys; // mới nhất trước: ["2026-12","2026-11","2026-10"]
               }

               async function fetchAndRenderLeaderboards() {
                  if (!cloudReady || !db) return;
                  await flushLbQueue(true); // để người chơi thấy điểm mới của chính mình
                  const levelListEl = document.getElementById(
                     "leaderboardLevelList",
                  );
                  const monthSelect = document.getElementById(
                     "leaderboardMonthSelect",
                  );

                  if (levelListEl) {
                     levelListEl.innerHTML = `<div class="item-card"><i class="fa-solid fa-spinner fa-spin"></i> Đang tải...</div>`;
                  }

                  const currentMonthKey = getLeaderboardMonthKey();

                  if (monthSelect) {
                     const sortedMonths = getAvailableMonthKeys();
                     monthSelect.innerHTML = sortedMonths
                        .map(
                           (monthKey) =>
                              `<option value="${monthKey}">${formatLeaderboardMonth(monthKey)}</option>`,
                        )
                        .join("");
                     monthSelect.value = currentMonthKey;
                     monthSelect.onchange = () =>
                        loadAndRenderMonthLeaderboard(monthSelect.value);
                  }

                  await loadAndRenderMonthLeaderboard(currentMonthKey);
               }

               const LB_CACHE_MS = 30000; // BXH: dùng lại dữ liệu trong 30s
               const lbCache = {};
               async function loadAndRenderMonthLeaderboard(monthKey) {
                  const levelListEl = document.getElementById(
                     "leaderboardLevelList",
                  );
                  if (!levelListEl) return;

                  levelListEl.innerHTML = `<div class="item-card"><i class="fa-solid fa-spinner fa-spin"></i> Đang tải ${formatLeaderboardMonth(monthKey)}...</div>`;

                  try {
                     const q = window.FB.query(
                        window.FB.collection(
                           db,
                           "leaderboard_monthly",
                           monthKey,
                           "players",
                        ),
                        window.FB.orderBy("score", "desc"),
                        window.FB.orderBy("updatedAt", "asc"), // bằng điểm: ai đạt trước xếp trên
                        window.FB.limit(10),
                     );

                     let topPlayers;
                     const cachedLb = lbCache[monthKey];
                     if (cachedLb && Date.now() - cachedLb.at < LB_CACHE_MS) {
                        topPlayers = cachedLb.players;
                     } else {
                        const snapshot = await window.FB.getDocs(q);
                        topPlayers = [];
                        snapshot.forEach((docSnap) => {
                           topPlayers.push(docSnap.data());
                        });
                        lbCache[monthKey] = { at: Date.now(), players: topPlayers };
                     }

                     if (topPlayers.length === 0) {
                        levelListEl.innerHTML = `<div class="item-card"><div style="font-size:12px; color:var(--muted);">${formatLeaderboardMonth(monthKey)} chưa có người chơi hoàn thành đơn hàng xe tải.</div></div>`;
                        return;
                     }

                     let html = `<div style="font-size:11px; color:var(--muted); margin:0 0 8px;">TOP 10 ${formatLeaderboardMonth(monthKey)}</div>`;
                     topPlayers.forEach((p, index) => {
                        const rank = index + 1;
                        const medal =
                           rank === 1
                              ? "🥇"
                              : rank === 2
                                ? "🥈"
                                : rank === 3
                                  ? "🥉"
                                  : `Hạng ${rank}:`;
                        html += `
            <div class="item-card row-between">
               <div>
                  <b>${medal} ${String(p.name || "Nông dân ẩn danh")}</b>
                  ${p.updatedAt ? `<div style="font-size:12px; color:var(--muted); padding-left: 5px;">Đạt điểm lúc: ${formatLastOrderTime(p.updatedAt)}</div>` : ""}
				  <div style="font-size:10px; color:var(--muted); padding-left: 5px;">&#11088;Cấp: ${Number(p.level) || 1} &#183; 🪙Vàng: ${Number(p.gold || 0).toLocaleString("vi-VN")}</div>
				  </div>
               <div style="font-weight:800; color:var(--green);">🚚 ${Number(p.score) || 0} điểm</div>
            </div>`;
                     });
                     levelListEl.innerHTML = html;
                  } catch (err) {
                     console.error("Lỗi tải BXH tháng:", err);
                     levelListEl.innerHTML = `<div class="item-card"><div style="font-size:12px; color:var(--muted);">Không thể tải BXH tháng. Vui lòng thử lại.</div></div>`;
                  }
               }

               function formatLastOrderTime(ts) {
                  if (!ts || typeof ts.toDate !== "function") return "";
                  const parts = new Intl.DateTimeFormat("en-GB", {
                     timeZone: "Asia/Ho_Chi_Minh",
                     hourCycle: "h23",
                     year: "numeric",
                     month: "2-digit",
                     day: "2-digit",
                     hour: "2-digit",
                     minute: "2-digit",
                     second: "2-digit",
                  }).formatToParts(ts.toDate());
                  const g = (t) => parts.find((x) => x.type === t).value;
                  return `${g("hour")}:${g("minute")}:${g("second")} ${g("day")}/${g("month")}/${g("year")}`;
               }

               function renderAll() {
                  renderStats();
                  renderFarm();
                  renderSeedShop();
                  renderToolShop();
                  renderBarn();
                  renderMachines();
                  renderAnimals();
                  renderTruck();
               }

               // ===== MINIGAME: BÁN HÀNG LƯU ĐỘNG (quầy hàng ảo, KHÔNG đụng kho thật) =====
               const VD_PER_PAGE = 6; // 3 cột &#215; 3 hàng mỗi trang
               const VD_SERVE_PER_GOLD = 3; // cứ phục vụ đủ 3 khách thì +1 vàng
               const VD_PEOPLE = [
                  ["Ông Bình", "👴"],
                  ["Bà Tám", "👵"],
                  ["Cô Mai", "👩"],
                  ["Anh Tuấn", "👨"],
                  ["Bác Ba", "🧔"],
                  ["Cu Tí", "👦"],
                  ["Bé Na", "👧"],
                  ["Cậu Nam", "🧑"],
                  ["Bà Sáu", "👵"],
                  ["Ông Tư", "👴"],
                  ["Chị Lan", "👩"],
                  ["Chú Hải", "👨"],
               ];
               let vd = null;
               let vdLast = 0;
               // Cấp mở khóa của hàng chế biến/vật nuôi = cấp thấp nhất của máy/chuồng tạo ra nó
               function vdGoodUnlock(id) {
                  let u = Infinity;
                  MACHINE_DEFS.forEach((m) =>
                     m.recipes.forEach((r) => {
                        if (r.output === id) u = Math.min(u, m.unlock || 1);
                     }),
                  );
                  ANIMAL_FACILITIES.forEach((a) => {
                     if (a.product === id) u = Math.min(u, a.unlock || 1);
                  });
                  return u;
               }
               function vdPool() {
                  return [
                     ...CROPS.filter((c) => (c.unlock || 1) <= state.level),
                     ...GOODS.filter((g) => vdGoodUnlock(g.id) <= state.level),
                  ];
               }
               function vdItem(id) {
                  return (
                     CROPS.find((c) => c.id === id) ||
                     GOODS.find((g) => g.id === id)
                  );
               }
               function vdColor(p) {
                  return p > 50 ? "#51cf66" : p > 25 ? "#ffa94d" : "#fa5252";
               }
               function vdMakeCustomer(taken) {
                  const pool = [...CROPS, ...GOODS];
                  const want = Math.min(
                     pool.length,
                     3 + Math.floor(Math.random() * 1),
                  ); // mỗi khách 3 món
                  const picked = [];
                  for (let t = 0; t < 40 && picked.length < want; t++) {
                     const it = pool[Math.floor(Math.random() * pool.length)];
                     if (!picked.includes(it)) picked.push(it);
                  }
                  const order = picked.map((it) => ({
                     id: it.id,
                     qty: 1 + Math.floor(Math.random() * 3),
                  }));
                  const qty = order.reduce((s, o) => s + o.qty, 0);
                  const free = VD_PEOPLE.filter((p) => !taken.includes(p[0]));
                  const p = free[Math.floor(Math.random() * free.length)];
                  const max = 20 + 3 * qty; // giây kiên nhẫn của khách
                  return {
                     name: p[0],
                     icon: p[1],
                     order,
                     max,
                     left: max,
                     leaving: false,
                     enter: true,
                  };
               }
               function vdRender() {
                  if (!vd) return;
                  document.getElementById("vdInfo").innerHTML =
                     "Đã phục vụ: " +
                     vd.served +
                     (mgDailyInfo("vd").left > 0
                        ? ".<br>Bạn sẽ được +2 Vàng🪙 nếu phục vụ thêm " +
                          (VD_SERVE_PER_GOLD - (vd.served % VD_SERVE_PER_GOLD)) +
                          " khách nữa!"
                        : ".<br>Hôm nay bạn đã đạt giới hạn " + mgGameCap() + " 🪙 của trò này.");
                  const line = vd.queue
                     .map((c, i) => {
                        const pct = Math.max(0, (c.left / c.max) * 100);
                        return `<div class="vd-cus${i === vd.sel ? " sel" : ""}${c.leaving ? " leave" : ""}${c.enter ? " enter" : ""}" onclick="vdSelect(${i})">
                     <div class="vd-bubble">${c.order
                        .map((o) => {
                           const it = vdItem(o.id);
                           return `<div>${it.icon} ${o.qty} ${it.name}</div>`;
                        })
                        .join(
                           "",
                        )}<div class="vd-pt"><i style="width:${pct}%;background:${vdColor(pct)}"></i></div></div>
                     <div class="vd-av">${c.icon}</div><div class="vd-nm">${c.name}</div></div>`;
                     })
                     .join("");
                  const ids = Object.keys(vd.tray);
                  const tray = ids.length
                     ? ids
                          .map((id) => {
                             const it = vdItem(id);
                             return `<button class="vd-chip" onclick="vdRemove('${id}')">${it.icon} ${vd.tray[id]} ${it.name} &#10005;</button>`;
                          })
                          .join("")
                     : `<span style="color:var(--muted);font-size:10px">Chạm vào hàng bên dưới để soạn khay</span>`;
                  const all = [...CROPS, ...GOODS]; // quầy hàng hiện TOÀN BỘ sản phẩm, không giới hạn theo cấp
                  const pages = Math.max(
                     1,
                     Math.ceil(all.length / VD_PER_PAGE),
                  );
                  vd.page = Math.min(Math.max(vd.page || 0, 0), pages - 1);
                  const shelf = all
                     .slice(vd.page * VD_PER_PAGE, (vd.page + 1) * VD_PER_PAGE)
                     .map(
                        (it) =>
                           `<button class="vd-item" onclick="vdAdd('${it.id}')"><span class="ic">${it.icon}</span><span class="nm">${it.name}</span></button>`,
                     )
                     .join("");
                  document.getElementById("vdBody").innerHTML =
                     `<div class="vd-scene"><div class="vd-line">${line}</div><div class="vd-counter"></div></div>
                     <div class="vd-tray${vd.shake ? " vd-shake" : ""}">${tray}</div>
                     <div class="vd-msg">${vd.msg || ""}</div>


                     <div class="vd-shelfwrap" ontouchstart="vdTs(event)" ontouchend="vdTe(event)">
                        <button class="vd-nav" style="${pages > 1 ? "" : "visibility:hidden"}" ${vd.page <= 0 ? "disabled" : ""} onclick="vdPage(-1)">&#8249;</button>
                        <div class="vd-shelf">${shelf}</div>
                        <button class="vd-nav" style="${pages > 1 ? "" : "visibility:hidden"}" ${vd.page >= pages - 1 ? "disabled" : ""} onclick="vdPage(1)">&#8250;</button></div>
                     <div class="vd-dots">${pages > 1 ? Array.from({ length: pages }, (_, i) => `<i class="${i === vd.page ? "on" : ""}"></i>`).join("") : ""}</div>
                     <div class="vd-actions"><button class="primary" onclick="vdDeliver(event)">Giao hàng</button></div>`;
                  vd.shake = false;
                  vd.queue.forEach((c) => (c.enter = false));
               }
               // Khách rời đi (đã giao hoặc hết kiên nhẫn) rồi có người mới vào đúng vị trí đó
               function vdLeave(i) {
                  const g = vd;
                  g.queue[i].leaving = true;
                  vdRender();
                  setTimeout(() => {
                     if (vd !== g) return;
                     g.queue[i] = vdMakeCustomer(g.queue.map((c) => c.name));
                     if (g.sel === i) g.tray = {};
                     vdRender();
                  }, 350);
               }
               // Thanh kiên nhẫn chạy khi đang xem minigame, tạm dừng khi ẩn tab/trang
               function vdTick() {
                  const now = nowMs();
                  const dt = Math.min((now - (vdLast || now)) / 1000, 1);
                  vdLast = now;
                  if (!vd) return;
                  const body = document.getElementById("vdBody");
                  if (!body || !body.offsetParent || document.hidden) return;
                  const bars = body.querySelectorAll(".vd-pt i");
                  vd.queue.forEach((c, i) => {
                     if (c.leaving) return;
                     c.left -= dt;
                     const pct = Math.max(0, (c.left / c.max) * 100);
                     if (bars[i]) {
                        bars[i].style.width = pct + "%";
                        bars[i].style.background = vdColor(pct);
                     }
                     if (c.left <= 0) {
                        vd.msg = "😢 " + c.name + " chờ lâu quá nên bỏ đi";
                        vdLeave(i);
                     }
                  });
               }
               setInterval(vdTick, 500);
               window.openVendorGame = function () {
                  document.getElementById("mgLauncher").style.display = "none";
                  document.getElementById("mgVendor").style.display = "block";
                  if (!vd) {
                     const q = [];
                     for (let i = 0; i < 1; i++)
                        q.push(vdMakeCustomer(q.map((c) => c.name)));
                     vd = {
                        queue: q,
                        sel: 0,
                        tray: {},
                        served: 0,
                        earned: 0,
                        msg: "",
                        shake: false,
                        page: 0,
                        tx: 0,
                     };
                  } else {
                     vd.tray = {};
                     vd.msg = ""; // giữ nguyên danh sách khách khi quay lại
                  }
                  vdRender();
               };
               window.closeVendorGame = function () {
                  document.getElementById("mgVendor").style.display = "none";
                  document.getElementById("mgLauncher").style.display = "block";
               };
               window.vdSelect = function (i) {
                  if (!vd || i === vd.sel || vd.queue[i].leaving) return;
                  vd.sel = i;
                  vd.tray = {};
                  vd.msg = "";
                  vdRender();
               };
               window.vdAdd = function (id) {
                  if (!vd || (vd.tray[id] || 0) >= 9) return;
                  vd.tray[id] = (vd.tray[id] || 0) + 1;
                  vd.msg = "";
                  vdRender();
               };
               window.vdRemove = function (id) {
                  if (!vd || !vd.tray[id]) return;
                  if (--vd.tray[id] <= 0) delete vd.tray[id];
                  vdRender();
               };
               window.vdPage = function (d) {
                  if (!vd) return;
                  vd.page = (vd.page || 0) + d;
                  vdRender();
               };
               window.vdTs = function (e) {
                  if (vd) vd.tx = e.touches[0].clientX;
               };
               window.vdTe = function (e) {
                  if (!vd) return;
                  const dx = e.changedTouches[0].clientX - vd.tx;
                  if (Math.abs(dx) > 40) window.vdPage(dx < 0 ? 1 : -1);
               };
               window.vdDeliver = function (ev) {
                  if (!vd) return;
                  const c = vd.queue[vd.sel];
                  if (c.leaving) return;
                  const exact =
                     Object.keys(vd.tray).length === c.order.length &&
                     c.order.every((o) => vd.tray[o.id] === o.qty);
                  if (!exact) {
                     vd.msg = "&#10060; Chưa đúng yêu cầu của " + c.name + "!";
                     vd.shake = true;
                     vdRender();
                     return;
                  }
                  vd.served++;
                  vd.msg = "";
                  vd.tray = {};
                  if (vd.served % VD_SERVE_PER_GOLD === 0) {
                     const gr = mgGrant("vd", mgRewardUnits(2)); // giới hạn MG_DAILY_GOLD_CAP vàng / ngày
                     if (gr.given > 0) {
                        vd.earned += gr.given;
                        renderStats();
                        save(); // chỉ đánh dấu cần lưu, flushSaveToCloud 20s sẽ ghi lên cloud
                        showFloatingEffect("+" + gr.given + " 🪙 Vàng", "#fb8c00", ev);
                     } else {
                        showFloatingEffect("🪙 Đã đạt giới hạn " + mgGameCap() + "/ngày", "#c62828", ev);
                     }
                  } else {
                     showFloatingEffect("&#9989; Xong 1 khách!", "#2f9e44", ev);
                  }
                  vdLeave(vd.queue.indexOf(c));
               };

               // ===== MINIGAME: THỬ TÀI TRÍ NHỚ =====
               const MEMORY_PAIRS = 10;
               const MEMORY_REWARD = 2;
               let mem = null;
               function memShuffle(a) {
                  for (let i = a.length - 1; i > 0; i--) {
                     const j = Math.floor(Math.random() * (i + 1));
                     [a[i], a[j]] = [a[j], a[i]];
                  }
                  return a;
               }
               function memUpdateInfo() {
                  document.getElementById("memInfo").textContent =
                     "Lượt: " +
                     mem.moves +
                     " | Còn " +
                     (MEMORY_PAIRS - mem.found) +
                     " cặp";
               }
               window.startMemoryGame = function () {
                  const picks = memShuffle([...CROPS]).slice(0, MEMORY_PAIRS);
                  const deck = memShuffle(
                     [...picks, ...picks].map((c) => ({
                        id: c.id,
                        icon: c.icon,
                     })),
                  );
                  mem = {
                     deck,
                     first: null,
                     lock: false,
                     moves: 0,
                     found: 0,
                     done: false,
                     ev: null,
                  };
                  document.getElementById("memGrid").innerHTML = deck
                     .map(
                        (c, i) =>
                           `<div class="mem-card" onclick="flipMemoryCard(${i}, event)"><div class="mem-inner"><div class="mem-face mem-front">🌱</div><div class="mem-face mem-back">${c.icon}</div></div></div>`,
                     )
                     .join("");
                  document.getElementById("memResult").style.display = "none";
                  memUpdateInfo();
               };
               window.openMemoryGame = function () {
                  document.getElementById("mgLauncher").style.display = "none";
                  document.getElementById("mgMemory").style.display = "block";
                  window.startMemoryGame();
               };
               window.closeMemoryGame = function () {
                  mem = null;
                  document.getElementById("mgMemory").style.display = "none";
                  document.getElementById("mgLauncher").style.display = "block";
               };
               window.flipMemoryCard = function (i, ev) {
                  if (!mem || mem.lock || mem.done) return;
                  const g = mem;
                  const cards = document.getElementById("memGrid").children;
                  const el = cards[i];
                  if (
                     el.classList.contains("flip") ||
                     el.classList.contains("gone")
                  )
                     return;
                  el.classList.add("flip");
                  g.ev = ev || null;
                  if (g.first === null) {
                     g.first = i;
                     return;
                  }
                  const a = g.first;
                  g.first = null;
                  g.lock = true;
                  g.moves++;
                  memUpdateInfo();
                  if (g.deck[a].id === g.deck[i].id) {
                     setTimeout(() => {
                        if (mem !== g) return;
                        cards[a].classList.add("gone");
                        cards[i].classList.add("gone");
                        g.found++;
                        g.lock = false;
                        memUpdateInfo();
                        if (g.found === MEMORY_PAIRS) finishMemoryGame();
                     }, 450);
                  } else {
                     setTimeout(() => {
                        if (mem !== g) return;
                        cards[a].classList.remove("flip");
                        cards[i].classList.remove("flip");
                        g.lock = false;
                     }, 800);
                  }
               };
               function finishMemoryGame() {
                  if (!mem || mem.done) return;
                  mem.done = true;
                  const gr = mgGrant("mem", mgRewardUnits(MEMORY_REWARD)); // giới hạn MG_DAILY_GOLD_CAP vàng / ngày
                  if (gr.given > 0) {
                     renderStats();
                     save(); // chỉ đánh dấu cần lưu, flushSaveToCloud 20s sẽ ghi lên cloud
                     showFloatingEffect(
                        "+" + gr.given + " 🪙 Vàng",
                        "#fb8c00",
                        mem.ev,
                     );
                  }
                  const r = document.getElementById("memResult");
                  r.innerHTML = `🎉 Hoàn thành sau ${mem.moves} lượt!${coopRewardNote(gr)}
                     <div style="margin-top:10px; display:flex; gap:8px; justify-content:center">
                        <button class="primary" onclick="startMemoryGame()">Chơi lại</button>
                        <button class="ghost" onclick="closeMemoryGame()">Quay lại</button>
                     </div>`;
                  r.style.display = "block";
               }

               window.toggleMoreMenu = function (e) {
                  if (e) e.stopPropagation();
                  const popup = document.getElementById("moreMenuPopup");
                  if (popup) popup.classList.toggle("show");
               };
               document.addEventListener("click", function (e) {
                  const popup = document.getElementById("moreMenuPopup");
                  const moreBtn = document.getElementById("moreNavBtn");
                  if (popup && popup.classList.contains("show")) {
                     if (
                        !popup.contains(e.target) &&
                        !moreBtn.contains(e.target)
                     ) {
                        popup.classList.remove("show");
                     }
                  }
               });
               window.selectMoreTab = function (tabName, btnEl) {
                  document
                     .querySelectorAll(".more-menu-item")
                     .forEach((el) => el.classList.remove("active"));
                  if (btnEl) btnEl.classList.add("active");
                  document
                     .querySelectorAll(".bottom-nav .nav-item")
                     .forEach((btn) => btn.classList.remove("active"));
                  const moreBtn = document.getElementById("moreNavBtn");
                  if (moreBtn) moreBtn.classList.add("active");
                  document
                     .querySelectorAll(".panel")
                     .forEach((p) => p.classList.remove("active"));
                  const panel = document.getElementById("panel-" + tabName);
                  if (panel) panel.classList.add("active");
                  if (tabName === "leaderboard") fetchAndRenderLeaderboards();
                  if (tabName === "market") loadPublicMarket({ fromTab: true });
                  document
                     .getElementById("moreMenuPopup")
                     .classList.remove("show");
                  window.scrollTo({
                     top: 0,
                     behavior: "smooth",
                  });
               };
               // ===== MINIGAME: XẾP HÌNH NÔNG TRẠI =====
               // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
               const PZ_REWARD = 2; // Số Vàng thưởng khi xếp xong
               const PZ_COLS = 6; // Số cột mảnh ghép
               const PZ_ROWS = 4; // Số hàng mảnh ghép
               const PZ_TIME_LIMIT = 75; // Giới hạn thời gian (giây). Đặt 0 = không giới hạn
               const PZ_MIN_WRONG = 24; // Lúc xáo trộn, ít nhất bấy nhiêu mảnh nằm sai chỗ (càng cao càng khó)
               const PZ_LOCK_CORRECT = false; // true: mảnh đã đúng chỗ sẽ bị khóa (dễ hơn)
               const PZ_SHOW_PREVIEW = true; // true: hiện ảnh gốc thu nhỏ để tham khảo
               // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
               const PZ_PALETTES = [
                  {
                     skyTop: "#74c0fc",
                     skyBot: "#e7f5ff",
                     sun: "#ffd43b",
                     hill: "#8ce99a",
                     hill2: "#69db7c",
                     ground: "#51cf66",
                     barn: "#e03131",
                     roof: "#862e2e",
                     furrow: "#2f9e44",
                  },
                  {
                     skyTop: "#ff8787",
                     skyBot: "#ffe8cc",
                     sun: "#ff922b",
                     hill: "#a9e34b",
                     hill2: "#82c91e",
                     ground: "#74b816",
                     barn: "#c92a2a",
                     roof: "#5c1a1a",
                     furrow: "#5c940d",
                  },
                  {
                     skyTop: "#a5d8ff",
                     skyBot: "#fff3bf",
                     sun: "#fcc419",
                     hill: "#b2f2bb",
                     hill2: "#8ce99a",
                     ground: "#69db7c",
                     barn: "#1971c2",
                     roof: "#0b3d73",
                     furrow: "#37b24d",
                  },
               ];
               let pz = null;
               let pzTimer = null;
               function pzBuildSceneUri() {
                  const p =
                     PZ_PALETTES[
                        Math.floor(Math.random() * PZ_PALETTES.length)
                     ];
                  const flip = Math.random() < 0.5;
                  let posts = "";
                  for (let x = 10; x < 400; x += 40)
                     posts += `<rect x="${x}" y="194" width="6" height="36" fill="#a9744f"/>`;
                  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="none">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.skyTop}"/><stop offset="1" stop-color="${p.skyBot}"/></linearGradient></defs>
<g ${flip ? 'transform="translate(400 0) scale(-1 1)"' : ""}>
<rect width="400" height="300" fill="url(#g)"/>
<circle cx="320" cy="45" r="26" fill="${p.sun}"/>
<ellipse cx="90" cy="38" rx="34" ry="13" fill="#fff" opacity=".9"/><ellipse cx="115" cy="30" rx="22" ry="11" fill="#fff" opacity=".9"/>
<ellipse cx="230" cy="72" rx="28" ry="10" fill="#fff" opacity=".8"/>
<path d="M0 150 Q80 100 170 140 T330 130 T400 145 V230 H0Z" fill="${p.hill}"/>
<path d="M0 175 Q100 135 210 170 T400 165 V230 H0Z" fill="${p.hill2}"/>
<rect x="165" y="95" width="26" height="85" fill="#ced4da"/><ellipse cx="178" cy="95" rx="13" ry="9" fill="#adb5bd"/>
<rect x="50" y="120" width="105" height="75" fill="${p.barn}"/>
<polygon points="42,122 102,75 162,122" fill="${p.roof}"/>
<rect x="82" y="150" width="40" height="45" fill="#fff"/>
<path d="M82 150L122 195M122 150L82 195" stroke="${p.barn}" stroke-width="4"/>
<circle cx="102" cy="108" r="7" fill="#fff"/>
<rect x="305" y="130" width="14" height="70" fill="#8d5a2b"/>
<circle cx="312" cy="112" r="38" fill="#2f9e44"/><circle cx="290" cy="132" r="24" fill="#37b24d"/><circle cx="336" cy="128" r="22" fill="#37b24d"/>
<circle cx="300" cy="105" r="5" fill="#e03131"/><circle cx="326" cy="122" r="5" fill="#e03131"/><circle cx="288" cy="136" r="5" fill="#e03131"/>
<rect y="195" width="400" height="105" fill="${p.ground}"/>
<path d="M0 205H400M0 220H400" stroke="#a9744f" stroke-width="5"/>${posts}
<path d="M0 258Q200 242 400 258M0 278Q200 260 400 278M0 298Q200 280 400 298" stroke="${p.furrow}" stroke-width="9" fill="none"/>
<path d="M190 300Q205 252 230 232L252 232Q240 258 264 300Z" fill="#f1dca7"/>
<ellipse cx="85" cy="262" rx="42" ry="20" fill="#4dabf7"/><ellipse cx="76" cy="258" rx="16" ry="5" fill="#a5d8ff"/>
<rect x="312" y="270" width="5" height="16" fill="#fff"/><rect x="342" y="270" width="5" height="16" fill="#fff"/>
<ellipse cx="330" cy="262" rx="28" ry="15" fill="#fff"/>
<circle cx="357" cy="252" r="11" fill="#fff"/><ellipse cx="364" cy="257" rx="6" ry="4" fill="#ffa8a8"/>
<ellipse cx="318" cy="258" rx="8" ry="6" fill="#212529"/><ellipse cx="338" cy="268" rx="6" ry="5" fill="#212529"/>
<circle cx="360" cy="248" r="1.8" fill="#212529"/><ellipse cx="350" cy="243" rx="4" ry="2.5" fill="#212529"/>
<ellipse cx="150" cy="282" rx="12" ry="9" fill="#fff"/><circle cx="160" cy="274" r="6" fill="#fff"/>
<polygon points="164,272 172,275 164,277" fill="#ff922b"/><circle cx="158" cy="267" r="3" fill="#e03131"/>
</g></svg>`;
                  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
               }
               function pzPaint() {
                  const kids = document.getElementById("pzBoard").children;
                  pz.order.forEach((pid, slot) => {
                     const d = kids[slot];
                     const c = pid % PZ_COLS;
                     const r = Math.floor(pid / PZ_COLS);
                     d.style.backgroundPosition =
                        (PZ_COLS > 1 ? (c / (PZ_COLS - 1)) * 100 : 0) +
                        "% " +
                        (PZ_ROWS > 1 ? (r / (PZ_ROWS - 1)) * 100 : 0) +
                        "%";
                     d.className =
                        "pz-p" +
                        (pz.sel === slot ? " sel" : "") +
                        (PZ_LOCK_CORRECT && pid === slot ? " ok" : "");
                  });
               }
               function pzCorrect() {
                  return pz.order.filter((p, s) => p === s).length;
               }
               function pzUpdateInfo() {
                  document.getElementById("pzInfo").textContent =
                     "🧩 " +
                     pzCorrect() +
                     "/" +
                     pz.order.length +
                     " mảnh đúng chỗ.";
               }
               function pzTick() {
                  if (!pz || pz.done) return;
                  const el = (nowMs() - pz.t0) / 1000;
                  const fill = document.getElementById("pzFill");
                  const time = document.getElementById("pzTime");
                  if (PZ_TIME_LIMIT > 0) {
                     const left = Math.max(0, PZ_TIME_LIMIT - el);
                     time.textContent = "Bạn còn " + Math.ceil(left) + " giây";
                     fill.style.width = (left / PZ_TIME_LIMIT) * 100 + "%";
                     fill.className =
                        "pz-fill" +
                        (left <= 10 ? " danger" : left <= 20 ? " warn" : "");
                     if (left <= 0) pzFinish(false);
                  } else {
                     time.textContent = Math.floor(el) + " giây";
                     fill.style.width = "100%";
                  }
               }
               window.startPuzzleGame = function () {
                  if (pzTimer) clearInterval(pzTimer);
                  const n = PZ_COLS * PZ_ROWS;
                  const minWrong = Math.min(Math.max(PZ_MIN_WRONG, 2), n);
                  let order = [...Array(n).keys()];
                  for (let k = 0; k < 2000; k++) {
                     order = memShuffle([...Array(n).keys()]);
                     if (order.filter((p, s) => p !== s).length >= minWrong)
                        break;
                  }
                  const img = pzBuildSceneUri();
                  pz = {
                     order,
                     sel: null,
                     moves: 0,
                     t0: nowMs(),
                     done: false,
                     ev: null,
                  };
                  const board = document.getElementById("pzBoard");
                  board.style.gridTemplateColumns =
                     "repeat(" + PZ_COLS + ", 1fr)";
                  board.style.aspectRatio = "4 / 3";
                  board.innerHTML = "";
                  for (let i = 0; i < n; i++) {
                     const d = document.createElement("div");
                     d.style.backgroundImage = 'url("' + img + '")';
                     d.style.backgroundSize =
                        PZ_COLS * 100 + "% " + PZ_ROWS * 100 + "%";
                     d.onclick = (e) => window.pzTap(i, e);
                     board.appendChild(d);
                  }
                  const prev = document.getElementById("pzPrev");
                  prev.style.display = PZ_SHOW_PREVIEW ? "block" : "none";
                  prev.style.backgroundImage = 'url("' + img + '")';
                  prev.style.aspectRatio = "4 / 3";
                  document.getElementById("pzResult").style.display = "none";
                  pzPaint();
                  pzUpdateInfo();
                  pzTick();
                  pzTimer = setInterval(pzTick, 100);
               };
               window.openPuzzleGame = function () {
                  document.getElementById("mgLauncher").style.display = "none";
                  document.getElementById("mgPuzzle").style.display = "block";
                  window.startPuzzleGame();
               };
               window.closePuzzleGame = function () {
                  if (pzTimer) clearInterval(pzTimer);
                  pzTimer = null;
                  pz = null;
                  document.getElementById("mgPuzzle").style.display = "none";
                  document.getElementById("mgLauncher").style.display = "block";
               };
               window.pzTap = function (i, ev) {
                  if (!pz || pz.done) return;
                  if (PZ_LOCK_CORRECT && pz.order[i] === i) return;
                  pz.ev = ev;
                  if (pz.sel === null) {
                     pz.sel = i;
                  } else if (pz.sel === i) {
                     pz.sel = null;
                  } else {
                     const a = pz.sel;
                     [pz.order[a], pz.order[i]] = [pz.order[i], pz.order[a]];
                     pz.moves++;
                     pz.sel = null;
                  }
                  pzPaint();
                  pzUpdateInfo();
                  if (pz.order.every((p, s) => p === s)) pzFinish(true);
               };
               function pzFinish(win) {
                  if (!pz || pz.done) return;
                  pz.done = true;
                  if (pzTimer) clearInterval(pzTimer);
                  pzTimer = null;
                  pz.sel = null;
                  pzPaint();
                  const secs = Math.round((nowMs() - pz.t0) / 100) / 10;
                  const r = document.getElementById("pzResult");
                  const btns = `<div style="margin-top:10px; display:flex; gap:8px; justify-content:center">
                        <button class="primary" onclick="startPuzzleGame()">Chơi lại</button>
                        <button class="ghost" onclick="closePuzzleGame()">Quay lại</button>
                     </div>`;
                  if (win) {
                     let gr = null;
                     if (PZ_REWARD > 0) {
                        gr = mgGrant("pz", mgRewardUnits(PZ_REWARD)); // giới hạn MG_DAILY_GOLD_CAP vàng / ngày
                        if (gr.given > 0) {
                           renderStats();
                           save(); // chỉ đánh dấu cần lưu, flushSaveToCloud 20s sẽ ghi lên cloud
                           showFloatingEffect(
                              "+" + gr.given + " 🪙 Vàng",
                              "#fb8c00",
                              pz.ev,
                           );
                        }
                     }
                     r.innerHTML =
                        `🎉 Hoàn thành sau ${secs} giây!` +
                        (gr ? coopRewardNote(gr) : "") +
                        btns;
                  } else {
                     r.innerHTML =
                        `&#9200; Hết giờ! Bạn xếp đúng ${pzCorrect()}/${pz.order.length} mảnh.` +
                        btns;
                  }
                  r.style.display = "block";
               }

               // ===== 3 MINIGAME MỚI: BẮT SÂU / CÂU CÁ / ĐẬP CHUỘT CHŨI =====
               // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
               // --- 🐛 BẮT SÂU ---
               const BG_REWARD = 2; // Vàng thưởng khi thắng
               const BG_TIME = 61; // Thời gian (giây)
               const BG_TARGET = 35; // Số sâu cần bắt
               const BG_MAX_ON_SCREEN = 10; // Số con tối đa cùng lúc trên màn hình
               const BG_SPAWN_MS = 600; // Cứ bao lâu xuất hiện 1 con (ms), càng nhỏ càng khó
               const BG_LIFETIME_MS = 2000; // Mỗi con tồn tại bao lâu (ms), càng nhỏ càng khó
               const BG_GOOD_CHANCE = 0.4; // Tỉ lệ ra bọ rùa 💣 (chạm vào bị trừ 1 con)
               // --- 🎣 CÂU CÁ ---
               const FS_REWARD = 2;
               const FS_TIME = 56;
               const FS_TARGET = 15; // Số cá cần câu
               const FS_WAIT_MIN_MS = 1200; // Chờ cá cắn: ngắn nhất (ms)
               const FS_WAIT_MAX_MS = 2100; // Chờ cá cắn: dài nhất (ms)
               const FS_BITE_WINDOW_MS = 600; // Thời gian được giật cần sau khi cá cắn (ms), càng nhỏ càng khó
               // --- 🐹 ĐẬP CHUỘT CHŨI ---
               const MO_REWARD = 2;
               const MO_TIME = 66;
               const MO_TARGET = 55; // Số chuột cần đập
               const MO_SPAWN_START_MS = 1200; // Chuột nhô lên cách nhau (ms) lúc đầu ván
               const MO_SPAWN_END_MS = 450; // ...và lúc cuối ván (nhanh dần)
               const MO_UP_START_MS = 1200; // Chuột ở trên hang bao lâu (ms) lúc đầu ván
               const MO_UP_END_MS = 500; // ...và lúc cuối ván
               // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
               const MGX_REWARD = {
                  bg: BG_REWARD,
                  fs: FS_REWARD,
                  mo: MO_REWARD,
               };
               const MGX_TARGET = {
                  bg: BG_TARGET,
                  fs: FS_TARGET,
                  mo: MO_TARGET,
               };
               const MGX_UNIT = {
                  bg: "con sâu",
                  fs: "con cá",
                  mo: "chú chuột",
               };
               const MGX_ICON = { bg: "🐛", fs: "🎣", mo: "🐹" };
               const FS_FISH = ["🐟", "🐠", "🐡", "🦈", "🦑"];
               let mgx = null; // ván đang chạy của 3 game mới
               const mgxRand = (a, b) => a + Math.random() * (b - a);
               const mgxLerp = (a, b, t) => a + (b - a) * t;
               function mgxLater(fn, ms) {
                  const id = setTimeout(() => {
                     if (mgx && !mgx.done) fn();
                  }, ms);
                  mgx.to.push(id);
                  return id;
               }
               function mgxClear() {
                  if (!mgx) return;
                  mgx.done = true;
                  mgx.to.forEach(clearTimeout);
                  clearInterval(mgx.iv);
               }
               function mgxProgress() {
                  return Math.min(1, (nowMs() - mgx.t0) / 1000 / mgx.time);
               }
               function mgxInfo() {
                  document.getElementById(mgx.p + "Info").textContent =
                     MGX_ICON[mgx.p] +
                     " " +
                     mgx.score +
                     "/" +
                     MGX_TARGET[mgx.p] +
                     " " +
                     MGX_UNIT[mgx.p];
               }
               function mgxTick() {
                  if (!mgx || mgx.done) return;
                  const left = Math.max(
                     0,
                     mgx.time - (nowMs() - mgx.t0) / 1000,
                  );
                  document.getElementById(mgx.p + "Time").textContent =
                     "Bạn còn " + Math.ceil(left) + " giây";
                  const f = document.getElementById(mgx.p + "Fill");
                  f.style.width = (left / mgx.time) * 100 + "%";
                  f.className =
                     "pz-fill" +
                     (left <= 8 ? " danger" : left <= 15 ? " warn" : "");
                  if (left <= 0) mgxFinish(false);
               }
               function mgxBegin(p, time) {
                  mgxClear();
                  mgx = {
                     p,
                     time,
                     t0: nowMs(),
                     done: false,
                     to: [],
                     iv: null,
                     score: 0,
                     ev: null,
                  };
                  document.getElementById(p + "Result").style.display = "none";
                  mgxInfo();
                  mgxTick();
                  mgx.iv = setInterval(mgxTick, 100);
               }
               function mgxFinish(win) {
                  if (!mgx || mgx.done) return;
                  const g = mgx;
                  mgxClear();
                  const p = g.p;
                  const R = MGX_REWARD[p] > 0 ? mgRewardUnits(mgRunUnits(p, g.time)) : 0; // thưởng = đơn vị theo thời lượng ván x đơn vị theo cấp (MGX_REWARD chỉ còn là công tắc bật/tắt thưởng)
                  const secs = Math.round((nowMs() - g.t0) / 100) / 10;
                  const btns = `<div style="margin-top:10px; display:flex; gap:8px; justify-content:center">
                        <button class="primary" onclick="mgxStart('${p}')">Chơi lại</button>
                        <button class="ghost" onclick="mgxClose('${p}')">Quay lại</button>
                     </div>`;
                  const r = document.getElementById(p + "Result");
                  if (win) {
                     let gr = null;
                     if (R > 0) {
                        gr = mgGrant(p, R); // giới hạn MG_DAILY_GOLD_CAP vàng / ngày / trò
                        if (gr.given > 0) {
                           renderStats();
                           save(); // chỉ đánh dấu cần lưu, flushSaveToCloud 20s sẽ ghi lên cloud
                           showFloatingEffect(
                              "+" + gr.given + " 🪙 Vàng",
                              "#fb8c00",
                              g.ev,
                           );
                        }
                     }
                     r.innerHTML =
                        `🎉 Đủ ${MGX_TARGET[p]} ${MGX_UNIT[p]} sau ${secs} giây!` +
                        (gr ? coopRewardNote(gr) + (gr.given > 0 && mgUnit() > 1 ? ` <span style="color:#2e7d32">(⬆️ gấp ${mgUnit()} lần bản cũ nhờ cấp ${state.level})</span>` : "") : "") +
                        btns;
                  } else {
                     r.innerHTML =
                        `${g.failMsg || "&#9200; Hết giờ!"} Bạn được ${g.score}/${MGX_TARGET[p]} ${MGX_UNIT[p]}.` +
                        btns;
                  }
                  r.style.display = "block";
               }
               function mgxScore(d, ev) {
                  mgx.score = Math.max(0, mgx.score + d);
                  mgx.ev = ev;
                  mgxInfo();
                  if (mgx.score >= MGX_TARGET[mgx.p]) mgxFinish(true);
               }
               function mgxBuildCard(p, hint, stageHtml) {
                  const d = document.createElement("div");
                  d.className = "card";
                  d.id = "mg_" + p;
                  d.style.display = "none";
                  d.innerHTML = `<div class="row-between">
                        <button class="ghost" onclick="mgxClose('${p}')" style="padding: 4px 10px">&#8592; Quay lại</button>
                        <b id="${p}Info" style="font-family: var(--display)"></b>
                     </div>
                     <div class="pz-timebox" style="margin-top: 10px">
                        <div class="pz-time" id="${p}Time"></div>
                        <div class="pz-bar"><div class="pz-fill" id="${p}Fill"></div></div>
                        <div class="pz-hint">${hint}</div>
                     </div>
                     <div class="mem-stage">${stageHtml}<div class="mem-result" id="${p}Result" style="display: none"></div></div>`;
                  document.getElementById("panel-minigame").appendChild(d);
               }
               mgxBuildCard(
                  "bg",
                  "Chạm vào sâu 🐛 để bắt. Đừng chạm bom 💣 (bị trừ điểm)!",
                  `<div class="bg-field" id="bgField"></div>`,
               );
               mgxBuildCard(
                  "fs",
                  "Chờ cá cắn câu rồi bấm Giật cần. Giật sớm là cá chạy mất!",
                  `<div id="fsStage" onpointerdown="fsReel(event)">
                     <div class="fs-pond">
                        <div class="fs-msg" id="fsMsg"></div>
                        <div class="fs-bobber" id="fsBobber">🎣</div>
                        <div class="fs-catch" id="fsCatch"></div>
                     </div>
                     <button class="primary fs-btn">🎣 Giật cần!</button>
                  </div>`,
               );
               mgxBuildCard(
                  "mo",
                  "Chạm vào chuột chũi 🐹 khi nó thò lên khỏi hang!",
                  `<div class="mo-grid" id="moGrid">${Array.from({ length: 9 }, (_, i) => `<div class="mo-hole" onpointerdown="moWhack(${i}, event)"><div class="mo-mole">🐹</div></div>`).join("")}</div>`,
               );
               window.mgxOpen = function (p) {
                  document.getElementById("mgLauncher").style.display = "none";
                  document.getElementById("mg_" + p).style.display = "block";
                  window.mgxStart(p);
               };
               window.mgxClose = function (p) {
                  mgxClear();
                  mgx = null;
                  document.getElementById("mg_" + p).style.display = "none";
                  document.getElementById("mgLauncher").style.display = "block";
               };
               window.mgxStart = function (p) {
                  if (p === "bg") bgStart();
                  else if (p === "fs") fsStart();
                  else if (p === "mo") moStart();
                  else if (MGX_STARTERS[p]) MGX_STARTERS[p]();
               };
               // ---------- 🐛 BẮT SÂU ----------
               function bgStart() {
                  document.getElementById("bgField").innerHTML = "";
                  mgxBegin("bg", BG_TIME);
                  const loop = () => {
                     bgSpawn();
                     mgxLater(loop, BG_SPAWN_MS);
                  };
                  mgxLater(loop, 300);
               }
               function bgSpawn() {
                  const f = document.getElementById("bgField");
                  if (f.children.length >= BG_MAX_ON_SCREEN) return;
                  const good = Math.random() < BG_GOOD_CHANCE;
                  const b = document.createElement("div");
                  b.className = "bg-bug";
                  b.textContent = good ? "💣" : "🐛";
                  const pos = () => {
                     b.style.left = mgxRand(2, 82) + "%";
                     b.style.top = mgxRand(2, 78) + "%";
                  };
                  pos();
                  b.onpointerdown = (e) => {
                     if (!mgx || mgx.done || !b.isConnected) return;
                     b.remove();
                     if (good)
                        showFloatingEffect("-1 sâu vì dính bom!", "#e03131", e);
                     mgxScore(good ? -1 : 1, e);
                  };
                  f.appendChild(b);
                  const move = () => {
                     if (!b.isConnected) return;
                     pos();
                     mgxLater(move, 700);
                  };
                  mgxLater(move, 60);
                  mgxLater(() => b.remove(), BG_LIFETIME_MS);
               }
               // ---------- 🎣 CÂU CÁ ----------
               function fsMsg(t) {
                  document.getElementById("fsMsg").textContent = t;
               }
               function fsBobber(bite) {
                  document
                     .getElementById("fsBobber")
                     .classList.toggle("bite", bite);
               }
               function fsStart() {
                  document.getElementById("fsCatch").textContent = "";
                  mgxBegin("fs", FS_TIME);
                  mgx.fs = "rest";
                  fsBobber(false);
                  fsMsg("Chuẩn bị thả câu...");
                  mgxLater(fsCast, 700);
               }
               function fsCast() {
                  mgx.fs = "wait";
                  fsBobber(false);
                  document.getElementById("fsCatch").textContent = "";
                  fsMsg("🌊 Đang chờ cá cắn câu...");
                  mgx.waitTo = mgxLater(
                     fsBite,
                     mgxRand(FS_WAIT_MIN_MS, FS_WAIT_MAX_MS),
                  );
               }
               function fsBite() {
                  mgx.fs = "bite";
                  fsBobber(true);
                  fsMsg("Cá cắn câu! Giật ngay!!!");
                  if (navigator.vibrate) navigator.vibrate(80);
                  mgx.biteTo = mgxLater(() => {
                     mgx.fs = "rest";
                     fsBobber(false);
                     fsMsg("💨 Chậm quá, cá chạy mất!");
                     mgxLater(fsCast, 900);
                  }, FS_BITE_WINDOW_MS);
               }
               window.fsReel = function (e) {
                  if (!mgx || mgx.done || mgx.p !== "fs") return;
                  if (mgx.fs === "wait") {
                     clearTimeout(mgx.waitTo);
                     mgx.fs = "rest";
                     fsMsg("😅 Giật sớm quá, cá sợ bỏ chạy!");
                     mgxLater(fsCast, 1200);
                  } else if (mgx.fs === "bite") {
                     clearTimeout(mgx.biteTo);
                     mgx.fs = "rest";
                     fsBobber(false);
                     const fish =
                        FS_FISH[Math.floor(Math.random() * FS_FISH.length)];
                     document.getElementById("fsCatch").textContent = fish;
                     fsMsg("Câu được " + fish + "!");
                     mgxScore(1, e);
                     if (!mgx.done) mgxLater(fsCast, 800);
                  }
               };
               // ---------- 🐹 ĐẬP CHUỘT CHŨI ----------
               function moStart() {
                  const holes = document.getElementById("moGrid").children;
                  for (const h of holes) h.className = "mo-hole";
                  mgxBegin("mo", MO_TIME);
                  mgx.up = Array(9).fill(false);
                  mgx.tok = Array(9).fill(0);
                  const loop = () => {
                     const pr = mgxProgress();
                     const free = [];
                     mgx.up.forEach((u, i) => {
                        if (!u) free.push(i);
                     });
                     if (free.length) {
                        const i = free[Math.floor(Math.random() * free.length)];
                        mgx.up[i] = true;
                        const tk = ++mgx.tok[i];
                        holes[i].className = "mo-hole up";
                        mgxLater(
                           () => {
                              if (mgx.up[i] && mgx.tok[i] === tk) {
                                 mgx.up[i] = false;
                                 holes[i].className = "mo-hole";
                              }
                           },
                           mgxLerp(MO_UP_START_MS, MO_UP_END_MS, pr),
                        );
                     }
                     mgxLater(
                        loop,
                        mgxLerp(MO_SPAWN_START_MS, MO_SPAWN_END_MS, pr),
                     );
                  };
                  mgxLater(loop, 500);
               }
               window.moWhack = function (i, e) {
                  if (!mgx || mgx.done || mgx.p !== "mo" || !mgx.up[i]) return;
                  mgx.up[i] = false;
                  const h = document.getElementById("moGrid").children[i];
                  h.className = "mo-hole up hit";
                  setTimeout(() => {
                     if (mgx && mgx.up && !mgx.up[i]) h.className = "mo-hole";
                  }, 150);
                  mgxScore(1, e);
               };

               // ===== 5 MINIGAME NÔNG TRẠI: GOM TRỨNG / HỨNG TRÁI CÂY / NHỚ THỨ TỰ TRỒNG / VẮT SỮA BÒ / DỒN GÀ =====
               // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
               // --- 🥚 GOM TRỨNG ---
               const EG_REWARD = 2; // Vàng thưởng khi thắng
               const EG_TIME = 61; // Thời gian (giây)
               const EG_TARGET = 70; // Số điểm cần đạt (trứng thường 1 điểm)
               const EG_HENS = 4; // Số gà mái trên sân
               const EG_LAY_CHANCE = 0.75; // Tỉ lệ gà đẻ trứng mỗi lần dừng lại
               const EG_REST_MIN_MS = 800; // Gà nghỉ trước khi đi tiếp: ngắn nhất (ms)
               const EG_REST_MAX_MS = 1300; // ...dài nhất (ms)
               const EG_MAX_EGGS = 6; // Số trứng tối đa cùng lúc trên sân
               const EG_LIFETIME_MS = 1500; // Trứng nằm bao lâu thì vỡ (ms), càng nhỏ càng khó
               const EG_GOLD_CHANCE = 0.05; // Tỉ lệ ra trứng vàng 🌟
               const EG_GOLD_POINTS = 3; // Điểm của trứng vàng
               // --- 🍎 HỨNG TRÁI CÂY ---
               const FR_REWARD = 2;
               const FR_TIME = 51;
               const FR_TARGET = 50; // Số trái cây cần hứng
               const FR_SPAWN_START_MS = 750; // Cứ bao lâu rơi 1 trái: lúc đầu ván (ms)
               const FR_SPAWN_END_MS = 400; // ...và lúc cuối ván (nhanh dần)
               const FR_SPEED_START = 140; // Tốc độ rơi lúc đầu (px/giây)
               const FR_SPEED_END = 280; // ...và lúc cuối ván
               const FR_BAD_CHANCE = 0.25; // Tỉ lệ ra đá 🪨 (hứng trúng bị trừ 1 điểm)
               // --- 🌱 NHỚ THỨ TỰ TRỒNG ---
               const SQ_REWARD = 2;
               const SQ_TIME = 61;
               const SQ_TARGET = 7; // Số vòng cần vượt qua
               const SQ_START_LEN = 1; // Độ dài chuỗi ở vòng đầu (mỗi vòng dài thêm 1)
               const SQ_SHOW_MS = 650; // Mỗi cây sáng bao lâu (ms), càng nhỏ càng khó
               const SQ_LIVES = 2; // Số lần được bấm sai
               // --- 🐄 VẮT SỮA BÒ ---
               const MK_REWARD = 2;
               const MK_TIME = 61;
               const MK_TARGET = 60; // Số ly sữa cần vắt
               const MK_ZONE_START = 0.25; // Độ rộng vùng xanh lúc đầu (0..1 của thanh), càng nhỏ càng khó
               const MK_ZONE_END = 0.17; // ...và lúc cuối ván
               const MK_SPEED_START = 0.58; // Tốc độ kim lúc đầu (thanh/giây)
               const MK_SPEED_END = 1.85; // ...và lúc cuối ván
               const MK_PERFECT_RATIO = 0.3; // Vùng vàng "hoàn hảo" chiếm bao nhiêu phần vùng xanh
               const MK_PERFECT_POINTS = 2; // Điểm khi bấm trúng vùng vàng (vùng xanh thường = 1, bấm trượt = -1)
               // --- 🐕 DỒN GÀ VÀO CHUỒNG ---
               const HD_REWARD = 2;
               const HD_TIME = 61;
               const HD_COUNT = 20; // Số gà con cần dồn vào chuồng
               const HD_FLEE_RADIUS = 60; // Gà sợ chó trong bán kính này (px)
               const HD_WANDER_SPEED = 25; // Tốc độ gà đi lang thang (px/giây)
               const HD_FLEE_SPEED = 130; // Tốc độ gà bỏ chạy khi chó lại gần (px/giây)
               // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
               Object.assign(MGX_REWARD, {
                  eg: EG_REWARD,
                  fr: FR_REWARD,
                  sq: SQ_REWARD,
                  mk: MK_REWARD,
                  hd: HD_REWARD,
               });
               Object.assign(MGX_TARGET, {
                  eg: EG_TARGET,
                  fr: FR_TARGET,
                  sq: SQ_TARGET,
                  mk: MK_TARGET,
                  hd: HD_COUNT,
               });
               Object.assign(MGX_UNIT, {
                  eg: "quả trứng",
                  fr: "trái cây",
                  sq: "vòng",
                  mk: "ly sữa",
                  hd: "gà con",
               });
               Object.assign(MGX_ICON, {
                  eg: "🥚",
                  fr: "🍎",
                  sq: "🌱",
                  mk: "🥛",
                  hd: "🐥",
               });
               const MGX_STARTERS = {
                  eg: () => egStart(),
                  fr: () => frStart(),
                  sq: () => sqStart(),
                  mk: () => mkStart(),
                  hd: () => hdStart(),
               };
               const FR_FRUITS = ["🍎", "🍊", "🍇", "🍐", "🍓", "🍌"];

               mgxBuildCard(
                  "eg",
                  "Gà đẻ trứng thì chạm vào trứng để nhặt! Trứng vàng 🌟 được nhiều điểm. Để lâu trứng sẽ vỡ!",
                  `<div class="eg-field" id="egField"></div>`,
               );
               mgxBuildCard(
                  "fr",
                  "Kéo ngón tay để di chuyển giỏ 🧺 hứng trái cây. Tránh đá 🪨 (bị trừ điểm)!",
                  `<div class="fr-field" id="frField" onpointerdown="frMove(event)" onpointermove="frMove(event)">
                     <div class="fr-basket" id="frBasket">🧺</div>
                  </div>`,
               );
               mgxBuildCard(
                  "sq",
                  "Nhìn thứ tự các cây sáng lên, rồi chạm lại đúng thứ tự đó. Sai quá số lần cho phép là thua!",
                  `<div class="sq-wrap">
                     <div class="sq-status" id="sqStatus"></div>
                     <div class="sq-pads" id="sqPads"></div>
                  </div>`,
               );
               mgxBuildCard(
                  "mk",
                  "Chờ kim đỏ chạy vào vùng xanh rồi bấm Vắt sữa. Vùng vàng được nhiều điểm hơn. Bấm trượt thì bò đá!",
                  `<div class="mk-stage">
                     <div class="mk-cow-row"><div class="mk-cow" id="mkCow">🐄</div><div class="mk-bucket">🪣</div></div>
                     <div class="mk-msg" id="mkMsg"></div>
                     <div class="mk-meter">
                        <div class="mk-zone" id="mkZone"><div class="mk-sweet" id="mkSweet"></div></div>
                        <div class="mk-marker" id="mkMarker"></div>
                     </div>
                     <button class="primary fs-btn" onpointerdown="mkSqueeze(event)">🥛 Vắt sữa!</button>
                  </div>`,
               );
               mgxBuildCard(
                  "hd",
                  "Kéo chú chó 🐕 để dọa gà con 🐥 chạy vào chuồng 🏠 phía trên. Gà sẽ chạy ra xa chó!",
                  `<div class="hd-field" id="hdField" onpointerdown="hdMove(event)" onpointermove="hdMove(event)">
                     <div class="hd-coop" id="hdCoop">🏠</div>
                     <div class="hd-dog" id="hdDog">🐕</div>
                  </div>`,
               );

               // ---------- 🥚 GOM TRỨNG ----------
               function egStart() {
                  const f = document.getElementById("egField");
                  f.innerHTML = "";
                  mgxBegin("eg", EG_TIME);
                  for (let i = 0; i < EG_HENS; i++) {
                     const h = document.createElement("div");
                     h.className = "eg-hen";
                     h.textContent = "🐔";
                     egPlace(h);
                     f.appendChild(h);
                     mgxLater(() => egHenLoop(h), mgxRand(200, 900));
                  }
               }
               function egPlace(el) {
                  el.style.left = mgxRand(2, 84) + "%";
                  el.style.top = mgxRand(4, 70) + "%";
               }
               function egHenLoop(h) {
                  egPlace(h); // đi tới chỗ mới
                  mgxLater(() => {
                     // tới nơi thì đẻ trứng rồi nghỉ một lúc
                     if (Math.random() < EG_LAY_CHANCE) egLay(h);
                     mgxLater(
                        () => egHenLoop(h),
                        mgxRand(EG_REST_MIN_MS, EG_REST_MAX_MS),
                     );
                  }, 800);
               }
               function egLay(h) {
                  const f = document.getElementById("egField");
                  if (f.querySelectorAll(".eg-egg").length >= EG_MAX_EGGS)
                     return;
                  const gold = Math.random() < EG_GOLD_CHANCE;
                  const e = document.createElement("div");
                  e.className = "eg-egg" + (gold ? " golden" : "");
                  e.textContent = "🥚";
                  e.style.left = h.style.left;
                  e.style.top = h.style.top;
                  e.onpointerdown = (ev) => {
                     if (!mgx || mgx.done || !e.isConnected) return;
                     e.remove();
                     if (gold)
                        showFloatingEffect(
                           "+" + EG_GOLD_POINTS + " 🌟 Trứng vàng!",
                           "#f08c00",
                           ev,
                        );
                     mgxScore(gold ? EG_GOLD_POINTS : 1, ev);
                  };
                  f.appendChild(e);
                  mgxLater(() => {
                     if (e.isConnected) e.classList.add("rot");
                  }, EG_LIFETIME_MS - 600);
                  mgxLater(() => {
                     if (!e.isConnected) return;
                     e.classList.remove("rot");
                     e.textContent = "🍳"; // để lâu quá nên trứng vỡ
                     e.onpointerdown = null;
                     mgxLater(() => e.remove(), 350);
                  }, EG_LIFETIME_MS);
               }

               // ---------- 🍎 HỨNG TRÁI CÂY ----------
               function frStart() {
                  const f = document.getElementById("frField");
                  f.querySelectorAll(".fr-item").forEach((n) => n.remove());
                  const bk = document.getElementById("frBasket");
                  bk.classList.remove("hurt");
                  mgxBegin("fr", FR_TIME);
                  const g = mgx;
                  const s = (g.fr = {
                     W: f.clientWidth,
                     H: f.clientHeight,
                     x: f.clientWidth / 2,
                     items: [],
                     next: 400,
                     last: performance.now(),
                  });
                  const loop = (now) => {
                     if (mgx !== g || g.done) return;
                     const dt = Math.min(0.05, (now - s.last) / 1000);
                     s.last = now;
                     const pr = mgxProgress();
                     s.next -= dt * 1000;
                     if (s.next <= 0) {
                        frSpawn(f, s, pr);
                        s.next = mgxLerp(
                           FR_SPAWN_START_MS,
                           FR_SPAWN_END_MS,
                           pr,
                        );
                     }
                     bk.style.transform = `translateX(${s.x - 24}px)`;
                     for (let i = s.items.length - 1; i >= 0; i--) {
                        const it = s.items[i];
                        it.y += it.v * dt;
                        if (
                           it.y + 30 >= s.H - 52 &&
                           it.y <= s.H - 14 &&
                           Math.abs(it.x - s.x) < 34
                        ) {
                           // hứng trúng
                           it.el.remove();
                           s.items.splice(i, 1);
                           if (it.bad) {
                              bk.classList.add("hurt");
                              setTimeout(
                                 () => bk.classList.remove("hurt"),
                                 350,
                              );
                              showFloatingEffect(
                                 "-1 🪨 Trúng đá!",
                                 "#e03131",
                                 g.lastEv,
                              );
                              mgxScore(-1, g.lastEv);
                           } else {
                              mgxScore(1, g.lastEv);
                           }
                           if (g.done) return;
                        } else if (it.y > s.H) {
                           it.el.remove();
                           s.items.splice(i, 1);
                        } else {
                           it.el.style.transform = `translate(${it.x - 17}px, ${it.y}px)`;
                        }
                     }
                     requestAnimationFrame(loop);
                  };
                  requestAnimationFrame(loop);
               }
               function frSpawn(f, s, pr) {
                  const bad = Math.random() < FR_BAD_CHANCE;
                  const el = document.createElement("div");
                  el.className = "fr-item";
                  el.textContent = bad
                     ? "🪨"
                     : FR_FRUITS[Math.floor(Math.random() * FR_FRUITS.length)];
                  el.style.transform = "translate(-100px, -100px)";
                  f.appendChild(el);
                  s.items.push({
                     el,
                     bad,
                     x: mgxRand(20, s.W - 20),
                     y: -34,
                     v:
                        mgxLerp(FR_SPEED_START, FR_SPEED_END, pr) *
                        mgxRand(0.85, 1.15),
                  });
               }
               window.frMove = function (e) {
                  if (!mgx || mgx.done || mgx.p !== "fr" || !mgx.fr) return;
                  const r = document
                     .getElementById("frField")
                     .getBoundingClientRect();
                  mgx.fr.x = Math.max(
                     24,
                     Math.min(r.width - 24, e.clientX - r.left),
                  );
                  mgx.lastEv = e;
               };

               // ---------- 🌱 NHỚ THỨ TỰ TRỒNG ----------
               function sqStart() {
                  const seen = new Set(); // bỏ cây trùng icon (vd: Lúa mì / Lúa gạo)
                  const uniq = CROPS.filter(
                     (c) => !seen.has(c.icon) && seen.add(c.icon),
                  );
                  const picks = memShuffle(uniq).slice(0, 4);
                  document.getElementById("sqPads").innerHTML = picks
                     .map(
                        (c, i) =>
                           `<button class="sq-pad" id="sqPad${i}" onpointerdown="sqTap(${i}, event)">${c.icon}</button>`,
                     )
                     .join("");
                  mgxBegin("sq", SQ_TIME);
                  const seq = [];
                  for (let i = 0; i < SQ_START_LEN; i++)
                     seq.push(Math.floor(Math.random() * 4));
                  mgx.sq = { seq, pos: 0, lock: true, lives: SQ_LIVES };
                  sqPlay();
               }
               function sqStatus(msg) {
                  const s = mgx.sq;
                  document.getElementById("sqStatus").innerHTML =
                     "&#10084;&#65039;".repeat(s.lives) +
                     "🖤".repeat(SQ_LIVES - s.lives) +
                     " &nbsp; " +
                     msg;
               }
               function sqFlash(i) {
                  const el = document.getElementById("sqPad" + i);
                  if (!el) return;
                  el.classList.add("lit");
                  setTimeout(
                     () => el.classList.remove("lit"),
                     Math.max(200, SQ_SHOW_MS - 220),
                  );
               }
               function sqPlay() {
                  const s = mgx.sq;
                  s.lock = true;
                  s.pos = 0;
                  sqStatus("👀 Hãy nhớ thứ tự!");
                  s.seq.forEach((id, k) =>
                     mgxLater(() => sqFlash(id), 700 + k * SQ_SHOW_MS),
                  );
                  mgxLater(
                     () => {
                        mgx.sq.lock = false;
                        sqStatus(
                           "👆 Đến lượt bạn! (0/" + mgx.sq.seq.length + ")",
                        );
                     },
                     700 + s.seq.length * SQ_SHOW_MS,
                  );
               }
               window.sqTap = function (i, e) {
                  if (
                     !mgx ||
                     mgx.done ||
                     mgx.p !== "sq" ||
                     !mgx.sq ||
                     mgx.sq.lock
                  )
                     return;
                  const s = mgx.sq;
                  if (i === s.seq[s.pos]) {
                     sqFlash(i);
                     s.pos++;
                     if (s.pos >= s.seq.length) {
                        s.lock = true;
                        mgxScore(1, e); // xong 1 vòng
                        if (!mgx.done) {
                           s.seq.push(Math.floor(Math.random() * 4));
                           sqStatus("🎉 Giỏi lắm! Vòng tiếp theo...");
                           mgxLater(sqPlay, 1000);
                        }
                     } else {
                        sqStatus(
                           "👆 Đến lượt bạn! (" +
                              s.pos +
                              "/" +
                              s.seq.length +
                              ")",
                        );
                     }
                  } else {
                     s.lock = true;
                     s.lives--;
                     const el = document.getElementById("sqPad" + i);
                     el.classList.add("wrong");
                     setTimeout(() => el.classList.remove("wrong"), 400);
                     if (navigator.vibrate) navigator.vibrate(80);
                     if (s.lives <= 0) {
                        sqStatus("💔 Hết lượt sai!");
                        mgx.failMsg = "💔 Sai quá nhiều!";
                        mgxFinish(false);
                        return;
                     }
                     sqStatus("&#10060; Sai rồi! Xem lại nhé...");
                     mgxLater(sqPlay, 1100);
                  }
               };

               // ---------- 🐄 VẮT SỮA BÒ ----------
               function mkMsg(t) {
                  document.getElementById("mkMsg").textContent = t;
               }
               function mkCow(cls) {
                  const c = document.getElementById("mkCow");
                  c.classList.remove("kick", "happy");
                  void c.offsetWidth;
                  c.classList.add(cls);
               }
               function mkPlaceZone() {
                  const s = mgx.mk;
                  s.zw = mgxLerp(MK_ZONE_START, MK_ZONE_END, mgxProgress());
                  s.zc = mgxRand(s.zw / 2 + 0.02, 1 - s.zw / 2 - 0.02);
                  const z = document.getElementById("mkZone");
                  z.style.left = (s.zc - s.zw / 2) * 100 + "%";
                  z.style.width = s.zw * 100 + "%";
                  const sw = document.getElementById("mkSweet");
                  sw.style.left = ((1 - MK_PERFECT_RATIO) / 2) * 100 + "%";
                  sw.style.right = ((1 - MK_PERFECT_RATIO) / 2) * 100 + "%";
               }
               function mkStart() {
                  mgxBegin("mk", MK_TIME);
                  const g = mgx;
                  const marker = document.getElementById("mkMarker");
                  const s = (g.mk = {
                     pos: 0,
                     dir: 1,
                     zc: 0.5,
                     zw: MK_ZONE_START,
                     last: performance.now(),
                  });
                  mkPlaceZone();
                  mkMsg("Chờ kim vào vùng xanh rồi bấm Vắt sữa!");
                  const loop = (now) => {
                     if (mgx !== g || g.done) return;
                     const dt = Math.min(0.05, (now - s.last) / 1000);
                     s.last = now;
                     const sp = mgxLerp(
                        MK_SPEED_START,
                        MK_SPEED_END,
                        mgxProgress(),
                     );
                     s.pos += s.dir * sp * dt;
                     if (s.pos >= 1) {
                        s.pos = 1;
                        s.dir = -1;
                     } else if (s.pos <= 0) {
                        s.pos = 0;
                        s.dir = 1;
                     }
                     marker.style.left = s.pos * 100 + "%";
                     requestAnimationFrame(loop);
                  };
                  requestAnimationFrame(loop);
               }
               window.mkSqueeze = function (e) {
                  if (!mgx || mgx.done || mgx.p !== "mk" || !mgx.mk) return;
                  const s = mgx.mk;
                  const d = Math.abs(s.pos - s.zc);
                  if (d <= s.zw / 2) {
                     const perfect = d <= (s.zw / 2) * MK_PERFECT_RATIO;
                     const pts = perfect ? MK_PERFECT_POINTS : 1;
                     showFloatingEffect(
                        perfect ? "+" + pts + " 🥛 Hoàn hảo!" : "+1 🥛",
                        perfect ? "#f08c00" : "#1c7ed6",
                        e,
                     );
                     mkMsg(perfect ? "🌟 Hoàn hảo!" : "🥛 Được rồi!");
                     mkCow("happy");
                     mkPlaceZone();
                     mgxScore(pts, e);
                  } else {
                     showFloatingEffect("-1 🦵 Bò đá!", "#e03131", e);
                     mkMsg("🦵 Bò đá! Chờ kim vào vùng xanh nhé.");
                     mkCow("kick");
                     if (navigator.vibrate) navigator.vibrate(80);
                     mgxScore(-1, e);
                  }
               };

               // ---------- 🐕 DỒN GÀ VÀO CHUỒNG ----------
               function hdPlaceDog() {
                  const s = mgx.hd;
                  document.getElementById("hdDog").style.transform =
                     `translate(${s.dog.x - 20}px, ${s.dog.y - 20}px)`;
               }
               function hdStart() {
                  const f = document.getElementById("hdField");
                  f.querySelectorAll(".hd-hen").forEach((n) => n.remove());
                  mgxBegin("hd", HD_TIME);
                  const g = mgx;
                  const coop = document.getElementById("hdCoop");
                  const W = f.clientWidth;
                  const H = f.clientHeight;
                  const cw = coop.offsetWidth;
                  const ch = coop.offsetHeight;
                  const s = (g.hd = {
                     W,
                     H,
                     cx0: (W - cw) / 2,
                     cx1: (W + cw) / 2,
                     cy: ch,
                     dog: { x: W / 2, y: H - 34 },
                     hens: [],
                     last: performance.now(),
                  });
                  hdPlaceDog();
                  for (let i = 0; i < HD_COUNT; i++) {
                     const el = document.createElement("div");
                     el.className = "hd-hen";
                     el.textContent = "🐥";
                     f.appendChild(el);
                     s.hens.push({
                        el,
                        x: mgxRand(24, W - 24),
                        y: mgxRand(ch + 50, H * 0.62),
                        vx: 0,
                        vy: 0,
                        a: mgxRand(0, Math.PI * 2),
                     });
                  }
                  const loop = (now) => {
                     if (mgx !== g || g.done) return;
                     const dt = Math.min(0.05, (now - s.last) / 1000);
                     s.last = now;
                     for (let i = s.hens.length - 1; i >= 0; i--) {
                        const h = s.hens[i];
                        h.a += (Math.random() - 0.5) * 6 * dt; // đi lang thang
                        let tx = Math.cos(h.a) * HD_WANDER_SPEED;
                        let ty = Math.sin(h.a) * HD_WANDER_SPEED;
                        const dx = h.x - s.dog.x;
                        const dy = h.y - s.dog.y;
                        const d = Math.hypot(dx, dy) || 1;
                        if (d < HD_FLEE_RADIUS) {
                           // chó lại gần thì chạy ra xa
                           const k = 0.4 + 0.6 * (1 - d / HD_FLEE_RADIUS);
                           tx = (dx / d) * HD_FLEE_SPEED * k;
                           ty = (dy / d) * HD_FLEE_SPEED * k;
                           h.a = Math.atan2(ty, tx);
                        }
                        const ease = Math.min(1, 6 * dt);
                        h.vx += (tx - h.vx) * ease;
                        h.vy += (ty - h.vy) * ease;
                        h.x += h.vx * dt;
                        h.y += h.vy * dt;
                        // vào chuồng?
                        if (
                           h.y < s.cy - 8 &&
                           h.x > s.cx0 + 6 &&
                           h.x < s.cx1 - 6
                        ) {
                           h.el.remove();
                           s.hens.splice(i, 1);
                           showFloatingEffect(
                              "🐥 Vào chuồng!",
                              "#2f9e44",
                              g.lastEv,
                           );
                           mgxScore(1, g.lastEv);
                           if (g.done) return;
                           continue;
                        }
                        // va tường
                        if (h.x < 16) {
                           h.x = 16;
                           h.vx = Math.abs(h.vx);
                           h.a = Math.atan2(h.vy, h.vx);
                        } else if (h.x > s.W - 16) {
                           h.x = s.W - 16;
                           h.vx = -Math.abs(h.vx);
                           h.a = Math.atan2(h.vy, h.vx);
                        }
                        if (h.y > s.H - 16) {
                           h.y = s.H - 16;
                           h.vy = -Math.abs(h.vy);
                           h.a = Math.atan2(h.vy, h.vx);
                        } else if (h.y < 16 && !(h.x > s.cx0 && h.x < s.cx1)) {
                           h.y = 16;
                           h.vy = Math.abs(h.vy);
                           h.a = Math.atan2(h.vy, h.vx);
                        }
                        h.el.style.transform = `translate(${h.x - 16}px, ${h.y - 16}px)`;
                     }
                     requestAnimationFrame(loop);
                  };
                  requestAnimationFrame(loop);
               }
               window.hdMove = function (e) {
                  if (!mgx || mgx.done || mgx.p !== "hd" || !mgx.hd) return;
                  const r = document
                     .getElementById("hdField")
                     .getBoundingClientRect();
                  const s = mgx.hd;
                  s.dog.x = Math.max(
                     18,
                     Math.min(s.W - 18, e.clientX - r.left),
                  );
                  s.dog.y = Math.max(18, Math.min(s.H - 18, e.clientY - r.top));
                  mgx.lastEv = e;
                  hdPlaceDog();
               };

               // ===== 5 MINIGAME MỚI: GỘP NÔNG SẢN / MÁY KÉO / DẪN NƯỚC / NÁ CAO SU / TÌM KHÁC BIỆT =====
               // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
               // --- 🍉 GỘP NÔNG SẢN ---
               const MRG_REWARD = 2; // Vàng thưởng khi thắng
               const MRG_TIME = 61; // Thời gian (giây)
               const MRG_TARGET = 30; // Số lần gộp cần đạt
               const MRG_COOLDOWN_MS = 450; // Chờ giữa 2 lần thả (ms)
               const MRG_MAX_DROP_TIER = 2; // Quả thả ra tối đa bậc mấy (0..5)
               // --- 🚜 MÁY KÉO VƯỢT CHƯỚNG NGẠI ---
               const TRC_REWARD = 2;
               const TRC_TIME = 61;
               const TRC_TARGET = 25; // Số bó lúa cần nhặt
               const TRC_LIVES = 3; // Số lần được va chạm
               const TRC_SPEED_START = 80; // Tốc độ lúc đầu (px/giây)
               const TRC_SPEED_END = 180; // ...và lúc cuối ván
               const TRC_ROW_GAP = 200; // Khoảng cách giữa các hàng vật cản (px)
               // --- 💧 DẪN NƯỚC TƯỚI RUỘNG ---
               const PIP_REWARD = 2;
               const PIP_TIME = 61;
               const PIP_SIZES = [2, 2, 2, 3, 4]; // Cỡ từng bảng. Số phần tử = số bảng phải giải
               // --- 🐦&#8205;&#11035; NÁ CAO SU ĐUỔI QUẠ ---
               const SLG_REWARD = 2;
               const SLG_TIME = 61;
               const SLG_TARGET = 35; // Số điểm cần đạt
               const SLG_POWER = 6; // Lực bắn
               const SLG_SPAWN_START_MS = 1300; // Bao lâu có 1 con bay qua: lúc đầu (ms)
               const SLG_SPAWN_END_MS = 450; // ...và lúc cuối ván
               const SLG_GOLD_CHANCE = 0.09; // Tỉ lệ quạ vàng (+3 điểm)
               const SLG_HEN_CHANCE = 0.15; // Tỉ lệ gà mẹ bay qua (bắn trúng -2 điểm)
               // --- 🔍 TÌM CHÚ GÀ LẠC ĐÀN ---
               const ODD_REWARD = 2;
               const ODD_TIME = 61;
               const ODD_TARGET = 30; // Số màn cần qua
               const ODD_PENALTY_S = 3; // Chạm sai bị trừ bao nhiêu giây
               // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
               Object.assign(MGX_REWARD, {
                  mrg: MRG_REWARD,
                  trc: TRC_REWARD,
                  pip: PIP_REWARD,
                  slg: SLG_REWARD,
                  odd: ODD_REWARD,
               });
               Object.assign(MGX_TARGET, {
                  mrg: MRG_TARGET,
                  trc: TRC_TARGET,
                  pip: PIP_SIZES.length,
                  slg: SLG_TARGET,
                  odd: ODD_TARGET,
               });
               Object.assign(MGX_UNIT, {
                  mrg: "lần gộp",
                  trc: "bó lúa",
                  pip: "bảng",
                  slg: "điểm",
                  odd: "màn",
               });
               Object.assign(MGX_ICON, {
                  mrg: "🍉",
                  trc: "🚜",
                  pip: "💧",
                  slg: "\u{1F426}\u200D\u2B1B",
                  odd: "🔍",
               });
               Object.assign(MGX_STARTERS, {
                  mrg: () => mrgStart(),
                  trc: () => trcStart(),
                  pip: () => pipStart(),
                  slg: () => slgStart(),
                  odd: () => oddStart(),
               });

               mgxBuildCard(
                  "mrg",
                  "Chạm/kéo để chọn chỗ, nhả tay để thả. Hai quả giống nhau chạm nhau sẽ gộp lại! Đừng chất quá vạch đỏ.",
                  `<div class="mrg-field" id="mrgField" onpointerdown="mrgMove(event)" onpointermove="mrgMove(event)" onpointerup="mrgDrop(event)"><div class="mrg-line"></div><div class="mrg-prev" id="mrgPrev"></div></div>`,
               );
               mgxBuildCard(
                  "trc",
                  "Chạm trái/phải màn hình để đổi làn. Nhặt bó lúa. Tránh đá, bò và hố!",
                  `<div class="trc-field" id="trcField" onpointerdown="trcTap(event)"><div class="trc-hud" id="trcLives"></div><div class="trc-car" id="trcCar">🚜</div></div>`,
               );
               mgxBuildCard(
                  "pip",
                  "Chạm vào ống để xoay, dẫn nước từ 💧 chảy tới mọi ô.",
                  `<div class="pip-grid" id="pipGrid"></div>`,
               );
               mgxBuildCard(
                  "slg",
                  "Kéo ná lùi lại rồi thả để bắn cà chua 🍅 trúng quạ. Quạ vàng +3 điểm, đừng bắn gà mẹ 🐔!",
                  `<div class="slg-field" id="slgField" onpointerdown="slgMove(event)" onpointermove="slgMove(event)" onpointerup="slgRelease(event)" onpointercancel="slgRelease(event)"><div class="slg-i" id="slgAmmo">🍅</div></div>`,
               );
               mgxBuildCard(
                  "odd",
                  "Tìm và chạm vào hình khác với cả đàn. Chạm sai bị trừ thời gian!",
                  `<div class="odd-grid" id="oddGrid"></div>`,
               );

               // ---------- 🍉 GỘP NÔNG SẢN ----------
               const MRG_R = [15, 20, 26, 32, 39, 47];
               const MRG_ICON = ["🌱", "🥕", "🍅", "🍎", "🎃", "🍉"];
               function mrgSize(el, t) {
                  const r = MRG_R[t];
                  el.style.width = el.style.height = r * 2 + "px";
                  el.style.fontSize = r * 1.4 + "px";
               }
               function mrgMake(s, f, t, x, y) {
                  const el = document.createElement("div");
                  el.className = "mrg-b";
                  el.style.background = "rgba(255,255,255,.55)";
                  el.textContent = MRG_ICON[t];
                  mrgSize(el, t);
                  f.appendChild(el);
                  s.b.push({ el, t, r: MRG_R[t], x, y, vx: 0, vy: 0, age: 0 });
               }
               function mrgStep(f, s, g, dt) {
                  const B = s.b,
                     add = [];
                  for (const b of B) {
                     b.vy += 900 * dt;
                     b.x += b.vx * dt;
                     b.y += b.vy * dt;
                     b.age += dt;
                     b.vx *= 0.998;
                     if (b.x < b.r) {
                        b.x = b.r;
                        b.vx = Math.abs(b.vx) * 0.3;
                     } else if (b.x > s.W - b.r) {
                        b.x = s.W - b.r;
                        b.vx = -Math.abs(b.vx) * 0.3;
                     }
                     if (b.y > s.H - b.r) {
                        b.y = s.H - b.r;
                        b.vy = -Math.abs(b.vy) * 0.2;
                        b.vx *= 0.98;
                     }
                  }
                  for (let i = 0; i < B.length; i++)
                     for (let j = i + 1; j < B.length; j++) {
                        const a = B[i],
                           c = B[j];
                        if (a.dead || c.dead) continue;
                        const dx = c.x - a.x,
                           dy = c.y - a.y,
                           d = Math.hypot(dx, dy) || 0.01,
                           m = a.r + c.r;
                        if (d >= m) continue;
                        if (a.t === c.t) {
                           a.dead = c.dead = true;
                           if (a.t < 5)
                              add.push({
                                 t: a.t + 1,
                                 x: (a.x + c.x) / 2,
                                 y: (a.y + c.y) / 2,
                              });
                           mgxScore(1, g.lastEv);
                           continue;
                        }
                        const nx = dx / d,
                           ny = dy / d,
                           p = (m - d) / 2;
                        a.x -= nx * p;
                        a.y -= ny * p;
                        c.x += nx * p;
                        c.y += ny * p;
                        const rv = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
                        if (rv < 0) {
                           const k = rv * 0.55;
                           a.vx += k * nx;
                           a.vy += k * ny;
                           c.vx -= k * nx;
                           c.vy -= k * ny;
                        }
                     }
                  s.b = B.filter((b) => !b.dead || (b.el.remove(), false));
                  add.forEach((m) => mrgMake(s, f, m.t, m.x, m.y));
               }
               function mrgStart() {
                  const f = document.getElementById("mrgField"),
                     pv = document.getElementById("mrgPrev");
                  f.querySelectorAll(".mrg-b").forEach((n) => n.remove());
                  mgxBegin("mrg", MRG_TIME);
                  const g = mgx;
                  const s = (g.mrg = {
                     W: f.clientWidth,
                     H: f.clientHeight,
                     b: [],
                     x: f.clientWidth / 2,
                     cd: 0,
                     over: 0,
                     nx: Math.floor(Math.random() * (MRG_MAX_DROP_TIER + 1)),
                     last: performance.now(),
                  });
                  const loop = (now) => {
                     if (mgx !== g || g.done) return;
                     const dt = Math.min(0.05, (now - s.last) / 1000);
                     s.last = now;
                     s.cd -= dt;
                     for (let k = 0; k < 3 && !g.done; k++)
                        mrgStep(f, s, g, dt / 3);
                     if (g.done) return;
                     const hot = s.b.some(
                        (b) =>
                           b.age > 1.5 && b.y - b.r < 56 && Math.abs(b.vy) < 40,
                     );
                     s.over = hot ? s.over + dt : 0;
                     if (s.over > 2) {
                        g.failMsg = "💥 Sọt đầy rồi!";
                        mgxFinish(false);
                        return;
                     }
                     for (const b of s.b)
                        b.el.style.transform = `translate(${b.x - b.r}px,${b.y - b.r}px)`;
                     pv.textContent = MRG_ICON[s.nx];
                     mrgSize(pv, s.nx);
                     pv.style.transform = `translate(${s.x - MRG_R[s.nx]}px,8px)`;
                     requestAnimationFrame(loop);
                  };
                  requestAnimationFrame(loop);
               }
               window.mrgMove = function (e) {
                  if (!mgx || mgx.done || mgx.p !== "mrg" || !mgx.mrg) return;
                  const s = mgx.mrg,
                     r = document
                        .getElementById("mrgField")
                        .getBoundingClientRect(),
                     R = MRG_R[s.nx];
                  s.x = Math.max(R, Math.min(s.W - R, e.clientX - r.left));
                  mgx.lastEv = e;
               };
               window.mrgDrop = function (e) {
                  if (!mgx || mgx.done || mgx.p !== "mrg" || !mgx.mrg) return;
                  const s = mgx.mrg;
                  mrgMove(e);
                  if (s.cd > 0) return;
                  mrgMake(
                     s,
                     document.getElementById("mrgField"),
                     s.nx,
                     s.x,
                     MRG_R[s.nx] + 6,
                  );
                  s.cd = MRG_COOLDOWN_MS / 1000;
                  s.nx = Math.floor(Math.random() * (MRG_MAX_DROP_TIER + 1));
               };

               // ---------- 🚜 MÁY KÉO VƯỢT CHƯỚNG NGẠI ----------
               function trcLane() {
                  document.getElementById("trcCar").style.left =
                     mgx.trc.lane * 33.333 + "%";
               }
               function trcRow(f, s, pr) {
                  const nb = Math.random() < 0.2 + 0.3 * pr ? 2 : 1;
                  memShuffle([0, 1, 2]).forEach((ln, k) => {
                     const bad = k < nb;
                     if (!bad && Math.random() > 0.65) return;
                     const el = document.createElement("div");
                     el.className = "trc-i";
                     el.textContent = bad
                        ? ["🪨", "🐄", "\u{1F573}\uFE0F"][
                             Math.floor(Math.random() * 3)
                          ]
                        : "🌾";
                     el.style.left = ln * 33.333 + "%";
                     el.style.transform = "translateY(-60px)";
                     f.appendChild(el);
                     s.items.push({ el, lane: ln, y: -40, bad });
                  });
               }
               function trcStart() {
                  const f = document.getElementById("trcField"),
                     hud = document.getElementById("trcLives");
                  f.querySelectorAll(".trc-i").forEach((n) => n.remove());
                  mgxBegin("trc", TRC_TIME);
                  const g = mgx;
                  const s = (g.trc = {
                     H: f.clientHeight,
                     lane: 1,
                     items: [],
                     next: 0,
                     lives: TRC_LIVES,
                     last: performance.now(),
                  });
                  trcLane();
                  hud.textContent = "\u2764\uFE0F".repeat(s.lives);
                  const loop = (now) => {
                     if (mgx !== g || g.done) return;
                     const dt = Math.min(0.05, (now - s.last) / 1000);
                     s.last = now;
                     const pr = mgxProgress(),
                        sp = mgxLerp(TRC_SPEED_START, TRC_SPEED_END, pr);
                     s.next -= sp * dt;
                     if (s.next <= 0) {
                        trcRow(f, s, pr);
                        s.next = TRC_ROW_GAP;
                     }
                     for (let i = s.items.length - 1; i >= 0; i--) {
                        const it = s.items[i];
                        it.y += sp * dt;
                        if (
                           it.lane === s.lane &&
                           it.y + 36 > s.H - 64 &&
                           it.y < s.H - 16
                        ) {
                           it.el.remove();
                           s.items.splice(i, 1);
                           if (it.bad) {
                              s.lives--;
                              hud.textContent = "\u2764\uFE0F".repeat(
                                 Math.max(0, s.lives),
                              );
                              showFloatingEffect(
                                 "💥 Va chạm!",
                                 "#e03131",
                                 g.lastEv,
                              );
                              if (navigator.vibrate) navigator.vibrate(100);
                              if (s.lives <= 0) {
                                 g.failMsg = "💥 Hỏng máy kéo rồi!";
                                 mgxFinish(false);
                                 return;
                              }
                           } else {
                              mgxScore(1, g.lastEv);
                              if (g.done) return;
                           }
                        } else if (it.y > s.H) {
                           it.el.remove();
                           s.items.splice(i, 1);
                        } else it.el.style.transform = `translateY(${it.y}px)`;
                     }
                     requestAnimationFrame(loop);
                  };
                  requestAnimationFrame(loop);
               }
               window.trcTap = function (e) {
                  if (!mgx || mgx.done || mgx.p !== "trc" || !mgx.trc) return;
                  const r = document
                        .getElementById("trcField")
                        .getBoundingClientRect(),
                     s = mgx.trc;
                  s.lane = Math.max(
                     0,
                     Math.min(
                        2,
                        s.lane + (e.clientX - r.left < r.width / 2 ? -1 : 1),
                     ),
                  );
                  mgx.lastEv = e;
                  trcLane();
               };

               // ---------- 💧 DẪN NƯỚC TƯỚI RUỘNG ----------
               const PIP_D = [
                  [0, -1, 1, 4],
                  [1, 0, 2, 8],
                  [0, 1, 4, 1],
                  [-1, 0, 8, 2],
               ]; // dx, dy, bit, bit đối diện (Bắc, Đông, Nam, Tây)
               const pipRot = (m) => ((m << 1) | (m >> 3)) & 15;
               function pipWet(s) {
                  const n = s.n,
                     w = new Set([0]),
                     q = [0];
                  while (q.length) {
                     const c = q.pop(),
                        x = c % n,
                        y = (c / n) | 0;
                     PIP_D.forEach(([dx, dy, b, o]) => {
                        const nx = x + dx,
                           ny = y + dy;
                        if (
                           !(s.m[c] & b) ||
                           nx < 0 ||
                           ny < 0 ||
                           nx >= n ||
                           ny >= n
                        )
                           return;
                        const k = ny * n + nx;
                        if (s.m[k] & o && !w.has(k)) {
                           w.add(k);
                           q.push(k);
                        }
                     });
                  }
                  return w;
               }
               function pipDraw() {
                  const s = mgx.pip,
                     w = pipWet(s),
                     el = document.getElementById("pipGrid");
                  el.style.gridTemplateColumns = `repeat(${s.n},1fr)`;
                  el.innerHTML = s.m
                     .map(
                        (m, i) =>
                           `<div class="pip-c${w.has(i) ? " wet" : ""}" onpointerdown="pipTap(${i},event)">${[0, 1, 2, 3].map((d) => (m & PIP_D[d][2] ? `<i class="a${d}"></i>` : "")).join("")}${i === 0 ? "<b>💧</b>" : ""}</div>`,
                     )
                     .join("");
               }
               function pipNew() {
                  const s = mgx.pip,
                     n = PIP_SIZES[Math.min(mgx.score, PIP_SIZES.length - 1)];
                  s.n = n;
                  s.m = Array(n * n).fill(0);
                  const seen = new Set([0]),
                     st = [0]; // tạo cây ống phủ kín bảng => luôn có lời giải
                  while (st.length) {
                     const c = st[st.length - 1],
                        x = c % n,
                        y = (c / n) | 0;
                     const nb = memShuffle([0, 1, 2, 3]).filter((d) => {
                        const nx = x + PIP_D[d][0],
                           ny = y + PIP_D[d][1];
                        return (
                           nx >= 0 &&
                           ny >= 0 &&
                           nx < n &&
                           ny < n &&
                           !seen.has(ny * n + nx)
                        );
                     });
                     if (!nb.length) {
                        st.pop();
                        continue;
                     }
                     const d = nb[0],
                        k = (y + PIP_D[d][1]) * n + x + PIP_D[d][0];
                     s.m[c] |= PIP_D[d][2];
                     s.m[k] |= PIP_D[d][3];
                     seen.add(k);
                     st.push(k);
                  }
                  do {
                     s.m = s.m.map((m) => {
                        for (let r = Math.floor(Math.random() * 4); r > 0; r--)
                           m = pipRot(m);
                        return m;
                     });
                  } while (pipWet(s).size === n * n);
                  s.lock = false;
                  pipDraw();
               }
               function pipStart() {
                  mgxBegin("pip", PIP_TIME);
                  mgx.pip = { n: 3, m: [], lock: true };
                  pipNew();
               }
               window.pipTap = function (i, e) {
                  if (
                     !mgx ||
                     mgx.done ||
                     mgx.p !== "pip" ||
                     !mgx.pip ||
                     mgx.pip.lock
                  )
                     return;
                  const s = mgx.pip;
                  s.m[i] = pipRot(s.m[i]);
                  pipDraw();
                  if (pipWet(s).size === s.n * s.n) {
                     s.lock = true;
                     showFloatingEffect("💧 Nước tới hết ruộng!", "#1c7ed6", e);
                     mgxScore(1, e);
                     if (!mgx.done) mgxLater(pipNew, 700);
                  }
               };

               // ---------- 🐦&#8205;&#11035; NÁ CAO SU ĐUỔI QUẠ ----------
               function slgSpawn(f, s, pr) {
                  const hen = Math.random() < SLG_HEN_CHANCE,
                     gold = !hen && Math.random() < SLG_GOLD_CHANCE;
                  const el = document.createElement("div");
                  el.className = "slg-i" + (gold ? " golden" : "");
                  el.textContent = hen ? "🐔" : "\u{1F426}\u200D\u2B1B";
                  f.appendChild(el);
                  const y = mgxRand(30, s.H - 130);
                  s.crows.push({
                     el,
                     x: s.W + 30,
                     y,
                     cy: y,
                     t: Math.random() * 6,
                     v:
                        mgxLerp(60, 130, pr) *
                        mgxRand(0.8, 1.3) *
                        (gold ? 1.5 : 1),
                     hen,
                     gold,
                  });
               }
               function slgStart() {
                  const f = document.getElementById("slgField"),
                     ammo = document.getElementById("slgAmmo");
                  f.querySelectorAll(".slg-i:not(#slgAmmo),.slg-dot").forEach(
                     (n) => n.remove(),
                  );
                  mgxBegin("slg", SLG_TIME);
                  const g = mgx,
                     H = f.clientHeight;
                  const s = (g.slg = {
                     W: f.clientWidth,
                     H,
                     A: { x: 48, y: H - 70 },
                     pull: null,
                     shots: [],
                     crows: [],
                     dots: [],
                     next: 500,
                     cd: 0,
                     last: performance.now(),
                  });
                  for (let i = 0; i < 8; i++) {
                     const d = document.createElement("div");
                     d.className = "slg-dot";
                     d.style.display = "none";
                     f.appendChild(d);
                     s.dots.push(d);
                  }
                  const loop = (now) => {
                     if (mgx !== g || g.done) return;
                     const dt = Math.min(0.05, (now - s.last) / 1000);
                     s.last = now;
                     s.cd -= dt;
                     const pr = mgxProgress();
                     s.next -= dt * 1000;
                     if (s.next <= 0) {
                        slgSpawn(f, s, pr);
                        s.next = mgxLerp(
                           SLG_SPAWN_START_MS,
                           SLG_SPAWN_END_MS,
                           pr,
                        );
                     }
                     const p = s.pull || s.A;
                     ammo.style.transform = `translate(${p.x - 17}px,${p.y - 17}px)`;
                     for (let i = s.crows.length - 1; i >= 0; i--) {
                        const c = s.crows[i];
                        c.x -= c.v * dt;
                        c.t += dt;
                        c.cy = c.y + Math.sin(c.t * 3) * 12;
                        if (c.x < -40) {
                           c.el.remove();
                           s.crows.splice(i, 1);
                           continue;
                        }
                        c.el.style.transform = `translate(${c.x - 17}px,${c.cy - 17}px)`;
                     }
                     for (let i = s.shots.length - 1; i >= 0; i--) {
                        const b = s.shots[i];
                        b.vy += 600 * dt;
                        b.x += b.vx * dt;
                        b.y += b.vy * dt;
                        let gone = b.x > s.W + 30 || b.x < -30 || b.y > s.H;
                        for (let j = s.crows.length - 1; j >= 0 && !gone; j--) {
                           const c = s.crows[j];
                           if (Math.hypot(c.x - b.x, c.cy - b.y) >= 28)
                              continue;
                           gone = true;
                           c.el.remove();
                           s.crows.splice(j, 1);
                           const pts = c.hen ? -2 : c.gold ? 3 : 1;
                           showFloatingEffect(
                              (pts > 0 ? "+" : "") +
                                 pts +
                                 (c.hen
                                    ? " 🐔 Đừng bắn gà mẹ!"
                                    : c.gold
                                      ? " 🌟 Quạ vàng!"
                                      : ""),
                              pts > 0 ? "#2f9e44" : "#e03131",
                              g.lastEv,
                           );
                           mgxScore(pts, g.lastEv);
                           if (g.done) return;
                        }
                        if (gone) {
                           b.el.remove();
                           s.shots.splice(i, 1);
                        } else
                           b.el.style.transform = `translate(${b.x - 17}px,${b.y - 17}px)`;
                     }
                     requestAnimationFrame(loop);
                  };
                  requestAnimationFrame(loop);
               }
               window.slgMove = function (e) {
                  if (
                     !mgx ||
                     mgx.done ||
                     mgx.p !== "slg" ||
                     !mgx.slg ||
                     !e.buttons
                  )
                     return;
                  if (e.type === "pointerdown") {
                     try {
                        e.currentTarget.setPointerCapture(e.pointerId);
                     } catch (_) {}
                  }
                  const s = mgx.slg,
                     r = document
                        .getElementById("slgField")
                        .getBoundingClientRect();
                  const dx = e.clientX - r.left - s.A.x,
                     dy = e.clientY - r.top - s.A.y;
                  const k = Math.min(1, 90 / (Math.hypot(dx, dy) || 1));
                  s.pull = { x: s.A.x + dx * k, y: s.A.y + dy * k };
                  mgx.lastEv = e;
                  const vx = (s.A.x - s.pull.x) * SLG_POWER,
                     vy = (s.A.y - s.pull.y) * SLG_POWER;
                  s.dots.forEach((d, i) => {
                     const t = (i + 1) * 0.09;
                     d.style.display = "block";
                     d.style.transform = `translate(${s.A.x + vx * t - 3}px,${s.A.y + vy * t + 300 * t * t - 3}px)`;
                  });
               };
               window.slgRelease = function () {
                  if (!mgx || mgx.done || mgx.p !== "slg" || !mgx.slg) return;
                  const s = mgx.slg;
                  s.dots.forEach((d) => (d.style.display = "none"));
                  if (!s.pull) return;
                  const vx = (s.A.x - s.pull.x) * SLG_POWER,
                     vy = (s.A.y - s.pull.y) * SLG_POWER;
                  if (Math.hypot(vx, vy) / SLG_POWER > 15 && s.cd <= 0) {
                     const el = document.createElement("div");
                     el.className = "slg-i";
                     el.textContent = "🍅";
                     document.getElementById("slgField").appendChild(el);
                     s.shots.push({ el, x: s.A.x, y: s.A.y, vx, vy });
                     s.cd = 0.3;
                  }
                  s.pull = null;
               };

               // ---------- 🔍 TÌM CHÚ GÀ LẠC ĐÀN ----------
               const ODD_PAIRS = [
                  [
                     ["🐔", "🐮"],
                     ["🍎", "🥕"],
                     ["🌽", "🍅"],
                     ["🐷", "🐸"],
                  ], // dễ
                  [
                     ["🐔", "🐓"],
                     ["🍇", "🫐"],
                     ["🥬", "🥦"],
                     ["🍊", "🍑"],
                  ], // vừa
                  [
                     ["🐣", "🐥"],
                     ["🍅", "🍎"],
                     ["🐑", "🐏"],
                     ["\u{1F336}\uFE0F", "🍓"],
                  ], // khó
               ];
               function oddLevel() {
                  const lv = mgx.score,
                     n = Math.min(7, 3 + Math.floor(lv / 2));
                  const ps = ODD_PAIRS[lv < 3 ? 0 : lv < 6 ? 1 : 2],
                     pr = ps[Math.floor(Math.random() * ps.length)];
                  const sw = Math.random() < 0.5,
                     base = pr[sw ? 1 : 0],
                     odd = pr[sw ? 0 : 1];
                  const o = (mgx.odd.o = Math.floor(Math.random() * n * n));
                  const gd = document.getElementById("oddGrid");
                  gd.style.gridTemplateColumns = `repeat(${n},minmax(0,1fr))`;
                  gd.innerHTML = Array.from(
                     { length: n * n },
                     (_, i) =>
                        `<button class="odd-c" style="font-size:${Math.round(((260 - 6 * (n - 1)) / n) * 0.7)}px" onpointerdown="oddTap(${i},event)">${i === o ? odd : base}</button>`,
                  ).join("");
               }
               function oddStart() {
                  mgxBegin("odd", ODD_TIME);
                  mgx.odd = {};
                  oddLevel();
               }
               window.oddTap = function (i, e) {
                  if (!mgx || mgx.done || mgx.p !== "odd" || !mgx.odd) return;
                  if (i === mgx.odd.o) {
                     mgxScore(1, e);
                     if (!mgx.done) oddLevel();
                  } else {
                     mgx.t0 -= ODD_PENALTY_S * 1000;
                     showFloatingEffect(
                        "-" + ODD_PENALTY_S + " giây &#9201;&#65039;",
                        "#e03131",
                        e,
                     );
                     if (navigator.vibrate) navigator.vibrate(80);
                  }
               };

               // ===== 4 MINIGAME MỚI: TỈA CÀNH / XẾP BAO RƠM / NƯỚNG BÁNH / VÒNG QUAY =====
               (function () {
                  const st = document.createElement("style");
                  st.textContent = `
.jf-field,.bs-field{position:relative;height:230px;border-radius:14px;overflow:hidden;touch-action:none;background:linear-gradient(#e8f7ff,#e6f9d8)}
.jf-f{position:absolute;bottom:-10px;font-size:34px;width:44px;height:44px;text-align:center;line-height:44px;animation:jfFly 1.7s ease-out forwards}
.jf-f.cut{animation:jfCut .28s ease-out forwards!important}
.jf-f.cut-bad{animation:jfCutBad .28s ease-out forwards!important;filter:grayscale(1) brightness(.6)}
@keyframes jfCut{0%{transform:scale(1) rotate(0);opacity:1}100%{transform:scale(1.7) rotate(40deg);opacity:0}}
@keyframes jfCutBad{0%{transform:scale(1);opacity:1}100%{transform:scale(.3) rotate(-30deg);opacity:0}}
@keyframes jfFly{0%{transform:translateY(0)}45%{transform:translateY(-190px)}100%{transform:translateY(20px)}}
.bs-b{position:absolute;height:22px;background:#e0b050;border:2px solid #b8862b;border-radius:5px;box-sizing:border-box}
.bk-bar{position:relative;height:34px;margin:30px 8px 16px;border-radius:17px;background:#ffd8d0;border:2px solid #e8a090;overflow:hidden}
.bk-zone{position:absolute;top:0;bottom:0;background:#69db7c;opacity:.85}
.bk-mark{position:absolute;top:-2px;bottom:-2px;width:5px;background:#333;border-radius:3px}
.wh-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}
.wh-slot{padding:14px 4px;text-align:center;border-radius:12px;background:#ebfbee;border:2px solid #b2e2bb;font-weight:800;font-size:13px}
.wh-slot.on{background:#ffe066;border-color:#fab005;transform:scale(1.06)}`;
                  document.head.appendChild(st);
               })();
               Object.assign(MGX_REWARD, { jf: 2, bs: 1, bk: 2 });
               Object.assign(MGX_TARGET, { jf: 50, bs: 14, bk: 20 });
               Object.assign(MGX_UNIT, {
                  jf: "trái",
                  bs: "tầng rơm",
                  bk: "mẻ bánh",
               });
               Object.assign(MGX_ICON, { jf: "🍎", bs: "🌾", bk: "🥖" });
               mgxBuildCard(
                  "jf",
                  "Vuốt ngón tay chém trái chín. Tránh sâu 🐛 (-2)!",
                  `<div class="jf-field" id="jfField" onpointermove="jfMove(event)"></div>`,
               );
               mgxBuildCard(
                  "bs",
                  "Bấm để thả bao rơm lên chồng. Phần thừa sẽ bị cắt!",
                  `<div class="bs-field" id="bsField" onpointerdown="bsDrop(event)"></div>`,
               );
               mgxBuildCard(
                  "bk",
                  "Bấm dừng khi vạch đen nằm trong vùng xanh. Trượt thì mất 1 mẻ!",
                  `<div onpointerdown="bkTap(event)" style="text-align:center;touch-action:manipulation"><div class="bk-bar"><div class="bk-zone" id="bkZone"></div><div class="bk-mark" id="bkMark"></div></div><div style="font-size:40px">🔥🥖🔥</div><button class="primary" style="margin-top:8px">Dừng lửa!</button></div>`,
               );
               // ---------- 🍎 TỈA CÀNH ----------
               function jfStart() {
                  document.getElementById("jfField").innerHTML = "";
                  mgxBegin("jf", 61);
                  const loop = () => {
                     jfSpawn();
                     mgxLater(loop, 480);
                  };
                  mgxLater(loop, 300);
               }
               function jfSpawn() {
                  const bad = Math.random() < 0.22,
                     d = document.createElement("div");
                  d.className = "jf-f";
                  d.textContent = bad
                     ? "🐛"
                     : ["🍎", "🍊", "🍐", "🍇"][Math.floor(Math.random() * 4)];
                  d.style.left = mgxRand(4, 84) + "%";
                  d.style.animationDuration = mgxRand(1.4, 2) + "s";
                  if (bad) d.dataset.bad = 1;
                  document.getElementById("jfField").appendChild(d);
                  setTimeout(() => d.remove(), 2200);
               }
               window.jfMove = function (e) {
                  if (!mgx || mgx.done || mgx.p !== "jf" || !e.buttons) return;
                  const el = document.elementFromPoint(e.clientX, e.clientY);
                  if (!el || !el.classList.contains("jf-f") || el.dataset.cut)
                     return;
                  el.dataset.cut = 1;
                  const bad = !!el.dataset.bad;
                  el.classList.add(bad ? "cut-bad" : "cut");
                  setTimeout(() => el.remove(), 280);
                  if (bad) showFloatingEffect("-2 điểm", "#e03131", e);
                  if (bad && navigator.vibrate) navigator.vibrate(60);
                  mgxScore(bad ? -2 : 1, e);
               };
               // ---------- 🌾 XẾP BAO RƠM ----------
               let bs = null;
               function bsStart() {
                  const f = document.getElementById("bsField");
                  f.innerHTML = "";
                  // Tự co giãn theo số tầng mục tiêu: sân cao hơn + bao rơm thấp lại để luôn vừa màn hình
                  const T = MGX_TARGET.bs;
                  const H = Math.min(440, Math.max(200, T * 16 + 44));
                  f.style.height = H + "px";
                  mgxBegin("bs", Math.max(10, T * 3));
                  bs = {
                     rows: [{ l: 25, w: 50 }],
                     x: 0,
                     dir: 1,
                     w: 50,
                     rh: Math.max(8, Math.min(16, Math.floor(H / (T + 2)))),
                     el: document.createElement("div"),
                  };
                  bsAdd(25, 50, 0);
                  bs.el.className = "bs-b";
                  bs.el.style.background = "#f1c96a";
                  f.appendChild(bs.el);
                  const loop = () => {
                     bs.x +=
                        bs.dir * Math.min(3.2, 0.9 + bs.rows.length * 0.12);
                     if (bs.x <= 0) {
                        bs.x = 0;
                        bs.dir = 1;
                     }
                     if (bs.x + bs.w >= 100) {
                        bs.x = 100 - bs.w;
                        bs.dir = -1;
                     }
                     bs.el.style.left = bs.x + "%";
                     bs.el.style.width = bs.w + "%";
                     bs.el.style.bottom = bs.rows.length * bs.rh + "px";
                     bs.el.style.height = bs.rh + "px";
                     mgxLater(loop, 16);
                  };
                  loop();
               }
               function bsAdd(l, w, row) {
                  const b = document.createElement("div");
                  b.className = "bs-b";
                  b.style.cssText = `left:${l}%;width:${w}%;bottom:${row * bs.rh}px;height:${bs.rh}px`;
                  document.getElementById("bsField").appendChild(b);
               }
               window.bsDrop = function (e) {
                  if (!mgx || mgx.done || mgx.p !== "bs" || !bs) return;
                  const last = bs.rows[bs.rows.length - 1];
                  const l = Math.max(bs.x, last.l),
                     r = Math.min(bs.x + bs.w, last.l + last.w),
                     ov = r - l;
                  if (ov <= 1) {
                     mgx.failMsg = "💥 Chồng rơm đổ rồi!";
                     mgxFinish(false);
                     return;
                  }
                  bsAdd(l, ov, bs.rows.length);
                  bs.rows.push({ l, w: ov });
                  bs.w = ov;
                  mgxScore(1, e);
               };
               // ---------- 🥖 NƯỚNG BÁNH ----------
               let bk = null;
               function bkZone() {
                  bk.c = mgxRand(bk.w / 2 + 2, 98 - bk.w / 2);
                  const z = document.getElementById("bkZone");
                  z.style.left = bk.c - bk.w / 2 + "%";
                  z.style.width = bk.w + "%";
               }
               function bkStart() {
                  mgxBegin("bk", 61);
                  bk = { pos: 0, dir: 1, w: 28, c: 50 };
                  bkZone();
                  const loop = () => {
                     bk.pos += bk.dir * 1.7;
                     if (bk.pos >= 100) {
                        bk.pos = 100;
                        bk.dir = -1;
                     }
                     if (bk.pos <= 0) {
                        bk.pos = 0;
                        bk.dir = 1;
                     }
                     document.getElementById("bkMark").style.left =
                        bk.pos + "%";
                     mgxLater(loop, 16);
                  };
                  loop();
               }
               window.bkTap = function (e) {
                  if (!mgx || mgx.done || mgx.p !== "bk" || !bk) return;
                  const ok = Math.abs(bk.pos - bk.c) <= bk.w / 2;
                  if (ok) bk.w = Math.max(10, bk.w - 3);
                  else showFloatingEffect("Cháy rồi! -1", "#e03131", e);
                  mgxScore(ok ? 1 : -1, e);
                  if (!mgx.done) bkZone();
               };
               Object.assign(MGX_STARTERS, {
                  jf: jfStart,
                  bs: bsStart,
                  bk: bkStart,
               });
               // ---------- 🎡 VÒNG QUAY HẠT GIỐNG (1 lần/ngày) ----------
               const whDay = () =>
                  new Date(nowMs() + 7 * 3600e3).toISOString().slice(0, 10);
               const whGold = (coef, min) => Math.max(min, Math.round(coef * mgBestSell())); // vàng vòng quay: hệ số x giá nông sản tốt nhất đã mở (không thấp hơn mức cũ 20/30/50)
               const whPrizes = () => [
                  { t: "🪙 +" + whGold(0.3, 20), g: whGold(0.3, 20) },
                  { t: "🪙 +" + whGold(0.5, 30), g: whGold(0.5, 30) },
                  { t: "🪙 +" + whGold(0.8, 50), g: whGold(0.8, 50) },
                  { t: CROPS[0].icon + " +3 hạt", inv: CROPS[0].id, q: 3 },
                  {
                     t: REMEDY_ITEMS[0].icon + " +5",
                     inv: REMEDY_ITEMS[0].id,
                     q: 5,
                  },
                  {
                     t: REMEDY_ITEMS[1].icon + " +5",
                     inv: REMEDY_ITEMS[1].id,
                     q: 5,
                  },
               ];
               let whBusy = false;
               (function () {
                  const d = document.createElement("div");
                  d.className = "card";
                  d.id = "mg_wheel";
                  d.style.display = "none";
                  d.innerHTML = `<div class="row-between"><button class="ghost" onclick="wheelClose()" style="padding:4px 10px">&#8592; Quay lại</button><b style="font-family:var(--display)">🎡 Vòng quay may mắn</b></div>
                     <div class="wh-grid" id="whGrid"></div>
                     <div style="text-align:center"><button class="gold" id="whBtn" onclick="wheelSpin(event)">Quay!</button><div id="whMsg" style="margin-top:10px;font-weight:700"></div></div>`;
                  document.getElementById("panel-minigame").appendChild(d);
               })();
               window.wheelOpen = function () {
                  document.getElementById("mgLauncher").style.display = "none";
                  document.getElementById("mg_wheel").style.display = "block";
                  document.getElementById("whGrid").innerHTML = whPrizes()
                     .map((p) => `<div class="wh-slot">${p.t}</div>`)
                     .join("");
                  const done = state.wheelDay === whDay();
                  document.getElementById("whBtn").disabled = done;
                  document.getElementById("whMsg").textContent = done
                     ? "Hôm nay bạn đã quay rồi, mai quay tiếp nhé!"
                     : "Bạn có 1 lượt quay miễn phí hôm nay.";
                  window.scrollTo({ top: 0, behavior: "smooth" });
               };
               window.wheelClose = function () {
                  if (whBusy) return;
                  document.getElementById("mg_wheel").style.display = "none";
                  document.getElementById("mgLauncher").style.display = "block";
               };
               window.wheelSpin = function (e) {
                  if (whBusy || state.wheelDay === whDay()) return;
                  whBusy = true;
                  document.getElementById("whBtn").disabled = true;
                  const prizes = whPrizes(),
                     win = Math.floor(Math.random() * prizes.length);
                  const slots = document.querySelectorAll("#whGrid .wh-slot");
                  const total = 18 + win;
                  let i = 0;
                  const iv = setInterval(() => {
                     slots.forEach((s, k) =>
                        s.classList.toggle("on", k === i % prizes.length),
                     );
                     if (i++ >= total) {
                        clearInterval(iv);
                        const p = prizes[win];
                        if (p.g) state.gold += p.g;
                        else
                           state.inventory[p.inv] =
                              (state.inventory[p.inv] || 0) + p.q;
                        state.wheelDay = whDay();
                        save();
                        renderAll();
                        showFloatingEffect("Trúng " + p.t, "#fb8c00", e);
                        document.getElementById("whMsg").textContent =
                           "🎉 Bạn trúng " + p.t + "! Mai quay tiếp nhé.";
                        whBusy = false;
                     }
                  }, 110);
               };

               // ===== 5 MINIGAME MỚI: TƯỚI THEO NHỊP / PHÂN LOẠI / ĐÀO KHO BÁU / ĐUA HEO / GIỮ VƯỜN =====
               (function () {
                  const st = document.createElement("style");
                  st.textContent = `
.wt-field,.gd-field{position:relative;height:220px;border-radius:14px;overflow:hidden;background:linear-gradient(#e8f7ff,#e6f9d8);touch-action:manipulation}
.wt-lane{position:absolute;top:0;bottom:0;width:33.33%;border-right:2px dashed #cde}
.wt-zone{position:absolute;left:0;right:0;bottom:0;height:50px;background:rgba(105,219,124,.28)}
.wt-d{position:absolute;font-size:26px;width:33.33%;text-align:center;animation:wtFall 1.6s linear forwards}
@keyframes wtFall{from{top:-30px}to{top:230px}}
.wt-btns{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:5px}
.wt-btns button,.sr-btns button{height:52px;font-size:15px;font-weight:800}
.sr-item{font-size:70px;text-align:center;padding:45px 0}
.sr-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.pg-lane{position:relative;height:42px;border-bottom:2px dashed #cde;background:#f4fbe9}
.pg-pig{position:absolute;top:4px;font-size:30px}
.pg-end{position:absolute;right:2px;top:6px;font-size:24px}
.gd-lane{position:absolute;left:0;right:0;height:25%;border-bottom:2px dashed #cde}
.gd-garden{position:absolute;left:0;top:0;bottom:0;width:8%;background:#a5d86a;z-index:1}
.gd-e{position:absolute;top:8px;font-size:26px;transition:left .05s linear}
.gd-g{position:absolute;left:14%;top:6px;font-size:30px}`;
                  document.head.appendChild(st);
               })();
               Object.assign(MGX_REWARD, { wtr: 2, srt: 2, pig: 1, gdn: 6 });
               Object.assign(MGX_TARGET, {
                  wtr: 70,
                  srt: 45,
                  pig: 145,
                  gdn: 35,
               });
               Object.assign(MGX_UNIT, {
                  wtr: "giọt nước",
                  srt: "món đúng",
                  pig: "bước chạy",
                  gdn: "kẻ địch bị hạ",
               });
               Object.assign(MGX_ICON, {
                  wtr: "💧",
                  srt: "🧺",
                  pig: "🐷",
                  gdn: "\uD83D\uDEE1\uFE0F",
               });
               mgxBuildCard(
                  "wtr",
                  "Giọt nước rơi vào vùng xanh thì bấm đúng vòi của hàng đó!",
                  `<div class="wt-field" id="wtField">${[0, 1, 2].map((i) => `<div class="wt-lane" style="left:${i * 33.33}%"></div>`).join("")}<div class="wt-zone"></div></div>
                   <div class="wt-btns">${[0, 1, 2].map((i) => `<button class="primary" onpointerdown="wtrTap(${i},event)">Vòi ${i + 1}</button>`).join("")}</div>`,
               );
               mgxBuildCard(
                  "srt",
                  "Món gì đây? Bấm đúng loại. Chọn sai bị trừ 1 điểm!",
                  `<div class="sr-item" id="srtItem"></div><div class="sr-btns"><button class="primary" onpointerdown="srtPick(true,event)">Trái cây</button><button class="gold" onpointerdown="srtPick(false,event)">Rau củ</button></div>`,
               );
               mgxBuildCard(
                  "pig",
                  "Bấm thật nhanh để heo của bạn (viền vàng) về đích trước 3 heo máy!",
                  `<div id="pigTrack"></div><button class="primary" style="width:100%;height:60px;margin-top:10px;font-size:18px" onpointerdown="pigTap(event)">Chạy nào!</button>`,
               );
               mgxBuildCard(
                  "gdn",
                  "Chọn cây rồi chạm ô cỏ để trồng. Chạm vào các vòng tròn vàng rơi xuống để nhặt nắng. Cản sâu, chuột và trùm heo rừng cuối cùng. Xe đỏ ở đầu hàng là cứu cánh cuối!",
                  `<div class="gv-bar"><div class="gv-sun" id="gdnSun">Nắng: 150</div>
                   <button class="gv-card gold" id="gvc0" onpointerdown="gdnSel(0)">&#127803; 50</button>
                   <button class="gv-card gold" id="gvc1" onpointerdown="gdnSel(1)">&#127805; 100</button>
                   <button class="gv-card gold" id="gvc2" onpointerdown="gdnSel(2)">&#127875; 50</button>
                   <button class="gv-card gold" id="gvc3" onpointerdown="gdnSel(3)">&#127813; 150</button></div>
                   <canvas id="gdnCv" width="360" height="230" style="width:100%;border-radius:12px;touch-action:none" onpointerdown="gdnTap(event)"></canvas>`,

				);
               // ---------- 💧 TƯỚI THEO NHỊP ----------
               function wtrStart() {
                  document
                     .getElementById("wtField")
                     .querySelectorAll(".wt-d")
                     .forEach((d) => d.remove());
                  mgxBegin("wtr", 61);
                  const loop = () => {
                     const d = document.createElement("div");
                     d.className = "wt-d";
                     d.dataset.lane = Math.floor(Math.random() * 3);
                     d.style.left = d.dataset.lane * 33.33 + "%";
                     d.textContent = "💧";
                     d.onanimationend = () => d.remove();
                     document.getElementById("wtField").appendChild(d);
                     mgxLater(loop, mgxRand(450, 800));
                  };
                  mgxLater(loop, 300);
               }
               window.wtrTap = function (lane, e) {
                  if (!mgx || mgx.done || mgx.p !== "wtr") return;
                  const fb = document
                     .getElementById("wtField")
                     .getBoundingClientRect().bottom;
                  const hit = [
                     ...document.querySelectorAll("#wtField .wt-d"),
                  ].find((d) => {
                     if (+d.dataset.lane !== lane) return false;
                     const dy = fb - d.getBoundingClientRect().bottom;
                     return dy >= -5 && dy <= 70;
                  });
                  if (hit) {
                     hit.remove();
                     mgxScore(1, e);
                  } else {
                     showFloatingEffect("Trượt! -1", "#e03131", e);
                     mgxScore(-1, e);
                  }
               };
               // ---------- 🧺 PHÂN LOẠI NÔNG SẢN ----------
               let srt = null;
               function srtNext() {
                  const fruit = Math.random() < 0.5;
                  const list = fruit
                     ? [
                          "🍎",
                          "🍌",
                          "🍇",
                          "🍓",
                          "🍉",
                          "🍑",
                          "🍒",
                          "🥝",
                          "🍍",
                          "🥑",
                       ]
                     : ["🥕", "🌽", "🥦", "🍆", "🥔", "🥒", "🧄", "🫘", "🫛"];
                  srt = { fruit };
                  document.getElementById("srtItem").textContent =
                     list[Math.floor(Math.random() * list.length)];
               }
               function srtStart() {
                  mgxBegin("srt", 61);
                  srtNext();
               }
               window.srtPick = function (isFruit, e) {
                  if (!mgx || mgx.done || mgx.p !== "srt" || !srt) return;
                  const ok = isFruit === srt.fruit;
                  if (!ok) showFloatingEffect("Sai rồi! -1", "#e03131", e);
                  srtNext();
                  mgxScore(ok ? 1 : -1, e);
               };
               // ---------- 🐷 ĐUA HEO ----------
               let pg = null;
               function pigDraw() {
                  const T = MGX_TARGET.pig;
                  pg.p.forEach((v, i) => {
                     document.getElementById("pgPig" + i).style.left =
                        (Math.min(v, T) / T) * 84 + "%";
                  });
               }
               function pigStart() {
                  mgxBegin("pig", 31);
                  pg = { p: [0, 0, 0, 0] };
                  document.getElementById("pigTrack").innerHTML = pg.p
                     .map(
                        (_, i) =>
                           `<div class="pg-lane"><div class="pg-pig" id="pgPig${i}" style="${i === 0 ? "outline:3px solid #fab005;border-radius:50%;" : "filter:hue-rotate(" + i * 70 + "deg)"}">🐷</div><div class="pg-end">🏁</div></div>`,
                     )
                     .join("");
                  const loop = () => {
                     for (let i = 1; i < 4; i++) pg.p[i] += mgxRand(0.35, 0.72);
                     pigDraw();
                     if (pg.p.slice(1).some((v) => v >= MGX_TARGET.pig)) {
                        mgx.failMsg = "Heo máy về nhất rồi!";
                        mgxFinish(false);
                        return;
                     }
                     mgxLater(loop, 100);
                  };
                  mgxLater(loop, 100);
               }
               window.pigTap = function (e) {
                  if (!mgx || mgx.done || mgx.p !== "pig" || !pg) return;
                  if (e && e.isPrimary === false) return;
                  const now = performance.now();
                  if (now - (pg.last || 0) < 130) return;
                  pg.last = now;
                  pg.p[0]++;
                  pigDraw();
                  mgxScore(1, e);
               };

              // ---------- 🛡️ GIỮ VƯỜN (kiểu Plants vs. Zombies, ~4 phút, có trùm) ----------
               const GV = { W: 360, H: 230, C: 45, RW: 46, COLS: 8, ROWS: 5 };
               const GV_PLANTS = [
                  { n: "sun", e: "\uD83C\uDF3B", c: 50, hp: 100, cd: 4 },   // hướng dương: sinh nắng
                  { n: "cor", e: "\uD83C\uDF3D", c: 100, hp: 100, cd: 4 },  // bắp: bắn hạt
                  { n: "wal", e: "\uD83C\uDF83", c: 50, hp: 500, cd: 10 },  // bí ngô: tường chắn
                  { n: "tom", e: "\uD83C\uDF45", c: 150, hp: 60, cd: 15 },  // cà chua: nổ diện rộng
               ];
               const GV_EN = {
                  w: { e: "\uD83D\uDC1B", hp: 130, sp: 0.14, dps: 35, sz: 30 },
                  m: { e: "\uD83D\uDC00", hp: 80, sp: 0.30, dps: 25, sz: 28 },
                  a: { e: "\uD83D\uDC1B", hp: 360, sp: 0.14, dps: 35, sz: 34 },   // sâu giáp
                  b: { e: "\uD83D\uDC17", hp: 1800, sp: 0.16, dps: 150, sz: 54 },  // TRÙM
               };
               let gv = null;
               function gdnSchedule() {
                  const s = [], R = () => Math.floor(Math.random() * 5);
                  for (let t = 18; t < 80; t += 9) s.push([t, "w", R()]);
                  for (let t = 80; t < 150; t += 6) { s.push([t, "w", R()]); if ((t - 80) % 12 === 0) s.push([t + 2, "m", R()]); }
                  for (let i = 0; i < 8; i++) s.push([155 + i * 0.7, i % 3 === 0 ? "m" : "w", i % 5]); // đợt tấn công lớn
                  for (let t = 168; t < 200; t += 7) s.push([t, "a", R()]);
                  s.push([205, "b", 2]);
                  for (let i = 0; i < 4; i++) s.push([208 + i * 4, "w", R()]);
                  const K = 0.55; // 0.55 ≈ 2,5–3 phút; 0.45 ≈ 2 phút; 0.65 ≈ 3,3 phút
				  return s.map(([t, k, r]) => [t * K, k, r]).sort((a, b) => a[0] - b[0]);
               }
               function gdnStart() {
                  const sch = gdnSchedule();
                  gv = { t: 0, last: performance.now(), sun: 150, sel: -1, cd: [0, 0, 0, 0], pl: [], en: [], bl: [], suns: [], mw: [], mower: [1, 1, 1, 1, 1], sch, si: 0, skyT: 6, msg: "", msgT: 0 };
                  MGX_TARGET.gdn = sch.length;
                  mgxBegin("gdn", 200);
                  const loop = () => { gdnStep(); mgxLater(loop, 33); };
                  loop();
               }
               window.gdnSel = function (i) { if (gv) gv.sel = gv.sel === i ? -1 : i; };
               window.gdnTap = function (e) {
                  if (!gv || !mgx || mgx.p !== "gdn" || mgx.done) return;
                  const r = document.getElementById("gdnCv").getBoundingClientRect();
                  const x = (e.clientX - r.left) * GV.W / r.width, y = (e.clientY - r.top) * GV.H / r.height;
                  const si = gv.suns.findIndex((s) => Math.hypot(s.x - x, s.y - y) < 28);
                  if (si >= 0) { gv.sun += 25; gv.suns.splice(si, 1); return; }
                  const c = Math.floor(x / GV.C), rw = Math.floor(y / GV.RW);
                  if (gv.sel < 0 || c < 0 || c >= GV.COLS || rw < 0 || rw >= GV.ROWS) return;
                  const P = GV_PLANTS[gv.sel];
                  if (gv.cd[gv.sel] > 0 || gv.sun < P.c || gv.pl.some((p) => p.c === c && p.r === rw)) return;
                  gv.sun -= P.c; gv.cd[gv.sel] = P.cd;
                  gv.pl.push({ n: P.n, e: P.e, c, r: rw, cx: c * GV.C + GV.C / 2, cy: rw * GV.RW + GV.RW / 2, hp: P.hp, max: P.hp, t: 0 });
               };
               function gdnStep() {
                  const { W, H, C, RW } = GV;
                  const now = performance.now(), dt = Math.min(0.1, (now - gv.last) / 1000);
                  gv.last = now; gv.t += dt;
                  if (gv.msgT > 0 && (gv.msgT -= dt) <= 0) gv.msg = "";
                  for (let i = 0; i < 4; i++) gv.cd[i] = Math.max(0, gv.cd[i] - dt);
                  // sinh kẻ địch theo kịch bản
                  while (gv.si < gv.sch.length && gv.sch[gv.si][0] <= gv.t) {
                     const [, k, r] = gv.sch[gv.si++], d = GV_EN[k];
                     gv.en.push({ k, r, x: GV.COLS * C + 10, hp: d.hp, max: d.hp });
                     if (k === "b") { gv.msg = "TRÙM HEO RỪNG XUẤT HIỆN!"; gv.msgT = 4; }
                  }
                  if (gv.t > 150 * 0.55 && gv.t < 150 * 0.55 + 1) { gv.msg = "ĐỢT TẤN CÔNG LỚN!"; gv.msgT = 4; }
                  // nắng rơi từ trời
                  if ((gv.skyT -= dt) <= 0) { gv.skyT = 8; gv.suns.push({ x: 20 + Math.random() * (W - 40), y: -10, ty: 40 + Math.random() * (H - 80), age: 0 }); }
                  for (const s of gv.suns) { if (s.y < s.ty) s.y = Math.min(s.ty, s.y + 45 * dt); else s.age += dt; }
                  gv.suns = gv.suns.filter((s) => s.age < 12);
                  // cây trồng
                  for (const p of gv.pl) {
                     p.t += dt;
                     if (p.n === "sun" && p.t >= 7) { p.t = 0; gv.suns.push({ x: p.cx, y: p.cy - 8, ty: p.cy + 6, age: 0 }); }
                     else if (p.n === "cor" && p.t >= 1.4 && gv.en.some((e) => e.r === p.r && e.x > p.cx)) { p.t = 0; gv.bl.push({ x: p.cx + 12, r: p.r }); }
                     else if (p.n === "tom" && p.t >= 0.8) {
                        for (const e of gv.en) if (Math.abs(e.x - p.cx) <= 75 && Math.abs(e.r - p.r) <= 1) e.hp -= 400;
                        p.hp = 0; gv.boom = { x: p.cx, y: p.cy, t: 0.25 };
                     }
                  }
                  // hạt bắp
                  for (const b of gv.bl) {
                     b.x += 230 * dt;
                     const e = gv.en.find((q) => q.r === b.r && Math.abs(q.x - b.x) < 16);
                     if (e) { e.hp -= 20; b.x = 9999; }
                  }
                  gv.bl = gv.bl.filter((b) => b.x < W + 10);
                  // xe cắt cỏ
                  for (const m of gv.mw) {
                     m.x += 300 * dt;
                     for (const e of gv.en) if (e.r === m.r && e.x < m.x + 20) e.hp -= e.k === "b" ? 700 : 9999;
                  }
                  gv.mw = gv.mw.filter((m) => m.x < W + 30);
                  // kẻ địch
                  for (const e of gv.en) {
                     const d = GV_EN[e.k];
                     const pl = gv.pl.find((p) => p.r === e.r && p.hp > 0 && e.x - p.cx < 26 && e.x - p.cx > -8);
                     if (pl) pl.hp -= d.dps * dt; else e.x -= d.sp * C * dt;
                     if (e.x < 2 && e.hp > 0) {
                        if (gv.mower[e.r]) { gv.mower[e.r] = 0; gv.mw.push({ r: e.r, x: 0 }); }
                        else if (!gv.mw.some((m) => m.r === e.r)) { mgx.failMsg = "Sâu đã phá nhà bạn rồi!"; mgxFinish(false); return; }
                     }
                  }
                  gv.pl = gv.pl.filter((p) => p.hp > 0);
                  const dead = gv.en.filter((e) => e.hp <= 0);
                  gv.en = gv.en.filter((e) => e.hp > 0);
                  for (let i = 0; i < dead.length; i++) { mgxScore(1, null); if (mgx.done) return; }
                  // giao diện thẻ cây
                  document.getElementById("gdnSun").textContent = "Nắng: " + Math.floor(gv.sun);
                  GV_PLANTS.forEach((P, i) => {
                     const b = document.getElementById("gvc" + i);
                     b.disabled = gv.cd[i] > 0 || gv.sun < P.c;
                     b.style.outline = gv.sel === i ? "3px solid #fab005" : "none";
                  });
                  // vẽ
                  const cv = document.getElementById("gdnCv");
                  if (!cv) return;
                  const c = cv.getContext("2d");
                  for (let r = 0; r < GV.ROWS; r++) for (let q = 0; q < GV.COLS; q++) { c.fillStyle = (r + q) % 2 ? "#8fd16a" : "#7bc257"; c.fillRect(q * C, r * RW, C, RW); }
                  for (let r = 0; r < GV.ROWS; r++) if (gv.mower[r]) { c.fillStyle = "#e03131"; c.fillRect(2, r * RW + 16, 16, 14); }
                  for (const m of gv.mw) { c.fillStyle = "#e03131"; c.fillRect(m.x, m.r * RW + 16, 16, 14); }
                  c.textAlign = "center"; c.font = "30px serif";
                  const bar = (x, y, w, f, col) => { c.fillStyle = "#0004"; c.fillRect(x - w / 2, y, w, 4); c.fillStyle = col; c.fillRect(x - w / 2, y, w * Math.max(0, f), 4); };
                  for (const p of gv.pl) { c.fillText(p.e, p.cx, p.cy + 10); if (p.hp < p.max) bar(p.cx, p.cy + 16, 28, p.hp / p.max, "#40c057"); }
                  c.fillStyle = "#ffd43b";
                  for (const b of gv.bl) { c.beginPath(); c.arc(b.x, b.r * RW + RW / 2 - 4, 4, 0, 7); c.fill(); }
                  for (const e of gv.en) {
                     const d = GV_EN[e.k], y = e.r * RW + RW / 2;
                     c.font = d.sz + "px serif"; c.fillText(d.e, e.x, y + d.sz / 3);
                     if (e.k === "a") { c.strokeStyle = "#868e96"; c.lineWidth = 3; c.beginPath(); c.arc(e.x, y, 17, Math.PI, 0); c.stroke(); }
                     if (e.hp < e.max) bar(e.x, y - d.sz / 2 - 6, e.k === "b" ? 50 : 26, e.hp / e.max, "#fa5252");
                  }
                  if (gv.boom && (gv.boom.t -= dt) > 0) { c.fillStyle = "rgba(255,120,0,.45)"; c.beginPath(); c.arc(gv.boom.x, gv.boom.y, 70, 0, 7); c.fill(); }
                  for (const s of gv.suns) { c.fillStyle = "#fcc419"; c.beginPath(); c.arc(s.x, s.y, 13, 0, 7); c.fill(); c.strokeStyle = "#f59f00"; c.lineWidth = 3; c.stroke(); }
                  if (gv.msg) { c.font = "bold 20px sans-serif"; c.fillStyle = "#c92a2a"; c.fillText(gv.msg, W / 2, 28); }
               }
               Object.assign(MGX_STARTERS, {
                  wtr: wtrStart,
                  srt: srtStart,
                  pig: pigStart,
                  gdn: gdnStart,
               });

               // ===== 3 MINIGAME MỚI: THU HOẠCH LIỀU / GÁNH NƯỚC THĂNG BẰNG / CHỐT GIỜ GÀ GÁY =====
               (function () {
                  const st = document.createElement("style");
                  st.textContent = `
.gv-bar{display:grid;grid-template-columns:auto repeat(4,1fr);gap:6px;margin-bottom:8px;align-items:center}
.gv-sun{font-weight:800;background:#fff3bf;border:2px solid #fcc419;border-radius:10px;padding:8px 6px;font-size:13px}
.gv-card{height:44px;font-weight:800;font-size:13px;padding:0}
.gv-card:disabled{opacity:.45}
.lk-big{font-size:46px;text-align:center;padding:6px 0;min-height:64px}
.lk-riskbar{height:16px;border-radius:8px;background:#e9ecef;overflow:hidden;margin:6px 0}
.lk-riskfill{height:100%;width:0;background:linear-gradient(90deg,#69db7c,#fcc419,#fa5252);transition:width .15s}
.lk-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
.lk-btns button{height:56px;font-size:16px;font-weight:800}`;
                  document.head.appendChild(st);
               })();
               Object.assign(MGX_REWARD, { lck: 2, ang: 1 });
               Object.assign(MGX_TARGET, { lck: 30, ang: 30 });
               Object.assign(MGX_UNIT, { lck: "củ đã cất kho", ang: "khối bị phá" });
               Object.assign(MGX_ICON, { lck: "\uD83D\uDCB0", ang: "\uD83C\uDFAF" });
               mgxBuildCard("lck", "Hái thêm để giỏ đầy hơn, nhưng càng hái càng dễ dính sâu và MẤT HẾT giỏ! Nhớ cất vào kho đúng lúc.",
                  `<div class="lk-big" id="lckBig"></div><div id="lckTxt" style="text-align:center;font-weight:800"></div><div class="lk-riskbar"><div class="lk-riskfill" id="lckRisk"></div></div>
                   <div class="lk-btns"><button class="gold" onpointerdown="lckPick(event)">Hái thêm</button><button class="primary" onpointerdown="lckBank(event)">Cất vào kho</button></div>`);
                              mgxBuildCard("ang", "Kéo ngược trái cây ở ná cao su rồi thả để bắn. Thùng gỗ vỡ dễ, tường đá cần trúng nhiều lần. Phá hết trong 30 giây, chỉ có 9 trái!",
                  `<canvas id="angCv" width="340" height="260" style="width:100%;border-radius:14px;touch-action:none;background:linear-gradient(#bfe9ff,#e6f9d8)" onpointerdown="angDown(event)" onpointermove="angMove(event)" onpointerup="angUp(event)" onpointercancel="angUp(event)"></canvas>`);
               // ---------- 💰 THU HOẠCH LIỀU (push your luck) ----------
               let lk = null;
               function lckDraw() {
				   document.getElementById("lckBig").textContent = lk.sack ? "\uD83C\uDF3D".repeat(Math.min(lk.sack, 8)) + (lk.sack > 8 ? "+" : "") : "\uD83E\uDDFA";
				   document.getElementById("lckTxt").textContent = `Giỏ: ${lk.sack} củ  |  Nguy cơ sâu: ${Math.round(lk.risk * 100)}%  |  Lượt cất kho còn: ${lk.banks}`;
				   document.getElementById("lckRisk").style.width = lk.risk * 100 + "%";
				}
				function lckStart() { mgxBegin("lck", 41); lk = { sack: 0, risk: 0.1, banks: 8 }; lckDraw(); }
				window.lckPick = function (e) {
				   if (!mgx || mgx.done || mgx.p !== "lck" || !lk) return;
				   if (Math.random() < lk.risk) {
					  showFloatingEffect("Dính sâu! Mất " + lk.sack + " củ", "#e03131", e);
					  if (navigator.vibrate) navigator.vibrate(120);
					  lk.sack = 0; lk.risk = 0.1;
				   } else {
					  lk.sack++;
					  lk.risk = Math.min(0.85, lk.risk + 0.09);
				   }
				   lckDraw();
				};
				window.lckBank = function (e) {
				   if (!mgx || mgx.done || mgx.p !== "lck" || !lk || !lk.sack) return;
				   const n = lk.sack;
				   lk.sack = 0; lk.risk = 0.1; lk.banks--;
				   lckDraw();
				   mgxScore(n, e);
				   if (mgx && !mgx.done && lk.banks <= 0) { mgx.failMsg = "Hết lượt cất kho rồi!"; mgxFinish(false); }
				};
               // ---------- 🎯 BẮN TRÁI CÂY PHÁ THÙNG (kiểu Angry Birds, 60 giây) ----------
               const ANG = { W: 340, H: 260, G: 232, S: 28, AX: 62, AY: 186, MAXP: 55, R: 9 };
               const ANG_FRUITS = ["\uD83C\uDF4E", "\uD83C\uDF4A", "\uD83C\uDF49", "\uD83C\uDF47"];
               const ANG_LAYOUTS = [["scc", "ssc", "cc", "sc"], ["cccc", "ss", "csc", "c"], ["ss", "ccc", "sc", "ccs"]]; // c = thùng gỗ, s = tường đá (dưới lên trên)
               let an = null;
               function angStart() {
                  const lay = ANG_LAYOUTS[Math.floor(Math.random() * ANG_LAYOUTS.length)];
                  an = { blocks: [], ammo: 9, shot: null, drag: null, fruit: 0, failing: false };
                  lay.forEach((col, ci) => col.split("").forEach((ch, ri) =>
                     an.blocks.push({ x: 212 + ci * ANG.S, y: ANG.G - (ri + 1) * ANG.S, s: ch === "s", hp: ch === "s" ? 3 : 1 })));
                  MGX_TARGET.ang = an.blocks.length;
                  mgxBegin("ang", 32);
                  const loop = () => { angStep(); mgxLater(loop, 16); };
                  loop();
               }
               function angClamp() {
                  const d = an.drag, dx = d.x - ANG.AX, dy = d.y - ANG.AY, L = Math.hypot(dx, dy);
                  if (L > ANG.MAXP) { d.x = ANG.AX + dx / L * ANG.MAXP; d.y = ANG.AY + dy / L * ANG.MAXP; }
               }
               function angPt(e) {
                  const r = document.getElementById("angCv").getBoundingClientRect();
                  return { x: (e.clientX - r.left) * ANG.W / r.width, y: (e.clientY - r.top) * ANG.H / r.height };
               }
               window.angDown = function (e) {
                  if (!mgx || mgx.p !== "ang" || mgx.done || !an || an.shot || an.ammo <= 0) return;
                  const p = angPt(e);
                  if (Math.hypot(p.x - ANG.AX, p.y - ANG.AY) > 60) return;
                  an.drag = p; angClamp();
                  try { e.target.setPointerCapture(e.pointerId); } catch (_) {}
               };
               window.angMove = function (e) { if (an && an.drag) { an.drag = angPt(e); angClamp(); } };
               window.angUp = function () {
                  if (!an || !an.drag) return;
                  const d = an.drag; an.drag = null;
                  const vx = (ANG.AX - d.x) * 0.2, vy = (ANG.AY - d.y) * 0.2;
                  if (Math.hypot(vx, vy) < 2) return;
                  an.shot = { x: d.x, y: d.y, vx, vy, t: 0, f: an.fruit };
                  an.ammo--; an.fruit = (an.fruit + 1) % ANG_FRUITS.length;
               };
               function angStep() {
                  const { G, S, R, W, H, AX, AY } = ANG;
                  // thùng/tường rơi xuống khi bên dưới bị phá
                  for (const b of an.blocks) {
                     let f = G;
                     for (const o of an.blocks) if (o !== b && o.x === b.x && o.y > b.y && o.y < f) f = o.y;
                     if (b.y + S < f) b.y = Math.min(b.y + 4, f - S);
                  }
                  const s = an.shot;
                  if (s) {
                     s.t++;
                     for (let k = 0; k < 2 && an.shot; k++) {
                        s.vy += 0.15; s.x += s.vx / 2; s.y += s.vy / 2;
                        if (s.y > G - R) { s.y = G - R; s.vy *= -0.4; s.vx *= 0.7; }
                        for (const b of [...an.blocks]) {
                           const cx = Math.max(b.x, Math.min(s.x, b.x + S)), cy = Math.max(b.y, Math.min(s.y, b.y + S));
                           if ((s.x - cx) ** 2 + (s.y - cy) ** 2 >= R * R) continue;
                           const sp = Math.hypot(s.vx, s.vy);
                           if (sp >= (b.s ? 5 : 2.5)) b.hp--;
                           if (b.hp <= 0) {
                              an.blocks.splice(an.blocks.indexOf(b), 1);
                              s.vx *= 0.8; s.vy *= 0.8;
                              mgxScore(1, null);
                              if (mgx.done) return;
                           } else {
                              if (Math.abs(s.x - cx) >= Math.abs(s.y - cy)) { s.x = s.x < b.x + S / 2 ? b.x - R : b.x + S + R; s.vx *= -0.35; s.vy *= 0.6; }
                              else { s.y = s.y < b.y + S / 2 ? b.y - R : b.y + S + R; s.vy *= -0.3; s.vx *= 0.6; }
                           }
                        }
                     }
                     if (an.shot && Math.abs(s.vx) < 0.5 && s.y >= G - R - 1) s.stop = (s.stop || 0) + 1;
                     if (an.shot && (s.stop > 20 || s.t > 300 || s.x > W + 30 || s.x < -30)) an.shot = null;
                  }
                  if (!an.shot && an.ammo <= 0 && !an.failing) {
                     an.failing = true;
                     mgxLater(() => { if (!mgx.done) { mgx.failMsg = "Hết trái cây rồi!"; mgxFinish(false); } }, 1500);
                  }
                  // ---- vẽ ----
                  const cv = document.getElementById("angCv");
                  if (!cv) return;
                  const c = cv.getContext("2d");
                  c.clearRect(0, 0, W, H);
                  c.fillStyle = "#7bb661"; c.fillRect(0, G, W, H - G);
                  for (const b of an.blocks) {
                     c.fillStyle = b.s ? "#9aa0a6" : "#d9a15a"; c.fillRect(b.x, b.y, S, S);
                     c.strokeStyle = b.s ? "#5f6368" : "#8d5f3b"; c.lineWidth = 2; c.strokeRect(b.x + 1, b.y + 1, S - 2, S - 2);
                     c.beginPath();
                     if (!b.s) { c.moveTo(b.x + 3, b.y + 3); c.lineTo(b.x + S - 3, b.y + S - 3); c.moveTo(b.x + S - 3, b.y + 3); c.lineTo(b.x + 3, b.y + S - 3); }
                     else for (let i = 0; i < 3 - b.hp; i++) { c.moveTo(b.x + 6 + i * 6, b.y + 4); c.lineTo(b.x + 12 + i * 6, b.y + S - 5); }
                     c.stroke();
                  }
                  c.strokeStyle = "#6b4f2e"; c.lineWidth = 6; c.beginPath();
                  c.moveTo(AX, G); c.lineTo(AX, AY + 14); c.moveTo(AX - 12, AY); c.lineTo(AX, AY + 14); c.lineTo(AX + 12, AY); c.stroke();
                  const d = an.drag;
                  if (d) {
                     c.strokeStyle = "#5d3a1a"; c.lineWidth = 3; c.beginPath();
                     c.moveTo(AX - 12, AY); c.lineTo(d.x, d.y); c.lineTo(AX + 12, AY); c.stroke();
                     let x = d.x, y = d.y, vx = (AX - d.x) * 0.2, vy = (AY - d.y) * 0.2;
                     c.fillStyle = "rgba(60,60,60,.55)";
                     for (let i = 0; i < 30; i++) { x += vx; y += vy; vy += 0.3; if (i % 2 === 0) { c.beginPath(); c.arc(x, y, 2.5, 0, 7); c.fill(); } }
                  }
                  c.font = "26px serif"; c.textAlign = "center";
                  if (s && an.shot) c.fillText(ANG_FRUITS[s.f], s.x, s.y + 9);
                  else if (an.ammo > 0) c.fillText(ANG_FRUITS[an.fruit], d ? d.x : AX, (d ? d.y : AY) + 9);
                  c.font = "bold 14px sans-serif"; c.textAlign = "left"; c.fillStyle = "#333";
                  c.fillText("Trái cây còn: " + an.ammo, 8, 20);
               }
               Object.assign(MGX_STARTERS, { lck: lckStart, ang: angStart });

               // ===== 🪙 GIỚI HẠN VÀNG CO-OP MỖI NGÀY (dùng chung cho Bomberman + Balloon Fight + Máy kéo; chế độ 1 người cũng tính) =====
               // Mỗi người chơi chỉ nhận tối đa [CAP] vàng/ngày từ MỖI trò co-op (cap chỉnh ở BM_DAILY_GOLD_CAP / BF_DAILY_GOLD_CAP).
               // Reset lúc 00h00 giờ Việt Nam. Số vàng đã nhận lưu trong state.coopDaily => đồng bộ lên mây cùng save, không đổi được bằng cách chỉnh giờ máy.
               const COOP_TZ_OFFSET_HOURS = 7; // UTC+7 (Việt Nam)
               function coopDayKey() {
                  return new Date(nowMs() + COOP_TZ_OFFSET_HOURS * 3600000).toISOString().slice(0, 10);
               }
               function coopDailyInfo(game, cap) {
                  if (!state.coopDaily || typeof state.coopDaily !== "object") state.coopDaily = {};
                  const k = coopDayKey();
                  if (state.coopDaily.day !== k) state.coopDaily = { day: k }; // sang ngày mới => reset
                  const used = Math.max(0, Math.floor(+state.coopDaily[game] || 0));
                  return { used, cap, left: Math.max(0, cap - used) };
               }
               function coopGrantGold(game, amount, cap) {
                  const info = coopDailyInfo(game, cap);
                  const give = Math.max(0, Math.min(Math.floor(amount) || 0, info.left));
                  if (give > 0) { state.coopDaily[game] = info.used + give; state.gold += give; }
                  return { given: give, wanted: Math.floor(amount) || 0, used: info.used + give, cap, capped: give < amount };
               }
               function coopDailyLine(info) {
                  const full = info.left <= 0;
                  return `<div style="text-align:center;font-size:13px;margin:6px 0;${full ? "color:#c62828" : ""}">🪙 Vàng hôm nay: <b>${info.used}/${info.cap}</b> (reset lúc 00h00)${full ? "<br>Bạn đã đạt giới hạn - vẫn chơi được nhưng sẽ không nhận thêm vàng." : ""}</div>`;
               }
               function coopRewardNote(gr) {
                  if (gr.given <= 0) return ` Hôm nay bạn đã đạt giới hạn <b>${gr.cap} 🪙</b> của trò này nên không nhận thêm vàng.`;
                  return ` Bạn nhận <b>+${gr.given} 🪙</b>` + (gr.capped ? ` (đã chạm giới hạn ${gr.cap}/ngày, thưởng gốc ${gr.wanted})` : ` (hôm nay ${gr.used}/${gr.cap})`);
               }

               // ===== 🪙 GIỚI HẠN VÀNG MỖI NGÀY CHO CÁC MINIGAME CÒN LẠI + 🖥️ TOÀN MÀN HÌNH =====
               // Áp dụng cho: Thử tài trí nhớ, Phục vụ khách hàng, Xếp hình, toàn bộ game kiểu "mgx" (Bắt sâu, Câu cá, Đập chuột chũi, Gom trứng...),
               // Vòng quay (đã giới hạn 1 lượt/ngày nên không cần cap vàng, nhưng vẫn mở toàn màn hình).
               // Bomberman / Balloon Fight / Bắn Xe Tăng / Bầu Cua / Vé số đã có cap + toàn màn hình riêng nên KHÔNG đụng tới.
               // Mỗi trò đếm riêng trong state.coopDaily["mg_<mã trò>"], reset 00h00 giờ Việt Nam, đồng bộ mây cùng save.
               // ===== ⚖️ CÂN BẰNG THƯỞNG MINIGAME THEO CẤP (chỉnh số ở đây) =====
               // Áp dụng cho: toàn bộ trò "mgx" (Gộp nông sản, Đua heo, Giữ vườn...), Thử tài trí nhớ / Phục vụ khách / Xếp hình,
               // Nông Dân Ăn Nấm, Đặt Bom, Cuộc Chiến Bong Bóng, Bắn Xe Tăng, Rắn Săn Mồi, Ao Cá và vàng của Vòng quay.
               // KHÔNG đụng: Bầu Cua, Quay 777, Vé số, Gắp Nông Sản, Bắn Cá (trò cược), Đẩy Xu + Gà Bảo Vệ Vườn (thẻ bài), Đào Vàng, Bếp Nông Trại.
               // 1 "đơn vị thưởng" (vàng) = MG_UNIT_COEF x giá bán nông sản ĐẮT NHẤT đã mở khoá theo cấp (tối thiểu 1 vàng).
               const MG_UNIT_COEF = 0.02; // 0.02 => cấp 1 ~1 vàng/đơn vị, cấp 20 ~11, cấp 40 ~26, cấp 60 ~50
               const MG_SEC_PER_UNIT = 30; // Casual: cứ ~30 giây thời lượng ván = 1 đơn vị thưởng (ván 60s = 2, ván 30s = 1, ván 200s = 7)
               const MG_DIFF = {}; // Hệ số độ khó riêng từng trò mgx, ví dụ { odd: 1.5, pig: 0.8 }. Mặc định 1 (chưa chỉnh trò nào)
               // Trần theo mục tiêu: thu nhập nông trại tham chiếu / ngày = số ô đất x giá nông sản tốt nhất x MG_FARM_CYCLES (số lứa thu hoạch / ô / ngày)
               const MG_FARM_CYCLES = 8;
               const MG_CAP_SHARE_GAME = 0.10; // Mỗi trò tối đa 10% thu nhập nông trại tham chiếu / ngày
               const MG_CAP_SHARE_TOTAL = 0.25; // TẤT CẢ trò được cân bằng cộng lại tối đa 25% (muốn 20-30% thì sửa số này)
               const MG_CAP_FLOOR_GAME = 200; // Trần tối thiểu mỗi trò (để người cấp thấp vẫn chơi thoải mái)
               const MG_CAP_FLOOR_TOTAL = 500; // Trần tối thiểu tổng
               function mgBestSell() {
                  let b = 1;
                  const lv = Number(state.level) || 1;
                  CROPS.forEach((c) => { if ((c.unlock || 1) <= lv && c.sell > b) b = c.sell; });
                  return b;
               }
               function mgUnit() { return Math.max(1, Math.round(mgBestSell() * MG_UNIT_COEF)); }
               function mgRewardUnits(units) { return Math.max(1, Math.round(units * mgUnit())); }
               function mgRunUnits(p, seconds) { return Math.max(1, Math.round((seconds / MG_SEC_PER_UNIT) * (MG_DIFF[p] || 1))); }
               function mgFarmDaily() {
                  const plots = Math.max(1, Math.min(6, Number(state.plotsUnlocked) || 3));
                  return plots * mgBestSell() * MG_FARM_CYCLES;
               }
               function mgGameCap() { return Math.max(MG_CAP_FLOOR_GAME, Math.round(mgFarmDaily() * MG_CAP_SHARE_GAME)); }
               function mgTotalCap() { return Math.max(MG_CAP_FLOOR_TOTAL, Math.round(mgFarmDaily() * MG_CAP_SHARE_TOTAL)); }
               // Trả về bộ đếm đang "chặt" hơn (trần riêng của trò hoặc trần tổng) để hiện đúng số vàng còn nhận được
               function mgDailyInfoKey(key) {
                  const per = coopDailyInfo(key, mgGameCap());
                  const tot = coopDailyInfo("mg_all", mgTotalCap());
                  return tot.left < per.left ? tot : per;
               }
               function mgGrantScaled(key, amount, perCap) {
                  const want = Math.max(0, Math.floor(amount) || 0);
                  const per = coopDailyInfo(key, perCap);
                  const tot = coopDailyInfo("mg_all", mgTotalCap());
                  const gr = coopGrantGold(key, Math.min(want, tot.left), perCap);
                  if (gr.given > 0) state.coopDaily.mg_all = tot.used + gr.given;
                  gr.wanted = want;
                  gr.capped = gr.given < want;
                  if (tot.left < per.left) { gr.cap = tot.cap; gr.used = tot.used + gr.given; }
                  return gr;
               }
               // ===== 🎁 THÔNG BÁO "THƯỞNG MINIGAME ĐÃ TĂNG" TRÊN UI =====
               // Banner đầu bảng Minigame: hiện thưởng hiện tại so với bản cũ + vàng đã nhận hôm nay. Lần đầu có nhãn MỚI + nút "Đã hiểu" (nhớ bằng localStorage).
               const MG_BOOST_SEEN_KEY = "mgBoostSeen_v1";
               function mgBoostRender() {
                  const box = document.getElementById("mgLauncher");
                  if (!box || getComputedStyle(box).display === "none") return;
                  let el = document.getElementById("mgBoostBanner");
                  if (!el) {
                     el = document.createElement("div");
                     el.id = "mgBoostBanner";
                     el.style.cssText = "margin:0 0 12px;padding:10px 12px;border-radius:12px;background:#fff8e1;border:2px solid #ffb300;font-size:13px;line-height:1.5";
                     const apps = box.querySelector(".mg-apps");
                     box.insertBefore(el, apps);
                  }
                  let seen = false;
                  try { seen = localStorage.getItem(MG_BOOST_SEEN_KEY) === "1"; } catch (e) {}
                  const u = mgUnit(), r60 = mgRewardUnits(2), tot = coopDailyInfo("mg_all", mgTotalCap());
                  const head = (seen ? "" : '<span style="background:#e03131;color:#fff;border-radius:8px;padding:1px 7px;font-weight:800;margin-right:6px">MỚI</span>') + "<b>🎁 Thưởng minigame tăng theo cấp!</b>";
                  const body = u > 1
                     ? `Một ván 60 giây nay được <b>${r60} 🪙</b> (bản cũ chỉ 2 🪙 - <b>gấp ${u} lần</b>). Mở khoá nông sản đắt hơn thì thưởng còn cao hơn nữa.`
                     : `Một ván 60 giây hiện được <b>${r60} 🪙</b>. Lên cấp, mở khoá nông sản đắt hơn (từ cấp 5) để thưởng tăng dần.`;
                  const day = `<div style="margin-top:4px;color:#795548">🪙 Hôm nay đã nhận từ minigame: <b>${tot.used}/${tot.cap}</b> (reset 00h00)</div>`;
                  const btn = seen ? "" : '<div style="margin-top:6px"><button class="ghost" style="padding:3px 12px" onclick="mgBoostDismiss()">Đã hiểu</button></div>';
                  el.innerHTML = head + "<div>" + body + "</div>" + day + btn;
               }
               window.mgBoostDismiss = function () {
                  try { localStorage.setItem(MG_BOOST_SEEN_KEY, "1"); } catch (e) {}
                  mgBoostRender();
               };
               setInterval(mgBoostRender, 2000); // nhẹ: chỉ vẽ lại khi bảng Minigame đang mở
               setTimeout(mgBoostRender, 500);
               // --- Nhãn "🪙 xN" trên từng nút trò được cân bằng + popup 1 lần ---
               const MG_BADGE_SKIP = ["Bầu Cua", "Vé Số", "Quay 777", "Gắp Nông Sản", "Bắn Cá", "Đẩy Xu", "Gà Bảo Vệ", "Đào Vàng", "Bếp Nông Trại", "VÒNG QUAY"]; // trò KHÔNG được nhân thưởng theo cấp
               const MG_POPUP_SEEN_KEY = "mgBoostPopup_v1";
               function mgBoostBadges() {
                  const apps = document.querySelector("#mgLauncher .mg-apps");
                  if (!apps) return;
                  const u = mgUnit();
                  apps.querySelectorAll(".mg-app").forEach((b) => {
                     const n = b.querySelector(".mg-name");
                     const name = n ? n.textContent.trim() : "";
                     let x = b.querySelector(".mg-x");
                     if (u <= 1 || MG_BADGE_SKIP.some((k) => name.indexOf(k) === 0)) { if (x) x.remove(); return; }
                     if (!x) {
                        x = document.createElement("span");
                        x.className = "mg-x";
                        x.style.cssText = "position:absolute;top:-6px;left:0;background:#2e7d32;color:#fff;font:800 10px var(--display);padding:2px 6px;border-radius:8px;box-shadow:0 0 0 2px #fff;pointer-events:none;z-index:2";
                        b.appendChild(x);
                     }
                     x.textContent = "🪙 x" + u;
                  });
               }
               function mgBoostPopup() {
                  let seen = false;
                  try { seen = localStorage.getItem(MG_POPUP_SEEN_KEY) === "1"; } catch (e) {}
                  if (seen || mgUnit() <= 1 || document.getElementById("mgBoostPopup")) return;
                  const o = document.createElement("div");
                  o.id = "mgBoostPopup";
                  o.style.cssText = "position:fixed;inset:0;z-index:2147483600;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px";
                  o.innerHTML = `<div style="background:#fff;border-radius:16px;max-width:340px;width:100%;padding:18px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.35)">
                     <div style="font-size:38px">🎁</div>
                     <div style="font-family:var(--display);font-size:18px;font-weight:800;margin:4px 0 8px">Thưởng Minigame đã tăng!</div>
                     <div style="font-size:14px;line-height:1.55">Giờ phần thưởng minigame <b>tăng theo cấp</b> của bạn.<br>Một ván 60 giây nay được <b>${mgRewardUnits(2)} 🪙</b> thay vì 2 🪙 như trước (<b>gấp ${mgUnit()} lần</b>).<br>Tìm nhãn <b style="background:#2e7d32;color:#fff;border-radius:8px;padding:1px 6px">🪙 x${mgUnit()}</b> trên các trò trong tab Minigame.</div>
                     <button class="primary" style="margin-top:12px;padding:8px 22px" onclick="mgBoostPopupClose()">Đã hiểu</button></div>`;
                  document.body.appendChild(o);
               }
               window.mgBoostPopupClose = function () {
                  try { localStorage.setItem(MG_POPUP_SEEN_KEY, "1"); } catch (e) {}
                  const o = document.getElementById("mgBoostPopup");
                  if (o) o.remove();
               };
               setInterval(() => { mgBoostBadges(); mgBoostPopup(); }, 2000); // popup chỉ hiện khi thưởng đã thật sự tăng (cấp >= ~5) và chưa xem

               const MG_FS_SKIP = { mg_bm: 1, mg_bf: 1, mg_tkm: 1, mg_bc: 1, mg_lot: 1, mg_sl: 1, mg_fsh: 1, mg_sn: 1, mg_ck: 1 }; // đã tự toàn màn hình
               const MG_FS_KEY = { mgMemory: "mem", mgVendor: "vd", mgPuzzle: "pz" };
               let mgFsLock = false;
               let mgFsPrevOverflow = "";
               function mgDailyInfo(game) {
                  return mgDailyInfoKey("mg_" + game);
               }
               function mgGrant(game, amount) {
                  const gr = mgGrantScaled("mg_" + game, amount, mgGameCap());
                  mgRefreshDaily();
                  return gr;
               }
               function mgFsCards() {
                  const panel = document.getElementById("panel-minigame");
                  if (!panel) return [];
                  return Array.from(panel.children).filter(
                     (c) => c.id && (MG_FS_KEY[c.id] || (/^mg_/.test(c.id) && !MG_FS_SKIP[c.id])),
                  );
               }
               function mgFsKey(c) {
                  if (c.id === "mg_wheel") return null; // vòng quay: 1 lượt/ngày, không cần cap
                  return MG_FS_KEY[c.id] || c.id.slice(3);
               }
               function mgEnsureLine(c) {
                  const k = mgFsKey(c);
                  if (!k) return;
                  let el = c.querySelector(":scope > .mg-daily");
                  if (!el) {
                     el = document.createElement("div");
                     el.className = "mg-daily";
                     c.insertBefore(el, c.children[1] || null);
                  }
                  el.innerHTML = coopDailyLine(mgDailyInfo(k));
               }
               function mgRefreshDaily() {
                  mgFsCards().forEach(mgEnsureLine);
               }
               function mgFsSync() {
                  let any = false;
                  mgFsCards().forEach((c) => {
                     const open = getComputedStyle(c).display !== "none";
                     c.classList.toggle("mg-fs", open);
                     if (open) any = true;
                  });
                  if (any && !mgFsLock) {
                     mgFsPrevOverflow = document.body.style.overflow;
                     document.body.style.overflow = "hidden";
                     mgFsLock = true;
                  } else if (!any && mgFsLock) {
                     document.body.style.overflow = mgFsPrevOverflow;
                     mgFsLock = false;
                  }
                  mgRefreshDaily();
               }
               (function () {
                  const st = document.createElement("style");
                  st.textContent = `.mg-fs{position:fixed !important;inset:0;z-index:2147483000;margin:0 !important;border-radius:0 !important;overflow-y:auto;overflow-x:hidden;background:#fff;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px calc(env(safe-area-inset-bottom,0px) + 8px);box-sizing:border-box;width:auto;max-width:none;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.mg-fs>*{max-width:560px;margin-left:auto;margin-right:auto}
.float-pop{z-index:2147483600 !important}`;
                  document.head.appendChild(st);
                  // Gói các hàm mở game: gắn class toàn màn hình TRƯỚC khi game khởi động để game đo kích thước đúng
                  const wrapOpen = (fn, idOf) => {
                     const orig = window[fn];
                     if (typeof orig !== "function") return;
                     window[fn] = function () {
                        const id = idOf.apply(null, arguments);
                        const c = id && !MG_FS_SKIP[id] ? document.getElementById(id) : null;
                        if (c) {
                           c.classList.add("mg-fs");
                           mgEnsureLine(c);
                        }
                        const r = orig.apply(this, arguments);
                        if (c) c.scrollTop = 0;
                        mgFsSync();
                        return r;
                     };
                  };
                  wrapOpen("openMemoryGame", () => "mgMemory");
                  wrapOpen("openVendorGame", () => "mgVendor");
                  wrapOpen("openPuzzleGame", () => "mgPuzzle");
                  wrapOpen("wheelOpen", () => "mg_wheel");
                  wrapOpen("mgxOpen", (p) => "mg_" + p);
                  // Tự gỡ toàn màn hình khi card bị ẩn (bấm Quay lại, hoặc game tự đóng)
                  const obs = new MutationObserver(mgFsSync);
                  mgFsCards().forEach((c) => obs.observe(c, { attributes: true, attributeFilter: ["style"] }));
               })();

               // ===== 🍄 NÔNG DÂN ĂN NẤM (minigame đi cảnh kiểu "Mario": chạy, nhảy, đội gạch ? lấy nấm 🍄, giẫm sâu 🐛, nhặt xu, cắm cờ 🚩) =====
               // Nhân vật/hình ảnh hoàn toàn tự vẽ bằng emoji + canvas (không dùng hình của Nintendo).
               // Vàng: tính theo ván, cộng khi KẾT THÚC ván (thắng / hết mạng / hết giờ / thoát giữa chừng), tối đa MG_DAILY_GOLD_CAP (động theo cấp, xem khối CÂN BẰNG THƯỞNG) 🪙/ngày, reset 00h00 giờ VN.
               // Mỗi ván chỉ ghi lưu 1 lần (flushSaveToCloud giãn 15s) nên không tốn thêm lượt ghi Firebase.
               (function () {
                  // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
                  const MR_LIVES = 3; // Số mạng mỗi ván
                  const MR_TIME = 150; // Thời gian tối đa mỗi ván (giây)
                  const MR_RUN_CAP = 20; // Vàng TỐI ĐA mỗi ván
                  const MR_GOLD_COIN = 0.2; // Vàng mỗi xu nhặt được (số lẻ được cộng dồn, cuối ván làm tròn xuống)
                  const MR_GOLD_MUSH = 1; // Vàng mỗi cây nấm ăn được
                  const MR_GOLD_STOMP = 0.5; // Vàng mỗi con sâu giẫm chết
                  const MR_GOLD_FLAG = 5; // Thưởng khi cắm cờ về đích
                  const MR_GOLD_LIFE = 1; // Thưởng thêm cho mỗi mạng còn lại khi về đích
                  const MR_CHECKPOINT_COL = 75; // Qua cột này thì chết sẽ hồi sinh ở đây
                  const MR_MAXSPD = 3.4;
                  const MR_ENEMY_SPEED = 1.15;
                  const MR_PLANT_CHANCE = 0.65; // Xác suất mỗi ống nước có cây phun đạn
                  const MR_PLANT_HIDE = 110; // Số khung hình cây thụt xuống trong ống (60 khung = 1 giây)
                  const MR_PLANT_UP = 75; // Số khung hình cây nhô lên (bắn 1 viên ở khung thứ 30)
                  const MR_BULLET_SPEED = 2.4; // Tốc độ đạn // Tốc độ sâu (cũ 0.7) // Tốc độ chạy tối đa (px/khung hình)
                  const MR_JUMP = 10.4; // Lực nhảy (lớn hơn = nhảy cao hơn)
                  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                  const T = 32, ROWS = 11, COLS = 146, CH = ROWS * T, FLAGX = 138 * T + 8, GAME = "mr";
                  const $ = (id) => document.getElementById(id);
                  let CW = 640; // chiều rộng khung nhìn: màn dọc thu hẹp lại (=zoom to hơn), màn ngang rộng 640
                  const FARMER = "\u{1F9D1}\u200D\u{1F33E}";
                  const g = [];
                  let mapSeed = 1, plants = [], bullets = [], S = "ready", P, enemies, mushrooms, bumps, pops, debris, camX, frame, timeLeft, lives, coins, mushEaten, stomps, pending, settled, cpX, jumpLock;
                  const gold = () => Math.min(MR_RUN_CAP * mgUnit(), Math.floor(pending * mgUnit() + 1e-9)); // vàng thực nhận của ván
                  const fmt = (n) => (Math.round(n * 10) / 10).toString();
                  let raf = 0, last = 0, acc = 0, active = false, hudTick = 0, sky = null;
                  const keys = { left: false, right: false, jump: false };
                  // ---------- HÀM DÙNG CHUNG (có dự phòng nếu file game không có sẵn) ----------
                  const CAP = typeof mgGameCap === "function" ? mgGameCap() : 1000;
                  const logged = () => typeof currentUser !== "undefined" && !!currentUser;
                  function dayKey() { return new Date((typeof nowMs === "function" ? nowMs() : Date.now()) + 7 * 3600000).toISOString().slice(0, 10); }
                  function dInfo() {
                     if (typeof mgDailyInfo === "function") { try { return mgDailyInfo(GAME); } catch (e) {} }
                     if (typeof state === "undefined") return { used: 0, cap: CAP, left: CAP };
                     if (!state.coopDaily || typeof state.coopDaily !== "object") state.coopDaily = {};
                     const k = dayKey();
                     if (state.coopDaily.day !== k) state.coopDaily = { day: k };
                     const used = Math.max(0, Math.floor(+state.coopDaily["mg_" + GAME] || 0));
                     return { used, cap: CAP, left: Math.max(0, CAP - used) };
                  }
                  function dLine(info) {
                     if (typeof coopDailyLine === "function") { try { return coopDailyLine(info); } catch (e) {} }
                     const full = info.left <= 0;
                     return '<div style="text-align:center;font-size:13px;margin:6px 0;' + (full ? "color:#c62828" : "") + '">🪙 Vàng hôm nay: <b>' + info.used + "/" + info.cap + "</b> (reset lúc 00h00)" + (full ? "<br>Bạn đã đạt giới hạn - vẫn chơi được nhưng không nhận thêm vàng." : "") + "</div>";
                  }
                  function dGrant(amount) {
                     if (typeof mgGrant === "function") { try { return mgGrant(GAME, amount); } catch (e) {} }
                     const info = dInfo();
                     const give = Math.max(0, Math.min(Math.floor(amount) || 0, info.left));
                     if (give > 0 && typeof state !== "undefined") { state.coopDaily["mg_" + GAME] = info.used + give; state.gold += give; }
                     return { given: give, wanted: Math.floor(amount) || 0, used: info.used + give, cap: CAP, capped: give < amount };
                  }
                  function dNote(gr) {
                     if (typeof coopRewardNote === "function") { try { return coopRewardNote(gr); } catch (e) {} }
                     if (gr.given <= 0) return " Hôm nay bạn đã đạt giới hạn <b>" + gr.cap + " 🪙</b> của trò này nên không nhận thêm vàng.";
                     return " Bạn nhận <b>+" + gr.given + " 🪙</b>" + (gr.capped ? " (đã chạm giới hạn " + gr.cap + "/ngày, thưởng gốc " + gr.wanted + ")" : " (hôm nay " + gr.used + "/" + gr.cap + ")");
                  }

                  // ---------- MÀN CHƠI ----------
                  function rng(seed) { // bộ random theo "số màn": cùng số = cùng bản đồ
                     let a = seed >>> 0;
                     return function () {
                        a = (a + 0x6D2B79F5) >>> 0;
                        let t = a;
                        t = Math.imul(t ^ (t >>> 15), t | 1);
                        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
                        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
                     };
                  }
                  function buildLevel(seed) {
                     const R = rng(seed);
                     const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
                     g.length = 0; plants = []; bullets = [];
                     for (let r = 0; r < ROWS; r++) g.push(new Array(COLS).fill("."));
                     for (let c = 0; c < COLS; c++) { g[9][c] = "#"; g[10][c] = "#"; }
                     const put = (r, c, ch) => { if (c >= 0 && c < COLS) g[r][c] = ch; };
                     const coinLine = (r, c1, c2) => { for (let c = c1; c <= c2; c++) if (g[r][c] === ".") g[r][c] = "o"; };
                     const pit = (c, w) => { for (let i = 0; i < w; i++) { g[9][c + i] = "."; g[10][c + i] = "."; } coinLine(6, c, c + w - 1); };
                     const pipe = (c) => {
                        put(7, c, "P"); put(7, c + 1, "P"); put(8, c, "P"); put(8, c + 1, "P");
                        if (c > 22 && R() < MR_PLANT_CHANCE) plants.push({ x: (c + 1) * T, ph: "hide", t: ri(0, MR_PLANT_HIDE), ext: 0 });
                        else coinLine(6, c, c + 1);
                     };
                     let lastM = 0;
                     const bricks = (c, n) => { // dãy gạch/khối ? ở hàng 6
                        const mid = Math.floor(n / 2);
                        for (let i = 0; i < n; i++) {
                           let t = R() < 0.35 ? "c" : "B";
                           if (i === mid && (c - lastM > 36 || R() < 0.25)) { t = "M"; lastM = c; }
                           put(6, c + i, t);
                        }
                     };
                     // khởi đầu cố định: khối nấm đầu tiên luôn có
                     put(6, 11, "B"); put(6, 12, "M"); put(6, 13, "B"); lastM = 12;
                     coinLine(8, 5, 8);
                     // sinh các cụm chướng ngại từ trái sang phải, giữa các cụm luôn có đoạn đất bằng 3-6 ô để hạ cánh/lấy đà
                     let c = ri(16, 19);
                     const NOGO = [72, 79]; // vùng cột mốc: giữ đất bằng, không chướng ngại
                     while (c < 114) {
                        if (c + 8 >= NOGO[0] && c <= NOGO[1]) { c = NOGO[1] + 1; continue; }
                        const r = R();
                        let w;
                        if (r < 0.38) { w = ri(2, 3); pit(c, w); }
                        else if (r < 0.62) { w = 2; pipe(c); }
                        else if (r < 0.80) { w = ri(3, 5); bricks(c, w); if (R() < 0.5) coinLine(8, c, c + w - 1); }
                        else if (r < 0.90) { w = 4; [1, 2, 2, 1].forEach((h, i) => { for (let k = 0; k < h; k++) put(8 - k, c + i, "S"); }); }
                        else { w = ri(3, 4); coinLine(8, c, c + w - 1); }
                        c += w;
                        const gap = ri(3, 4);
                        if (R() < 0.5 && gap >= 4) coinLine(8, c + 1, c + gap - 2);
                        c += gap;
                     }
                     // đoạn cuối cố định: cầu thang đá + cột cờ
                     for (let i = 0; i < 6; i++) for (let k = 0; k <= i; k++) put(8 - k, 124 + i, "S");
                     for (let r = 2; r <= 8; r++) put(r, 138, "f");
                     // sâu: đặt trên đoạn đất bằng, tránh vùng đầu màn và vùng cột mốc
                     enemies = [];
                     const flat = (x) => { for (let d = -1; d <= 1; d++) { const cc = x + d; if (cc < 0 || cc >= COLS || g[9][cc] !== "#" || g[8][cc] !== "." ) return false; } return true; };
                     for (let x = ri(15, 18); x < 122; x += ri(3, 4)) {
                        if (x >= 70 && x <= 81) continue;
                        if (flat(x)) enemies.push({ x: x * T + 3, y: 9 * T - 24, w: 26, h: 24, vx: 0, vy: 0, dir: -1, ground: false, dead: 0, gone: false });
                     }
                  }
                  const solid = (c, r) => {
                     if (c < 0) return true;
                     if (c >= COLS || r < 0 || r >= ROWS) return false;
                     const t = g[r][c];
                     return t === "#" || t === "B" || t === "M" || t === "c" || t === "U" || t === "P" || t === "S";
                  };
                  function moveX(e) {
                     e.x += e.vx;
                     if (e.x < 0) { e.x = 0; e.vx = 0; return true; }
                     if (e.x + e.w > COLS * T) { e.x = COLS * T - e.w; e.vx = 0; return true; }
                     const r0 = Math.floor(e.y / T), r1 = Math.floor((e.y + e.h - 1) / T);
                     const c0 = Math.floor(e.x / T), c1 = Math.floor((e.x + e.w - 1) / T);
                     for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
                        if (solid(c, r)) {
                           if (e.vx > 0) e.x = c * T - e.w; else if (e.vx < 0) e.x = (c + 1) * T;
                           e.vx = 0;
                           return true;
                        }
                     }
                     return false;
                  }
                  function moveY(e, head) { // trả về true nếu chạm đất
                     e.y += e.vy;
                     const c0 = Math.floor(e.x / T), c1 = Math.floor((e.x + e.w - 1) / T);
                     const r0 = Math.max(0, Math.floor(e.y / T)), r1 = Math.floor((e.y + e.h - 1) / T);
                     for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
                        if (!solid(c, r)) continue;
                        if (e.vy > 0) { e.y = r * T - e.h; e.vy = 0; return true; }
                        if (e.vy < 0) {
                           e.y = (r + 1) * T; e.vy = 0;
                           if (head) { const cc = Math.floor((e.x + e.w / 2) / T); hitBlock(solid(cc, r) ? cc : c, r); }
                           return false;
                        }
                     }
                     return false;
                  }
                  const overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
                  function pop(x, y, text) { pops.push({ x, y, text, t: 45 }); }
                  function addCoin(n) { coins += n; pending += n * MR_GOLD_COIN; }
                  function hitBlock(c, r) {
                     const t = g[r][c];
                     if (t !== "M" && t !== "c" && t !== "B") return;
                     if (t === "B" && !P.big) { bumps.push({ c, r, t: 8 }); }
                     else if (t === "B") {
                        g[r][c] = ".";
                        for (let i = 0; i < 4; i++) debris.push({ x: c * T + 8 + (i % 2) * 14, y: r * T + 8 + (i >> 1) * 14, vx: (i % 2 ? 1 : -1) * (1 + Math.random()), vy: -5 - Math.random() * 2, t: 40 });
                     } else if (t === "M") {
                        g[r][c] = "U"; bumps.push({ c, r, t: 8 });
                        mushrooms.push({ x: c * T + 4, y: r * T, w: 24, h: 24, vx: 0, vy: 0, dir: 1, rise: 0 });
                     } else {
                        g[r][c] = "U"; bumps.push({ c, r, t: 8 });
                        addCoin(1); pop(c * T + 8, r * T - 6, "🪙");
                     }
                     // sâu đang đứng trên khối bị đội => chết
                     enemies.forEach((e) => {
                        if (!e.dead && !e.gone && e.x + e.w > c * T && e.x < (c + 1) * T && Math.abs(e.y + e.h - r * T) < 5) { e.dead = 24; }
                     });
                  }

                  // ---------- VÁN CHƠI ----------
                  function resetRun() {
                     mapSeed = 1 + Math.floor(Math.random() * 99999);
                     buildLevel(mapSeed);
                     P = { x: 2 * T, y: 9 * T - 28, w: 22, h: 28, vx: 0, vy: 0, big: false, face: 1, ground: false, inv: 0, coy: 0 };
                     mushrooms = []; bumps = []; pops = []; debris = []; bullets = bullets || [];
                     camX = 0; frame = 0; timeLeft = MR_TIME; lives = MR_LIVES; coins = 0; mushEaten = 0; stomps = 0; pending = 0; settled = false;
                     cpX = 2 * T; jumpLock = false;
                     keys.left = keys.right = keys.jump = false;
                     hud();
                  }
                  function setBig(b) {
                     if (b && !P.big) { P.big = true; P.y -= 16; P.h = 44; }
                     else if (!b && P.big) { P.big = false; P.y += 16; P.h = 28; }
                  }
                  function hurt() {
                     if (P.inv > 0 || S !== "play") return;
                     if (P.big) { setBig(false); P.inv = 100; return; }
                     die();
                  }
                  function die() {
                     if (S !== "play") return;
                     lives--;
                     hud();
                     if (lives <= 0) return end("dead");
                     setBig(false);
                     P.x = cpX; P.y = 9 * T - P.h; P.vx = P.vy = 0; P.inv = 120; P.ground = false;
                     camX = Math.max(0, Math.min(COLS * T - CW, P.x - CW * 0.35));
                  }
                  function kill() { // trúng cây/đạn: mất 1 mạng ngay (kể cả khi đang to)
                     if (P.inv > 0 || S !== "play") return;
                     pop(P.x, P.y - 10, "💥");
                     die();
                  }
                  const PL_EXT = 28;
                  function plantsStep() {
                     for (const pl of plants) {
                        if (Math.abs(pl.x - camX - CW / 2) > CW) continue;
                        pl.t++;
                        if (pl.ph === "hide") {
                           pl.ext = 0;
                           if (pl.t >= MR_PLANT_HIDE) { if (Math.abs(P.x + P.w / 2 - pl.x) > 70) { pl.ph = "rise"; pl.t = 0; } else pl.t = MR_PLANT_HIDE; }
                        } else if (pl.ph === "rise") {
                           pl.ext = PL_EXT * pl.t / 18;
                           if (pl.t >= 18) { pl.ph = "up"; pl.t = 0; }
                        } else if (pl.ph === "up") {
                           pl.ext = PL_EXT;
                           if (pl.t === 30) {
                              const hx = pl.x, hy = 7 * T - PL_EXT + 10;
                              const dx = P.x + P.w / 2 - hx, dy = P.y + P.h / 2 - hy, d = Math.hypot(dx, dy) || 1;
                              if (d < 360) bullets.push({ x: hx, y: hy, vx: dx / d * MR_BULLET_SPEED, vy: dy / d * MR_BULLET_SPEED, t: 0 });
                           }
                           if (pl.t >= MR_PLANT_UP) { pl.ph = "fall"; pl.t = 0; }
                        } else {
                           pl.ext = PL_EXT * (1 - pl.t / 18);
                           if (pl.t >= 18) { pl.ph = "hide"; pl.t = 0; pl.ext = 0; }
                        }
                        if (pl.ext > 6 && overlap(P, { x: pl.x - 9, y: 7 * T - pl.ext, w: 18, h: pl.ext })) { kill(); if (S !== "play") return; }
                     }
                     for (let i = bullets.length - 1; i >= 0; i--) {
                        const b = bullets[i];
                        b.x += b.vx; b.y += b.vy;
                        if (++b.t > 260 || b.y > CH + 20 || solid(Math.floor(b.x / T), Math.floor(b.y / T))) { bullets.splice(i, 1); continue; }
                        if (overlap(P, { x: b.x - 5, y: b.y - 5, w: 10, h: 10 })) { bullets.splice(i, 1); kill(); if (S !== "play") return; }
                     }
                  }
                  function settle() {
                     if (settled) return null;
                     settled = true;
                     if (gold() <= 0 || !logged()) return null;
                     const gr = dGrant(gold());
                     if (typeof save === "function") save();
                     if (typeof flushSaveToCloud === "function") flushSaveToCloud(false, 15000);
                     if (gr.given > 0 && typeof showFloatingEffect === "function") showFloatingEffect("+" + gr.given + " 🪙 Vàng", "#fb8c00");
                     return gr;
                  }
                  function end(kind) {
                     if (S !== "play") return;
                     if (kind === "win") { pending += MR_GOLD_FLAG + lives * MR_GOLD_LIFE; }
                     S = "over";
                     keys.left = keys.right = keys.jump = false;
                     const gr = settle();
                     const title = kind === "win" ? "🎉 Cắm cờ thành công!" : kind === "time" ? "⏰ Hết giờ!" : "💀 Hết mạng rồi!";
                     let note;
                     if (!logged()) note = "Hãy đăng nhập để nhận vàng (vàng được lưu theo tài khoản).";
                     else if (!gr) note = gold() > 0 ? "" : "Lần sau nhặt thêm xu, ăn nấm và về đích để có vàng nhé!";
                     else note = dNote(gr);
                     overlay("<div style='font:800 20px var(--display)'>" + title + "</div>" +
                        "<div>🪙 Xu: <b>" + coins + "</b> &nbsp; 🍄 Nấm: <b>" + mushEaten + "</b> &nbsp; 🐛 Giẫm sâu: <b>" + stomps + "</b>" + (kind === "win" ? " &nbsp; ❤️ Mạng còn: <b>" + lives + "</b>" : "") + "</div>" +
                        "<div>Tổng thưởng ván này: <b>" + gold() + " 🪙</b> (tối đa " + (MR_RUN_CAP * mgUnit()) + ")</div><div>" + note + "</div>" +
                        "<button class='primary' onclick='mrStart()'>🔁 Chơi lại</button>");
                     refreshDaily();
                  }
                  function step() {
                     if (S !== "play") return;
                     frame++;
                     if (frame % 60 === 0) { timeLeft--; if (timeLeft <= 0) return end("time"); }
                     // --- điều khiển ---
                     if (keys.left && !keys.right) { P.vx = Math.max(P.vx - 0.45, -MR_MAXSPD); P.face = -1; }
                     else if (keys.right && !keys.left) { P.vx = Math.min(P.vx + 0.45, MR_MAXSPD); P.face = 1; }
                     else { P.vx *= P.ground ? 0.8 : 0.95; if (Math.abs(P.vx) < 0.05) P.vx = 0; }
                     if (P.ground) P.coy = 6; else if (P.coy > 0) P.coy--;
                     if (keys.jump) {
                        if (P.coy > 0 && !jumpLock) { P.vy = -MR_JUMP; P.ground = false; P.coy = 0; jumpLock = true; }
                     } else { jumpLock = false; if (P.vy < -4) P.vy = -4; }
                     P.vy = Math.min(P.vy + 0.5, 12);
                     moveX(P);
                     P.ground = moveY(P, true);
                     if (P.inv > 0) P.inv--;
                     if (P.y > CH + 40) { die(); if (S !== "play") return; }
                     // --- xu ---
                     {
                        const c0 = Math.floor((P.x + 3) / T), c1 = Math.floor((P.x + P.w - 4) / T), r0 = Math.max(0, Math.floor((P.y + 2) / T)), r1 = Math.floor((P.y + P.h - 3) / T);
                        for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
                           if (r < ROWS && g[r][c] === "o") { g[r][c] = "."; addCoin(1); pop(c * T + 8, r * T, "🪙"); }
                        }
                     }
                     // --- nấm ---
                     for (let i = mushrooms.length - 1; i >= 0; i--) {
                        const m = mushrooms[i];
                        if (m.rise < 24) { m.y -= 1; m.rise++; continue; }
                        m.vx = m.dir * 1.4;
                        if (moveX(m)) m.dir *= -1;
                        m.vy = Math.min(m.vy + 0.5, 10);
                        moveY(m, false);
                        if (m.y > CH + 60) { mushrooms.splice(i, 1); continue; }
                        if (overlap(P, m)) {
                           mushrooms.splice(i, 1);
                           mushEaten++; pending += MR_GOLD_MUSH;
                           pop(P.x, P.y - 10, P.big ? "+" + fmt(MR_GOLD_MUSH * mgUnit()) + " 🪙" : "🍄 To lên! +" + fmt(MR_GOLD_MUSH * mgUnit()));
                           setBig(true);
                           hud();
                        }
                     }
                     // --- sâu ---
                     for (const e of enemies) {
                        if (e.gone) continue;
                        if (e.dead > 0) { e.dead--; if (e.dead === 0) e.gone = true; continue; }
                        if (Math.abs(e.x - camX - CW / 2) > CW) continue;
                        e.vx = e.dir * MR_ENEMY_SPEED;
                        if (moveX(e)) e.dir *= -1;
                        if (e.ground) {
                           const fc = Math.floor((e.x + (e.dir > 0 ? e.w + 2 : -2)) / T), fr = Math.floor((e.y + e.h + 2) / T);
                           if (!solid(fc, fr)) e.dir *= -1;
                        }
                        e.vy = Math.min(e.vy + 0.5, 10);
                        e.ground = moveY(e, false);
                        if (e.y > CH + 60) { e.gone = true; continue; }
                        if (overlap(P, e)) {
                           const prevBottom = P.y + P.h - P.vy;
                           if (P.vy > 0 && prevBottom <= e.y + 12) {
                              e.dead = 24; P.vy = keys.jump ? -9.5 : -7; P.ground = false; jumpLock = true;
                              stomps++; pending += MR_GOLD_STOMP;
                              pop(e.x, e.y - 10, "+" + fmt(MR_GOLD_STOMP * mgUnit()) + " 🪙");
                           } else { hurt(); if (S !== "play") return; }
                        }
                     }
                     plantsStep();
                     if (S !== "play") return;
                     // --- hiệu ứng ---
                     for (let i = bumps.length - 1; i >= 0; i--) if (--bumps[i].t <= 0) bumps.splice(i, 1);
                     for (let i = pops.length - 1; i >= 0; i--) { pops[i].y -= 0.8; if (--pops[i].t <= 0) pops.splice(i, 1); }
                     for (let i = debris.length - 1; i >= 0; i--) { const d = debris[i]; d.x += d.vx; d.vy += 0.5; d.y += d.vy; if (--d.t <= 0) debris.splice(i, 1); }
                     // --- cột mốc + cờ ---
                     if (P.x > MR_CHECKPOINT_COL * T && cpX < MR_CHECKPOINT_COL * T) { cpX = MR_CHECKPOINT_COL * T; pop(P.x, P.y - 20, "📍 Cột mốc!"); }
                     if (P.x + P.w / 2 >= FLAGX) { end("win"); return; }
                     camX = Math.max(0, Math.min(COLS * T - CW, P.x - CW * 0.35));
                     if (++hudTick >= 10) { hudTick = 0; hud(); }
                  }

                  // ---------- VẼ ----------
                  let ctx = null;
                  function emo(ch, cx, cy, px, flip, sy) {
                     ctx.save(); ctx.translate(cx, cy);
                     if (flip) ctx.scale(-1, 1);
                     if (sy) ctx.scale(1, sy);
                     const sp = window.__emoSprite ? window.__emoSprite(ch, px) : null;
                     if (sp) ctx.drawImage(sp, -sp.width / 2, -sp.height / 2);
                     else { ctx.font = px + "px serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(ch, 0, 0); }
                     ctx.restore();
                  }
                  function tile(t, x, y, r, c) {
                     if (t === "#") {
                        ctx.fillStyle = r === 9 ? "#8d5a2b" : "#6d4320"; ctx.fillRect(x, y, T, T);
                        if (r === 9) { ctx.fillStyle = "#4caf50"; ctx.fillRect(x, y, T, 8); ctx.fillStyle = "#388e3c"; ctx.fillRect(x, y + 8, T, 2); }
                        ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.fillRect(x + 6, y + 16, 4, 3); ctx.fillRect(x + 20, y + 24, 5, 3);
                     } else if (t === "B") {
                        ctx.fillStyle = "#c0623a"; ctx.fillRect(x, y, T, T);
                        ctx.fillStyle = "#7a3b1e"; ctx.fillRect(x, y + 10, T, 2); ctx.fillRect(x, y + 21, T, 2);
                        ctx.fillRect(x + 15, y, 2, 10); ctx.fillRect(x + 7, y + 12, 2, 9); ctx.fillRect(x + 23, y + 12, 2, 9); ctx.fillRect(x + 15, y + 23, 2, 9);
                        ctx.strokeStyle = "#5d2b12"; ctx.lineWidth = 1; ctx.strokeRect(x + .5, y + .5, T - 1, T - 1);
                     } else if (t === "M" || t === "c") {
                        const pulse = 0.5 + 0.5 * Math.sin(frameVis / 8);
                        ctx.fillStyle = "#ffb300"; ctx.fillRect(x, y, T, T);
                        ctx.fillStyle = "rgba(255,255,255," + (0.15 + 0.2 * pulse) + ")"; ctx.fillRect(x + 3, y + 3, T - 6, T - 6);
                        ctx.strokeStyle = "#8a5a00"; ctx.lineWidth = 2; ctx.strokeRect(x + 1, y + 1, T - 2, T - 2);
                        ctx.fillStyle = "#fff"; ctx.font = "bold 22px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("?", x + T / 2, y + T / 2 + 1);
                     } else if (t === "U") {
                        ctx.fillStyle = "#9a7b4f"; ctx.fillRect(x, y, T, T);
                        ctx.strokeStyle = "#5d4a2b"; ctx.lineWidth = 2; ctx.strokeRect(x + 1, y + 1, T - 2, T - 2);
                     } else if (t === "P") {
                        const cap = r === 7, left = c === 0 || g[r][c - 1] !== "P";
                        ctx.fillStyle = "#2e9b3e"; ctx.fillRect(x - (cap && left ? 2 : 0), y, T + (cap ? 2 : 0), T);
                        ctx.fillStyle = "#66d070"; ctx.fillRect(x + 4, y, 5, T);
                        ctx.fillStyle = "#1b5e20"; ctx.fillRect(x + T - 5, y, 5, T);
                        if (cap) { ctx.fillStyle = "#1b5e20"; ctx.fillRect(x, y, T, 3); }
                     } else if (t === "S") {
                        ctx.fillStyle = "#a1887f"; ctx.fillRect(x, y, T, T);
                        ctx.fillStyle = "#d7ccc8"; ctx.fillRect(x, y, T, 3); ctx.fillRect(x, y, 3, T);
                        ctx.fillStyle = "#6d4c41"; ctx.fillRect(x, y + T - 3, T, 3); ctx.fillRect(x + T - 3, y, 3, T);
                     } else if (t === "o") {
                        const w = 3 + 5 * Math.abs(Math.cos(frameVis / 14 + c));
                        ctx.fillStyle = "#ffd54f"; ctx.beginPath(); ctx.ellipse(x + T / 2, y + T / 2, w, 9, 0, 0, 7); ctx.fill();
                        ctx.strokeStyle = "#f9a825"; ctx.lineWidth = 2; ctx.stroke();
                     } else if (t === "f") {
                        ctx.fillStyle = "#eceff1"; ctx.fillRect(x + 14, y, 4, T);
                        if (r === 2) { ctx.fillStyle = "#ffd54f"; ctx.beginPath(); ctx.arc(x + 16, y + 2, 5, 0, 7); ctx.fill(); emo("🚩", x + 27, y + 14, 26); }
                     }
                  }
                  let frameVis = 0;
                  function draw() {
                     if (!ctx) return;
                     frameVis++;
                     if (!sky) { sky = ctx.createLinearGradient(0, 0, 0, CH); sky.addColorStop(0, "#64b5f6"); sky.addColorStop(1, "#e3f2fd"); }
                     ctx.fillStyle = sky; ctx.fillRect(0, 0, CW, CH);
                     // mây + đồi (cuộn chậm hơn nền)
                     ctx.fillStyle = "#a5d6a7";
                     for (let i = -1; i < 8; i++) { const hx = ((i * 220 - camX * 0.5) % 1760 + 1760) % 1760 - 200; ctx.beginPath(); ctx.ellipse(hx + 90, 9 * T, 110, 60 + (i % 3) * 14, 0, Math.PI, 0); ctx.fill(); }
                     ctx.fillStyle = "rgba(255,255,255,.9)";
                     for (let i = 0; i < 6; i++) { const cx = ((i * 330 - camX * 0.3) % 1980 + 1980) % 1980 - 150, cy = 36 + (i % 3) * 30; ctx.beginPath(); ctx.ellipse(cx, cy, 38, 14, 0, 0, 7); ctx.ellipse(cx + 26, cy + 4, 28, 12, 0, 0, 7); ctx.ellipse(cx - 24, cy + 5, 24, 10, 0, 0, 7); ctx.fill(); }
                     ctx.save(); ctx.translate(-Math.floor(camX), 0);
                     const c0 = Math.floor(camX / T), c1 = Math.min(COLS - 1, c0 + Math.ceil(CW / T) + 1);
                     const off = {};
                     bumps.forEach((b) => { off[b.r * 1000 + b.c] = -Math.round(Math.sin((b.t / 8) * Math.PI) * 7); });
                     plants.forEach((pl) => {
                        if (pl.ext <= 0 || pl.x < camX - 40 || pl.x > camX + CW + 40) return;
                        const top = 7 * T - pl.ext, face = P.x + P.w / 2 < pl.x ? -1 : 1;
                        ctx.fillStyle = "#2e7d32"; ctx.fillRect(pl.x - 3, top + 14, 6, pl.ext + 4);
                        ctx.fillStyle = "#d32f2f"; ctx.beginPath(); ctx.arc(pl.x, top + 11, 11, 0, 7); ctx.fill();
                        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(pl.x - 5, top + 6, 2.5, 0, 7); ctx.arc(pl.x + 4, top + 5, 2, 0, 7); ctx.fill();
                        ctx.fillStyle = "#3e2723"; ctx.beginPath(); ctx.arc(pl.x + face * 8, top + 12, 5, 0, 7); ctx.fill();
                     });
                     for (let r = 0; r < ROWS; r++) for (let c = c0; c <= c1; c++) {
                        const t = g[r][c];
                        if (t !== ".") tile(t, c * T, r * T + (off[r * 1000 + c] || 0), r, c);
                     }
                     mushrooms.forEach((m) => emo("🍄", m.x + m.w / 2, m.y + m.h / 2, 24));
                     enemies.forEach((e) => {
                        if (e.gone || e.x + e.w < camX - 40 || e.x > camX + CW + 40) return;
                        if (e.dead) emo("🐛", e.x + e.w / 2, e.y + e.h - 5, 26, e.dir > 0, 0.35);
                        else emo("🐛", e.x + e.w / 2, e.y + e.h / 2, 26, e.dir > 0);
                     });
                     if (!(P.inv > 0 && Math.floor(P.inv / 4) % 2 === 0)) emo(FARMER, P.x + P.w / 2, P.y + P.h / 2 + (P.big ? 0 : 1), P.big ? 46 : 30, P.face < 0);
                     bullets.forEach((b) => { ctx.fillStyle = "#ff6f00"; ctx.beginPath(); ctx.arc(b.x, b.y, 5, 0, 7); ctx.fill(); ctx.strokeStyle = "#3e2723"; ctx.lineWidth = 1.5; ctx.stroke(); });
                     ctx.fillStyle = "#8d5a2b"; debris.forEach((d) => ctx.fillRect(d.x, d.y, 8, 8));
                     ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.lineWidth = 3; ctx.strokeStyle = "rgba(0,0,0,.6)"; ctx.fillStyle = "#ffeb3b";
                     pops.forEach((p) => { ctx.strokeText(p.text, p.x + 12, p.y); ctx.fillText(p.text, p.x + 12, p.y); });
                     ctx.restore();
                  }

                  // ---------- GIAO DIỆN ----------
                  const st = document.createElement("style");
                  st.textContent = `#mg_mr.mr-full{position:fixed;inset:0;z-index:2147483000;margin:0;border-radius:0;overflow-y:auto;background:#fff;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px calc(env(safe-area-inset-bottom,0px) + 8px);box-sizing:border-box}
#mg_mr.mr-full{display:flex !important;flex-direction:column}
#mg_mr.mr-full>*{width:100%;max-width:980px;margin-left:auto;margin-right:auto;box-sizing:border-box}
.mr-hud{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;font-size:13px;font-weight:700;margin:6px 0}
.mr-hud span{background:#fff;border:1px solid var(--line);border-radius:8px;padding:2px 8px}
.mr-wrap{position:relative;margin:0 auto;width:100%;max-width:960px;flex:1;display:flex;flex-direction:column;-webkit-user-select:none;user-select:none}
.mr-stage{position:relative}
.mr-stage canvas{width:100%;height:auto;display:block;border-radius:10px;background:#64b5f6;touch-action:none}
.mr-ov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:rgba(0,0,0,.6);color:#fff;text-align:center;border-radius:10px;padding:10px;font-size:13px;line-height:1.35;overflow:auto}
.mr-ov button{padding:10px 22px;font-size:16px}
.mr-ctl{display:flex;gap:10px;align-items:stretch;margin-top:auto;padding-top:10px;padding-bottom:4px;touch-action:none}
.mr-hint{text-align:center;font-size:11px;color:var(--muted);margin-top:4px}
@media (pointer:coarse){.mr-hint{display:none}}
.mr-lr{display:flex;gap:10px;flex:2}
.mr-lr button{flex:1}
.mr-ctl button{min-width:0;height:120px;border:0;border-radius:18px;background:#2b8a3e;color:#fff;font-size:38px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.mr-ctl button.on{background:#1b5e20;box-shadow:inset 0 0 0 3px #a5d6a7}
.mr-ctl .mr-jump{flex:1.3;background:#e65100}
.mr-ctl .mr-jump.on{background:#bf360c}
@media (orientation:landscape){.mr-hint{display:none}#mg_mr.mr-full .mr-wrap{flex:none;max-width:calc((100vh - 140px) * 640 / 352)}.mr-ctl{position:absolute;left:0;right:0;bottom:8px;margin:0;padding:0 12px;pointer-events:none}.mr-ctl button{pointer-events:auto;opacity:.6;height:80px}.mr-lr{flex:0 0 40%}.mr-ctl .mr-jump{flex:0 0 22%;margin-left:auto}}`;
                  document.head.appendChild(st);
                  const card = document.createElement("div");
                  card.className = "card"; card.id = "mg_mr"; card.style.display = "none";
                  card.innerHTML = `<div class="row-between"><button class="ghost" onclick="mrClose()" style="padding:4px 10px">&#8592; Quay lại</button><b style="font-family:var(--display)">🍄 Nông Dân Ăn Nấm</b></div>
               <div id="mrDaily"></div>
               <div class="mr-hud" id="mrHud"></div>
               <div class="mr-wrap"><div class="mr-stage"><canvas id="mrCv" width="${CW}" height="${CH}"></canvas><div class="mr-ov" id="mrOv"></div></div>
               <div class="mr-ctl"><div class="mr-lr"><button data-k="left">◀</button><button data-k="right">▶</button></div><button class="mr-jump" data-k="jump">⬆</button></div></div>
               <div class="mr-hint">Phím: ← → (hoặc A/D) để chạy, Space/↑/W để nhảy (giữ lâu = nhảy cao hơn).</div>`;
                  $("panel-minigame").appendChild(card);
                  ctx = $("mrCv").getContext("2d");
                  if (typeof MG_FS_SKIP === "object") MG_FS_SKIP.mg_mr = 1; // game này tự toàn màn hình + tự hiện dòng vàng/ngày

                  const apps = document.querySelector("#mgLauncher .mg-apps");
                  const btn = document.createElement("button");
                  btn.className = "mg-app";
                  btn.onclick = () => window.mrOpen();
                  btn.innerHTML = '<span class="mg-ico">🍄</span><span class="mg-name">Nông Dân Ăn Nấm</span>';
                  apps.insertBefore(btn, apps.firstElementChild);

                  function fit() {
                     const n = window.innerHeight > window.innerWidth ? 384 : 640;
                     if (n === CW) return;
                     CW = n; sky = null;
                     $("mrCv").width = CW;
                     if (camX !== undefined && P) camX = Math.max(0, Math.min(COLS * T - CW, P.x - CW * 0.35));
                  }
                  window.addEventListener("resize", fit);
                  window.addEventListener("orientationchange", () => setTimeout(fit, 200));
                  function overlay(html) { const o = $("mrOv"); o.innerHTML = html; o.style.display = html ? "flex" : "none"; }
                  function hud() {
                     const m = Math.floor(timeLeft / 60), s = timeLeft % 60;
                     $("mrHud").innerHTML = `<span>❤️ ${lives}</span><span>🪙 ${coins}</span><span>🍄 ${mushEaten}</span><span>⭐ ${gold()}/${MR_RUN_CAP * mgUnit()} 🪙</span><span>⏱ ${m}:${String(s).padStart(2, "0")}</span><span>🗺 #${mapSeed}</span>`;
                  }
                  function refreshDaily() { $("mrDaily").innerHTML = dLine(dInfo()); }
                  function readyScreen() {
                     overlay("<div style='font:800 20px var(--display)'>🍄 Nông Dân Ăn Nấm</div>" +
                        "<div>⚠️ Ống nước có <b>cây phun đạn</b>: trúng cây hoặc đạn là mất mạng ngay (kể cả khi đang to)!<br>Đội gạch <b>?</b> từ bên dưới để lấy <b>nấm 🍄</b> → ăn nấm sẽ <b>to lên</b>, chịu thêm 1 lần đau.<br>Giẫm lên đầu <b>sâu 🐛</b> để diệt, nhặt <b>xu</b>, tránh hố, chạm <b>cờ 🚩</b> để thắng!</div>" +
                        "<div>Xu +" + fmt(MR_GOLD_COIN * mgUnit()) + " · Nấm +" + fmt(MR_GOLD_MUSH * mgUnit()) + " · Giẫm sâu +" + fmt(MR_GOLD_STOMP * mgUnit()) + " · Cắm cờ +" + fmt(MR_GOLD_FLAG * mgUnit()) + " · Mỗi mạng còn +" + fmt(MR_GOLD_LIFE * mgUnit()) + " 🪙<br>Tối đa " + (MR_RUN_CAP * mgUnit()) + " 🪙/ván, " + dInfo().cap + " 🪙/ngày (reset 00h00).</div>" +
                        "<div>🗺 Mỗi lần chơi là một bản đồ khác nhau!</div>" + (logged() ? "" : "<div style='color:#ffcc80'>Hãy đăng nhập để nhận vàng.</div>") +
                        "<button class='primary' onclick='mrStart()'>▶ BẮT ĐẦU</button>");
                  }
                  function loop(ts) {
                     raf = requestAnimationFrame(loop);
                     if (!last) last = ts;
                     acc += Math.min(50, ts - last); last = ts;
                     while (acc >= 1000 / 60) { step(); acc -= 1000 / 60; }
                     draw();
                  }
                  window.mrStart = function () {
                     resetRun();
                     S = "play";
                     overlay("");
                     refreshDaily();
                  };
                  window.mrOpen = function () {
                     $("mgLauncher").style.display = "none";
                     card.style.display = "block";
                     card.classList.add("mr-full");
                     document.body.style.overflow = "hidden";
                     card.scrollTop = 0;
                     active = true; S = "ready";
                     fit();
                     resetRun();
                     refreshDaily();
                     readyScreen();
                     last = 0; acc = 0;
                     cancelAnimationFrame(raf);
                     raf = requestAnimationFrame(loop);
                     window.scrollTo({ top: 0, behavior: "smooth" });
                  };
                  window.mrClose = function () {
                     if (S === "play") { S = "over"; settle(); }
                     active = false;
                     cancelAnimationFrame(raf);
                     keys.left = keys.right = keys.jump = false;
                     card.classList.remove("mr-full");
                     document.body.style.overflow = "";
                     card.style.display = "none";
                     $("mgLauncher").style.display = "block";
                  };
                  window.addEventListener("pagehide", () => { if (S === "play") { S = "over"; settle(); } });

                  // ---------- ĐIỀU KHIỂN ----------
                  const KEYMAP = { ArrowLeft: "left", a: "left", A: "left", ArrowRight: "right", d: "right", D: "right", ArrowUp: "jump", w: "jump", W: "jump", " ": "jump" };
                  document.addEventListener("keydown", (e) => {
                     if (!active || card.style.display === "none") return;
                     const k = KEYMAP[e.key];
                     if (!k) return;
                     e.preventDefault();
                     keys[k] = true;
                  });
                  document.addEventListener("keyup", (e) => {
                     const k = KEYMAP[e.key];
                     if (k) keys[k] = false;
                  });
                  window.addEventListener("blur", () => { keys.left = keys.right = keys.jump = false; });
                  card.querySelectorAll(".mr-ctl button").forEach((b) => {
                     const k = b.dataset.k;
                     const on = (e) => { e.preventDefault(); keys[k] = true; b.classList.add("on"); try { b.setPointerCapture(e.pointerId); } catch (x) {} };
                     const off = (e) => { e.preventDefault(); keys[k] = false; b.classList.remove("on"); };
                     b.addEventListener("pointerdown", on);
                     b.addEventListener("pointerup", off);
                     b.addEventListener("pointercancel", off);
                     b.addEventListener("lostpointercapture", off);
                     b.addEventListener("contextmenu", (e) => e.preventDefault());
                  });
                  resetRun(); S = "ready";
                  if (window.__MR_TEST) window.__MR_TEST({ step, resetRun, keys, get: () => ({ plants, bullets, P, S, pending, coins, mushEaten, stomps, lives, enemies, mushrooms, g, camX }), start: () => { resetRun(); S = "play"; } });
               })();

               // ===== 💣 BOMBERMAN CO-OP: 2-4 NGƯỜI ĐÁNH TRÙM =====
               // Mạng: WebRTC P2P (chủ phòng chạy ván). Firestore chỉ dùng để "bắt tay" vào phòng (vài lượt ghi mỗi ván).
               (function () {
                  // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
                  const BM_TIME = 300; // Thời gian ván (giây). Hết giờ mà trùm chưa chết = thua
                  const BM_LIVES = 5; // Số mạng mỗi người
                  const BM_BOSS_AT = 100; // Trùm xuất hiện ở giây thứ mấy
                  const BM_SOLO_TIME = 180; // Chơi 1 người: thời gian ván tối đa (giây)
                  const BM_SOLO_BOSS_AT = 60; // Chơi 1 người: trùm xuất hiện ở giây thứ mấy
                  const BM_BOSS_HP_PER_PLAYER = 350; // Máu trùm = số này x số người
                  const BM_DMG = 10; // Sát thương 1 quả bom lên quái thường
                  const BM_BOSS_DMG = 25; // Sát thương 1 quả bom lên trùm
                  const BM_GOLD_BASE = 20; // Vàng cơ bản mỗi người khi hạ trùm (chỉnh ở đây)
                  const BM_GOLD_POOL_PER_PLAYER = 20; // Quỹ vàng chia theo % sát thương = số này x số người
                  const BM_DEAD_MULT_MIN = 0.3; // Hệ số vàng của người chết sớm nhất
                  const BM_DEAD_MULT_MAX = 0.8; // Hệ số vàng của người chết muộn (người sống đến cuối = 1.0)
                  const BM_LOSE_GOLD = 0; // Vàng khi thua
                  // BM_DAILY_GOLD_CAP: trần/ngày giờ tính động bằng mgGameCap() (khối CÂN BẰNG THƯỞNG MINIGAME), thưởng nhân theo mgUnit()
                  const BM_TURN = []; // Thêm máy chủ TURN nếu có: [{urls:"turn:...",username:"..",credential:".."}]
				  const BM_VIEW = 11; // Số ô nhìn thấy mỗi chiều (nhỏ hơn = ô to hơn, 9-11 là hợp lý)
				  const BM_ROOM_LIMIT = 2; // Mỗi người được tạo tối đa bấy nhiêu phòng...
				  const BM_ROOM_WINDOW_SEC = 90; // ...trong khoảng thời gian này (giây)
				  const BM_BOMB_FUSE = 2.9;
                  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                  const W = 15, H = 15;
                  const EM = ["🐼", "🐯", "🐱", "🐶","🐰", "🐻", "🐹", "🐺"];
                  const MT = { e: { em: "🐌", hp: 20, sp: 0.5 }, m: { em: "👻", hp: 40, sp: 0.7 }, h: { em: "😈", hp: 60, sp: 1.1 }, B: { em: "🐲", sp: 1.4 } };
                  const IT = { b: "\u{1F9E8}", r: "\u{1F4A5}", s: "\u{1F45F}", h: "\u2764\uFE0F" };
                  const D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
                  const ICE = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" }].concat(BM_TURN) };
                  const $ = (id) => document.getElementById(id);
                  const R2 = (x) => Math.round(x * 100) / 100;
                  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
                  let G = null, net = null, V = null, meta = [], me = 0, playing = false, raf = 0, credited = false, ended = false, DT = 1 / 30, SM = {}, hudN = 0;
				  let CAM = null;
				  let lastSnap = 0;
                  let inp = { dx: 0, dy: 0 }, pad = null, ks = [];

                  // ---------- GIAO DIỆN ----------
                  const st = document.createElement("style");
                  st.textContent = `#mg_bm.bm-full{position:fixed;inset:0;z-index:2147483000;margin:0;border-radius:0;overflow-y:auto;background:#fff;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px calc(env(safe-area-inset-bottom,0px) + 8px);box-sizing:border-box}
.bm-full .bm-wrap,.bm-full .bm-ctl{max-width:none}
@media (orientation:landscape){.bm-full .bm-wrap{max-width:calc((100vh - 130px) * 1)}}.bm-hud{display:flex;gap:6px;flex-wrap:wrap;font-size:13px;font-weight:700;margin:8px 0 4px;align-items:center}
               .bm-hud span{background:#fff;border:1px solid var(--line);border-radius:8px;padding:2px 7px}
               .bm-boss{height:14px;background:#4e342e;border-radius:8px;overflow:hidden;margin:2px 0 6px;display:none}.bm-boss>div{height:100%;background:#e53935;transition:width .2s}
               .bm-wrap{position:relative;max-width:520px;margin:0 auto}.bm-wrap canvas{width:100%;height:auto;display:block;border-radius:10px;touch-action:none}
               .bm-ban{position:absolute;left:0;right:0;top:40%;text-align:center;font:700 20px var(--display);color:#fff;text-shadow:0 2px 6px #000;pointer-events:none}
               .bm-ctl{display:flex;justify-content:space-between;align-items:center;max-width:520px;margin:10px auto 0;touch-action:none;user-select:none;-webkit-user-select:none}
               .bm-pad{display:grid;grid-template-columns:repeat(3,54px);grid-template-rows:repeat(3,54px);gap:4px}
               .bm-pad button,.bm-bomb{border:0;border-radius:14px;background:#2b8a3e;color:#fff;font-size:22px;touch-action:none}
               .bm-pad{touch-action:none;user-select:none;-webkit-user-select:none}.bm-pad button.on{background:#1b5e20;box-shadow:inset 0 0 0 3px #a5d6a7}
               .bm-bomb{width:92px;height:92px;border-radius:50%;font-size:40px;background:#e53935}
               .bm-btns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:10px 0}.bm-btns input{padding:9px;border:1px solid var(--line);border-radius:10px;width:110px;text-transform:uppercase;text-align:center;font:inherit}
               .bm-code{font:800 34px var(--display);letter-spacing:6px;text-align:center}.bm-tb{width:100%;border-collapse:collapse;font-size:13px;margin-top:6px}.bm-tb td,.bm-tb th{padding:4px;border-bottom:1px solid var(--line);text-align:center}`;
                  document.head.appendChild(st);
                  const card = document.createElement("div");
                  card.className = "card";
                  card.id = "mg_bm";
                  card.style.display = "none";
                  card.innerHTML = `<div class="row-between"><button class="ghost" onclick="bmClose()" style="padding:4px 10px">&#8592; Quay lại</button><b style="font-family:var(--display)">💣 Đặt Bom Diệt Trùm</b></div>
               <div id="bmLobby"></div>
               <div id="bmPlay" style="display:none"><div class="bm-hud" id="bmHud"></div><div class="bm-boss" id="bmBoss"><div></div></div>
               <div class="bm-wrap"><canvas id="bmCv"></canvas><div class="bm-ban" id="bmBan"></div></div>
               <div class="bm-ctl"><div class="bm-pad"><span></span><button data-d="0,-1">▲</button><span></span><button data-d="-1,0">◀</button><span></span><button data-d="1,0">▶</button><span></span><button data-d="0,1">▼</button><span></span></div><button class="bm-bomb" id="bmBombBtn">💣</button></div>
               <div class="mem-result" id="bmRes" style="display:none"></div>`;
                  $("panel-minigame").appendChild(card);
                  const BM_NEW_BADGE = true; // true = hiện nhãn MỚI! nhấp nháy; false = tắt
				const st2 = document.createElement("style");
				st2.textContent = `.bm-new{position:absolute;top:-6px;right:0;background:#e53935;color:#fff;font:800 10px var(--display);padding:2px 6px;border-radius:8px;box-shadow:0 0 0 2px #fff;animation:bmBlink .8s infinite;pointer-events:none;z-index:2}
				@keyframes bmBlink{0%,100%{opacity:1;transform:scale(1) rotate(-8deg)}50%{opacity:.25;transform:scale(1.15) rotate(-8deg)}}
				.bm-hot .mg-ico{animation:bmBounce 1.2s infinite}
				@keyframes bmBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}`;
				document.head.appendChild(st2);
				const btn = document.createElement("button");
				btn.className = "mg-app";
				const seen = (() => { try { return localStorage.getItem("bm_new_seen") === "1"; } catch (e) { return false; } })();
				const showNew = BM_NEW_BADGE && !seen;
				if (showNew) btn.classList.add("bm-hot");
				btn.onclick = () => {
				   const b = btn.querySelector(".bm-new");
				   if (b) b.remove();
				   btn.classList.remove("bm-hot");
				   try { localStorage.setItem("bm_new_seen", "1"); } catch (e) {}
				   window.bmOpen();
				};
				btn.innerHTML = '<span class="mg-ico">💣</span><span class="mg-name">Đặt Bom Diệt Trùm</span>' + (showNew ? '<span class="bm-new">MỚI!</span>' : "");
				const apps = document.querySelector("#mgLauncher .mg-apps");
				const first = apps.firstElementChild;
				apps.insertBefore(btn, first);
				apps.appendChild(first);

                  const lob = (h) => ($("bmLobby").innerHTML = h);
                  const uid = () => (currentUser ? currentUser.uid : "solo");
                  const myName = () => (currentUser && (currentUser.displayName || currentUser.email)) || "Nông dân";
                  function showLobbyUI() {
                     $("bmLobby").style.display = "block";
                     $("bmPlay").style.display = "none";
                     $("bmRes").style.display = "none";
                  }
                  function home(note) {
                     showLobbyUI();
                     lob(`${note ? `<div style="text-align:center;color:#c62828;margin:8px 0">${note}</div>` : ""}
               <div style="text-align:center;font-size:13px;margin:10px 0">1 người tự chơi hoặc 2-6 người vào 1 phòng, hạ trùm trong ${Math.round(BM_TIME / 60)} phút (chơi 1 người: ${Math.round(BM_SOLO_TIME / 60)} phút) để nhận 🪙 Vàng!</div>
               ${coopDailyLine(mgDailyInfoKey("bm"))}
               <div data-mpbanner style="display:none;text-align:center;background:#fff3e0;color:#e65100;border:1px solid #ffb74d;border-radius:10px;padding:8px 10px;margin:8px 0;font-weight:700;font-size:13px">📶 Bạn đang dùng mạng 3G/4G/5G - chế độ nhiều người chỉ chơi được bằng Wi-Fi. Bạn vẫn có thể chơi 1 người.</div>
               <div class="bm-btns"><button class="primary" data-mp onclick="bmCreate()">🏠 Tạo phòng</button></div>
               <div class="bm-btns"><input id="bmCode" data-mp maxlength="4" inputmode="numeric" placeholder="MÃ PHÒNG"><button class="primary" data-mp onclick="bmJoin()">🚪 Vào phòng</button></div>
               <div class="bm-btns"><button class="primary" onclick="bmSolo()">🎮 Chơi 1 người (có thưởng 🪙)</button></div>`);
                     mpNet.sync(card);
                  }
                  window.bmOpen = function () {
                     $("mgLauncher").style.display = "none";
                     card.style.display = "block";
					 card.classList.add("bm-full");
					 document.body.style.overflow = "hidden";
                     home();
                     window.scrollTo({ top: 0, behavior: "smooth" });
                  };
                  window.bmClose = function () {
                     bmLeave();
					 card.classList.remove("bm-full");
					document.body.style.overflow = "";
					if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
                     card.style.display = "none";
                     $("mgLauncher").style.display = "block";
                  };
                  function bmLeave() {
                     playing = false;
                     cancelAnimationFrame(raf);
                     if (G) { clearInterval(G.i1); clearInterval(G.i2); }
                     if (net) {
                        try { net.unsub && net.unsub(); } catch (e) {}
                        try {
                           if (net.host) {
                              Object.keys(net.peers).forEach((u) => { try { net.peers[u].pc.close(); } catch (e) {} window.FB.deleteDoc(window.FB.doc(db, "bm_rooms", net.code, "sig", u)).catch(() => {}); });
                              window.FB.deleteDoc(window.FB.doc(db, "bm_rooms", net.code)).catch(() => {});
                           } else {
                              net.pc.close();
                              window.FB.deleteDoc(window.FB.doc(db, "bm_rooms", net.code, "sig", uid())).catch(() => {});
                           }
                        } catch (e) {}
                     }
                     net = null; G = null; V = null; SM = {}; inp = { dx: 0, dy: 0 }; ks = []; pad = null;
                  }
                  window.bmLeave = function () { bmLeave(); home(); };
                  mpNet.watch((cell) => { if (card.style.display === "none") return; if (cell && net && !net.solo) { bmLeave(); home(mpNet.kick); } else mpNet.sync(card); });

                  // ---------- MẠNG ----------
                  const ready = () => {
                     if (mpNet.cellular()) { home(mpNet.msg); return false; }
                     if (!currentUser || !db || !window.FB) { alert("Vui lòng đăng nhập để chơi nhiều người!"); return false; }
                     return true;
                  };
                  function waitIce(pc) {
                     return new Promise((r) => {
                        if (pc.iceGatheringState === "complete") return r();
                        const f = () => { if (pc.iceGatheringState === "complete") { pc.removeEventListener("icegatheringstatechange", f); r(); } };
                        pc.addEventListener("icegatheringstatechange", f);
                        setTimeout(r, 4000);
                     });
                  }
                  const openPeers = () => Object.keys(net.peers).filter((u) => net.peers[u].ch && net.peers[u].ch.readyState === "open");
                  function bcast(o) {
                     const s = JSON.stringify(o);
                     const fast = !!o && o.t === "s" && !o.pz && s.length < 12000;
                  openPeers().forEach((u) => {
                     const P = net.peers[u];
                     try {
                        const useFast = fast && P.chS && P.chS.readyState === "open";
                        if (useFast && P.chS.bufferedAmount > 32768) return; // nghẽn: bỏ khung cũ, chờ khung mới
                        (useFast ? P.chS : P.ch).send(s);
                     } catch (e) {}
                  });
                  }
                  function lobbyList() {
                     return [{ n: myName(), e: EM[0] }].concat(openPeers().map((u, i) => ({ n: net.peers[u].n, e: EM[i + 1] })));
                  }
                  function renderLobby(list, isHost) {
                     lob(`<div style="text-align:center;font-size:12px;color:#c62828">Chủ phòng hãy giữ màn hình game luôn mở nhé!</div><br/><div style="text-align:center;font-size:12px;color:var(--muted);margin-top:8px">Mã phòng (gửi cho bạn bè)</div><div class="bm-code">${net.code}</div>
               <div style="text-align:center;font-size:15px;margin:8px 0">${list.map((p) => `${p.e} ${esc(p.n)}`).join("<br>")}</div>
               <div class="bm-btns">${isHost ? `<button class="primary" onclick="bmStart()" ${list.length < 2 ? "disabled" : ""}>▶ Bắt đầu (${list.length}/6)</button>` : `<span>Đang chờ chủ phòng bắt đầu...</span>`}<button class="ghost" onclick="bmLeave()">Thoát phòng</button></div>`);
                  }
                  function sendLobby() {
                     const l = lobbyList();
                     bcast({ t: "lobby", pl: l });
                     if (!G) renderLobby(l, true);
                  }
                  window.bmCreate = async function () {
                     if (!ready()) return;
					 const t0 = Date.now();
					let hist = [];
					try { hist = JSON.parse(localStorage.getItem("bm_room_hist") || "[]"); } catch (e) {}
					hist = hist.filter((t) => t0 - t < BM_ROOM_WINDOW_SEC * 1000);
					if (hist.length >= BM_ROOM_LIMIT) {
					   const wait = Math.ceil((BM_ROOM_WINDOW_SEC * 1000 - (t0 - hist[0])) / 1000);
					   return home("Bạn tạo phòng quá nhanh, thử lại sau " + wait + " giây.");
					}
					hist.push(t0);
					try { localStorage.setItem("bm_room_hist", JSON.stringify(hist)); } catch (e) {}	
                     const A = "0123456789";
					 let code = "";
					 for (let i = 0; i < 4; i++) code += A[Math.floor(Math.random() * A.length)];
                     try {
                        await window.FB.setDoc(window.FB.doc(db, "bm_rooms", code), { host: uid(), name: myName(), status: "open", at: window.FB.serverTimestamp() });
                     } catch (e) { return home("Không tạo được phòng (kiểm tra mạng / quyền Firestore)."); }
                     net = { host: true, code, peers: {} };
                     net.unsub = window.FB.onSnapshot(window.FB.collection(db, "bm_rooms", code, "sig"), (sn) =>
                        sn.docChanges().forEach((c) => {
                           const d = c.doc.data(), u = c.doc.id;
                           if (!d || !d.offer || d.answer || G) return;
                           const old = net.peers[u];
                           if (old && old.ch && old.ch.readyState === "open") return;
                           if (!old && Object.keys(net.peers).length >= 5) return;
                           hostAccept(u, d);
                        }));
                     sendLobby();
                  };
                  async function hostAccept(u, d) {
                     try {
                        if (net.peers[u]) try { net.peers[u].pc.close(); } catch (e) {}
                        const pc = new RTCPeerConnection(ICE), P = (net.peers[u] = { pc, n: d.name || "Nông dân", ch: null });
                        pc.ondatachannel = (e) => {
                           if (e.channel.label === "s") { P.chS = e.channel; return; }
                     const ch = (P.ch = e.channel);
                           ch.onopen = () => sendLobby();
                           ch.onmessage = (m) => onHost(u, JSON.parse(m.data));
                           ch.onclose = () => peerGone(u);
                        };
                        await pc.setRemoteDescription(JSON.parse(d.offer));
                        await pc.setLocalDescription(await pc.createAnswer());
                        await waitIce(pc);
                        await window.FB.setDoc(window.FB.doc(db, "bm_rooms", net.code, "sig", u), { answer: JSON.stringify(pc.localDescription) }, { merge: true });
                     } catch (e) { console.debug("bm accept", e); }
                  }
                  function peerGone(u) {
                     if (!net || !net.peers[u]) return;
                     if (G && !G.over) {
                        const p = G.pl.find((x) => x.u === u);
                        if (p && p.alive) { p.alive = false; p.lv = 0; p.dead = G.t; say(p.e + " đã mất kết nối"); }
                     } else if (!G) { delete net.peers[u]; sendLobby(); }
                  }
                  function onHost(u, m) {
                     if (!G || m.t !== "in") return;
                     const p = G.pl.find((x) => x.u === u);
                     if (!p) return;
                     p.dx = Math.sign(m.dx | 0); p.dy = Math.sign(m.dy | 0);
                     if (m.b) p.wb = 1;
                  }
                  window.bmJoin = async function () {
                     if (!ready()) return;
                     const code = ($("bmCode").value || "").trim().toUpperCase();
                     if (code.length < 4) return home("Nhập mã phòng 4 chữ số.");
                     lob('<div style="text-align:center;margin:14px"><i class="fa-solid fa-spinner fa-spin"></i> Đang kết nối...</div>');
                     try {
                        const rs = await window.FB.getDoc(window.FB.doc(db, "bm_rooms", code));
                        if (!rs.exists() || rs.data().status !== "open") return home("Không tìm thấy phòng hoặc phòng đã bắt đầu.");
                        if (rs.data().game && rs.data().game !== "bm") return home("Mã phòng này thuộc trò khác, không phải Đặt Bom Diệt Trùm.");
                        const pc = new RTCPeerConnection(ICE), ch = pc.createDataChannel("g"), chS = pc.createDataChannel("s", { ordered: false, maxRetransmits: 0 });
                        net = { host: false, code, pc, ch, chS };
                        ch.onmessage = (m) => onGuest(JSON.parse(m.data)); chS.onmessage = (m) => onGuest(JSON.parse(m.data));
                        ch.onclose = () => { if (net && !ended && !credited) { playing = false; cancelAnimationFrame(raf); showEnd({ win: false, r: [], lost: 1 }); } };
                        await pc.setLocalDescription(await pc.createOffer());
                        await waitIce(pc);
                        const ref = window.FB.doc(db, "bm_rooms", code, "sig", uid());
                        await window.FB.setDoc(ref, { offer: JSON.stringify(pc.localDescription), name: myName() });
                        net.unsub = window.FB.onSnapshot(ref, (s) => {
                           const d = s.data();
                           if (d && d.answer && !net.ans) { net.ans = 1; pc.setRemoteDescription(JSON.parse(d.answer)).catch(() => {}); }
                        });
                        setTimeout(() => { if (net && !net.host && ch.readyState !== "open") { bmLeave(); home("Không kết nối được tới phòng (mạng có thể chặn P2P). Thử lại nhé."); } }, 15000);
                     } catch (e) { bmLeave(); home("Lỗi kết nối phòng."); }
                  };
                  function onGuest(m) {
                     if (m.t === "lobby") renderLobby(m.pl, false);
                     else if (m.t === "start") { meta = m.pl; me = m.you; beginView(); }
                     else if (m.t === "s") { V = m; lastSnap = performance.now(); }
                     else if (m.t === "end") { ended = true; showEnd(m); }
                  }

                  // ---------- LUẬT CHƠI (chạy trên máy chủ phòng) ----------
                  const gv = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? -1 : G.gr[y * W + x]);
                  const say = (t) => { G.msg = t; G.msgT = G.t; };
                  function mkGame(list, solo) {
                     const sp = [[0, 0], [W - 1, H - 1], [W - 1, 0], [0, H - 1], [(W >> 1) & ~1, 0], [(W >> 1) & ~1, H - 1]];
					const gr = [];
					for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
					   let v = 0;
					   if (x % 2 === 1 && y % 2 === 1) v = 1;
					   else if (sp.every((s) => Math.abs(s[0] - x) + Math.abs(s[1] - y) > 3) && Math.random() < 0.6) v = 2;
					   gr.push(v);
					}
                     G = { t: 0, gr, bo: [], fl: {}, it: [], mo: [], nid: 1, msg: "", msgT: -9, over: 0, solo, bossIn: 0, spT: 8,
                        pl: list.map((l, i) => ({ u: l.u, n: l.n, e: EM[i], x: sp[i][0] + 0.5, y: sp[i][1] + 0.5, lv: BM_LIVES, bm: 1, cur: 0, rg: 2, sp: 3.6, dx: 0, dy: 0, wb: 0, inv: 0, alive: 1, dmg: 0, dead: 0 })) };
                     const free = [];
                     for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (gr[y * W + x] === 0 && sp.every((s) => Math.abs(s[0] - x) + Math.abs(s[1] - y) > 6)) free.push([x, y]);
                     [["e", 7], ["m", 4], ["h", 3]].forEach(([k, c]) => { for (let i = 0; i < c && free.length; i++) { const [x, y] = free.splice(Math.floor(Math.random() * free.length), 1)[0]; spawn(k, x, y); } });
                  }
                  function spawn(k, x, y) {
                     const hp = k === "B" ? BM_BOSS_HP_PER_PLAYER * Math.max(2, G.pl.length) : MT[k].hp;
                     const m = { id: G.nid++, k, x: x + 0.5, y: y + 0.5, tx: x, ty: y, px: x, py: y, hp, mx: hp, inv: 0, pc: k === "B", dash: 0, dashAt: G.t + 5 };
                     G.mo.push(m);
                     return m;
                  }
                  const ov = (x, y, r, b) => Math.abs(x - (b.x + 0.5)) < 0.5 + r && Math.abs(y - (b.y + 0.5)) < 0.5 + r;
                  function wallHit(x, y, r, pc) {
                     for (const cx of [x - r, x + r]) for (const cy of [y - r, y + r]) {
                        const v = gv(Math.floor(cx), Math.floor(cy));
                        if (v === 1 || v < 0 || (v === 2 && !pc)) return true;
                     }
                     return false;
                  }
                  function hit(e, x, y, r) {
                     if (wallHit(x, y, r, e.pc)) return true;
                     if (e.pc) return false;
                     for (const b of G.bo) if (ov(x, y, r, b) && !ov(e.x, e.y, r, b)) return true;
                     return false;
                  }
                  function addFl(x, y, u) { G.fl[y * W + x] = { u, exp: G.t + 0.5 }; }
                  function crate(x, y) {
                     G.gr[y * W + x] = 0;
                     if (Math.random() < 0.3) G.it.push({ x, y, k: "brsh"[Math.floor(Math.random() * 4)] });
                  }
                  function blast(b0) {
                     const q = [b0];
                     while (q.length) {
                        const b = q.pop();
                        if (b.dead) continue;
                        b.dead = 1;
                        const o = G.pl.find((p) => p.u === b.u);
                        if (o) o.cur = Math.max(0, o.cur - 1);
                        addFl(b.x, b.y, b.u);
                        D4.forEach(([dx, dy]) => {
                           for (let k = 1; k <= b.r; k++) {
                              const x = b.x + dx * k, y = b.y + dy * k, v = gv(x, y);
                              if (v === 1 || v < 0) break;
                              addFl(x, y, b.u);
                              if (v === 2) { crate(x, y); break; }
                              const ob = G.bo.find((c) => !c.dead && c.x === x && c.y === y);
                              if (ob) q.push(ob);
                           }
                        });
                     }
                     G.bo = G.bo.filter((b) => !b.dead);
                  }
                  function movePlayer(p) {
                     if (!p.alive) return;
                     if (p.wb) {
                        p.wb = 0;
                        const tx = Math.floor(p.x), ty = Math.floor(p.y);
                        if (p.cur < p.bm && gv(tx, ty) === 0 && !G.bo.some((b) => b.x === tx && b.y === ty)) { G.bo.push({ x: tx, y: ty, u: p.u, r: p.rg, t: BM_BOMB_FUSE}); p.cur++; }
                     }
                     let { dx, dy } = p;
                     if (dx && !dy) p.ls = "x"; else if (dy && !dx) p.ls = "y"; // nhớ hướng đơn gần nhất người chơi giữ
                     if (dx && dy) {
                        // Lướt chéo (giữ 2 hướng): ưu tiên RẼ sang hướng mới nếu ô bên đó trống và đã gần đúng làn; không thì đi tiếp hướng cũ
                        const cx = Math.floor(p.x), cy = Math.floor(p.y);
                        const canX = freeT(cx + dx, cy, false, false) && Math.abs(cy + 0.5 - p.y) <= 0.4;
                        const canY = freeT(cx, cy + dy, false, false) && Math.abs(cx + 0.5 - p.x) <= 0.4;
                        const pref = p.ls === "x" ? "y" : "x"; // hướng MỚI so với hướng đơn trước đó
                        const axis = (pref === "x" ? canX : canY) ? pref : pref === "x" ? "y" : "x";
                        if (axis === "x") dy = 0; else dx = 0;
                     }
                     if (!dx && !dy) return;
                     const s = p.sp * DT, r = 0.34;
                     if (dx) { const off = Math.floor(p.y) + 0.5 - p.y, ny = p.y + Math.sign(off) * Math.min(Math.abs(off), s); if (!hit(p, p.x, ny, r)) p.y = ny; }
                     else { const off = Math.floor(p.x) + 0.5 - p.x, nx = p.x + Math.sign(off) * Math.min(Math.abs(off), s); if (!hit(p, nx, p.y, r)) p.x = nx; }
                     const nx = p.x + dx * s, ny = p.y + dy * s;
                     if (!hit(p, nx, ny, r)) { p.x = nx; p.y = ny; }
                     G.it = G.it.filter((i) => {
                        if (Math.hypot(p.x - i.x - 0.5, p.y - i.y - 0.5) > 0.6) return true;
                        if (i.k === "b") p.bm = Math.min(5, p.bm + 1);
                        else if (i.k === "r") p.rg = Math.min(7, p.rg + 1);
                        else if (i.k === "s") p.sp = Math.min(6, p.sp + 0.5);
                        else p.lv = Math.min(BM_LIVES, p.lv + 1);
                        return false;
                     });
                  }
                  const freeT = (x, y, pc, avoid) => {
                     const v = gv(x, y);
                     if (v < 0 || v === 1 || (v === 2 && !pc)) return false;
                     if (!pc && G.bo.some((b) => b.x === x && b.y === y)) return false;
                     if (avoid && G.fl[y * W + x]) return false;
                     return true;
                  };
                  function bfs(sx, sy, tx, ty, pc, avoid) {
                     const prev = new Int16Array(W * H).fill(-2), s = sy * W + sx, q = [s];
                     prev[s] = -1;
                     for (let i = 0; i < q.length; i++) {
                        const c = q[i], cx = c % W, cy = (c / W) | 0;
                        if (cx === tx && cy === ty) { let k = c; while (prev[k] !== s && prev[k] >= 0) k = prev[k]; return [k % W, (k / W) | 0]; }
                        for (const [dx, dy] of D4) {
                           const x = cx + dx, y = cy + dy, n = y * W + x;
                           if (x < 0 || y < 0 || x >= W || y >= H || prev[n] !== -2) continue;
                           if (!(x === tx && y === ty) && !freeT(x, y, pc, avoid)) continue;
                           prev[n] = c; q.push(n);
                        }
                     }
                     return null;
                  }
                  function nearest(m) {
                     let best = null, bd = 1e9;
                     G.pl.forEach((p) => { if (!p.alive) return; const d = Math.abs(p.x - m.x) + Math.abs(p.y - m.y); if (d < bd) { bd = d; best = p; } });
                     return best ? { p: best, d: bd } : null;
                  }
                  function pick(m) {
                     const cx = Math.floor(m.x), cy = Math.floor(m.y);
                     let c = D4.map(([dx, dy]) => [cx + dx, cy + dy, dx, dy]).filter(([x, y]) => freeT(x, y, m.pc, false));
                     if (!c.length) { m.tx = cx; m.ty = cy; return; }
                     const nr = nearest(m);
                     let t = null;
                     if ((m.k === "h" || m.k === "B") && nr) {
                        t = bfs(cx, cy, Math.floor(nr.p.x), Math.floor(nr.p.y), m.pc, true);
                        if (t && !m.pc && (G.fl[t[1] * W + t[0]] || !freeT(t[0], t[1], false, false))) t = null;
                     }
                     if (!t && m.k !== "e" && nr && (m.k !== "m" || (nr.d < 7 && Math.random() < 0.7))) {
                        c.sort((a, b) => Math.abs(a[0] + 0.5 - nr.p.x) + Math.abs(a[1] + 0.5 - nr.p.y) - (Math.abs(b[0] + 0.5 - nr.p.x) + Math.abs(b[1] + 0.5 - nr.p.y)));
                        t = c[0];
                     }
                     if (!t) {
                        const nb = c.filter(([, , dx, dy]) => !(dx === -m.ldx && dy === -m.ldy));
                        t = (nb.length ? nb : c)[Math.floor(Math.random() * (nb.length || c.length))];
                     }
                     m.ldx = Math.sign(t[0] - cx); m.ldy = Math.sign(t[1] - cy);
					 m.px = cx; m.py = cy;
                     m.tx = t[0]; m.ty = t[1];
                     if (m.pc && gv(m.tx, m.ty) === 2) crate(m.tx, m.ty);
                  }
                  function moveMon(m) {
                     let sp = MT[m.k].sp;
                     if (m.k === "B") {
                        if (G.t > m.dashAt) { m.dash = G.t + 1.2; m.dashAt = G.t + 9; say("🐲 Trùm lao tới!"); }
                        if (G.t < m.dash) sp *= 2.4;
                        if (m.hp < m.mx / 2) sp *= 1.35;
                     }
                     let d = sp * DT;
					 if (!m.pc && G.bo.some((b) => b.x === m.tx && b.y === m.ty)) { m.tx = m.px; m.ty = m.py; }
                     while (d > 0) {
                        const cx = m.tx + 0.5, cy = m.ty + 0.5, vx = cx - m.x, vy = cy - m.y, dist = Math.hypot(vx, vy);
                        if (dist <= d) {
                           m.x = cx; m.y = cy; d -= dist; pick(m);
                           if (m.tx === Math.floor(m.x) && m.ty === Math.floor(m.y)) break;
                        } else { m.x += (vx / dist) * d; m.y += (vy / dist) * d; d = 0; }
                     }
                  }
                  function hurt(p) {
                     if (!p.alive || G.t < p.inv) return;
                     p.lv--; p.inv = G.t + 2;
                     if (p.lv <= 0) { p.alive = false; p.dead = G.t; say(p.e + " " + p.n + " đã hết mạng!"); }
                  }
                  function tick(now) {
                     const g = G;
                     if (!g || g.over) return;
					 if (g.paused) { g.last = now; return; }
                     DT = Math.min(0.1, (now - (g.last || now)) / 1000); g.last = now;
                     g.t += DT;
                     g.pl.forEach(movePlayer);
                     g.bo.forEach((b) => (b.t -= DT));
                     g.bo.filter((b) => b.t <= 0).forEach((b) => !b.dead && blast(b));
                     Object.keys(g.fl).forEach((k) => g.fl[k].exp < g.t && delete g.fl[k]);
                     g.mo.forEach(moveMon);
                     g.mo.forEach((m) => {
                        const big = m.k === "B";
                        let hitF = null;
                        for (const k in g.fl) {
                           const fx = (k % W) + 0.5, fy = ((k / W) | 0) + 0.5;
                           if (big ? Math.hypot(fx - m.x, fy - m.y) < 1.15 : Math.floor(m.x) === (k % W) && Math.floor(m.y) === ((k / W) | 0)) { hitF = g.fl[k]; break; }
                        }
                        if (hitF && g.t >= m.inv) {
                           const dmg = big ? BM_BOSS_DMG : BM_DMG, ap = Math.min(m.hp, dmg), o = g.pl.find((p) => p.u === hitF.u);
                           m.hp -= dmg; m.inv = g.t + (big ? 0.45 : 0.5);
                           if (o) o.dmg += ap;
                        }
                        g.pl.forEach((p) => { if (Math.hypot(p.x - m.x, p.y - m.y) < (big ? 0.95 : 0.6)) hurt(p); });
                     });
                     g.pl.forEach((p) => { if (p.alive && g.fl[Math.floor(p.y) * W + Math.floor(p.x)]) hurt(p); });
                     g.mo = g.mo.filter((m) => m.hp > 0);
                     if (!g.bossIn && g.t >= (g.solo ? BM_SOLO_BOSS_AT : BM_BOSS_AT)) {
                        g.bossIn = 1;
                        const bx = Math.floor(W / 2), by = Math.floor(H / 2);
						for (let y = by - 1; y <= by + 1; y++) for (let x = bx - 1; x <= bx + 1; x++) if (g.gr[y * W + x] === 2) g.gr[y * W + x] = 0;
						spawn("B", bx, by); say("🐲 TRÙM CUỐI XUẤT HIỆN!");
                     }
                     if (g.t >= g.spT) {
                        g.spT += 11;
                        if (g.mo.filter((m) => m.k !== "B").length < 12) {
                           const c = [];
                           for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (g.gr[y * W + x] === 0 && g.pl.every((p) => !p.alive || Math.abs(p.x - x) + Math.abs(p.y - y) > 6)) c.push([x, y]);
                           if (c.length) { const [x, y] = c[Math.floor(Math.random() * c.length)], r = Math.random(); spawn(r < 0.5 ? "e" : r < 0.8 ? "m" : "h", x, y); }
                        }
                     }
                     if (g.bossIn && !g.mo.some((m) => m.k === "B")) return finish(true);
                     if (g.t >= (g.solo ? BM_SOLO_TIME : BM_TIME) || g.pl.every((p) => !p.alive)) finish(false);
                  }
                  function snap() {
                     const g = G;
                     return { t: "s", tm: R2(g.t), gr: g.gr, pl: g.pl.map((p) => [R2(p.x), R2(p.y), p.lv, p.alive ? 1 : 0, p.inv > g.t ? 1 : 0, Math.round(p.dmg)]),
                        mo: g.mo.map((m) => [m.id, m.k, R2(m.x), R2(m.y), m.hp, m.mx]), bo: g.bo.map((b) => [b.x, b.y]), fl: Object.keys(g.fl).map(Number),
                        it: g.it.map((i) => [i.x, i.y, i.k]), ms: g.msg, mt: g.msgT };
                  }
                  function finish(win) {
                     const g = G;
                     g.over = 1; clearInterval(g.i1); clearInterval(g.i2);
                     const tot = g.pl.reduce((s, p) => s + p.dmg, 0) || 1;
                     const r = g.pl.map((p) => {
                        let gold = 0;
                        // Chơi 1 người cũng được thưởng (công thức như nhóm, 1 người = nhận toàn bộ quỹ); vẫn bị giới hạn vàng/ngày ở showEnd
                        if (win) {
                           const mu = p.alive ? 1 : BM_DEAD_MULT_MIN + (BM_DEAD_MULT_MAX - BM_DEAD_MULT_MIN) * Math.min(1, p.dead / Math.max(1, g.t));
                           gold = Math.round((BM_GOLD_BASE + BM_GOLD_POOL_PER_PLAYER * g.pl.length * (p.dmg / tot)) * mu);
                        } else gold = BM_LOSE_GOLD;
                        return { u: p.u, n: p.n, e: p.e, lv: p.lv, dmg: Math.round(p.dmg), al: p.alive ? 1 : 0, g: gold };
                     });
                     const m = { t: "end", win, r, solo: g.solo };
                     if (net && net.host) bcast(m);
                     ended = true;
                     showEnd(m);
                  }

                  // ---------- BẮT ĐẦU / HIỂN THỊ ----------
                  window.bmSolo = function () {
                     bmLeave();
                     net = { host: true, solo: 1, peers: {}, code: "-" };
                     startGame([{ u: uid(), n: myName() }], true);
                  };
                  window.bmStart = function () {
                     if (!net || !net.host) return;
                     const ps = openPeers();
                     if (!ps.length) return;
                     const list = [{ u: uid(), n: myName() }].concat(ps.map((u) => ({ u, n: net.peers[u].n })));
                     window.FB.setDoc(window.FB.doc(db, "bm_rooms", net.code), { status: "playing" }, { merge: true }).catch(() => {});
                     startGame(list, false);
                  };
                  function startGame(list, solo) {
                     mkGame(list, solo);
                     meta = G.pl.map((p) => ({ n: p.n, e: p.e }));
                     me = 0;
                     if (!solo) ps_start(list);
                     beginView();
                     G.last = performance.now();
                     G.i1 = setInterval(() => tick(performance.now()), 33);
                     G.i2 = setInterval(() => { if (!G || G.over) return; const s = snap(); bcast(Object.assign({}, s, { gr: s.gr.join("") })); }, 45);
                  }
                  function ps_start(list) {
                     list.forEach((l, i) => { if (i > 0) { try { net.peers[l.u].ch.send(JSON.stringify({ t: "start", you: i, pl: meta })); } catch (e) {} } });
                  }
                  function beginView() {
                     credited = false; ended = false; playing = true; SM = {}; V = null; CAM = null;
					 try { navigator.wakeLock && navigator.wakeLock.request("screen"); } catch (e) {}
                     $("bmLobby").style.display = "none";
                     $("bmRes").style.display = "none";
                     $("bmPlay").style.display = "block";
                     cancelAnimationFrame(raf);
                     loop();
                  }
                  function sendIn(b) {
                     if (!playing) return;
                     if (net && net.host) { const p = G && G.pl[0]; if (p) { p.dx = inp.dx; p.dy = inp.dy; if (b) p.wb = 1; } }
                     else if (net && net.ch && net.ch.readyState === "open") net.ch.send(JSON.stringify({ t: "in", dx: inp.dx, dy: inp.dy, b }));
                  }
                  function applyIn() {
                     const K = { ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0], ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1] };
                     const k = ks.length ? K[ks[ks.length - 1]] : null, d = pad || (k ? { dx: k[0], dy: k[1] } : { dx: 0, dy: 0 });
                     if (d.dx !== inp.dx || d.dy !== inp.dy) { inp = d; sendIn(0); }
                  }
                  // Pad cảm ứng kiểu "lướt": đặt ngón vào pad rồi trượt tới đâu, hướng đổi theo tới đó (kể cả chéo, kể cả trượt ra ngoài pad)
                  const padEl = card.querySelector(".bm-pad"), padBtns = Array.from(padEl.querySelectorAll("button"));
                  let padId = null;
                  const padDir = (e) => {
                     const r = padEl.getBoundingClientRect(), vx = e.clientX - (r.left + r.width / 2), vy = e.clientY - (r.top + r.height / 2), m = Math.hypot(vx, vy);
                     if (m < r.width * 0.12) return null; // vùng chết ở giữa
                     return { dx: Math.abs(vx) >= m * 0.38 ? Math.sign(vx) : 0, dy: Math.abs(vy) >= m * 0.38 ? Math.sign(vy) : 0 };
                  };
                  const padSet = (e) => {
                     pad = padDir(e);
                     padBtns.forEach((b) => { const [x, y] = b.dataset.d.split(",").map(Number); b.classList.toggle("on", !!pad && ((x !== 0 && x === pad.dx) || (y !== 0 && y === pad.dy))); });
                     applyIn();
                  };
                  const padEnd = (e) => {
                     if (e.pointerId !== padId) return;
                     padId = null; pad = null;
                     padBtns.forEach((b) => b.classList.remove("on"));
                     applyIn();
                  };
                  padEl.onpointerdown = (e) => { e.preventDefault(); padId = e.pointerId; try { padEl.setPointerCapture(e.pointerId); } catch (err) {} padSet(e); };
                  padEl.onpointermove = (e) => { if (e.pointerId === padId) { e.preventDefault(); padSet(e); } };
                  padEl.onpointerup = padEnd; padEl.onpointercancel = padEnd; padEl.onlostpointercapture = padEnd;
                  padEl.oncontextmenu = (e) => e.preventDefault();
                  $("bmBombBtn").onpointerdown = (e) => { e.preventDefault(); sendIn(1); };
                  window.addEventListener("keydown", (e) => {
                     if (!playing || card.style.display === "none") return;
                     const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
                     if (k === " ") { e.preventDefault(); if (!e.repeat) sendIn(1); }
                     else if ("ArrowLeft ArrowRight ArrowUp ArrowDown a d w s".split(" ").includes(k)) { e.preventDefault(); if (!ks.includes(k)) ks.push(k); applyIn(); }
                  });
                  window.addEventListener("keyup", (e) => {
                     const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
                     ks = ks.filter((x) => x !== k); applyIn();
                  });

				  document.addEventListener("visibilitychange", () => {
				   if (!G || !net || !net.host || G.over) return;
				   if (document.hidden) { G.paused = 1; const s = snap(); bcast(Object.assign({}, s, { gr: s.gr.join(""), pz: 1 })); }
				   else { G.paused = 0; G.last = performance.now(); }
				});

                  function sm(key, x, y) {
                     let s = SM[key];
                     if (!s || Math.hypot(x - s.x, y - s.y) > 2) s = SM[key] = { x, y };
                     else { s.x += (x - s.x) * 0.35; s.y += (y - s.y) * 0.35; }
                     return s;
                  }
                  function loop() {
                     if (!playing) return;
                     raf = requestAnimationFrame(loop);
                     if (net && net.host && G) V = snap();
                     if (V) { draw(); if (hudN++ % 6 === 0) hud(); }
                  }
                  function hud() {
                     const m = Math.max(0, (net && net.solo ? BM_SOLO_TIME : BM_TIME) - V.tm), b = V.mo.find((x) => x[1] === "B");
                     $("bmHud").innerHTML = `<span>⏱ ${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, "0")}</span>` +
                        V.pl.map((p, i) => `<span style="${i === me ? "border-color:#2b8a3e" : ""}">${meta[i].e}${p[3] ? "❤️".repeat(p[2]) : "💀"} ${p[5]}</span>`).join("");
                     const bb = $("bmBoss");
                     bb.style.display = b ? "block" : "none";
                     if (b) bb.firstChild.style.width = Math.max(0, (b[4] / b[5]) * 100) + "%";
                     const mine = V.pl[me];
                     const stale = net && !net.host && performance.now() - lastSnap > 1500;
					 $("bmBan").textContent = stale ? "Chủ phòng tạm rời game, đang chờ..." : V.tm - V.mt < 3.5 ? V.ms : mine && !mine[3] ? "💀 Bạn đã hết mạng - đang xem đồng đội" : "";
                  }
                  function draw() {
                     const VW = Math.min(W, BM_VIEW), VH = Math.min(H, BM_VIEW);
					const cv = $("bmCv"), w = cv.clientWidth || 320, cw = Math.round(w * Math.min(1.5, window.devicePixelRatio || 1));
					if (cv.width !== cw) { cv.width = cw; cv.height = Math.round((cw * VH) / VW); }
					const T = cv.width / VW, c = cv.getContext("2d"), now = performance.now();
					const mp = V.pl[me], tx = Math.max(0, Math.min(W - VW, (mp ? mp[0] : W / 2) - VW / 2)), ty = Math.max(0, Math.min(H - VH, (mp ? mp[1] : H / 2) - VH / 2));
					if (!CAM) CAM = { x: tx, y: ty };
					CAM.x += (tx - CAM.x) * 0.2; CAM.y += (ty - CAM.y) * 0.2;
					c.setTransform(1, 0, 0, 1, 0, 0);
					c.clearRect(0, 0, cv.width, cv.height);
					c.translate(-CAM.x * T, -CAM.y * T);
					c.textAlign = "center"; c.textBaseline = "middle";
                     const E = (ch, x, y, s) => { const sp = window.__emoSprite(ch, s * T); c.drawImage(sp, x * T - sp.width / 2, y * T + T * 0.04 - sp.height / 2); };
                     for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
                        const v = +V.gr[y * W + x];
                        c.fillStyle = (x + y) % 2 ? "#8bc34a" : "#7cb342"; c.fillRect(x * T, y * T, T + 1, T + 1);
                        if (v === 1) { c.fillStyle = "#455a64"; c.fillRect(x * T, y * T, T + 1, T + 1); c.fillStyle = "#78909c"; c.fillRect(x * T + T * 0.1, y * T + T * 0.1, T * 0.8, T * 0.8); }
                        else if (v === 2) E("📦", x + 0.5, y + 0.5, 0.85);
                     }
                     V.it.forEach((i) => E(IT[i[2]], i[0] + 0.5, i[1] + 0.5, 0.6));
                     V.fl.forEach((i) => E("🔥", (i % W) + 0.5, ((i / W) | 0) + 0.5, 0.95));
                     V.bo.forEach((b) => E("💣", b[0] + 0.5, b[1] + 0.5, 0.7 + 0.1 * Math.sin(now / 90)));
                     V.mo.forEach((m) => {
                        const s = sm("m" + m[0], m[2], m[3]), big = m[1] === "B";
                        E(MT[m[1]].em, s.x, s.y, big ? 2.2 : 0.85);
                        if (m[4] < m[5]) { const bw = big ? 1.6 : 0.8, by = s.y - (big ? 1.3 : 0.55); c.fillStyle = "#000"; c.fillRect((s.x - bw / 2) * T, by * T, bw * T, 0.12 * T); c.fillStyle = "#e53935"; c.fillRect((s.x - bw / 2) * T, by * T, bw * T * Math.max(0, m[4] / m[5]), 0.12 * T); }
                     });
                     V.pl.forEach((p, i) => {
                        const s = sm("p" + i, p[0], p[1]);
                        if (!p[3]) return E("💀", s.x, s.y, 0.7);
                        if (p[4] && Math.floor(now / 100) % 2) return;
                        E(meta[i].e, s.x, s.y, 0.85);
                        if (i === me) E("🔻", s.x, s.y - 0.6, 0.35);
                     });
                  }
                  function showEnd(m) {
                     playing = false;
                     cancelAnimationFrame(raf);
                     let extra = "";
                     const mine = (m.r || []).find((r) => r.u === uid());
                     if (mine && mine.g > 0 && !credited) {
                        credited = true;
                        const gr = mgGrantScaled("bm", mine.g * mgUnit(), mgGameCap());
                        extra = coopRewardNote(gr);
                        renderStats();
                        save();
                        if (gr.given > 0) {
                           showFloatingEffect("+" + gr.given + " 🪙 Vàng", "#fb8c00");
                           if (typeof flushSaveToCloud === "function") flushSaveToCloud(true, 0);
                        }
                     }
                     const head = m.lost ? "⚠️ Mất kết nối với chủ phòng." : m.win ? "🎉 Cả đội đã hạ gục TRÙM!" + extra : "💀 Thất bại.";
                     const rows = (m.r || []).map((r) => `<tr><td>${r.e} ${esc(r.n)}</td><td>${r.al ? "Sống sót" : "Đã chết"}</td><td>${r.dmg}</td><td>${r.g ? r.g + " 🪙" : "-"}</td></tr>`).join("");
                     const res = $("bmRes");
                     res.innerHTML = `<div style="font-size:16px;font-weight:700">${head}</div>` + (rows ? `<table class="bm-tb"><tr><th>Người chơi</th><th>Kết quả</th><th>Sát thương</th><th>Vàng</th></tr>${rows}</table>` : "") +
                        `<div style="margin-top:10px"><button class="primary" onclick="bmLeave()">Về sảnh</button></div>`;
                     res.style.display = "block";
                  }
               })();

               // ===== 🎈 BALLOON FIGHT CO-OP: 2-6 NGƯỜI ĐÁNH CHIM QUÁI & CHIM TRÙM =====
               // Mạng giống Bomberman co-op: WebRTC P2P (chủ phòng chạy ván). Firestore chỉ dùng để "bắt tay" vào phòng.
               // Dùng chung collection "bm_rooms" (phân biệt bằng trường game:"bf") nên KHÔNG phải sửa Firestore Rules.
               (function () {
                  // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
                  const BF_TIME = 300; // Thời gian ván (giây). Hết giờ mà chim trùm chưa chết = thua
                  const BF_BALLOONS = 5; // Số bóng bay (= mạng) mỗi người (tối đa hiển thị 5)
                  const BF_BOSS_AT = 90; // Chim trùm xuất hiện ở giây thứ mấy
                  const BF_SOLO_TIME = 180; // Chơi 1 người: thời gian ván tối đa (giây)
                  const BF_SOLO_BOSS_AT = 50; // Chơi 1 người: chim trùm xuất hiện ở giây thứ mấy
                  const BF_FIRST_SPAWN = 2; // Chim quái đầu tiên xuất hiện ở giây thứ mấy
                  const BF_BOSS_HP_PER_PLAYER = 300; // Máu trùm = số này x số người
                  const BF_DMG = 10; // Sát thương 1 cú đạp lên đầu chim quái
                  const BF_BOSS_DMG = 25; // Sát thương 1 cú đạp lên đầu chim trùm
                  const BF_HP = { e: 10, m: 20, h: 30 }; // Máu chim quái: 🐤 nhỏ / 🐦 vừa / 🦅 dữ
                  const BF_MAX_MONSTERS = 7; // Số chim quái tối đa cùng lúc (không tính trùm)
                  const BF_SPAWN_EVERY = 5; // Cứ bao nhiêu giây thêm 1 chim quái
                  const BF_DROP_CHANCE = 0.15; // Tỉ lệ chim quái chết rơi 🎈 (hồi 1 bóng, hoặc hồi sinh đồng đội)
                  // ---- VÀNG THƯỞNG (chỉnh ở đây) ----
                  const BF_GOLD_BASE = 20; // Vàng cơ bản mỗi người khi hạ trùm
                  const BF_GOLD_POOL_PER_PLAYER = 20; // Quỹ vàng chia theo % sát thương = số này x số người
                  const BF_DEAD_MULT_MIN = 0.3; // Hệ số vàng của người chết sớm nhất
                  const BF_DEAD_MULT_MAX = 0.8; // Hệ số vàng của người chết muộn (người sống đến cuối = 1.0)
                  const BF_LOSE_GOLD = 0; // Vàng khi thua
                  // BF_DAILY_GOLD_CAP: trần/ngày giờ tính động bằng mgGameCap() (khối CÂN BẰNG THƯỞNG MINIGAME), thưởng nhân theo mgUnit()
                  // ---- MẠNG / PHÒNG ----
                  const BF_TURN = []; // Thêm máy chủ TURN nếu có: [{urls:"turn:...",username:"..",credential:".."}]
                  const BF_ROOM_LIMIT = 2; // Mỗi người được tạo tối đa bấy nhiêu phòng...
                  const BF_ROOM_WINDOW_SEC = 90; // ...trong khoảng thời gian này (giây)
                  const BF_NEW_BADGE = true; // true = hiện nhãn MỚI! nhấp nháy; false = tắt
                  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                  const AW = 400, AH = 560; // Kích thước đấu trường
                  const GRAV = 560, FLAP_V = 210, MAXFALL = 300, MAXVX = 165, BOUNCE = 230; // Vật lý bay
                  const EM = ["🐼", "🐯", "🐱", "🐶", "🐰", "🐻"];
                  const COL = ["#e53935", "#1e88e5", "#fdd835", "#43a047", "#8e24aa", "#fb8c00"];
                  const SPAWN_X = [60, 340, 130, 270, 200, 165];
                  const MT = {
                     e: { em: "🐤", hw: 13, hh: 12, sp: 70, acc: 220, flap: 170, cd: 0.55 },
                     m: { em: "🐦", hw: 13, hh: 12, sp: 100, acc: 280, flap: 180, cd: 0.42 },
                     h: { em: "🦅", hw: 15, hh: 13, sp: 132, acc: 340, flap: 190, cd: 0.32 },
                     B: { em: "🦉", hw: 36, hh: 30 },
                  };
                  const PLAT = [[0, 536, 400, 24], [40, 430, 110, 14], [250, 430, 110, 14], [145, 330, 110, 14], [18, 230, 85, 14], [297, 230, 85, 14], [145, 130, 110, 14]];
                  const ICE = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" }].concat(BF_TURN) };
                  const $ = (id) => document.getElementById(id);
                  const R2 = (x) => Math.round(x * 100) / 100;
                  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
                  let G = null, net = null, V = null, meta = [], me = 0, playing = false, raf = 0, credited = false, ended = false, DT = 1 / 30, SM = {}, hudN = 0, lastSnap = 0;
                  let inp = { dx: 0, f: 0 }, padS = { L: 0, R: 0, F: 0 }, keyS = { L: 0, R: 0, F: 0 };

                  // ---------- GIAO DIỆN ----------
                  const st = document.createElement("style");
                  st.textContent = `#mg_bf.bf-full{position:fixed;inset:0;z-index:2147483000;margin:0;border-radius:0;overflow-y:auto;background:#fff;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px calc(env(safe-area-inset-bottom,0px) + 8px);box-sizing:border-box}
               .bf-hud{display:flex;gap:6px;flex-wrap:wrap;font-size:13px;font-weight:700;margin:8px 0 4px;align-items:center}
               .bf-hud span{background:#fff;border:1px solid var(--line);border-radius:8px;padding:2px 7px}
               .bf-boss{height:14px;background:#4e342e;border-radius:8px;overflow:hidden;margin:2px 0 6px;display:none}.bf-boss>div{height:100%;background:#e53935;transition:width .2s}
               .bf-wrap{position:relative;max-width:min(340px,calc((100vh - 230px) * 0.7143));min-width:240px;margin:0 auto}.bf-wrap canvas{width:100%;height:auto;display:block;border-radius:10px;touch-action:none}
               .bf-ban{position:absolute;left:0;right:0;top:40%;text-align:center;font:700 20px var(--display);color:#fff;text-shadow:0 2px 6px #000;pointer-events:none}
               .bf-ctl{display:flex;justify-content:space-between;align-items:center;max-width:520px;margin:10px auto 0;touch-action:none;user-select:none;-webkit-user-select:none}
               .bf-lr{display:flex;gap:10px}.bf-lr button,.bf-flap{border:0;color:#fff;touch-action:none;-webkit-tap-highlight-color:transparent}
               .bf-lr button{width:78px;height:78px;border-radius:18px;background:#2b8a3e;font-size:30px}
               .bf-flap{width:104px;height:104px;border-radius:50%;background:#1e88e5;font-size:36px;line-height:1.1}.bf-flap small{display:block;font:800 12px var(--display)}
               .bf-btns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:10px 0}.bf-btns input{padding:9px;border:1px solid var(--line);border-radius:10px;width:110px;text-align:center;font:inherit}
               .bf-code{font:800 34px var(--display);letter-spacing:6px;text-align:center}.bf-tb{width:100%;border-collapse:collapse;font-size:13px;margin-top:6px}.bf-tb td,.bf-tb th{padding:4px;border-bottom:1px solid var(--line);text-align:center}
               .bf-new{position:absolute;top:-6px;right:0;background:#e53935;color:#fff;font:800 10px var(--display);padding:2px 6px;border-radius:8px;box-shadow:0 0 0 2px #fff;animation:bfBlink .8s infinite;pointer-events:none;z-index:2}
               @keyframes bfBlink{0%,100%{opacity:1;transform:scale(1) rotate(-8deg)}50%{opacity:.25;transform:scale(1.15) rotate(-8deg)}}
               .bf-hot .mg-ico{animation:bfBounce 1.2s infinite}@keyframes bfBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}`;
                  document.head.appendChild(st);
                  const card = document.createElement("div");
                  card.className = "card";
                  card.id = "mg_bf";
                  card.style.display = "none";
                  card.innerHTML = `<div class="row-between"><button class="ghost" onclick="bfClose()" style="padding:4px 10px">&#8592; Quay lại</button><b style="font-family:var(--display)">🎈 Cuộc Chiến Bong Bóng</b></div>
               <div id="bfLobby"></div>
               <div id="bfPlay" style="display:none"><div class="bf-hud" id="bfHud"></div><div class="bf-boss" id="bfBoss"><div></div></div>
               <div class="bf-wrap"><canvas id="bfCv"></canvas><div class="bf-ban" id="bfBan"></div></div>
               <div class="bf-ctl"><div class="bf-lr"><button id="bfL">◀</button><button id="bfR">▶</button></div><button class="bf-flap" id="bfFlap">🕊️<small>VỖ CÁNH</small></button></div>
               <div style="text-align:center;font-size:12px;color:var(--muted);margin-top:6px">Giữ nút vỗ cánh để bay lên. Đạp lên ĐẦU chim để gây sát thương; chạm chim ở phía trên bạn sẽ mất bóng.</div></div>
               <div class="mem-result" id="bfRes" style="display:none"></div>`;
                  $("panel-minigame").appendChild(card);
                  const btn = document.createElement("button");
                  btn.className = "mg-app";
                  const seen = (() => { try { return localStorage.getItem("bf_new_seen") === "1"; } catch (e) { return false; } })();
                  const showNew = BF_NEW_BADGE && !seen;
                  if (showNew) btn.classList.add("bf-hot");
                  btn.onclick = () => {
                     const b = btn.querySelector(".bf-new");
                     if (b) b.remove();
                     btn.classList.remove("bf-hot");
                     try { localStorage.setItem("bf_new_seen", "1"); } catch (e) {}
                     window.bfOpen();
                  };
                  btn.innerHTML = '<span class="mg-ico">🎈</span><span class="mg-name">Cuộc Chiến Bong Bóng</span>' + (showNew ? '<span class="bf-new">MỚI!</span>' : "");
                  (function () {
                     const apps = document.querySelector("#mgLauncher .mg-apps");
                     const bomBtn = Array.from(apps.querySelectorAll(".mg-app")).find((b) => { const n = b.querySelector(".mg-name"); return n && n.textContent.indexOf("Đặt Bom") === 0; });
                     const tkBtn = apps.querySelector('.mg-app[onclick*="tkmOpen"]');
                     if (bomBtn) {
                        // Thứ tự: Đặt bom -> Cuộc Chiến Bong Bóng -> Bắn Xe Tăng
                        bomBtn.after(btn);
                        if (tkBtn) btn.after(tkBtn);
                     } else {
                        apps.appendChild(btn);
                     }
                  })();

                  const lob = (h) => ($("bfLobby").innerHTML = h);
                  const uid = () => (currentUser ? currentUser.uid : "solo");
                  const myName = () => (currentUser && (currentUser.displayName || currentUser.email)) || "Nông dân";
                  function showLobbyUI() {
                     $("bfLobby").style.display = "block";
                     $("bfPlay").style.display = "none";
                     $("bfRes").style.display = "none";
                  }
                  function home(note) {
                     showLobbyUI();
                     const dg = mgDailyInfoKey("bf");
                     lob(`${note ? `<div style="text-align:center;color:#c62828;margin:8px 0">${note}</div>` : ""}
               <div style="text-align:center;font-size:13px;margin:10px 0">1 người tự chơi hoặc 2-6 người vào 1 phòng, cùng hạ chim quái và CHIM TRÙM trong ${Math.round(BF_TIME / 60)} phút (chơi 1 người: ${Math.round(BF_SOLO_TIME / 60)} phút) để nhận 🪙 Vàng!</div>
               ${coopDailyLine(dg)}
               <div data-mpbanner style="display:none;text-align:center;background:#fff3e0;color:#e65100;border:1px solid #ffb74d;border-radius:10px;padding:8px 10px;margin:8px 0;font-weight:700;font-size:13px">📶 Bạn đang dùng mạng 3G/4G/5G - chế độ nhiều người chỉ chơi được bằng Wi-Fi. Bạn vẫn có thể chơi 1 người.</div>
               <div class="bf-btns"><button class="primary" data-mp onclick="bfCreate()">🏠 Tạo phòng</button></div>
               <div class="bf-btns"><input id="bfCode" data-mp maxlength="4" inputmode="numeric" placeholder="MÃ PHÒNG"><button class="primary" data-mp onclick="bfJoin()">🚪 Vào phòng</button></div>
               <div class="bf-btns"><button class="primary" onclick="bfSolo()">🎮 Chơi 1 người (có thưởng 🪙)</button></div>`);
                     mpNet.sync(card);
                  }
                  window.bfOpen = function () {
                     $("mgLauncher").style.display = "none";
                     card.style.display = "block";
                     card.classList.add("bf-full");
                     document.body.style.overflow = "hidden";
                     home();
                     window.scrollTo({ top: 0, behavior: "smooth" });
                  };
                  window.bfClose = function () {
                     bfLeave();
                     card.classList.remove("bf-full");
                     document.body.style.overflow = "";
                     if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
                     card.style.display = "none";
                     $("mgLauncher").style.display = "block";
                  };
                  function bfLeave() {
                     playing = false;
                     cancelAnimationFrame(raf);
                     if (G) { clearInterval(G.i1); clearInterval(G.i2); }
                     if (net) {
                        try { net.unsub && net.unsub(); } catch (e) {}
                        try {
                           if (net.host) {
                              Object.keys(net.peers).forEach((u) => { try { net.peers[u].pc.close(); } catch (e) {} window.FB.deleteDoc(window.FB.doc(db, "bm_rooms", net.code, "sig", u)).catch(() => {}); });
                              if (!net.solo) window.FB.deleteDoc(window.FB.doc(db, "bm_rooms", net.code)).catch(() => {});
                           } else {
                              net.pc.close();
                              window.FB.deleteDoc(window.FB.doc(db, "bm_rooms", net.code, "sig", uid())).catch(() => {});
                           }
                        } catch (e) {}
                     }
                     net = null; G = null; V = null; SM = {};
                     inp = { dx: 0, f: 0 }; padS = { L: 0, R: 0, F: 0 }; keyS = { L: 0, R: 0, F: 0 };
                  }
                  window.bfLeave = function () { bfLeave(); home(); };
                  mpNet.watch((cell) => { if (card.style.display === "none") return; if (cell && net && !net.solo) { bfLeave(); home(mpNet.kick); } else mpNet.sync(card); });

                  // ---------- MẠNG ----------
                  const ready = () => {
                     if (mpNet.cellular()) { home(mpNet.msg); return false; }
                     if (!currentUser || !db || !window.FB) { alert("Vui lòng đăng nhập để chơi nhiều người!"); return false; }
                     return true;
                  };
                  function waitIce(pc) {
                     return new Promise((r) => {
                        if (pc.iceGatheringState === "complete") return r();
                        const f = () => { if (pc.iceGatheringState === "complete") { pc.removeEventListener("icegatheringstatechange", f); r(); } };
                        pc.addEventListener("icegatheringstatechange", f);
                        setTimeout(r, 4000);
                     });
                  }
                  const openPeers = () => Object.keys(net.peers).filter((u) => net.peers[u].ch && net.peers[u].ch.readyState === "open");
                  function bcast(o) {
                     const s = JSON.stringify(o);
                     const fast = !!o && o.t === "s" && !o.pz && s.length < 12000;
                  openPeers().forEach((u) => {
                     const P = net.peers[u];
                     try {
                        const useFast = fast && P.chS && P.chS.readyState === "open";
                        if (useFast && P.chS.bufferedAmount > 32768) return; // nghẽn: bỏ khung cũ, chờ khung mới
                        (useFast ? P.chS : P.ch).send(s);
                     } catch (e) {}
                  });
                  }
                  function lobbyList() {
                     return [{ n: myName(), e: EM[0] }].concat(openPeers().map((u, i) => ({ n: net.peers[u].n, e: EM[i + 1] })));
                  }
                  function renderLobby(list, isHost) {
                     lob(`<div style="text-align:center;font-size:12px;color:#c62828">Chủ phòng hãy giữ màn hình game luôn mở nhé!</div><br/><div style="text-align:center;font-size:12px;color:var(--muted);margin-top:8px">Mã phòng (gửi cho bạn bè)</div><div class="bf-code">${net.code}</div>
               <div style="text-align:center;font-size:15px;margin:8px 0">${list.map((p) => `${p.e} ${esc(p.n)}`).join("<br>")}</div>
               <div class="bf-btns">${isHost ? `<button class="primary" onclick="bfStart()" ${list.length < 2 ? "disabled" : ""}>▶ Bắt đầu (${list.length}/6)</button>` : `<span>Đang chờ chủ phòng bắt đầu...</span>`}<button class="ghost" onclick="bfLeave()">Thoát phòng</button></div>`);
                  }
                  function sendLobby() {
                     const l = lobbyList();
                     bcast({ t: "lobby", pl: l });
                     if (!G) renderLobby(l, true);
                  }
                  window.bfCreate = async function () {
                     if (!ready()) return;
                     const t0 = Date.now();
                     let hist = [];
                     try { hist = JSON.parse(localStorage.getItem("bf_room_hist") || "[]"); } catch (e) {}
                     hist = hist.filter((t) => t0 - t < BF_ROOM_WINDOW_SEC * 1000);
                     if (hist.length >= BF_ROOM_LIMIT) {
                        const wait = Math.ceil((BF_ROOM_WINDOW_SEC * 1000 - (t0 - hist[0])) / 1000);
                        return home("Bạn tạo phòng quá nhanh, thử lại sau " + wait + " giây.");
                     }
                     hist.push(t0);
                     try { localStorage.setItem("bf_room_hist", JSON.stringify(hist)); } catch (e) {}
                     let code = "", ok = false;
                     try {
                        for (let k = 0; k < 6 && !ok; k++) {
                           code = "";
                           for (let i = 0; i < 4; i++) code += Math.floor(Math.random() * 10);
                           // Tránh đè lên phòng đang dùng (collection bm_rooms dùng chung với Bomberman)
                           const ex = await window.FB.getDoc(window.FB.doc(db, "bm_rooms", code));
                           const at = ex.exists() && ex.data().at;
                           const stale = !!(at && at.toMillis && Date.now() - at.toMillis() > 30 * 60 * 1000);
                           ok = !ex.exists() || stale;
                        }
                        if (!ok) return home("Hệ thống đang bận, thử lại sau ít giây nhé.");
                        await window.FB.setDoc(window.FB.doc(db, "bm_rooms", code), { host: uid(), name: myName(), game: "bf", status: "open", at: window.FB.serverTimestamp() });
                     } catch (e) { return home("Không tạo được phòng (kiểm tra mạng / quyền Firestore)."); }
                     net = { host: true, code, peers: {} };
                     net.unsub = window.FB.onSnapshot(window.FB.collection(db, "bm_rooms", code, "sig"), (sn) =>
                        sn.docChanges().forEach((c) => {
                           const d = c.doc.data(), u = c.doc.id;
                           if (!d || !d.offer || d.answer || G) return;
                           const old = net.peers[u];
                           if (old && old.ch && old.ch.readyState === "open") return;
                           if (!old && Object.keys(net.peers).length >= 5) return;
                           hostAccept(u, d);
                        }));
                     sendLobby();
                  };
                  async function hostAccept(u, d) {
                     try {
                        if (net.peers[u]) try { net.peers[u].pc.close(); } catch (e) {}
                        const pc = new RTCPeerConnection(ICE), P = (net.peers[u] = { pc, n: d.name || "Nông dân", ch: null });
                        pc.ondatachannel = (e) => {
                           if (e.channel.label === "s") { P.chS = e.channel; return; }
                     const ch = (P.ch = e.channel);
                           ch.onopen = () => sendLobby();
                           ch.onmessage = (m) => onHost(u, JSON.parse(m.data));
                           ch.onclose = () => peerGone(u);
                        };
                        await pc.setRemoteDescription(JSON.parse(d.offer));
                        await pc.setLocalDescription(await pc.createAnswer());
                        await waitIce(pc);
                        await window.FB.setDoc(window.FB.doc(db, "bm_rooms", net.code, "sig", u), { answer: JSON.stringify(pc.localDescription) }, { merge: true });
                     } catch (e) { console.debug("bf accept", e); }
                  }
                  function peerGone(u) {
                     if (!net || !net.peers[u]) return;
                     if (G && !G.over) {
                        const p = G.pl.find((x) => x.u === u);
                        if (p && p.alive) { p.alive = false; p.lv = 0; p.gone = 1; p.dead = G.t; say(p.e + " đã mất kết nối"); }
                     } else if (!G) { delete net.peers[u]; sendLobby(); }
                  }
                  function onHost(u, m) {
                     if (!G || m.t !== "in") return;
                     const p = G.pl.find((x) => x.u === u);
                     if (!p) return;
                     p.dx = Math.sign(m.dx | 0);
                     if (m.f && !p.f) p.fq = 1;
                     p.f = m.f ? 1 : 0;
                  }
                  window.bfJoin = async function () {
                     if (!ready()) return;
                     const code = ($("bfCode").value || "").trim();
                     if (code.length < 4) return home("Nhập mã phòng 4 chữ số.");
                     lob('<div style="text-align:center;margin:14px"><i class="fa-solid fa-spinner fa-spin"></i> Đang kết nối...</div>');
                     try {
                        const rs = await window.FB.getDoc(window.FB.doc(db, "bm_rooms", code));
                        if (!rs.exists() || rs.data().status !== "open") return home("Không tìm thấy phòng hoặc phòng đã bắt đầu.");
                        if (rs.data().game !== "bf") return home("Mã phòng này thuộc trò khác, không phải game Cuộc Chiến Bong Bóng.");
                        const pc = new RTCPeerConnection(ICE), ch = pc.createDataChannel("g"), chS = pc.createDataChannel("s", { ordered: false, maxRetransmits: 0 });
                        net = { host: false, code, pc, ch, chS };
                        ch.onmessage = (m) => onGuest(JSON.parse(m.data)); chS.onmessage = (m) => onGuest(JSON.parse(m.data));
                        ch.onclose = () => { if (net && !ended && !credited) { playing = false; cancelAnimationFrame(raf); showEnd({ win: false, r: [], lost: 1 }); } };
                        await pc.setLocalDescription(await pc.createOffer());
                        await waitIce(pc);
                        const ref = window.FB.doc(db, "bm_rooms", code, "sig", uid());
                        await window.FB.setDoc(ref, { offer: JSON.stringify(pc.localDescription), name: myName() });
                        net.unsub = window.FB.onSnapshot(ref, (s) => {
                           const d = s.data();
                           if (d && d.answer && !net.ans) { net.ans = 1; pc.setRemoteDescription(JSON.parse(d.answer)).catch(() => {}); }
                        });
                        setTimeout(() => { if (net && !net.host && ch.readyState !== "open") { bfLeave(); home("Không kết nối được tới phòng (mạng có thể chặn P2P). Thử lại nhé."); } }, 15000);
                     } catch (e) { bfLeave(); home("Lỗi kết nối phòng."); }
                  };
                  function onGuest(m) {
                     if (m.t === "lobby") renderLobby(m.pl, false);
                     else if (m.t === "start") { meta = m.pl; me = m.you; beginView(); }
                     else if (m.t === "s") { V = m; lastSnap = performance.now(); }
                     else if (m.t === "end") { ended = true; showEnd(m); }
                  }

                  // ---------- LUẬT CHƠI (chạy trên máy chủ phòng) ----------
                  const say = (t) => { G.msg = t; G.msgT = G.t; };
                  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
                  const wrapD = (a, b) => { let d = a - b; if (d > AW / 2) d -= AW; else if (d < -AW / 2) d += AW; return d; };
                  const platHit = (x, y, hw, hh) => PLAT.some(([px, py, pw, ph]) => x + hw > px && x - hw < px + pw && y + hh > py && y - hh < py + ph);
                  function mkGame(list, solo) {
                     G = { t: 0, mo: [], pr: [], it: [], nid: 1, msg: "", msgT: -9, over: 0, solo, bossIn: 0, spT: BF_FIRST_SPAWN,
                        pl: list.map((l, i) => ({ u: l.u, n: l.n, e: EM[i], x: SPAWN_X[i], y: 536 - 17, vx: 0, vy: 0, hw: 11, hh: 17, lv: BF_BALLOONS, dx: 0, f: 0, fq: 0, fl: 0, fa: -9, dir: 1, inv: 0, alive: 1, gone: 0, dmg: 0, dead: 0, ground: 1 })) };
                     [["e", 3], ["m", 1]].forEach(([k, c]) => { for (let i = 0; i < c; i++) spawnRand(k); });
                  }
                  function spawn(k, x, y) {
                     const T = MT[k], hp = k === "B" ? BF_BOSS_HP_PER_PLAYER * Math.max(2, G.pl.length) : BF_HP[k];
                     const m = { id: G.nid++, k, x, y, vx: 0, vy: 0, hw: T.hw, hh: T.hh, hp, mx: hp, inv: 0, fl: 0, wt: 0, wdir: Math.random() < 0.5 ? -1 : 1, wy: y, ground: 0, dash: 0, dashAt: G.t + 6, shot: G.t + 3, dtx: x, dty: y };
                     G.mo.push(m);
                     return m;
                  }
                  function spawnRand(k) {
                     const T = MT[k];
                     for (let i = 0; i < 30; i++) {
                        const x = 30 + Math.random() * (AW - 60), y = 50 + Math.random() * 190;
                        if (platHit(x, y, T.hw, T.hh)) continue;
                        if (G.pl.some((p) => p.alive && Math.abs(wrapD(p.x, x)) < 130 && Math.abs(p.y - y) < 130)) continue;
                        return spawn(k, x, y);
                     }
                     return spawn(k, AW / 2, 60);
                  }
                  // Di chuyển + va chạm nền (vật thể bay dạng hộp). Mép trái/phải nối vòng với nhau.
                  function moveBody(b) {
                     b.x += b.vx * DT;
                     if (b.x < 0) b.x += AW; else if (b.x >= AW) b.x -= AW;
                     for (const [px, py, pw, ph] of PLAT) {
                        if (b.x + b.hw > px && b.x - b.hw < px + pw && b.y + b.hh > py + 0.5 && b.y - b.hh < py + ph - 0.5) {
                           if (b.vx > 0) b.x = px - b.hw; else if (b.vx < 0) b.x = px + pw + b.hw; else b.x = b.x < px + pw / 2 ? px - b.hw : px + pw + b.hw;
                           b.vx = -b.vx * 0.3;
                        }
                     }
                     b.y += b.vy * DT;
                     b.ground = 0;
                     for (const [px, py, pw, ph] of PLAT) {
                        if (b.x + b.hw > px && b.x - b.hw < px + pw && b.y + b.hh > py && b.y - b.hh < py + ph) {
                           if (b.vy > 0) { b.y = py - b.hh; b.vy = 0; b.ground = 1; }
                           else { b.y = py + ph + b.hh; b.vy = Math.max(30, -b.vy * 0.3); }
                        }
                     }
                     if (b.y < b.hh) { b.y = b.hh; b.vy = Math.max(0, b.vy); }
                  }
                  function updPlayer(p) {
                     if (!p.alive) return;
                     if (p.dx) p.dir = p.dx;
                     const acc = p.ground ? 1100 : 520;
                     if (p.dx) p.vx += p.dx * acc * DT;
                     else { const f = (p.ground ? 1100 : 90) * DT; p.vx = Math.abs(p.vx) <= f ? 0 : p.vx - Math.sign(p.vx) * f; }
                     p.vx = clamp(p.vx, -MAXVX, MAXVX);
                     if ((p.fq || p.f) && G.t >= p.fl) { p.vy = -FLAP_V; p.fl = G.t + 0.2; p.fq = 0; p.fa = G.t; }
                     p.vy = Math.min(MAXFALL, p.vy + GRAV * DT);
                     moveBody(p);
                  }
                  function nearest(m) {
                     let best = null, bd = 1e9;
                     G.pl.forEach((p) => { if (!p.alive) return; const d = Math.abs(wrapD(p.x, m.x)) + Math.abs(p.y - m.y); if (d < bd) { bd = d; best = p; } });
                     return best ? { p: best, d: bd } : null;
                  }
                  function updMon(m) {
                     if (m.k === "B") return updBoss(m);
                     const T = MT[m.k], nr = nearest(m);
                     m.wt -= DT;
                     if (m.wt <= 0) { m.wt = 1.2 + Math.random() * 1.8; m.wdir = Math.random() < 0.5 ? -1 : 1; m.wy = 70 + Math.random() * 380; }
                     let want = m.wdir, wy = m.wy;
                     if (nr && (m.k === "h" || (m.k === "m" && nr.d < 260))) {
                        want = Math.sign(wrapD(nr.p.x, m.x)) || 1;
                        wy = nr.p.y - (m.k === "h" ? 52 : 42);
                     }
                     wy = clamp(wy, 40, 500);
                     m.vx = clamp(m.vx + want * T.acc * DT, -T.sp, T.sp);
                     if (m.y > wy + 8 && m.vy > -30 && G.t >= m.fl) { m.vy = -T.flap; m.fl = G.t + T.cd; }
                     m.vy = Math.min(MAXFALL, m.vy + GRAV * DT);
                     moveBody(m);
                  }
                  function updBoss(m) {
                     const nr = nearest(m), rage = m.hp < m.mx / 2;
                     let tx = nr ? nr.p.x : AW / 2, ty = 175 + 35 * Math.sin(G.t * 0.9), sp = rage ? 105 : 78;
                     if (G.t > m.dashAt) {
                        m.dash = G.t + 1.2; m.dashAt = G.t + (rage ? 7 : 9);
                        if (nr) { m.dtx = nr.p.x; m.dty = nr.p.y; }
                        say("🦉 Trùm lao tới!");
                     }
                     if (G.t < m.dash) { tx = m.dtx; ty = m.dty; sp = 240; }
                     const dx = wrapD(tx, m.x), dy = ty - m.y, d = Math.hypot(dx, dy) || 1, k = Math.min(1, 4 * DT);
                     m.vx += ((dx / d) * sp - m.vx) * k;
                     m.vy += ((dy / d) * sp * 0.8 - m.vy) * k;
                     m.x += m.vx * DT;
                     if (m.x < 0) m.x += AW; else if (m.x >= AW) m.x -= AW;
                     m.y = clamp(m.y + m.vy * DT, m.hh, 500);
                     if (G.t >= m.shot && nr) {
                        m.shot = G.t + (rage ? 2.2 : 3.2);
                        const base = Math.atan2(nr.p.y - m.y, wrapD(nr.p.x, m.x));
                        (rage ? [-0.38, 0, 0.38] : [0]).forEach((o) => G.pr.push({ x: m.x, y: m.y + 10, vx: Math.cos(base + o) * 170, vy: Math.sin(base + o) * 170, exp: G.t + 5 }));
                     }
                  }
                  function hurt(p) {
                     if (!p.alive || G.t < p.inv) return;
                     p.lv--; p.inv = G.t + 2;
                     if (p.lv <= 0) { p.alive = false; p.dead = G.t; say("💀 " + p.e + " " + p.n + " đã hết bóng!"); }
                  }
                  function tick(now) {
                     const g = G;
                     if (!g || g.over) return;
                     if (g.paused) { g.last = now; return; }
                     const dt = Math.min(0.1, (now - (g.last || now)) / 1000);
                     g.last = now;
                     const n = Math.max(1, Math.ceil(dt / 0.034));
                     for (let i = 0; i < n && !g.over; i++) step(dt / n);
                  }
                  function step(dt) {
                     const g = G;
                     DT = dt; g.t += dt;
                     g.pl.forEach(updPlayer);
                     g.mo.forEach(updMon);
                     // Đạn lông vũ của trùm (bị chặn bởi nền → núp được sau bục)
                     g.pr = g.pr.filter((s) => {
                        s.x += s.vx * dt; s.y += s.vy * dt;
                        if (s.x < 0) s.x += AW; else if (s.x >= AW) s.x -= AW;
                        if (g.t > s.exp || s.y < -20 || s.y > AH + 20 || platHit(s.x, s.y, 4, 4)) return false;
                        for (const p of g.pl) if (p.alive && Math.abs(wrapD(p.x, s.x)) < p.hw + 5 && Math.abs(p.y - s.y) < p.hh + 5) { hurt(p); return false; }
                        return true;
                     });
                     // Người chơi vs chim: ở TRÊN đầu chim và đang rơi = đạp trúng; chim ở trên bạn = mất bóng; ngang tầm = va nhẹ
                     g.pl.forEach((p) => {
                        if (!p.alive) return;
                        g.mo.forEach((m) => {
                           const dx = wrapD(p.x, m.x), dy = p.y - m.y;
                           if (Math.abs(dx) >= p.hw + m.hw || Math.abs(dy) >= p.hh + m.hh) return;
                           const big = m.k === "B";
                           if (dy < -10) {
                              if (p.vy < -40) return;
                              if (g.t >= m.inv) {
                                 const dmg = big ? BF_BOSS_DMG : BF_DMG, ap = Math.min(m.hp, dmg);
                                 m.hp -= dmg; m.inv = g.t + (big ? 0.45 : 0.5); p.dmg += ap;
                                 if (!big) m.vy = Math.max(m.vy, 140);
                              }
                              p.vy = -BOUNCE; p.y -= 2;
                           } else if (dy > 18) { hurt(p); p.vx = (dx >= 0 ? 1 : -1) * 160; }
                           else { const s = dx >= 0 ? 1 : -1; p.vx = s * 130; if (!big) m.vx = -s * 90; }
                        });
                     });
                     g.mo = g.mo.filter((m) => {
                        if (m.hp > 0) return true;
                        if (m.k !== "B" && Math.random() < BF_DROP_CHANCE) g.it.push({ x: m.x, y: m.y, vy: 0, exp: g.t + 14 });
                        return false;
                     });
                     // Bóng bay rơi: nhặt để hồi 1 bóng, hoặc hồi sinh đồng đội nếu bạn đã đủ bóng
                     g.it = g.it.filter((it) => {
                        it.vy = Math.min(70, it.vy + 160 * dt); it.y += it.vy * dt;
                        for (const [px, py, pw] of PLAT) if (it.vy > 0 && it.x > px && it.x < px + pw && it.y + 10 >= py && it.y + 10 <= py + 20) { it.y = py - 10; it.vy = 0; }
                        if (g.t > it.exp || it.y > AH) return false;
                        for (const p of g.pl) {
                           if (!p.alive || Math.abs(wrapD(p.x, it.x)) > 22 || Math.abs(p.y - it.y) > 28) continue;
                           if (p.lv < BF_BALLOONS) { p.lv++; say(p.e + " nhặt thêm 1 🎈"); return false; }
                           const d = g.pl.find((q) => !q.alive && !q.gone);
                           if (d) { d.alive = 1; d.lv = 1; d.inv = g.t + 2.5; d.x = p.x; d.y = p.y; d.vx = 0; d.vy = 0; d.dead = 0; say(d.e + " " + d.n + " được hồi sinh!"); return false; }
                        }
                        return true;
                     });
                     if (!g.bossIn && g.t >= (g.solo ? BF_SOLO_BOSS_AT : BF_BOSS_AT)) { g.bossIn = 1; spawn("B", AW / 2, 90); say("🦉 CHIM TRÙM XUẤT HIỆN!"); }
                     if (g.t >= g.spT) {
                        g.spT += BF_SPAWN_EVERY;
                        if (g.mo.filter((m) => m.k !== "B").length < BF_MAX_MONSTERS) { const r = Math.random(); spawnRand(r < 0.55 ? "e" : r < 0.85 ? "m" : "h"); }
                     }
                     if (g.bossIn && !g.mo.some((m) => m.k === "B")) return finish(true);
                     if (g.t >= (g.solo ? BF_SOLO_TIME : BF_TIME) || g.pl.every((p) => !p.alive)) finish(false);
                  }
                  function snap() {
                     const g = G;
                     return { t: "s", tm: R2(g.t),
                        pl: g.pl.map((p) => [R2(p.x), R2(p.y), p.lv, p.alive ? 1 : 0, p.inv > g.t ? 1 : 0, Math.round(p.dmg), p.dir, g.t - p.fa < 0.15 ? 1 : 0]),
                        mo: g.mo.map((m) => [m.id, m.k, R2(m.x), R2(m.y), m.hp, m.mx, m.vx >= 0 ? 1 : -1, m.inv > g.t ? 1 : 0]),
                        pr: g.pr.map((s) => [R2(s.x), R2(s.y)]), it: g.it.map((i) => [R2(i.x), R2(i.y)]), ms: g.msg, mt: g.msgT };
                  }
                  function finish(win) {
                     const g = G;
                     if (!g || g.over) return;
                     g.over = 1; clearInterval(g.i1); clearInterval(g.i2);
                     const tot = g.pl.reduce((s, p) => s + p.dmg, 0) || 1;
                     const r = g.pl.map((p) => {
                        let gold = 0;
                        // Chơi 1 người cũng được thưởng; vẫn bị giới hạn vàng/ngày ở showEnd
                        if (win) {
                           const mu = p.alive ? 1 : BF_DEAD_MULT_MIN + (BF_DEAD_MULT_MAX - BF_DEAD_MULT_MIN) * Math.min(1, p.dead / Math.max(1, g.t));
                           gold = Math.round((BF_GOLD_BASE + BF_GOLD_POOL_PER_PLAYER * g.pl.length * (p.dmg / tot)) * mu);
                        } else gold = BF_LOSE_GOLD;
                        return { u: p.u, n: p.n, e: p.e, lv: p.lv, dmg: Math.round(p.dmg), al: p.alive ? 1 : 0, g: gold };
                     });
                     const m = { t: "end", win, r, solo: g.solo };
                     if (net && net.host) bcast(m);
                     ended = true;
                     showEnd(m);
                  }

                  // ---------- BẮT ĐẦU / HIỂN THỊ ----------
                  window.bfSolo = function () {
                     bfLeave();
                     net = { host: true, solo: 1, peers: {}, code: "-" };
                     startGame([{ u: uid(), n: myName() }], true);
                  };
                  window.bfStart = function () {
                     if (!net || !net.host) return;
                     const ps = openPeers();
                     if (!ps.length) return;
                     const list = [{ u: uid(), n: myName() }].concat(ps.map((u) => ({ u, n: net.peers[u].n })));
                     window.FB.setDoc(window.FB.doc(db, "bm_rooms", net.code), { status: "playing" }, { merge: true }).catch(() => {});
                     startGame(list, false);
                  };
                  function startGame(list, solo) {
                     mkGame(list, solo);
                     meta = G.pl.map((p) => ({ n: p.n, e: p.e }));
                     me = 0;
                     if (!solo) list.forEach((l, i) => { if (i > 0) { try { net.peers[l.u].ch.send(JSON.stringify({ t: "start", you: i, pl: meta })); } catch (e) {} } });
                     beginView();
                     G.last = performance.now();
                     G.i1 = setInterval(() => tick(performance.now()), 33);
                     G.i2 = setInterval(() => { if (!G || G.over) return; bcast(snap()); }, 40);
                  }
                  function beginView() {
                     credited = false; ended = false; playing = true; SM = {}; V = null;
                     inp = { dx: 0, f: 0 }; padS = { L: 0, R: 0, F: 0 }; keyS = { L: 0, R: 0, F: 0 };
                     try { navigator.wakeLock && navigator.wakeLock.request("screen"); } catch (e) {}
                     $("bfLobby").style.display = "none";
                     $("bfRes").style.display = "none";
                     $("bfPlay").style.display = "block";
                     cancelAnimationFrame(raf);
                     loop();
                  }
                  function sendIn() {
                     if (!playing) return;
                     if (net && net.host) { const p = G && G.pl[0]; if (p) { p.dx = inp.dx; if (inp.f && !p.f) p.fq = 1; p.f = inp.f; } }
                     else if (net && net.ch && net.ch.readyState === "open") net.ch.send(JSON.stringify({ t: "in", dx: inp.dx, f: inp.f }));
                  }
                  function applyIn() {
                     const L = padS.L || keyS.L, R = padS.R || keyS.R, F = padS.F || keyS.F;
                     const d = { dx: (R ? 1 : 0) - (L ? 1 : 0), f: F ? 1 : 0 };
                     if (d.dx !== inp.dx || d.f !== inp.f) { inp = d; sendIn(); }
                  }
                  [["bfL", "L"], ["bfR", "R"], ["bfFlap", "F"]].forEach(([id, k]) => {
                     const b = $(id), up = () => { if (padS[k]) { padS[k] = 0; applyIn(); } };
                     b.onpointerdown = (e) => { e.preventDefault(); padS[k] = 1; applyIn(); };
                     b.onpointerup = up; b.onpointerleave = up; b.onpointercancel = up;
                     b.oncontextmenu = (e) => e.preventDefault();
                  });
                  const KM = { ArrowLeft: "L", a: "L", ArrowRight: "R", d: "R", " ": "F", ArrowUp: "F", w: "F" };
                  const keyOf = (e) => KM[e.key.length === 1 ? e.key.toLowerCase() : e.key];
                  window.addEventListener("keydown", (e) => {
                     if (!playing || card.style.display === "none") return;
                     const k = keyOf(e);
                     if (!k) return;
                     e.preventDefault();
                     if (!keyS[k]) { keyS[k] = 1; applyIn(); }
                  });
                  window.addEventListener("keyup", (e) => {
                     const k = keyOf(e);
                     if (k && keyS[k]) { keyS[k] = 0; applyIn(); }
                  });
                  document.addEventListener("visibilitychange", () => {
                     if (!G || !net || !net.host || G.over) return;
                     if (document.hidden) { G.paused = 1; bcast(Object.assign({}, snap(), { pz: 1 })); }
                     else { G.paused = 0; G.last = performance.now(); }
                  });

                  function sm(key, x, y) {
                     let s = SM[key];
                     if (!s || Math.hypot(x - s.x, y - s.y) > 80) s = SM[key] = { x, y };
                     else { s.x += (x - s.x) * 0.4; s.y += (y - s.y) * 0.4; }
                     return s;
                  }
                  function loop() {
                     if (!playing) return;
                     raf = requestAnimationFrame(loop);
                     if (net && net.host && G) V = snap();
                     if (V) { draw(); if (hudN++ % 6 === 0) hud(); }
                  }
                  function hud() {
                     const m = Math.max(0, (net && net.solo ? BF_SOLO_TIME : BF_TIME) - V.tm), b = V.mo.find((x) => x[1] === "B");
                     $("bfHud").innerHTML = `<span>⏱ ${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, "0")}</span>` +
                        V.pl.map((p, i) => `<span style="${i === me ? "border-color:#2b8a3e" : ""}">${meta[i].e}${p[3] ? "🎈".repeat(Math.max(0, p[2])) : "💀"} ${p[5]}</span>`).join("");
                     const bb = $("bfBoss");
                     bb.style.display = b ? "block" : "none";
                     if (b) bb.firstChild.style.width = Math.max(0, (b[4] / b[5]) * 100) + "%";
                     const mine = V.pl[me];
                     const stale = net && !net.host && performance.now() - lastSnap > 1500;
                     $("bfBan").textContent = stale ? "Chủ phòng tạm rời game, đang chờ..." : V.tm - V.mt < 3.5 ? V.ms : mine && !mine[3] ? "💀 Bạn đã hết bóng - chờ đồng đội nhặt 🎈 để hồi sinh" : "";
                  }
                  function draw() {
                     const cv = $("bfCv"), w = cv.clientWidth || 320, cw = Math.round(w * Math.min(1.5, window.devicePixelRatio || 1));
                     if (cv.width !== cw) { cv.width = cw; cv.height = Math.round((cw * AH) / AW); }
                     const S = cv.width / AW, c = cv.getContext("2d"), now = performance.now();
                     c.setTransform(S, 0, 0, S, 0, 0);
                     c.textAlign = "center"; c.textBaseline = "middle";
                     const sky = c.createLinearGradient(0, 0, 0, AH);
                     sky.addColorStop(0, "#4fc3f7"); sky.addColorStop(1, "#e1f5fe");
                     c.fillStyle = sky; c.fillRect(0, 0, AW, AH);
                     c.fillStyle = "rgba(255,255,255,.75)";
                     for (let i = 0; i < 4; i++) {
                        const cx = ((i * 140 + now / 1000 * (4 + i * 2)) % (AW + 120)) - 60, cy = 60 + i * 110;
                        c.beginPath(); c.ellipse(cx, cy, 34, 12, 0, 0, 7); c.ellipse(cx + 20, cy - 8, 20, 11, 0, 0, 7); c.ellipse(cx - 18, cy - 5, 18, 10, 0, 0, 7); c.fill();
                     }
                     PLAT.forEach(([px, py, pw, ph]) => {
                        c.fillStyle = "#8d6e63"; c.fillRect(px, py, pw, ph);
                        c.fillStyle = "#7cb342"; c.fillRect(px, py, pw, 5);
                        c.fillStyle = "rgba(0,0,0,.15)"; c.fillRect(px, py + ph - 3, pw, 3);
                     });
                     const each = (x, pad, fn) => { for (const off of [0, -AW, AW]) { const X = x + off; if (X > -pad && X < AW + pad) fn(X); } };
                     const E = (ch, x, y, s, flip, al) => each(x, s, (X) => {
                        c.save(); c.translate(X, y); if (flip) c.scale(-1, 1); if (al != null) c.globalAlpha = al;
                        const sp = window.__emoSprite(ch, s * S), sw = sp.width / S, sh = sp.height / S; c.drawImage(sp, -sw / 2, s * 0.04 - sh / 2, sw, sh); c.restore();
                     });
                     V.it.forEach((i) => E("🎈", i[0], i[1] + Math.sin(now / 200) * 2, 22));
                     V.pr.forEach((s) => each(s[0], 12, (X) => {
                        c.fillStyle = "rgba(255,112,67,.35)"; c.beginPath(); c.arc(X, s[1], 9, 0, 7); c.fill();
                        c.fillStyle = "#ff7043"; c.beginPath(); c.arc(X, s[1], 5, 0, 7); c.fill();
                     }));
                     V.mo.forEach((m) => {
                        const s = sm("m" + m[0], m[2], m[3]), big = m[1] === "B", T = MT[m[1]];
                        E(T.em, s.x, s.y, big ? 78 : 28, m[6] < 0, m[7] ? 0.5 : 1);
                        if (m[4] < m[5]) {
                           const bw = big ? 64 : 28, by = s.y - T.hh - 6;
                           each(s.x, bw, (X) => { c.fillStyle = "#000"; c.fillRect(X - bw / 2, by, bw, 4); c.fillStyle = "#e53935"; c.fillRect(X - bw / 2, by, bw * Math.max(0, m[4] / m[5]), 4); });
                        }
                     });
                     V.pl.forEach((p, i) => {
                        const s = sm("p" + i, p[0], p[1]);
                        if (!p[3]) return E("👻", s.x, s.y - 4 + Math.sin(now / 300 + i) * 3, 24, false, 0.45);
                        if (p[4] && Math.floor(now / 100) % 2) return;
                        const n = Math.min(Math.max(p[2], 0), 5);
                        each(s.x, 40, (X) => {
                           for (let k = 0; k < n; k++) {
                              const ox = (k - (n - 1) / 2) * 11, bx = X + ox, by = s.y - 32 - Math.abs(ox) * 0.25 + (p[7] ? -2 : 0);
                              c.strokeStyle = "#455a64"; c.lineWidth = 0.8; c.beginPath(); c.moveTo(X, s.y - 8); c.lineTo(bx, by + 9); c.stroke();
                              c.fillStyle = COL[i % COL.length]; c.beginPath(); c.ellipse(bx, by, 7, 9, 0, 0, 7); c.fill();
                              c.fillStyle = "rgba(255,255,255,.55)"; c.beginPath(); c.ellipse(bx - 2.5, by - 3, 2, 3, 0, 0, 7); c.fill();
                           }
                        });
                        E(meta[i].e, s.x, s.y + 3, 26, p[6] < 0);
                        if (i === me) E("🔻", s.x, s.y - 54, 12);
                     });
                  }
                  function showEnd(m) {
                     playing = false;
                     cancelAnimationFrame(raf);
                     let extra = "";
                     const mine = (m.r || []).find((r) => r.u === uid());
                     if (mine && mine.g > 0 && !credited) {
                        credited = true;
                        const gr = mgGrantScaled("bf", mine.g * mgUnit(), mgGameCap());
                        extra = coopRewardNote(gr);
                        renderStats();
                        save();
                        if (gr.given > 0) {
                           showFloatingEffect("+" + gr.given + " 🪙 Vàng", "#fb8c00");
                           if (typeof flushSaveToCloud === "function") flushSaveToCloud(true, 0);
                        }
                     }
                     const head = m.lost ? "⚠️ Mất kết nối với chủ phòng." : m.win ? "🎉 Cả đội đã hạ gục CHIM TRÙM!" + extra : "💀 Thất bại." + extra;
                     const rows = (m.r || []).map((r) => `<tr><td>${r.e} ${esc(r.n)}</td><td>${r.al ? "Sống sót" : "Đã chết"}</td><td>${r.dmg}</td><td>${r.g ? r.g + " 🪙" : "-"}</td></tr>`).join("");
                     const res = $("bfRes");
                     res.innerHTML = `<div style="font-size:16px;font-weight:700">${head}</div>` + (rows ? `<table class="bf-tb"><tr><th>Người chơi</th><th>Kết quả</th><th>Sát thương</th><th>Vàng</th></tr>${rows}</table>` : "") +
                        `<div style="margin-top:10px"><button class="primary" onclick="bfLeave()">Về sảnh</button></div>`;
                     res.style.display = "block";
                  }
               })();

               // ===== 🚜 Bắn Xe Tăng - BẢN NHÓM 2-6 NGƯỜI (cùng bảo vệ chuồng gà, kiểu Battle City co-op) =====
               // Bản 1 người cũ (mgxOpen('tnk')) đã được xoá: chế độ "Chơi 1 người" của bản mới này (có thưởng vàng, có giới hạn mỗi ngày) thay thế.
               // Mạng: WebRTC P2P giống Bomberman/Balloon Fight (chủ phòng chạy ván). Firestore chỉ dùng để "bắt tay" vào phòng.
               // Dùng chung collection "bm_rooms" (phân biệt bằng trường game:"tk") nên KHÔNG phải sửa Firestore Rules.
               (function () {
                  // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
                  const TM_SOLO_TIME = 180; // Chơi 1 người: thời gian ván tối đa (giây)
                  const TM_TIME = 270; // Thời gian ván (giây). Hết giờ mà chưa hạ hết xe địch = thua
                  const TM_LIVES = 3; // Số mạng mỗi người
                  const TM_ENEMY_BASE = 8; // Tổng số xe địch của ván = số này + (số dưới) x số người
                  const TM_ENEMY_PER_PLAYER = 5;
                  const TM_FIELD_BASE = 3; // Số xe địch tối đa cùng lúc trên sân = số này + số người
                  const TM_SPAWN_EVERY = 3; // Cứ bao nhiêu giây thì có thêm 1 xe địch xuất hiện
                  const TM_DROP_EVERY = 4; // Cứ hạ bấy nhiêu xe địch thì rơi 1 vật phẩm (S nâng súng, F đóng băng, B nổ toàn màn, K khiên)
                  // ---- VÀNG THƯỞNG (chỉnh ở đây) ----
                  const TM_GOLD_BASE = 8; // Vàng cơ bản mỗi người khi cả đội thắng
                  const TM_GOLD_POOL_PER_PLAYER = 8; // Quỹ vàng chia theo % số xe địch đã hạ = số này x số người
                  const TM_OUT_MULT = 0.6; // Hệ số vàng của người đã hết mạng trước khi thắng (người còn sống = 1.0)
                  const TM_LOSE_GOLD = 0; // Vàng khi thua
                  // TM_DAILY_GOLD_CAP: trần/ngày giờ tính động bằng mgGameCap() (khối CÂN BẰNG THƯỞNG MINIGAME), thưởng nhân theo mgUnit()
                  // ---- MẠNG / PHÒNG ----
                  const TM_TURN = []; // Thêm máy chủ TURN nếu có: [{urls:"turn:...",username:"..",credential:".."}]
                  const TM_ROOM_LIMIT = 2; // Mỗi người được tạo tối đa bấy nhiêu phòng...
                  const TM_ROOM_WINDOW_SEC = 90; // ...trong khoảng thời gian này (giây)
                  const TM_NEW_BADGE = true; // true = hiện nhãn MỚI! nhấp nháy ở nút game; false = tắt
                  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                  const W = 15, H = 13; // Sân 15 x 13 ô. Chuồng gà ở giữa hàng cuối, địch xuất hiện ở 3 điểm hàng trên cùng
                  const SZ = 22 / 26, MG = (1 - SZ) / 2; // Kích thước xe (theo ô) và lề trong ô
                  const DIR = [[0, -1], [-1, 0], [0, 1], [1, 0]]; // 0 lên, 1 trái, 2 xuống, 3 phải
                  const EM = ["🐼", "🐯", "🐱", "🐶", "🐰", "🐻"];
                  const COL = ["#fcc419", "#69db7c", "#4dabf7", "#f783ac", "#ff922b", "#b197fc"];
                  const SPX = [5, 9, 3, 11, 1, 13]; // Cột xuất phát (hàng cuối) của từng người
                  const EN = { n: { hp: 1, sp: 1.75, col: "#868e96" }, f: { hp: 1, sp: 3.0, col: "#f08c00" }, a: { hp: 3, sp: 1.55, col: "#7048e8" } };
                  const PSP = 2.9; // Tốc độ xe người chơi (ô/giây)
                  const BASEX = 7 + MG;
                  const ICE = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" }].concat(TM_TURN) };
                  const $ = (id) => document.getElementById(id);
                  const R2 = (x) => Math.round(x * 100) / 100;
                  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
                  let G = null, net = null, V = null, meta = [], me = 0, playing = false, raf = 0, credited = false, ended = false, SM = {}, hudN = 0, lastSnap = 0;
                  let inp = { d: -1, f: 0 }, padD = -1, ks = [];

                  // ---------- GIAO DIỆN ----------
                  const st = document.createElement("style");
                  st.textContent = `#mg_tkm.tkm-full{position:fixed;inset:0;z-index:2147483000;margin:0;border-radius:0;overflow-y:auto;background:#fff;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px calc(env(safe-area-inset-bottom,0px) + 8px);box-sizing:border-box}
               .tkm-full .tkm-ctl{max-width:none}
               @media (orientation:landscape){.tkm-full .tkm-wrap{max-width:calc((100vh - 150px) * 1.1538)}}
               .tkm-hud{display:flex;gap:6px;flex-wrap:wrap;font-size:13px;font-weight:700;margin:8px 0 4px;align-items:center}
               .tkm-hud span{background:#fff;border:1px solid var(--line);border-radius:8px;padding:2px 7px}
               .tkm-wrap{position:relative;max-width:520px;margin:0 auto}.tkm-wrap canvas{width:100%;height:auto;display:block;border-radius:10px;touch-action:none}
               .tkm-ban{position:absolute;left:0;right:0;top:40%;text-align:center;font:700 20px var(--display);color:#fff;text-shadow:0 2px 6px #000;pointer-events:none}
               .tkm-ctl{display:flex;justify-content:space-between;align-items:center;max-width:520px;margin:10px auto 0;touch-action:none;user-select:none;-webkit-user-select:none}
               .tkm-pad{display:grid;grid-template-columns:repeat(3,54px);grid-template-rows:repeat(3,54px);gap:4px;touch-action:none;user-select:none;-webkit-user-select:none}
               .tkm-pad button,.tkm-fire{border:0;border-radius:14px;background:#2b8a3e;color:#fff;font-size:22px;touch-action:none;-webkit-tap-highlight-color:transparent}
               .tkm-pad button.on{background:#1b5e20;box-shadow:inset 0 0 0 3px #a5d6a7}
               .tkm-fire{width:96px;height:96px;border-radius:50%;background:#e53935;font:800 18px var(--display)}.tkm-fire.on{background:#b71c1c;box-shadow:inset 0 0 0 4px #ef9a9a}
               .tkm-btns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:10px 0}.tkm-btns input{padding:9px;border:1px solid var(--line);border-radius:10px;width:110px;text-align:center;font:inherit}
               .tkm-code{font:800 34px var(--display);letter-spacing:6px;text-align:center}.tkm-tb{width:100%;border-collapse:collapse;font-size:13px;margin-top:6px}.tkm-tb td,.tkm-tb th{padding:4px;border-bottom:1px solid var(--line);text-align:center}
               .tkm-new{position:absolute;top:-6px;right:0;background:#e53935;color:#fff;font:800 10px var(--display);padding:2px 6px;border-radius:8px;box-shadow:0 0 0 2px #fff;animation:tkmBlink .8s infinite;pointer-events:none;z-index:2}
               @keyframes tkmBlink{0%,100%{opacity:1;transform:scale(1) rotate(-8deg)}50%{opacity:.25;transform:scale(1.15) rotate(-8deg)}}
               .tkm-hot .mg-ico{animation:tkmBounce 1.2s infinite}@keyframes tkmBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}`;
                  document.head.appendChild(st);
                  const card = document.createElement("div");
                  card.className = "card";
                  card.id = "mg_tkm";
                  card.style.display = "none";
                  card.innerHTML = `<div class="row-between"><button class="ghost" onclick="tkmClose()" style="padding:4px 10px">&#8592; Quay lại</button><b style="font-family:var(--display)">🚜 Bắn Xe Tăng</b></div>
               <div id="tkmLobby"></div>
               <div id="tkmPlay" style="display:none"><div class="tkm-hud" id="tkmHud"></div>
               <div class="tkm-wrap"><canvas id="tkmCv"></canvas><div class="tkm-ban" id="tkmBan"></div></div>
               <div class="tkm-ctl"><div class="tkm-pad"><span></span><button data-d="0">▲</button><span></span><button data-d="1">◀</button><span></span><button data-d="3">▶</button><span></span><button data-d="2">▼</button><span></span></div><button class="tkm-fire" id="tkmFireBtn">BẮN</button></div>
               <div style="text-align:center;font-size:12px;color:var(--muted);margin-top:6px">Giữ nút BẮN để bắn liên tục. Đừng để chuồng gà 🐓 bị địch bắn trúng! Đạn của đồng đội không làm hại bạn.</div></div>
               <div class="mem-result" id="tkmRes" style="display:none"></div>`;
                  $("panel-minigame").appendChild(card);

                  // Nút game ở sảnh minigame đã có sẵn (đổi onclick thành tkmOpen()). Chỉ thêm nhãn MỚI! nhấp nháy.
                  const btn = document.querySelector('#mgLauncher .mg-app[onclick*="tkmOpen"]');
                  const seen = (() => { try { return localStorage.getItem("tkm_new_seen") === "1"; } catch (e) { return false; } })();
                  const showNew = TM_NEW_BADGE && !seen && !!btn;
                  if (showNew) {
                     btn.classList.add("tkm-hot");
                     const b = document.createElement("span");
                     b.className = "tkm-new"; b.textContent = "2-6 NGƯỜI!";
                     btn.appendChild(b);
                  }

                  const lob = (h) => ($("tkmLobby").innerHTML = h);
                  const uid = () => (currentUser ? currentUser.uid : "solo");
                  const myName = () => (currentUser && (currentUser.displayName || currentUser.email)) || "Nông dân";
                  function showLobbyUI() {
                     $("tkmLobby").style.display = "block";
                     $("tkmPlay").style.display = "none";
                     $("tkmRes").style.display = "none";
                  }
                  function home(note) {
                     showLobbyUI();
                     lob(`${note ? `<div style="text-align:center;color:#c62828;margin:8px 0">${note}</div>` : ""}
               <div style="text-align:center;font-size:13px;margin:10px 0">Chơi 1 người hoặc 👥 nhóm 2-6 người: cùng bảo vệ chuồng gà và hạ hết xe địch trong ${Math.round(TM_TIME / 60 * 10) / 10} phút (chơi 1 người: ${Math.round(TM_SOLO_TIME / 60)} phút) để nhận 🪙 Vàng!</div>
               ${coopDailyLine(mgDailyInfoKey("tk"))}
               <div data-mpbanner style="display:none;text-align:center;background:#fff3e0;color:#e65100;border:1px solid #ffb74d;border-radius:10px;padding:8px 10px;margin:8px 0;font-weight:700;font-size:13px">📶 Bạn đang dùng mạng 3G/4G/5G - chế độ nhiều người chỉ chơi được bằng Wi-Fi. Bạn vẫn có thể chơi 1 người.</div>
               <div class="tkm-btns"><button class="primary" data-mp onclick="tkmCreate()">🏠 Tạo phòng</button></div>
               <div class="tkm-btns"><input id="tkmCode" data-mp maxlength="4" inputmode="numeric" placeholder="MÃ PHÒNG"><button class="primary" data-mp onclick="tkmJoin()">🚪 Vào phòng</button></div>
               <div class="tkm-btns"><button class="primary" onclick="tkmSolo()">🎮 Chơi 1 người (có thưởng 🪙)</button></div>`);
                     mpNet.sync(card);
                  }
                  window.tkmOpen = function () {
                     const b = document.querySelector("#mgLauncher .tkm-new");
                     if (b) b.remove();
                     if (btn) btn.classList.remove("tkm-hot");
                     try { localStorage.setItem("tkm_new_seen", "1"); } catch (e) {}
                     $("mgLauncher").style.display = "none";
                     card.style.display = "block";
                     card.classList.add("tkm-full");
                     document.body.style.overflow = "hidden";
                     home();
                     window.scrollTo({ top: 0, behavior: "smooth" });
                  };
                  window.tkmClose = function () {
                     leave();
                     card.classList.remove("tkm-full");
                     document.body.style.overflow = "";
                     if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
                     card.style.display = "none";
                     $("mgLauncher").style.display = "block";
                  };
                  function leave() {
                     playing = false;
                     cancelAnimationFrame(raf);
                     if (G) { clearInterval(G.i1); clearInterval(G.i2); }
                     if (net && !net.solo) {
                        try { net.unsub && net.unsub(); } catch (e) {}
                        try {
                           if (net.host) {
                              Object.keys(net.peers).forEach((u) => { try { net.peers[u].pc.close(); } catch (e) {} window.FB.deleteDoc(window.FB.doc(db, "bm_rooms", net.code, "sig", u)).catch(() => {}); });
                              window.FB.deleteDoc(window.FB.doc(db, "bm_rooms", net.code)).catch(() => {});
                           } else {
                              net.pc.close();
                              window.FB.deleteDoc(window.FB.doc(db, "bm_rooms", net.code, "sig", uid())).catch(() => {});
                           }
                        } catch (e) {}
                     }
                     net = null; G = null; V = null; SM = {}; inp = { d: -1, f: 0 }; ks = []; padD = -1;
                  }
                  window.tkmLeave = function () { leave(); home(); };
                  mpNet.watch((cell) => { if (card.style.display === "none") return; if (cell && net && !net.solo) { leave(); home(mpNet.kick); } else mpNet.sync(card); });

                  // ---------- MẠNG ----------
                  const ready = () => {
                     if (mpNet.cellular()) { home(mpNet.msg); return false; }
                     if (!currentUser || !db || !window.FB) { alert("Vui lòng đăng nhập để chơi nhiều người!"); return false; }
                     return true;
                  };
                  function waitIce(pc) {
                     return new Promise((r) => {
                        if (pc.iceGatheringState === "complete") return r();
                        const f = () => { if (pc.iceGatheringState === "complete") { pc.removeEventListener("icegatheringstatechange", f); r(); } };
                        pc.addEventListener("icegatheringstatechange", f);
                        setTimeout(r, 4000);
                     });
                  }
                  const openPeers = () => Object.keys(net.peers).filter((u) => net.peers[u].ch && net.peers[u].ch.readyState === "open");
                  function bcast(o) {
                     const s = JSON.stringify(o);
                     const fast = !!o && o.t === "s" && !o.pz && s.length < 12000;
                  openPeers().forEach((u) => {
                     const P = net.peers[u];
                     try {
                        const useFast = fast && P.chS && P.chS.readyState === "open";
                        if (useFast && P.chS.bufferedAmount > 32768) return; // nghẽn: bỏ khung cũ, chờ khung mới
                        (useFast ? P.chS : P.ch).send(s);
                     } catch (e) {}
                  });
                  }
                  function lobbyList() {
                     return [{ n: myName(), e: EM[0] }].concat(openPeers().map((u, i) => ({ n: net.peers[u].n, e: EM[i + 1] })));
                  }
                  function renderLobby(list, isHost) {
                     lob(`<div style="text-align:center;font-size:12px;color:#c62828">Chủ phòng hãy giữ màn hình game luôn mở nhé!</div><br/><div style="text-align:center;font-size:12px;color:var(--muted);margin-top:8px">Mã phòng (gửi cho bạn bè)</div><div class="tkm-code">${net.code}</div>
               <div style="text-align:center;font-size:15px;margin:8px 0">${list.map((p) => `${p.e} ${esc(p.n)}`).join("<br>")}</div>
               <div class="tkm-btns">${isHost ? `<button class="primary" onclick="tkmStart()" ${list.length < 2 ? "disabled" : ""}>▶ Bắt đầu (${list.length}/6)</button>` : `<span>Đang chờ chủ phòng bắt đầu...</span>`}<button class="ghost" onclick="tkmLeave()">Thoát phòng</button></div>`);
                  }
                  function sendLobby() {
                     const l = lobbyList();
                     bcast({ t: "lobby", pl: l });
                     if (!G) renderLobby(l, true);
                  }
                  window.tkmCreate = async function () {
                     if (!ready()) return;
                     const t0 = Date.now();
                     let hist = [];
                     try { hist = JSON.parse(localStorage.getItem("tkm_room_hist") || "[]"); } catch (e) {}
                     hist = hist.filter((t) => t0 - t < TM_ROOM_WINDOW_SEC * 1000);
                     if (hist.length >= TM_ROOM_LIMIT) {
                        const wait = Math.ceil((TM_ROOM_WINDOW_SEC * 1000 - (t0 - hist[0])) / 1000);
                        return home("Bạn tạo phòng quá nhanh, thử lại sau " + wait + " giây.");
                     }
                     hist.push(t0);
                     try { localStorage.setItem("tkm_room_hist", JSON.stringify(hist)); } catch (e) {}
                     let code = "";
                     for (let i = 0; i < 4; i++) code += "0123456789"[Math.floor(Math.random() * 10)];
                     try {
                        await window.FB.setDoc(window.FB.doc(db, "bm_rooms", code), { host: uid(), name: myName(), game: "tk", status: "open", at: window.FB.serverTimestamp() });
                     } catch (e) { return home("Không tạo được phòng (kiểm tra mạng / quyền Firestore)."); }
                     net = { host: true, code, peers: {} };
                     net.unsub = window.FB.onSnapshot(window.FB.collection(db, "bm_rooms", code, "sig"), (sn) =>
                        sn.docChanges().forEach((c) => {
                           const d = c.doc.data(), u = c.doc.id;
                           if (!d || !d.offer || d.answer || G) return;
                           const old = net.peers[u];
                           if (old && old.ch && old.ch.readyState === "open") return;
                           if (!old && Object.keys(net.peers).length >= 5) return;
                           hostAccept(u, d);
                        }));
                     sendLobby();
                  };
                  async function hostAccept(u, d) {
                     try {
                        if (net.peers[u]) try { net.peers[u].pc.close(); } catch (e) {}
                        const pc = new RTCPeerConnection(ICE), P = (net.peers[u] = { pc, n: d.name || "Nông dân", ch: null });
                        pc.ondatachannel = (e) => {
                           if (e.channel.label === "s") { P.chS = e.channel; return; }
                     const ch = (P.ch = e.channel);
                           ch.onopen = () => sendLobby();
                           ch.onmessage = (m) => onHost(u, JSON.parse(m.data));
                           ch.onclose = () => peerGone(u);
                        };
                        await pc.setRemoteDescription(JSON.parse(d.offer));
                        await pc.setLocalDescription(await pc.createAnswer());
                        await waitIce(pc);
                        await window.FB.setDoc(window.FB.doc(db, "bm_rooms", net.code, "sig", u), { answer: JSON.stringify(pc.localDescription) }, { merge: true });
                     } catch (e) { console.debug("tkm accept", e); }
                  }
                  function peerGone(u) {
                     if (!net || !net.peers[u]) return;
                     if (G && !G.over) {
                        const p = G.pl.find((x) => x.u === u);
                        if (p && p.alive) { p.alive = 0; p.lv = 0; p.dir = -1; p.fire = 0; say(p.e + " đã mất kết nối"); }
                     } else if (!G) { delete net.peers[u]; sendLobby(); }
                  }
                  function onHost(u, m) {
                     if (!G || m.t !== "in") return;
                     const p = G.pl.find((x) => x.u === u);
                     if (!p) return;
                     const d = m.d | 0;
                     p.dir = d >= 0 && d <= 3 ? d : -1;
                     p.fire = m.f ? 1 : 0;
                  }
                  window.tkmJoin = async function () {
                     if (!ready()) return;
                     const code = ($("tkmCode").value || "").trim().toUpperCase();
                     if (code.length < 4) return home("Nhập mã phòng 4 chữ số.");
                     lob('<div style="text-align:center;margin:14px"><i class="fa-solid fa-spinner fa-spin"></i> Đang kết nối...</div>');
                     try {
                        const rs = await window.FB.getDoc(window.FB.doc(db, "bm_rooms", code));
                        if (!rs.exists() || rs.data().status !== "open") return home("Không tìm thấy phòng hoặc phòng đã bắt đầu.");
                        if (rs.data().game !== "tk") return home("Mã phòng này thuộc trò khác, không phải Bắn Xe Tăng.");
                        const pc = new RTCPeerConnection(ICE), ch = pc.createDataChannel("g"), chS = pc.createDataChannel("s", { ordered: false, maxRetransmits: 0 });
                        net = { host: false, code, pc, ch, chS };
                        ch.onmessage = (m) => onGuest(JSON.parse(m.data)); chS.onmessage = (m) => onGuest(JSON.parse(m.data));
                        ch.onclose = () => { if (net && !ended && !credited) { playing = false; cancelAnimationFrame(raf); showEnd({ win: false, r: [], lost: 1 }); } };
                        await pc.setLocalDescription(await pc.createOffer());
                        await waitIce(pc);
                        const ref = window.FB.doc(db, "bm_rooms", code, "sig", uid());
                        await window.FB.setDoc(ref, { offer: JSON.stringify(pc.localDescription), name: myName() });
                        net.unsub = window.FB.onSnapshot(ref, (s) => {
                           const d = s.data();
                           if (d && d.answer && !net.ans) { net.ans = 1; pc.setRemoteDescription(JSON.parse(d.answer)).catch(() => {}); }
                        });
                        setTimeout(() => { if (net && !net.host && ch.readyState !== "open") { leave(); home("Không kết nối được tới phòng (mạng có thể chặn P2P). Thử lại nhé."); } }, 15000);
                     } catch (e) { leave(); home("Lỗi kết nối phòng."); }
                  };
                  function onGuest(m) {
                     if (m.t === "lobby") renderLobby(m.pl, false);
                     else if (m.t === "start") { meta = m.pl; me = m.you; beginView(); }
                     else if (m.t === "s") { V = m; lastSnap = performance.now(); }
                     else if (m.t === "end") { ended = true; showEnd(m); }
                  }

                  // ---------- LUẬT CHƠI (chạy trên máy chủ phòng) ----------
                  const say = (t) => { G.msg = t; G.msgT = G.t; };
                  const cellAt = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? "s" : G.gr[y * W + x]);
                  const solidAt = (px, py) => "bswE".includes(cellAt(Math.floor(px), Math.floor(py)));
                  const snapV = (v) => Math.round((v - MG) / 0.5) * 0.5 + MG;
                  const hitBox = (a, b) => a.x < b.x + SZ && a.x + SZ > b.x && a.y < b.y + SZ && a.y + SZ > b.y;
                  // Tạo bản đồ ngẫu nhiên đối xứng trái-phải, luôn có đường tới chuồng gà (gạch phá được, thép/nước thì không)
                  function genMap() {
                     const fort = [[6, 12], [8, 12], [6, 11], [7, 11], [8, 11]];
                     const build = () => {
                        const g = Array(W * H).fill(".");
                        const set = (x, y, c) => { g[y * W + x] = c; g[y * W + (W - 1 - x)] = c; };
                        for (let y = 2; y <= 9; y++) for (let x = 0; x <= 7; x++) {
                           const r = Math.random();
                           if (r < 0.18) { set(x, y, "b"); if (x < 7 && Math.random() < 0.5) set(x + 1, y, "b"); }
                           else if (r < 0.225) set(x, y, "s");
                           else if (r < 0.26) set(x, y, "w");
                           else if (r < 0.33) set(x, y, "g");
                        }
                        fort.forEach(([x, y]) => (g[y * W + x] = "b"));
                        g[12 * W + 7] = "E";
                        return g;
                     };
                     for (let tries = 0; tries < 40; tries++) {
                        const g = build(), seen = new Set(), q = [[0, 0]];
                        seen.add(0);
                        while (q.length) {
                           const [x, y] = q.pop();
                           for (const [dx, dy] of DIR) {
                              const nx = x + dx, ny = y + dy;
                              if (nx < 0 || ny < 0 || nx >= W || ny >= H || seen.has(ny * W + nx)) continue;
                              if ("swE".includes(g[ny * W + nx])) continue;
                              seen.add(ny * W + nx); q.push([nx, ny]);
                           }
                        }
                        if (seen.has(10 * W + 7) && seen.has(12 * W + 1) && seen.has(12 * W + 13) && seen.has(0 * W + 14)) return g;
                     }
                     const g = Array(W * H).fill(".");
                     fort.forEach(([x, y]) => (g[y * W + x] = "b"));
                     g[12 * W + 7] = "E";
                     return g;
                  }
                  function respawn(p) {
                     p.x = SPX[p.i] + MG; p.y = 12 + MG; p.d = 0; p.shield = 2; p.ghost = 1.5; p.cd = 0; p.star = 0;
                  }
                  function mkGame(list, solo) {
                     const n = list.length;
                     G = { t: 0, gr: genMap(), solo, over: 0, paused: 0, last: 0, freeze: 0, nid: 1, msg: "", msgT: -9,
                        total: TM_ENEMY_BASE + TM_ENEMY_PER_PLAYER * n, spawned: 0, killed: 0, spT: 1, en: [], bl: [], pu: [],
                        pl: list.map((l, i) => ({ pl: 1, i, u: l.u, n: l.n, e: EM[i], x: 0, y: 0, d: 0, lv: TM_LIVES, alive: 1, star: 0, shield: 0, ghost: 0, cd: 0, dir: -1, fire: 0, kills: 0 })) };
                     G.pl.forEach((p) => { respawn(p); p.shield = 3; });
                  }
                  function blocked(t, x, y) {
                     const e = SZ - 0.001;
                     if (solidAt(x, y) || solidAt(x + e, y) || solidAt(x, y + e) || solidAt(x + e, y + e)) return true;
                     const o = { x, y };
                     if (t.pl) return t.ghost > 0 ? false : G.en.some((q) => hitBox(o, q));
                     return G.pl.some((p) => p.alive && p.ghost <= 0 && hitBox(o, p)) || G.en.some((q) => q !== t && hitBox(o, q));
                  }
                  function moveT(t, d, sp, dt) {
                     if (t.d !== d) {
                        t.d = d;
                        const sx = d % 2 === 0 ? snapV(t.x) : t.x, sy = d % 2 === 1 ? snapV(t.y) : t.y;
                        if (!blocked(t, sx, sy)) { t.x = sx; t.y = sy; }
                     }
                     const nx = t.x + DIR[d][0] * sp * dt, ny = t.y + DIR[d][1] * sp * dt;
                     if (blocked(t, nx, ny)) return false;
                     t.x = nx; t.y = ny; return true;
                  }
                  function shoot(t, own, sp) {
                     G.bl.push({ x: t.x + SZ / 2 + DIR[t.d][0] * 0.5, y: t.y + SZ / 2 + DIR[t.d][1] * 0.5, d: t.d, own, sp });
                  }
                  function killEn(e, by, drop) {
                     G.en.splice(G.en.indexOf(e), 1);
                     G.killed++;
                     if (G.pl[by]) G.pl[by].kills++;
                     if (drop && G.killed % TM_DROP_EVERY === 0) G.pu.push({ x: e.x, y: e.y, k: "SFBK"[Math.floor(Math.random() * 4)], t: 12 });
                  }
                  function hurt(p) {
                     if (!p.alive || p.shield > 0) return;
                     p.lv--;
                     if (p.lv <= 0) { p.alive = 0; p.dir = -1; p.fire = 0; say(p.e + " " + p.n + " đã hết mạng!"); }
                     else respawn(p);
                  }
                  // khoảng cách gần nhất tới gốc toạ độ của đoạn thẳng (ax,ay)->(bx,by)
                  const segMin = (ax, ay, bx, by) => {
                     const dx = bx - ax, dy = by - ay, l = dx * dx + dy * dy;
                     const t = l ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / l)) : 0;
                     return Math.hypot(ax + dx * t, ay + dy * t);
                  };
                  const pickDir = (e) => { const r = Math.random(); return r < 0.35 ? 2 : r < 0.5 ? (e.x < BASEX ? 3 : 1) : Math.floor(Math.random() * 4); };
                  function tick(now) {
                     const g = G;
                     if (!g || g.over) return;
                     if (g.paused) { g.last = now; return; }
                     const dt = Math.min(0.1, (now - (g.last || now)) / 1000); g.last = now;
                     g.t += dt; g.freeze -= dt;
                     // người chơi
                     for (const p of g.pl) {
                        if (!p.alive) continue;
                        p.cd -= dt; p.shield -= dt; p.ghost -= dt;
                        if (p.dir >= 0) moveT(p, p.dir, PSP, dt);
                        if (p.fire && p.cd <= 0 && g.bl.filter((b) => b.own === p.i).length < 2) { shoot(p, p.i, 7.7 + p.star * 1.5); p.cd = p.star ? 0.25 : 0.38; }
                     }
                     // địch xuất hiện
                     if ((g.spT -= dt) <= 0 && g.spawned < g.total && g.en.length < TM_FIELD_BASE + g.pl.length) {
                        const i = g.spawned, k = i % 5 === 4 ? "a" : i % 3 === 2 ? "f" : "n";
                        const cols = [0, 7, 14].sort(() => Math.random() - 0.5);
                        let ok = false;
                        for (const col of cols) {
                           const e = { id: g.nid++, k, x: col + MG, y: MG, d: 2, hp: EN[k].hp, cd: 1 + Math.random(), turn: 1 };
                           if (!g.pl.some((p) => p.alive && hitBox(e, p)) && !g.en.some((o) => hitBox(e, o))) { g.en.push(e); ok = true; break; }
                        }
                        if (ok) { g.spawned++; g.spT = TM_SPAWN_EVERY; } else g.spT = 0.5;
                     }
                     // địch di chuyển + bắn
                     if (g.freeze <= 0) for (const e of g.en) {
                        const moved = moveT(e, e.d, EN[e.k].sp, dt);
                        if ((e.turn -= dt) <= 0 || !moved) { e.turn = 0.7 + Math.random() * 1.5; e.d = pickDir(e); }
                        if ((e.cd -= dt) <= 0) { e.cd = 1.2 + Math.random() * 1.3; shoot(e, -1, 5); }
                     }
                     // đạn
                     for (const b of g.bl) {
                        b.px = b.x; b.py = b.y;
                        b.x += DIR[b.d][0] * b.sp * dt; b.y += DIR[b.d][1] * b.sp * dt;
                        const cx = Math.floor(b.x), cy = Math.floor(b.y);
                        if (cx < 0 || cy < 0 || cx >= W || cy >= H) { b.dead = 1; continue; }
                        const c = g.gr[cy * W + cx];
                        if (c === "b") { g.gr[cy * W + cx] = "."; b.dead = 1; }
                        else if (c === "s") { const o = g.pl[b.own]; if (o && o.star >= 2) g.gr[cy * W + cx] = "."; b.dead = 1; }
                        else if (c === "E") { b.dead = 1; if (b.own < 0) { say("🐓 Chuồng gà bị phá rồi!"); return finish(false, "🐓 Chuồng gà bị phá rồi!"); } }
                        else if (b.own >= 0) {
                           const e = g.en.find((q) => b.x > q.x && b.x < q.x + SZ && b.y > q.y && b.y < q.y + SZ);
                           if (e) { b.dead = 1; if (--e.hp <= 0) killEn(e, b.own, true); }
                        } else {
                           const p = g.pl.find((q) => q.alive && b.x > q.x && b.x < q.x + SZ && b.y > q.y && b.y < q.y + SZ);
                           if (p) { b.dead = 1; hurt(p); }
                        }
                     }
                     // đạn của mình chạm đạn của địch thì cả 2 viên triệt tiêu nhau (tính theo quãng đường đi trong tick, đạn nhanh không xuyên qua nhau được)
                     const mine = g.bl.filter((x) => !x.dead && x.own >= 0), foes = g.bl.filter((x) => !x.dead && x.own < 0);
                     for (const a of mine) for (const e of foes) {
                        if (a.dead || e.dead) continue;
                        if (segMin(a.px - e.px, a.py - e.py, a.x - e.x, a.y - e.y) < 0.3) a.dead = e.dead = 1;
                     }
                     g.bl = g.bl.filter((b) => !b.dead);
                     // vật phẩm
                     for (const u of g.pu) {
                        u.t -= dt;
                        const p = g.pl.find((q) => q.alive && Math.abs(u.x - q.x) < 0.77 && Math.abs(u.y - q.y) < 0.77);
                        if (!p) continue;
                        u.t = 0;
                        if (u.k === "S") p.star = Math.min(3, p.star + 1);
                        else if (u.k === "F") { g.freeze = 6; say("" + p.e + " đóng băng địch!"); }
                        else if (u.k === "K") p.shield = 8;
                        else { say("💥 " + p.e + " nổ toàn màn!"); for (const e of [...g.en]) killEn(e, p.i, false); }
                     }
                     g.pu = g.pu.filter((u) => u.t > 0);
                     if (g.killed >= g.total) return finish(true);
                     if (g.t >= (g.solo ? TM_SOLO_TIME : TM_TIME)) return finish(false, "⏰ Hết giờ!");
                     if (g.pl.every((p) => !p.alive)) finish(false, "Cả đội hết mạng!");
                  }
                  function snap() {
                     const g = G;
                     return { t: "s", tm: R2(g.t), gr: g.gr.join(""),
                        pl: g.pl.map((p) => [R2(p.x), R2(p.y), p.d, p.lv, p.alive ? 1 : 0, p.shield > 0 ? 1 : 0, p.star, p.kills, p.ghost > 0 ? 1 : 0]),
                        en: g.en.map((e) => [e.id, e.k, R2(e.x), R2(e.y), e.d, e.hp]), bl: g.bl.map((b) => [R2(b.x), R2(b.y), b.d, b.own, b.sp]),
                        pu: g.pu.map((u) => [R2(u.x), R2(u.y), u.k]), fz: g.freeze > 0 ? 1 : 0, left: g.total - g.killed, ms: g.msg, mt: g.msgT };
                  }
                  function finish(win, why) {
                     const g = G;
                     if (!g || g.over) return;
                     g.over = 1; clearInterval(g.i1); clearInterval(g.i2);
                     const tot = g.pl.reduce((s, p) => s + p.kills, 0) || 1;
                     const r = g.pl.map((p) => {
                        let gold = 0;
                        gold = win ? Math.round((TM_GOLD_BASE + TM_GOLD_POOL_PER_PLAYER * g.pl.length * (p.kills / tot)) * (p.alive ? 1 : TM_OUT_MULT)) : TM_LOSE_GOLD;
                        return { u: p.u, n: p.n, e: p.e, lv: p.lv, k: p.kills, al: p.alive ? 1 : 0, g: gold };
                     });
                     const m = { t: "end", win, why: why || "", r, solo: g.solo };
                     if (net && net.host) bcast(m);
                     ended = true;
                     showEnd(m);
                  }

                  // ---------- BẮT ĐẦU / HIỂN THỊ ----------
                  window.tkmSolo = function () {
                     leave();
                     net = { host: true, solo: 1, peers: {}, code: "-" };
                     startGame([{ u: uid(), n: myName() }], true);
                  };
                  window.tkmStart = function () {
                     if (!net || !net.host) return;
                     const ps = openPeers();
                     if (!ps.length) return;
                     const list = [{ u: uid(), n: myName() }].concat(ps.map((u) => ({ u, n: net.peers[u].n })));
                     window.FB.setDoc(window.FB.doc(db, "bm_rooms", net.code), { status: "playing" }, { merge: true }).catch(() => {});
                     startGame(list, false);
                  };
                  function startGame(list, solo) {
                     mkGame(list, solo);
                     meta = G.pl.map((p) => ({ n: p.n, e: p.e }));
                     me = 0;
                     if (!solo) list.forEach((l, i) => { if (i > 0) { try { net.peers[l.u].ch.send(JSON.stringify({ t: "start", you: i, pl: meta })); } catch (e) {} } });
                     beginView();
                     G.last = performance.now();
                     G.i1 = setInterval(() => tick(performance.now()), 33);
                     G.i2 = setInterval(() => { if (G && !G.over) bcast(snap()); }, 40);
                  }
                  function beginView() {
                     credited = false; ended = false; playing = true; SM = {}; V = null; inp = { d: -1, f: 0 }; padD = -1; ks = [];
                     try { navigator.wakeLock && navigator.wakeLock.request("screen"); } catch (e) {}
                     $("tkmLobby").style.display = "none";
                     $("tkmRes").style.display = "none";
                     $("tkmPlay").style.display = "block";
                     cancelAnimationFrame(raf);
                     loop();
                  }
                  function sendIn() {
                     if (!playing) return;
                     if (net && net.host) { const p = G && G.pl[0]; if (p) { p.dir = inp.d; p.fire = inp.f; } }
                     else if (net && net.ch && net.ch.readyState === "open") net.ch.send(JSON.stringify({ t: "in", d: inp.d, f: inp.f }));
                  }
                  const KEYDIR = { ArrowUp: 0, w: 0, ArrowLeft: 1, a: 1, ArrowDown: 2, s: 2, ArrowRight: 3, d: 3 };
                  function applyIn() {
                     const d = padD >= 0 ? padD : ks.length ? KEYDIR[ks[ks.length - 1]] : -1;
                     if (d !== inp.d) { inp.d = d; sendIn(); }
                  }
                  function setFire(v) {
                     $("tkmFireBtn").classList.toggle("on", !!v);
                     if (inp.f !== v) { inp.f = v; sendIn(); }
                  }
                  // Pad cảm ứng kiểu "lướt": đặt ngón vào pad rồi trượt tới đâu, hướng đổi theo tới đó
                  const padEl = card.querySelector(".tkm-pad"), padBtns = Array.from(padEl.querySelectorAll("button"));
                  let padId = null;
                  const padDirOf = (e) => {
                     const r = padEl.getBoundingClientRect(), vx = e.clientX - (r.left + r.width / 2), vy = e.clientY - (r.top + r.height / 2), m = Math.hypot(vx, vy);
                     if (m < r.width * 0.12) return -1;
                     return Math.abs(vx) > Math.abs(vy) ? (vx > 0 ? 3 : 1) : vy > 0 ? 2 : 0;
                  };
                  const padSet = (e) => { padD = padDirOf(e); padBtns.forEach((b) => b.classList.toggle("on", +b.dataset.d === padD)); applyIn(); };
                  const padEnd = (e) => {
                     if (e.pointerId !== padId) return;
                     padId = null; padD = -1;
                     padBtns.forEach((b) => b.classList.remove("on"));
                     applyIn();
                  };
                  padEl.onpointerdown = (e) => { e.preventDefault(); padId = e.pointerId; try { padEl.setPointerCapture(e.pointerId); } catch (err) {} padSet(e); };
                  padEl.onpointermove = (e) => { if (e.pointerId === padId) { e.preventDefault(); padSet(e); } };
                  padEl.onpointerup = padEnd; padEl.onpointercancel = padEnd; padEl.onlostpointercapture = padEnd;
                  padEl.oncontextmenu = (e) => e.preventDefault();
                  const fireEl = $("tkmFireBtn");
                  fireEl.onpointerdown = (e) => { e.preventDefault(); try { fireEl.setPointerCapture(e.pointerId); } catch (err) {} setFire(1); };
                  fireEl.onpointerup = () => setFire(0); fireEl.onpointercancel = () => setFire(0); fireEl.onlostpointercapture = () => setFire(0);
                  fireEl.oncontextmenu = (e) => e.preventDefault();
                  window.addEventListener("keydown", (e) => {
                     if (!playing || card.style.display === "none") return;
                     const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
                     if (k === " ") { e.preventDefault(); setFire(1); }
                     else if (k in KEYDIR) { e.preventDefault(); if (!ks.includes(k)) ks.push(k); applyIn(); }
                  });
                  window.addEventListener("keyup", (e) => {
                     const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
                     if (k === " ") setFire(0);
                     ks = ks.filter((x) => x !== k); applyIn();
                  });
                  // Chủ phòng chuyển tab/khoá màn hình: tạm dừng ván (giống Bomberman) để không bị đứng hình khi quay lại
                  document.addEventListener("visibilitychange", () => {
                     if (!G || !net || !net.host || G.over) return;
                     if (document.hidden) { G.paused = 1; bcast(Object.assign({}, snap(), { pz: 1 })); }
                     else { G.paused = 0; G.last = performance.now(); }
                  });

                  function sm(key, x, y) {
                     if (net && net.host) return { x, y };
                     let s = SM[key];
                     if (!s || Math.hypot(x - s.x, y - s.y) > 2) s = SM[key] = { x, y };
                     else { s.x += (x - s.x) * 0.35; s.y += (y - s.y) * 0.35; }
                     return s;
                  }
                  function loop() {
                     if (!playing) return;
                     raf = requestAnimationFrame(loop);
                     if (net && net.host && G) V = snap();
                     if (V) { draw(); if (hudN++ % 6 === 0) hud(); }
                  }
                  function hud() {
                     const m = Math.max(0, (net && net.solo ? TM_SOLO_TIME : TM_TIME) - V.tm);
                     $("tkmHud").innerHTML = `<span>⏱ ${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, "0")}</span><span>🎯 Địch còn: ${V.left}</span>${V.fz ? "<span>❄️</span>" : ""}` +
                        V.pl.map((p, i) => `<span style="${i === me ? "border-color:#2b8a3e" : ""}">${meta[i].e}${p[4] ? "❤️".repeat(p[3]) : "💀"}${p[6] ? " " + "★".repeat(p[6]) : ""} ${p[7]}</span>`).join("");
                     const mine = V.pl[me];
                     const stale = net && !net.host && performance.now() - lastSnap > 1500;
                     $("tkmBan").textContent = stale ? "Chủ phòng tạm rời game, đang chờ..." : V.tm - V.mt < 3.5 ? V.ms : mine && !mine[4] ? "💀 Bạn đã hết mạng - đang xem đồng đội" : "";
                  }
                  function draw() {
                     const cv = $("tkmCv"), w = cv.clientWidth || 320, cw = Math.round(w * Math.min(1.5, window.devicePixelRatio || 1));
                     if (cv.width !== cw) { cv.width = cw; cv.height = Math.round((cw * H) / W); }
                     const T = cv.width / W, c = cv.getContext("2d"), now = performance.now();
                     c.setTransform(1, 0, 0, 1, 0, 0);
                     c.fillStyle = "#26382b"; c.fillRect(0, 0, cv.width, cv.height);
                     const Rc = (x, y, w2, h2) => c.fillRect(x * T, y * T, w2 * T, h2 * T);
                     c.textAlign = "center"; c.textBaseline = "middle";
                     const E = (ch, x, y, s) => { const sp = window.__emoSprite(ch, s * T); c.drawImage(sp, x * T - sp.width / 2, y * T + T * 0.04 - sp.height / 2); };
                     c.lineWidth = Math.max(1, T * 0.05);
                     for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
                        const ch = V.gr[y * W + x];
                        if (ch === "b") {
                           c.fillStyle = "#c0623a"; Rc(x, y, 1, 1); c.strokeStyle = "#7a3b1f"; c.strokeRect(x * T + 0.5, y * T + 0.5, T - 1, T - 1);
                           c.beginPath(); c.moveTo(x * T, (y + 0.5) * T); c.lineTo((x + 1) * T, (y + 0.5) * T); c.moveTo((x + 0.5) * T, y * T); c.lineTo((x + 0.5) * T, (y + 0.5) * T); c.stroke();
                        } else if (ch === "s") {
                           c.fillStyle = "#adb5bd"; Rc(x, y, 1, 1); c.strokeStyle = "#495057"; c.lineWidth = Math.max(1.5, T * 0.08); c.strokeRect((x + 0.12) * T, (y + 0.12) * T, 0.76 * T, 0.76 * T); c.lineWidth = Math.max(1, T * 0.05);
                        } else if (ch === "w") {
                           c.fillStyle = "#3b8be0"; Rc(x, y, 1, 1); c.fillStyle = "rgba(255,255,255,.25)"; Rc(x + 0.15, y + 0.3 + 0.05 * Math.sin(now / 300 + x), 0.7, 0.08); Rc(x + 0.15, y + 0.65 + 0.05 * Math.cos(now / 300 + y), 0.7, 0.08);
                        } else if (ch === "E") { c.fillStyle = "#f1c96a"; Rc(x, y, 1, 1); E("🐓", x + 0.5, y + 0.5, 0.8); }
                     }
                     const tank = (x, y, d, col) => {
                        c.fillStyle = col; Rc(x, y, SZ, SZ); c.fillStyle = "rgba(0,0,0,.27)"; Rc(x + 0.15, y + 0.15, SZ - 0.3, SZ - 0.3);
                        c.fillStyle = "#222";
                        const cx = x + SZ / 2, cy = y + SZ / 2, bw = 0.15, bl = 0.54;
                        if (d === 0) Rc(cx - bw / 2, y - 0.115, bw, bl); else if (d === 2) Rc(cx - bw / 2, cy, bw, bl);
                        else if (d === 1) Rc(x - 0.115, cy - bw / 2, bl, bw); else Rc(cx, cy - bw / 2, bl, bw);
                     };
                     V.en.forEach((e) => {
                        const s = sm("e" + e[0], e[2], e[3]);
                        tank(s.x, s.y, e[4], V.fz ? "#74c0fc" : e[1] === "a" && e[5] > 1 ? "#9775fa" : EN[e[1]].col);
                     });
                     V.pl.forEach((p, i) => {
                        if (!p[4]) return;
                        const s = sm("p" + i, p[0], p[1]);
                        if (p[8] && Math.floor(now / 120) % 2) return;
                        tank(s.x, s.y, p[2], COL[i]);
                        E(meta[i].e, s.x + SZ / 2, s.y + SZ / 2, 0.5);
                        if (p[5]) { c.strokeStyle = "#22b8cf"; c.lineWidth = Math.max(2, T * 0.1); c.beginPath(); c.arc((s.x + SZ / 2) * T, (s.y + SZ / 2) * T, 0.65 * T, 0, 7); c.stroke(); c.lineWidth = Math.max(1, T * 0.05); }
                        if (i === me) E("🔻", s.x + SZ / 2, s.y - 0.3, 0.35);
                     });
                     const ex = net && net.host ? 0 : Math.min(0.12, (now - lastSnap) / 1000);
                     V.bl.forEach((b) => {
                        c.fillStyle = b[3] >= 0 ? "#fff" : "#ff8787";
                        c.beginPath(); c.arc((b[0] + DIR[b[2]][0] * b[4] * ex) * T, (b[1] + DIR[b[2]][1] * b[4] * ex) * T, 0.11 * T, 0, 7); c.fill();
                     });
                     for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (V.gr[y * W + x] === "g") { c.fillStyle = "rgba(47,158,68,.6)"; Rc(x, y, 1, 1); }
                     V.pu.forEach((u) => {
                        c.fillStyle = "#e64980"; c.beginPath(); c.arc((u[0] + SZ / 2) * T, (u[1] + SZ / 2) * T, 0.42 * T, 0, 7); c.fill();
                        c.fillStyle = "#fff"; c.font = "bold " + 0.5 * T + "px sans-serif"; c.fillText(u[2], (u[0] + SZ / 2) * T, (u[1] + SZ / 2) * T + T * 0.03);
                     });
                  }
                  function showEnd(m) {
                     playing = false;
                     cancelAnimationFrame(raf);
                     let extra = "";
                     const mine = (m.r || []).find((r) => r.u === uid());
                     if (mine && mine.g > 0 && !credited) {
                        credited = true;
                        const gr = mgGrantScaled("tk", mine.g * mgUnit(), mgGameCap());
                        extra = coopRewardNote(gr);
                        renderStats();
                        save();
                        if (gr.given > 0) {
                           showFloatingEffect("+" + gr.given + " 🪙 Vàng", "#fb8c00");
                           if (typeof flushSaveToCloud === "function") flushSaveToCloud(true, 0);
                        }
                     }
                     const head = m.lost ? "⚠️ Mất kết nối với chủ phòng." : m.win ? "🎉 Cả đội đã hạ hết xe địch, chuồng gà an toàn!" + extra : "💀 Thất bại" + (m.why ? " - " + m.why : "") + ".";
                     const rows = (m.r || []).map((r) => `<tr><td>${r.e} ${esc(r.n)}</td><td>${r.al ? "Còn " + r.lv + " ❤️" : "Hết mạng"}</td><td>${r.k}</td><td>${r.g ? r.g + " 🪙" : "-"}</td></tr>`).join("");
                     const res = $("tkmRes");
                     res.innerHTML = `<div style="font-size:16px;font-weight:700">${head}</div>` + (rows ? `<table class="tkm-tb"><tr><th>Người chơi</th><th>Kết quả</th><th>Xe địch hạ</th><th>Vàng</th></tr>${rows}</table>` : "") +
                        `<div style="margin-top:10px"><button class="primary" onclick="tkmLeave()">Về sảnh</button></div>`;
                     res.style.display = "block";
                  }
                  })();


               // ===== 🎲 BẦU CUA TÔM CÁ (chọn 1 linh vật + mức cược 5/10/20 🪙 mỗi ván; thắng tối đa 3000 🪙/ngày) =====
               // Luật: lắc 3 xúc xắc. Linh vật bạn chọn ra N lần => thắng N x tiền cược (và nhận lại tiền cược). Không ra => mất tiền cược.
               // Giới hạn: tổng vàng LỜI (tiền thắng) trong 1 ngày không quá BC_DAILY_WIN_CAP. Reset 00h00 giờ VN, lưu trong state.coopDaily.bc (đồng bộ mây cùng save).
               // Kết quả được tính + lưu NGAY khi bấm Lắc (hiệu ứng chỉ để xem) nên thoát/tải lại trang giữa chừng cũng không lách được.
               (function () {
                  // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
                  const BC_BETS = [5, 10, 20]; // Các mức cược mỗi ván (🪙)
                  const BC_DAILY_WIN_CAP = 3000; // Tổng vàng LỜI tối đa mỗi người được thắng trong 1 ngày (reset 00h00 giờ VN)
                  const BC_ROLL_MS = 1100; // Thời gian hiệu ứng lắc (ms)
                  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                  const SYM = [
                     { id: 0, em: "🎃", n: "Bầu" }, { id: 1, em: "🦀", n: "Cua" }, { id: 2, em: "🦐", n: "Tôm" },
                     { id: 3, em: "🐟", n: "Cá" }, { id: 4, em: "🐓", n: "Gà" }, { id: 5, em: "🦌", n: "Nai" }
                  ];
                  const $ = (id) => document.getElementById(id);
                  let bet = BC_BETS[0], pick = -1, busy = false, hist = [], timer = 0;

                  const st = document.createElement("style");
                  st.textContent = `#mg_bc.bc-full{position:fixed;inset:0;z-index:2147483000;margin:0;border-radius:0;overflow-y:auto;background:#fff;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px calc(env(safe-area-inset-bottom,0px) + 8px);box-sizing:border-box}
#mg_bc.bc-full>*{max-width:560px;margin-left:auto;margin-right:auto}
.bc-info{display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:13px;font-weight:700;margin:10px 0}
.bc-info span{border:1px solid var(--line);border-radius:8px;padding:3px 8px}
.bc-sec{font-size:12px;font-weight:700;margin:10px 0 4px;text-align:center}
.bc-bets{display:flex;gap:8px;justify-content:center}
.bc-bets button{min-width:84px;padding:9px 6px;border:2px solid var(--line);border-radius:12px;background:rgba(0,0,0,.04);font:800 15px var(--display);color:inherit}
.bc-bets button.on{border-color:#e65100;background:#fff3e0;color:#e65100}
.bc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:360px;margin:0 auto}
.bc-tile{border:2px solid var(--line);border-radius:14px;background:rgba(0,0,0,.04);padding:8px 2px;font:700 13px var(--display);color:inherit;text-align:center;touch-action:manipulation}
.bc-tile b{display:block;font-size:38px;line-height:1.15}
.bc-tile.on{border-color:#2b8a3e;background:#e8f5e9;color:#1b5e20;box-shadow:0 0 0 2px #a5d6a7}
.bc-dice{display:flex;gap:10px;justify-content:center;margin:14px 0 6px}
.bc-die{width:72px;height:72px;border-radius:14px;background:#fff;border:2px solid #bbb;display:flex;align-items:center;justify-content:center;font-size:42px;box-shadow:0 3px 0 #bbb;color:#333}
.bc-die.win{border-color:#2b8a3e;box-shadow:0 0 0 3px #a5d6a7}
.bc-die.roll{animation:bcShake .15s infinite}
@keyframes bcShake{0%{transform:rotate(-8deg) translateY(0)}50%{transform:rotate(8deg) translateY(-4px)}100%{transform:rotate(-8deg) translateY(0)}}
.bc-msg{text-align:center;font-size:14px;min-height:42px;margin:6px 0}
.bc-roll{display:block;margin:6px auto;width:100%;max-width:360px;padding:12px;font-size:16px}
.bc-roll:disabled{opacity:.5}
.bc-hist{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;font-size:12px;margin-top:8px}
.bc-hist span{border:1px solid var(--line);border-radius:8px;padding:2px 6px}`;
                  document.head.appendChild(st);

                  const card = document.createElement("div");
                  card.className = "card";
                  card.id = "mg_bc";
                  card.style.display = "none";
                  card.innerHTML = `<div class="row-between"><button class="ghost" onclick="bcClose()" style="padding:4px 10px">&#8592; Quay lại</button><b style="font-family:var(--display)">🎲 Bầu Cua Tôm Cá</b></div>
               <div class="bc-info"><span>🪙 Vàng: <b id="bcGold">0</b></span><span id="bcDaily"></span></div>
               <div class="bc-sec">1. Chọn mức cược mỗi ván</div><div class="bc-bets" id="bcBets"></div>
               <div class="bc-sec">2. Chọn 1 linh vật</div><div class="bc-grid" id="bcGrid"></div>
               <div class="bc-dice" id="bcDice"><div class="bc-die">🎲</div><div class="bc-die">🎲</div><div class="bc-die">🎲</div></div>
               <div class="bc-msg" id="bcMsg"></div>
               <button class="primary bc-roll" id="bcRoll" onclick="bcRoll()">🎲 LẮC!</button>
               <div class="bc-hist" id="bcHist"></div>
               <div style="text-align:center;font-size:11px;color:var(--muted);margin-top:10px">Linh vật bạn chọn ra 1/2/3 lần thì thắng 1x/2x/3x tiền cược (và nhận lại tiền cược). Không ra thì mất tiền cược. Mỗi ngày chỉ được thắng tối đa ${BC_DAILY_WIN_CAP} 🪙 (reset 00h00).</div>`;
                  $("panel-minigame").appendChild(card);

                  const apps = document.querySelector("#mgLauncher .mg-apps");
                  const btn = document.createElement("button");
                  btn.className = "mg-app";
                  btn.onclick = () => window.bcOpen();
                  btn.innerHTML = '<span class="mg-ico">🎲</span><span class="mg-name">Bầu Cua Tôm Cá</span>';
                  apps.appendChild(btn);

                  function rnd6() { // ngẫu nhiên an toàn, không lệch
                     const u = new Uint8Array(1);
                     do { crypto.getRandomValues(u); } while (u[0] >= 252);
                     return u[0] % 6;
                  }
                  const dailyInfo = () => coopDailyInfo("bc", BC_DAILY_WIN_CAP);
                  function renderTop() {
                     const d = dailyInfo();
                     $("bcGold").textContent = state.gold.toLocaleString("vi-VN");
                     $("bcDaily").innerHTML = `Đã thắng hôm nay: <b>${d.used}/${d.cap}</b>`;
                     $("bcDaily").style.color = d.left <= 0 ? "#c62828" : "";
                  }
                  function renderControls() {
                     $("bcBets").innerHTML = BC_BETS.map((b) => `<button class="${b === bet ? "on" : ""}" ${busy ? "disabled" : ""} onclick="bcBet(${b})">${b} 🪙</button>`).join("");
                     $("bcGrid").innerHTML = SYM.map((s) => `<button class="bc-tile ${s.id === pick ? "on" : ""}" ${busy ? "disabled" : ""} onclick="bcPick(${s.id})"><b>${s.em}</b>${s.n}</button>`).join("");
                     const d = dailyInfo();
                     const rb = $("bcRoll");
                     rb.disabled = busy || pick < 0 || state.gold < bet || d.left <= 0;
                     rb.textContent = busy ? "Đang lắc..." : `🎲 LẮC! (cược ${bet} 🪙)`;
                  }
                  function renderHist() {
                     $("bcHist").innerHTML = hist.map((h) => `<span style="color:${h.net > 0 ? "#2b8a3e" : h.net < 0 ? "#c62828" : "inherit"}">${h.d.map((i) => SYM[i].em).join("")} ${h.net > 0 ? "+" : ""}${h.net}</span>`).join("");
                  }
                  function msg(h) { $("bcMsg").innerHTML = h; }
                  function showDice(arr, winId, rolling) {
                     $("bcDice").innerHTML = arr.map((i) => `<div class="bc-die ${rolling ? "roll" : ""} ${!rolling && i === winId ? "win" : ""}">${i < 0 ? "🎲" : SYM[i].em}</div>`).join("");
                  }
                  function refresh(note) {
                     renderTop();
                     renderControls();
                     const d = dailyInfo();
                     if (note !== undefined) msg(note);
                     else if (d.left <= 0) msg(`<span style="color:#c62828">Hôm nay bạn đã thắng đủ ${d.cap} 🪙 - quay lại sau 00h00 nhé!</span>`);
                     else if (state.gold < bet) msg(`<span style="color:#c62828">Không đủ vàng để cược ${bet} 🪙. Hãy chọn mức thấp hơn.</span>`);
                     else if (pick < 0) msg("Hãy chọn 1 linh vật rồi bấm LẮC!");
                     else msg(`Bạn cược <b>${bet} 🪙</b> vào ${SYM[pick].em} <b>${SYM[pick].n}</b>.`);
                  }
                  window.bcBet = function (b) { if (busy) return; bet = b; refresh(); };
                  window.bcPick = function (i) { if (busy) return; pick = i; refresh(); };
                  window.bcOpen = function () {
                     $("mgLauncher").style.display = "none";
                     card.style.display = "block";
                     card.classList.add("bc-full");
                     document.body.style.overflow = "hidden";
                     card.scrollTop = 0;
                     showDice([-1, -1, -1], -1, false);
                     renderHist();
                     refresh();
                     window.scrollTo({ top: 0, behavior: "smooth" });
                  };
                  window.bcClose = function () {
                     clearInterval(timer);
                     busy = false;
                     card.classList.remove("bc-full");
                     document.body.style.overflow = "";
                     card.style.display = "none";
                     $("mgLauncher").style.display = "block";
                  };
                  window.bcRoll = function () {
                     if (busy) return;
                     if (!currentUser) return refresh('<span style="color:#c62828">Hãy đăng nhập để chơi (vàng và giới hạn ngày được lưu theo tài khoản).</span>');
                     const d0 = dailyInfo();
                     if (pick < 0 || !BC_BETS.includes(bet) || state.gold < bet || d0.left <= 0) return refresh();
                     // ---- Tính kết quả + cập nhật vàng + lưu NGAY (hiệu ứng chỉ là hiển thị) ----
                     const dice = [rnd6(), rnd6(), rnd6()];
                     const hits = dice.filter((x) => x === pick).length;
                     const before = state.gold;
                     state.gold -= bet;
                     let gr = { given: 0, wanted: 0, capped: false };
                     if (hits > 0) {
                        gr = coopGrantGold("bc", bet * hits, BC_DAILY_WIN_CAP); // chỉ cộng phần LỜI, tối đa còn lại trong ngày
                        state.gold += bet; // nhận lại tiền cược
                     }
                     const net = state.gold - before;
                     save();
                     if (typeof flushSaveToCloud === "function") flushSaveToCloud(false, 15000);
                     // ---- Hiệu ứng ----
                     busy = true;
                     renderControls();
                     msg("Đang lắc...");
                     const t0 = performance.now();
                     clearInterval(timer);
                     timer = setInterval(() => {
                        if (performance.now() - t0 < BC_ROLL_MS) { showDice([rnd6(), rnd6(), rnd6()], -1, true); return; }
                        clearInterval(timer);
                        busy = false;
                        showDice(dice, pick, false);
                        hist.unshift({ d: dice, net });
                        hist = hist.slice(0, 8);
                        renderHist();
                        renderStats();
                        let note;
                        if (hits > 0) {
                           note = `🎉 <b>${SYM[pick].em} ${SYM[pick].n}</b> ra <b>${hits}</b> lần! Bạn thắng <b style="color:#2b8a3e">+${gr.given} 🪙</b>` +
                              (gr.capped ? ` <span style="color:#e65100">(chạm giới hạn ${BC_DAILY_WIN_CAP}/ngày, thưởng gốc +${gr.wanted})</span>` : "");
                           showFloatingEffect("+" + gr.given + " 🪙 Vàng", "#fb8c00");
                        } else {
                           note = `😢 Không có ${SYM[pick].em} ${SYM[pick].n}. Bạn mất <b style="color:#c62828">${bet} 🪙</b>.`;
                        }
                        refresh(note);
                     }, 90);
                  };
               })();

               // ===== 🎟️ VÉ SỐ MAY MẮN (xổ mỗi 30 phút; vé 000-999; tối đa 2 vé/kỳ; trúng tối đa 3000 🪙/ngày) =====
               // Kỳ xổ: mốc :00 và :30 mỗi giờ (giờ máy chủ). Bán vé từ mốc trước đến trước giờ xổ LOT_CLOSE_SEC giây.
               // KẾT QUẢ MỖI NGƯỜI MỘT KHÁC: khi kỳ xổ kết thúc và người chơi mở game (hoặc đang mở), máy mới quay số ngẫu nhiên (crypto) rồi so với vé đã mua của kỳ đó.
               // Kết quả được LƯU vào state.lottery (save + đồng bộ mây) NGAY trước khi hiển thị => thoát/tải lại trang cũng không quay lại được (chống re-roll).
               // Mỗi vé chỉ nhận GIẢI CAO NHẤT (tiền nhiều nhất) mà nó trúng: Độc đắc (trùng cả 3 số) > Giải nhì (2 số cuối trùng 1 trong LOT_TWO_COUNT số 00-99) > Suýt độc đắc (trùng 2 số ĐẦU) > Khuyến khích (trùng chữ số cuối).
               // BẢO HIỂM XUI: thua (trắng tay) LOT_PITY_AFTER kỳ có vé liên tiếp => kỳ có vé kế tiếp chắc chắn ít nhất trúng giải Khuyến khích.
               // Tiền trúng vẫn bị giới hạn LOT_DAILY_WIN_CAP/ngày qua state.coopDaily.lot (reset 00h00 giờ VN, đồng bộ mây cùng save).
               (function () {
                  // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
                  const LOT_PRICE = 10; // Giá 1 vé (🪙). Mua đủ 2 vé/kỳ = 2 x giá. 10 kỳ/ngày ~ 200 🪙
                  const LOT_MAX_TICKETS = 2; // Số vé tối đa mỗi người mỗi kỳ (được phép trùng số)
                  const LOT_PRIZE_DIGIT = 15; // Giải khuyến khích: trùng 1 chữ số cuối (xác suất ~9.4%)
                  const LOT_TWO_COUNT = 8; // Số lượng số giải nhì (00-99) được quay mỗi kỳ => xác suất trúng nhì = LOT_TWO_COUNT/100
                  const LOT_PRIZE_TWO = 60; // Giải nhì: 2 số cuối trùng 1 trong các số giải nhì (xác suất 8%)
                  const LOT_PRIZE_NEAR = 25; // Giải "Suýt độc đắc" (an ủi): trùng 2 số ĐẦU của số độc đắc (xác suất ~1%)
                  const LOT_PITY_AFTER = 5; // Bảo hiểm xui: sau bấy nhiêu kỳ có vé mà trắng tay liên tiếp, kỳ kế tiếp chắc chắn trúng >= khuyến khích (0 = tắt)
                  const LOT_PRIZE_JACKPOT = 3000; // Giải độc đắc: trùng cả 3 số (xác suất 1/1000) = đúng bằng hạn mức ngày
                  const LOT_DAILY_WIN_CAP = 3000; // Tổng vàng TRÚNG tối đa mỗi người mỗi ngày (reset 00h00 giờ VN)
                  const LOT_PERIOD_MIN = 30; // Chu kỳ xổ (phút)
                  const LOT_CLOSE_SEC = 15; // Ngừng bán vé trước giờ xổ bấy nhiêu giây
                  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                  const PMS = LOT_PERIOD_MIN * 60000;
                  const $ = (id) => document.getElementById(id);
                  let timer = 0, bgTimer = 0, openK = -1;

                  // ---------- Quay số ngẫu nhiên riêng cho từng người (lúc kỳ xổ kết thúc) ----------
                  function rndInt(n) { // số nguyên ngẫu nhiên [0,n) an toàn, không lệch
                     const u = new Uint32Array(1), lim = Math.floor(4294967296 / n) * n;
                     do { crypto.getRandomValues(u); } while (u[0] >= lim);
                     return u[0] % n;
                  }
                  function newResult(force) { // force: số vé buộc phải trúng ít nhất giải khuyến khích (bảo hiểm xui)
                     let main = String(rndInt(1000)).padStart(3, "0"); // Độc đắc 000-999
                     if (force) { // chữ số cuối của số độc đắc = chữ số cuối của vé (không để vé vô tình trúng độc đắc)
                        main = main.slice(0, 2) + force[2];
                        if (main === force) main = String((+main[0] + 1) % 10) + main.slice(1);
                     }
                     const pool = Array.from({ length: 100 }, (_, i) => i), two = [];
                     for (let i = 0; i < LOT_TWO_COUNT; i++) { const j = i + rndInt(100 - i); [pool[i], pool[j]] = [pool[j], pool[i]]; two.push(String(pool[i]).padStart(2, "0")); } // các số khác nhau
                     return { main, two };
                  }
                  // Trả về { tier: 4|3|2|1|0, prize } - lấy giải có số tiền cao nhất mà vé trúng
                  function prizeOf(n, r) {
                     let b = { tier: 0, prize: 0 };
                     const c = (tier, prize) => { if (prize > b.prize) b = { tier, prize }; };
                     if (n === r.main) c(3, LOT_PRIZE_JACKPOT);
                     if (r.two.includes(n.slice(1))) c(2, LOT_PRIZE_TWO);
                     if (n[2] === r.main[2]) c(1, LOT_PRIZE_DIGIT);
                     if (n.slice(0, 2) === r.main.slice(0, 2)) c(4, LOT_PRIZE_NEAR);
                     return b;
                  }
                  const curK = () => Math.floor(nowMs() / PMS); // kỳ đang bán vé
                  const drawTimeMs = (k) => (k + 1) * PMS; // giờ xổ của kỳ k
                  const hhmm = (ms) => new Date(ms + 7 * 3600000).toISOString().slice(11, 16); // giờ VN
                  const TIER_NAME = ["Không trúng", "Khuyến khích", "Giải nhì", "ĐỘC ĐẮC", "Suýt độc đắc"];

                  // ---------- Dữ liệu người chơi ----------
                  function lot() {
                     if (!state.lottery || typeof state.lottery !== "object") state.lottery = {};
                     if (!Array.isArray(state.lottery.t)) state.lottery.t = [];
                     if (!state.lottery.r || typeof state.lottery.r !== "object") state.lottery.r = {}; // { [kỳ]: {main, two} } kết quả đã quay của người chơi
                     return state.lottery;
                  }
                  const tickets = () => lot().t;
                  function settleAll() {
                     if (!currentUser) return null;
                     const cur = curK(), L = lot(), list = L.t;
                     const ks = Array.from(new Set(list.filter((x) => !x.s && x.k < cur).map((x) => x.k))).sort((a, b) => a - b);
                     if (!ks.length) return null;
                     let got = 0, wanted = 0, n = 0, pity = 0;
                     for (const k of ks) {
                        const group = list.filter((x) => !x.s && x.k === k);
                        const forced = LOT_PITY_AFTER > 0 && (L.streak || 0) >= LOT_PITY_AFTER ? group[0].n : null;
                        if (!L.r[k]) { L.r[k] = newResult(forced); if (forced) { L.r[k].pity = 1; pity = 1; } } // quay 1 lần duy nhất rồi lưu cùng lượt
                        const rs = L.r[k];
                        let any = 0;
                        for (const tk of group) {
                           const pr = prizeOf(tk.n, rs);
                           tk.m = rs.main; tk.tier = pr.tier; tk.w = pr.prize; tk.p = 0;
                           if (pr.prize > 0) { any = 1; const gr = coopGrantGold("lot", pr.prize, LOT_DAILY_WIN_CAP); tk.p = gr.given; got += gr.given; wanted += pr.prize; }
                           tk.s = 1; n++;
                        }
                        L.streak = any ? 0 : (L.streak || 0) + 1; // chuỗi kỳ trắng tay liên tiếp (cho bảo hiểm xui)
                     }
                     L.t = list.filter((x) => !x.s || x.k > cur - 48).slice(-60); // gọn bản lưu: giữ ~1 ngày gần nhất
                     Object.keys(L.r).forEach((kk) => { if (+kk <= cur - 48) delete L.r[kk]; });
                     save();
                     if (typeof flushSaveToCloud === "function") flushSaveToCloud(false, 15000);
                     renderStats();
                     if (got > 0) showFloatingEffect("+" + got + " 🪙 Vé số", "#fb8c00");
                     return { got, wanted, n, pity };
                  }

                  // ---------- Giao diện ----------
                  const st = document.createElement("style");
                  st.textContent = `#mg_lot.lt-full{position:fixed;inset:0;z-index:2147483000;margin:0;border-radius:0;overflow-y:auto;background:#fff;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px calc(env(safe-area-inset-bottom,0px) + 8px);box-sizing:border-box}
#mg_lot.lt-full>*{max-width:560px;margin-left:auto;margin-right:auto}
.lt-info{display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:13px;font-weight:700;margin:10px 0}
.lt-info span{border:1px solid var(--line);border-radius:8px;padding:3px 8px}
.lt-box{border:1px solid var(--line);border-radius:12px;padding:10px;margin:10px 0;text-align:center}
.lt-cd{font:800 30px var(--display);letter-spacing:2px}
.lt-in{display:flex;gap:8px;justify-content:center;align-items:center;margin:6px 0}
.lt-in input{width:92px;padding:9px;border:2px solid var(--line);border-radius:10px;text-align:center;font:800 24px var(--display);letter-spacing:4px;color:inherit;background:rgba(0,0,0,.04)}
.lt-in button{padding:8px 10px}
.lt-num{display:inline-flex;gap:4px;margin:4px 0}
.lt-num b{display:inline-block;min-width:28px;padding:5px 4px;border-radius:8px;background:#fff;border:2px solid #bbb;color:#333;font:800 22px var(--display)}
.lt-num b.hl{border-color:#e65100;background:#fff3e0;color:#e65100}
.lt-two{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:4px 0}
.lt-two b{padding:4px 9px;border-radius:8px;background:#fff;border:2px solid #bbb;color:#333;font:800 18px var(--display)}
.lt-tb{width:100%;border-collapse:collapse;font-size:13px}.lt-tb td,.lt-tb th{padding:4px;border-bottom:1px solid var(--line);text-align:center}
.lt-tk{display:inline-block;margin:3px;padding:4px 10px;border:1px dashed #e65100;border-radius:8px;font:800 16px var(--display);letter-spacing:2px}
.lt-buy{width:100%;max-width:360px;padding:12px;font-size:16px}.lt-buy:disabled{opacity:.5}`;
                  document.head.appendChild(st);
                  const card = document.createElement("div");
                  card.className = "card";
                  card.id = "mg_lot";
                  card.style.display = "none";
                  card.innerHTML = `<div class="row-between"><button class="ghost" onclick="lotClose()" style="padding:4px 10px">&#8592; Quay lại</button><b style="font-family:var(--display)">🎟️ Vé Số May Mắn</b></div>
               <div class="lt-info"><span>🪙 Vàng: <b id="ltGold">0</b></span><span id="ltDaily"></span></div>
               <div class="lt-box"><div style="font-size:12px">Kỳ xổ <b id="ltKy"></b> . còn</div><div class="lt-cd" id="ltCd">--:--</div></div>
               <div class="lt-box"><div style="font-weight:700;margin-bottom:4px">Mua vé (${LOT_PRICE} 🪙/vé . tối đa ${LOT_MAX_TICKETS} vé/kỳ, được trùng số)</div>
                  <div class="lt-in"><input id="ltA" inputmode="numeric" maxlength="3" placeholder="000"><button class="ghost" onclick="lotRand('ltA')">🎲</button></div>
                  <div class="lt-in"><input id="ltB" inputmode="numeric" maxlength="3" placeholder="000"><button class="ghost" onclick="lotRand('ltB')">🎲</button></div>
                  <div style="font-size:11px;color:var(--muted)">Để trống ô nào thì không mua vé đó.</div>
                  <button class="primary lt-buy" id="ltBuy" onclick="lotBuy()">Mua vé</button>
                  <div id="ltMsg" style="font-size:13px;min-height:20px;margin-top:6px"></div>
                  <div id="ltMine"></div><div id="ltPity" style="font-size:12px;margin-top:8px"></div></div>
               <div class="lt-box"><div style="font-weight:700">Kết quả quay cho bạn <span id="ltLastT" style="font-weight:400;font-size:12px"></span></div><div id="ltLast"></div></div>
               <div class="lt-box"><div style="font-weight:700;margin-bottom:4px">Vé của bạn đã xổ</div><div id="ltHist" style="font-size:13px"></div></div>
               <div class="lt-box" style="text-align:left;font-size:12px"><div style="font-weight:700;text-align:center;margin-bottom:4px">Cơ cấu giải</div>
                  <table class="lt-tb"><tr><th>Giải</th><th>Điều kiện</th><th>Thưởng/vé</th></tr>
                  <tr><td>🏆 Độc đắc</td><td>Trùng cả 3 số (000-999), 1 giải/kỳ</td><td><b>${LOT_PRIZE_JACKPOT}</b> 🪙</td></tr>
                  <tr><td>🥈 Giải nhì</td><td>2 số cuối trùng 1 trong ${LOT_TWO_COUNT} số 00-99</td><td><b>${LOT_PRIZE_TWO}</b> 🪙</td></tr>
                  <tr><td>😮 Suýt độc đắc</td><td>Trùng 2 số ĐẦU của số độc đắc (VD vé 612, xổ 619)</td><td><b>${LOT_PRIZE_NEAR}</b> 🪙</td></tr>
                  <tr><td>🎫 Khuyến khích</td><td>Trùng chữ số cuối của số độc đắc (VD vé 045, xổ 025)</td><td><b>${LOT_PRIZE_DIGIT}</b> 🪙</td></tr></table>
                  <div style="margin-top:6px;color:var(--muted)">Mỗi vé chỉ nhận giải cao nhất nó trúng. 🍀 Bảo hiểm xui: trắng tay ${LOT_PITY_AFTER} kỳ có vé liên tiếp thì kỳ có vé sau chắc chắn trúng ít nhất giải khuyến khích. Mua 2 vé trùng số thì trúng là nhận 2 lần. Mỗi ngày tối đa nhận ${LOT_DAILY_WIN_CAP} 🪙 tiền trúng (reset 00h00). Xổ vào mốc :00 và :30 mỗi giờ. Khi kỳ xổ kết thúc, hệ thống quay số ngẫu nhiên riêng cho bạn và so với vé bạn đã mua (mỗi người một kết quả khác nhau), tiền trúng tự cộng.</div></div>`;
                  $("panel-minigame").appendChild(card);

                  const apps = document.querySelector("#mgLauncher .mg-apps");
                  const btn = document.createElement("button");
                  btn.className = "mg-app";
                  btn.onclick = () => window.lotOpen();
                  btn.innerHTML = '<span class="mg-ico">🎟️</span><span class="mg-name">Vé Số May Mắn</span>';
                  apps.appendChild(btn);

                  const digitsHtml = (s, hl) => `<span class="lt-num">${s.split("").map((c, i) => `<b class="${hl && i === 2 ? "hl" : ""}">${c}</b>`).join("")}</span>`;
                  const norm = (v) => { v = String(v || "").replace(/\D/g, "").slice(0, 3); return v ? v.padStart(3, "0") : ""; };
                  function mineThisDraw() { return tickets().filter((t) => t.k === curK()); }
                  function renderDaily() {
                     const d = coopDailyInfo("lot", LOT_DAILY_WIN_CAP);
                     $("ltGold").textContent = state.gold.toLocaleString("vi-VN");
                     $("ltDaily").innerHTML = `Đã trúng hôm nay: <b>${d.used}/${d.cap}</b>`;
                     $("ltDaily").style.color = d.left <= 0 ? "#c62828" : "";
                  }
                  function renderMine() {
                     const m = mineThisDraw();
                     $("ltMine").innerHTML = m.length ? `<div style="margin-top:8px;font-size:12px">Vé của bạn kỳ này (${m.length}/${LOT_MAX_TICKETS}):</div>` + m.map((t) => `<span class="lt-tk">${t.n}</span>`).join("") : "";
                  }
                  function renderLast() {
                     const ks = Object.keys(lot().r).map(Number);
                     if (!ks.length) {
                        $("ltLastT").textContent = "";
                        $("ltLast").innerHTML = '<div style="font-size:12px;color:var(--muted);margin:6px 0">Bạn chưa có kỳ nào đã xổ. Hãy mua vé, đến giờ xổ kết quả sẽ được quay cho bạn!</div>';
                        return;
                     }
                     const k = Math.max.apply(null, ks), r = lot().r[k];
                     $("ltLastT").textContent = "(kỳ " + hhmm(drawTimeMs(k)) + ")";
                     $("ltLast").innerHTML = `<div style="font-size:12px">🏆 Độc đắc</div>${digitsHtml(r.main, true)}<div style="font-size:12px">🥈 Giải nhì (5 số)</div><div class="lt-two">${r.two.map((x) => `<b>${x}</b>`).join("")}</div><div style="font-size:11px;color:var(--muted)">Số cam = chữ số cuối trúng giải khuyến khích. Kết quả quay riêng cho bạn.</div>${r.pity ? '<div style="font-size:12px;color:#2b8a3e;margin-top:4px">🍀 Bảo hiểm xui đã kích hoạt cho kỳ này!</div>' : ""}`;
                  }
                  function renderHist() {
                     const done = tickets().filter((t) => t.s).slice().reverse().slice(0, 12);
                     $("ltHist").innerHTML = done.length ? `<table class="lt-tb"><tr><th>Kỳ</th><th>Vé</th><th>Số độc đắc</th><th>Kết quả</th><th>Nhận</th></tr>${done.map((t) => `<tr><td>${hhmm(drawTimeMs(t.k))}</td><td><b>${t.n}</b></td><td>${t.m || "-"}</td><td>${TIER_NAME[t.tier || 0]}</td><td style="color:${t.p > 0 ? "#2b8a3e" : "inherit"}">${t.p > 0 ? "+" + t.p + (t.p < t.w ? " (chạm hạn mức)" : "") : "-"}</td></tr>`).join("")}</table>` : '<span style="color:var(--muted)">Chưa có vé nào đã xổ.</span>';
                  }
                  function msg(h) { $("ltMsg").innerHTML = h; }
                  function renderBuy() {
                     const left = LOT_MAX_TICKETS - mineThisDraw().length, d = coopDailyInfo("lot", LOT_DAILY_WIN_CAP);
                     const secs = (drawTimeMs(curK()) - nowMs()) / 1000;
                     const b = $("ltBuy");
                     b.disabled = left <= 0 || secs <= LOT_CLOSE_SEC || d.left <= 0;
                     b.textContent = left <= 0 ? "Bạn đã mua đủ vé kỳ này" : secs <= LOT_CLOSE_SEC ? "Đang chốt sổ, chờ kỳ sau..." : d.left <= 0 ? "Đã đạt hạn mức trúng hôm nay" : "Mua vé";
                     $("ltA").disabled = $("ltB").disabled = left <= 0;
                     if (left > 0 && left < LOT_MAX_TICKETS) $("ltB").style.display = "none"; else $("ltB").style.display = ""; // đã mua 1 vé: chỉ còn 1 ô
                  }
                  function renderPity() {
                     const el = $("ltPity");
                     if (!LOT_PITY_AFTER) { el.textContent = ""; return; }
                     const s = lot().streak || 0;
                     el.innerHTML = s >= LOT_PITY_AFTER ? '🍀 <b style="color:#2b8a3e">Bảo hiểm xui:</b> kỳ có vé tiếp theo của bạn CHẮC CHẮN trúng ít nhất giải khuyến khích!' : `🍀 Bảo hiểm xui: ${s}/${LOT_PITY_AFTER} kỳ trắng tay liên tiếp (đủ ${LOT_PITY_AFTER} kỳ thì kỳ có vé tiếp theo chắc chắn trúng)`;
                  }
                  function renderAll() { renderDaily(); renderMine(); renderLast(); renderHist(); renderBuy(); renderPity(); }
                  function tick() {
                     const k = curK();
                     if (k !== openK) {
                        openK = k;
                        const s = settleAll();
                        $("ltKy").textContent = "lúc " + hhmm(drawTimeMs(k));
                        $("ltA").value = ""; $("ltB").value = "";
                        renderAll();
                        if (s && s.n > 0) msg(s.got > 0 ? `🎉 Kỳ vừa xổ: bạn trúng <b style="color:#2b8a3e">+${s.got} 🪙</b>!` + (s.pity ? " 🍀 Bảo hiểm xui đã kích hoạt!" : "") : "Kỳ vừa xổ: chưa trúng, chúc bạn may mắn kỳ sau!");
                     }
                     const secs = Math.max(0, Math.ceil((drawTimeMs(k) - nowMs()) / 1000));
                     $("ltCd").textContent = String(Math.floor(secs / 60)).padStart(2, "0") + ":" + String(secs % 60).padStart(2, "0");
                     renderBuy();
                  }
                  window.lotOpen = function () {
                     $("mgLauncher").style.display = "none";
                     card.style.display = "block";
                     card.classList.add("lt-full");
                     document.body.style.overflow = "hidden";
                     card.scrollTop = 0;
                     openK = -1; msg("");
                     tick();
                     clearInterval(timer);
                     timer = setInterval(tick, 1000);
                     window.scrollTo({ top: 0, behavior: "smooth" });
                  };
                  window.lotClose = function () {
                     clearInterval(timer);
                     card.classList.remove("lt-full");
                     document.body.style.overflow = "";
                     card.style.display = "none";
                     $("mgLauncher").style.display = "block";
                  };
                  window.lotRand = function (id) {
                     const u = new Uint32Array(1);
                     crypto.getRandomValues(u);
                     $(id).value = String(u[0] % 1000).padStart(3, "0");
                  };
                  window.lotBuy = function () {
                     if (!currentUser) return msg('<span style="color:#c62828">Hãy đăng nhập để mua vé.</span>');
                     const k = curK();
                     if ((drawTimeMs(k) - nowMs()) / 1000 <= LOT_CLOSE_SEC) return msg('<span style="color:#c62828">Đã chốt sổ kỳ này, hãy chờ kỳ sau.</span>');
                     const d = coopDailyInfo("lot", LOT_DAILY_WIN_CAP);
                     if (d.left <= 0) return msg('<span style="color:#c62828">Hôm nay bạn đã trúng đủ hạn mức, quay lại sau 00h00 nhé!</span>');
                     const room = LOT_MAX_TICKETS - mineThisDraw().length;
                     const nums = [norm($("ltA").value), norm($("ltB").value)].filter(Boolean).slice(0, Math.max(0, room));
                     if (!nums.length) return msg('<span style="color:#c62828">Hãy nhập số vé (000-999) hoặc bấm 🎲 để chọn ngẫu nhiên.</span>');
                     const cost = nums.length * LOT_PRICE;
                     if (state.gold < cost) return msg(`<span style="color:#c62828">Cần ${cost} 🪙 để mua ${nums.length} vé, bạn chưa đủ vàng.</span>`);
                     state.gold -= cost;
                     nums.forEach((n) => tickets().push({ k, n, s: 0 }));
                     save();
                     if (typeof flushSaveToCloud === "function") flushSaveToCloud(false, 15000);
                     renderStats();
                     $("ltA").value = ""; $("ltB").value = "";
                     renderAll();
                     msg(`✅ Đã mua ${nums.length} vé (${nums.join(", ")}) với <b>${cost} 🪙</b>. Kết quả lúc ${hhmm(drawTimeMs(k))}.`);
                  };
                  // Tự cộng tiền trúng cả khi người chơi đang ở màn khác (kiểm tra mỗi 30 giây)
                  bgTimer = setInterval(() => { if (currentUser && isCloudStateLoaded) { const s = settleAll(); if (s && card.style.display !== "none") { openK = -1; tick(); } } }, 30000);
               })();

               // Mở bất kỳ minigame nào cũng tự cuộn lên đầu trang
               [
                  "openMemoryGame",
                  "openVendorGame",
                  "openPuzzleGame",
                  "mgxOpen",
               ].forEach((name) => {
                  const orig = window[name];
                  if (typeof orig !== "function") return;
                  window[name] = function (...args) {
                     const result = orig.apply(this, args);
                     window.scrollTo({ top: 0, behavior: "smooth" });
                     return result;
                  };
               });

               window.switchTab = function (tabName, btnEl) {
                  document
                     .querySelectorAll(".more-menu-item")
                     .forEach((el) => el.classList.remove("active"));
                  document
                     .querySelectorAll(".bottom-nav .nav-item")
                     .forEach((btn) => btn.classList.remove("active"));
                  if (btnEl) btnEl.classList.add("active");
                  document
                     .querySelectorAll(".panel")
                     .forEach((p) => p.classList.remove("active"));
                  const panel = document.getElementById("panel-" + tabName);
                  if (panel) panel.classList.add("active");
                  if (tabName === "leaderboard") fetchAndRenderLeaderboards();
                  if (tabName === "market") loadPublicMarket({ fromTab: true });
                  const popup = document.getElementById("moreMenuPopup");
                  if (popup) popup.classList.remove("show");
                  window.scrollTo({
                     top: 0,
                     behavior: "smooth",
                  });
               };

               document.getElementById("sellBtn").onclick = function () {
                  const grid = document.getElementById("sellGrid");
                  grid.innerHTML = "";
                  sellSelectedCounts = {};
                  [...CROPS, ...GOODS].forEach((item) => {
                     const maxQty = state.inventory[item.id] || 0;
                     if (maxQty <= 0) return;
                     sellSelectedCounts[item.id] = 0;
                     const row = document.createElement("div");
                     row.className = "sell-row";
                     row.innerHTML = `<div>
                                                                     <b>${item.icon} ${item.name}</b>
                                                                     <div style="font-size:11px; color:var(--green); font-weight:700;">Kho: ${maxQty} | Giá: ${item.sell} Vàng</div>
                                                                   </div>
                                                                   <div class="counter-group">
                                                                     <button class="counter-btn" onclick="adjustSellCount('${item.id}', -1, ${maxQty})">-</button>
                                                                     <span class="counter-val" id="val-${item.id}">0</span>
                                                                     <button class="counter-btn" onclick="adjustSellCount('${item.id}', 1, ${maxQty})">+</button>
                                                                   </div>
                                                                   <div style="text-align:right; font-size:12px; font-weight:700;"><span id="prev-${item.id}">0</span> Vàng</div>`;
                     grid.appendChild(row);
                  });
                  if (!grid.hasChildNodes()) {
                     grid.innerHTML = `<div style="text-align:center; padding:12px; color:var(--muted);">Kho đồ của bạn đang trống! Hãy thu hoạch hoặc sản xuất để có hàng bán.</div>`;
                  }
                  updateSellSum();
                  document.getElementById("sellModal").classList.add("show");
               };
               window.adjustSellCount = function (itemId, delta, maxQty) {
                  let current = sellSelectedCounts[itemId] || 0;
                  if (delta === 1) {
                     current = current >= maxQty ? 0 : current + 1;
                  } else if (delta === -1) {
                     current = current <= 0 ? maxQty : current - 1;
                  }
                  sellSelectedCounts[itemId] = current;
                  const valEl = document.getElementById("val-" + itemId);
                  if (valEl) valEl.textContent = current;
                  updateSellSum();
               };
               window.closeSellModal = function () {
                  document.getElementById("sellModal").classList.remove("show");
               };
               window.updateSellSum = function () {
                  let totalGold = 0,
                     totalQty = 0;
                  for (const [id, q] of Object.entries(sellSelectedCounts)) {
                     const item = cropById(id) || goodById(id);
                     if (item) {
                        const g = q * item.sell;
                        const prevEl = document.getElementById("prev-" + id);
                        if (prevEl) prevEl.textContent = g;
                        totalGold += g;
                        totalQty += q;
                     }
                  }
                  document.getElementById("sellGoldTotal").textContent =
                     totalGold.toLocaleString("vi-VN");
                  document.getElementById("sellQtyTotal").textContent =
                     totalQty;
               };
               document.getElementById("clearSellFormBtn").onclick =
                  function () {
                     for (const id in sellSelectedCounts) {
                        sellSelectedCounts[id] = 0;
                        const valEl = document.getElementById("val-" + id);
                        if (valEl) valEl.textContent = 0;
                     }
                     updateSellSum();
                  };
               document.getElementById("confirmSellBtn").onclick = function (
                  event,
               ) {
                  let earnedGold = 0;
                  for (const [id, q] of Object.entries(sellSelectedCounts)) {
                     const item = cropById(id) || goodById(id);
                     if (q > 0 && (state.inventory[id] || 0) >= q) {
                        state.inventory[id] -= q;
                        const goldAmount = q * item.sell;
                        state.gold += goldAmount;
                        earnedGold += goldAmount;
                     }
                  }
                  if (earnedGold > 0) {
                     showFloatingEffect(
                        `+${earnedGold.toLocaleString("vi-VN")} 🪙 Vàng`,
                        "#fbc02d",
                        event,
                     );
                  }
                  save();
                  closeSellModal();
                  renderAll();
               };

               setInterval(() => {
                  const rand = Math.floor(Math.random() * WEATHER_TYPES.length);
                  currentWeather = WEATHER_TYPES[rand];
                  const wBox = document.getElementById("weatherBox");
                  if (wBox) {
                     wBox.innerHTML = `🌤&#65039; Thời tiết: <b>${currentWeather.name}</b> (${currentWeather.desc})`;
                  }
               }, 120000);

               setInterval(() => {
                  const now = nowMs();
                  state.plots.forEach((plot) => {
                     if (plot.state === "growing" && !plot.pest) {
                        if (Math.random() < currentWeather.pestChance) {
                           plot.pest = Math.random() > 0.5 ? "weed" : "bug";
                           plot.pestStartedAt = now;
                        }
                     }
                  });
                  const sickChance = currentWeather.id === "rainy" ? 0.1 : 0.05;
                  state.animals.forEach((animal) => {
                     if (
                        animal.state === "producing" &&
                        !animal.isSick &&
                        Math.random() < sickChance
                     ) {
                        animal.isSick = true;
                     }
                  });
                  renderFarm();
                  renderAnimals();
               }, 60000);


               // ===== 🎰 QUAY 777 NÔNG TRẠI (3 cuộn 🍎🌽🥕🐔🐄7️⃣; cược 5/10/20/50 🪙; LỜI RÒNG tối đa 3000 🪙/ngày) =====
               // Luật: bấm QUAY, 3 cuộn dừng lại. 3 hình giống nhau => trúng lớn theo bảng thưởng; đúng 2 hình giống nhau (vị trí bất kỳ) => thưởng nhỏ/hoàn cược.
               // Giới hạn: tổng LỜI RÒNG (tiền nhận - tiền cược) trong 1 ngày không quá SL_DAILY_WIN_CAP. Reset 00h00 giờ VN, lưu state.coopDaily.slNet (đồng bộ mây cùng save).
               // Đạt giới hạn => hôm nay không quay tiếp được. Thưởng vượt phần còn lại sẽ bị cắt cho vừa chạm đúng giới hạn.
               // Kết quả được tính + lưu NGAY khi bấm QUAY (hiệu ứng chỉ để xem) nên thoát/tải lại trang giữa chừng cũng không lách được.
               (function () {
                  // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
                  const SL_BETS = [5, 10, 20, 50]; // Các mức cược mỗi ván (🪙)
                  const SL_DAILY_WIN_CAP = 3000; // LỜI RÒNG tối đa mỗi người trong 1 ngày (reset 00h00 giờ VN)
                  // Mỗi cuộn có 100 "ô"; số ô của mỗi hình = tỉ lệ ra hình đó (tổng phải = 100). Hình càng ít ô càng khó ra.
                  const SL_SYM = [
                     { em: "🍎", n: "Táo", w: 32, p3: 4, p2: 1 },
                     { em: "🌽", n: "Ngô", w: 24, p3: 9, p2: 0 },
                     { em: "🥕", n: "Cà rốt", w: 17, p3: 16, p2: 1 },
                     { em: "🐔", n: "Gà", w: 13, p3: 25, p2: 2 },
                     { em: "🐄", n: "Bò", w: 10, p3: 40, p2: 3 },
                     { em: "7️⃣", n: "Số 7", w: 4, p3: 300, p2: 5 },
                  ]; // p3 = nhận về x tiền cược khi ra 3 hình giống nhau; p2 = x tiền cược khi ra đúng 2 hình giống nhau (1 = hoàn cược, 0 = mất)
                  const SL_SPIN_MS = [900, 1400, 1900]; // thời điểm 3 cuộn lần lượt dừng (ms)
                  // Tỉ lệ hoàn vốn lý thuyết ~92% (giống Bầu Cua): chơi lâu người chơi thua dần, may mới chạm được giới hạn lời/ngày.
                  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                  const STRIP = [];
                  SL_SYM.forEach((s, i) => { for (let k = 0; k < s.w; k++) STRIP.push(i); });
                  const $ = (id) => document.getElementById(id);
                  let bet = SL_BETS[0], busy = false, hist = [], timer = 0;

                  const st = document.createElement("style");
                  st.textContent = `#mg_sl.sl-full{position:fixed;inset:0;z-index:2147483000;margin:0;border-radius:0;overflow-y:auto;background:#fff;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px calc(env(safe-area-inset-bottom,0px) + 8px);box-sizing:border-box}
#mg_sl.sl-full>*{max-width:560px;margin-left:auto;margin-right:auto}
.sl-info{display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:13px;font-weight:700;margin:10px 0}
.sl-info span{border:1px solid var(--line);border-radius:8px;padding:3px 8px}
.sl-sec{font-size:12px;font-weight:700;margin:10px 0 4px;text-align:center}
.sl-bets{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.sl-bets button{min-width:72px;padding:9px 6px;border:2px solid var(--line);border-radius:12px;background:rgba(0,0,0,.04);font:800 15px var(--display);color:inherit}
.sl-bets button.on{border-color:#e65100;background:#fff3e0;color:#e65100}
.sl-machine{display:flex;gap:10px;justify-content:center;margin:14px 0 6px;padding:14px 10px;border-radius:18px;background:linear-gradient(#7b1fa2,#4a148c);box-shadow:inset 0 0 0 3px #ffd54f}
.sl-reel{width:88px;height:96px;border-radius:14px;background:#fff;border:3px solid #ffd54f;display:flex;align-items:center;justify-content:center;font-size:54px;color:#333;box-shadow:inset 0 6px 10px rgba(0,0,0,.18)}
.sl-reel.spin{animation:slBlur .12s infinite}
.sl-reel.win{border-color:#2b8a3e;box-shadow:0 0 0 4px #a5d6a7}
@keyframes slBlur{0%{transform:translateY(-3px)}50%{transform:translateY(3px)}100%{transform:translateY(-3px)}}
.sl-msg{text-align:center;font-size:14px;min-height:42px;margin:6px 0}
.sl-go{display:block;margin:6px auto;width:100%;max-width:360px;padding:12px;font-size:16px}
.sl-go:disabled{opacity:.5}
.sl-hist{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;font-size:12px;margin-top:8px}
.sl-hist span{border:1px solid var(--line);border-radius:8px;padding:2px 6px}
.sl-pay{display:grid;grid-template-columns:repeat(2,1fr);gap:4px 12px;max-width:360px;margin:10px auto 0;font-size:12px}
.sl-pay div{display:flex;justify-content:space-between;border-bottom:1px dashed var(--line);padding:2px 0}`;
                  document.head.appendChild(st);

                  const card = document.createElement("div");
                  card.className = "card";
                  card.id = "mg_sl";
                  card.style.display = "none";
                  const payRows = SL_SYM.map((s) => `<div><span>${s.em}${s.em}${s.em}</span><b>x${s.p3}</b></div>`).join("");
                  const pairRows = SL_SYM.filter((s) => s.p2 > 0).map((s) => `<div><span>2 × ${s.em}</span><b>${s.p2 === 1 ? "hoàn cược" : "x" + s.p2}</b></div>`).join("");
                  card.innerHTML = `<div class="row-between"><button class="ghost" onclick="slClose()" style="padding:4px 10px">&#8592; Quay lại</button><b style="font-family:var(--display)">🎰 Quay 777 Nông Trại</b></div>
               <div class="sl-info"><span>🪙 Vàng: <b id="slGold">0</b></span><span id="slDaily"></span></div>
               <div class="sl-sec">Chọn mức cược mỗi ván</div><div class="sl-bets" id="slBets"></div>
               <div class="sl-machine" id="slMachine"><div class="sl-reel">🎰</div><div class="sl-reel">🎰</div><div class="sl-reel">🎰</div></div>
               <div class="sl-msg" id="slMsg"></div>
               <button class="primary sl-go" id="slGo" onclick="slSpin()">🎰 QUAY!</button>
               <div class="sl-hist" id="slHist"></div>
               <div class="sl-sec" style="margin-top:14px">Bảng thưởng (nhận về x tiền cược)</div>
               <div class="sl-pay">${payRows}${pairRows}</div>
               <div style="text-align:center;font-size:11px;color:var(--muted);margin-top:10px">Ra 3 hình giống nhau hoặc đúng 2 hình giống nhau (vị trí bất kỳ) theo bảng trên. Lãi ròng tối đa ${SL_DAILY_WIN_CAP} 🪙 mỗi ngày (reset 00h00 giờ Việt Nam); đạt mức này hôm nay sẽ không quay tiếp được. Chơi cho vui, đừng chơi quá tay nhé!</div>`;
                  $("panel-minigame").appendChild(card);

                  const apps = document.querySelector("#mgLauncher .mg-apps");
                  const btn = document.createElement("button");
                  btn.className = "mg-app";
                  btn.onclick = () => window.slOpen();
                  btn.innerHTML = '<span class="mg-ico">🎰</span><span class="mg-name">Quay 777 Nông Trại</span>';
                  apps.appendChild(btn);

                  function rndStop() { // ngẫu nhiên an toàn, không lệch (0..99)
                     const u = new Uint8Array(1);
                     do { crypto.getRandomValues(u); } while (u[0] >= 200);
                     return u[0] % 100;
                  }
                  function slNet() { // lời ròng hôm nay (có thể âm). coopDailyInfo tự reset khi sang ngày mới
                     coopDailyInfo("sl", SL_DAILY_WIN_CAP);
                     return Math.floor(+state.coopDaily.slNet || 0);
                  }
                  const slLeft = () => SL_DAILY_WIN_CAP - slNet();
                  function payMult(r) { // r = 3 chỉ số hình
                     if (r[0] === r[1] && r[1] === r[2]) return SL_SYM[r[0]].p3;
                     for (let i = 0; i < 3; i++) {
                        const o = r.filter((x) => x === r[i]).length;
                        if (o === 2) return SL_SYM[r[i]].p2;
                     }
                     return 0;
                  }
                  function renderTop() {
                     const net = slNet();
                     $("slGold").textContent = state.gold.toLocaleString("vi-VN");
                     $("slDaily").innerHTML = `Lãi hôm nay: <b>${net > 0 ? "+" : ""}${net}</b>/${SL_DAILY_WIN_CAP}`;
                     $("slDaily").style.color = net >= SL_DAILY_WIN_CAP ? "#c62828" : "";
                  }
                  function renderControls() {
                     $("slBets").innerHTML = SL_BETS.map((b) => `<button class="${b === bet ? "on" : ""}" ${busy ? "disabled" : ""} onclick="slBet(${b})">${b} 🪙</button>`).join("");
                     const rb = $("slGo");
                     rb.disabled = busy || state.gold < bet || slLeft() <= 0;
                     rb.textContent = busy ? "Đang quay..." : `🎰 QUAY! (cược ${bet} 🪙)`;
                  }
                  function renderHist() {
                     $("slHist").innerHTML = hist.map((h) => `<span style="color:${h.net > 0 ? "#2b8a3e" : h.net < 0 ? "#c62828" : "inherit"}">${h.r.map((i) => SL_SYM[i].em).join("")} ${h.net > 0 ? "+" : ""}${h.net}</span>`).join("");
                  }
                  function msg(h) { $("slMsg").innerHTML = h; }
                  function showReels(arr, mode, winIdx) { // mode: "spin" | "stop" | "idle"
                     $("slMachine").innerHTML = arr.map((i, k) => `<div class="sl-reel ${mode[k] === "s" ? "spin" : ""} ${winIdx && winIdx.includes(k) ? "win" : ""}">${i < 0 ? "🎰" : SL_SYM[i].em}</div>`).join("");
                  }
                  function refresh(note) {
                     renderTop();
                     renderControls();
                     if (note !== undefined) msg(note);
                     else if (slLeft() <= 0) msg(`<span style="color:#c62828">Hôm nay bạn đã đạt lời tối đa ${SL_DAILY_WIN_CAP} 🪙 - quay lại sau 00h00 nhé!</span>`);
                     else if (state.gold < bet) msg(`<span style="color:#c62828">Không đủ vàng để cược ${bet} 🪙. Hãy chọn mức thấp hơn.</span>`);
                     else msg(`Bạn cược <b>${bet} 🪙</b> mỗi ván. Bấm QUAY để thử vận may!`);
                  }
                  window.slBet = function (b) { if (busy) return; bet = b; refresh(); };
                  window.slOpen = function () {
                     $("mgLauncher").style.display = "none";
                     card.style.display = "block";
                     card.classList.add("sl-full");
                     document.body.style.overflow = "hidden";
                     card.scrollTop = 0;
                     showReels([-1, -1, -1], "iii");
                     renderHist();
                     refresh();
                     window.scrollTo({ top: 0, behavior: "smooth" });
                  };
                  window.slClose = function () {
                     clearInterval(timer);
                     busy = false;
                     card.classList.remove("sl-full");
                     document.body.style.overflow = "";
                     card.style.display = "none";
                     $("mgLauncher").style.display = "block";
                  };
                  window.slSpin = function () {
                     if (busy) return;
                     if (!currentUser) return refresh('<span style="color:#c62828">Hãy đăng nhập để chơi (vàng và giới hạn ngày được lưu theo tài khoản).</span>');
                     const net0 = slNet();
                     const left = SL_DAILY_WIN_CAP - net0;
                     if (!SL_BETS.includes(bet) || state.gold < bet || left <= 0) return refresh();
                     // ---- Tính kết quả + cập nhật vàng + lưu NGAY (hiệu ứng chỉ là hiển thị) ----
                     const r = [STRIP[rndStop()], STRIP[rndStop()], STRIP[rndStop()]];
                     const m = payMult(r);
                     let profit = m * bet - bet; // lời ròng của ván (âm = mất cược)
                     const wanted = profit;
                     let capped = false;
                     if (profit > left) { profit = left; capped = true; } // cắt cho vừa chạm đúng giới hạn lời/ngày
                     state.gold += profit;
                     state.coopDaily.slNet = net0 + profit;
                     save();
                     if (typeof flushSaveToCloud === "function") flushSaveToCloud(false, 15000);
                     // ---- Hiệu ứng ----
                     busy = true;
                     renderControls();
                     msg("Đang quay...");
                     const shown = [-1, -1, -1];
                     const t0 = performance.now();
                     clearInterval(timer);
                     timer = setInterval(() => {
                        const el = performance.now() - t0;
                        const mode = ["s", "s", "s"];
                        for (let k = 0; k < 3; k++) {
                           if (el >= SL_SPIN_MS[k]) { shown[k] = r[k]; mode[k] = "i"; }
                           else shown[k] = STRIP[rndStop()];
                        }
                        if (el < SL_SPIN_MS[2]) { showReels(shown, mode); return; }
                        clearInterval(timer);
                        busy = false;
                        // tô sáng các cuộn tham gia thắng
                        let win = [];
                        if (m > 1 || (m === 1 && profit === 0)) {
                           const cnt = (x) => r.filter((y) => y === x).length;
                           win = [0, 1, 2].filter((k) => cnt(r[k]) >= 2);
                        }
                        showReels(r, "iii", win);
                        hist.unshift({ r, net: profit });
                        hist = hist.slice(0, 8);
                        renderHist();
                        renderStats();
                        let note;
                        const jackpot = r[0] === r[1] && r[1] === r[2] && r[0] === SL_SYM.length - 1;
                        if (profit > 0) {
                           note = `${jackpot ? "🎉🎉 <b>JACKPOT 7️⃣7️⃣7️⃣!</b> " : "🎉 "}Bạn thắng <b style="color:#2b8a3e">+${profit} 🪙</b>` +
                              (capped ? ` <span style="color:#e65100">(chạm giới hạn lời ${SL_DAILY_WIN_CAP}/ngày, thưởng gốc +${wanted})</span>` : "");
                           showFloatingEffect("+" + profit + " 🪙 Vàng", "#fb8c00");
                        } else if (m === 1) {
                           note = `😐 Hoàn cược, bạn không mất gì.`;
                        } else {
                           note = `😢 Chưa trúng. Bạn mất <b style="color:#c62828">${bet} 🪙</b>.`;
                        }
                        refresh(note);
                     }, 70);
                  };
               })();

               // ===== 🕹️ GẮP NÔNG SẢN (máy gắp thú siêu thị: bỏ xu, điều khiển càng, gắp nông sản vào BỘ SƯU TẬP; đủ 10 món giống nhau => thưởng 🪙) =====
               // Luật: bỏ 1 xu (GT_COIN 🪙) = 1 lượt gắp. Có GT_POSITION_SEC giây để căn càng (nút ◀ ▶, phím mũi tên, hoặc kéo ngón tay trên máy), bấm GẮP (hoặc hết giờ thì càng tự thả).
               //   Càng thả xuống món nào gần nhất (trong GT_RANGE px) thì thử gắp món đó; thả vào khoảng trống => gắp hụt. Gắp được => +1 vào bộ sưu tập (state.gtCol).
               //   Đủ GT_SET_SIZE món giống nhau => đổi 1 bộ, nhận thưởng R 🪙 (món càng hiếm thưởng càng cao).
               // Giới hạn: LỜI RÒNG (thưởng nhận - tiền xu) trong 1 ngày không quá GT_DAILY_CAP. Reset 00h00 giờ VN (state.coopDaily.gtClaim / gtSpent / gtVal / gtSec => đồng bộ mây cùng save).
               //   Chạm giới hạn => hôm nay không bỏ xu được nữa. Thưởng của bộ vừa đủ mà vượt hạn mức thì phần dư nằm trong state.gtOwed và TỰ CỘNG khi còn hạn mức (sau 00h00 hoặc khi tiếp tục chi xu), không bị mất.
               // Chống lách: kết quả gắp được tính + lưu NGAY lúc thả càng (hiệu ứng chỉ để xem); thoát giữa chừng khi đang căn càng thì càng tự thả; tải lại trang thì xu đã bỏ (state.gtCoin) vẫn còn.
               // Nhịp kiếm (cân đo bằng mô phỏng Monte Carlo): chơi liên tục ~1 giờ lời ròng ≈ 2000 🪙, ~1,3-1,5 giờ mới chạm 3000 🪙.
               //   Bộ điều tiết (pacing) chỉnh xác suất gắp dính theo THỜI GIAN CHƠI: mục tiêu = giây chơi x GT_PACE. Kiếm vượt nhịp thì khó gắp hơn, chậm hơn nhịp thì dễ hơn (có biên GT_R_MIN..GT_R_MAX).
               //   Giây chơi mỗi lượt = thời gian căn càng + hiệu ứng, kẹp trong [GT_ROUND_SEC_MIN, GT_ROUND_SEC_MAX] => treo máy / bấm quá nhanh đều không lách được nhịp.
               (function () {
                  // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
                  const GT_COIN = 2; // Giá 1 xu = 1 lượt gắp (🪙 VÀNG)
                  const GT_DAILY_CAP = 3000; // Trần mỗi người trong 1 ngày (reset 00h00 giờ VN)
                  const GT_CAP_ON_NET = true; // true: trần tính trên LỜI RÒNG (thưởng - tiền xu), giống Quay 777; false: trần tính trên tổng thưởng nhận
                  const GT_SET_SIZE = 5; // Số món giống nhau để đổi 1 bộ thưởng
                  const GT_POSITION_SEC = 10; // Giây để căn càng sau khi bỏ xu (hết giờ càng tự thả)
                  const GT_RANGE = 20; // Càng cách món đồ tối đa ngần này px (trên máy rộng 380px) mới tính là "trúng món" (nhỏ = phải căn chuẩn hơn, dễ gắp hụt hơn)
                  // --- Tỉ lệ gắp dính = GT_GRIP x hệ số món (m) x độ chính xác căn càng (1 -> 0,5) x hệ số điều tiết, kẹp trong [GT_P_MIN, GT_P_MAX] ---
                  const GT_GRIP = 0.42;
                  const GT_PACE = 0.95; // Nhịp mục tiêu (🪙 giá trị gắp / giây chơi). Chỉnh số này để đổi thu nhập/giờ: 0,95 ≈ 2000 🪙/giờ (người chơi thường), mỗi +0,1 ≈ +200-250 🪙/giờ
                  const GT_PACE_HORIZON = 250; // 🪙: chênh lệch so với nhịp được "kéo về" trong ~ngần này vàng (nhỏ = bám nhịp chặt hơn)
                  const GT_R_MIN = 0.4, GT_R_MAX = 2.2; // Biên của hệ số điều tiết
                  const GT_P_MIN = 0.02, GT_P_MAX = 0.92; // Biên xác suất gắp dính mỗi lượt
                  const GT_ROUND_SEC_MIN = 6, GT_ROUND_SEC_MAX = 16, GT_ANIM_SEC = 3.5; // Giây chơi tính cho mỗi lượt (kẹp), thời gian hiệu ứng cộng thêm
                  // id, em = hình, n = tên, w = tỉ lệ xuất hiện trên máy, R = thưởng khi đủ bộ (🪙), m = hệ số khó gắp (nhỏ = dễ tuột)
                  const GT_ITEMS = [
                     { id: "wheat", em: "🌾", n: "Lúa mì", w: 18, R: 100, m: 1.15 },
                     { id: "corn", em: "🌽", n: "Bắp ngô", w: 16, R: 140, m: 1.1 },
                     { id: "carrot", em: "🥕", n: "Cà rốt", w: 14, R: 190, m: 1.0 },
                     { id: "tomato", em: "🍅", n: "Cà chua", w: 13, R: 260, m: 0.95 },
                     { id: "potato", em: "🥔", n: "Khoai tây", w: 12, R: 340, m: 0.9 },
                     { id: "melon", em: "🍉", n: "Dưa hấu", w: 10, R: 450, m: 0.85 },
                     { id: "grape", em: "🍇", n: "Nho", w: 9, R: 600, m: 0.78 },
                     { id: "mango", em: "🥭", n: "Xoài", w: 8, R: 800, m: 0.7 },
                  ];
                  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                  const GT_TOTAL_W = GT_ITEMS.reduce((a, t) => a + t.w, 0);
                  const $ = (id) => document.getElementById(id);
                  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
                  const lerp = (a, b, k) => a + (b - a) * k;
                  const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
                  const rnd01 = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
                  const pickType = () => { let x = rnd01() * GT_TOTAL_W; for (let i = 0; i < GT_ITEMS.length; i++) { x -= GT_ITEMS[i].w; if (x < 0) return i; } return GT_ITEMS.length - 1; };

                  // ---- Kích thước máy (toạ độ logic, canvas tự co giãn) ----
                  const W = 380, H = 400, RAIL = 16, CLAW_TOP = 62, ARM = 30, FLOOR = 372, ITEM_Y = 346, XMIN = 94, XMAX = 366, HOME_X = 44, MOVE_SPEED = 130;
                  const DEPTH_HIT = 310, DEPTH_MISS = 330;

                  const st = document.createElement("style");
                  st.textContent = `#mg_gt.gt-full{position:fixed;inset:0;z-index:2147483000;margin:0;border-radius:0;overflow-y:auto;background:#fffaf0;color:#3e2723;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px calc(env(safe-area-inset-bottom,0px) + 14px);box-sizing:border-box}
#mg_gt.gt-full>*{max-width:460px;margin-left:auto;margin-right:auto}
#mg_gt .gt-info{display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:13px;font-weight:700;margin:10px auto}
#mg_gt .gt-info span{border:1px solid var(--line);border-radius:8px;padding:3px 8px;background:#fff}
#mg_gt .gt-cab{position:relative;border-radius:18px;padding:8px;background:linear-gradient(#d84315,#bf360c);box-shadow:inset 0 0 0 3px #ffd54f,0 4px 10px rgba(0,0,0,.25)}
#mg_gt .gt-cab canvas{display:block;width:100%;aspect-ratio:380/400;border-radius:12px;background:#fff3d6;touch-action:pan-y;user-select:none;-webkit-user-select:none}
#mg_gt .gt-timer{height:7px;border-radius:5px;background:rgba(0,0,0,.3);margin-top:7px;overflow:hidden}
#mg_gt .gt-timer i{display:block;height:100%;width:0;background:#ffd54f;transition:width .1s linear}
#mg_gt .gt-msg{text-align:center;font-size:14px;min-height:44px;margin:8px auto 4px}
#mg_gt .gt-ctl{display:flex;gap:10px;align-items:center;justify-content:center;margin:4px auto}
#mg_gt .gt-arrow{width:64px;height:56px;border:2px solid #bf360c;border-radius:14px;background:#fff;color:#bf360c;font:800 22px var(--display);touch-action:none;user-select:none;-webkit-user-select:none}
#mg_gt .gt-arrow:active:not(:disabled){background:#ffe0b2}
#mg_gt .gt-arrow:disabled{opacity:.35}
#mg_gt .gt-go{flex:1;max-width:260px;height:56px;font-size:16px}
#mg_gt .gt-go:disabled{opacity:.5}
#mg_gt .gt-owed{text-align:center;font-size:12px;color:#e65100;margin:4px auto;min-height:0}
#mg_gt .gt-sec{font-size:13px;font-weight:800;margin:14px auto 6px;text-align:center}
#mg_gt .gt-col{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
#mg_gt .gt-cell{border:1px solid var(--line);border-radius:12px;background:#fff;padding:8px 10px;display:flex;align-items:center;gap:10px}
#mg_gt .gt-cell.pop{animation:gtPop .7s}
#mg_gt .gt-cell .e{font-size:30px;line-height:1}
#mg_gt .gt-cell .n{font-size:13px;font-weight:800}
#mg_gt .gt-cell .r{font-size:11px;color:var(--muted)}
#mg_gt .gt-bar{height:6px;border-radius:4px;background:rgba(0,0,0,.1);margin:4px 0 2px;overflow:hidden}
#mg_gt .gt-bar i{display:block;height:100%;background:linear-gradient(90deg,#66bb6a,#2b8a3e)}
@keyframes gtPop{0%{transform:scale(1)}30%{transform:scale(1.08);box-shadow:0 0 0 4px #ffd54f}100%{transform:scale(1)}}
#mg_gt .gt-hist{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;font-size:12px;margin-top:12px}
#mg_gt .gt-hist span{border:1px solid var(--line);border-radius:8px;padding:2px 6px;background:#fff}
#mg_gt .gt-note{text-align:center;font-size:11px;color:var(--muted);margin-top:12px}`;
                  document.head.appendChild(st);

                  const card = document.createElement("div");
                  card.className = "card";
                  card.id = "mg_gt";
                  card.style.display = "none";
                  card.innerHTML = `<div class="row-between"><button class="ghost" onclick="gtClose()" style="padding:4px 10px">&#8592; Quay lại</button><b style="font-family:var(--display)">🕹️ Gắp Nông Sản</b></div>
               <div class="gt-info"><span>🪙 Vàng: <b id="gtGold">0</b></span><span id="gtDaily"></span></div>
               <div class="gt-cab"><canvas id="gtCv"></canvas><div class="gt-timer"><i id="gtTimer"></i></div></div>
               <div class="gt-msg" id="gtMsg"></div>
               <div class="gt-ctl"><button class="gt-arrow" id="gtL">◀</button><button class="primary gt-go" id="gtGo" onclick="gtMain()">🪙 BỎ XU</button><button class="gt-arrow" id="gtR">▶</button></div>
               <div class="gt-owed" id="gtOwed"></div>
               <div class="gt-sec">📦 Bộ sưu tập (đủ ${GT_SET_SIZE} món giống nhau &rarr; nhận thưởng)</div>
               <div class="gt-col" id="gtCol"></div>
               <div class="gt-hist" id="gtHist"></div>
               <div class="gt-note">Mỗi xu ${GT_COIN} 🪙 = 1 lượt gắp, có ${GT_POSITION_SEC} giây để căn càng. Căn càng càng sát món đồ càng dễ gắp dính; món càng hiếm càng dễ tuột. Lãi ròng tối đa ${GT_DAILY_CAP} 🪙 mỗi ngày (reset 00h00 giờ Việt Nam). Bộ sưu tập được giữ lại sang ngày hôm sau.</div>`;
                  $("panel-minigame").appendChild(card);

                  const apps = document.querySelector("#mgLauncher .mg-apps");
                  const btn = document.createElement("button");
                  btn.className = "mg-app";
                  btn.onclick = () => window.gtOpen();
                  btn.innerHTML = '<span class="mg-ico">🕹️</span><span class="mg-name">Gắp Nông Sản</span>';
                  apps.appendChild(btn);

                  // ---------------- DỮ LIỆU (lưu trong state => đồng bộ mây) ----------------
                  function day() { coopDailyInfo("gt", GT_DAILY_CAP); return state.coopDaily; } // tự reset khi sang ngày mới (00h00 VN)
                  function col() { if (!state.gtCol || typeof state.gtCol !== "object") state.gtCol = {}; return state.gtCol; }
                  function net() { const d = day(); const claim = Math.floor(+d.gtClaim || 0); return GT_CAP_ON_NET ? claim - Math.floor(+d.gtSpent || 0) : claim; }
                  const left = () => GT_DAILY_CAP - net();
                  const owed = () => Math.max(0, Math.floor(+state.gtOwed || 0));
                  function payOwed() { // trả phần thưởng đang chờ, không vượt hạn mức còn lại hôm nay
                     const o = owed();
                     if (o <= 0) return 0;
                     const give = Math.max(0, Math.min(o, left()));
                     if (give > 0) { const d = day(); d.gtClaim = Math.floor(+d.gtClaim || 0) + give; state.gold += give; state.gtOwed = o - give; }
                     return give;
                  }
                  function settleSets() { // đủ bộ => chuyển thưởng sang "chờ nhận" rồi trả
                     const c = col(), done = [];
                     GT_ITEMS.forEach((t) => { while ((c[t.id] || 0) >= GT_SET_SIZE) { c[t.id] -= GT_SET_SIZE; state.gtOwed = owed() + t.R; done.push(t); } });
                     return done;
                  }
                  function pacing() { // hệ số điều tiết xác suất gắp theo thời gian chơi
                     const d = day();
                     const target = (+d.gtSec || 0) * GT_PACE;
                     const vnet = (+d.gtVal || 0) - (+d.gtSpent || 0);
                     return clamp(1 + (target - vnet) / GT_PACE_HORIZON, GT_R_MIN, GT_R_MAX);
                  }

                  // ---------------- TRẠNG THÁI MÁY ----------------
                  let phase = "idle", pt = 0, cx = HOME_X, cy = CLAW_TOP, open = 1, dir = 0, keyDir = 0;
                  let slots = [], decor = [], held = null, dropObj = null, slipObj = null, rt = null;
                  let posT0 = 0, roundT0 = 0, insFrom = 0, carryFrom = 0, hist = [], raf = 0, lastTs = 0, lastMsg = "", popId = "";
                  const cv = $("gtCv");
                  const ctx = cv.getContext("2d");

                  function buildPile() {
                     slots = [];
                     for (let i = 0; i < 6; i++) slots.push({ x: 108 + i * 48 + (rnd01() * 8 - 4), t: pickType(), rot: rnd01() * 0.5 - 0.25, vis: 1, pop: 1 });
                     decor = [];
                     for (let i = 0; i < 9; i++) decor.push({ x: 96 + rnd01() * 274, t: pickType(), rot: rnd01() - 0.5, s: 20 + rnd01() * 4 });
                  }
                  function fitCanvas() {
                     const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
                     cv.width = Math.round(W * dpr);
                     cv.height = Math.round(H * dpr);
                     ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                  }
                  function targetSlot() { // món gần càng nhất (trong GT_RANGE)
                     let best = -1, bd = 1e9;
                     slots.forEach((s, i) => { if (!s.vis) return; const d = Math.abs(s.x - cx); if (d < bd) { bd = d; best = i; } });
                     return best >= 0 && bd <= GT_RANGE ? { i: best, d: bd } : null;
                  }

                  // ---------------- VẼ ----------------
                  const EMOJI_FONT = '"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
                  function drawEmoji(em, x, y, size, rot, alpha) {
                     ctx.save();
                     ctx.globalAlpha = alpha === undefined ? 1 : alpha;
                     ctx.translate(x, y);
                     if (rot) ctx.rotate(rot);
                     ctx.font = size + "px " + EMOJI_FONT;
                     ctx.textAlign = "center";
                     ctx.textBaseline = "middle";
                     ctx.fillText(em, 0, 0);
                     ctx.restore();
                  }
                  function drawClaw() {
                     const o = open;
                     ctx.save();
                     ctx.strokeStyle = "#78909c"; ctx.lineWidth = 2.5;
                     ctx.beginPath(); ctx.moveTo(cx, RAIL); ctx.lineTo(cx, cy - 10); ctx.stroke(); // dây
                     ctx.fillStyle = "#5d4037"; ctx.fillRect(cx - 16, RAIL - 7, 32, 14); // xe chạy trên ray
                     ctx.fillStyle = "#ffd54f"; ctx.beginPath(); ctx.arc(cx, RAIL, 4, 0, 7); ctx.fill();
                     ctx.fillStyle = "#90a4ae"; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(cx - 13, cy - 12, 26, 16, 5) : ctx.rect(cx - 13, cy - 12, 26, 16); ctx.fill();
                     ctx.strokeStyle = "#cfd8dc"; ctx.lineWidth = 5; ctx.lineCap = "round";
                     [-1, 1].forEach((sg) => {
                        ctx.beginPath();
                        ctx.moveTo(cx + sg * 8, cy + 2);
                        ctx.quadraticCurveTo(cx + sg * (16 + 10 * o), cy + 14, cx + sg * (7 + 17 * o), cy + ARM);
                        ctx.stroke();
                     });
                     ctx.restore();
                  }
                  function draw() {
                     ctx.clearRect(0, 0, W, H);
                     const g = ctx.createLinearGradient(0, 0, 0, H);
                     g.addColorStop(0, "#fff8e1"); g.addColorStop(1, "#ffe0b2");
                     ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
                     ctx.fillStyle = "#c69c6d"; ctx.fillRect(0, FLOOR, W, H - FLOOR); // sàn gỗ
                     ctx.fillStyle = "rgba(0,0,0,.12)"; ctx.fillRect(0, FLOOR, W, 3);
                     ctx.fillStyle = "#8d6e63"; ctx.fillRect(0, RAIL - 5, W, 10); // ray
                     // nông sản phía sau (trang trí, không gắp được)
                     decor.forEach((d) => drawEmoji(GT_ITEMS[d.t].em, d.x, FLOOR - 44, d.s, d.rot, 0.32));
                     // cửa nhận quà
                     ctx.fillStyle = "#5d4037"; ctx.fillRect(4, 296, 78, H - 296);
                     ctx.fillStyle = "#2b1b14"; ctx.fillRect(12, 312, 62, FLOOR - 312);
                     ctx.fillStyle = "#ffd54f"; ctx.font = "800 11px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
                     ctx.fillText("NHẬN QUÀ", 43, 386);
                     ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillText("\u2b07", 43, 330);
                     // món gắp được
                     const tg = phase === "pos" ? targetSlot() : null;
                     slots.forEach((s, i) => {
                        if (!s.vis) return;
                        ctx.fillStyle = "rgba(0,0,0,.18)"; ctx.beginPath(); ctx.ellipse(s.x, FLOOR - 6, 17 * s.pop, 5, 0, 0, 7); ctx.fill();
                        drawEmoji(GT_ITEMS[s.t].em, s.x, ITEM_Y, 40 * s.pop, s.rot, s.pop);
                        if (tg && tg.i === i) { ctx.strokeStyle = "#e65100"; ctx.lineWidth = 2.5; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.ellipse(s.x, ITEM_Y, 24, 26, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
                     });
                     if (phase === "pos" || phase === "ins") { // đường ngắm
                        ctx.strokeStyle = "rgba(191,54,12,.35)"; ctx.lineWidth = 1.5; ctx.setLineDash([4, 5]);
                        ctx.beginPath(); ctx.moveTo(cx, cy + ARM); ctx.lineTo(cx, FLOOR); ctx.stroke(); ctx.setLineDash([]);
                     }
                     if (slipObj) drawEmoji(GT_ITEMS[slipObj.t].em, slipObj.x, slipObj.y, 38, slipObj.rot);
                     if (dropObj) drawEmoji(GT_ITEMS[dropObj.t].em, dropObj.x, dropObj.y, 38, 0);
                     drawClaw();
                     if (held) drawEmoji(GT_ITEMS[held.t].em, cx, cy + ARM + 2, 38, Math.sin(performance.now() / 120) * 0.12);
                     // phản chiếu kính
                     ctx.fillStyle = "rgba(255,255,255,.14)";
                     ctx.beginPath(); ctx.moveTo(210, 0); ctx.lineTo(262, 0); ctx.lineTo(150, H); ctx.lineTo(98, H); ctx.closePath(); ctx.fill();
                  }

                  // ---------------- GIAO DIỆN ----------------
                  function msg(h) { lastMsg = h; $("gtMsg").innerHTML = h; }
                  function renderTop() {
                     const n = net();
                     $("gtGold").textContent = state.gold.toLocaleString("vi-VN");
                     $("gtDaily").innerHTML = GT_CAP_ON_NET ? `Lãi hôm nay: <b>${n > 0 ? "+" : ""}${n}</b>/${GT_DAILY_CAP}` : `Thưởng hôm nay: <b>${n}</b>/${GT_DAILY_CAP}`;
                     $("gtDaily").style.color = left() <= 0 ? "#c62828" : "";
                     const o = owed();
                     $("gtOwed").innerHTML = o > 0 ? `⏳ <b>${o} 🪙</b> thưởng đang chờ - tự cộng khi còn hạn mức trong ngày.` : "";
                  }
                  function renderCol() {
                     const c = col();
                     $("gtCol").innerHTML = GT_ITEMS.map((t) => {
                        const n = c[t.id] || 0;
                        return `<div class="gt-cell ${popId === t.id ? "pop" : ""}"><span class="e">${t.em}</span><div style="flex:1;min-width:0"><div class="n">${t.n} <span style="font-weight:600">${n}/${GT_SET_SIZE}</span></div><div class="gt-bar"><i style="width:${(n / GT_SET_SIZE) * 100}%"></i></div><div class="r">Đủ bộ: +${t.R} 🪙</div></div></div>`;
                     }).join("");
                     popId = "";
                  }
                  function renderHist() {
                     $("gtHist").innerHTML = hist.map((h) => `<span style="color:${h.ok ? "#2b8a3e" : "#c62828"}">${h.em}${h.ok ? " ✓" : " ✗"}</span>`).join("");
                  }
                  function renderControls() {
                     const moving = phase === "pos";
                     $("gtL").disabled = !moving;
                     $("gtR").disabled = !moving;
                     const b = $("gtGo");
                     if (phase === "idle") {
                        b.disabled = left() <= 0 || state.gold < GT_COIN;
                        b.textContent = `🪙 BỎ XU (${GT_COIN} 🪙)`;
                     } else if (phase === "pos") { b.disabled = false; b.textContent = "\ud83d\udd79\ufe0f GẮP!"; }
                     else if (phase === "ins") { b.disabled = true; b.textContent = "Đang bỏ xu..."; }
                     else { b.disabled = true; b.textContent = "Đang gắp..."; }
                  }
                  function idleMsg() {
                     if (!currentUser) return msg('<span style="color:#c62828">Hãy đăng nhập để chơi (vàng, bộ sưu tập và giới hạn ngày được lưu theo tài khoản).</span>');
                     if (left() <= 0) return msg(`<span style="color:#c62828">Hôm nay bạn đã đạt lời tối đa ${GT_DAILY_CAP} 🪙 - quay lại sau 00h00 nhé!</span>`);
                     if (state.gold < GT_COIN) return msg(`<span style="color:#c62828">Không đủ vàng để bỏ xu (${GT_COIN} 🪙).</span>`);
                     msg(`Bỏ xu <b>${GT_COIN} 🪙</b> để bắt đầu gắp nông sản!`);
                  }
                  function refresh(keepMsg) {
                     renderTop(); renderCol(); renderHist(); renderControls();
                     if (!keepMsg && phase === "idle") idleMsg();
                  }

                  // ---------------- LUẬT CHƠI ----------------
                  function insertCoin() {
                     if (phase !== "idle") return;
                     if (!currentUser) return idleMsg();
                     payOwed();
                     if (left() <= 0 || state.gold < GT_COIN) { refresh(); return; }
                     const d = day();
                     state.gold -= GT_COIN;
                     d.gtSpent = Math.floor(+d.gtSpent || 0) + GT_COIN;
                     state.gtCoin = 1;
                     save();
                     renderStats();
                     insFrom = cx; pt = 0; phase = "ins";
                     roundT0 = performance.now();
                     renderTop(); renderControls();
                     msg("Xu đã vào máy! Căn càng cho thẳng món đồ rồi bấm GẮP.");
                  }
                  function resolveDrop() { // tính kết quả + cập nhật vàng + lưu NGAY (hiệu ứng chỉ là hiển thị)
                     const d = day();
                     const secs = clamp((performance.now() - roundT0) / 1000 + GT_ANIM_SEC, GT_ROUND_SEC_MIN, GT_ROUND_SEC_MAX);
                     d.gtSec = (+d.gtSec || 0) + secs;
                     const tg = targetSlot();
                     const out = { hit: !!tg, slot: tg ? tg.i : -1, caught: false, type: -1, sets: [], paid: 0 };
                     if (tg) {
                        const t = GT_ITEMS[slots[tg.i].t];
                        out.type = slots[tg.i].t;
                        const align = 1 - 0.5 * (tg.d / GT_RANGE);
                        const p = clamp(GT_GRIP * t.m * align * pacing(), GT_P_MIN, GT_P_MAX);
                        out.caught = rnd01() < p;
                        if (out.caught) { col()[t.id] = (col()[t.id] || 0) + 1; d.gtVal = (+d.gtVal || 0) + t.R / GT_SET_SIZE; }
                     }
                     state.gtCoin = 0;
                     out.sets = settleSets();
                     out.paid = payOwed();
                     save();
                     if (typeof flushSaveToCloud === "function") flushSaveToCloud(false, 15000);
                     return out;
                  }
                  function drop() {
                     if (phase !== "pos") return;
                     const out = resolveDrop();
                     rt = { out, depth: out.hit ? DEPTH_HIT : DEPTH_MISS, slipAt: 0.35 + rnd01() * 0.35, slipped: false };
                     phase = "drop"; pt = 0; open = 1;
                     $("gtTimer").style.width = "0%";
                     renderControls();
                     msg("Càng đang thả xuống...");
                  }
                  function finish() {
                     const out = rt.out, t = out.type >= 0 ? GT_ITEMS[out.type] : null;
                     phase = "idle"; cy = CLAW_TOP; open = 1; held = null; dropObj = null;
                     let note;
                     if (out.caught) {
                        const sl = slots[out.slot];
                        sl.t = pickType(); sl.vis = 1; sl.pop = 0; // bổ sung món mới vào ô vừa gắp
                        const n = out.sets.some((s) => s.id === t.id) ? GT_SET_SIZE : (col()[t.id] || 0);
                        note = `🎉 Gắp được <b>${t.em} ${t.n}</b>! (${n}/${GT_SET_SIZE})`;
                        popId = t.id;
                        out.sets.forEach((s) => {
                           note += `<br>🎁 Đủ ${GT_SET_SIZE} ${s.em} ${s.n} - thưởng <b style="color:#2b8a3e">+${s.R} 🪙</b>!`;
                        });
                     } else if (out.hit) {
                        note = `😢 Suýt nữa! <b>${t.em} ${t.n}</b> tuột khỏi càng. Căn thật sát vào giữa món đồ sẽ dễ gắp hơn.`;
                     } else {
                        note = "😅 Càng thả trúng khoảng trống. Hãy căn càng ngay phía trên một món đồ!";
                     }
                     if (out.sets.length) {
                        const tot = out.sets.reduce((a, s) => a + s.R, 0);
                        if (out.paid > 0) showFloatingEffect("+" + out.paid + " 🪙 Vàng", "#fb8c00");
                        if (owed() > 0) note += `<br><span style="color:#e65100">Đã chạm hạn mức ${GT_DAILY_CAP} 🪙/ngày - ${owed()} 🪙 còn lại sẽ tự cộng sau.</span>`;
                        else if (out.paid < tot) note += ` <span style="color:#e65100">(đã nhận ${out.paid} 🪙)</span>`;
                     }
                     if (out.hit) { hist.unshift({ em: t.em, ok: out.caught }); hist = hist.slice(0, 10); }
                     else { hist.unshift({ em: "∅", ok: false }); hist = hist.slice(0, 10); }
                     renderStats();
                     refresh(true);
                     msg(note);
                     if (left() <= 0) msg(note + `<br><span style="color:#c62828">Hôm nay bạn đã đạt lời tối đa ${GT_DAILY_CAP} 🪙 - quay lại sau 00h00 nhé!</span>`);
                  }

                  // ---------------- VÒNG LẶP HOẠT HÌNH ----------------
                  function step(dt) {
                     const mv = dir || keyDir;
                     switch (phase) {
                        case "ins":
                           pt += dt;
                           cx = lerp(insFrom, 220, ease(Math.min(1, pt / 0.4)));
                           if (pt >= 0.4) { phase = "pos"; posT0 = performance.now(); renderControls(); }
                           break;
                        case "pos": {
                           if (mv) cx = clamp(cx + mv * MOVE_SPEED * dt, XMIN, XMAX);
                           const el = (performance.now() - posT0) / 1000;
                           $("gtTimer").style.width = Math.max(0, 100 - (el / GT_POSITION_SEC) * 100) + "%";
                           if (el >= GT_POSITION_SEC) drop();
                           break;
                        }
                        case "drop":
                           pt += dt; cy = lerp(CLAW_TOP, rt.depth, ease(Math.min(1, pt / 0.85)));
                           if (pt >= 0.85) { phase = "close"; pt = 0; }
                           break;
                        case "close":
                           pt += dt; open = 1 - Math.min(1, pt / 0.35);
                           if (pt >= 0.35) {
                              if (rt.out.hit) { held = { t: rt.out.type }; slots[rt.out.slot].vis = 0; } // dính món (kể cả khi sắp tuột)
                              phase = "rise"; pt = 0;
                           }
                           break;
                        case "rise": {
                           pt += dt; const k = Math.min(1, pt / 0.9);
                           cy = lerp(rt.depth, CLAW_TOP, ease(k));
                           if (!rt.out.caught && rt.out.hit && !rt.slipped && k >= rt.slipAt) { // tuột giữa chừng
                              rt.slipped = true;
                              slipObj = { t: held.t, slot: rt.out.slot, x: cx, y: cy + ARM + 2, vy: 0, rot: 0.2 };
                              held = null; open = 0.7;
                           }
                           if (k >= 1) { phase = "carry"; pt = 0; carryFrom = cx; }
                           break;
                        }
                        case "carry":
                           pt += dt; cx = lerp(carryFrom, HOME_X, ease(Math.min(1, pt / 0.7)));
                           if (pt >= 0.7) { phase = "release"; pt = 0; }
                           break;
                        case "release":
                           pt += dt; open = Math.max(open, Math.min(1, pt / 0.3));
                           if (held && pt >= 0.15) { dropObj = { t: held.t, x: cx, y: cy + ARM + 2, vy: 0 }; held = null; }
                           if (pt >= 0.3) { phase = "fall"; pt = 0; }
                           break;
                        case "fall":
                           pt += dt;
                           if (dropObj) { dropObj.vy += 900 * dt; dropObj.y += dropObj.vy * dt; if (dropObj.y >= FLOOR - 16) { dropObj = null; pt = 0; } }
                           else if (pt >= 0.25) finish();
                           break;
                     }
                     if (slipObj) { // món tuột rơi lại về ô cũ
                        slipObj.vy += 900 * dt; slipObj.y += slipObj.vy * dt;
                        if (slipObj.y >= ITEM_Y) { const s = slots[slipObj.slot]; s.vis = 1; slipObj = null; }
                     }
                     slots.forEach((s) => { if (s.pop < 1) s.pop = Math.min(1, s.pop + dt * 3); });
                  }
                  function loop(ts) {
                     if (card.style.display === "none") { raf = 0; return; }
                     const dt = Math.min(0.05, (ts - (lastTs || ts)) / 1000);
                     lastTs = ts;
                     step(dt);
                     draw();
                     raf = requestAnimationFrame(loop);
                  }

                  // ---------------- ĐIỀU KHIỂN ----------------
                  function bindHold(el, d) {
                     const on = (e) => { e.preventDefault(); dir = d; };
                     const off = () => { if (dir === d) dir = 0; };
                     el.addEventListener("pointerdown", on);
                     ["pointerup", "pointerleave", "pointercancel"].forEach((n) => el.addEventListener(n, off));
                  }
                  bindHold($("gtL"), -1);
                  bindHold($("gtR"), 1);
                  const dragTo = (e) => {
                     if (phase !== "pos" || !(e.buttons || e.pointerType === "touch")) return;
                     const r = cv.getBoundingClientRect();
                     cx = clamp(((e.clientX - r.left) / r.width) * W, XMIN, XMAX);
                  };
                  cv.addEventListener("pointerdown", dragTo);
                  cv.addEventListener("pointermove", dragTo);
                  document.addEventListener("keydown", (e) => {
                     if (card.style.display === "none") return;
                     if (e.key === "ArrowLeft") { keyDir = -1; e.preventDefault(); }
                     else if (e.key === "ArrowRight") { keyDir = 1; e.preventDefault(); }
                     else if ((e.key === " " || e.key === "Enter") && !e.repeat && !(e.target && e.target.tagName === "BUTTON")) { e.preventDefault(); window.gtMain(); }
                  });
                  document.addEventListener("keyup", (e) => { if ((e.key === "ArrowLeft" && keyDir === -1) || (e.key === "ArrowRight" && keyDir === 1)) keyDir = 0; });
                  window.gtMain = function () { if (phase === "idle") insertCoin(); else if (phase === "pos") drop(); };

                  window.gtOpen = function () {
                     $("mgLauncher").style.display = "none";
                     card.style.display = "block";
                     card.classList.add("gt-full");
                     document.body.style.overflow = "hidden";
                     card.scrollTop = 0;
                     fitCanvas();
                     buildPile();
                     phase = "idle"; cx = HOME_X; cy = CLAW_TOP; open = 1; dir = 0; keyDir = 0; held = null; dropObj = null; slipObj = null; hist = hist.slice(0, 10);
                     if (currentUser) { payOwed(); settleSets(); payOwed(); renderStats(); }
                     if (state.gtCoin && currentUser) { // đã bỏ xu từ trước (tải lại trang giữa chừng) => tiếp tục lượt đó
                        phase = "pos"; cx = 220; posT0 = performance.now(); roundT0 = posT0;
                        msg("Bạn còn 1 xu chưa dùng - căn càng rồi bấm GẮP!");
                        refresh(true);
                     } else refresh();
                     $("gtTimer").style.width = "0%";
                     lastTs = 0;
                     if (!raf) raf = requestAnimationFrame(loop);
                     window.scrollTo({ top: 0, behavior: "smooth" });
                  };
                  window.gtClose = function () {
                     if (phase === "pos") { // đang căn càng mà thoát => càng tự thả để không mất xu / không lách luật
                        const out = resolveDrop();
                        const t = out.type >= 0 ? GT_ITEMS[out.type] : null;
                        hist.unshift({ em: t ? t.em : "∅", ok: out.caught }); hist = hist.slice(0, 10);
                        if (out.paid > 0) showFloatingEffect("+" + out.paid + " 🪙 Vàng", "#fb8c00");
                        renderStats();
                     }
                     phase = "idle"; dir = 0; keyDir = 0; held = null; dropObj = null; slipObj = null;
                     cancelAnimationFrame(raf); raf = 0;
                     card.classList.remove("gt-full");
                     document.body.style.overflow = "";
                     card.style.display = "none";
                     $("mgLauncher").style.display = "block";
                  };
                  // Tự cộng thưởng đang chờ khi sang ngày mới (kiểm tra mỗi phút lúc đang mở máy)
                  setInterval(() => { if (card.style.display !== "none" && phase === "idle" && currentUser) { if (payOwed() > 0) { save(); renderStats(); } refresh(true); } }, 60000);
               })();

               // =====================================================
               // ===== 🐠 BẮN CÁ (kiểu Fishing Diary: pháo ở đáy, bắn lưới trúng cá nhận vàng; LỜI RÒNG tối đa 3000 🪙/ngày) =====
               // Luật: mỗi viên đạn tốn [mức cược] 🪙. Trúng cá thì có xác suất hạ cá, hạ được nhận (hệ số cá x mức cược) 🪙.
               // Giới hạn: LỜI RÒNG (vàng nhận - vàng bắn) trong 1 ngày không quá FSH_DAILY_PROFIT_CAP. Reset 00h00 giờ VN
               //   (dùng coopDayKey() + nowMs() lấy giờ máy chủ, lưu trong state.coopDaily.fsh_won / fsh_spent / fsh_sec => đồng bộ mây cùng save).
               // Đạt giới hạn => vẫn bắn được MIỄN PHÍ (luyện tập) nhưng không nhận thêm vàng.
               // Nhịp kiếm: bộ điều tiết (pacing) chỉnh xác suất hạ cá để chơi liên tục ~FSH_HOURS_TO_CAP giờ mới chạm giới hạn.
               //   Mục tiêu lời = thời gian chơi hôm nay x (CAP / (HOURS x 3600)); chơi chậm hơn nhịp thì tỉ lệ hạ cá tăng nhẹ, nhanh hơn thì giảm.
               //   Thời gian chơi = tổng khoảng cách giữa các phát bắn (mỗi khoảng tối đa 2 giây), nên treo máy không bắn thì không được tính.
               (function () {
                  // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
                  const FSH_BETS = [1, 2, 5]; // Các mức cược mỗi viên đạn (🪙)
                  const FSH_DAILY_PROFIT_CAP = 3000; // LỜI RÒNG tối đa mỗi người trong 1 ngày (reset 00h00 giờ VN)
                  const FSH_HOURS_TO_CAP = 6; // Số giờ chơi liên tục (trung bình) để chạm giới hạn lời
                  const FSH_PACE_HORIZON = 90; // Giây: chênh lệch so với nhịp được kéo về sau ~ngần này giây (nhỏ = bám nhịp chặt hơn)
                  const FSH_R_MIN = 0.5, FSH_R_MAX = 2.2; // Biên của hệ số điều tiết xác suất hạ cá
                  const FSH_MAX_LEAD = 150; // Vàng: tối đa được lời VƯỢT nhịp mục tiêu. Con cá có thưởng làm vượt mức này tạm thời không hạ được => thời gian chạm giới hạn luôn >= ~(CAP - LEAD)/nhịp = 5,7 giờ (khi HOURS=6)
                  const FSH_P_MAX = 0.95; // Xác suất hạ cá tối đa mỗi phát trúng
                  const FSH_SHOT_GAP = 0.33; // Giây giữa 2 phát bắn (tối đa ~3 phát/giây)
                  const FSH_MAX_FISH = 14; // Số cá tối đa trên màn hình
                   const FSH_NET_R = 1.25; // Bán kính lưới (x cỡ cá cơ bản). Lớn hơn = mỗi lần thả bắt được nhiều cá hơn (cược 2 🪙 lưới to +10%, cược 5 🪙 +25%)
                   const FSH_NET_LIFE = 0.6; // Giây lưới hiện trên màn hình
                  const FSH_AFK_MS = 90000; // Không chạm màn hình ngần này ms thì tự tắt "Tự động bắn"
                  // em = hình, m = hệ số thưởng (x cược), w = tỉ lệ xuất hiện, sz = cỡ, sp = tốc độ
                  const FSH_TYPES = [
                     { em: "🐟", m: 2, w: 30, sz: 1.0, sp: 70 },
                     { em: "🐠", m: 3, w: 22, sz: 1.05, sp: 65 },
                     { em: "🐡", m: 5, w: 16, sz: 1.2, sp: 55 },
                     { em: "🦑", m: 8, w: 10, sz: 1.35, sp: 50 },
                     { em: "🐙", m: 12, w: 7, sz: 1.5, sp: 45 },
                     { em: "🐢", m: 15, w: 5, sz: 1.6, sp: 38 },
                     { em: "🐬", m: 20, w: 3, sz: 1.9, sp: 90 },
                     { em: "🦈", m: 30, w: 3, sz: 2.3, sp: 60 },
                  ];
                  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                  const FSH_PACE = FSH_DAILY_PROFIT_CAP / (FSH_HOURS_TO_CAP * 3600); // vàng lời / giây chơi
                  const FSH_TOTAL_W = FSH_TYPES.reduce((a, t) => a + t.w, 0);
                  const $ = (id) => document.getElementById(id);

                  const st = document.createElement("style");
                  st.textContent = `#mg_fsh.fsh-full{position:fixed;inset:0;z-index:2147483000;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;display:block;background:#04283f;color:#e8f6ff;overflow:hidden}
#mg_fsh .fsh-stage{position:absolute;inset:0}
#mg_fsh canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none}
#mg_fsh .fsh-hud{position:absolute;left:0;right:0;z-index:3;display:flex;align-items:center;gap:6px;padding:0 8px;box-sizing:border-box;pointer-events:none}
#mg_fsh .fsh-hud>*{pointer-events:auto}
#mg_fsh .fsh-hud-top{top:calc(env(safe-area-inset-top,0px) + 6px);justify-content:space-between}
#mg_fsh .fsh-hud-bot{bottom:calc(env(safe-area-inset-bottom,0px) + 6px);justify-content:center}
#mg_fsh .fsh-ib{width:34px;height:34px;flex:none;border-radius:50%;border:0;padding:0;background:rgba(0,0,0,.38);color:#fff;font-size:16px;font-weight:800;line-height:1}
#mg_fsh .fsh-info{display:flex;gap:5px;flex-wrap:wrap;justify-content:center;font-size:12px;font-weight:700;pointer-events:none}
#mg_fsh .fsh-info span:not(:empty){background:rgba(0,0,0,.38);border-radius:999px;padding:4px 9px;white-space:nowrap}
#mg_fsh .fsh-bar{position:absolute;left:0;right:0;top:0;height:3px;z-index:3;background:rgba(255,255,255,.15);pointer-events:none}
#mg_fsh .fsh-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffd54f,#ff9800);transition:width .3s}
#mg_fsh .fsh-msg{position:absolute;left:12px;right:12px;top:calc(env(safe-area-inset-top,0px) + 50px);z-index:3;text-align:center;font-size:13px;font-weight:700;pointer-events:none;text-shadow:0 1px 3px rgba(0,0,0,.8);opacity:0;transition:opacity .25s}
#mg_fsh .fsh-msg.on{opacity:1}
#mg_fsh .fsh-ctl{display:flex;gap:6px;align-items:center;justify-content:center;background:rgba(0,0,0,.38);border-radius:999px;padding:5px 8px}
#mg_fsh .fsh-ctl button{min-width:52px;padding:7px 10px;border:2px solid rgba(255,255,255,.4);border-radius:999px;background:rgba(255,255,255,.1);color:#fff;font:800 14px var(--display)}
#mg_fsh .fsh-ctl button.on{border-color:#ffb300;background:#ffb300;color:#3e2723}
#mg_fsh .fsh-ctl .fsh-ib{width:32px;height:32px;min-width:0;padding:0;border:0;background:rgba(255,255,255,.12);font-size:15px}
#mg_fsh .fsh-help{position:absolute;inset:0;z-index:5;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.55);padding:24px}
#mg_fsh .fsh-help.on{display:flex}
#mg_fsh .fsh-help div{max-width:420px;background:rgba(4,40,63,.96);border:1px solid rgba(255,255,255,.3);border-radius:16px;padding:16px;font-size:13px;line-height:1.55}`;
                  document.head.appendChild(st);

                  const card = document.createElement("div");
                  card.className = "card";
                  card.id = "mg_fsh";
                  card.style.display = "none";
                  card.innerHTML = `<div class="fsh-stage" id="fshStage"><canvas id="fshCv"></canvas></div>
               <div class="fsh-bar"><i id="fshBar"></i></div>
               <div class="fsh-hud fsh-hud-top">
                  <button class="fsh-ib" onclick="fshClose()" aria-label="Quay lại">&#8592;</button>
                  <div class="fsh-info"><span>🪙 <b id="fshGold">0</b></span><span id="fshProfit"></span><span id="fshTime"></span></div>
                  <button class="fsh-ib" onclick="fshClose();fshmOpen()" aria-label="Chơi chung" title="Chơi chung">👥</button>
               </div>
               <div class="fsh-msg" id="fshMsg"></div>
               <div class="fsh-hud fsh-hud-bot">
                  <div class="fsh-ctl"><span id="fshBets" style="display:contents"></span><button id="fshAuto" onclick="fshToggleAuto()" style="display:none">Tự động: TẮT</button><button class="fsh-ib" onclick="fshHelp()" aria-label="Hướng dẫn">&#9432;</button></div>
               </div>
               <div class="fsh-help" id="fshHelp" onclick="fshHelp()"><div>Chạm vào hồ để thả lưới đúng chỗ đó - mọi con cá nằm trong vùng lưới đều có cơ hội bị bắt (cược càng cao lưới càng to). Giữ để thả liên tục.<br><br>Lãi ròng tối đa ${FSH_DAILY_PROFIT_CAP} 🪙/ngày (reset 00h00 giờ Việt Nam); đạt mức này vẫn thả lưới được miễn phí nhưng không nhận thêm vàng. Tỉ lệ hạ cá thay đổi theo tiến độ chơi trong ngày.<br><br><i style="opacity:.7">Chạm để đóng</i></div></div>`;
                  $("panel-minigame").appendChild(card);

                  const apps = document.querySelector("#mgLauncher .mg-apps");
                  const btn = document.createElement("button");
                  btn.className = "mg-app";
                  btn.onclick = () => window.fshOpen();
                  btn.innerHTML = '<span class="mg-ico" style="background:linear-gradient(160deg,#4dd0e1,#0277bd);box-shadow:0 4px 0 #01579b,0 8px 14px rgba(0,0,0,.15)">🐠</span><span class="mg-name">Bắn Cá - Chơi 1 mình</span>';
                  apps.appendChild(btn);

                  // ---------- Kinh tế + giới hạn ngày ----------
                  const rnd = () => { const u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] / 4294967296; };
                  function dayData() { coopDailyInfo("fsh", FSH_DAILY_PROFIT_CAP); return state.coopDaily; } // tự reset khi sang ngày mới (00h00 VN)
                  const profitOf = (d) => Math.floor(+d.fsh_won || 0) - Math.floor(+d.fsh_spent || 0);
                  const headroom = () => FSH_DAILY_PROFIT_CAP - profitOf(dayData());

                  let bet = FSH_BETS[0], auto = false, holding = false, open = false;
                  let uEma = 3, hEma = 1.5; // uEma: vàng bắn/giây (EMA); hEma: số cá trung bình nằm trong lưới mỗi lần thả (EMA)
                  let lastShotAt = 0, lastInteract = 0, lastSaveAt = 0, lastFlushAt = 0, lastUi = 0, dirty = false;
                  let cv, ctx, W = 300, H = 400, dpr = 1, raf = 0, lastTs = 0, cd = 0, spawnT = 0, shake = 0, msgT = 0, msgTimer = 0;
                  let fishes = [], bullets = [], nets = [], floats = [], coins = [], bubbles = [], lock = null;
                  const aim = { x: 150, y: 0 };

                  function killChance(mult, free, pay) {
                     if (free) return Math.min(FSH_P_MAX, 1 / mult);
                     const d = dayData();
                     const T = +d.fsh_sec || 0;
                     const D = T * FSH_PACE - profitOf(d); // > 0: đang chậm hơn nhịp
                     if (pay > FSH_MAX_LEAD + D) return 0; // thắng thêm sẽ vượt nhịp quá xa => không hạ được lúc này
                     const need = FSH_PACE + D / FSH_PACE_HORIZON; // lời/giây mong muốn
                     let r = (1 + need / Math.max(uEma, 0.3)) / Math.max(hEma, 0.3);
                     r = Math.max(FSH_R_MIN / Math.max(1, hEma), Math.min(FSH_R_MAX, r)); // hEma = số cá trung bình trong lưới mỗi lần thả: càng nhiều cá/lưới thì xác suất hạ từng con càng thấp để tổng thưởng vẫn theo nhịp
                     return Math.min(FSH_P_MAX, r / mult);
                  }

                  // ---------- Giao diện ----------
                  function say(t, ms) {
                     const el = $("fshMsg");
                     el.textContent = t;
                     el.classList.add("on");
                     clearTimeout(msgTimer);
                     msgTimer = setTimeout(() => el.classList.remove("on"), ms || 2500);
                  }
                  function fmtTime(s) { s = Math.floor(s); return Math.floor(s / 3600) + "g " + String(Math.floor((s % 3600) / 60)).padStart(2, "0") + "p"; }
                  function renderTop() {
                     const d = dayData(), p = profitOf(d);
                     $("fshGold").textContent = state.gold.toLocaleString("vi-VN");
                     const el = $("fshProfit");
                     el.innerHTML = `Lãi: <b>${p > 0 ? "+" : ""}${p}</b>/${FSH_DAILY_PROFIT_CAP}`;
                     el.style.color = p >= FSH_DAILY_PROFIT_CAP ? "#ff8a80" : "";
                     $("fshTime").textContent = "\u23F1 " + fmtTime(+d.fsh_sec || 0);
                     $("fshBar").style.width = Math.max(0, Math.min(100, (p / FSH_DAILY_PROFIT_CAP) * 100)) + "%";
                  }
                  function renderControls() {
                     $("fshBets").innerHTML = FSH_BETS.map((b) => `<button class="${b === bet ? "on" : ""}" onclick="fshBet(${b})">${b} 🪙</button>`).join("");
                     const a = $("fshAuto");
                     a.textContent = "Tự động: " + (auto ? "BẬT" : "TẮT");
                     a.className = auto ? "on" : "";
                  }
                  window.fshHelp = function () { $("fshHelp").classList.toggle("on"); };
                   window.fshBet = function (b) { if (FSH_BETS.includes(b)) { bet = b; lastInteract = performance.now(); renderControls(); } };
                  window.fshToggleAuto = function () { auto = !auto; lastInteract = performance.now(); lock = null; renderControls(); };

                  // ---------- Cảnh ----------
                  function unit() { return Math.max(26, Math.min(64, Math.min(W, H) * 0.085)); }
                  function resize() {
                     const stage = $("fshStage");
                     const w = stage.clientWidth, h = stage.clientHeight;
                     if (!w || !h) return;
                     const sx = w / W, sy = h / H;
                     fishes.forEach((f) => { f.x *= sx; f.y *= sy; });

                     W = w; H = h;
                     dpr = Math.min(window.devicePixelRatio || 1, 2);
                     cv.width = Math.round(W * dpr);
                     cv.height = Math.round(H * dpr);
                     fishes.forEach((f) => { f.r = unit() * f.type.sz * 0.5; });
                     if (!aim.y || aim.y > H) { aim.x = W / 2; aim.y = H * 0.3; }
                     bubbles = Array.from({ length: 16 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 1.5 + Math.random() * 3, v: 12 + Math.random() * 22 }));
                  }
                  function pickType() {
                     let x = rnd() * FSH_TOTAL_W;
                     for (const t of FSH_TYPES) { if ((x -= t.w) < 0) return t; }
                     return FSH_TYPES[0];
                  }
                  function netRadius(b) { return unit() * FSH_NET_R * (b >= 5 ? 1.25 : b >= 2 ? 1.1 : 1); }
                   function spawn(anywhere) {
                      const type = pickType(), r = unit() * type.sz * 0.5;
                      let x, y, a0;
                      if (anywhere) {
                         x = r + Math.random() * Math.max(1, W - 2 * r); y = r + 8 + Math.random() * Math.max(1, H - 2 * r - 26); a0 = Math.random() * 6.283;
                      } else {
                         // vào từ một mép/góc bất kỳ ngoài màn hình, hướng về một điểm trong hồ => bơi chéo/dọc/ngang đều có thể
                         const m = r * 2.4, side = (Math.random() * 4) | 0;
                         if (side === 0) { x = -m; y = Math.random() * H; } else if (side === 1) { x = W + m; y = Math.random() * H; }
                         else if (side === 2) { x = Math.random() * W; y = -m; } else { x = Math.random() * W; y = H + m; }
                         a0 = Math.atan2(H * (0.15 + Math.random() * 0.6) - y, W * (0.15 + Math.random() * 0.7) - x);
                      }
                      fishes.push({
                         type, r, a0, a: a0, amp: 0.35 + Math.random() * 0.4, ph: Math.random() * 6.283, fr: 0.6 + Math.random() * 0.6,
                         face: Math.cos(a0) >= 0 ? 1 : -1, x, y, spm: 0.8 + Math.random() * 0.4, seen: !!anywhere,
                         dying: 0, flash: 0, t: 0, born: anywhere ? 1 : 0.5,
                      });
                   }
                   // Cá bơi uyển chuyển: hướng chính cố định (mọi hướng), lượn nhẹ sang hai bên theo hình sin; bơi ra khỏi màn hình thì biến mất. Trả về true khi cần xóa cá.
                   function swim(f, dt) {
                      f.a = f.a0 + f.amp * Math.sin(f.ph + f.t * f.fr);
                      const c = Math.cos(f.a);
                      if (Math.abs(c) > 0.3) f.face = c > 0 ? 1 : -1; // giữ mặt cá ổn định khi bơi gần như thẳng đứng
                      const sp = f.type.sp * (Math.min(W, 700) / 400) * f.spm;
                      f.x += c * sp * dt; f.y += Math.sin(f.a) * sp * dt;
                      const m = f.r * 2.6;
                      const inside = f.x > -m * 0.5 && f.x < W + m * 0.5 && f.y > -m * 0.5 && f.y < H + m * 0.5;
                      if (inside) f.seen = true;
                      else if ((f.seen && (f.x < -m || f.x > W + m || f.y < -m || f.y > H + m)) || f.t > 40) return true;
                      return false;
                   }
                   // Tự động: thả lưới vào chỗ có nhiều cá nhất (hoặc con cá đang khóa)
                   function autoAim() {
                      if (lock && (lock.dying || !fishes.includes(lock))) lock = null;
                      if (lock) { aim.x = lock.x; aim.y = lock.y; return true; }
                      const Rn = netRadius(bet);
                      let best = null, bs = -1;
                      fishes.forEach((f) => {
                         if (f.dying || f.x < 0 || f.x > W || f.y < 0 || f.y > H) return;
                         let sc = 0;
                         fishes.forEach((g) => { if (!g.dying && Math.hypot(g.x - f.x, g.y - f.y) < Rn + g.r * 0.5) sc += 1 + g.type.m / 40; });
                         if (sc > bs) { bs = sc; best = f; }
                      });
                      if (!best) return false;
                      aim.x = best.x; aim.y = best.y; return true;
                   }

                   // ---------- Bắn / trúng / hạ cá ----------
                  function fire() {
                      if (!currentUser) { say("Hãy đăng nhập để chơi (vàng và giới hạn ngày được lưu theo tài khoản).", 3000); return false; }
                      const d = dayData();
                      const free = FSH_DAILY_PROFIT_CAP - profitOf(d) <= 0;
                      if (!free && state.gold < bet) { window.SFX&&SFX("deny"); say("Không đủ vàng để thả lưới " + bet + " 🪙. Hãy chọn mức thấp hơn.", 2500); return false; }
                      const now = performance.now();
                      const gap = lastShotAt ? Math.min((now - lastShotAt) / 1000, 2) : FSH_SHOT_GAP;
                      lastShotAt = now;
                      if (!free) {
                         state.gold -= bet;
                         d.fsh_spent = (+d.fsh_spent || 0) + bet;
                         d.fsh_sec = (+d.fsh_sec || 0) + gap;
                         uEma = uEma * 0.97 + (bet / Math.max(gap, 0.2)) * 0.03;
                         dirty = true;
                      }
                      throwNet(aim.x, aim.y, bet, free);
                      cd = FSH_SHOT_GAP;
                      return true;
                   }
                   // Thả lưới ngay tại điểm chạm: MỌI con cá trong vùng lưới đều được tính (mỗi con tự tung xác suất hạ riêng)
                   function throwNet(x, y, b, free) {
                      const Rn = netRadius(b), n = { x, y, r: Rn, t: 0, bet: b, free };
                      nets.push(n);
                      window.SFX&&SFX("net");
                      const inNet = fishes.filter((f) => !f.dying && Math.hypot(f.x - x, f.y - y) < Rn + f.r * 0.5);
                      hEma = hEma * 0.97 + inNet.length * 0.03;
                      inNet.forEach((f) => catchFish(n, f));
                   }
                   function catchFish(b, f) {
                      if (rnd() >= killChance(f.type.m, b.free, f.type.m * b.bet)) { f.flash = 0.25; return; }
                      // Hạ được cá
                      const pay = f.type.m * b.bet;
                      let give = 0;
                      if (!b.free) {
                         give = Math.max(0, Math.min(pay, headroom()));
                         const d = dayData();
                         d.fsh_won = (+d.fsh_won || 0) + give;
                         state.gold += give;
                         dirty = true;
                      }
                      f.dying = 0.5;
                      if (lock === f) lock = null;
                      const big = f.type.m >= 20; window.SFX&&SFX(big ? "bigwin" : give > 0 ? "coin" : "miss");
                      if (big) shake = 0.4;
                      const txt = b.free ? "0 (đã đạt giới hạn)" : "+" + give;
                      floats.push({ x: f.x, y: f.y, t: 0, text: (big ? "BIG WIN " : "") + txt, big, c: b.free ? "#b0bec5" : "#ffd54f" });
                      for (let i = 0; i < (give > 0 ? 8 : 0); i++) {
                         const an = Math.random() * 6.28, v = 60 + Math.random() * 120;
                         coins.push({ x: f.x, y: f.y, vx: Math.cos(an) * v, vy: Math.sin(an) * v - 80, t: 0 });
                      }
                      if (give > 0 && give < pay) say("Chạm giới hạn lời " + FSH_DAILY_PROFIT_CAP + "/ngày - thưởng bị cắt còn +" + give + " 🪙", 3500);
                      else if (!b.free && headroom() <= 0) say("Bạn đã đạt lời tối đa " + FSH_DAILY_PROFIT_CAP + " 🪙 hôm nay. Từ giờ thả lưới miễn phí để luyện tập!", 4500);
                   }

                   // ---------- Vòng lặp ----------
                  function update(dt) {
                     cd = Math.max(0, cd - dt);
                     const nowMs_ = performance.now();
                     if (auto && nowMs_ - lastInteract > FSH_AFK_MS) { auto = false; renderControls(); say("Đã tắt Tự động vì bạn không thao tác một lúc. Bật lại nếu muốn tiếp tục.", 4000); }
                     let hasTarget = true; if (!holding && auto) hasTarget = autoAim();
                     if ((holding || (auto && hasTarget)) && cd <= 0 && !fire()) cd = 0.6;

                     spawnT -= dt;
                     if (spawnT <= 0 && fishes.length < FSH_MAX_FISH) { spawn(false); spawnT = 0.35 + Math.random() * 0.7; }

                     for (let i = fishes.length - 1; i >= 0; i--) {
                         const f = fishes[i];
                         f.t += dt; f.flash = Math.max(0, f.flash - dt); f.born = Math.min(1, f.born + dt);
                         if (f.dying > 0) { f.dying -= dt; if (f.dying <= 0) { fishes.splice(i, 1); continue; } f.y -= 20 * dt; continue; }
                         if (swim(f, dt)) { if (lock === f) lock = null; fishes.splice(i, 1); }
                      }
                   nets.forEach((n) => (n.t += dt)); nets = nets.filter((n) => n.t < FSH_NET_LIFE);
                     floats.forEach((f) => { f.t += dt; f.y -= 36 * dt; }); floats = floats.filter((f) => f.t < 1.4);
                     coins.forEach((c) => { c.t += dt; c.vy += 420 * dt; c.x += c.vx * dt; c.y += c.vy * dt; }); coins = coins.filter((c) => c.t < 0.9);
                     bubbles.forEach((b) => { b.y -= b.v * dt; if (b.y < -6) { b.y = H + 6; b.x = Math.random() * W; } });
                     shake = Math.max(0, shake - dt);
                  }
                  const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
                  function draw(ts) {
                     ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                     ctx.clearRect(0, 0, W, H);
                     if (shake > 0) ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
                     const g = ctx.createLinearGradient(0, 0, 0, H);
                     g.addColorStop(0, "#3fb4e5"); g.addColorStop(0.55, "#0f6fa8"); g.addColorStop(1, "#062f4f");
                     ctx.fillStyle = g; ctx.fillRect(-10, -10, W + 20, H + 20);
                     // tia nắng
                     ctx.fillStyle = "rgba(255,255,255,.07)";
                     for (let i = 0; i < 3; i++) {
                        const x0 = W * (0.15 + i * 0.32) + Math.sin(ts / 2600 + i) * 24;
                        ctx.beginPath(); ctx.moveTo(x0 - 20, 0); ctx.lineTo(x0 + 26, 0); ctx.lineTo(x0 + 120 - i * 40, H); ctx.lineTo(x0 - 60, H); ctx.fill();
                     }
                     // bong bóng
                     ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = 1;
                     bubbles.forEach((b) => { ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.283); ctx.stroke(); });
                     // đáy biển
                     ctx.fillStyle = "#c9a45c"; ctx.fillRect(0, H - 10, W, 10);
                     ctx.font = Math.round(unit() * 0.8) + "px " + EMOJI_FONT; ctx.textAlign = "center"; ctx.textBaseline = "middle";
                     [0.08, 0.3, 0.72, 0.93].forEach((p, i) => ctx.fillText(["🌿", "🪸", "🐚", "🌿"][i], W * p, H - 14));
                     // cá
                     fishes.forEach((f) => {
                        ctx.save();
                        ctx.translate(f.x, f.y);
                        const fl = f.face > 0 ? -1 : 1, tilt = Math.atan2(Math.sin(f.a), Math.max(0.35, Math.cos(f.a) * f.face)) * 0.55; ctx.rotate(fl === 1 ? -tilt : tilt); if (f.born < 0.5) ctx.globalAlpha = f.born / 0.5; if (f.dying > 0) { ctx.rotate((0.5 - f.dying) * 10); ctx.globalAlpha = Math.max(0, f.dying / 0.5); }
                        ctx.scale(fl, 1);
                        if (f.flash > 0) ctx.filter = "brightness(1.8)";
                        ctx.font = Math.round(f.r * 2) + "px " + EMOJI_FONT;
                        ctx.fillText(f.type.em, 0, 0);
                        ctx.restore();
                        if (!f.dying) {
                           ctx.font = "bold " + Math.max(10, Math.round(f.r * 0.5)) + "px sans-serif";
                           ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.strokeStyle = "rgba(0,0,0,.55)"; ctx.lineWidth = 3;
                           ctx.strokeText("x" + f.type.m, f.x, f.y + f.r * 0.95); ctx.fillText("x" + f.type.m, f.x, f.y + f.r * 0.95);
                        }
                        if (lock === f && !f.dying) {
                           ctx.strokeStyle = "#ff5252"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(f.x, f.y, f.r + 6, 0, 6.283); ctx.stroke();
                        }
                     });
                     // lưới (thả đúng chỗ chạm)
                      nets.forEach((n) => {
                         const k = n.t / FSH_NET_LIFE, gr = Math.min(1, n.t / 0.14), rr = n.r * (0.3 + 0.7 * (1 - (1 - gr) * (1 - gr)));
                         const al = k < 0.55 ? 1 : Math.max(0, 1 - (k - 0.55) / 0.45), col = n.free ? "176,190,197" : "255,255,255";
                         ctx.save(); ctx.globalAlpha = al;
                         ctx.beginPath(); ctx.arc(n.x, n.y, rr, 0, 6.283); ctx.fillStyle = "rgba(" + col + ",.16)"; ctx.fill();
                         ctx.save(); ctx.clip();
                         ctx.strokeStyle = "rgba(" + col + ",.7)"; ctx.lineWidth = 1.2;
                         const gs = Math.max(9, rr / 3.2);
                         ctx.beginPath();
                         for (let o = -rr * 1.5; o <= rr * 1.5; o += gs) {
                            ctx.moveTo(n.x + o - rr, n.y - rr); ctx.lineTo(n.x + o + rr, n.y + rr);
                            ctx.moveTo(n.x + o + rr, n.y - rr); ctx.lineTo(n.x + o - rr, n.y + rr);
                         }
                         ctx.stroke(); ctx.restore();
                         ctx.strokeStyle = n.free ? "#cfd8dc" : n.bet >= 5 ? "#ff7043" : n.bet >= 2 ? "#42a5f5" : "#a5d6a7";
                         ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(n.x, n.y, rr, 0, 6.283); ctx.stroke();
                         ctx.restore();
                      });
                   // xu bay
                     coins.forEach((c) => {
                        ctx.globalAlpha = Math.max(0, 1 - c.t / 0.9);
                        ctx.fillStyle = "#ffca28"; ctx.strokeStyle = "#f57f17"; ctx.lineWidth = 1.5;
                        ctx.beginPath(); ctx.arc(c.x, c.y, 5, 0, 6.283); ctx.fill(); ctx.stroke();
                        ctx.globalAlpha = 1;
                     });
                     // chữ nổi
                     floats.forEach((f) => {
                        ctx.globalAlpha = Math.max(0, Math.min(1, (1.4 - f.t) / 0.5));
                        ctx.font = "800 " + (f.big ? 24 : 16) + "px sans-serif";
                        ctx.lineWidth = 4; ctx.strokeStyle = "rgba(0,0,0,.65)"; ctx.fillStyle = f.c;
                        ctx.strokeText(f.text, f.x, f.y); ctx.fillText(f.text, f.x, f.y);
                        ctx.globalAlpha = 1;
                     });
                     }
                   function loop(ts) {
                     if (!open) return;
                     const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
                     lastTs = ts;
                     update(dt);
                     draw(ts);
                     const now = performance.now();
                     if (dirty && now - lastSaveAt > 500) { save(); dirty = false; lastSaveAt = now; }
                     if (now - lastFlushAt > 60000) { lastFlushAt = now; flushSaveToCloud(false, 60000); } // ghi mây tối đa 1 lần/phút
                     if (now - lastUi > 250) { lastUi = now; renderTop(); }
                     raf = requestAnimationFrame(loop);
                  }
                  function stopLoop() { cancelAnimationFrame(raf); raf = 0; lastTs = 0; }
                  document.addEventListener("visibilitychange", () => {
                     if (!open) return;
                     if (document.hidden) { stopLoop(); holding = false; if (dirty) { save(); dirty = false; } }
                     else if (!raf) raf = requestAnimationFrame(loop);
                  });

                  // ---------- Điều khiển ----------
                  function setup() {
                     if (cv) return;
                     cv = $("fshCv"); ctx = cv.getContext("2d");
                     const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
                     cv.addEventListener("pointerdown", (e) => {
                        e.preventDefault();
                        try { cv.setPointerCapture(e.pointerId); } catch (_) {}
                        lastInteract = performance.now();
                        const p = pos(e); aim.x = p.x; aim.y = p.y;
                        const f = fishes.find((q) => !q.dying && Math.hypot(q.x - p.x, q.y - p.y) < q.r * 1.3);
                        if (f && auto) { lock = f; holding = false; return; }
                        holding = true;
                         if (open && cd <= 0 && !fire()) cd = 0.6;
                     });
                     cv.addEventListener("pointermove", (e) => { if (!holding) return; const p = pos(e); aim.x = p.x; aim.y = p.y; lastInteract = performance.now(); });
                     const up = () => { holding = false; };
                     cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up); cv.addEventListener("pointerleave", up);
                     cv.addEventListener("contextmenu", (e) => e.preventDefault());
                     if (window.ResizeObserver) new ResizeObserver(resize).observe($("fshStage"));
                     window.addEventListener("resize", resize);
                  }
                  window.fshOpen = function () {
                     $("mgLauncher").style.display = "none";
                     card.style.display = "flex";
                     card.classList.add("fsh-full");
                     document.body.style.overflow = "hidden";
                     setup();
                     fishes = []; bullets = []; nets = []; floats = []; coins = []; lock = null;
                     auto = false; holding = false; cd = 0; lastShotAt = 0; lastInteract = performance.now();
                     uEma = bet * 3; hEma = 1.5; $("fshHelp").classList.remove("on"); lastFlushAt = performance.now(); open = true;
                     renderControls(); renderTop();
                     requestAnimationFrame(() => {
                        resize();
                        for (let i = 0; i < 8; i++) spawn(true);
                        if (!currentUser) say("Hãy đăng nhập để chơi (vàng và giới hạn ngày được lưu theo tài khoản).", 4000);
                        else if (headroom() <= 0) say("Hôm nay bạn đã đạt lời tối đa " + FSH_DAILY_PROFIT_CAP + " 🪙 - bắn miễn phí để luyện tập, quay lại sau 00h00 nhé!", 4500);
                        else say("Chạm vào hồ để thả lưới. Chọn mức cược ở dưới.", 2800);
                        stopLoop(); raf = requestAnimationFrame(loop);
                     });
                     window.scrollTo({ top: 0, behavior: "smooth" });
                  };
                  window.fshClose = function () {
                     open = false; holding = false; auto = false;
                     stopLoop();
                     card.classList.remove("fsh-full");
                     card.style.display = "none";
                     document.body.style.overflow = "";
                     $("mgLauncher").style.display = "block";
                     if (dirty) { save(); dirty = false; }
                     if (typeof flushSaveToCloud === "function") flushSaveToCloud(true, 0);
                     renderStats();
                  };

                  // =====================================================================================
                  // ===== 👥 BẮN CÁ HỒ CHUNG (multiplayer: 1 hồ duy nhất cho cả server, tối đa 10 người ngồi quanh hồ) =====
                  // - KHÔNG có tạo phòng: vào là ngồi vào hồ chung (FSHPOND). Người vào đầu tiên tự làm "chủ hồ" (chạy mô phỏng cá + phân xử trúng/hạ cá),
                  //   những người sau kết nối P2P (WebRTC) tới chủ hồ. Firestore chỉ dùng để "bắt tay" + nhịp tim chủ hồ (8 giây/lần).
                  // - Chủ hồ thoát / mất mạng => 1 trong những người còn lại TỰ ĐỘNG lên làm chủ hồ, hồ cá và chỗ ngồi được giữ lại.
                  // - Luật kiếm vàng y hệt chế độ 1 người và DÙNG CHUNG bộ đếm giới hạn LỜI RÒNG FSH_DAILY_PROFIT_CAP/ngày
                  //   (state.coopDaily.fsh_won / fsh_spent / fsh_sec). Đạt giới hạn => vẫn bắn miễn phí nhưng không nhận thêm vàng.
                  // - Dùng chung collection "bm_rooms" (doc cố định "FSHPOND", game:"fsh") giống các game co-op khác.
                  (function () {
                     // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
                     const FM_MAX = 10; // Số người tối đa trong hồ (có đủ 10 vị trí nòng súng, không nên sửa)
                     const FM_DOC = "FSHPOND"; // Mã hồ chung (doc cố định trong bm_rooms)
                     const FM_FISH_BASE = 12; // Số cá tối thiểu trong hồ...
                     const FM_FISH_PER = 1.4; // ...cộng thêm bấy nhiêu con cho mỗi người đang ngồi
                     const FM_FISH_CAP = 28; // Số cá tối đa trong hồ
                     const FM_IDLE_KICK_MS = 20000; // Ngồi không thao tác ngần này ms thì bị mời ra nhường chỗ
                     const FM_TURN = []; // Thêm máy chủ TURN nếu có: [{urls:"turn:...",username:"..",credential:".."}]
                     const FM_NEW_BADGE = true; // true = hiện nhãn "10 NGƯỜI!" nhấp nháy ở nút game
                     // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                     const FM_HB_MS = 30000; // Chủ hồ ghi nhịp tim mỗi ngần này ms
                     const FM_HB_STALE = 75000; // Quá ngần này ms không có nhịp tim => coi chủ hồ đã chết, người khác lên thay
                     const FM_SNAP_MS = 100; // Chủ hồ gửi ảnh chụp hồ mỗi ngần này ms (10 lần/giây)
                     const FM_STALE_MS = 2500; // Khách quá ngần này ms không nhận được gì từ chủ hồ => coi như chủ hồ đã chết (thoát đột ngột)
                     const FM_NOFIRE_MS = 1200; // Quá ngần này ms im lặng thì khách ngừng bắn (tránh mất vàng oan)
                     const FM_PAUSE_MIN_S = 5; // Khi đổi chủ hồ: tạm dừng tối thiểu (giây)
                     const FM_PAUSE_MAX_S = 8; // ... và tối đa (giây)
                     const FM_AWAY_MS = 25000; // Sau khi đổi chủ hồ, giữ chỗ cho người cũ ngần này ms
                     const FM_HIDDEN_MS = 5000; // Chủ hồ ẩn tab quá ngần này ms thì nhường chủ hồ (tab ẩn bị trình duyệt làm chậm)
                     const WW = 1000; // Hồ vuông 1000 x 1000 đơn vị thế giới
                     const UNIT = 72; // Cỡ cá cơ bản (đơn vị thế giới)
                     const BUL_SPD = 900; // Tốc độ đạn (đơn vị/giây)
                     const ICE = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" }].concat(FM_TURN) };
                     const COLORS = ["#ffd54f", "#69db7c", "#4dabf7", "#f783ac", "#ff922b", "#b197fc", "#63e6be", "#ff8787", "#a9e34b", "#74c0fc"];
                     // 10 vị trí nòng súng quanh hồ: 3 đáy (0-2), 2 phải (3-4), 3 trên (5-7), 2 trái (8-9)
                     const SEAT = [[200, 1000, 0, -1], [500, 1000, 0, -1], [800, 1000, 0, -1], [1000, 670, -1, 0], [1000, 330, -1, 0], [800, 0, 0, 1], [500, 0, 0, 1], [200, 0, 0, 1], [0, 330, 1, 0], [0, 670, 1, 0]].map(([x, y, nx, ny]) => ({
                        x: x + nx * 38, y: y + ny * 38, cx: x + nx * 19, cy: y + ny * 19, nx, ny, base: Math.atan2(ny, nx), rot: nx === 0 ? 0 : nx > 0 ? -Math.PI / 2 : Math.PI / 2,
                     }));
                     const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
                     const uidOf = () => (currentUser ? currentUser.uid : "solo");
                     const myNm = () => String((currentUser && (currentUser.displayName || currentUser.email)) || "Nông dân").split("@")[0].slice(0, 16);
                     const roomRef = () => window.FB.doc(db, "bm_rooms", FM_DOC);
                     const sigCol = () => window.FB.collection(db, "bm_rooms", FM_DOC, "sig");
                     const sigRef = (u) => window.FB.doc(db, "bm_rooms", FM_DOC, "sig", u);
                     const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
                     const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
                     const normA = (a) => { while (a > Math.PI) a -= 6.2832; while (a < -Math.PI) a += 6.2832; return a; };
                     const clampAim = (si, a) => SEAT[si].base + clamp(normA(a - SEAT[si].base), -1.35, 1.35);

                     const st = document.createElement("style");
                     st.textContent = `#mg_fshm.fm-full{position:fixed;inset:0;z-index:2147483000;margin:0;border-radius:0;display:flex;flex-direction:column;background:#04283f;color:#e8f6ff;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px calc(env(safe-area-inset-bottom,0px) + 8px);box-sizing:border-box;overflow:hidden}
#mg_fshm.fm-full>*{width:100%;max-width:900px;margin-left:auto;margin-right:auto;flex:none}
#mg_fshm .fm-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
#mg_fshm .fm-back{padding:4px 10px;border:1px solid rgba(255,255,255,.35);background:transparent;color:inherit;border-radius:10px;font-weight:700}
#mg_fshm .fm-title{font-family:var(--display);font-weight:800}
#mg_fshm .fm-info{display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:13px;font-weight:700;margin:8px auto 4px}
#mg_fshm .fm-info span{border:1px solid rgba(255,255,255,.28);border-radius:8px;padding:3px 8px}
#mg_fshm .fm-bar{height:6px;border-radius:4px;background:rgba(255,255,255,.18);overflow:hidden;margin-bottom:6px}
#mg_fshm .fm-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffd54f,#ff9800);transition:width .3s}
#mg_fshm .fm-stage{flex:1 1 auto !important;min-height:0;display:flex;align-items:center;justify-content:center}
#mg_fshm .fm-sq{position:relative;border-radius:14px;overflow:hidden;box-shadow:0 0 0 2px rgba(255,255,255,.22);width:300px;height:300px}
#mg_fshm canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none}
#mg_fshm .fm-msg{position:absolute;left:8px;right:8px;top:30%;text-align:center;font-size:13px;font-weight:700;pointer-events:none;text-shadow:0 1px 3px rgba(0,0,0,.8);opacity:0;transition:opacity .25s}
#mg_fshm .fm-msg.on{opacity:1}
#mg_fshm .fm-ov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(2,20,35,.82);text-align:center;padding:16px;font-weight:700;font-size:14px}
#mg_fshm .fm-ov button{padding:9px 16px;border:2px solid rgba(255,255,255,.4);border-radius:12px;background:rgba(255,255,255,.1);color:inherit;font:800 15px var(--display)}
#mg_fshm .fm-ctl{display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap;margin-top:8px}
#mg_fshm .fm-ctl button{min-width:64px;padding:9px 8px;border:2px solid rgba(255,255,255,.35);border-radius:12px;background:rgba(255,255,255,.08);color:inherit;font:800 15px var(--display)}
#mg_fshm .fm-ctl button.on{border-color:#ffb300;background:#ffb300;color:#3e2723}
#mg_fshm .fm-note{text-align:center;font-size:11px;opacity:.75;margin-top:6px;line-height:1.35}
.fm-new{position:absolute;top:-6px;right:0;background:#e53935;color:#fff;font:800 10px var(--display);padding:2px 6px;border-radius:8px;box-shadow:0 0 0 2px #fff;animation:fmBlink .8s infinite;pointer-events:none;z-index:2}
@keyframes fmBlink{0%,100%{opacity:1;transform:scale(1) rotate(-8deg)}50%{opacity:.25;transform:scale(1.15) rotate(-8deg)}}`;
                     document.head.appendChild(st);

                     const card = document.createElement("div");
                     card.className = "card";
                     card.id = "mg_fshm";
                     card.style.display = "none";
                     card.innerHTML = `<div class="fm-top"><button class="fm-back" onclick="fshmClose()">&#8592; Quay lại</button><b class="fm-title">🐠 Bắn Cá - Hồ Chung (1-10 người)</b></div>
               <div class="fm-info"><span>🪙 Vàng: <b id="fmGold">0</b></span><span id="fmProfit"></span><span id="fmPl"></span></div>
               <div class="fm-bar"><i id="fmBar"></i></div>
               <div class="fm-stage" id="fmStage"><div class="fm-sq" id="fmSq"><canvas id="fmCv"></canvas><div class="fm-msg" id="fmMsg"></div><div class="fm-ov" id="fmOv" style="display:none"></div></div></div>
               <div class="fm-ctl"><span style="font-size:12px;font-weight:700">Cược/viên:</span><span id="fmBets" style="display:contents"></span><button id="fmAuto" onclick="fshmToggleAuto()" style="display:none">Tự động: TẮT</button></div>
               <div class="fm-note">Hồ chung cho cả server, tối đa ${FM_MAX} người. Chạm hồ để bắn (giữ để bắn liên tục), chạm vào chỗ trống để đổi chỗ ngồi. Lãi ròng tối đa ${FSH_DAILY_PROFIT_CAP} 🪙/ngày (dùng chung với chế độ 1 người, reset 00h00 giờ Việt Nam); đạt mức này vẫn bắn được miễn phí nhưng không nhận thêm vàng. Hãy giữ màn hình game luôn mở nhé!</div>`;
                     $("panel-minigame").appendChild(card);

                     const apps = document.querySelector("#mgLauncher .mg-apps");
                     const btn = document.createElement("button");
                     btn.className = "mg-app";
                     btn.style.position = "relative";
                     btn.onclick = () => window.fshmOpen();
                     btn.innerHTML = '<span class="mg-ico" style="background:linear-gradient(160deg,#26c6da,#01579b);box-shadow:0 4px 0 #013a63,0 8px 14px rgba(0,0,0,.15)">🐠</span><span class="mg-name">Bắn Cá - Chơi chung</span>' + (FM_NEW_BADGE ? '<span class="fm-new">TỪ 1-10 NGƯỜI!</span>' : "");
                     apps.appendChild(btn);

                     // ---------- Trạng thái ----------
                     let open = false, raf = 0, lastTs = 0, joining = false, hiddenT = 0;
                     let cv, ctx, CW = 300, dpr = 1, S = 0.3;
                     let net = null; // {host, peers, pc, ch, chS, hostUid, hbT, unsub, closing}
                     let Hs = null; // trạng thái hồ khi MÌNH là chủ hồ
                     let roster = Array(FM_MAX).fill(null), mySeat = -1, lastSnap = null, lastSeq = -1;
                     let GF = new Map(), GB = new Map(); // cá / đạn nhìn từ máy khách
                     let bet = FSH_BETS[0], auto = false, holding = false, lock = null;
                     let uEma = 3, hEma = 0.75, cd = 0, lastShotAt = 0, lastInteract = 0, lastSaveAt = 0, lastFlushAt = 0, lastUi = 0, dirty = false;
                     let nets = [], floats = [], coins = [], bubbles = [], shake = 0, msgTimer = 0, recoil = 0, lastAimSent = 0, lastAimA = 9, lastAimB = 0;
                     const aim = { x: 500, y: 500 };
                     const dispA = SEAT.map((s) => s.base), tgtA = SEAT.map((s) => s.base), tgtBet = Array(FM_MAX).fill(1);

                     // ---------- Giao diện ----------
                     function say(t, ms) {
                        const el = $("fmMsg");
                        el.textContent = t;
                        el.classList.add("on");
                        clearTimeout(msgTimer);
                        msgTimer = setTimeout(() => el.classList.remove("on"), ms || 2500);
                     }
                     function showOverlay(html, retry) {
                        const o = $("fmOv");
                        o.innerHTML = `<div>${html}</div><div style="display:flex;gap:8px">${retry ? '<button onclick="fshmRetry()">Thử lại</button>' : ""}<button onclick="fshmClose()">Thoát</button></div>`;
                        o.style.display = "flex";
                     }
                     function hideOverlay() { $("fmOv").style.display = "none"; }
                     const occ = () => (net && net.host && Hs ? Hs.seats : roster).filter(Boolean).length;
                     const seatInfo = (i) => (net && net.host && Hs ? Hs.seats[i] : roster[i]);
                     // ---- Tạm dừng khi chủ hồ rời / đang đổi chủ hồ ----
                     let lost = false, pauseLeft = 0; // lost: khách vừa mất chủ hồ, chưa có chủ hồ mới; pauseLeft: giây còn lại chủ hồ mới yêu cầu tạm dừng
                     const paused = () => lost || (net && net.host && Hs ? Hs.pauseT > 0 : pauseLeft > 0);
                     function renderTop() {
                        const d = dayData(), p = profitOf(d);
                        $("fmGold").textContent = state.gold.toLocaleString("vi-VN");
                        const el = $("fmProfit");
                        el.innerHTML = `Lãi hôm nay: <b>${p > 0 ? "+" : ""}${p}</b>/${FSH_DAILY_PROFIT_CAP}`;
                        el.style.color = p >= FSH_DAILY_PROFIT_CAP ? "#ff8a80" : "";
                        $("fmPl").textContent = "👥 " + occ() + "/" + FM_MAX + (net ? (net.host ? " . Chủ hồ" : " . Đã kết nối") : " . Đang vào...");
                        $("fmBar").style.width = clamp((p / FSH_DAILY_PROFIT_CAP) * 100, 0, 100) + "%";
                     }
                     function renderControls() {
                        $("fmBets").innerHTML = FSH_BETS.map((b) => `<button class="${b === bet ? "on" : ""}" onclick="fshmBet(${b})">${b} 🪙</button>`).join("");
                        const a = $("fmAuto");
                        a.textContent = "Tự động: " + (auto ? "BẬT" : "TẮT");
                        a.className = auto ? "on" : "";
                     }
                     window.fshmBet = function (b) { if (FSH_BETS.includes(b)) { bet = b; lastInteract = performance.now(); renderControls(); } };
                     window.fshmToggleAuto = function () { auto = !auto; lastInteract = performance.now(); lock = null; renderControls(); };

                     // ---------- Mạng: tiện ích ----------
                     function waitIce(pc) {
                        return new Promise((r) => {
                           if (pc.iceGatheringState === "complete") return r();
                           const f = () => { if (pc.iceGatheringState === "complete") { pc.removeEventListener("icegatheringstatechange", f); r(); } };
                           pc.addEventListener("icegatheringstatechange", f);
                           setTimeout(r, 4000);
                        });
                     }
                     function sendRaw(ch, o) {
                        try { if (ch && ch.readyState === "open") { ch.send(typeof o === "string" ? o : JSON.stringify(o)); return true; } } catch (e) {}
                        return false;
                     }
                     function sendTo(u, o) { const P = net && net.peers && net.peers[u]; if (P) sendRaw(P.ch, o); }
                     function bcast(o, fast) {
                        if (!net || !net.host) return;
                        const s = JSON.stringify(o);
                        for (const u in net.peers) {
                           const P = net.peers[u];
                           const useFast = fast && P.chS && P.chS.readyState === "open";
                           if (useFast) { if (P.chS.bufferedAmount > 32768) continue; sendRaw(P.chS, s); } else sendRaw(P.ch, s);
                        }
                     }
                     const connected = () => !!net && (net.host ? !!Hs : !!net.ch && net.ch.readyState === "open");
                     function toHost(o) { if (!net) return; if (net.host) onHost(uidOf(), o); else sendRaw(net.ch, o); }

                     // ---------- Chọn vai trò: chủ hồ hay khách (giao dịch Firestore => chỉ có 1 chủ hồ) ----------
                     async function decideRole() {
                        const ref = roomRef();
                        return window.FB.runTransaction(db, async (tx) => {
                           const s = await tx.get(ref), d = s.exists() ? s.data() : null, now = Math.round(nowMs());
                           const alive = d && d.game === "fsh" && d.host && d.status === "open" && now - (+d.hb || 0) < FM_HB_STALE;
                           if (alive && d.host !== uidOf()) return (+d.cnt || 0) >= FM_MAX ? { role: "full" } : { role: "guest", host: d.host };
                           tx.set(ref, { host: uidOf(), name: myNm(), game: "fsh", status: "open", hb: now, cnt: 1, at: window.FB.serverTimestamp() });
                           return { role: "host" };
                        });
                     }
                     async function hbTick() {
                        if (!net || !net.host) return;
                        const g = net;
                        try {
                           const ok = await window.FB.runTransaction(db, async (tx) => {
                              const ref = roomRef(), s = await tx.get(ref), d = s.exists() ? s.data() : null, now = Math.round(nowMs());
                              if (d && d.host && d.host !== uidOf() && now - (+d.hb || 0) < FM_HB_STALE) return false; // đã có chủ hồ khác
                              tx.set(ref, { host: uidOf(), name: myNm(), game: "fsh", status: "open", hb: now, cnt: occ() }, { merge: true });
                              return true;
                           });
                           if (!ok && net === g && open) { leaveNet(); joinLoop(); }
                        } catch (e) {}
                     }

                     // ---------- CHỦ HỒ ----------
                     function startHost() {
                        net = { host: true, peers: {}, hostUid: uidOf() };
                        lastSeq = -1; lost = false; pauseLeft = 0;
                        const now = performance.now();
                        Hs = { fish: [], bul: [], nid: 1, bn: 1, spawnT: 0, seats: Array(FM_MAX).fill(null), ev: [], snT: 0, seq: 0, ud: 0, pauseT: 0 };
                        if (lastSnap) { // nhận lại hồ từ chủ hồ cũ: giữ cá + chỗ ngồi
                           let mx = 0;
                           lastSnap.f.forEach((e) => {
                              mx = Math.max(mx, e[0]);
                              const t = FSH_TYPES[e[1]];
                              if (!t || e[5]) return;
                              Hs.fish.push({ id: e[0], ti: e[1], m: t.m, r: UNIT * t.sz * 0.5, dir: e[4] >= 0 ? 1 : -1, x: e[2], by: e[3], y: e[3], ph: Math.random() * 6.28, amp: 6 + Math.random() * 14, fr: 0.8 + Math.random() * 1.2, vx: e[4], dying: 0, t: 0 });
                           });
                           Hs.nid = mx + 1000;
                           let mb = 0; // giữ lại cả những viên đạn đang bay
                           (lastSnap.b || []).forEach((e) => { mb = Math.max(mb, e[0]); Hs.bul.push({ id: e[0], s: e[1], x: e[2], y: e[3], vx: e[4], vy: e[5], bet: e[6], free: !!e[7], life: 2.5 }); });
                           Hs.bn = mb + 1000;
                           Hs.pauseT = FM_PAUSE_MIN_S + Math.random() * (FM_PAUSE_MAX_S - FM_PAUSE_MIN_S); // tạm dừng 5-8s để mọi người kịp nối lại
                           roster.forEach((r, i) => { if (r) Hs.seats[i] = { u: r.u, n: r.n, bet: r.bet || FSH_BETS[0], a: SEAT[i].base, act: now, away: now, pend: {}, ls: 0 }; });
                        }
                        let i = Hs.seats.findIndex((s) => s && s.u === uidOf());
                        if (i < 0) i = Hs.seats.findIndex((s) => !s);
                        if (i < 0) { i = Hs.seats.findIndex((s) => s && s.away); Hs.seats[i] = null; }
                        Hs.seats[i] = { u: uidOf(), n: myNm(), bet, a: SEAT[i].base, act: now, pend: {}, ls: 0, host: 1 };
                        mySeat = i;
                        GF = new Map(); GB = new Map(); lock = null;
                        net.unsub = window.FB.onSnapshot(sigCol(), (sn) =>
                           sn.docChanges().forEach((c) => {
                              if (c.type === "removed" || !net || !net.host) return;
                              const d = c.doc.data(), u = c.doc.id;
                              if (!d || !d.offer || d.answer || u === uidOf()) return;
                              if (nowMs() - (+d.ts || 0) > 30000) return; // lời mời cũ
                              const old = net.peers[u];
                              if (old && old.ch && old.ch.readyState === "open") return;
                              hostAccept(u, d);
                           }));
                        net.hbT = setInterval(hbTick, FM_HB_MS);
                        sendRoster();
                        hideOverlay();
                        say(Hs.pauseT > 0 ? "Bạn là chủ hồ mới - hồ sẽ tiếp tục sau vài giây. Hãy giữ màn hình game luôn mở nhé!" : "Bạn là chủ hồ - hãy giữ màn hình game luôn mở nhé!", 3500);
                     }
                     async function hostAccept(u, d) {
                        const g = net;
                        try {
                           if (g.peers[u]) try { g.peers[u].pc.close(); } catch (e) {}
                           const pc = new RTCPeerConnection(ICE), P = (g.peers[u] = { pc, n: d.name || "Nông dân", ch: null, chS: null });
                           pc.ondatachannel = (e) => {
                              if (e.channel.label === "s") { P.chS = e.channel; return; }
                              const ch = (P.ch = e.channel);
                              ch.onopen = () => { window.FB.deleteDoc(sigRef(u)).catch(() => {}); };
                              ch.onmessage = (m) => { try { onHost(u, JSON.parse(m.data)); } catch (_) {} };
                              ch.onclose = () => peerGone(u, P);
                           };
                           pc.onconnectionstatechange = () => { if (pc.connectionState === "failed" || pc.connectionState === "closed") peerGone(u, P); };
                           await pc.setRemoteDescription(JSON.parse(d.offer));
                           await pc.setLocalDescription(await pc.createAnswer());
                           await waitIce(pc);
                           await window.FB.setDoc(sigRef(u), { answer: JSON.stringify(pc.localDescription) }, { merge: true });
                        } catch (e) { console.debug("fshm accept", e); }
                     }
                     const seatIdxOf = (u) => (Hs ? Hs.seats.findIndex((s) => s && s.u === u) : -1);
                     function peerGone(u, P) {
                        if (!net || !net.host || net.peers[u] !== P) return;
                        delete net.peers[u];
                        try { P.pc.close(); } catch (e) {}
                        const i = seatIdxOf(u);
                        if (i >= 0) Hs.seats[i] = null;
                        window.FB.deleteDoc(sigRef(u)).catch(() => {});
                        sendRoster();
                     }
                     function sendRoster() {
                        if (!net || !net.host || !Hs) return;
                        const r = Hs.seats.map((s) => (s ? { n: s.n, u: s.u, bet: s.bet } : null));
                        roster = r;
                        for (const u in net.peers) sendTo(u, { t: "roster", r, you: seatIdxOf(u) });
                        mySeat = seatIdxOf(uidOf());
                     }
                     function onHost(u, m) {
                        const h = Hs;
                        if (!h || !m) return;
                        const now = performance.now();
                        if (m.t === "hello") {
                           let i = seatIdxOf(u);
                           if (i < 0) {
                              i = h.seats.findIndex((s) => !s);
                              if (i < 0) { sendTo(u, { t: "full" }); const P = net.peers[u]; setTimeout(() => { if (P) peerGone(u, P); }, 400); return; }
                              h.seats[i] = { u, n: String(m.n || "Nông dân").slice(0, 16), bet: FSH_BETS[0], a: SEAT[i].base, act: now, pend: {}, ls: 0 };
                           } else { h.seats[i].away = 0; h.seats[i].act = now; }
                           sendRoster();
                           return;
                        }
                        const si = seatIdxOf(u);
                        if (si < 0) return;
                        const s = h.seats[si];
                        s.act = now;
                        if (m.t === "shot") hostShot(si, +m.a, m.bet | 0, !!m.free);
                        else if (m.t === "aim") { if (isFinite(+m.a)) s.a = clampAim(si, +m.a); if (FSH_BETS.includes(m.b | 0)) s.bet = m.b | 0; }
                        else if (m.t === "kill") hostKill(si, m.fid | 0, m.bet | 0, !!m.free);
                        else if (m.t === "sit") {
                           const n = m.s | 0;
                           if (n >= 0 && n < FM_MAX && !h.seats[n]) { h.seats[n] = s; h.seats[si] = null; s.a = SEAT[n].base; if (s.host) mySeat = n; sendRoster(); }
                        } else if (m.t === "bye2") { const P = net.peers[u]; if (P) peerGone(u, P); }
                     }
                     function hostShot(si, a, b, free) {
                        const h = Hs, s = h.seats[si], now = performance.now();
                        if (h.pauseT > 0 || !s || !isFinite(a) || !FSH_BETS.includes(b) || now - s.ls < 200) return;
                        if (h.bul.reduce((n, x) => n + (x.s === si ? 1 : 0), 0) >= 10) return;
                        s.ls = now;
                        a = clampAim(si, a); s.a = a; s.bet = b;
                        const sp = SEAT[si];
                        h.bul.push({ id: h.bn++, s: si, x: sp.x + Math.cos(a) * 70, y: sp.y + Math.sin(a) * 70, vx: Math.cos(a) * BUL_SPD, vy: Math.sin(a) * BUL_SPD, bet: b, free, life: 3.2 });
                     }
                     function hostKill(si, fid, b, free) {
                        const h = Hs, s = h.seats[si];
                        if (!s || !s.pend[fid] || !FSH_BETS.includes(b)) return;
                        s.pend[fid]--;
                        const f = h.fish.find((x) => x.id === fid && !x.dying);
                        if (!f) return; // đã có người hạ trước
                        f.dying = 0.5;
                        const ev = { t: "die", id: f.id, seat: si, pay: f.m * b, free: free ? 1 : 0, x: Math.round(f.x), y: Math.round(f.y), m: f.m, ti: f.ti };
                        bcast(ev);
                        onDie(ev);
                     }
                     function hSpawn(anywhere) {
                        const type = pickType(), ti = FSH_TYPES.indexOf(type), dir = Math.random() < 0.5 ? 1 : -1, r = UNIT * type.sz * 0.5, by = 120 + Math.random() * 760;
                        Hs.fish.push({
                           id: Hs.nid++, ti, m: type.m, r, dir,
                           x: anywhere ? r + Math.random() * (WW - 2 * r) : dir > 0 ? -r * 2 : WW + r * 2,
                           by, y: by, ph: Math.random() * 6.28, amp: 6 + Math.random() * 14, fr: 0.8 + Math.random() * 1.2,
                           vx: dir * type.sp * 2.5 * (0.85 + Math.random() * 0.3), dying: 0, t: 0,
                        });
                     }
                     function hostStep(dt) {
                        const h = Hs, now = performance.now(), np = h.seats.reduce((n, s) => n + (s ? 1 : 0), 0);
                        if (h.pauseT > 0) { // đang tạm dừng: cá + đạn đứng yên, vẫn gửi ảnh chụp để mọi người thấy đúng trạng thái
                           h.pauseT = Math.max(0, h.pauseT - dt);
                           h.seats.forEach((s) => { if (s) { s.act = now; if (s.away) s.away = now; } });
                           hostSnap(dt);
                           return;
                        }
                        const maxF = Math.min(FM_FISH_CAP, Math.round(FM_FISH_BASE + FM_FISH_PER * np));
                        h.spawnT -= dt;
                        if (h.spawnT <= 0 && h.fish.length < maxF) { hSpawn(false); h.spawnT = (0.35 + Math.random() * 0.7) / (1 + 0.08 * np); }
                        for (let i = h.fish.length - 1; i >= 0; i--) {
                           const f = h.fish[i];
                           f.t += dt;
                           let gone = false;
                           if (f.dying > 0) { f.dying -= dt; f.y -= 20 * dt; if (f.dying <= 0) gone = true; }
                           else {
                              f.x += f.vx * dt;
                              f.y = f.by + Math.sin(f.ph + f.t * f.fr) * f.amp;
                              if ((f.dir > 0 && f.x > WW + f.r * 2.5) || (f.dir < 0 && f.x < -f.r * 2.5)) gone = true;
                           }
                           if (gone) { h.fish.splice(i, 1); h.seats.forEach((s) => { if (s) delete s.pend[f.id]; }); }
                        }
                        for (let i = h.bul.length - 1; i >= 0; i--) {
                           const b = h.bul[i];
                           let near = null, bd = 250;
                           for (const f of h.fish) {
                              if (f.dying) continue;
                              const dx = f.x - b.x, dy = f.y - b.y, dd = Math.hypot(dx, dy);
                              if (dd < bd && dx * b.vx + dy * b.vy > 0) { bd = dd; near = f; }
                           }
                           if (near) { // hỗ trợ ngắm nhẹ giống chế độ 1 người
                              const th = Math.atan2(b.vy, b.vx), df = normA(Math.atan2(near.y - b.y, near.x - b.x) - th), na = th + clamp(df, -2.2 * dt, 2.2 * dt);
                              b.vx = Math.cos(na) * BUL_SPD; b.vy = Math.sin(na) * BUL_SPD;
                           }
                           b.x += b.vx * dt; b.y += b.vy * dt;
                           let hit = null;
                           for (const f of h.fish) { if (!f.dying && Math.hypot(f.x - b.x, f.y - b.y) < f.r + 8) { hit = f; break; } }
                           if (hit) { h.bul.splice(i, 1); hostHit(b, hit); continue; }
                           if (b.x < -40 || b.x > WW + 40 || b.y < -40 || b.y > WW + 40 || (b.life -= dt) <= 0) {
                              h.bul.splice(i, 1);
                              const s = h.seats[b.s];
                              if (s) { if (s.u === uidOf()) hEma *= 0.98; else sendTo(s.u, { t: "miss" }); }
                           }
                        }
                        // đổi chủ hồ: người cũ không quay lại thì nhả chỗ; ngồi không quá lâu thì mời ra
                        h.ud += dt;
                        if (h.ud >= 1) {
                           h.ud = 0;
                           h.seats.forEach((s, i) => {
                              if (!s || s.host) return;
                              if (s.away && now - s.away > FM_AWAY_MS) { h.seats[i] = null; sendRoster(); }
                              else if (!s.away && now - s.act > FM_IDLE_KICK_MS) {
                                 const u = s.u, P = net.peers[u];
                                 sendTo(u, { t: "kick" });
                                 setTimeout(() => { if (P) peerGone(u, P); }, 400);
                              }
                           });
                        }
                        hostSnap(dt);
                     }
                     function hostSnap(dt) { // gửi ảnh chụp hồ
                        const h = Hs;
                        h.snT += dt;
                        if (h.snT >= FM_SNAP_MS / 1000) {
                           h.snT = 0;
                           if (Object.keys(net.peers).length) {
                              bcast({
                                 t: "s", q: ++h.seq,
                                 f: h.fish.map((f) => [f.id, f.ti, Math.round(f.x), Math.round(f.y), Math.round(f.vx), f.dying > 0 ? 1 : 0]),
                                 b: h.bul.map((b) => [b.id, b.s, Math.round(b.x), Math.round(b.y), Math.round(b.vx), Math.round(b.vy), b.bet, b.free ? 1 : 0]),
                                 a: h.seats.map((s) => (s ? Math.round(s.a * 100) : null)),
                                 bt: h.seats.map((s) => (s ? s.bet : 0)),
                                 e: h.ev,
                                 p: Math.round(h.pauseT * 10) / 10,
                              }, true);
                           }
                           h.ev = [];
                        }
                     }
                     function hostHit(b, f) {
                        const h = Hs, s = h.seats[b.s];
                        h.ev.push([Math.round(b.x), Math.round(b.y)]);
                        window.SFX&&SFX("net"); nets.push({ x: b.x, y: b.y, t: 0 });
                        if (!s) return;
                        s.pend[f.id] = (s.pend[f.id] || 0) + 1;
                        const msg = { t: "hit", fid: f.id, m: f.m, bet: b.bet, free: b.free ? 1 : 0 };
                        if (s.u === uidOf()) onMyHit(msg); else sendTo(s.u, msg);
                     }

                     // ---------- KHÁCH ----------
                     function closeGuest(g) {
                        if (!g) return;
                        g.closing = 1;
                        try { if (g.unsub) g.unsub(); } catch (e) {}
                        try { if (g.pc) g.pc.close(); } catch (e) {}
                     }
                     function connectGuest(hostUid) {
                        return new Promise(async (resolve) => {
                           let done = false;
                           const fin = (ok) => { if (!done) { done = true; resolve(ok); } };
                           let g = null;
                           lastSeq = -1;
                           try {
                              const pc = new RTCPeerConnection(ICE), ch = pc.createDataChannel("g"), chS = pc.createDataChannel("s", { ordered: false, maxRetransmits: 0 });
                              g = net = { host: false, pc, ch, chS, hostUid, peers: {}, lastRx: performance.now() };
                              ch.onmessage = chS.onmessage = (m) => { try { onGuest(JSON.parse(m.data)); } catch (_) {} };
                              ch.onopen = () => { g.lastRx = performance.now(); sendRaw(ch, { t: "hello", n: myNm() }); window.FB.deleteDoc(sigRef(uidOf())).catch(() => {}); hideOverlay(); say("Đã vào hồ chung!", 1800); fin(true); };
                              ch.onclose = () => { if (net === g && !g.closing) onHostLost(); fin(false); };
                              pc.onconnectionstatechange = () => { if (pc.connectionState === "failed") { if (net === g && !g.closing) onHostLost(); fin(false); } };
                              await pc.setLocalDescription(await pc.createOffer());
                              await waitIce(pc);
                              const ref = sigRef(uidOf());
                              await window.FB.setDoc(ref, { offer: JSON.stringify(pc.localDescription), name: myNm(), ts: nowMs() });
                              g.unsub = window.FB.onSnapshot(ref, (s) => {
                                 const d = s.data();
                                 if (d && d.answer && !g.ans) { g.ans = 1; pc.setRemoteDescription(JSON.parse(d.answer)).catch(() => {}); }
                              });
                              setTimeout(() => { if (!done) { closeGuest(g); if (net === g) net = null; fin(false); } }, 9000);
                           } catch (e) { if (g) { closeGuest(g); if (net === g) net = null; } fin(false); }
                        });
                     }
                     function onHostLost() {
                        const g = net;
                        if (!g || g.host || g.closing || !open) return;
                        closeGuest(g);
                        net = null;
                        lost = true; pauseLeft = 0; holding = false; lock = null; // đóng băng cá + đạn (giữ nguyên GF/GB/lastSnap) cho tới khi có chủ hồ mới
                        setTimeout(() => { if (open && !net) joinLoop(); }, 300 + Math.random() * 900);
                     }
                     function onGuest(m) {
                        if (!m) return;
                        if (net && !net.host) net.lastRx = performance.now();
                        if (m.t === "s") applySnap(m);
                        else if (m.t === "roster") { roster = m.r; mySeat = m.you; }
                        else if (m.t === "hit") onMyHit(m);
                        else if (m.t === "miss") hEma *= 0.98;
                        else if (m.t === "die") onDie(m);
                        else if (m.t === "full") { leaveNet(); showOverlay("Hồ đã đủ " + FM_MAX + " người. Thử lại sau nhé!", true); }
                        else if (m.t === "kick") { leaveNet(); showOverlay("Bạn đã được mời ra khỏi hồ vì không thao tác " + Math.round(FM_IDLE_KICK_MS / 60000) + " phút (nhường chỗ cho người khác).", true); }
                        else if (m.t === "bye") onHostLost();
                     }
                     function applySnap(m) {
                        if (m.q != null) { if (m.q <= lastSeq && lastSeq - m.q < 1000) return; lastSeq = m.q; }
                        lastSnap = m;
                        lost = false; pauseLeft = +m.p || 0; // có chủ hồ mới => hết 'mất chủ hồ'; chủ hồ báo còn bao lâu nữa thì chơi tiếp
                        const now = performance.now(), seen = new Set();
                        m.f.forEach((e) => {
                           const t = FSH_TYPES[e[1]];
                           if (!t) return;
                           seen.add(e[0]);
                           let f = GF.get(e[0]);
                           if (!f) { f = { id: e[0], ti: e[1], r: UNIT * t.sz * 0.5, m: t.m, rx: e[2], ry: e[3], dying: 0, t: 0 }; GF.set(e[0], f); }
                           f.sx = e[2]; f.sy = e[3]; f.vx = e[4]; f.sa = now;
                           if (e[5] && !f.dying) f.dying = 0.5;
                        });
                        for (const [id, f] of GF) if (!seen.has(id) && !f.dying) GF.delete(id);
                        const sb = new Set();
                        m.b.forEach((e) => {
                           sb.add(e[0]);
                           let b = GB.get(e[0]);
                           if (!b) { b = { id: e[0], s: e[1], rx: e[2], ry: e[3], bet: e[6], free: e[7] }; GB.set(e[0], b); }
                           b.sx = e[2]; b.sy = e[3]; b.vx = e[4]; b.vy = e[5]; b.sa = now;
                        });
                        for (const id of GB.keys()) if (!sb.has(id)) GB.delete(id);
                        m.a.forEach((a, i) => { if (a != null) tgtA[i] = a / 100; });
                        m.bt.forEach((b, i) => { if (b) tgtBet[i] = b; });
                        if ((m.e || []).length) window.SFX&&SFX("net"); (m.e || []).forEach((e) => nets.push({ x: e[0], y: e[1], t: 0 }));
                     }
                     function guestStep(dt) {
                        if (lost || pauseLeft > 0) return; // tạm dừng: giữ nguyên cá + đạn
                        const now = performance.now(), k = Math.min(1, dt * 14);
                        for (const [id, f] of GF) {
                           if (f.dying > 0) { f.dying -= dt; f.ry -= 20 * dt; if (f.dying <= 0) GF.delete(id); continue; }
                           f.rx += (f.sx + f.vx * Math.min(0.4, (now - f.sa) / 1000) - f.rx) * k; // chặn ngoại suy: không có snapshot thì cá không bơi mất
                           f.ry += (f.sy - f.ry) * k;
                        }
                        for (const b of GB.values()) {
                           const el = Math.min(0.4, (now - b.sa) / 1000);
                           b.rx += (b.sx + b.vx * el - b.rx) * k;
                           b.ry += (b.sy + b.vy * el - b.ry) * k;
                        }
                     }

                     // ---------- Vào / thoát hồ ----------
                     async function joinLoop() {
                        if (joining) return;
                        joining = true;
                        try {
                           for (let k = 0; k < 8 && open; k++) {
                              if (mpNet.cellular()) { showOverlay(mpNet.msg, true); return; }
                              let r;
                              try { r = await decideRole(); }
                              catch (e) { say("Không vào được hồ (kiểm tra mạng / quyền Firestore)...", 3000); await sleep(3000); continue; }
                              if (!open) return;
                              if (r.role === "full") { showOverlay("Hồ đã đủ " + FM_MAX + " người. Thử lại sau nhé!", true); return; }
                              if (r.role === "host") { startHost(); return; }
                              if (await connectGuest(r.host)) return;
                              await sleep(2500);
                           }
                           if (open && !net) showOverlay("Không kết nối được hồ chung (mạng có thể chặn P2P, hoặc chủ hồ vừa thoát). Bấm Thử lại nhé.", true);
                        } finally { joining = false; }
                     }
                     window.fshmRetry = function () { if (!open) return; if (mpNet.cellular()) { showOverlay(mpNet.msg, true); return; } hideOverlay(); leaveNet(); say("Đang vào hồ chung...", 60000); joinLoop(); };
                     mpNet.watch((cell) => { if (!open || !cell) return; leaveNet(); lost = false; pauseLeft = 0; holding = false; auto = false; showOverlay(mpNet.kick, true); });
                     function leaveNet() {
                        const g = net;
                        net = null;
                        if (!g) return;
                        if (g.host) {
                           clearInterval(g.hbT);
                           try { if (g.unsub) g.unsub(); } catch (e) {}
                           Object.values(g.peers).forEach((P) => { sendRaw(P.ch, { t: "bye" }); setTimeout(() => { try { P.pc.close(); } catch (e) {} }, 400); });
                           window.FB.runTransaction(db, async (tx) => { // trả nhịp tim về 0 để người khác lên thay NGAY (chỉ khi mình còn là chủ hồ)
                              const ref = roomRef(), s = await tx.get(ref);
                              if (s.exists() && s.data().host === uidOf()) tx.set(ref, { hb: 0, status: "closing", cnt: 0 }, { merge: true });
                           }).catch(() => {});
                           Hs = null;
                        } else {
                           g.closing = 1;
                           sendRaw(g.ch, { t: "bye2" });
                           closeGuest(g);
                           window.FB.deleteDoc(sigRef(uidOf())).catch(() => {});
                        }
                        mySeat = -1; roster = Array(FM_MAX).fill(null); GF = new Map(); GB = new Map(); lastSnap = null; lastSeq = -1; lost = false; pauseLeft = 0;
                     }

                     // ---------- Kinh tế: bắn / trúng / hạ cá (giống chế độ 1 người) ----------
                     function killChanceMp(mult, free, pay) {
                        if (free) return Math.min(FSH_P_MAX, 1 / mult);
                        const d = dayData(), T = +d.fsh_sec || 0, D = T * FSH_PACE - profitOf(d);
                        if (pay > FSH_MAX_LEAD + D) return 0;
                        const need = FSH_PACE + D / FSH_PACE_HORIZON;
                        const r = clamp((1 + need / Math.max(uEma, 0.3)) / Math.max(hEma, 0.3), FSH_R_MIN, FSH_R_MAX);
                        return Math.min(FSH_P_MAX, r / mult);
                     }
                     function myAngle() {
                        if (mySeat < 0) return 0;
                        const sp = SEAT[mySeat];
                        return clampAim(mySeat, Math.atan2(aim.y - sp.y, aim.x - sp.x));
                     }
                     function fire() {
                        if (!currentUser) { say("Hãy đăng nhập để chơi.", 3000); return false; }
                        if (!connected() || mySeat < 0 || paused()) return false;
                        if (net && !net.host && performance.now() - net.lastRx > FM_NOFIRE_MS) return false; // chủ hồ có vẻ đã mất: không bắn/không trừ vàng
                        const d = dayData();
                        const free = FSH_DAILY_PROFIT_CAP - profitOf(d) <= 0;
                        if (!free && state.gold < bet) { window.SFX&&SFX("deny"); say("Không đủ vàng để bắn " + bet + " 🪙. Hãy chọn mức thấp hơn.", 2500); return false; }
                        const now = performance.now();
                        const gap = lastShotAt ? Math.min((now - lastShotAt) / 1000, 2) : FSH_SHOT_GAP;
                        lastShotAt = now;
                        if (!free) {
                           state.gold -= bet;
                           d.fsh_spent = (+d.fsh_spent || 0) + bet;
                           d.fsh_sec = (+d.fsh_sec || 0) + gap;
                           uEma = uEma * 0.97 + (bet / Math.max(gap, 0.2)) * 0.03;
                           dirty = true;
                        }
                        const a = myAngle();
                        dispA[mySeat] = a;
                        toHost({ t: "shot", a, bet, free: free ? 1 : 0 }); window.SFX&&SFX("shoot");
                        recoil = 1;
                        cd = FSH_SHOT_GAP;
                        return true;
                     }
                     function onMyHit(m) { // chủ hồ báo đạn của mình trúng cá => mình tung xúc xắc hạ cá, rồi báo lại cho chủ hồ phân xử
                        hEma = hEma * 0.98 + 0.02;
                        if (rnd() >= killChanceMp(m.m, !!m.free, m.m * m.bet)) return;
                        toHost({ t: "kill", fid: m.fid, bet: m.bet, free: m.free });
                     }
                     function onDie(m) {
                        const f = net && net.host && Hs ? Hs.fish.find((x) => x.id === m.id) : GF.get(m.id);
                        if (f && !f.dying) f.dying = 0.5;
                        const mine = m.seat === mySeat && mySeat >= 0, big = m.m >= 20; window.SFX&&SFX(big ? "bigwin" : mine ? "coin" : "coinsoft");
                        let give = 0;
                        if (mine) {
                           if (!m.free) {
                              give = Math.max(0, Math.min(m.pay, headroom()));
                              const d = dayData();
                              d.fsh_won = (+d.fsh_won || 0) + give;
                              state.gold += give;
                              dirty = true;
                           }
                           if (give > 0 && give < m.pay) say("Chạm giới hạn lời " + FSH_DAILY_PROFIT_CAP + "/ngày - thưởng bị cắt còn +" + give + " 🪙", 3500);
                           else if (!m.free && headroom() <= 0) say("Bạn đã đạt lời tối đa " + FSH_DAILY_PROFIT_CAP + " 🪙 hôm nay. Từ giờ bắn miễn phí để luyện tập!", 4500);
                           floats.push({ x: m.x, y: m.y, t: 0, text: (big ? "BIG WIN " : "") + (m.free ? "0 (đã đạt giới hạn)" : "+" + give), big, c: m.free ? "#b0bec5" : "#ffd54f" });
                           for (let i = 0; i < (give > 0 ? 8 : 0); i++) { const an = Math.random() * 6.28, v = 150 + Math.random() * 300; coins.push({ x: m.x, y: m.y, vx: Math.cos(an) * v, vy: Math.sin(an) * v - 200, t: 0 }); }
                        } else {
                           floats.push({ x: m.x, y: m.y, t: 0, text: "+" + m.pay, big: false, c: "#e3f2fd" });
                        }
                        if (big) { shake = 0.4; const s = seatInfo(m.seat); if (!mine) say(((s && s.n) || "Ai đó") + " vừa hạ " + FSH_TYPES[m.ti].em + " x" + m.m + "!", 2500); }
                     }

                     // ---------- Cảnh ----------
                     function resize() {
                        const stage = $("fmStage"), w = stage.clientWidth, h = stage.clientHeight;
                        if (!w || !h) return;
                        const side = Math.max(120, Math.floor(Math.min(w, h)));
                        const sq = $("fmSq");
                        sq.style.width = sq.style.height = side + "px";
                        dpr = Math.min(window.devicePixelRatio || 1, 2);
                        CW = side; S = side / WW;
                        cv.width = cv.height = Math.round(side * dpr);
                        if (!bubbles.length) bubbles = Array.from({ length: 18 }, () => ({ x: Math.random() * WW, y: Math.random() * WW, r: 3 + Math.random() * 7, v: 30 + Math.random() * 55 }));
                     }
                     function fishList() {
                        if (net && net.host && Hs) return Hs.fish.map((f) => ({ id: f.id, ti: f.ti, x: f.x, y: f.y, r: f.r, m: f.m, vx: f.vx, dying: f.dying }));
                        return Array.from(GF.values()).map((f) => ({ id: f.id, ti: f.ti, x: f.rx, y: f.ry, r: f.r, m: f.m, vx: f.vx || 0, dying: f.dying }));
                     }
                     function bulList() {
                        if (net && net.host && Hs) return Hs.bul;
                        return Array.from(GB.values()).map((b) => ({ s: b.s, x: b.rx, y: b.ry, bet: b.bet, free: b.free }));
                     }
                     function autoAim(list) {
                        if (lock && (lock.dying || !list.some((f) => f.id === lock.id))) lock = null;
                        let t = lock && list.find((f) => f.id === lock.id);
                        if (!t && mySeat >= 0) {
                           const sp = SEAT[mySeat];
                           let best = 1e12;
                           list.forEach((f) => {
                              if (f.dying || f.x < 0 || f.x > WW) return;
                              const dd = (f.x - sp.x) ** 2 + (f.y - sp.y) ** 2;
                              if (dd < best) { best = dd; t = f; }
                           });
                        }
                        if (t) { aim.x = t.x + t.vx * 0.3; aim.y = t.y; }
                     }
                     function tick(dt) {
                        cd = Math.max(0, cd - dt);
                        if (!lost && pauseLeft > 0 && !(net && net.host)) pauseLeft = Math.max(0, pauseLeft - dt);
                        const now = performance.now();
                        if (auto && now - lastInteract > FSH_AFK_MS) { auto = false; renderControls(); say("Đã tắt Tự động vì bạn không thao tác một lúc. Bật lại nếu muốn tiếp tục.", 4000); }
                        if (net && !net.host && !lost && net.ch && net.ch.readyState === "open" && performance.now() - net.lastRx > FM_STALE_MS) onHostLost(); // chủ hồ thoát đột ngột: kênh vẫn 'open' nhưng không còn dữ liệu
                        if (net && net.host && Hs) hostStep(dt); else if (net) guestStep(dt);
                        if (connected()) {
                           const list = holding ? null : auto ? fishList() : null;
                           if (list) autoAim(list);
                           if ((holding || auto) && cd <= 0 && !fire()) cd = 0.6;
                           if (mySeat >= 0 && now - lastAimSent > 120) { // báo hướng nòng + mức cược cho mọi người
                              const a = myAngle();
                              if (Math.abs(a - lastAimA) > 0.02 || bet !== lastAimB) {
                                 lastAimSent = now; lastAimA = a; lastAimB = bet;
                                 tgtA[mySeat] = a; tgtBet[mySeat] = bet;
                                 if (net.host) { const s = Hs.seats[mySeat]; if (s) { s.a = a; s.bet = bet; } } else sendRaw(net.ch, { t: "aim", a, b: bet });
                              }
                           }
                        }
                        const k = Math.min(1, dt * 14);
                        for (let i = 0; i < FM_MAX; i++) {
                           if (i === mySeat) { dispA[i] = myAngle(); continue; }
                           const s = net && net.host && Hs ? Hs.seats[i] : null;
                           if (s) tgtA[i] = s.a;
                           dispA[i] += normA(tgtA[i] - dispA[i]) * k;
                        }
                        recoil = Math.max(0, recoil - dt * 8);
                        nets.forEach((n) => (n.t += dt)); nets = nets.filter((n) => n.t < 0.35);
                        floats.forEach((f) => { f.t += dt; f.y -= 90 * dt; }); floats = floats.filter((f) => f.t < 1.4);
                        coins.forEach((c) => { c.t += dt; c.vy += 1000 * dt; c.x += c.vx * dt; c.y += c.vy * dt; }); coins = coins.filter((c) => c.t < 0.9);
                        bubbles.forEach((b) => { b.y -= b.v * dt; if (b.y < -10) { b.y = WW + 10; b.x = Math.random() * WW; } });
                        shake = Math.max(0, shake - dt);
                     }
                     function draw(ts) {
                        ctx.setTransform(dpr * S, 0, 0, dpr * S, 0, 0);
                        ctx.clearRect(0, 0, WW, WW);
                        if (shake > 0) ctx.translate((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20);
                        const g = ctx.createRadialGradient(500, 500, 60, 500, 500, 720);
                        g.addColorStop(0, "#49bde9"); g.addColorStop(0.6, "#0f6fa8"); g.addColorStop(1, "#062f4f");
                        ctx.fillStyle = g; ctx.fillRect(-30, -30, WW + 60, WW + 60);
                        ctx.fillStyle = "rgba(255,255,255,.07)";
                        for (let i = 0; i < 3; i++) {
                           const x0 = WW * (0.15 + i * 0.32) + Math.sin(ts / 2600 + i) * 60;
                           ctx.beginPath(); ctx.moveTo(x0 - 50, 0); ctx.lineTo(x0 + 70, 0); ctx.lineTo(x0 + 300 - i * 100, WW); ctx.lineTo(x0 - 150, WW); ctx.fill();
                        }
                        ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 2;
                        bubbles.forEach((b) => { ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.283); ctx.stroke(); });
                        ctx.textAlign = "center"; ctx.textBaseline = "middle";
                        // cá
                        fishList().forEach((f) => {
                           ctx.save();
                           ctx.translate(f.x, f.y);
                           if (f.dying > 0) { ctx.rotate((0.5 - f.dying) * 10); ctx.globalAlpha = Math.max(0, f.dying / 0.5); }
                           ctx.scale(f.vx > 0 ? -1 : 1, 1);
                           ctx.font = Math.round(f.r * 2) + "px " + EMOJI_FONT;
                           ctx.fillText(FSH_TYPES[f.ti].em, 0, 0);
                           ctx.restore();
                           if (!f.dying) {
                              ctx.font = "bold " + Math.max(20, Math.round(f.r * 0.5)) + "px sans-serif";
                              ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.strokeStyle = "rgba(0,0,0,.55)"; ctx.lineWidth = 5;
                              ctx.strokeText("x" + f.m, f.x, f.y + f.r * 0.95); ctx.fillText("x" + f.m, f.x, f.y + f.r * 0.95);
                              if (lock && lock.id === f.id) { ctx.strokeStyle = "#ff5252"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(f.x, f.y, f.r + 12, 0, 6.283); ctx.stroke(); }
                           }
                        });
                        // lưới
                        nets.forEach((n) => {
                           const k = n.t / 0.35;
                           ctx.strokeStyle = "rgba(255,255,255," + (1 - k) + ")"; ctx.lineWidth = 4;
                           ctx.beginPath(); ctx.arc(n.x, n.y, 16 + k * 56, 0, 6.283); ctx.stroke();
                           ctx.beginPath(); ctx.arc(n.x, n.y, (16 + k * 56) * 0.55, 0, 6.283); ctx.stroke();
                        });
                        // đạn (màu theo chỗ ngồi)
                        bulList().forEach((b) => {
                           ctx.fillStyle = b.free ? "#cfd8dc" : COLORS[b.s % 10];
                           ctx.shadowColor = COLORS[b.s % 10]; ctx.shadowBlur = 14;
                           ctx.beginPath(); ctx.arc(b.x, b.y, 8 + (b.bet >= 5 ? 4 : b.bet >= 2 ? 2 : 0), 0, 6.283); ctx.fill();
                           ctx.shadowBlur = 0;
                        });
                        coins.forEach((c) => {
                           ctx.globalAlpha = Math.max(0, 1 - c.t / 0.9);
                           ctx.fillStyle = "#ffca28"; ctx.strokeStyle = "#f57f17"; ctx.lineWidth = 3;
                           ctx.beginPath(); ctx.arc(c.x, c.y, 10, 0, 6.283); ctx.fill(); ctx.stroke();
                           ctx.globalAlpha = 1;
                        });
                        floats.forEach((f) => {
                           ctx.globalAlpha = Math.max(0, Math.min(1, (1.4 - f.t) / 0.5));
                           ctx.font = "800 " + (f.big ? 48 : 30) + "px sans-serif";
                           ctx.lineWidth = 7; ctx.strokeStyle = "rgba(0,0,0,.65)"; ctx.fillStyle = f.c;
                           ctx.strokeText(f.text, f.x, f.y); ctx.fillText(f.text, f.x, f.y);
                           ctx.globalAlpha = 1;
                        });
                        // 10 vị trí nòng súng quanh hồ
                        for (let i = 0; i < FM_MAX; i++) {
                           const sp = SEAT[i], info = seatInfo(i), mine = i === mySeat, col = COLORS[i];
                           ctx.save();
                           ctx.translate(sp.cx, sp.cy); ctx.rotate(sp.rot);
                           ctx.fillStyle = info ? "rgba(6,40,70,.92)" : "rgba(255,255,255,.12)";
                           ctx.fillRect(-90, -19, 180, 38);
                           ctx.strokeStyle = mine ? "#ffd54f" : info ? col : "rgba(255,255,255,.3)"; ctx.lineWidth = mine ? 5 : 3;
                           ctx.strokeRect(-90, -19, 180, 38);
                           ctx.font = "800 22px sans-serif"; ctx.fillStyle = info ? "#fff" : "rgba(255,255,255,.55)";
                           ctx.fillText(info ? (mine ? "\u2605 " : "") + info.n + " . x" + (mine ? bet : tgtBet[i] || info.bet || 1) : "+ Ngồi đây", 0, 1);
                           ctx.restore();
                           if (!info) continue;
                           ctx.save();
                           ctx.translate(sp.x, sp.y);
                           ctx.fillStyle = "#5d4037"; ctx.beginPath(); ctx.arc(0, 0, 28, 0, 6.283); ctx.fill();
                           ctx.rotate(dispA[i]);
                           const bb = mine ? bet : tgtBet[i] || 1, rc = mine ? recoil * 8 : 0;
                           ctx.fillStyle = bb >= 5 ? "#ff7043" : bb >= 2 ? "#42a5f5" : "#66bb6a";
                           ctx.strokeStyle = col; ctx.lineWidth = 3;
                           ctx.fillRect(-rc, -9, 62, 18); ctx.strokeRect(-rc, -9, 62, 18);
                           ctx.restore();
                        }
                     }
                     function drawPause() {
                        if (!paused()) return;
                        const sec = net && net.host && Hs ? Hs.pauseT : pauseLeft;
                        ctx.setTransform(dpr * S, 0, 0, dpr * S, 0, 0);
                        ctx.fillStyle = "rgba(0,20,40,.55)"; ctx.fillRect(0, 0, WW, WW);
                        ctx.textAlign = "center"; ctx.textBaseline = "middle";
                        ctx.lineWidth = 8; ctx.strokeStyle = "rgba(0,0,0,.6)"; ctx.fillStyle = "#fff";
                        const l1 = lost ? "\u23F8 Chủ hồ đã rời hồ" : "\u23F8 Chủ hồ mới đã sẵn sàng";
                        const l2 = lost ? "Đang chọn chủ hồ mới..." : "Tiếp tục sau " + Math.max(1, Math.ceil(sec)) + " giây";
                        ctx.font = "800 54px sans-serif"; ctx.strokeText(l1, WW / 2, WW / 2 - 30); ctx.fillText(l1, WW / 2, WW / 2 - 30);
                        ctx.font = "700 36px sans-serif"; ctx.strokeText(l2, WW / 2, WW / 2 + 40); ctx.fillText(l2, WW / 2, WW / 2 + 40);
                     }
                     function loop(ts) {
                        if (!open) return;
                        const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
                        lastTs = ts;
                        tick(dt);
                        draw(ts);
                        drawPause();
                        const now = performance.now();
                        if (dirty && now - lastSaveAt > 500) { save(); dirty = false; lastSaveAt = now; }
                        if (now - lastFlushAt > 60000) { lastFlushAt = now; flushSaveToCloud(false, 60000); }
                        if (now - lastUi > 250) { lastUi = now; renderTop(); }
                        raf = requestAnimationFrame(loop);
                     }
                     function stopLoop() { cancelAnimationFrame(raf); raf = 0; lastTs = 0; }
                     document.addEventListener("visibilitychange", () => {
                        if (!open) return;
                        if (document.hidden) {
                           stopLoop(); holding = false;
                           if (dirty) { save(); dirty = false; }
                           // chủ hồ ẩn tab quá lâu => nhường chủ hồ (mô phỏng bị trình duyệt làm chậm sẽ làm khựng cả hồ)
                           if (net && net.host) hiddenT = setTimeout(() => { if (open && document.hidden && net && net.host) { leaveNet(); showOverlay("Bạn đã rời hồ vì chuyển sang tab khác (chủ hồ phải giữ màn hình mở). Bấm Thử lại để vào lại hồ.", true); } }, FM_HIDDEN_MS);
                        } else {
                           clearTimeout(hiddenT);
                           if (net && !net.host) net.lastRx = performance.now();
                           if (!raf) raf = requestAnimationFrame(loop);
                           if (!net && !joining && $("fmOv").style.display === "none") joinLoop();
                        }
                     });

                     // ---------- Điều khiển ----------
                     function setup() {
                        if (cv) return;
                        cv = $("fmCv"); ctx = cv.getContext("2d");
                        const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * WW, y: ((e.clientY - r.top) / r.height) * WW }; };
                        cv.addEventListener("pointerdown", (e) => {
                           e.preventDefault();
                           try { cv.setPointerCapture(e.pointerId); } catch (_) {}
                           lastInteract = performance.now();
                           const p = pos(e);
                           for (let i = 0; i < FM_MAX; i++) { // chạm vào chỗ trống => đổi chỗ ngồi
                              if (!seatInfo(i) && connected() && Math.hypot(p.x - SEAT[i].cx, p.y - SEAT[i].cy) < 95) { toHost({ t: "sit", s: i }); if (!net.host) { say("Đang đổi chỗ...", 1200); } return; }
                           }
                           aim.x = p.x; aim.y = p.y;
                           const f = fishList().find((q) => !q.dying && Math.hypot(q.x - p.x, q.y - p.y) < q.r * 1.3);
                           if (f && auto) { lock = f; holding = false; return; }
                           holding = true;
                        });
                        cv.addEventListener("pointermove", (e) => { if (!holding) return; const p = pos(e); aim.x = p.x; aim.y = p.y; lastInteract = performance.now(); });
                        const up = () => { holding = false; };
                        cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up); cv.addEventListener("pointerleave", up);
                        cv.addEventListener("contextmenu", (e) => e.preventDefault());
                        if (window.ResizeObserver) new ResizeObserver(resize).observe($("fmStage"));
                        window.addEventListener("resize", resize);
                     }
                     window.fshmOpen = function () {
                        if (!currentUser || !db || !window.FB) { alert("Vui lòng đăng nhập để chơi Bắn Cá nhiều người!"); return; }
                        if (mpNet.cellular()) { alert(mpNet.msg); return; }
                        if (open) return;
                        $("mgLauncher").style.display = "none";
                        card.style.display = "flex";
                        card.classList.add("fm-full");
                        document.body.style.overflow = "hidden";
                        setup();
                        nets = []; floats = []; coins = []; lock = null; roster = Array(FM_MAX).fill(null); mySeat = -1; lastSnap = null; lastSeq = -1; GF = new Map(); GB = new Map();
                        auto = false; holding = false; cd = 0; lastShotAt = 0; lastInteract = performance.now(); lost = false; pauseLeft = 0;
                        uEma = bet * 3; hEma = 0.75; lastFlushAt = performance.now(); open = true;
                        hideOverlay(); renderControls(); renderTop();
                        requestAnimationFrame(() => {
                           resize();
                           stopLoop(); raf = requestAnimationFrame(loop);
                           say("Đang vào hồ chung...", 60000);
                           joinLoop();
                        });
                        window.scrollTo({ top: 0, behavior: "smooth" });
                     };
                     window.fshmClose = function () {
                        open = false; holding = false; auto = false;
                        clearTimeout(hiddenT);
                        stopLoop();
                        leaveNet();
                        card.classList.remove("fm-full");
                        card.style.display = "none";
                        document.body.style.overflow = "";
                        $("mgLauncher").style.display = "block";
                        if (dirty) { save(); dirty = false; }
                        if (typeof flushSaveToCloud === "function") flushSaveToCloud(true, 0);
                        renderStats();
                     };
                  })();
               })();

               // =====================================================
               // ===== 🐍 RẮN SĂN MỒI (1 người hoặc 2-6 người; ăn nông sản +1, sao +3, bom -2, giày +tốc độ; 5 điểm = 1 🪙; tối đa 1000 🪙/ngày) =====
               // Mạng: WebRTC P2P (chủ phòng chạy ván), dùng chung collection "bm_rooms" với trường game:"sn".
               (function () {
                  // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
                  const SN_TIME = 80; // Thời gian mỗi màn (giây)
                  const SN_BASE_SPEED = 4.5; // Tốc độ gốc (ô / giây)
                  const SN_SHOE_MAX = 5; // Giày: tăng tối đa bấy nhiêu cấp tốc độ (+1 ô/giây mỗi đôi)
                  const SN_SLOW_SPEED = 2.5; // Tốc độ bò chậm sau khi bị tan xác
                  const SN_SLOW_SEC = 5; // Thời gian bò chậm sau khi hồi sinh (giây)
                  const SN_INV_SEC = 2; // Thời gian bất tử sau khi hồi sinh (giây)
                  const SN_START_LEN = 4; // Số đốt rắn lúc đầu
                  const SN_SEG_GAP = 0.6; // Khoảng cách giữa các đốt (ô)
                  const SN_TURN_RADIUS = 0.8; // Bán kính cua tối thiểu (ô): càng nhỏ rắn càng uốn gắt
                  const SN_HIT_R = 0.75; // Khoảng cách đầu rắn chạm thân rắn khác thì tan xác
                  const SN_PICK_R = 1.25; // Khoảng cách đầu rắn ăn được vật phẩm / dính bom (to hơn = dễ ăn trúng hơn)
                  const SN_ITEM_SIZE = 1.35; // Kích thước hình mồi/bom/sao/giày khi vẽ (tính theo ô)
                  const SN_VIEW = 11; // Số ô nhìn thấy theo cạnh NGẮN của màn hình (nhỏ hơn = zoom gần hơn)
                  const SN_RESPAWN_LEN = 3; // Số đốt rắn "cụt ngủn" sau khi hồi sinh
                  const SN_PTS_PER_GOLD = 8; // Cứ bấy nhiêu điểm = 1 VÀNG
                  // SN_DAILY_GOLD_CAP: trần/ngày giờ tính động bằng mgGameCap() (khối CÂN BẰNG THƯỞNG MINIGAME), thưởng nhân theo mgUnit()
                  const SN_VEG_BASE = 12; // Số nông sản tối thiểu trên sân (cộng thêm 3 x số người)
                  const SN_BOMB_BASE = 4; // Số bom tối thiểu trên sân (cộng thêm 1 x số người)
                  const SN_TURN = []; // Thêm máy chủ TURN nếu có: [{urls:"turn:...",username:"..",credential:".."}]
                  const SN_ROOM_LIMIT = 2; // Mỗi người tạo tối đa bấy nhiêu phòng...
                  const SN_ROOM_WINDOW_SEC = 90; // ...trong khoảng thời gian này (giây)
                  const SN_NEW_BADGE = true; // true = hiện nhãn MỚI! nhấp nháy ở sảnh
                  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                  const PI = Math.PI, TAU = Math.PI * 2;
                  const COL = ["#e53935", "#1e88e5", "#f9a825", "#8e24aa", "#fb8c00", "#00897b"];
                  const DOT = ["🔴", "🔵", "🟡", "🟣", "🟠", "🟢"];
                  const VEG = ["🥕", "🌽", "🍅", "🍎", "🍆", "🥦", "🍉", "🍓", "🥔", "🍇"];
                  const ANCH = [[0.25, 0.25, 0], [0.75, 0.75, PI], [0.75, 0.25, PI / 2], [0.25, 0.75, -PI / 2], [0.5, 0.12, 0], [0.5, 0.88, PI]];
                  const ICE = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" }].concat(SN_TURN) };
                  const $ = (id) => document.getElementById(id);
                  const R2 = (x) => Math.round(x * 100) / 100;
                  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
                  const rnd = (a) => a[Math.floor(Math.random() * a.length)];
                  let G = null, net = null, V = null, meta = [], me = 0, playing = false, raf = 0, credited = false, ended = false, hudN = 0, lastSnap = 0;
                  let lastDeaths = 0, keysDown = {}, myTa = null, cam = null, hs = { x: 0, y: 0 }, camK = 1, needSend = false, lastSent = 0, lastFrame = 0, SMP = {};
                  const angDiff = (a, b) => { let d = (a - b) % TAU; if (d > PI) d -= TAU; if (d < -PI) d += TAU; return d; };

                  // ---------- GIAO DIỆN ----------
                  const st = document.createElement("style");
                  st.textContent = `#mg_sn.sn-full{position:fixed;inset:0;z-index:2147483000;margin:0;border-radius:0;overflow-y:auto;background:#fff;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px calc(env(safe-area-inset-bottom,0px) + 10px)}
.sn-hud{position:absolute;left:8px;right:56px;top:calc(env(safe-area-inset-top,0px) + 8px);display:flex;gap:5px;flex-wrap:wrap;font-size:13px;font-weight:700;align-items:center;pointer-events:none}
.sn-hud span{background:rgba(255,255,255,.88);border:1px solid var(--line);border-radius:8px;padding:2px 7px}
#snPlay{position:fixed;inset:0;z-index:5;background:#e4efd2;touch-action:none;user-select:none;-webkit-user-select:none}
#snCv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.sn-x{position:absolute;right:8px;top:calc(env(safe-area-inset-top,0px) + 6px);width:38px;height:38px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:18px;z-index:6}
.sn-ban{position:absolute;left:0;right:0;top:22%;text-align:center;font:700 19px var(--display);color:#fff;text-shadow:0 2px 6px #000;pointer-events:none;padding:0 12px}
.sn-btns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:10px 0}
.sn-btns input{padding:9px;border:1px solid var(--line);border-radius:10px;width:110px;text-transform:uppercase;text-align:center}
.sn-code{font:800 34px var(--display);letter-spacing:6px;text-align:center}
.sn-tb{width:100%;border-collapse:collapse;font-size:13px;margin-top:6px}.sn-tb td,.sn-tb th{padding:4px;border-bottom:1px solid var(--line);text-align:left}
.sn-new{position:absolute;top:-6px;right:0;background:#e53935;color:#fff;font:800 10px var(--display);padding:2px 6px;border-radius:8px;box-shadow:0 0 0 2px #fff;animation:snBlink .8s infinite;pointer-events:none}
@keyframes snBlink{0%,100%{opacity:1;transform:scale(1) rotate(-8deg)}50%{opacity:.25;transform:scale(1.15) rotate(-8deg)}}`;
                  document.head.appendChild(st);
                  const card = document.createElement("div");
                  card.className = "card";
                  card.id = "mg_sn";
                  card.style.display = "none";
                  card.innerHTML = `<div class="row-between"><button class="ghost" onclick="snClose()" style="padding:4px 10px">&#8592; Quay lại</button><b style="font-family:var(--display)">🐍 Rắn Săn Mồi</b></div>
               <div id="snLobby"></div>
               <div id="snPlay" style="display:none"><canvas id="snCv"></canvas><div class="sn-hud" id="snHud"></div><div class="sn-ban" id="snBan"></div><button class="sn-x" id="snX">X</button></div>
               <div class="mem-result" id="snRes" style="display:none"></div>`;
                  $("panel-minigame").appendChild(card);

                  const btn = document.createElement("button");
                  btn.className = "mg-app";
                  btn.style.position = "relative";
                  const seen = (() => { try { return localStorage.getItem("sn_new_seen") === "1"; } catch (e) { return false; } })();
                  const showNew = SN_NEW_BADGE && !seen;
                  btn.onclick = () => {
                     const b = btn.querySelector(".sn-new");
                     if (b) b.remove();
                     try { localStorage.setItem("sn_new_seen", "1"); } catch (e) {}
                     window.snOpen();
                  };
                  btn.innerHTML = '<span class="mg-ico">🐍</span><span class="mg-name">Rắn Săn Mồi</span>' + (showNew ? '<span class="sn-new">MỚI!</span>' : "");
                  const apps = document.querySelector("#mgLauncher .mg-apps");
                  apps.insertBefore(btn, apps.firstElementChild);

                  const lob = (h) => ($("snLobby").innerHTML = h);
                  const uid = () => (currentUser ? currentUser.uid : "solo");
                  const myName = () => (currentUser && (currentUser.displayName || currentUser.email)) || "Nông dân";
                  const shortN = (s) => { s = String(s || "Nông dân"); return s.length > 9 ? s.slice(0, 9) + "..." : s; };
                  function showLobbyUI() {
                     $("snLobby").style.display = "block";
                     $("snPlay").style.display = "none";
                     $("snRes").style.display = "none";
                  }
                  function home(note) {
                     showLobbyUI();
                     lob(`${note ? `<div style="text-align:center;color:#c62828;margin:8px 0">${note}</div>` : ""}
               <div style="text-align:center;font-size:13px;margin:10px 0;line-height:1.6"><b>Chạm / kéo ngón tay</b> lên màn hình, rắn sẽ bẻ hướng bò về phía ngón tay. Ăn nông sản <b>🥕 +1</b>, ngôi sao <b>🌟 +3</b>, tránh bom <b>💣 -2</b>, nhặt giày <b>👟</b> để chạy nhanh hơn (tối đa +${SN_SHOE_MAX}).<br>Mỗi màn ${Math.round(SN_TIME / 60)} phút, cứ <b>${SN_PTS_PER_GOLD} điểm = 1 🪙</b>.<br>Chế độ 2-6 người: đâm vào rắn khác là <b>tan xác</b> (xác hóa thành nông sản), bạn hồi sinh với rắn cụt ngủn và bò chậm ${SN_SLOW_SEC}s.</div>
               ${coopDailyLine(mgDailyInfoKey("sn"))}
               <div data-mpbanner style="display:none;text-align:center;background:#fff3e0;color:#e65100;border:1px solid #ffb74d;border-radius:10px;padding:8px 10px;margin:8px 0;font-weight:700;font-size:13px">📶 Bạn đang dùng mạng 3G/4G/5G - chế độ nhiều người chỉ chơi được bằng Wi-Fi. Bạn vẫn có thể chơi 1 người.</div>
               <div class="sn-btns"><button class="primary" data-mp onclick="snCreate()">🏠 Tạo phòng (2-6 người)</button></div>
               <div class="sn-btns"><input id="snCode" data-mp maxlength="4" inputmode="numeric" placeholder="MÃ PHÒNG"><button class="primary" data-mp onclick="snJoin()">🚪 Vào phòng</button></div>
               <div class="sn-btns"><button class="primary" onclick="snSolo()">🎮 Chơi 1 mình (có thưởng 🪙)</button></div>`);
                     mpNet.sync(card);
                  }
                  window.snOpen = function () {
                     $("mgLauncher").style.display = "none";
                     card.style.display = "block";
                     card.classList.add("sn-full");
                     document.body.style.overflow = "hidden";
                     home();
                     card.scrollTop = 0;
                  };
                  window.snClose = function () {
                     snLeave();
                     card.classList.remove("sn-full");
                     document.body.style.overflow = "";
                     if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
                     card.style.display = "none";
                     $("mgLauncher").style.display = "block";
                  };
                  function snLeave() {
                     playing = false;
                     cancelAnimationFrame(raf);
                     if (G) { clearInterval(G.i1); clearInterval(G.i2); }
                     if (net) {
                        try { net.unsub && net.unsub(); } catch (e) {}
                        try {
                           if (net.solo) { /* không có phòng */ }
                           else if (net.host) {
                              Object.keys(net.peers).forEach((u) => { try { net.peers[u].pc.close(); } catch (e) {} window.FB.deleteDoc(window.FB.doc(db, "bm_rooms", net.code, "sig", u)).catch(() => {}); });
                              window.FB.deleteDoc(window.FB.doc(db, "bm_rooms", net.code)).catch(() => {});
                           } else {
                              net.pc.close();
                              window.FB.deleteDoc(window.FB.doc(db, "bm_rooms", net.code, "sig", uid())).catch(() => {});
                           }
                        } catch (e) {}
                     }
                     net = null; G = null; V = null; keysDown = {}; myTa = null; SMP = {};
                  }
                  window.snLeave = function () { snLeave(); home(); };
                  mpNet.watch((cell) => { if (card.style.display === "none") return; if (cell && net && !net.solo) { snLeave(); home(mpNet.kick); } else mpNet.sync(card); });

                  // ---------- MẠNG ----------
                  const ready = () => {
                     if (mpNet.cellular()) { home(mpNet.msg); return false; }
                     if (!currentUser || !db || !window.FB) { alert("Vui lòng đăng nhập để chơi nhiều người!"); return false; }
                     return true;
                  };
                  function waitIce(pc) {
                     return new Promise((r) => {
                        if (pc.iceGatheringState === "complete") return r();
                        const f = () => { if (pc.iceGatheringState === "complete") { pc.removeEventListener("icegatheringstatechange", f); r(); } };
                        pc.addEventListener("icegatheringstatechange", f);
                        setTimeout(r, 4000);
                     });
                  }
                  const openPeers = () => Object.keys(net.peers).filter((u) => net.peers[u].ch && net.peers[u].ch.readyState === "open");
                  function bcast(o) {
                     const s = JSON.stringify(o);
                     const fast = !!o && o.t === "s" && !o.pz && s.length < 12000;
                     openPeers().forEach((u) => {
                        const P = net.peers[u];
                        try {
                           const useFast = fast && P.chS && P.chS.readyState === "open";
                           if (useFast && P.chS.bufferedAmount > 32768) return;
                           (useFast ? P.chS : P.ch).send(s);
                        } catch (e) {}
                     });
                  }
                  function lobbyList() {
                     return [{ n: myName(), i: 0 }].concat(openPeers().map((u, i) => ({ n: net.peers[u].n, i: i + 1 })));
                  }
                  function renderLobby(list, isHost) {
                     lob(`<div style="text-align:center;font-size:12px;color:#c62828">Chủ phòng hãy giữ màn hình game luôn mở nhé!</div><br/><div style="text-align:center;font-size:12px;color:var(--muted);margin-top:8px">Mã phòng (gửi cho bạn bè)</div><div class="sn-code">${net.code}</div>
               <div style="text-align:center;font-size:15px;margin:8px 0">${list.map((p) => `${DOT[p.i]} ${esc(p.n)}`).join("<br>")}</div>
               <div class="sn-btns">${isHost ? `<button class="primary" onclick="snStart()" ${list.length < 2 ? "disabled" : ""}>▶ Bắt đầu (${list.length}/6)</button>` : `<span>Đang chờ chủ phòng bắt đầu...</span>`}<button class="ghost" onclick="snLeave()">Thoát phòng</button></div>`);
                  }
                  function sendLobby() {
                     const l = lobbyList();
                     bcast({ t: "lobby", pl: l });
                     if (!G) renderLobby(l, true);
                  }
                  window.snCreate = async function () {
                     if (!ready()) return;
                     const t0 = Date.now();
                     let hist = [];
                     try { hist = JSON.parse(localStorage.getItem("sn_room_hist") || "[]"); } catch (e) {}
                     hist = hist.filter((t) => t0 - t < SN_ROOM_WINDOW_SEC * 1000);
                     if (hist.length >= SN_ROOM_LIMIT) {
                        const wait = Math.ceil((SN_ROOM_WINDOW_SEC * 1000 - (t0 - hist[0])) / 1000);
                        return home("Bạn tạo phòng quá nhanh, thử lại sau " + wait + " giây.");
                     }
                     hist.push(t0);
                     try { localStorage.setItem("sn_room_hist", JSON.stringify(hist)); } catch (e) {}
                     let code = "";
                     for (let i = 0; i < 4; i++) code += "0123456789"[Math.floor(Math.random() * 10)];
                     try {
                        await window.FB.setDoc(window.FB.doc(db, "bm_rooms", code), { host: uid(), name: myName(), game: "sn", status: "open", at: window.FB.serverTimestamp() });
                     } catch (e) { return home("Không tạo được phòng (kiểm tra mạng / quyền Firestore)."); }
                     net = { host: true, code, peers: {} };
                     net.unsub = window.FB.onSnapshot(window.FB.collection(db, "bm_rooms", code, "sig"), (sn) =>
                        sn.docChanges().forEach((c) => {
                           const d = c.doc.data(), u = c.doc.id;
                           if (!d || !d.offer || d.answer || G) return;
                           const old = net.peers[u];
                           if (old && old.ch && old.ch.readyState === "open") return;
                           if (!old && Object.keys(net.peers).length >= 5) return;
                           hostAccept(u, d);
                        }));
                     sendLobby();
                  };
                  async function hostAccept(u, d) {
                     try {
                        if (net.peers[u]) try { net.peers[u].pc.close(); } catch (e) {}
                        const pc = new RTCPeerConnection(ICE), P = (net.peers[u] = { pc, n: d.name || "Nông dân", ch: null });
                        pc.ondatachannel = (e) => {
                           if (e.channel.label === "s") { P.chS = e.channel; return; }
                           const ch = (P.ch = e.channel);
                           ch.onopen = () => sendLobby();
                           ch.onmessage = (m) => onHost(u, JSON.parse(m.data));
                           ch.onclose = () => peerGone(u);
                        };
                        await pc.setRemoteDescription(JSON.parse(d.offer));
                        await pc.setLocalDescription(await pc.createAnswer());
                        await waitIce(pc);
                        await window.FB.setDoc(window.FB.doc(db, "bm_rooms", net.code, "sig", u), { answer: JSON.stringify(pc.localDescription) }, { merge: true });
                     } catch (e) { console.debug("sn accept", e); }
                  }
                  function peerGone(u) {
                     if (!net || !net.peers[u]) return;
                     if (G && !G.over) {
                        const p = G.pl.find((x) => x.u === u);
                        if (p && !p.left) { wreckCells(p); p.seg = []; p.alive = false; p.left = true; say(DOT[p.i] + " " + shortN(p.n) + " đã mất kết nối"); }
                     } else if (!G) { delete net.peers[u]; sendLobby(); }
                  }
                  function onHost(u, m) {
                     if (!G || m.t !== "in") return;
                     const p = G.pl.find((x) => x.u === u);
                     if (p && p.alive && typeof m.ta === "number" && isFinite(m.ta)) p.ta = m.ta;
                  }
                  window.snJoin = async function () {
                     if (!ready()) return;
                     const code = ($("snCode").value || "").trim().toUpperCase();
                     if (code.length < 4) return home("Nhập mã phòng 4 chữ số.");
                     lob('<div style="text-align:center;margin:14px"><i class="fa-solid fa-spinner fa-spin"></i> Đang kết nối...</div>');
                     try {
                        const rs = await window.FB.getDoc(window.FB.doc(db, "bm_rooms", code));
                        if (!rs.exists() || rs.data().status !== "open") return home("Không tìm thấy phòng hoặc phòng đã bắt đầu.");
                        if (rs.data().game !== "sn") return home("Mã phòng này thuộc trò khác, không phải Rắn Săn Mồi.");
                        const pc = new RTCPeerConnection(ICE), ch = pc.createDataChannel("g"), chS = pc.createDataChannel("s", { ordered: false, maxRetransmits: 0 });
                        net = { host: false, code, pc, ch, chS };
                        ch.onmessage = (m) => onGuest(JSON.parse(m.data)); chS.onmessage = (m) => onGuest(JSON.parse(m.data));
                        ch.onclose = () => {
                           if (net && !ended && !credited) {
                              playing = false; cancelAnimationFrame(raf);
                              const mp = V && V.pl[me], sc = mp ? mp[2] : 0;
                              showEnd({ lost: 1, r: V ? [{ u: uid(), n: myName(), i: me, sc, d: mp ? mp[8] : 0, g: Math.floor(sc / SN_PTS_PER_GOLD) }] : [] });
                           }
                        };
                        await pc.setLocalDescription(await pc.createOffer());
                        await waitIce(pc);
                        const ref = window.FB.doc(db, "bm_rooms", code, "sig", uid());
                        await window.FB.setDoc(ref, { offer: JSON.stringify(pc.localDescription), name: myName() });
                        net.unsub = window.FB.onSnapshot(ref, (s) => {
                           const d = s.data();
                           if (d && d.answer && !net.ans) { net.ans = 1; pc.setRemoteDescription(JSON.parse(d.answer)).catch(() => {}); }
                        });
                        setTimeout(() => { if (net && !net.host && ch.readyState !== "open") { snLeave(); home("Không kết nối được tới phòng (mạng có thể chặn P2P). Thử lại nhé."); } }, 15000);
                     } catch (e) { snLeave(); home("Lỗi kết nối phòng."); }
                  };
                  function onGuest(m) {
                     if (m.t === "lobby") renderLobby(m.pl, false);
                     else if (m.t === "start") { meta = m.pl; me = m.you; beginView(); }
                     else if (m.t === "s") { V = m; lastSnap = performance.now(); }
                     else if (m.t === "end") { ended = true; showEnd(m); }
                  }

                  // ---------- LUẬT CHƠI (chạy trên máy chủ phòng; rắn di chuyển tự do theo góc, sân nối vòng 2 mép) ----------
                  const say = (t) => { G.msg = t; G.msgT = G.t; };
                  const wrapN = (v, L) => ((v % L) + L) % L;
                  const tdel = (a, b, L) => { let d = a - b; if (d > L / 2) d -= L; else if (d < -L / 2) d += L; return d; }; // hiệu a-b theo đường ngắn nhất (sân nối vòng)
                  function snakeAt(x, y, a, len) { // đầu ở (x,y) hướng góc a, thân kéo dài ra phía sau
                     const seg = [];
                     for (let j = 0; j < len; j++) seg.push({ x: wrapN(x - Math.cos(a) * SN_SEG_GAP * j, G.W), y: wrapN(y - Math.sin(a) * SN_SEG_GAP * j, G.H) });
                     return seg;
                  }
                  function nearAny(x, y, r, skipBombOnly) { // có rắn/bom nào trong bán kính r quanh (x,y)?
                     for (const p of G.pl) for (const s of p.seg) if (Math.hypot(tdel(s.x, x, G.W), tdel(s.y, y, G.H)) < r) return true;
                     return false;
                  }
                  function mkGame(list, solo) {
                     const n = list.length, W = solo ? 26 : n <= 3 ? 30 : 34, H = W;
                     G = { t: 0, W, H, solo, it: [], over: 0, msg: "", msgT: -9, nx: 0, nb: 0, ns: 8, nh: 10, paused: 0, pl: [] };
                     list.forEach((l, i) => {
                        const a = solo ? [0.5, 0.5, 0] : ANCH[i];
                        G.pl.push({ u: l.u, n: l.n, i, seg: snakeAt(W * a[0], H * a[1], a[2], SN_START_LEN), a: a[2], ta: a[2], sc: 0, shoe: 0, slowT: 0, inv: 1.5, deaths: 0, alive: 1, left: 0, fx: "", fxT: -9 });
                     });
                     for (let i = 0; i < SN_VEG_BASE + 3 * n; i++) spawnItem("v", 0);
                     for (let i = 0; i < SN_BOMB_BASE + n; i++) spawnItem("b", 20);
                  }
                  function spawnItem(k, life) {
                     for (let a = 0; a < 60; a++) {
                        const x = Math.random() * G.W, y = Math.random() * G.H;
                        if (nearAny(x, y, 2) || G.it.some((o) => Math.hypot(tdel(o.x, x, G.W), tdel(o.y, y, G.H)) < 1.6)) continue;
                        G.it.push({ x, y, k, e: k === "v" ? rnd(VEG) : "", exp: life ? G.t + life : 0 });
                        return true;
                     }
                     return false;
                  }
                  function fx(p, t) { p.fx = t; p.fxT = G.t; }
                  function grow(p, n) { const t = p.seg[p.seg.length - 1]; for (let i = 0; i < n; i++) p.seg.push({ x: t.x, y: t.y }); }
                  function eat(p, it) {
                     if (it.k === "v") { p.sc += 1; grow(p, 1); fx(p, "|+1"); }
                     else if (it.k === "s") { p.sc += 3; grow(p, 3); fx(p, "🌟|+3"); }
                     else if (it.k === "b") { p.sc = Math.max(0, p.sc - 2); fx(p, "💣|-2"); }
                     else if (it.k === "h") {
                        if (p.shoe < SN_SHOE_MAX) { p.shoe++; fx(p, "👟|+1"); } else fx(p, "👟|MAX");
                     }
                  }
                  function moveSnake(p, dt) {
                     const sp = p.slowT > G.t ? SN_SLOW_SPEED : SN_BASE_SPEED + p.shoe;
                     const om = Math.max(3, sp / SN_TURN_RADIUS) * dt, d = angDiff(p.ta, p.a); // tốc độ xoay tối đa
                     p.a += Math.abs(d) < om ? d : Math.sign(d) * om;
                     const h = p.seg[0];
                     h.x = wrapN(h.x + Math.cos(p.a) * sp * dt, G.W);
                     h.y = wrapN(h.y + Math.sin(p.a) * sp * dt, G.H);
                     for (let i = 1; i < p.seg.length; i++) { // mỗi đốt bám theo đốt trước, giữ khoảng cách cố định => thân uốn lượn theo đường đi của đầu
                        const a = p.seg[i - 1], b = p.seg[i], dx = tdel(a.x, b.x, G.W), dy = tdel(a.y, b.y, G.H), dd = Math.hypot(dx, dy);
                        if (dd > SN_SEG_GAP) { const k = (dd - SN_SEG_GAP) / dd; b.x = wrapN(b.x + dx * k, G.W); b.y = wrapN(b.y + dy * k, G.H); }
                     }
                     for (let i = G.it.length - 1; i >= 0; i--) {
                        const o = G.it[i];
                        if (Math.hypot(tdel(o.x, h.x, G.W), tdel(o.y, h.y, G.H)) < SN_PICK_R) { G.it.splice(i, 1); eat(p, o); }
                     }
                  }
                  function wreckCells(p) { // xác rắn hóa thành nông sản: mỗi đốt thân 1 món
                     let lx = -99, ly = -99;
                     p.seg.forEach((s) => {
                        if (Math.hypot(tdel(s.x, lx, G.W), tdel(s.y, ly, G.H)) < 0.3) return;
                        lx = s.x; ly = s.y;
                        G.it.push({ x: s.x, y: s.y, k: "v", e: rnd(VEG), exp: 0 });
                     });
                  }
                  function respawn(p) {
                     let best = null;
                     for (let a = 0; a < 80; a++) {
                        const x = Math.random() * G.W, y = Math.random() * G.H, ang = Math.random() * TAU;
                        best = { x, y, ang };
                        if (!nearAny(x, y, 3) && !G.it.some((o) => o.k === "b" && Math.hypot(tdel(o.x, x, G.W), tdel(o.y, y, G.H)) < 2.5)) break;
                     }
                     p.seg = snakeAt(best.x, best.y, best.ang, SN_RESPAWN_LEN);
                     p.a = best.ang; p.ta = best.ang; p.shoe = 0;
                     p.slowT = G.t + SN_SLOW_SEC; p.inv = G.t + SN_INV_SEC;
                  }
                  function wreck(p) {
                     wreckCells(p);
                     p.deaths++;
                     say("💥 " + DOT[p.i] + " " + shortN(p.n) + " bị tan xác!");
                     respawn(p);
                     fx(p, "💥|");
                  }
                  function collide() {
                     if (G.solo) return;
                     const dead = [];
                     G.pl.forEach((p, i) => {
                        if (!p.alive || p.inv > G.t) return;
                        const h = p.seg[0];
                        for (let j = 0; j < G.pl.length; j++) {
                           const q = G.pl[j];
                           if (j === i || !q.alive || q.inv > G.t) continue; // đâm vào chính mình thì bỏ qua
                           if (q.seg.some((s) => Math.hypot(tdel(s.x, h.x, G.W), tdel(s.y, h.y, G.H)) < SN_HIT_R)) { dead.push(p); break; }
                        }
                     });
                     dead.forEach(wreck);
                  }
                  function tick(now) {
                     const g = G;
                     if (!g || g.over) return;
                     if (g.paused) { g.last = now; return; }
                     const dt = Math.min(0.1, (now - (g.last || now)) / 1000);
                     g.last = now; g.t += dt;
                     g.pl.forEach((p) => { if (p.alive) moveSnake(p, dt); });
                     collide();
                     if (g.t >= g.nx) {
                        g.nx = g.t + 0.25;
                        const cnt = { v: 0, s: 0, b: 0, h: 0 };
                        g.it = g.it.filter((o) => !(o.exp && o.exp < g.t));
                        g.it.forEach((o) => cnt[o.k]++);
                        const n = g.pl.length, half = Math.max(1, Math.ceil(n / 2));
                        if (cnt.v < SN_VEG_BASE + 3 * n) spawnItem("v", 0);
                        if (cnt.b < SN_BOMB_BASE + n && g.t >= g.nb) { spawnItem("b", 20); g.nb = g.t + 3; }
                        if (cnt.s < half && g.t >= g.ns) { spawnItem("s", 10); g.ns = g.t + 6 + Math.random() * 6; }
                        if (cnt.h < half && g.t >= g.nh) { spawnItem("h", 14); g.nh = g.t + 7 + Math.random() * 6; }
                     }
                     if (g.t >= SN_TIME) finish();
                  }
                  function snap() {
                     const g = G;
                     return { t: "s", tm: R2(g.t), W: g.W, H: g.H,
                        pl: g.pl.map((p) => { const f = []; p.seg.forEach((s) => f.push(Math.round(s.x * 20), Math.round(s.y * 20))); return [f, R2(p.a), p.sc, p.alive ? 1 : 0, p.inv > g.t ? 1 : 0, p.slowT > g.t ? 1 : 0, p.shoe, g.t - p.fxT < 0.9 ? p.fx : "", p.deaths]; }),
                        it: g.it.map((o) => [Math.round(o.x * 20), Math.round(o.y * 20), o.k, o.e]), ms: g.msg, mt: R2(g.msgT) };
                  }
                  function finish() {
                     const g = G;
                     g.over = 1; clearInterval(g.i1); clearInterval(g.i2);
                     const r = g.pl.map((p) => ({ u: p.u, n: p.n, i: p.i, sc: p.sc, d: p.deaths, g: Math.floor(p.sc / SN_PTS_PER_GOLD) }));
                     const m = { t: "end", r, solo: g.solo };
                     if (net && net.host) bcast(m);
                     ended = true;
                     showEnd(m);
                  }

                  // ---------- BẮT ĐẦU / HIỂN THỊ ----------
                  window.snSolo = function () {
                     snLeave();
                     net = { host: true, solo: 1, peers: {}, code: "-" };
                     startGame([{ u: uid(), n: myName() }], true);
                  };
                  window.snStart = function () {
                     if (!net || !net.host) return;
                     const ps = openPeers();
                     if (!ps.length) return;
                     const list = [{ u: uid(), n: myName() }].concat(ps.map((u) => ({ u, n: net.peers[u].n })));
                     window.FB.setDoc(window.FB.doc(db, "bm_rooms", net.code), { status: "playing" }, { merge: true }).catch(() => {});
                     startGame(list, false);
                  };
                  function startGame(list, solo) {
                     mkGame(list, solo);
                     meta = G.pl.map((p) => ({ n: p.n, i: p.i }));
                     me = 0;
                     if (!solo) list.forEach((l, i) => { if (i > 0) { try { net.peers[l.u].ch.send(JSON.stringify({ t: "start", you: i, pl: meta })); } catch (e) {} } });
                     beginView();
                     G.last = performance.now();
                     G.i1 = setInterval(() => tick(performance.now()), 33);
                     G.i2 = setInterval(() => { if (!G || G.over) return; bcast(snap()); }, 50);
                  }
                  function beginView() {
                     credited = false; ended = false; playing = true; V = null; myTa = null; lastDeaths = 0; needSend = false; SMP = {}; keysDown = {}; lastFrame = 0; cam = null; window.__snSnd = null; window.SFX&&SFX("start");
                     try { navigator.wakeLock && navigator.wakeLock.request("screen"); } catch (e) {}
                     $("snLobby").style.display = "none";
                     $("snRes").style.display = "none";
                     $("snPlay").style.display = "block";
                     cancelAnimationFrame(raf);
                     loop();
                  }
                  // Lái: myTa = góc rắn "muốn" quay tới. Chạm/kéo ngón tay => myTa = hướng từ đầu rắn tới ngón tay.
                  function setTa(a) {
                     if (!playing || myTa === null) return;
                     myTa = a;
                     if (net && net.host) { const p = G && G.pl[0]; if (p) p.ta = myTa; }
                     else needSend = true;
                  }
                  $("snX").onclick = () => { if (confirm("Thoát ván chơi? Ván này sẽ không được tính vàng.")) window.snLeave(); };
                  const cvEl = $("snCv");
                  let tId = null;
                  const aim = (e) => {
                     const r = cvEl.getBoundingClientRect(), k = cvEl.width / (r.width || 1);
                     const dx = (e.clientX - r.left) * k - hs.x, dy = (e.clientY - r.top) * k - hs.y;
                     if (Math.hypot(dx, dy) < camK * 0.5) return; // quá sát đầu rắn thì bỏ qua
                     setTa(Math.atan2(dy, dx));
                  };
                  cvEl.onpointerdown = (e) => { e.preventDefault(); tId = e.pointerId; try { cvEl.setPointerCapture(e.pointerId); } catch (err) {} aim(e); };
                  cvEl.onpointermove = (e) => { if (e.pointerId === tId || e.pointerType === "mouse") { e.preventDefault(); aim(e); } };
                  const tEnd = (e) => { if (e.pointerId === tId) tId = null; };
                  cvEl.onpointerup = tEnd; cvEl.onpointercancel = tEnd; cvEl.onlostpointercapture = tEnd;
                  cvEl.oncontextmenu = (e) => e.preventDefault();
                  window.addEventListener("keydown", (e) => {
                     if (!playing || card.style.display === "none") return;
                     const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
                     if (["ArrowLeft", "ArrowRight", "a", "d"].includes(k)) { e.preventDefault(); keysDown[k] = 1; }
                  });
                  window.addEventListener("keyup", (e) => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; delete keysDown[k]; });
                  document.addEventListener("visibilitychange", () => {
                     if (!G || !net || !net.host || G.over) return;
                     if (document.hidden) { G.paused = 1; bcast(Object.assign({}, snap(), { pz: 1 })); }
                     else { G.paused = 0; G.last = performance.now(); }
                  });
                  function loop() {
                     if (!playing) return;
                     raf = requestAnimationFrame(loop);
                     const now = performance.now(), fdt = lastFrame ? Math.min(0.1, (now - lastFrame) / 1000) : 0;
                     lastFrame = now;
                     if (net && net.host && G) V = snap();
                      if (V && V.pl[me]) { var _p = V.pl[me], _s = window.__snSnd; if (_s) { if (_p[8] > _s.d) window.SFX&&SFX("die"); else if (_p[2] > _s.sc) window.SFX&&SFX(_p[2] - _s.sc >= 3 ? "star" : "eat"); else if (_p[2] < _s.sc) window.SFX&&SFX("bomb"); } window.__snSnd = { sc: _p[2], d: _p[8] }; }
                     if (V && V.pl[me]) {
                        if (myTa === null || V.pl[me][8] !== lastDeaths) { // vào ván / vừa hồi sinh: đặt lại góc lái theo hướng rắn
                           myTa = V.pl[me][1]; lastDeaths = V.pl[me][8];
                        }
                        if (keysDown.ArrowLeft || keysDown.a) setTa(myTa - 4 * fdt);
                        if (keysDown.ArrowRight || keysDown.d) setTa(myTa + 4 * fdt);
                     }
                     if (net && !net.host && needSend && now - lastSent >= 40 && net.ch && net.ch.readyState === "open") {
                        needSend = false; lastSent = now;
                        net.ch.send(JSON.stringify({ t: "in", ta: R2(myTa) }));
                     }
                     if (V) { draw(); if (hudN++ % 6 === 0) hud(); }
                  }
                  function hud() {
                     const m = Math.max(0, SN_TIME - V.tm), solo = net && net.solo, mine = V.pl[me];
                     $("snHud").innerHTML = `<span>⏱ ${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, "0")}</span>` +
                        V.pl.map((p, i) => `<span style="${i === me ? "border-color:#2b8a3e" : ""}">${DOT[i]} ${solo ? "" : esc(shortN(meta[i].n)) + " "}<b>${p[2]}</b>${p[6] ? " 👟" + p[6] : ""}${p[5] ? " 🐌" : ""}</span>`).join("") +
                        (mine ? `<span>🪙 +${Math.floor(mine[2] / SN_PTS_PER_GOLD)}</span>` : "");
                     const stale = net && !net.host && performance.now() - lastSnap > 1500;
                     $("snBan").textContent = stale ? "Chủ phòng tạm rời game, đang chờ..." : V.tm - V.mt < 3.5 ? V.ms : mine && mine[5] && V.tm > 3 ? "🐌 Đang bò chậm..." : V.tm < 4 ? "👆 Chạm / kéo ngón tay để dẫn rắn đi" : "";
                  }
                  function pts(i, p) { // toạ độ các đốt (đơn vị ô); khách thì làm mượt giữa 2 gói tin
                     const raw = p[0];
                     if (net && net.host) return Float32Array.from(raw, (v) => v / 20);
                     let s = SMP[i];
                     if (!s || s.length !== raw.length) return (SMP[i] = Float32Array.from(raw, (v) => v / 20));
                     for (let j = 0; j < raw.length; j++) { const t = raw[j] / 20, d = t - s[j]; s[j] = Math.abs(d) > 1.5 ? t : s[j] + d * 0.5; }
                     return s;
                  }
                  function draw() {
                     const W = V.W, H = V.H, cv = cvEl, dpr = Math.min(2, window.devicePixelRatio || 1), cw = Math.round((cv.clientWidth || 320) * dpr), ch = Math.round((cv.clientHeight || 480) * dpr);
                     if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
                     const T = Math.min(cw, ch) / SN_VIEW; camK = T;
                     const c = cv.getContext("2d"), now = performance.now(), mp = V.pl[me];
                     const P = V.pl.map((p, i) => (p[3] && p[0].length ? pts(i, p) : null));
                     const mh = P[me];
                     if (mh) { if (!cam) cam = { x: mh[0], y: mh[1] }; else { cam.x = wrapN(cam.x + tdel(mh[0], cam.x, W) * 0.3, W); cam.y = wrapN(cam.y + tdel(mh[1], cam.y, H) * 0.3, H); } }
                     else if (!cam) cam = { x: W / 2, y: H / 2 };
                     const ox = cw / 2, oy = ch / 2;
                     const SX = (x) => ox + tdel(x, cam.x, W) * T, SY = (y) => oy + tdel(y, cam.y, H) * T;
                     c.setTransform(1, 0, 0, 1, 0, 0);
                     c.clearRect(0, 0, cw, ch);
                     c.textAlign = "center"; c.textBaseline = "middle";
                     const E = (e, x, y, sz) => { const px = SX(x), py = SY(y); if (px < -T * 2 || py < -T * 2 || px > cw + T * 2 || py > ch + T * 2) return; const sp = window.__emoSprite(e, sz * T); c.drawImage(sp, px - sp.width / 2, py + T * 0.04 - sp.height / 2); };
                     // nền ô caro (nối vòng)
                     const hx0 = Math.ceil(ox / T) + 1, hy0 = Math.ceil(oy / T) + 1, bx = Math.floor(cam.x), by = Math.floor(cam.y);
                     for (let gy = by - hy0; gy <= by + hy0; gy++) for (let gx = bx - hx0; gx <= bx + hx0; gx++) {
                        c.fillStyle = (wrapN(gx, W) + wrapN(gy, H)) % 2 ? "#f1f8e9" : "#e4efd2";
                        c.fillRect(ox + (gx - cam.x) * T, oy + (gy - cam.y) * T, T + 1, T + 1);
                     }
                     V.it.forEach((o) => {
                        const x = o[0] / 20, y = o[1] / 20, S = SN_ITEM_SIZE;
                        if (o[2] === "v") E(o[3], x, y, S);
                        else if (o[2] === "s") E("🌟", x, y, S * 1.2 + 0.1 * Math.sin(now / 150));
                        else if (o[2] === "b") E("💣", x, y, S * 1.1 + 0.06 * Math.sin(now / 100));
                        else E("👟", x, y, S);
                     });
                     V.pl.forEach((p, i) => {
                        const Q = P[i];
                        if (!Q) return;
                        const n = Q.length / 2;
                        c.globalAlpha = p[4] ? (Math.floor(now / 120) % 2 ? 0.35 : 0.8) : 1;
                        for (let k = n - 1; k >= 1; k--) {
                           const px = SX(Q[k * 2]), py = SY(Q[k * 2 + 1]);
                           c.fillStyle = COL[i]; c.beginPath(); c.arc(px, py, T * 0.4, 0, 7); c.fill();
                           if (k % 2 === 0) { c.fillStyle = "rgba(255,255,255,.22)"; c.beginPath(); c.arc(px, py, T * 0.22, 0, 7); c.fill(); }
                        }
                        const cx = SX(Q[0]), cy = SY(Q[1]), ca = Math.cos(p[1]), sa = Math.sin(p[1]);
                        if (i === me) { hs.x = cx; hs.y = cy; }
                        c.fillStyle = "rgba(0,0,0,.28)"; c.beginPath(); c.arc(cx, cy, T * 0.52, 0, 7); c.fill();
                        c.fillStyle = COL[i]; c.beginPath(); c.arc(cx, cy, T * 0.46, 0, 7); c.fill();
                        for (const sgn of [-1, 1]) {
                           const ex = cx + ca * T * 0.16 - sa * sgn * T * 0.2, ey = cy + sa * T * 0.16 + ca * sgn * T * 0.2;
                           c.fillStyle = "#fff"; c.beginPath(); c.arc(ex, ey, T * 0.14, 0, 7); c.fill();
                           c.fillStyle = "#000"; c.beginPath(); c.arc(ex + ca * T * 0.05, ey + sa * T * 0.05, T * 0.07, 0, 7); c.fill();
                        }
                        c.globalAlpha = 1;
                        if (p[5]) E("🐌", Q[0], Q[1] - 0.5, 0.7);
                        if (i === me) E("🔻", Q[0], Q[1] - (p[5] ? 1.1 : 0.65), 0.5);
                        if (!(net && net.solo)) {
                           c.font = `bold ${Math.max(10, T * 0.45)}px sans-serif`; c.lineWidth = 3; c.strokeStyle = "#fff"; c.fillStyle = "#222";
                           c.strokeText(shortN(meta[i].n), cx, cy + T * 0.95); c.fillText(shortN(meta[i].n), cx, cy + T * 0.95);
                        }
                        if (p[7]) { // chữ nổi: emoji vẽ bằng sprite (font emoji), phần số vẽ bằng chữ thường
                           const [ic, tx] = p[7].split("|"), fy = cy - T * 1.1, fs = Math.max(14, T * 0.6);
                           c.font = `800 ${fs}px sans-serif`; c.lineWidth = 3; c.strokeStyle = "#fff";
                           c.fillStyle = tx.indexOf("-") >= 0 || ic === "💥" ? "#c62828" : "#2b8a3e";
                           const tw = tx ? c.measureText(tx).width : 0, iw = ic ? fs * 1.1 : 0, x0 = cx - (tw + iw) / 2;
                           if (ic) { const sp = window.__emoSprite(ic, fs * 1.05); c.drawImage(sp, x0 + iw / 2 - sp.width / 2, fy - sp.height / 2); }
                           if (tx) { c.textAlign = "left"; c.strokeText(tx, x0 + iw, fy); c.fillText(tx, x0 + iw, fy); c.textAlign = "center"; }
                        }
                     });
                     // mũi tên chỉ hướng rắn đang muốn rẽ tới (giúp biết rắn đang bẻ về đâu)
                     if (mh && myTa !== null) {
                        const L = T * 1.5;
                        c.strokeStyle = "rgba(43,138,62,.55)"; c.lineWidth = Math.max(3, T * 0.1); c.setLineDash([T * 0.25, T * 0.2]);
                        c.beginPath(); c.moveTo(hs.x, hs.y); c.lineTo(hs.x + Math.cos(myTa) * L, hs.y + Math.sin(myTa) * L); c.stroke(); c.setLineDash([]);
                     }
                  }
                  function showEnd(m) { window.SFX&&SFX("fanfare");
                     playing = false;
                     cancelAnimationFrame(raf);
                     $("snPlay").style.display = "none";
                     $("snLobby").style.display = "none";
                     let extra = "";
                     const mine = (m.r || []).find((r) => r.u === uid());
                     if (mine && !credited) {
                        credited = true;
                        if (mine.g > 0) {
                           const gr = mgGrantScaled("sn", mine.g * mgUnit(), mgGameCap());
                           extra = coopRewardNote(gr);
                           renderStats();
                           save();
                           if (gr.given > 0) {
                              showFloatingEffect("+" + gr.given + " 🪙 Vàng", "#fb8c00");
                              if (typeof flushSaveToCloud === "function") flushSaveToCloud(true, 0);
                           }
                        } else extra = ` Cần tối thiểu ${SN_PTS_PER_GOLD} điểm để đổi 1 🪙.`;
                     }
                     const rows = (m.r || []).slice().sort((a, b) => b.sc - a.sc);
                     const body = rows.map((r, k) => `<tr><td>${rows.length > 1 && k === 0 ? "🏆" : k + 1}</td><td>${DOT[r.i] || ""} ${esc(shortN(r.n))}</td><td>${r.sc}</td><td>${r.d}</td><td>${r.g ? r.g + " 🪙" : "-"}</td></tr>`).join("");
                     const head = m.lost ? "\u26A0\uFE0F Mất kết nối với chủ phòng." + extra : "🏁 Hết giờ!" + extra;
                     const res = $("snRes");
                     res.innerHTML = `<div style="font-size:16px;font-weight:700">${head}</div>` + (body ? `<table class="sn-tb"><tr><th>Hạng</th><th>Người chơi</th><th>Điểm</th><th>Tan xác</th><th>Vàng</th></tr>${body}</table>` : "") +
                        `<div style="margin-top:10px"><button class="primary" onclick="snLeave()">Về sảnh</button></div>`;
                     res.style.display = "block";
                  }
               })();

               // =====================================================
               // ===== 🍳 BẾP NÔNG TRẠI (kiểu Overcooked; chơi 1 người hoặc 👥 nhóm 2-4 người cùng 1 bếp; tối đa 1000 🪙/ngày) =====
               // Cách chơi: chạm vào bàn bếp -> đầu bếp tự chạy tới và làm. Chạm sàn -> đầu bếp đi tới đó.
               // Chơi nhóm: chủ phòng tạo phòng (mã 4 số), bạn bè nhập mã để vào. Chủ phòng chạy toàn bộ ván, người vào phòng chỉ gửi thao tác chạm (giống Máy Kéo / Bomberman).
               // Nhóm càng đông thì đơn càng dồn dập (xem bảng CK_MP bên dưới). Vàng của cả đội được chia đều cho những người có tham gia.
               (function () {
                  // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
                  // ---- CHƠI 1 NGƯỜI (giữ nguyên như bản cũ) ----
                  const CK_TIME = 180; // Thời gian mỗi ván (giây) = 3 phút
                  const CK_ORDER_LIMIT = 110; // Sau khi gọi món, khách chờ món tối đa bấy nhiêu giây (quá hạn là khách bỏ về, mất 1 ⭐)
                  const CK_ORDER_GAP = 20; // Khoảng cách giữa 2 khách mới (giây)
                  // (Đã bỏ khóa bàn: nhà hàng luôn mở đủ 6 bàn cho mọi chế độ chơi. Độ khó chỉnh bằng khoảng cách khách mới + thời gian chờ.)
                  const CK_PLATES = 8; // Tổng số đĩa
                  // ---- DÙNG CHUNG (1 người và nhóm) ----
                  const CK_COUNTDOWN = 2; // Đếm ngược trước khi bắt đầu (giây)
                  const CK_GOLD_SALAD = 3; // Vàng khi giao 1 đĩa Salad (🥕 + 🍅 xếp lên đĩa, không nấu)
                  const CK_GOLD_SOUP = 4; // Vàng khi giao 1 đĩa Súp (2 🥔 nấu trong nồi)
                  const CK_GOLD_KEM = 4; // Vàng khi giao 1 bát Súp kem (🥕 + 🥔 nấu trong nồi)
                  const CK_GOLD_CANH = 4; // Vàng khi giao 1 tô Canh rau (🥕 + 🍅 nấu trong nồi)
                  const CK_GOLD_CARI = 5; // Vàng khi giao 1 đĩa Cà ri (🍅 + 🥔 nấu trong nồi)
                  const CK_GOLD_MI = 6; // Vàng khi giao 1 đĩa Mì sốt nấm (🍄 + 🍅 nấu trong nồi)
                  const CK_GOLD_PIZZA = 6; // Vàng khi giao 1 đĩa Pizza nấm (🍆 + 🍄 nấu trong nồi)
                  const CK_GOLD_GOM = 4; // Vàng khi giao 1 đĩa Salad ngô xanh (🌽 + 🥦 xếp lên đĩa, không nấu)
                  const CK_MAX_GOLD = 50; // Vàng tối đa MỖI NGƯỜI nhận được mỗi ván (1 người lẫn nhóm)
                  const CK_DAILY_GOLD_CAP = 3000; // Vàng tối đa MỖI NGƯỜI nhận từ trò này trong 1 ngày (reset 00h00 giờ VN)
                  const CK_CHOP = 1.2; // Giây để thái xong 1 món
                  const CK_WASH = 1.2; // Giây để rửa xong 1 đĩa
                  const CK_COOK = 4; // Giây nấu chín súp
                  const CK_BURN = 20; // Súp chín rồi mà để quá bấy nhiêu giây sẽ cháy
                  const CK_DIRTY_DELAY = 3; // Giao món xong, sau bấy nhiêu giây đĩa bẩn quay về bồn rửa
                  const CK_SPEED = 13.0; // Tốc độ đầu bếp (ô/giây)
                  const CK_NEW_BADGE = true; // true = hiện nhãn "2-4 NGƯỜI!" nhấp nháy ở sảnh
                  // ---- NHÀ HÀNG: KHÁCH HÀNG / TIỀN BOA / UY TÍN (dùng chung 1 người và nhóm) ----
                  const CK_ORDER_RATIO = 0.4; // Khách ngồi xuống chờ được nhận order trong (CK_ORDER_LIMIT x số này) giây, quá hạn là bỏ về
                  const CK_WALK = 2; // Giây khách đi từ cửa vào bàn
                  const CK_EAT = 4; // Giây khách ăn xong 1 món
                  const CK_LEAVE = 1; // Giây khách đi ra cửa
                  const CK_TIP_FAST = 2; // Tiền boa (🪙) khi giao món lúc khách còn >= 60% kiên nhẫn (😊)
                  const CK_TIP_OK = 1; // Tiền boa khi khách còn >= 30% kiên nhẫn (😐); dưới mức đó (😠) không có boa
                  const CK_STARS_SOLO = 4; // Số sao uy tín khi chơi 1 người: mỗi khách bỏ về mất 1 ⭐, hết sao là nhà hàng đóng cửa (kết thúc ván sớm)
                  // ---- CHƠI NHÓM 2-4 NGƯỜI: ĐỘ KHÓ THEO SỐ NGƯỜI (chỉnh ở đây) ----
                  // time = giây/ván | gap = giây giữa 2 khách mới | stars = số sao uy tín | limit = giây khách chờ món | plates = tổng số đĩa
                  // start = số khách đầu ván vào dồn dập cho đỡ chờ | quick = giây giữa các khách dồn dập đầu ván
                  // goal = mục tiêu số món cả đội phải giao (đạt thì mỗi người +bonus 🪙)
                  // share = hệ số chia vàng: vàng mỗi người = (tổng vàng các món đã giao) x share / số người. Đông người thì bếp chật + phải chờ nhau nên share cao hơn một chút
                  const CK_MP = {
                     2: { time: 180, gap: 10, stars: 4, limit: 110, plates: 6, start: 3, quick: 4, goal: 12, share: 1.0, bonus: 3 },
                     3: { time: 180, gap: 8, stars: 4, limit: 105, plates: 8, start: 4, quick: 4, goal: 16, share: 1.1, bonus: 3 },
                     4: { time: 180, gap: 6.5, stars: 5, limit: 100, plates: 10, start: 5, quick: 4, goal: 20, share: 1.2, bonus: 3 },
                  };
                  const CK_MIN_ACT = 5; // Chơi nhóm: phải thao tác (lấy đồ, thái, rửa, giao...) ít nhất bấy nhiêu lần mới được chia vàng (chống treo máy ăn ké)
                  // ---- PHÒNG / MẠNG ----
                  const CK_TURN = []; // Thêm máy chủ TURN nếu có: [{urls:"turn:...",username:"..",credential:".."}]
                  const CK_ROOM_LIMIT = 2; // Mỗi người được tạo tối đa bấy nhiêu phòng...
                  const CK_ROOM_WINDOW_SEC = 90; // ...trong khoảng thời gian này (giây)
                  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                  // Bản đồ: w = tường, d = cửa ra vào của khách, T = bàn khách, c/t/p/m/e/h/g = thùng 🥕/🍅/🥔/🌽/🍆/🍄/🥦, b = thớt, s = bếp nấu, r = giá đĩa sạch, k = bồn rửa, x = thùng rác, n = bàn bày biện (đặt đồ tạm), . = sàn đi được
                  // Hàng 0-4 là phòng ăn (6 bàn khách), hàng 5-13 là bếp (rộng 9 cột). Lối đi giữa phòng ăn và bếp nằm ở cột 4 hàng 5.
                  const MAP = ["wwwwdwwww", ".T..T..T.", ".........", ".T..T..T.", ".........", "rctp.mehg", ".........", "b.......k", "n.......n", "b..nnn..s", "n.......s", "b.......s", "n.......n", "nnnnxnnnn"];
                  const COLS = 9, ROWS = 14, DINE = 5; // DINE = số hàng đầu thuộc phòng ăn
                  const TABLES = [[1, 1], [4, 1], [7, 1], [1, 3], [4, 3], [7, 3]]; // Vị trí 6 bàn khách (luôn mở đủ cả 6, không còn khóa)
                  const DOOR = [4.5, 0.5]; // Cửa vào / ra của khách
                  const CUST = ["🐷", "🐰", "🐻", "🐑", "🐶", "🐱", "🐼", "🐸", "👵", "👴", "👧", "👦"]; // Hình các vị khách
                  const DISH = { salad: "🥗", soup: "🍲", kem: "🥣", canh: "🍜", cari: "🍛", mi: "🍝", pizza: "🍕", gom: "🥙" }, DNAME = { salad: "Salad", soup: "Súp", kem: "Súp kem", canh: "Canh rau", cari: "Cà ri", mi: "Mì sốt nấm", pizza: "Pizza nấm", gom: "Salad ngô xanh" };
                  const DISHES = ["salad", "soup", "kem", "canh", "cari", "mi", "pizza", "gom"]; // thực đơn (khách gọi ngẫu nhiên)
                  const DREC = { salad: ["🥕", "🍅"], soup: ["🥔", "🥔", "🔥"], kem: ["🥕", "🥔", "🔥"], canh: ["🥕", "🍅", "🔥"], cari: ["🍅", "🥔", "🔥"], mi: ["🍄", "🍅", "🔥"], pizza: ["🍆", "🍄", "🔥"], gom: ["🌽", "🥦"] }; // gợi ý nguyên liệu trên đầu khách (🔥 = nấu trong nồi)
                  const POT = { cp: "kem", ct: "canh", pp: "soup", pt: "cari", ht: "mi", eh: "pizza" }; // công thức nồi: 2 nguyên liệu đã thái (xếp theo thứ tự chữ cái) -> món
                  const POT_OK = Object.keys(POT).join(""); // các nguyên liệu dùng được trong nồi
                  const PLATE_REC = { ct: "salad", gm: "gom" }, PLATE_OK = "ctgm"; // món xếp thẳng lên đĩa (không nấu): 🥕+🍅 = Salad, 🌽+🥦 = Salad ngô xanh
                  const POTC = { soup: "S", kem: "K", canh: "N", cari: "R", mi: "M", pizza: "Z" }, POTD = { S: "soup", K: "kem", N: "canh", R: "cari", M: "mi", Z: "pizza" }; // mã món nấu khi nằm trên đĩa
                  const DGOLD = { salad: CK_GOLD_SALAD, soup: CK_GOLD_SOUP, kem: CK_GOLD_KEM, canh: CK_GOLD_CANH, cari: CK_GOLD_CARI, mi: CK_GOLD_MI, pizza: CK_GOLD_PIZZA, gom: CK_GOLD_GOM };
                  const tipOf = (f) => (f >= 0.6 ? CK_TIP_FAST : f >= 0.3 ? CK_TIP_OK : 0);
                  const payOf = (cu) => DGOLD[cu.d] + tipOf(cu.f); // tiền khách trả = giá món + tiền boa
                  const VEGE = { c: "🥕", t: "🍅", p: "🥔", m: "🌽", e: "🍆", h: "🍄", g: "🥦" };
                  const BG = { c: "#ffcc80", t: "#ffcc80", p: "#ffcc80", m: "#ffcc80", e: "#ffcc80", h: "#ffcc80", g: "#ffcc80", n: "#d7ccc8", b: "#bcaaa4", s: "#78909c", r: "#fff59d", k: "#80deea", x: "#b0bec5", w: "#a1887f", d: "#8d6e63" };
                  const D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
                  // Vị trí xuất phát của từng đầu bếp (đều là ô sàn)
                  const SPAWN = [[4.5, 7.5], [3.5, 7.5], [5.5, 7.5], [4.5, 6.5]];
                  // Emoji có ký tự ghép vô hình (FE0F / ZWJ) viết bằng mã escape, vì Blogger có thể làm mất ký tự ghép => iPhone vẽ thành hình đen lỗi
                  const PLATE = "\u{1F37D}\uFE0F", BELL = "\u{1F6CE}\uFE0F", TRASH = "\u{1F5D1}\uFE0F", WARN = "\u26A0\uFE0F";
                  const CHEFS = ["\u{1F468}\u200D\u{1F373}", "\u{1F469}\u200D\u{1F373}", "\u{1F9D1}\u200D\u{1F373}", "\u{1F468}\u{1F3FD}\u200D\u{1F373}"];
                  const CHEF = CHEFS[0];
                  const COL = ["#f57c00", "#2e7d32", "#1565c0", "#c2185b"]; // Màu viền + nhãn tên của từng người
                  const SOLO = { n: 1, time: CK_TIME, gap: CK_ORDER_GAP, stars: CK_STARS_SOLO, limit: CK_ORDER_LIMIT, plates: CK_PLATES, start: 3, quick: 5, goal: 0, share: 1, bonus: 0 };
                  const cfgOf = (n) => (n <= 1 ? SOLO : Object.assign({ n: Math.min(4, n) }, CK_MP[Math.min(4, Math.max(2, n))]));
                  const ICE = { iceServers: [{ urls: "stun:stun.l.google.com:19302" }, { urls: "stun:stun1.l.google.com:19302" }].concat(CK_TURN) };
                  const $ = (id) => document.getElementById(id);
                  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
                  const rnd = (v) => (typeof v === "number" ? Math.round(v * 100) / 100 : Array.isArray(v) ? v.map(rnd) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, rnd(x)])) : v);
                  const shortName = (n) => { const s = String(n || "").trim().split(/\s+/).pop() || "?"; return s.length > 7 ? s.slice(0, 7) : s; };
                  let G = null, V = null, net = null, CF = SOLO, meta = [], me = 0, DP = [], lastSq = -1;
                  let raf = 0, playing = false, ended = false, credited = false, hudT = 0, drawT = 0, geo = { ox: 0, oy: 0, T: 1 };

                  // ---------- GIAO DIỆN ----------
                  const st = document.createElement("style");
                  st.textContent = `#mg_ck.ck-full{position:fixed;inset:0;z-index:2147483000;margin:0;border-radius:0;overflow-y:auto;background:#fff;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px calc(env(safe-area-inset-bottom,0px) + 10px)}
               #ckPlay{position:fixed;inset:0;z-index:5;background:#fff3e0;touch-action:none;user-select:none;-webkit-user-select:none}
               #ckCv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
               .ck-top{position:absolute;left:8px;right:56px;top:calc(env(safe-area-inset-top,0px) + 8px);pointer-events:none}
               .ck-stat{display:flex;gap:6px;font-size:14px;font-weight:700;margin-bottom:5px}
               .ck-stat span{background:rgba(255,255,255,.92);border:1px solid var(--line);border-radius:8px;padding:2px 8px}
               .ck-o{display:inline-block;position:relative;min-width:60px;background:#fff;border:2px solid #ffb74d;border-radius:10px;padding:2px 5px 6px;margin-right:5px;text-align:center;font-size:20px;overflow:hidden;line-height:1.25}
               .ck-o small{display:block;font-size:13px}.ck-o i{position:absolute;left:0;bottom:0;height:5px;background:#43a047}
               .ck-o.sm{min-width:48px;padding:2px 3px 6px;margin-right:3px;font-size:17px}.ck-o.sm small{font-size:11px}
               .ck-x{position:absolute;right:8px;top:calc(env(safe-area-inset-top,0px) + 6px);width:38px;height:38px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:18px;z-index:6}
               .ck-ban{position:absolute;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);text-align:center;font:700 16px var(--display);color:#fff;background:rgba(0,0,0,.62);border-radius:14px;padding:8px 10px;pointer-events:none;display:none}
               .ck-btns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:12px 0}.ck-btns input{padding:9px;border:1px solid var(--line);border-radius:10px;width:110px;text-align:center;font:inherit}
               .ck-code{font:800 34px var(--display);letter-spacing:6px;text-align:center}
               .ck-tb{width:100%;border-collapse:collapse;font-size:12px;margin-top:6px}.ck-tb td,.ck-tb th{padding:4px 2px;border-bottom:1px solid var(--line);text-align:center}
               .ck-new{position:absolute;top:-6px;right:0;background:#e53935;color:#fff;font:800 10px var(--display);padding:2px 6px;border-radius:8px;box-shadow:0 0 0 2px #fff;animation:ckBlink .8s infinite;pointer-events:none}
               @keyframes ckBlink{0%,100%{opacity:1;transform:scale(1) rotate(-8deg)}50%{opacity:.25;transform:scale(1.15) rotate(-8deg)}}`;
                  document.head.appendChild(st);
                  const card = document.createElement("div");
                  card.className = "card";
                  card.id = "mg_ck";
                  card.style.display = "none";
                  card.innerHTML = `<div class="row-between"><button class="ghost" onclick="ckClose()" style="padding:4px 10px">&#8592; Quay lại</button><b style="font-family:var(--display)">${CHEF} Bếp Nông Trại</b></div>
               <div id="ckLobby"></div>
               <div id="ckPlay" style="display:none"><canvas id="ckCv"></canvas><div class="ck-top"><div class="ck-stat" id="ckStat"></div><div id="ckOrders"></div></div><button class="ck-x" id="ckX">X</button><div class="ck-ban" id="ckBan"></div></div>
               <div class="mem-result" id="ckRes" style="display:none"></div>`;
                  $("panel-minigame").appendChild(card);

                  const btn = document.createElement("button");
                  btn.className = "mg-app";
                  btn.style.position = "relative";
                  const seen = (() => { try { return localStorage.getItem("ck_mp_new_seen") === "1"; } catch (e) { return false; } })();
                  const showNew = CK_NEW_BADGE && !seen;
                  btn.onclick = () => {
                     const b = btn.querySelector(".ck-new");
                     if (b) b.remove();
                     try { localStorage.setItem("ck_mp_new_seen", "1"); } catch (e) {}
                     window.ckOpen();
                  };
                  btn.innerHTML = '<span class="mg-ico">' + CHEF + '</span><span class="mg-name">Bếp Nông Trại</span>' + (showNew ? '<span class="ck-new">2-4 NGƯỜI!</span>' : "");
                  const apps = document.querySelector("#mgLauncher .mg-apps");
                  apps.insertBefore(btn, apps.firstElementChild);

                  const lob = (h) => ($("ckLobby").innerHTML = h);
                  const uid = () => (currentUser ? currentUser.uid : "solo");
                  const myName = () => (currentUser && (currentUser.displayName || currentUser.email)) || "Nông dân";
                  function showLobbyUI() {
                     $("ckPlay").style.display = "none";
                     $("ckRes").style.display = "none";
                     $("ckLobby").style.display = "block";
                  }
                  function home(note) {
                     showLobbyUI();
                     const rows = [2, 3, 4].map((n) => { const c = CK_MP[n]; return `<tr><td><b>${n}</b></td><td>${c.time}s</td><td>~${c.gap}s</td><td>${c.plates}</td><td>${c.goal} (+${c.bonus} 🪙)</td></tr>`; }).join("");
                     lob(`${note ? `<div style="text-align:center;color:#c62828;margin:8px 0">${note}</div>` : ""}
               <div style="text-align:center;font-size:13px;margin:10px 0;line-height:1.7">Điều hành nhà hàng trong <b>${Math.round(CK_TIME / 60)} phút</b> (chơi 1 người) hoặc 👥 cùng bạn bè <b>2-4 người</b>!<br>
               Nông sản: <b>🥕 🍅 🥔 🌽 🍆 🍄 🥦</b> (lấy ở các thùng phía trên bếp)<br>
               <b>🥗 Salad</b> = 🥕 thái + 🍅 thái, xếp lên đĩa → <b>+${CK_GOLD_SALAD} 🪙</b><br>
               <b>🍲 Súp</b> = 2 🥔 thái cho vào nồi, chờ chín ${CK_COOK}s rồi múc ra đĩa (để quá ${CK_BURN}s là cháy!) → <b>+${CK_GOLD_SOUP} 🪙</b><br>
               <b>🥣 Súp kem</b> = 🥕 thái + 🥔 thái, cùng cho vào nồi, múc ra đĩa → <b>+${CK_GOLD_KEM} 🪙</b><br>
               <b>🍜 Canh rau</b> = 🥕 thái + 🍅 thái, cùng cho vào nồi (nấu chín, khác Salad), múc ra đĩa → <b>+${CK_GOLD_CANH} 🪙</b><br>
               <b>🍛 Cà ri</b> = 🍅 thái + 🥔 thái, cùng cho vào nồi, múc ra đĩa → <b>+${CK_GOLD_CARI} 🪙</b><br>
               <b>🍝 Mì sốt nấm</b> = 🍄 thái + 🍅 thái, cùng cho vào nồi, múc ra đĩa → <b>+${CK_GOLD_MI} 🪙</b><br>
               <b>🍕 Pizza nấm</b> = 🍆 thái + 🍄 thái, cùng cho vào nồi, múc ra đĩa → <b>+${CK_GOLD_PIZZA} 🪙</b><br>
               <b>🥙 Salad ngô xanh</b> = 🌽 thái + 🥦 thái, xếp lên đĩa (không cần nấu) → <b>+${CK_GOLD_GOM} 🪙</b><br>
               🏆 Mỗi ván nhận tối đa <b>${CK_MAX_GOLD} 🪙</b> - giao món nhanh để có thêm tiền boa!<br>
               <b>Khách vào bàn</b> → chạm khách để <b>nhận order</b> 💬 → nấu → bưng món ra bàn → khách ăn xong để lại <b>🪙 tiền</b> và đĩa bẩn: chạm bàn để <b>thu tiền &amp; dọn bàn</b> (đĩa bẩn tự quay về <b>🚰</b>). Giao càng nhanh tiền boa càng cao (😊 +${CK_TIP_FAST} / 😐 +${CK_TIP_OK}). Khách 😠 bỏ về là mất 1 ⭐ uy tín, hết sao thì nhà hàng đóng cửa! Hết giờ mà tiền còn trên bàn thì vẫn được tính vào thu nhập.</div>
               <div style="text-align:left;font-size:13px;margin:8px auto;max-width:340px;background:#fff8e1;border-radius:10px;padding:8px 12px;line-height:1.7">👆 <b>Chạm vào bàn bếp</b>: đầu bếp tự chạy tới rồi làm (lấy đồ, đặt xuống, thái, rửa...).<br>👆 Chạm sàn để đi tới chỗ đó. Chạm bàn có thớt 🔪 / bồn rửa 🚰 rồi đứng yên để làm việc.<br>${TRASH} Bỏ đồ hỏng. Đĩa ${PLATE} có thể đặt lên bàn trống để ghép món.</div>
               <div style="text-align:left;font-size:13px;margin:8px auto;max-width:340px;background:#e8f5e9;border-radius:10px;padding:8px 12px;line-height:1.7">👥 <b>Chơi nhóm</b>: cả đội dùng chung 1 bếp, hãy chia việc (người thái, người nấu, người rửa đĩa...). Hai người cùng thái hoặc cùng rửa thì nhanh gấp đôi! Các đầu bếp đi xuyên qua nhau được. Đạt 🎯 <b>mục tiêu</b> số món thì mỗi người được thưởng thêm. Vàng của đội chia đều cho những ai có tham gia nấu nướng.
               <table class="ck-tb"><tr><th>Số người</th><th>Thời gian</th><th>Khách mới</th><th>Đĩa</th><th>🎯 Mục tiêu</th></tr>${rows}</table></div>
               ${coopDailyLine(coopDailyInfo("ck", CK_DAILY_GOLD_CAP))}
               <div data-mpbanner style="display:none;text-align:center;background:#fff3e0;color:#e65100;border:1px solid #ffb74d;border-radius:10px;padding:8px 10px;margin:8px 0;font-weight:700;font-size:13px">📶 Bạn đang dùng mạng 3G/4G/5G - chế độ nhóm chỉ chơi được bằng Wi-Fi. Bạn vẫn chơi 1 người được.</div>
               <div class="ck-btns"><button class="primary" data-mp onclick="ckCreate()">🏠 Tạo phòng</button></div>
               <div class="ck-btns"><input id="ckCode" data-mp maxlength="4" inputmode="numeric" placeholder="MÃ PHÒNG"><button class="primary" data-mp onclick="ckJoin()">🚪 Vào phòng</button></div>
               <div class="ck-btns"><button class="primary" onclick="ckSolo()">▶ Bắt đầu (1 người)</button></div>`);
                     mpNet.sync(card);
                  }
                  window.ckOpen = function () {
                     $("mgLauncher").style.display = "none";
                     card.style.display = "block";
                     card.classList.add("ck-full");
                     document.body.style.overflow = "hidden";
                     home();
                     card.scrollTop = 0;
                  };
                  function leave() {
                     playing = false;
                     cancelAnimationFrame(raf);
                     if (G) { clearInterval(G.i1); clearInterval(G.i2); }
                     if (net && !net.solo) {
                        try { net.unsub && net.unsub(); } catch (e) {}
                        try {
                           if (net.host) {
                              Object.keys(net.peers).forEach((u) => { try { net.peers[u].pc.close(); } catch (e) {} window.FB.deleteDoc(window.FB.doc(db, "bm_rooms", net.code, "sig", u)).catch(() => {}); });
                              window.FB.deleteDoc(window.FB.doc(db, "bm_rooms", net.code)).catch(() => {});
                           } else {
                              net.pc.close();
                              window.FB.deleteDoc(window.FB.doc(db, "bm_rooms", net.code, "sig", uid())).catch(() => {});
                           }
                        } catch (e) {}
                     }
                     net = null; G = null; V = null; DP = [];
                  }
                  window.ckLeave = function () { leave(); home(); };
                  window.ckClose = function () {
                     leave();
                     card.classList.remove("ck-full");
                     document.body.style.overflow = "";
                     card.style.display = "none";
                     $("mgLauncher").style.display = "block";
                  };
                  $("ckX").onclick = () => {
                     const hostMp = net && net.host && !net.solo;
                     if (confirm(hostMp ? "Thoát ván chơi? Cả phòng sẽ bị ngắt và ván này không được tính vàng." : "Thoát ván chơi? Ván này sẽ không được tính vàng.")) window.ckLeave();
                  };
                  mpNet.watch((cell) => { if (card.style.display === "none") return; if (cell && net && !net.solo) { leave(); home(mpNet.kick); } else mpNet.sync(card); });

                  // ---------- MẠNG (chỉ dùng khi chơi nhóm; chủ phòng chạy ván, người vào phòng gửi thao tác chạm) ----------
                  const ready = () => {
                     if (mpNet.cellular()) { home(mpNet.msg); return false; }
                     if (!currentUser || !db || !window.FB) { alert("Vui lòng đăng nhập để chơi nhiều người!"); return false; }
                     return true;
                  };
                  function waitIce(pc) {
                     return new Promise((r) => {
                        if (pc.iceGatheringState === "complete") return r();
                        const f = () => { if (pc.iceGatheringState === "complete") { pc.removeEventListener("icegatheringstatechange", f); r(); } };
                        pc.addEventListener("icegatheringstatechange", f);
                        setTimeout(r, 4000);
                     });
                  }
                  const openPeers = () => Object.keys(net.peers).filter((u) => net.peers[u].ch && net.peers[u].ch.readyState === "open");
                  function bcast(o) {
                     const s = JSON.stringify(o);
                     const fast = !!o && o.t === "s" && s.length < 12000; // ảnh chụp bếp đi kênh nhanh (có thể rớt gói), còn lại đi kênh tin cậy
                     openPeers().forEach((u) => {
                        const P = net.peers[u];
                        try {
                           const useFast = fast && P.chS && P.chS.readyState === "open";
                           if (useFast && P.chS.bufferedAmount > 32768) return; // nghẽn: bỏ khung cũ, chờ khung mới
                           (useFast ? P.chS : P.ch).send(s);
                        } catch (e) {}
                     });
                  }
                  function lobbyList() {
                     return [{ n: myName(), e: CHEFS[0] }].concat(openPeers().map((u, i) => ({ n: net.peers[u].n, e: CHEFS[i + 1] })));
                  }
                  function renderLobby(list, isHost) {
                     const cf = list.length > 1 ? cfgOf(list.length) : null;
                     lob(`<div style="text-align:center;font-size:12px;color:#c62828;margin-top:8px">Chủ phòng hãy giữ màn hình game luôn mở nhé!</div>
               <div style="text-align:center;font-size:12px;color:var(--muted);margin-top:8px">Mã phòng (gửi cho bạn bè)</div><div class="ck-code">${net.code}</div>
               <div style="text-align:center;font-size:15px;margin:8px 0">${list.map((p, i) => `<span style="color:${COL[i]}">●</span> ${p.e} ${esc(p.n)}`).join("<br>")}</div>
               <div style="text-align:center;font-size:12px;margin:6px 0">${cf ? `📊 Độ khó ${list.length} người: ${cf.time}s · khách mới ~${cf.gap}s · ${cf.stars} ⭐ · ${cf.plates} đĩa · 🎯 mục tiêu ${cf.goal} món (+${cf.bonus} 🪙 mỗi người)` : "Cần ít nhất 2 người, tối đa 4 người."}</div>
               <div class="ck-btns">${isHost ? `<button class="primary" onclick="ckStart()" ${list.length < 2 ? "disabled" : ""}>▶ Bắt đầu (${list.length}/4)</button>` : `<span>Đang chờ chủ phòng bắt đầu...</span>`}<button class="ghost" onclick="ckLeave()">Thoát phòng</button></div>`);
                  }
                  function sendLobby() {
                     if (G) return; // đang chơi thì không đổi giao diện sảnh
                     const l = lobbyList();
                     bcast({ t: "lobby", pl: l });
                     renderLobby(l, true);
                  }
                  window.ckCreate = async function () {
                     if (net || !ready()) return;
                     const t0 = Date.now();
                     let hist = [];
                     try { hist = JSON.parse(localStorage.getItem("ck_room_hist") || "[]"); } catch (e) {}
                     hist = hist.filter((t) => t0 - t < CK_ROOM_WINDOW_SEC * 1000);
                     if (hist.length >= CK_ROOM_LIMIT) {
                        const wait = Math.ceil((CK_ROOM_WINDOW_SEC * 1000 - (t0 - hist[0])) / 1000);
                        return home("Bạn tạo phòng quá nhanh, thử lại sau " + wait + " giây.");
                     }
                     hist.push(t0);
                     try { localStorage.setItem("ck_room_hist", JSON.stringify(hist)); } catch (e) {}
                     let code = "";
                     for (let i = 0; i < 4; i++) code += "0123456789"[Math.floor(Math.random() * 10)];
                     try {
                        await window.FB.setDoc(window.FB.doc(db, "bm_rooms", code), { host: uid(), name: myName(), game: "ck", status: "open", at: window.FB.serverTimestamp() });
                     } catch (e) { return home("Không tạo được phòng (kiểm tra mạng / quyền Firestore)."); }
                     net = { host: true, code, peers: {} };
                     net.unsub = window.FB.onSnapshot(window.FB.collection(db, "bm_rooms", code, "sig"), (sn) =>
                        sn.docChanges().forEach((c) => {
                           const d = c.doc.data(), u = c.doc.id;
                           if (!d || !d.offer || d.answer || G) return;
                           const old = net.peers[u];
                           if (old && old.ch && old.ch.readyState === "open") return;
                           hostAccept(u, d);
                        }));
                     sendLobby();
                  };
                  async function hostAccept(u, d) {
                     try {
                        const full = !net.peers[u] && Object.keys(net.peers).length >= 3; // phòng đã đủ 4 người (chủ phòng + 3)
                        if (net.peers[u]) try { net.peers[u].pc.close(); } catch (e) {}
                        const pc = new RTCPeerConnection(ICE), P = { pc, n: d.name || "Nông dân", ch: null };
                        if (!full) net.peers[u] = P;
                        pc.ondatachannel = (e) => {
                           if (e.channel.label === "s") { P.chS = e.channel; return; }
                           const ch = (P.ch = e.channel);
                           if (full) { // vẫn nhận kết nối để báo "phòng đầy" rồi đóng
                              ch.onopen = () => { try { ch.send(JSON.stringify({ t: "full" })); } catch (x) {} setTimeout(() => { try { pc.close(); } catch (x) {} }, 800); };
                              return;
                           }
                           ch.onopen = () => sendLobby();
                           ch.onmessage = (m) => onHost(u, JSON.parse(m.data));
                           ch.onclose = () => peerGone(u);
                        };
                        await pc.setRemoteDescription(JSON.parse(d.offer));
                        await pc.setLocalDescription(await pc.createAnswer());
                        await waitIce(pc);
                        await window.FB.setDoc(window.FB.doc(db, "bm_rooms", net.code, "sig", u), { answer: JSON.stringify(pc.localDescription) }, { merge: true });
                     } catch (e) { console.debug("ck accept", e); }
                  }
                  function peerGone(u) {
                     if (!net || !net.peers[u]) return;
                     if (G && !G.over) {
                        const c = G.chefs.find((x) => x.u === u);
                        if (c && !c.gone) {
                           c.gone = 1; c.path = []; c.act = null; c.work = null;
                           if (c.hold && c.hold.k === "pl") G.rack++; // đĩa đang cầm được trả về giá
                           c.hold = null;
                           say(CHEFS[c.i] + " " + shortName(c.n) + " đã mất kết nối");
                        }
                     } else if (!G) { delete net.peers[u]; sendLobby(); }
                  }
                  function onHost(u, m) {
                     if (!G || m.t !== "tap") return;
                     const ci = G.chefs.findIndex((c) => c.u === u);
                     if (ci < 0 || !Number.isFinite(m.x) || !Number.isFinite(m.y)) return;
                     tap(ci, m.x | 0, m.y | 0);
                  }
                  window.ckJoin = async function () {
                     if (net || !ready()) return;
                     const code = ($("ckCode").value || "").trim().toUpperCase();
                     if (code.length < 4) return home("Nhập mã phòng 4 chữ số.");
                     lob('<div style="text-align:center;margin:14px"><i class="fa-solid fa-spinner fa-spin"></i> Đang kết nối...</div>');
                     try {
                        const rs = await window.FB.getDoc(window.FB.doc(db, "bm_rooms", code));
                        if (!rs.exists() || rs.data().status !== "open") return home("Không tìm thấy phòng hoặc phòng đã bắt đầu.");
                        if (rs.data().game !== "ck") return home("Mã phòng này thuộc trò khác, không phải Bếp Nông Trại.");
                        const pc = new RTCPeerConnection(ICE), ch = pc.createDataChannel("g"), chS = pc.createDataChannel("s", { ordered: false, maxRetransmits: 0 });
                        net = { host: false, code, pc, ch, chS };
                        ch.onmessage = (m) => onGuest(JSON.parse(m.data)); chS.onmessage = (m) => onGuest(JSON.parse(m.data));
                        ch.onclose = () => { if (net && !ended) { playing = false; cancelAnimationFrame(raf); showEnd({ lost: 1, r: [], n: 2 }); } };
                        await pc.setLocalDescription(await pc.createOffer());
                        await waitIce(pc);
                        const ref = window.FB.doc(db, "bm_rooms", code, "sig", uid());
                        await window.FB.setDoc(ref, { offer: JSON.stringify(pc.localDescription), name: myName() });
                        net.unsub = window.FB.onSnapshot(ref, (s) => {
                           const d = s.data();
                           if (d && d.answer && !net.ans) { net.ans = 1; pc.setRemoteDescription(JSON.parse(d.answer)).catch(() => {}); }
                        });
                        setTimeout(() => { if (net && !net.host && ch.readyState !== "open") { leave(); home("Không kết nối được tới phòng (mạng có thể chặn P2P). Thử lại nhé."); } }, 15000);
                     } catch (e) { leave(); home("Lỗi kết nối phòng."); }
                  };
                  function onGuest(m) {
                     if (m.t === "lobby") {
                        if (playing && !ended) return;
                        ended = false; playing = false; V = null; cancelAnimationFrame(raf);
                        showLobbyUI();
                        renderLobby(m.pl, false);
                     } else if (m.t === "start") { meta = m.pl; me = m.you; CF = m.cfg; beginView(); }
                     else if (m.t === "s") { if (m.sq > lastSq) { lastSq = m.sq; V = m; } }
                     else if (m.t === "end") { ended = true; showEnd(m); }
                     else if (m.t === "full") { leave(); home("Phòng đã đủ 4 người rồi."); }
                  }

                  // ---------- LUẬT CHƠI (chạy trên máy chủ phòng / máy chơi 1 người) ----------
                  // say(text, ci): có ci = thông báo riêng cho đầu bếp số ci; không có ci = thông báo chung cho cả bếp
                  const say = (t, ci) => {
                     if (!G) return;
                     if (ci >= 0 && G.chefs[ci]) { G.chefs[ci].msg = t; G.chefs[ci].msgT = G.tm; }
                     else { G.msg = t; G.msgT = G.tm; }
                  };
                  function mkGame(list, cf) {
                     const cell = {};
                     for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
                        const ch = MAP[y][x];
                        if (ch === "n") cell[x + "," + y] = { item: null };
                        else if (ch === "b") cell[x + "," + y] = { item: null, st: null, prog: 0 };
                        else if (ch === "s") cell[x + "," + y] = { pot: { it: [], d: null, prog: 0, st: "idle" } };
                        else if (ch === "k") cell[x + "," + y] = { dirty: 0, prog: 0 };
                     }
                     G = { tm: -CK_COUNTDOWN, last: performance.now(), over: 0, gold: 0, done: 0, miss: 0, cell, tbls: TABLES.map((p, i) => ({ x: p[0], y: p[1], c: null, coin: 0, dirty: 0 })), stars: cf.stars, closed: 0, oid: 1, nextO: 0, rack: cf.plates, dirtyQ: [], msg: "", msgT: -9, sq: 0, cfg: cf,
                        chefs: list.map((l, i) => ({ i, u: l.u, n: l.n, x: SPAWN[i][0], y: SPAWN[i][1], path: [], act: null, hold: null, work: null, msg: "", msgT: -9, gone: 0, nact: 0, del: 0, col: 0, chop: 0, wash: 0 })) };
                  }
                  const S = (x, y) => G.cell[x + "," + y];
                  function route(sx, sy, goals) { // đường đi ngắn nhất (BFS) từ ô (sx,sy) tới 1 trong các ô goals; chỉ đi trên sàn
                     const key = (x, y) => y * COLS + x, prev = new Map([[key(sx, sy), null]]), gs = new Set(goals.map((g) => key(g[0], g[1])));
                     if (gs.has(key(sx, sy))) return [];
                     const q = [[sx, sy]];
                     while (q.length) {
                        const [x, y] = q.shift();
                        for (const [dx, dy] of D4) {
                           const nx = x + dx, ny = y + dy, k = key(nx, ny);
                           if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS || prev.has(k) || MAP[ny][nx] !== ".") continue;
                           prev.set(k, [x, y]);
                           if (gs.has(k)) {
                              const path = [];
                              let c = [nx, ny];
                              while (c && !(c[0] === sx && c[1] === sy)) { path.unshift(c); c = prev.get(key(c[0], c[1])); }
                              return path;
                           }
                           q.push([nx, ny]);
                        }
                     }
                     return null;
                  }
                  function tap(ci, gx, gy) {
                     const g = G;
                     if (!g || g.tm < 0 || g.over || gx < 0 || gy < 0 || gx >= COLS || gy >= ROWS) return;
                     if (MAP[gy][gx] === "w" || MAP[gy][gx] === "d") return; // tường / cửa: không làm gì
                     const c = g.chefs[ci];
                     if (!c || c.gone) return;
                     const sx = Math.floor(c.x), sy = Math.floor(c.y);
                     c.work = null;
                     if (MAP[gy][gx] === ".") { const p = route(sx, sy, [[gx, gy]]); if (p) { c.path = p; c.act = null; } return; }
                     const goals = D4.map((d) => [gx + d[0], gy + d[1]]).filter((q) => q[0] >= 0 && q[1] >= 0 && q[0] < COLS && q[1] < ROWS && MAP[q[1]][q[0]] === ".");
                     const p = route(sx, sy, goals);
                     if (!p) return;
                     c.path = p; c.act = [gx, gy];
                     if (!p.length) arrive(ci);
                  }
                  function arrive(ci) { const c = G.chefs[ci]; if (c.act) { const a = c.act; c.act = null; interact(ci, a[0], a[1]); } }
                  function addToPlate(pl, it) { // thêm món đã thái (cà rốt/cà chua) vào đĩa
                     if (!pl || pl.k !== "pl" || !it || it.k !== "c" || !PLATE_OK.includes(it.t) || pl.cnt.some((t) => POTD[t]) || pl.cnt.length >= 2 || pl.cnt.includes(it.t)) return false;
                     if (pl.cnt.length === 1 && !PLATE_REC[pl.cnt.concat(it.t).sort().join("")]) return false; // chỉ ghép đúng công thức Salad
                     pl.cnt.push(it.t);
                     return true;
                  }
                  function interact(ci, x, y) {
                     const g = G, ch = MAP[y][x], c = g.chefs[ci], s = S(x, y), H = c.hold, sy = (t) => say(t, ci);
                     c.nact++;
                     if (VEGE[ch]) { if (!H) c.hold = { k: "r", t: ch }; else sy("Tay đang cầm đồ rồi!"); return; }
                     if (ch === "n") {
                        if (!H && s.item) { c.hold = s.item; s.item = null; }
                        else if (H && !s.item) { s.item = H; c.hold = null; }
                        else if (H && s.item) {
                           if (H.k === "pl" && addToPlate(H, s.item)) s.item = null;
                           else if (s.item.k === "pl" && addToPlate(s.item, H)) c.hold = null;
                           else sy("Không ghép được!");
                        }
                        return;
                     }
                     if (ch === "b") {
                        if (s.item && s.st === "cut") {
                           if (!H) { c.hold = s.item; s.item = null; s.st = null; s.prog = 0; }
                           else if (H.k === "pl" && addToPlate(H, s.item)) { s.item = null; s.st = null; s.prog = 0; }
                           else sy("Không ghép được!");
                        } else if (s.item && s.st === "chop") c.work = { k: "chop", x, y };
                        else if (!s.item) {
                           if (H && H.k === "r") { s.item = H; c.hold = null; s.st = "chop"; s.prog = 0; c.work = { k: "chop", x, y }; }
                           else sy(H ? "Thớt chỉ thái được nguyên liệu sống!" : "Lấy nguyên liệu ở thùng rồi đặt lên thớt");
                        }
                        return;
                     }
                     if (ch === "s") {
                        const P = s.pot;
                        if (P.st === "burnt") { P.it = []; P.d = null; P.prog = 0; P.st = "idle"; sy("Đã dọn nồi cháy"); }
                        else if (H && H.k === "c") { // cho nguyên liệu đã thái vào nồi (đủ 2 món đúng công thức là tự nấu)
                           if (P.st === "idle" && P.it.length < 2) {
                              const nk = P.it.concat(H.t);
                              if (nk.length === 1 && !POT_OK.includes(H.t)) sy("Nguyên liệu này không nấu nồi được!");
                              else if (nk.length === 2 && !POT[nk.slice().sort().join("")]) sy("Công thức này không có trong thực đơn!");
                              else { P.it.push(H.t); c.hold = null; if (P.it.length === 2) { P.st = "cook"; P.prog = 0; P.d = POT[P.it.slice().sort().join("")]; } }
                           } else sy("Nồi đã đầy!");
                        } else if (H && H.k === "pl") {
                           if (P.st !== "done") sy("Món chưa chín!");
                           else if (H.cnt.length) sy("Cần đĩa trống để múc món!");
                           else { H.cnt = [POTC[P.d]]; P.it = []; P.d = null; P.prog = 0; P.st = "idle"; }
                        } else if (!H && P.st === "idle" && P.it.length === 1) { P.it = []; sy("Đã đổ nguyên liệu ra khỏi nồi"); } else sy(H ? "Nồi chỉ nhận nguyên liệu đã thái!" : P.st === "done" ? "Cần cầm đĩa sạch để múc món!" : "Cho 2 nguyên liệu đã thái vào nồi (xem công thức ở sảnh)");
                        return;
                     }
                     if (ch === "r") {
                        if (!H) { if (g.rack > 0) { g.rack--; c.hold = { k: "pl", cnt: [] }; } else sy("Hết đĩa sạch - hãy rửa đĩa ở bồn 🚰"); }
                        else if (H.k === "pl" && !H.cnt.length) { g.rack++; c.hold = null; }
                        else sy("Chỉ cất được đĩa sạch trống!");
                        return;
                     }
                     if (ch === "k") {
                        if (H) sy("Tay đang cầm đồ rồi!");
                        else if (s.dirty > 0) c.work = { k: "wash", x, y };
                        else sy("Chưa có đĩa bẩn nào");
                        return;
                     }
                     if (ch === "T") { tableAct(ci, x, y); return; }
                     if (ch === "x") {
                        if (H) { if (H.k === "pl") H.cnt = []; else c.hold = null; }
                        return;
                     }
                  }
                  function dishOf(pl) { // món trên đĩa: "soup" / "salad" / null (chưa hoàn chỉnh)
                     return pl.cnt.length === 1 && POTD[pl.cnt[0]] ? POTD[pl.cnt[0]] : pl.cnt.length === 2 ? PLATE_REC[pl.cnt.slice().sort().join("")] || null : null;
                  }
                  // Chạm vào bàn khách: thu tiền + dọn bàn / nhận order / bưng món cho khách
                  // Trạng thái khách: w = đang đi vào, o = chờ gọi món, q = đã gọi món chờ món, e = đang ăn, l = đang đi ra
                  function tableAct(ci, x, y) {
                     const g = G, c = g.chefs[ci], tb = g.tbls.find((q) => q.x === x && q.y === y), H = c.hold, sy = (t) => say(t, ci), mp = g.cfg.n > 1;
                     if (!tb) return;
                     if (tb.coin > 0 || tb.dirty) { // thu tiền + dọn đĩa bẩn (đĩa bẩn tự quay về bồn rửa sau ít giây)
                        const gd = tb.coin;
                        if (gd > 0) { g.gold += gd; c.col++; say(mp ? `🪙 ${CHEFS[ci]} thu tiền +${gd} cho đội` : `🪙 Thu tiền +${gd}`); }
                        if (tb.dirty) g.dirtyQ.push(g.tm + CK_DIRTY_DELAY);
                        tb.coin = 0; tb.dirty = 0;
                        return;
                     }
                     const cu = tb.c;
                     if (!cu) return sy("Bàn trống, chờ khách vào nhé");
                     if (cu.s === "w") return sy("Khách đang vào chỗ...");
                     if (cu.s === "o") { // nhận order
                        cu.s = "q"; cu.t0 = g.tm; cu.lim = g.cfg.limit;
                        sy(`${DISH[cu.d]} Khách gọi ${DNAME[cu.d]}`);
                        if (!(H && H.k === "pl" && H.cnt.length)) return; // đang cầm sẵn món thì giao luôn
                     }
                     if (cu.s === "q") { // bưng món
                        if (!H || H.k !== "pl") return sy(`Khách đang chờ ${DISH[cu.d]} ${DNAME[cu.d]} - hãy bưng món ra!`);
                        const dish = dishOf(H);
                        if (!dish) return sy("Món chưa hoàn chỉnh!");
                        if (dish !== cu.d) return sy(`Khách này gọi ${DISH[cu.d]} ${DNAME[cu.d]} cơ!`);
                        cu.f = Math.max(0, 1 - (g.tm - cu.t0) / cu.lim); // độ hài lòng lúc nhận món (quyết định tiền boa)
                        cu.s = "e"; cu.t0 = g.tm; cu.lim = 0;
                        g.done++; c.del++; c.hold = null;
                        say(mp ? `${DISH[dish]} ${CHEFS[ci]} bưng món cho khách!` : `${DISH[dish]} Khách đang ăn...`);
                        return;
                     }
                     if (cu.s === "e") sy("Khách đang ăn, chờ chút nhé!");
                  }
                  function update(dt) {
                     const g = G, cf = g.cfg;
                     g.tm += dt;
                     if (g.tm < 0) return;
                     if (g.tm >= cf.time) return finish();
                     g.chefs.forEach((c, ci) => {
                        if (c.gone) return;
                        if (c.path.length) { // di chuyển
                           let stp = CK_SPEED * dt;
                           while (c.path.length && stp > 0) { // đi hết quãng đường của khung hình này (chạy nhanh có thể qua nhiều ô)
                              const [tx, ty] = c.path[0], dx = tx + 0.5 - c.x, dy = ty + 0.5 - c.y, d = Math.hypot(dx, dy);
                              if (d <= stp) { c.x = tx + 0.5; c.y = ty + 0.5; stp -= d; c.path.shift(); if (!c.path.length) { arrive(ci); break; } }
                              else { c.x += (dx / d) * stp; c.y += (dy / d) * stp; stp = 0; }
                           }
                        } else if (c.work) { // đứng yên cạnh thớt/bồn thì mới làm việc (nhiều người cùng làm 1 chỗ thì nhanh hơn)
                           const w = c.work, s = S(w.x, w.y);
                           if (w.k === "chop") {
                              if (s.st === "chop") {
                                 s.prog += dt / CK_CHOP;
                                 if (s.prog >= 1) {
                                    s.item = { k: "c", t: s.item.t }; s.st = "cut"; s.prog = 0; c.work = null; c.chop++;
                                    if (!c.hold) { c.hold = s.item; s.item = null; s.st = null; }
                                 }
                              } else c.work = null;
                           } else {
                              if (s.dirty > 0) {
                                 s.prog += dt / CK_WASH;
                                 if (s.prog >= 1) { s.dirty--; g.rack++; s.prog = 0; c.wash++; if (s.dirty <= 0) c.work = null; }
                              } else c.work = null;
                           }
                        }
                     });
                     // nồi súp (chạy cả khi không có người đứng cạnh)
                     for (const k in g.cell) {
                        const P = g.cell[k].pot;
                        if (!P) continue;
                        if (P.st === "cook") { P.prog += dt / CK_COOK; if (P.prog >= 1) { P.st = "done"; P.prog = 0; say(`${DISH[P.d]} ${DNAME[P.d]} đã chín, múc ra đĩa mau!`); } }
                        else if (P.st === "done") { P.prog += dt / CK_BURN; if (P.prog >= 1) { P.st = "burnt"; P.prog = 0; say("🔥 Món cháy rồi! Chạm nồi để dọn"); } }
                     }
                     // đĩa bẩn quay về bồn rửa
                     g.dirtyQ = g.dirtyQ.filter((tm) => { if (tm <= g.tm) { for (const k in g.cell) if (g.cell[k].dirty !== undefined) { g.cell[k].dirty++; break; } return false; } return true; });
                     // khách hàng: đi vào -> chờ gọi món -> chờ món -> ăn -> đi ra (để lại tiền + đĩa bẩn trên bàn)
                     const olim = Math.max(10, Math.round(cf.limit * CK_ORDER_RATIO));
                     g.tbls.forEach((tb) => {
                        const cu = tb.c;
                        if (!cu) return;
                        const el = g.tm - cu.t0;
                        if (cu.s === "w") { if (el >= CK_WALK) { cu.s = "o"; cu.t0 = g.tm; cu.lim = olim; } }
                        else if (cu.s === "o" || cu.s === "q") {
                           if (el >= cu.lim) { cu.s = "l"; cu.t0 = g.tm; cu.a = 1; g.miss++; g.stars = Math.max(0, g.stars - 1); say("😠 Khách bỏ về! Mất 1 điểm uy tín"); }
                        } else if (cu.s === "e") {
                           if (el >= CK_EAT) {
                              const tip = tipOf(cu.f);
                              tb.coin = payOf(cu); tb.dirty = 1; cu.s = "l"; cu.t0 = g.tm;
                              say(`${cu.f >= 0.6 ? "😊" : cu.f >= 0.3 ? "😐" : "😤"} Khách ăn xong${tip ? " (+" + tip + " tiền boa)" : ""} - chạm bàn để thu tiền!`);
                           }
                        } else if (cu.s === "l") { if (el >= CK_LEAVE) tb.c = null; }
                     });
                     if (g.stars <= 0) { g.closed = 1; return finish(); } // hết uy tín: đóng cửa
                     if (g.tm >= g.nextO) { // khách mới vào bàn trống (bàn còn tiền / đĩa bẩn chưa dọn thì chưa tính là trống)
                        const free = g.tbls.filter((tb) => !tb.c && !tb.coin && !tb.dirty);
                        if (free.length) {
                           const tb = free[Math.floor(Math.random() * free.length)];
                           const fixed = g.oid <= (cf.n > 1 ? cf.start : 2); // các khách đầu ván gọi xen kẽ salad / súp cho dễ làm quen
                           const d = fixed ? (g.oid % 2 ? "salad" : "soup") : DISHES[Math.floor(Math.random() * DISHES.length)];
                           tb.c = { e: CUST[Math.floor(Math.random() * CUST.length)], s: "w", d, t0: g.tm, lim: 0 };
                           g.oid++;
                           g.nextO = g.tm + (g.oid <= cf.start ? cf.quick : cf.gap + (Math.random() * 4 - 2));
                           say("🚪 Có khách mới vào!");
                        } else g.nextO = g.tm + 2;
                     }
                  }
                  function tick() {
                     const g = G;
                     if (!g || g.over) return;
                     const now = performance.now(), dt = Math.min(0.1, (now - g.last) / 1000);
                     g.last = now;
                     update(dt);
                  }
                  function snap() {
                     const g = G;
                     return rnd({ t: "s", sq: ++g.sq, tm: g.tm, cell: g.cell, rack: g.rack, gold: g.gold, done: g.done, miss: g.miss, msg: g.msg, msgT: g.msgT,
                        stars: g.stars, tbls: g.tbls.map((tb) => ({ c: tb.c ? { e: tb.c.e, s: tb.c.s, d: tb.c.d, t0: tb.c.t0, lim: tb.c.lim, a: tb.c.a || 0 } : null, coin: tb.coin, dirty: tb.dirty })),
                        chefs: g.chefs.map((c) => ({ x: c.x, y: c.y, hold: c.hold, work: c.work, msg: c.msg, msgT: c.msgT, gone: c.gone })) });
                  }
                  function finish() {
                     const g = G;
                     if (!g || g.over) return;
                     g.over = 1; clearInterval(g.i1); clearInterval(g.i2);
                     let unc = 0; // tiền còn trên bàn (và khách đã được phục vụ nhưng chưa kịp trả) lúc hết giờ: vẫn tính vào thu nhập
                     g.tbls.forEach((tb) => { if (tb.coin > 0) { unc += tb.coin; tb.coin = 0; } else if (tb.c && tb.c.s === "e") unc += payOf(tb.c); });
                     g.gold += unc;
                     const cf = g.cfg, solo = cf.n <= 1, live = g.chefs.filter((c) => !c.gone).length || 1, reached = cf.goal > 0 && g.done >= cf.goal;
                     const r = g.chefs.map((c, i) => {
                        const idle = !solo && c.nact < CK_MIN_ACT;
                        let gold = 0;
                        if (!c.gone && g.done > 0 && !idle) gold = Math.min(CK_MAX_GOLD, Math.round((g.gold * cf.share) / live) + (reached ? cf.bonus : 0));
                        return { u: c.u, n: c.n, e: CHEFS[i], del: c.del, col: c.col, chop: c.chop, wash: c.wash, g: gold, gone: c.gone, idle: idle ? 1 : 0 };
                     });
                     const m = { t: "end", r, n: cf.n, done: g.done, miss: g.miss, goal: cf.goal, reached: reached ? 1 : 0, bonus: cf.bonus, stars: Math.max(0, g.stars), smax: cf.stars, closed: g.closed ? 1 : 0, unc };
                     if (net && net.host && !net.solo) bcast(m);
                     ended = true;
                     showEnd(m);
                  }

                  // ---------- BẮT ĐẦU / HIỂN THỊ ----------
                  window.ckSolo = function () {
                     leave();
                     net = { host: true, solo: 1, peers: {}, code: "-" };
                     startGame([{ u: uid(), n: myName() }], cfgOf(1));
                  };
                  window.ckStart = function () { // chủ phòng bấm Bắt đầu
                     if (!net || !net.host || net.solo || G) return;
                     const ps = openPeers();
                     if (!ps.length) return;
                     const list = [{ u: uid(), n: myName() }].concat(ps.map((u) => ({ u, n: net.peers[u].n })));
                     window.FB.setDoc(window.FB.doc(db, "bm_rooms", net.code), { status: "playing" }, { merge: true }).catch(() => {});
                     startGame(list, cfgOf(list.length));
                  };
                  window.ckRematch = function () { // chơi lại cùng phòng: về sảnh phòng, ai còn kết nối thì ở lại
                     if (!net || !net.host || net.solo) return;
                     if (G) { clearInterval(G.i1); clearInterval(G.i2); }
                     Object.keys(net.peers).forEach((u) => { const P = net.peers[u]; if (!P.ch || P.ch.readyState !== "open") delete net.peers[u]; });
                     G = null; V = null; ended = false; playing = false;
                     window.FB.setDoc(window.FB.doc(db, "bm_rooms", net.code), { status: "open" }, { merge: true }).catch(() => {});
                     showLobbyUI();
                     sendLobby();
                  };
                  function startGame(list, cf) {
                     mkGame(list, cf);
                     meta = G.chefs.map((c, i) => ({ n: c.n, e: CHEFS[i] }));
                     me = 0; CF = cf;
                     if (!net.solo) list.forEach((l, i) => { if (i > 0) { try { net.peers[l.u].ch.send(JSON.stringify({ t: "start", you: i, pl: meta, cfg: cf })); } catch (e) {} } });
                     beginView();
                     G.last = performance.now();
                     G.i1 = setInterval(tick, 33);
                     if (!net.solo) G.i2 = setInterval(() => { if (G && !G.over) bcast(snap()); }, 50);
                  }
                  function beginView() {
                     credited = false; ended = false; playing = true; V = null; DP = []; lastSq = -1;
                     try { navigator.wakeLock && navigator.wakeLock.request("screen"); } catch (e) {}
                     $("ckLobby").style.display = "none";
                     $("ckRes").style.display = "none";
                     $("ckPlay").style.display = "block";
                     cancelAnimationFrame(raf);
                     loop();
                  }
                  const view = () => (net && !net.host ? V : G); // người vào phòng vẽ theo ảnh chụp từ chủ phòng, còn lại vẽ theo ván đang chạy
                  function loop() {
                     if (!playing) return;
                     raf = requestAnimationFrame(loop);
                     const w = view();
                     if (!w) return;
                     draw(w);
                     const now = performance.now();
                     if (now - hudT > 140) { hudT = now; hud(w); }
                  }
                  const cv = $("ckCv");
                  cv.onpointerdown = (e) => {
                     e.preventDefault();
                     if (!playing) return;
                     const r = cv.getBoundingClientRect(), k = cv.width / (r.width || 1);
                     const gx = Math.floor(((e.clientX - r.left) * k - geo.ox) / geo.T), gy = Math.floor(((e.clientY - r.top) * k - geo.oy) / geo.T);
                     if (net && !net.host) { try { if (net.ch && net.ch.readyState === "open") net.ch.send(JSON.stringify({ t: "tap", x: gx, y: gy })); } catch (x) {} }
                     else tap(0, gx, gy);
                  };
                  cv.oncontextmenu = (e) => e.preventDefault();
                  function hud(w) {
                     const cf = CF, mp = cf.n > 1, left = Math.max(0, cf.time - Math.max(0, w.tm));
                     const mine = mp ? Math.min(CK_MAX_GOLD, Math.round((w.gold * cf.share) / cf.n)) : Math.min(CK_MAX_GOLD, w.gold);
                     $("ckStat").innerHTML = `<span>⏱ ${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, "0")}</span><span>🪙 ${mp ? "~" : ""}${mine}</span><span>${mp ? "🎯" : "✅"} ${w.done}${mp ? "/" + cf.goal : ""}</span><span>${"⭐".repeat(Math.max(0, w.stars || 0))}${"☆".repeat(Math.max(0, cf.stars - Math.max(0, w.stars || 0)))}</span>`;
                     $("ckOrders").innerHTML = ""; // đơn hàng nay hiện ngay trên đầu khách
                     const b = $("ckBan"), mc = w.chefs[me] || {};
                     let txt = "";
                     if (w.tm < 0) txt = "Sẵn sàng... " + Math.ceil(-w.tm);
                     else {
                        const a = w.tm - (mc.msgT === undefined ? -99 : mc.msgT) < 2.6 && mc.msg ? mc : null, g2 = w.tm - w.msgT < 2.6 && w.msg ? w : null;
                        const pick = a && g2 ? (mc.msgT >= w.msgT ? mc : w) : a || g2; // lấy thông báo mới nhất (riêng hoặc chung)
                        if (pick) txt = pick.msg;
                     }
                     if (txt) { b.style.display = "block"; b.textContent = txt; } else b.style.display = "none";
                  }
                  function draw(w) {
                     const dpr = Math.min(2, window.devicePixelRatio || 1), cw = Math.round((cv.clientWidth || 320) * dpr), ch = Math.round((cv.clientHeight || 560) * dpr);
                     if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
                     const topPad = 54 * dpr, botPad = 20 * dpr, T = Math.floor(Math.min(cw / COLS, (ch - topPad - botPad) / ROWS));
                     const ox = Math.round((cw - T * COLS) / 2), oy = Math.round(topPad + (ch - topPad - botPad - T * ROWS) / 2);
                     geo = { ox, oy, T };
                     const c = cv.getContext("2d"), host = !net || net.host, mp = CF.n > 1;
                     const now = performance.now(), dtD = Math.min(0.1, (now - (drawT || now)) / 1000);
                     drawT = now;
                     c.setTransform(1, 0, 0, 1, 0, 0);
                     c.clearRect(0, 0, cw, ch);
                     c.textAlign = "center"; c.textBaseline = "middle";
                     const E = (e, x, y, sz) => { const sp = window.__emoSprite(e, sz * T); c.drawImage(sp, ox + x * T - sp.width / 2, oy + y * T + T * 0.04 - sp.height / 2); };
                     const bar = (x, y, f, col) => { c.fillStyle = "rgba(0,0,0,.35)"; c.fillRect(ox + (x + 0.1) * T, oy + (y + 0.84) * T, 0.8 * T, 0.12 * T); c.fillStyle = col; c.fillRect(ox + (x + 0.1) * T, oy + (y + 0.84) * T, 0.8 * T * Math.min(1, Math.max(0, f)), 0.12 * T); };
                     const item = (it, x, y, sz) => {
                        if (!it) return;
                        if (it.k === "r") E(VEGE[it.t], x, y, sz);
                        else if (it.k === "c") { E(VEGE[it.t], x, y, sz * 0.85); E("🔪", x + 0.2 * sz, y + 0.2 * sz, sz * 0.5); }
                        else {
                           E(PLATE, x, y, sz);
                           if (POTD[it.cnt[0]]) E(DISH[POTD[it.cnt[0]]], x, y, sz * 0.75);
                           else it.cnt.forEach((t, i) => E(VEGE[t], x + (it.cnt.length > 1 ? (i ? 0.17 : -0.17) * sz : 0), y, sz * 0.5));
                        }
                     };
                     for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
                        const m = MAP[y][x];
                        c.fillStyle = m === "." && y >= DINE ? ((x + y) % 2 ? "#fff8e1" : "#ffecb3") : m === "." || m === "T" ? ((x + y) % 2 ? "#f3dfbd" : "#ecd2a6") : BG[m];
                        c.fillRect(ox + x * T, oy + y * T, T + 1, T + 1);
                        if (m === "." || m === "T" || m === "w") continue;
                        if (m === "d") { E("🚪", x + 0.5, y + 0.55, 0.95); continue; }
                        c.strokeStyle = "rgba(0,0,0,.12)"; c.lineWidth = 2; c.strokeRect(ox + x * T + 1, oy + y * T + 1, T - 2, T - 2);
                        const s = w.cell[x + "," + y];
                        if (VEGE[m]) E(VEGE[m], x + 0.5, y + 0.5, 0.95);
                        else if (m === "n") item(s.item, x + 0.5, y + 0.5, 0.85);
                        else if (m === "b") {
                           if (!s.item) { c.globalAlpha = 0.55; E("🔪", x + 0.5, y + 0.5, 0.85); c.globalAlpha = 1; }
                           else { item(s.item, x + 0.5, y + 0.45, 0.85); if (s.st === "chop") bar(x, y, s.prog, "#ff7043"); }
                        } else if (m === "s") {
                           const P = s.pot;
                           if (P.st === "done") { E(DISH[P.d] || DISH.soup, x + 0.5, y + 0.5, 1); bar(x, y, P.prog, "#e53935"); }
                           else if (P.st === "burnt") { E("🥘", x + 0.5, y + 0.55, 0.85); E("💨", x + 0.5, y + 0.2, 0.7); }
                           else {
                              c.globalAlpha = P.it.length || P.st === "cook" ? 1 : 0.5; E("🥘", x + 0.5, y + 0.5, 0.9); c.globalAlpha = 1;
                              P.it.forEach((t, i) => E(VEGE[t], x + (P.it.length > 1 ? (i ? 0.72 : 0.28) : 0.5), y + 0.3, 0.45));
                              if (P.st === "cook") { E("🔥", x + 0.2, y + 0.8, 0.45); bar(x, y, P.prog, "#43a047"); }
                           }
                        } else if (m === "r") {
                           E(PLATE, x + 0.5, y + 0.5, 0.9);
                           c.font = `bold ${Math.round(T * 0.34)}px sans-serif`; c.fillStyle = "#333"; c.fillText(String(w.rack), ox + (x + 0.82) * T, oy + (y + 0.82) * T);
                        } else if (m === "k") {
                           E("🚰", x + 0.5, y + 0.45, 0.8);
                           if (s.dirty > 0) { E(PLATE, x + 0.25, y + 0.75, 0.45); c.font = `bold ${Math.round(T * 0.34)}px sans-serif`; c.fillStyle = "#b71c1c"; c.fillText("x" + s.dirty, ox + (x + 0.72) * T, oy + (y + 0.75) * T); if (s.prog > 0) bar(x, y, s.prog, "#039be5"); }
                        } else if (m === "x") E(TRASH, x + 0.5, y + 0.5, 0.9);
                     }
                     // bàn ăn + khách hàng (khách vẽ trước, mặt bàn vẽ đè lên để nhìn như đang ngồi sau bàn)
                     const bub = (x, y, em) => { c.fillStyle = "#fff"; c.strokeStyle = "rgba(0,0,0,.28)"; c.lineWidth = 2; c.beginPath(); c.arc(ox + x * T, oy + y * T, T * 0.33, 0, 7); c.fill(); c.stroke(); E(em, x, y, 0.5); };
                     const MOOD = (f) => (f > 0.5 ? "😊" : f > 0.25 ? "😐" : "😠");
                     TABLES.forEach((p, i) => {
                        const tb = (w.tbls && w.tbls[i]) || { c: null, coin: 0, dirty: 0 }, x = p[0], y = p[1], cu = tb.c;
                        let px = x + 0.5, py = y + 0.38, el = 0;
                        if (cu) {
                           el = Math.max(0, w.tm - cu.t0);
                           if (cu.s === "w") { const f = Math.min(1, el / CK_WALK); px = DOOR[0] + (px - DOOR[0]) * f; py = DOOR[1] + (py - DOOR[1]) * f; }
                           else if (cu.s === "l") { const f = Math.min(1, el / CK_LEAVE); px = px + (DOOR[0] - px) * f; py = py + (DOOR[1] - py) * f; }
                           E(cu.e, px, py - (cu.s === "w" || cu.s === "l" ? Math.abs(Math.sin(el * 10)) * 0.08 : 0), 0.85);
                        }
                        const tx = ox + (x + 0.06) * T, ty = oy + (y + 0.58) * T, tw = 0.88 * T, th = 0.36 * T;
                        c.fillStyle = "#a1887f"; c.strokeStyle = "#6d4c41"; c.lineWidth = 2;
                        c.fillRect(tx, ty, tw, th); c.strokeRect(tx, ty, tw, th);
                        c.globalAlpha = 1;
                        if (cu && cu.s === "e") E(DISH[cu.d], x + 0.5, y + 0.74, 0.5);
                        if (tb.dirty) E(PLATE, x + 0.22, y + 0.76, 0.4);
                        if (tb.coin > 0) {
                           const bo = Math.sin(w.tm * 6) * 0.05;
                           E("🪙", x + 0.68, y + 0.7 + bo, 0.55);
                           c.font = `bold ${Math.round(T * 0.3)}px sans-serif`; c.lineWidth = 3; c.strokeStyle = "#fff"; c.fillStyle = "#e65100";
                           c.strokeText("+" + tb.coin, ox + (x + 0.65) * T, oy + (y + 0.22 + bo) * T); c.fillText("+" + tb.coin, ox + (x + 0.65) * T, oy + (y + 0.22 + bo) * T);
                        }
                        if (!cu) return;
                        if (cu.s === "o" || cu.s === "q") {
                           const f = Math.max(0, 1 - el / cu.lim);
                           const bx = px + (f < 0.25 ? Math.sin(w.tm * 30) * 0.04 : 0);
                           bub(bx, py - 0.95, cu.s === "o" ? "💬" : DISH[cu.d]);
                           if (cu.s === "q") { // gợi ý nguyên liệu dưới bong bóng
                              const hs = DREC[cu.d], hw = hs.length * 0.25 + 0.08;
                              c.fillStyle = "rgba(255,255,255,.92)"; c.fillRect(ox + (bx - hw / 2) * T, oy + (py - 0.62) * T, hw * T, 0.26 * T);
                              hs.forEach((e, k) => E(e, bx - hw / 2 + 0.165 + k * 0.25, py - 0.49, 0.24));
                           }
                           E(MOOD(f), px + 0.4, py + 0.02, 0.4);
                           bar(x, y, f, f > 0.5 ? "#43a047" : f > 0.25 ? "#fb8c00" : "#e53935");
                        } else if (cu.s === "e") E("😋", px + 0.4, py + 0.02, 0.4);
                        else if (cu.s === "l") E(cu.a ? "😠" : "😊", px + 0.4, py + 0.02, 0.4);
                     });
                     // các đầu bếp (người vào phòng vẽ mượt dần theo ảnh chụp mới nhất)
                     const order = w.chefs.map((q, i) => i).sort((a, b) => w.chefs[a].y - w.chefs[b].y);
                     order.forEach((i) => {
                        const q = w.chefs[i];
                        if (q.gone) return;
                        let x = q.x, y = q.y;
                        if (!host) {
                           const d = DP[i] || (DP[i] = { x, y });
                           if (Math.hypot(x - d.x, y - d.y) > 3) { d.x = x; d.y = y; } else { const k = Math.min(1, dtD * 16); d.x += (x - d.x) * k; d.y += (y - d.y) * k; }
                           x = d.x; y = d.y;
                        }
                        c.fillStyle = "rgba(0,0,0,.18)"; c.beginPath(); c.ellipse(ox + x * T, oy + (y + 0.38) * T, T * 0.3, T * 0.12, 0, 0, 7); c.fill();
                        if (mp) { c.strokeStyle = COL[i]; c.lineWidth = Math.max(2, T * 0.07); c.beginPath(); c.ellipse(ox + x * T, oy + (y + 0.38) * T, T * 0.3, T * 0.12, 0, 0, 7); c.stroke(); }
                        E(CHEFS[i], x, y, 1.0);
                        if (q.hold) item(q.hold, x, y - 0.7, 0.7);
                        if (q.work) E(q.work.k === "chop" ? "🔪" : "💦", x + 0.45, y - 0.4, 0.5);
                        if (mp) { // nhãn tên theo màu từng người
                           const nm = i === me ? "Bạn" : shortName(meta[i] && meta[i].n);
                           c.font = `bold ${Math.round(T * 0.26)}px sans-serif`;
                           const tw = c.measureText(nm).width + T * 0.22;
                           c.fillStyle = COL[i]; c.fillRect(ox + x * T - tw / 2, oy + (y + 0.5) * T, tw, T * 0.3);
                           c.fillStyle = "#fff"; c.fillText(nm, ox + x * T, oy + (y + 0.65) * T);
                        }
                     });
                  }
                  const starTxt = (m) => "⭐".repeat(Math.max(0, m.stars || 0)) + "☆".repeat(Math.max(0, (m.smax || 0) - (m.stars || 0)));
                  const uncTxt = (m) => (m.unc > 0 ? `<br>💰 Tiền còn trên bàn lúc hết giờ (đã tính vào thu nhập): <b>+${m.unc}</b> 🪙` : "");
                  function showEnd(m) {
                     playing = false;
                     cancelAnimationFrame(raf);
                     $("ckPlay").style.display = "none";
                     $("ckLobby").style.display = "none";
                     const solo = !m.n || m.n <= 1, mine = (m.r || []).find((r) => r.u === uid());
                     let extra = "";
                     if (!credited && mine) {
                        credited = true;
                        if (mine.g > 0) {
                           const gr = coopGrantGold("ck", mine.g, CK_DAILY_GOLD_CAP);
                           extra = coopRewardNote(gr);
                           renderStats();
                           save();
                           if (gr.given > 0) {
                              showFloatingEffect("+" + gr.given + " 🪙 Vàng", "#fb8c00");
                              if (typeof flushSaveToCloud === "function") flushSaveToCloud(true, 0);
                           }
                        } else extra = m.done <= 0 ? (solo ? " Chưa giao được món nào nên chưa có vàng." : " Cả đội chưa giao được món nào nên chưa có vàng.") : mine.idle ? " Bạn chưa phụ giúp đội (thao tác quá ít) nên không được chia vàng." : "";
                     }
                     const res = $("ckRes");
                     if (m.lost) {
                        res.innerHTML = `<div style="font-size:16px;font-weight:700">${WARN} Mất kết nối với chủ phòng.</div><div style="margin-top:10px"><button class="primary" onclick="ckLeave()">Về sảnh</button></div>`;
                     } else if (solo) {
                        res.innerHTML = `<div style="font-size:16px;font-weight:700">${m.closed ? "🚪 Nhà hàng đóng cửa vì hết uy tín!" : "🏁 Hết giờ!"}${extra}</div>
               <div style="margin:10px 0;font-size:14px;line-height:1.7">✅ Đã giao: <b>${m.done}</b> món<br>😤 Khách bỏ về: <b>${m.miss}</b><br>⭐ Uy tín: <b>${starTxt(m)}</b>${uncTxt(m)}<br>🪙 Vàng ván này: <b>${mine ? mine.g : 0}</b></div>
               ${coopDailyLine(coopDailyInfo("ck", CK_DAILY_GOLD_CAP))}
               <div style="margin-top:10px"><button class="primary" onclick="ckSolo()">🔁 Chơi lại</button> <button class="ghost" onclick="ckLeave()">Về sảnh</button></div>`;
                     } else {
                        const rows = (m.r || []).map((r, i) => `<tr><td style="text-align:left"><span style="color:${COL[i]}">●</span> ${r.e} ${esc(r.n)}${r.u === uid() ? " (bạn)" : ""}${r.gone ? " (đã thoát)" : ""}</td><td>${r.del}</td><td>${r.col || 0}</td><td>${r.chop}</td><td>${r.wash}</td><td>${r.g ? r.g + " 🪙" : "-"}</td></tr>`).join("");
                        const isHost = net && net.host;
                        res.innerHTML = `<div style="font-size:16px;font-weight:700">${m.closed ? "🚪 Nhà hàng đóng cửa vì hết uy tín!" : "🏁 Hết giờ!"}${extra}</div>
               <div style="margin:10px 0;font-size:14px;line-height:1.7">✅ Cả đội đã giao: <b>${m.done}</b> món<br>🎯 Mục tiêu ${m.goal} món: <b>${m.reached ? "ĐẠT! +" + m.bonus + " 🪙 mỗi người" : "chưa đạt"}</b><br>😤 Khách bỏ về: <b>${m.miss}</b><br>⭐ Uy tín: <b>${starTxt(m)}</b>${uncTxt(m)}</div>
               <table class="ck-tb"><tr><th style="text-align:left">Người chơi</th><th>Giao</th><th>Thu</th><th>Thái</th><th>Rửa</th><th>Vàng</th></tr>${rows}</table>
               ${coopDailyLine(coopDailyInfo("ck", CK_DAILY_GOLD_CAP))}
               <div style="margin-top:10px">${isHost ? `<button class="primary" onclick="ckRematch()">🔁 Chơi lại cùng phòng</button> ` : `<div style="font-size:12px;color:var(--muted);margin-bottom:6px">Chủ phòng có thể bấm Chơi lại để cả phòng chơi tiếp.</div>`}<button class="ghost" onclick="ckLeave()">Về sảnh</button></div>`;
                     }
                     res.style.display = "block";
                  }
               })();

               // =====================================================
               // ===== 🪙 ĐẨY XU (coin pusher): thả xu, bàn trượt đẩy xu rơi khỏi mép = nhận vàng; tối đa 3000 🪙/ngày/người =====
               // =====================================================
               (function () {
                  // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (chỉnh ở đây) <<<<<<<<<<<<<<<<
                  const CP_DAILY_GOLD_CAP = 2000; // Vàng tối đa MỖI NGƯỜI nhận từ trò này trong 1 ngày (reset 00h00 giờ VN, đồng bộ mây cùng save)
                  const CP_AMMO_MAX = 15; // Số xu miễn phí tối đa tích trữ được (thả xu KHÔNG tốn vàng của người chơi)
                  const CP_AMMO_REGEN = 5; // Mỗi bao nhiêu giây hồi 1 xu (6s => 600 xu/giờ)
                  const CP_VAL = [1, 5, 25]; // Vàng khi xu rơi ra: [xu thường, xu vàng, kim cương]
                  const CP_DROP_P = [0.95, 0.04, 0.01]; // Tỉ lệ xu bạn thả ra là: thường / vàng / kim cương (trung bình ≈ 1.4 🪙 mỗi xu)
                  const CP_SEED = 25; // Số xu có sẵn trên bàn khi mở máy
                  // --- Thẻ bài (bộ sưu tập) ---
                  const CP_CARD_EVERY = 15; // Cứ 12 lần thả xu, máy tặng thêm 1 thẻ bài rơi vào bàn (thẻ chỉ có hình cây đã mở khóa theo cấp độ)
                  const CP_SET_SIZE = 3; // Đủ bao nhiêu thẻ cùng loại thì đổi quà
                  const CP_SET_SEEDS = 2; // Quà mỗi bộ: số hạt giống (cùng loại với thẻ)
                  const CP_SEED_DAILY_CAP = 10; // Tối đa hạt giống MỖI LOẠI nhận từ thẻ bài trong 1 ngày (reset 00h00 giờ VN)
                  // --- Tháp xu ---
                  const CP_TOWER_EVERY = 40; // Cứ 40 lần thả xu thì có 1 tháp xu mới xuất hiện (nếu bàn chưa có tháp)
                  const CP_TOWER_HP = 300; // Độ vững của tháp: tháp bị xô đẩy tổng cộng bao nhiêu thì đổ (càng lớn càng lâu đổ). Tháp cũng đổ khi bị đẩy tới sát mép bàn
                  const CP_TOWER_COINS = 10; // Số xu đổ ra khi tháp sập
                  const CP_TOWER_P = [0.85, 0.12, 0.03]; // Tỉ lệ xu thường / vàng / kim cương trong tháp
                  const CP_TOWER_CARDS = 1; // Số thẻ bài kèm theo khi tháp sập
                  const CP_TOWER_MIN_DROPS = 9; // Tháp xu lúc MỞ MÁY luôn đầy máu, ở xa mép: người chơi phải thả ít nhất chừng này xu thì tháp mới có thể đổ (đi ra vào lại không làm tháp gần mép được)
                  const CP_TOWER_START_Y = 120; // Vị trí đứng ban đầu của tháp (càng nhỏ càng sát bàn đẩy, càng xa mép). Mép bàn = 240
                  const CP_TOWER_LOCK_MAXY = 210; // Trong lúc chưa đủ CP_TOWER_MIN_DROPS, tháp không bị đẩy xuống quá vị trí này (tháp đổ khi y > 220)
                  // Vật lý: FW x FH là mặt bàn, R là bán kính xu, MAXC là số xu tối đa trên bàn
                  const FW = 300, FH = 240, R = 12, MAXC = 110, PY0 = 28, PY1 = 110, PERIOD = 3.4;
                  // --- 🎡 Tầng trên + Vòng quay may mắn (xu rơi khỏi mép tầng trên chạy qua vòng quay, vòng quay tuôn xu xuống tầng dưới) ---
                  const UH = 110, U0 = 14, U1 = 62, UPER = 2.6; // Tầng trên: chiều dài bàn, tầm chạy của bàn đẩy, chu kỳ (giây)
                  const T2 = 202, WX = FW / 2, WY = 156, WR = 42, MAXU = 42; // T2: nơi bắt đầu tầng dưới; WX/WY/WR: tâm + bán kính vòng quay; MAXU: số xu tối đa trên tầng trên
                  const TAU = Math.PI * 2;
                  // Ô vòng quay: [nhãn, TRỌNG SỐ (tỉ lệ ra), số xu tuôn ra, loại xu (0 thường, 1 vàng, 2 kim cương, 3 = mưa xu JACKPOT)]
                  // Trung bình ≈ 2.1 🪙 vàng cho mỗi xu rơi vào vòng quay (CHỈNH TRỌNG SỐ để tăng/giảm độ "chảy" xu; giới hạn vàng/ngày vẫn áp dụng như cũ)
                  const CP_WHEEL = [["+1", 80, 1, 0], ["+2", 28, 2, 0], ["+3", 10, 3, 0], ["+5", 2, 5, 0], ["\u2b50", 6, 1, 1], ["💎", 0.8, 1, 2], ["\ud83c\udfb0", 0.2, 10, 3], ["\ud83c\udf08", 1.2, 6, 1], ["\u26a1", 3, 0, 4]]; // \ud83c\udf08 = mưa 6 xu vàng · \u26a1 = SIÊU ĐẨY: xô cả tầng trên về phía trước, kéo theo chuỗi xu rơi vào vòng quay
                  const CP_WSECT = [0, 1, 0, 2, 0, 4, 1, 7, 0, 3, 1, 5, 0, 8, 2, 6]; // thứ tự các ô trên vòng (số = chỉ số trong CP_WHEEL)
                  const CP_WCOL = ["#ef5350", "#ffa726", "#fbc02d", "#66bb6a", "#42a5f5", "#26c6da", "#ab47bc", "#ec407a", "#7c4dff"];
                  const CP_MULT = [1, 2, 3]; // Xu thường / vàng / kim cương rơi vào vòng quay => nhân số xu tuôn ra
                  // >>>>>>>>>>>>>>>> HẾT BIẾN TÙY CHỈNH <<<<<<<<<<<<<<<<

                  const $ = (id) => document.getElementById(id);
                  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
                  const st = document.createElement("style");
                  st.textContent = `#cpCard.cp-full{position:fixed;inset:0;z-index:2147483000;margin:0;border-radius:0;padding:0;overflow:hidden;background:#1a1033}
               #cpCv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none}
               .cp-stat{position:absolute;left:8px;right:100px;top:calc(env(safe-area-inset-top,0px) + 8px);display:flex;gap:6px;flex-wrap:wrap;font-size:13px;font-weight:700;pointer-events:none}
               .cp-stat span{background:rgba(255,255,255,.94);border-radius:10px;padding:3px 9px;color:#4e342e}
               .cp-x{position:absolute;right:8px;top:calc(env(safe-area-inset-top,0px) + 6px);width:38px;height:38px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:18px;z-index:6}
               .cp-hint{position:absolute;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);text-align:center;font-size:15px;font-weight:700;color:#fff;background:rgba(0,0,0,.58);border-radius:14px;padding:9px 12px;pointer-events:none;transition:opacity .3s;opacity:0}
               .cp-ab{right:52px}
               #cpAlbum{display:none;position:absolute;inset:0;z-index:7;background:#fffdf7;color:#3e2723;overflow-y:auto;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px calc(env(safe-area-inset-bottom,0px) + 20px)}
               .cp-row{border:1px solid #e0d6c8;border-radius:12px;padding:8px 10px;margin:8px 0;background:#fff}`;
                  document.head.appendChild(st);
                  const card = document.createElement("div");
                  card.className = "card"; card.id = "cpCard"; card.style.display = "none";
                  card.innerHTML = `<canvas id="cpCv"></canvas><div class="cp-stat" id="cpStat"></div><button class="cp-x cp-ab" id="cpAB" onclick="cpAlbumOpen()">🃏</button><button class="cp-x" id="cpX">X</button><div class="cp-hint" id="cpHint"></div><div id="cpAlbum"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:18px">🃏 Album thẻ bài</b><button class="ghost" onclick="cpAlbumClose()">X Đóng</button></div><div style="font-size:12px;color:#795548;margin:6px 0">Gom đủ <b>${CP_SET_SIZE} thẻ cùng loại</b> để đổi <b>${CP_SET_SEEDS} hạt giống</b> loại đó. Mỗi loại nhận tối đa <b>${CP_SEED_DAILY_CAP} hạt/ngày</b> (reset 00h00). Chỉ có thẻ của cây bạn đã mở khóa theo cấp độ.</div><div id="cpAlbumMsg" style="min-height:20px;font-weight:700;color:#2e7d32"></div><div id="cpAlbumBody"></div></div>`;
                  $("panel-minigame").appendChild(card);
                  const btn = document.createElement("button");
                  btn.className = "mg-app";
                  btn.innerHTML = '<span class="mg-ico">🪙</span><span class="mg-name">Đẩy Xu</span>';
                  btn.onclick = () => window.cpOpen();
                  const apps = document.querySelector("#mgLauncher .mg-apps");
                  apps.insertBefore(btn, apps.firstElementChild);

                  // ---------- THẺ BÀI & ALBUM (thẻ lưu trong state.cpCards; hạt giống nhận/ngày đếm trong state.coopDaily["cps_<mã cây>"]) ----------
                  const dec = (s) => { const t = document.createElement("textarea"); t.innerHTML = s; return t.value; };
                  const unlocked = () => CROPS.filter((c) => state.level >= c.unlock);
                  const cards = () => { if (!state.cpCards || typeof state.cpCards !== "object") state.cpCards = {}; return state.cpCards; };
                  const seedInfo = (id) => coopDailyInfo("cps_" + id, CP_SEED_DAILY_CAP);
                  const rad = (t) => (t === 3 ? 13.5 : t === 4 ? 22 : R);
                  function pickCrop() { // chọn cây cho thẻ: chỉ cây đã mở khóa; ưu tiên 50% cây đang sưu tầm dở để dễ đủ bộ
                     const un = unlocked(); if (!un.length) return null;
                     const have = cards(), part = un.filter((c) => (have[c.id] || 0) > 0 && (have[c.id] || 0) < CP_SET_SIZE);
                     const pool = part.length && Math.random() < 0.5 ? part : un.slice(-8);
                     return pool[Math.floor(Math.random() * pool.length)];
                  }
                  function redeem(id, auto) { // đổi 1 bộ thẻ lấy hạt giống; trả về số hạt nhận được
                     const c = CROPS.find((x) => x.id === id), have = cards();
                     if (!c || state.level < c.unlock || (have[id] || 0) < CP_SET_SIZE) return 0;
                     const info = seedInfo(id), give = Math.min(CP_SET_SEEDS, info.left);
                     if (give <= 0 || (auto && give < CP_SET_SEEDS)) return 0;
                     have[id] -= CP_SET_SIZE; state.coopDaily["cps_" + id] = info.used + give; state.inventory[id] = (state.inventory[id] || 0) + give;
                     renderStats(); save(); if (typeof flushSaveToCloud === "function") flushSaveToCloud(true, 0);
                     return give;
                  }
                  function renderAlbum() {
                     const have = cards();
                     $("cpAlbumBody").innerHTML = unlocked().map((c) => {
                        const n = have[c.id] || 0, info = seedInfo(c.id);
                        const slots = [0, 1, 2].map((i) => `<span style="display:inline-block;width:30px;height:40px;line-height:40px;text-align:center;border-radius:6px;border:2px solid ${n > i ? "#43a047" : "#ccc"};background:${n > i ? "#e8f5e9" : "#f5f5f5"};opacity:${n > i ? 1 : 0.45};font-size:20px">${dec(c.icon)}</span>`).join(" ");
                        let act = "";
                        if (n >= CP_SET_SIZE) act = info.left >= CP_SET_SEEDS ? `<button class="primary" onclick="cpRedeem('${c.id}')">Đổi -> ${CP_SET_SEEDS} hạt 🎁</button>` : info.left > 0 ? `<button class="primary" onclick="cpRedeem('${c.id}')">Đổi → ${info.left} hạt (hôm nay chỉ còn ${info.left})</button>` : `<button disabled>Đã đủ ${CP_SEED_DAILY_CAP} hạt hôm nay</button>`;
                        return `<div class="cp-row"><div style="display:flex;justify-content:space-between;align-items:center"><b>${dec(c.icon)} ${c.name}</b><small>Hạt nhận hôm nay: <b>${info.used}/${CP_SEED_DAILY_CAP}</b></small></div><div style="margin:6px 0">${slots} <b>${Math.min(n, CP_SET_SIZE)}/${CP_SET_SIZE}</b>${n > CP_SET_SIZE ? " <small>(+" + (n - CP_SET_SIZE) + " dư)</small>" : ""}</div>${act}</div>`;
                     }).join("") + `<div style="font-size:12px;color:#795548;margin-top:10px">Lên cấp để mở thêm thẻ của các loại cây mới 🌱</div>`;
                  }
                  window.cpAlbumOpen = () => { $("cpAlbumMsg").textContent = ""; renderAlbum(); $("cpAlbum").style.display = "block"; };
                  window.cpAlbumClose = () => ($("cpAlbum").style.display = "none");
                  window.cpRedeem = (id) => {
                     const c = CROPS.find((x) => x.id === id), g = redeem(id, false);
                     $("cpAlbumMsg").textContent = g > 0 ? `🎁 Đã nhận +${g} hạt ${dec(c.icon)} ${c.name}!` : "Hôm nay bạn đã nhận đủ hạt giống loại này rồi, mai đổi tiếp nhé.";
                     renderAlbum();
                  };

                  // ---------- XU MIỄN PHÍ (tự hồi theo thời gian, lưu trong save) ----------
                  let AM = null;
                  function amLoad() {
                     let o = null;
                     try { if (state.cp && typeof state.cp === "object") o = { a: +state.cp.a, t: +state.cp.t }; } catch (e) {}
                     try { const l = JSON.parse(localStorage.getItem("cp_ammo") || "null"); if (l && isFinite(l.t) && (!o || !isFinite(o.t) || l.t > o.t)) o = { a: +l.a, t: +l.t }; } catch (e) {}
                     AM = o && isFinite(o.a) && isFinite(o.t) ? o : { a: CP_AMMO_MAX, t: nowMs() };
                     state.cp = AM;
                  }
                  function amNow() {
                     const ms = CP_AMMO_REGEN * 1000, el = Math.max(0, nowMs() - AM.t), n = Math.min(CP_AMMO_MAX, Math.max(0, AM.a) + Math.floor(el / ms));
                     return { n, rem: n >= CP_AMMO_MAX ? 0 : Math.ceil((ms - (el % ms)) / 1000) };
                  }
                  function amUse() {
                     const s = amNow(), t = nowMs(), ms = CP_AMMO_REGEN * 1000, el = Math.max(0, t - AM.t);
                     AM.a = s.n - 1; AM.t = s.n >= CP_AMMO_MAX ? t : AM.t + Math.floor(el / ms) * ms; state.cp = AM;
                  }

                  // ---------- VẬT LÝ ----------
                  let W = null, raf = 0, last = 0, hudT = 0, cloudT = 0, flushT = 0, sprites = null, cardSp = {}, geo = { S: 1, ox: 0, oy: 0, dpr: 1 };
                  const pushU = (t) => U0 + (U1 - U0) * (0.5 - 0.5 * Math.cos((2 * Math.PI * t) / UPER));
                  const pushY = (t) => PY0 + (PY1 - PY0) * (0.5 - 0.5 * Math.cos((2 * Math.PI * t) / PERIOD));
                  function relax(cs, seeding, yP) {
                     for (let i = 0; i < cs.length; i++) {
                        const a = cs[i];
                        for (let j = i + 1; j < cs.length; j++) {
                           const b = cs[j], m = a.r + b.r - 0.2, dx = b.x - a.x, dy = b.y - a.y;
                           if (dx > m || dx < -m || dy > m || dy < -m) continue;
                           const d2 = dx * dx + dy * dy;
                           if (d2 < m * m) {
                              const d = Math.sqrt(d2) || 0.001, o = (m - d) / 2, nx = d2 ? dx / d : 0, ny = d2 ? dy / d : 1;
                              a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o;
                           }
                        }
                     }
                     for (const c of cs) {
                        c.x = clamp(c.x, c.r, FW - c.r);
                        if (seeding) c.y = clamp(c.y, c.r, FH - c.r - 4);
                        else if (c.y - c.r < yP) c.y = yP + c.r;
                     }
                  }
                  // Đẩy có hướng: xu phía trước bị đẩy đi, xu phía sau gần như đứng yên => lực của bàn đẩy lan hết chuỗi xu trong 1 lượt
                  function relaxPush(cs, yP) {
                     cs.sort((p, q) => p.y - q.y);
                     for (let it = 0; it < 3; it++) {
                        for (const c of cs) if (c.y - c.r < yP) c.y = yP + c.r;
                        for (let i = 0; i < cs.length; i++) {
                           const a = cs[i];
                           for (let j = i + 1; j < cs.length; j++) {
                              const b = cs[j], dy = b.y - a.y;
                              if (dy > 44) break;
                              const m = a.r + b.r - 0.2, dx = b.x - a.x;
                              if (dx > m || dx < -m || dy > m) continue;
                              const d2 = dx * dx + dy * dy;
                              if (d2 < m * m) {
                                 const d = Math.sqrt(d2) || 0.001, ov = m - d, nx = d2 ? dx / d : 0, ny = d2 ? dy / d : 1, wb = 0.5 + 0.5 * ny, wa = 1 - wb;
                                 a.x -= nx * ov * wa; a.y -= ny * ov * wa; b.x += nx * ov * wb; b.y += ny * ov * wb;
                              }
                           }
                        }
                        for (const c of cs) c.x = clamp(c.x, c.r, FW - c.r);
                     }
                     for (const c of cs) if (c.y - c.r < yP) c.y = yP + c.r;
                  }
                  function rollSeed() { const r = Math.random(); return r < 0.03 ? 2 : r < 0.12 ? 1 : 0; }
                  function mkUp() { // xu có sẵn trên tầng trên (nằm ngoài tầm bàn đẩy lúc đầu)
                     const u = [];
                     for (let i = 0; i < 12; i++) u.push({ x: 20 + (i % 6) * 52 + Math.random() * 10, y: 82 + Math.floor(i / 6) * 20, t: 0, r: R });
                     for (let k = 0; k < 20; k++) relax(u, true, 0);
                     for (const c of u) c.y = Math.min(c.y, UH - 3);
                     return u;
                  }
                  function newTable() {
                     const cs = [];
                     for (let i = 0; i < CP_SEED; i++) cs.push({ x: R + Math.random() * (FW - 2 * R), y: PY1 + 16 + Math.random() * (FH - PY1 - 16 - R - 6), t: rollSeed(), r: R });
                     for (let i = 0; i < 4; i++) { const cr = pickCrop(); if (cr) cs.push({ x: R + Math.random() * (FW - 2 * R), y: PY1 + 16 + Math.random() * (FH - PY1 - 16 - R - 6), t: 3, r: rad(3), id: cr.id }); }
                     const tw0 = { x: 70 + Math.random() * 160, y: CP_TOWER_START_Y, t: 4, r: rad(4), wob: 0, y0: CP_TOWER_START_Y, lock: CP_TOWER_MIN_DROPS };
                     cs.push(tw0);
                     const twx = tw0.x;
                     for (let k = 0; k < 90; k++) { relax(cs, true, 0); tw0.x = twx; tw0.y = CP_TOWER_START_Y; } // giữ tháp đứng yên ở xa mép, xu xung quanh tự dạt ra
                     tw0.wob = 0;
                     return { coins: cs, up: mkUp(), wq: [], wh: { a: 0, s: null }, sp: [], wf: [], pt: [], fall: [], fly: [], pops: [], tm: 0, pend: 0, got: 0, aimX: FW / 2, hold: false, cool: 0, flash: 0, capMsg: false, nDrop: 0, needTower: false };
                  }
                  function hint(msg, sec) {
                     const h = $("cpHint"); h.innerHTML = msg; h.style.opacity = 1; clearTimeout(h._t); h._t = setTimeout(() => (h.style.opacity = 0), (sec || 3) * 1000);
                  }
                  function flush(cloud) {
                     if (!W) return;
                     if (W.pend > 0) {
                        const gr = coopGrantGold("cp", W.pend, CP_DAILY_GOLD_CAP);
                        W.pend = 0; W.got += gr.given; renderStats(); save();
                     }
                     try { localStorage.setItem("cp_ammo", JSON.stringify(AM)); } catch (e) {}
                     if (cloud && typeof flushSaveToCloud === "function") flushSaveToCloud(true, 0);
                  }
                  function payCard(c) {
                     const cr = CROPS.find((x) => x.id === c.id);
                     W.fall.push({ x: c.x, t: 3, id: c.id, a: 0 }); window.SFX&&SFX("card");
                     if (!cr) return;
                     const have = cards(); have[c.id] = (have[c.id] || 0) + 1;
                     W.pops.push({ x: clamp(c.x, 30, FW - 30), y: FH + 14, txt: "🃏 " + dec(cr.icon) + " " + Math.min(have[c.id], CP_SET_SIZE) + "/" + CP_SET_SIZE, col: "#fff", a: 0 });
                     try { navigator.vibrate && navigator.vibrate(10); } catch (e) {}
                     if (have[c.id] >= CP_SET_SIZE) {
                        const g = redeem(c.id, true);
                        hint(g > 0 ? `🎁 Đủ bộ thẻ <b>${cr.name}</b>! Bạn nhận <b>+${g} hạt ${dec(cr.icon)}</b>` : `🃏 Đủ bộ thẻ <b>${cr.name}</b>! Mở Album 🃏 để đổi quà`, 5);
                     }
                  }
                  function collapse(tw) { // tháp xu sập: xu + thẻ bài đổ ra quanh vị trí tháp
                     const i = W.coins.indexOf(tw); if (i < 0) return;
                     W.coins.splice(i, 1);
                     const n = Math.max(0, Math.min(CP_TOWER_COINS, MAXC - W.coins.length));
                     for (let k = 0; k < n; k++) {
                        const r = Math.random(), t = r < CP_TOWER_P[2] ? 2 : r < CP_TOWER_P[2] + CP_TOWER_P[1] ? 1 : 0, a = Math.random() * 6.283, d = 3 + Math.random() * 16;
                        W.coins.push({ x: clamp(tw.x + Math.cos(a) * d, R, FW - R), y: tw.y + Math.sin(a) * d, t, r: R });
                     }
                     const cr = pickCrop();
                     for (let k = 0; k < CP_TOWER_CARDS && cr; k++) W.coins.push({ x: clamp(tw.x + (k % 2 ? 14 : -14), 14, FW - 14), y: tw.y, t: 3, r: rad(3), id: cr.id });
                     W.pops.push({ x: clamp(tw.x, 44, FW - 44), y: Math.max(40, tw.y), txt: "\ud83d\udca5 ĐỔ THÁP!", col: "#ff8a65", a: 0 });
                     W.flash = 0.8; window.SFX&&SFX("boom"); try { navigator.vibrate && navigator.vibrate([20, 30, 40]); } catch (e) {}
                  }
                  function pay(c) {
                     if (c.t === 3) return payCard(c);
                     const val = CP_VAL[c.t], info = coopDailyInfo("cp", CP_DAILY_GOLD_CAP), room = info.left - W.pend, give = Math.max(0, Math.min(val, room));
                     W.pend += give;
                     W.fall.push({ x: c.x, t: c.t, a: 0 }); window.SFX&&SFX(give > 0 ? ["coin", "coin2", "gem"][c.t] : "miss");
                     W.pops.push({ x: clamp(c.x, 24, FW - 24), y: FH + 14, txt: give > 0 ? "+" + give : "0", col: give > 0 ? (c.t === 2 ? "#4dd0e1" : c.t === 1 ? "#ffb300" : "#fff59d") : "#ef9a9a", a: 0 });
                     if (c.t === 2 && give > 0) { W.flash = 1; try { navigator.vibrate && navigator.vibrate(15); } catch (e) {} }
                     if (room - give <= 0 && !W.capMsg) { W.capMsg = true; hint(`🎉 Bạn đã đạt giới hạn <b>${CP_DAILY_GOLD_CAP} 🪙</b> hôm nay! Vẫn chơi vui được nhưng không nhận thêm vàng.`, 7); }
                  }
                  function drop(x) {
                     if (!W || W.cool > 0) return;
                     if (amNow().n <= 0) { window.SFX&&SFX("deny"); hint("Hết xu! Cứ " + CP_AMMO_REGEN + " giây hồi 1 xu, bạn chờ chút nhé 🌱"); return; }
                     if (W.up.length + W.fly.length >= MAXU) { hint("Bàn đầy xu, đợi bớt xu rơi rồi thả tiếp nhé"); return; }
                     amUse(); W.cool = 0.22; window.SFX&&SFX("drop");
                     const r = Math.random(), k = r < CP_DROP_P[2] ? 2 : r < CP_DROP_P[2] + CP_DROP_P[1] ? 1 : 0;
                     W.fly.push({ x: clamp(x, R, FW - R), t: 0, k });
                     W.nDrop++;
                     if (W.nDrop % CP_CARD_EVERY === 0) { const cr = pickCrop(); if (cr && W.up.length + W.fly.length < MAXU) W.fly.push({ x: clamp(x + (Math.random() < 0.5 ? -18 : 18), R, FW - R), t: -0.08, k: 3, id: cr.id }); }
                     if (W.nDrop % CP_TOWER_EVERY === 0) W.needTower = true;
                  }
                  function burst(x, y, n, sp) { // confetti
                     if (W.pt.length > 220) return;
                     for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = sp * (0.3 + Math.random()); W.pt.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, life: 0.7 + Math.random() * 0.6, h: Math.random() * 360 }); }
                  }
                  function spill(oi, m) { // vòng quay dừng: tuôn xu xuống tầng dưới
                     const o = CP_WHEEL[oi], jp = o[3] === 3, n = Math.min(o[2] * m, Math.max(0, MAXC - W.coins.length - W.sp.length));
                     for (let i = 0; i < n; i++) {
                        let k = o[3];
                        if (jp) { const r = Math.random(); k = r < CP_TOWER_P[2] ? 2 : r < CP_TOWER_P[2] + CP_TOWER_P[1] ? 1 : 0; }
                        W.sp.push({ x: R + Math.random() * (FW - 2 * R), t: -i * 0.07, k });
                     }
                     W.pops.push({ x: WX, y: WY - WR - 6, g: 1, txt: jp ? "\ud83c\udfb0 JACKPOT!" : o[3] === 4 ? "\u26a1 SIÊU ĐẨY!" : o[0] === "\ud83c\udf08" ? "\ud83c\udf08 MƯA VÀNG \u00d7" + n : o[3] === 0 ? "+" + n + " xu" : o[0] + (n > 1 ? " \u00d7" + n : ""), col: jp ? "#ff4081" : o[3] === 4 ? "#80d8ff" : o[0] === "\ud83c\udf08" ? "#b9f6ca" : "#fff59d", a: 0 });
                     window.SFX&&SFX(jp ? "jackpot" : o[3] === 0 ? "coinsoft" : "win"); if (jp || o[3] === 2) W.flash = 1;
                     burst(WX, WY, jp ? 70 : o[3] === 0 ? 8 : 28, jp ? 260 : 150);
                     if (jp) W.shake = 0.8;
                     if (o[3] === 4) { W.shake = 0.35; for (const k of W.up) k.y += 30; }
                     try { navigator.vibrate && navigator.vibrate(12); } catch (e) {}
                  }
                  function upperAndWheel(dt, yP, yU) {
                     W.shake = Math.max(0, (W.shake || 0) - dt);
                     for (let i = W.pt.length - 1; i >= 0; i--) { const p = W.pt[i]; p.life -= dt; p.vy += 260 * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.life <= 0) W.pt.splice(i, 1); }
                     relaxPush(W.up, yU);
                     for (let i = W.up.length - 1; i >= 0; i--) { // rơi khỏi mép tầng trên
                        const k = W.up[i]; if (k.y <= UH) continue;
                        W.up.splice(i, 1);
                        if (k.t === 3) W.sp.push({ x: clamp(k.x, 14, FW - 14), t: -0.1, k: 3, id: k.id }); // thẻ bài đi thẳng xuống tầng dưới
                        else W.wf.push({ x: k.x, t: 0, k: k.t });
                     }
                     for (let i = W.wf.length - 1; i >= 0; i--) { const f = W.wf[i]; f.t += dt; if (f.t >= 0.3) { W.wf.splice(i, 1); W.wq.push(CP_MULT[f.k]); } }
                     const h = W.wh;
                     if (!h.s && W.wq.length) { // lấy 1 xu trong hàng chờ => quay vòng, kết quả chọn theo trọng số
                        const m = W.wq.shift(), tot = CP_WHEEL.reduce((a, o) => a + o[1], 0);
                        let r = Math.random() * tot, oi = 0;
                        while (oi < CP_WHEEL.length - 1 && (r -= CP_WHEEL[oi][1]) > 0) oi++;
                        const idx = []; CP_WSECT.forEach((o, i) => { if (o === oi) idx.push(i); });
                        const si = idx[Math.floor(Math.random() * idx.length)], tg = -Math.PI / 2 - (si * TAU) / CP_WSECT.length, d = (((tg - h.a) % TAU) + TAU) % TAU, fast = W.wq.length > 2;
                        window.SFX&&SFX("spin"); h.s = { t: 0, dur: fast ? 0.5 : 1.2, from: h.a, to: h.a + d + TAU * (fast ? 1 : 2), oi, m };
                     }
                     if (h.s) { const s = h.s; s.t += dt; const k = Math.min(1, s.t / s.dur); h.a = s.from + (s.to - s.from) * (1 - Math.pow(1 - k, 3)); if (k >= 1) { h.s = null; spill(s.oi, s.m); } }
                     else h.a += dt * 0.8;
                     for (let i = W.sp.length - 1; i >= 0; i--) { // xu tuôn từ vòng quay rơi xuống tầng dưới
                        const f = W.sp[i]; f.t += dt; if (f.t < 0.4) continue;
                        W.sp.splice(i, 1); const rr = rad(f.k);
                        if (W.coins.length < MAXC) W.coins.push({ x: f.x, y: yP + rr + 1, t: f.k, r: rr, id: f.id });
                     }
                  }
                  const t4 = (c) => c.t === 4;
                  function step(dt) {
                     W.tm += dt; W.cool = Math.max(0, W.cool - dt); W.flash = Math.max(0, W.flash - dt * 2.5); const yU = pushU(W.tm);
                     const yP = pushY(W.tm);
                     for (let i = W.fly.length - 1; i >= 0; i--) {
                        const f = W.fly[i]; f.t += dt;
                        if (f.t >= 0.18) { W.fly.splice(i, 1); const rr = rad(f.k); W.up.push({ x: f.x, y: yU + rr + 1, t: f.k, r: rr, id: f.id }); }
                     }
                     if (W.needTower && !W.coins.some((c) => c.t === 4)) { W.needTower = false; W.coins.push({ x: 60 + Math.random() * 180, y: PY1 + 38, t: 4, r: rad(4), wob: -30 }); }
                     const tw = W.coins.find((c) => t4(c)), px = tw ? tw.x : 0, py = tw ? tw.y : 0;
                     relaxPush(W.coins, yP); upperAndWheel(dt, yP, yU);
                     if (tw) {
                        if (tw.lock && W.nDrop < tw.lock) { if (tw.y > CP_TOWER_LOCK_MAXY) tw.y = CP_TOWER_LOCK_MAXY; tw.wob = 0; } // chưa đủ 30 xu: tháp còn nguyên máu, không đổ
                        else { tw.lock = 0; tw.wob += Math.hypot(tw.x - px, tw.y - py); if (tw.wob >= CP_TOWER_HP || tw.y > FH - 20) collapse(tw); }
                     }
                     for (let i = W.coins.length - 1; i >= 0; i--) if (W.coins[i].y > FH) pay(W.coins.splice(i, 1)[0]);
                     for (let i = W.fall.length - 1; i >= 0; i--) { W.fall[i].a += dt; if (W.fall[i].a > 0.5) W.fall.splice(i, 1); }
                     for (let i = W.pops.length - 1; i >= 0; i--) { const p = W.pops[i]; p.a += dt; p.y -= 38 * dt; if (p.a > 1) W.pops.splice(i, 1); }
                     if (W.hold) drop(W.aimX);
                  }

                  // ---------- VẼ ----------
                  const cv = $("cpCv"), c2 = cv.getContext("2d");
                  function mkSprites(rp) {
                     const out = [];
                     for (let t = 0; t < 3; t++) {
                        const s = document.createElement("canvas"); s.width = s.height = Math.ceil(rp * 2 + 6);
                        const g = s.getContext("2d"), m = s.width / 2;
                        const gr = g.createRadialGradient(m - rp * 0.3, m - rp * 0.3, rp * 0.1, m, m, rp);
                        if (t === 0) { gr.addColorStop(0, "#fff59d"); gr.addColorStop(0.6, "#fbc02d"); gr.addColorStop(1, "#f57f17"); }
                        else if (t === 1) { gr.addColorStop(0, "#ffe082"); gr.addColorStop(0.6, "#ffa000"); gr.addColorStop(1, "#e65100"); }
                        else { gr.addColorStop(0, "#e0f7fa"); gr.addColorStop(0.6, "#4dd0e1"); gr.addColorStop(1, "#00838f"); }
                        g.beginPath(); g.arc(m, m, rp, 0, 7); g.fillStyle = gr; g.fill();
                        g.lineWidth = Math.max(1.5, rp * 0.12); g.strokeStyle = t === 2 ? "#006064" : "#bf360c"; g.stroke();
                        g.beginPath(); g.arc(m, m, rp * 0.66, 0, 7); g.lineWidth = Math.max(1, rp * 0.08); g.strokeStyle = "rgba(255,255,255,.55)"; g.stroke();
                        g.textAlign = "center"; g.textBaseline = "middle";
                        if (t === 1) { g.fillStyle = "#fff"; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? rp * 0.26 : rp * 0.6; g.lineTo(m + Math.cos(a) * rr, m + 1 + Math.sin(a) * rr); } g.closePath(); g.fill(); }
                        if (t === 2) { g.font = rp * 1.25 + "px sans-serif"; g.fillText("💎", m, m + 1); }
                        out.push(s);
                     }
                     return out;
                  }
                  function cardSprite(id) {
                     if (cardSp[id]) return cardSp[id];
                     const cr = CROPS.find((x) => x.id === id), w = Math.ceil(R * geo.S * 1.6), h = Math.ceil(R * geo.S * 2.1);
                     const s = document.createElement("canvas"); s.width = w + 6; s.height = h + 6;
                     const g = s.getContext("2d");
                     g.fillStyle = "#fffde7"; g.strokeStyle = "#6d4c41"; g.lineWidth = Math.max(1.5, w * 0.07);
                     g.beginPath(); g.roundRect ? g.roundRect(3, 3, w, h, w * 0.18) : g.rect(3, 3, w, h); g.fill(); g.stroke();
                     g.fillStyle = "#66bb6a"; g.fillRect(3 + w * 0.08, 3 + h * 0.07, w * 0.84, h * 0.12);
                     g.textAlign = "center"; g.textBaseline = "middle"; g.font = w * 0.62 + "px sans-serif"; g.fillStyle = "#000";
                     g.fillText(cr ? dec(cr.icon) : "?", 3 + w / 2, 3 + h * 0.58);
                     return (cardSp[id] = s);
                  }
                  function draw() {
                     const dpr = Math.min(2.5, window.devicePixelRatio || 1), cw = Math.round(cv.clientWidth * dpr), ch = Math.round(cv.clientHeight * dpr);
                     if (!cw || !ch) return;
                     if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; sprites = null; }
                     const top = 64 * dpr, bot = 70 * dpr, S = Math.max(0.2, Math.min((cw - 24 * dpr) / (FW + 16), (ch - top - bot) / (FH + T2 + 80)));
                     geo = { S, ox: (cw - FW * S) / 2 + (W && W.shake > 0 ? (Math.random() - 0.5) * 8 * W.shake * dpr : 0), oy: top + Math.max(0, (ch - top - bot - (FH + T2 + 80) * S) / 2) + 34 * S, dpr };
                     if (!sprites) { sprites = mkSprites(R * S); cardSp = {}; }
                     const c = c2, X = (x) => geo.ox + x * S, Y = (y) => geo.oy + (y + T2) * S, U = (y) => geo.oy + y * S, sp = sprites[0].width;
                     const bg = c.createLinearGradient(0, 0, 0, ch); bg.addColorStop(0, "hsl(" + ((performance.now() / 80) % 360) + ",55%,12%)"); bg.addColorStop(1, "hsl(" + ((performance.now() / 80 + 60) % 360) + ",55%,27%)");
                     c.fillStyle = bg; c.fillRect(0, 0, cw, ch);
                     for (let i = 0; i < 30; i++) { c.globalAlpha = 0.25 + 0.35 * Math.sin(performance.now() / 420 + i * 1.7); c.fillStyle = "#fff"; c.beginPath(); c.arc(((i * 137) % 100) / 100 * cw, ((i * 59) % 100) / 100 * ch, (1 + (i % 3)) * dpr, 0, 7); c.fill(); } c.globalAlpha = 1;
                     // thân máy
                     c.save(); c.shadowColor = "hsl(" + ((performance.now() / 20) % 360) + ",100%,60%)"; c.shadowBlur = 16 * dpr; c.fillStyle = "#2a1b4d"; c.strokeStyle = c.shadowColor; c.lineWidth = 3 * dpr;
                     c.beginPath(); c.roundRect ? c.roundRect(X(-12), U(-40), (FW + 24) * S, (FH + T2 + 96) * S, 14 * S) : c.rect(X(-12), U(-40), (FW + 24) * S, (FH + T2 + 96) * S); c.fill(); c.stroke(); c.restore();
                     // mặt bàn
                     const fl = c.createLinearGradient(0, Y(0), 0, Y(FH)); fl.addColorStop(0, "#4e342e"); fl.addColorStop(1, "#3e2723");
                     c.fillStyle = fl; c.fillRect(X(0), Y(0), FW * S, FH * S);
                     c.strokeStyle = "rgba(255,255,255,.06)"; c.lineWidth = 1; c.beginPath();
                     for (let y = 20; y < FH; y += 24) { c.moveTo(X(0), Y(y)); c.lineTo(X(FW), Y(y)); } c.stroke();
                     c.fillStyle = "#7e57c2"; c.fillRect(X(-8), Y(-24), 8 * S, (FH + 24) * S); c.fillRect(X(FW), Y(-24), 8 * S, (FH + 24) * S);
                     // khay thưởng
                     const tr = c.createLinearGradient(0, Y(FH), 0, Y(FH + 46)); tr.addColorStop(0, "#ffb300"); tr.addColorStop(0.12, "#1b0f2e"); tr.addColorStop(1, "#0d0719");
                     c.fillStyle = tr; c.fillRect(X(-8), Y(FH), (FW + 16) * S, 46 * S);
                     c.fillStyle = "rgba(255,255,255,.35)"; c.font = "bold " + 11 * S + "px sans-serif"; c.textAlign = "center"; c.fillText("KHAY THƯỞNG", X(FW / 2), Y(FH + 38));
                     if (!W) return;
                     const yP = pushY(W.tm);
                     const yU = pushU(W.tm);
                     // xu trên bàn
                     for (const k of W.coins) {
                        if (k.t === 4) continue;
                        if (k.t === 3) { const q = cardSprite(k.id); c.drawImage(q, X(k.x) - q.width / 2, Y(k.y) - q.height / 2); }
                        else c.drawImage(sprites[k.t], X(k.x) - sp / 2, Y(k.y) - sp / 2);
                     }
                     // tháp xu: chồng nhiều lớp xu, rung lắc mạnh dần khi sắp đổ
                     for (const k of W.coins) if (k.t === 4) {
                        const ratio = clamp(Math.max(k.wob / CP_TOWER_HP, (k.y - (PY1 + 22)) / (FH - 20 - (PY1 + 22))), 0, 1), sz = sp * (k.r / R), sh = Math.sin(W.tm * 28) * ratio * 3 * S;
                        for (let L = 0; L < 6; L++) c.drawImage(sprites[L === 5 ? 1 : 0], X(k.x) + sh * (L / 5) + (L % 2 ? 1 : -1) * ratio * 1.5 * S * L - sz / 2, Y(k.y) - L * 4.2 * S - sz / 2, sz, sz);
                        c.fillStyle = "rgba(0,0,0,.55)"; c.fillRect(X(k.x) - 18 * S, Y(k.y) + k.r * S + 3 * S, 36 * S, 5 * S);
                        c.fillStyle = ratio < 0.6 ? "#66bb6a" : ratio < 0.85 ? "#ffa726" : "#ef5350"; c.fillRect(X(k.x) - 18 * S, Y(k.y) + k.r * S + 3 * S, 36 * S * (1 - ratio), 5 * S);
                     }
                                          // xu rơi vào khay
                     for (const f of W.fall) { const k = f.a / 0.5, s = 1 - k * 0.55; c.globalAlpha = 1 - k; const q = f.t === 3 ? cardSprite(f.id) : sprites[f.t]; c.drawImage(q, X(f.x) - (q.width * s) / 2, Y(FH + 6 + f.a * 90) - (q.height * s) / 2, q.width * s, q.height * s); c.globalAlpha = 1; }
                     // bàn đẩy
                     const pg = c.createLinearGradient(0, Y(-24), 0, Y(yP)); pg.addColorStop(0, "#90a4ae"); pg.addColorStop(1, "#546e7a");
                     c.fillStyle = pg; c.fillRect(X(0), Y(-24), FW * S, (yP + 24) * S);
                     c.fillStyle = "#263238"; c.fillRect(X(0), Y(yP - 8), FW * S, 8 * S);
                     c.fillStyle = "#ffd600"; for (let x = 0; x < FW; x += 24) { c.beginPath(); c.moveTo(X(x), Y(yP)); c.lineTo(X(x + 12), Y(yP)); c.lineTo(X(x + 18), Y(yP - 8)); c.lineTo(X(x + 6), Y(yP - 8)); c.fill(); }
                     const bl = Math.floor(W.tm * 4) % 3;
                     for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(X(60 + i * 90), Y(yP / 2 - 8), 6 * S, 0, 7); c.fillStyle = i === bl ? "#ff5252" : "#4e342e"; c.fill(); }
                     // ===== TẦNG TRÊN + VÒNG QUAY MAY MẮN =====
                     c.fillStyle = "#2a1b4d"; c.fillRect(X(-8), U(UH - 2), (FW + 16) * S, (T2 - UH + 2) * S);
                     c.fillStyle = "hsl(" + ((performance.now() / 30) % 360) + ",45%,28%)"; c.beginPath(); c.moveTo(X(0), U(UH)); c.lineTo(X(FW), U(UH)); c.lineTo(X(WX + WR * 0.8), U(WY - 8)); c.lineTo(X(WX - WR * 0.8), U(WY - 8)); c.fill();
                     c.fillStyle = "#7e57c2"; c.fillRect(X(-8), U(-24), 8 * S, (T2 + FH + 24) * S); c.fillRect(X(FW), U(-24), 8 * S, (T2 + FH + 24) * S);
                     for (let y = -20; y < T2 + FH; y += 18) for (const bx of [-4, FW + 4]) { const on = (Math.floor(y / 18) + Math.floor(W.tm * 5)) % 3 === 0; c.beginPath(); c.arc(X(bx), U(y), 2.6 * S, 0, 7); c.fillStyle = on ? "hsl(" + ((y * 3 + W.tm * 150) % 360) + ",100%,65%)" : "rgba(255,255,255,.18)"; c.fill(); }
                     const fu = c.createLinearGradient(0, U(0), 0, U(UH)); fu.addColorStop(0, "#5d4037"); fu.addColorStop(1, "#4e342e"); c.fillStyle = fu; c.fillRect(X(0), U(0), FW * S, UH * S);
                     for (const k of W.up) { if (k.t === 3) { const q = cardSprite(k.id); c.drawImage(q, X(k.x) - q.width / 2, U(k.y) - q.height / 2); } else c.drawImage(sprites[k.t], X(k.x) - sp / 2, U(k.y) - sp / 2); }
                     for (const f of W.fly) { if (f.t < 0) continue; const p = f.t / 0.18, y = -18 + (yU + rad(f.k) + 18) * p, q = f.k === 3 ? cardSprite(f.id) : sprites[f.k]; c.drawImage(q, X(f.x) - q.width / 2, U(y) - q.height / 2); }
                     c.fillStyle = "#78909c"; c.fillRect(X(0), U(-24), FW * S, (yU + 24) * S); c.fillStyle = "#263238"; c.fillRect(X(0), U(yU - 8), FW * S, 8 * S);
                     c.fillStyle = "#ffd600"; for (let x = 0; x < FW; x += 24) c.fillRect(X(x + 4), U(yU - 8), 10 * S, 3 * S);
                     const NS = CP_WSECT.length, wa = W.wh.a, wr = WR * S, wx = X(WX), wy = U(WY);
                     c.save(); c.shadowColor = W.wh.s ? "#ffd600" : "#000"; c.shadowBlur = (W.wh.s ? 18 : 6) * dpr; c.beginPath(); c.arc(wx, wy, wr + 4 * S, 0, 7); c.fillStyle = "#ffd600"; c.fill(); c.restore();
                     for (let i = 0; i < NS; i++) { c.beginPath(); c.moveTo(wx, wy); c.arc(wx, wy, wr, wa + ((i - 0.5) * TAU) / NS, wa + ((i + 0.5) * TAU) / NS); c.closePath(); c.fillStyle = CP_WCOL[CP_WSECT[i]]; c.fill(); c.strokeStyle = "rgba(0,0,0,.35)"; c.lineWidth = 1; c.stroke(); }
                     c.textAlign = "center"; c.textBaseline = "middle"; c.font = "bold " + 9 * S + "px sans-serif"; c.fillStyle = "#fff";
                     for (let i = 0; i < NS; i++) { c.save(); c.translate(wx, wy); c.rotate(wa + (i * TAU) / NS); c.fillText(CP_WHEEL[CP_WSECT[i]][0], wr * 0.68, 0); c.restore(); }
                     c.textBaseline = "alphabetic";
                     const gl = c.createRadialGradient(wx - wr * 0.3, wy - wr * 0.3, wr * 0.1, wx, wy, wr); gl.addColorStop(0, "rgba(255,255,255,.4)"); gl.addColorStop(1, "rgba(255,255,255,0)"); c.beginPath(); c.arc(wx, wy, wr, 0, 7); c.fillStyle = gl; c.fill();
                     for (let i = 0; i < 20; i++) { const a = (i * TAU) / 20, on = (i + Math.floor(W.tm * (W.wh.s ? 14 : 5))) % 2 === 0; c.beginPath(); c.arc(wx + Math.cos(a) * (wr + 4 * S), wy + Math.sin(a) * (wr + 4 * S), 2.2 * S, 0, 7); c.fillStyle = on ? "hsl(" + ((i * 18 + W.tm * 120) % 360) + ",100%,70%)" : "#6d4c41"; c.fill(); }
                     c.beginPath(); c.arc(wx, wy, 7 * S, 0, 7); c.fillStyle = "#fff"; c.fill();
                     c.fillStyle = "#ff1744"; c.beginPath(); c.moveTo(wx - 7 * S, wy - wr - 7 * S); c.lineTo(wx + 7 * S, wy - wr - 7 * S); c.lineTo(wx, wy - wr + 5 * S); c.fill();
                     for (const f of W.wf) { const p = f.t / 0.3, s = 1 - 0.5 * p; c.drawImage(sprites[f.k], X(f.x + (WX - f.x) * p) - (sp * s) / 2, U(UH + (WY - WR * 0.5 - UH) * p) - (sp * s) / 2, sp * s, sp * s); }
                     for (const f of W.sp) { if (f.t < 0) continue; const p = f.t / 0.4, y0 = WY + WR * 0.9, q = f.k === 3 ? cardSprite(f.id) : sprites[f.k]; c.drawImage(q, X(WX + (f.x - WX) * p) - q.width / 2, U(y0 + (T2 + yP + 14 - y0) * p * p) - q.height / 2); }
                     for (const p of W.pt) { c.globalAlpha = Math.min(1, p.life * 2); c.fillStyle = "hsl(" + p.h + ",100%,65%)"; c.fillRect(X(p.x), U(p.y), 3.5 * S, 3.5 * S); } c.globalAlpha = 1;
                     // ống thả xu + đường ngắm
                     const ax = W.aimX;
                     c.strokeStyle = "rgba(255,255,255,.22)"; c.setLineDash([4 * S, 5 * S]); c.beginPath(); c.moveTo(X(ax), U(-8)); c.lineTo(X(ax), U(yU + 2)); c.stroke(); c.setLineDash([]);
                     c.fillStyle = "#ff4081"; c.beginPath(); c.moveTo(X(ax - 15), U(-36)); c.lineTo(X(ax + 15), U(-36)); c.lineTo(X(ax), U(-10)); c.fill();
                     if (amNow().n > 0) c.drawImage(sprites[0], X(ax) - sp / 2, U(-27) - sp / 2);
                     // chữ +vàng
                     c.textAlign = "center"; c.font = "bold " + 17 * S + "px sans-serif";
                     for (const p of W.pops) { c.globalAlpha = 1 - p.a; c.fillStyle = "#000"; c.fillText(p.txt, X(p.x) + 1, (p.g ? U : Y)(p.y) + 1); c.fillStyle = p.col; c.fillText(p.txt, X(p.x), (p.g ? U : Y)(p.y)); c.globalAlpha = 1; }
                     if (W.flash > 0) { c.fillStyle = "rgba(255,255,255," + W.flash * 0.3 + ")"; c.fillRect(0, 0, cw, ch); }
                  }
                  function hud() {
                     if (!W) return;
                     const am = amNow(), info = coopDailyInfo("cp", CP_DAILY_GOLD_CAP), used = Math.min(CP_DAILY_GOLD_CAP, info.used + W.pend);
                     $("cpStat").innerHTML = `<span>🪙 Xu: <b>${am.n}/${CP_AMMO_MAX}</b>${am.n < CP_AMMO_MAX ? " <small>(+1 sau " + am.rem + "s)</small>" : ""}</span><span>💰 Hôm nay: <b>${used}/${CP_DAILY_GOLD_CAP}</b></span><span>🃏 Thẻ: <b>${Object.values(cards()).reduce((a, b) => a + (+b || 0), 0)}</b></span>`;
                  }
                  function loop(now) {
                     if (!W) return;
                     raf = requestAnimationFrame(loop);
                     const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
                     let acc = dt; while (acc > 1e-6) { const d = Math.min(acc, 1 / 60); step(d); acc -= d; }
                     draw();
                     if (now - hudT > 150) { hudT = now; hud(); }
                     if (now - flushT > 4000) { flushT = now; flush(now - cloudT > 20000 && ((cloudT = now), true)); }
                  }

                  // ---------- ĐIỀU KHIỂN ----------
                  function aim(e) {
                     const r = cv.getBoundingClientRect(), k = cv.width / (r.width || 1);
                     W.aimX = clamp(((e.clientX - r.left) * k - geo.ox) / geo.S, R, FW - R);
                  }
                  cv.onpointerdown = (e) => { e.preventDefault(); if (!W) return; try { cv.setPointerCapture(e.pointerId); } catch (x) {} W.hold = true; aim(e); drop(W.aimX); };
                  cv.onpointermove = (e) => { if (W) aim(e); };
                  cv.onpointerup = cv.onpointercancel = () => { if (W) W.hold = false; };
                  const onKey = (e) => {
                     if (!W) return;
                     if (e.key === "ArrowLeft") W.aimX = clamp(W.aimX - 14, R, FW - R);
                     else if (e.key === "ArrowRight") W.aimX = clamp(W.aimX + 14, R, FW - R);
                     else if (e.key === " " || e.key === "Enter") { e.preventDefault(); drop(W.aimX); }
                  };
                  const onHide = () => { if (W && document.visibilityState === "hidden") flush(true); };

                  window.cpOpen = function () {
                     amLoad();
                     W = newTable(); sprites = null; last = performance.now(); hudT = 0; flushT = last; cloudT = last;
                     $("mgLauncher").style.display = "none";
                     card.style.display = "block"; card.classList.add("cp-full"); document.body.style.overflow = "hidden";
                     try { navigator.wakeLock && navigator.wakeLock.request("screen"); } catch (e) {}
                     window.addEventListener("keydown", onKey); document.addEventListener("visibilitychange", onHide);
                     hint(`Chạm/<b>giữ</b> để thả xu. Xu rơi khỏi tầng trên chạy qua 🎡 vòng quay may mắn rồi tuôn thêm xu xuống tầng dưới \u2014 xu rơi khỏi tầng dưới = vàng! 💎 = ${CP_VAL[2]} 🪙<br>🗼 Đẩy đổ tháp xu để nhận thưởng · 🃏 gom đủ ${CP_SET_SIZE} thẻ cùng loại đổi hạt giống`, 8);
                     cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
                  };
                  window.cpClose = function () {
                     const got = W ? W.got + W.pend : 0;
                     flush(true);
                     cancelAnimationFrame(raf); window.removeEventListener("keydown", onKey); document.removeEventListener("visibilitychange", onHide);
                     if (W && got > 0) showFloatingEffect("+" + got + " 🪙 Vàng từ Đẩy Xu", "#fb8c00");
                     W = null;
                     $("cpAlbum").style.display = "none"; card.classList.remove("cp-full"); document.body.style.overflow = ""; card.style.display = "none";
                     $("mgLauncher").style.display = "block";
                  };
                  $("cpX").onclick = () => window.cpClose();
                  window.addEventListener("pagehide", () => { if (W) flush(true); });
                  window.__cp = { collapse, cards, redeem, pickCrop, seedInfo, rad, step, drop, relax, relaxPush, newTable, pay, get W() { return W; }, set W(v) { W = v; }, amLoad, amNow, flush, FW, FH, R, MAXC, CP_VAL };
               })();


               // =====================================================
               // ===== 🐔 GÀ BẢO VỆ VƯỜN (kiểu Everwing): kéo ngón tay để bay + né, gà tự bắn trứng diệt ruồi/sâu/bọ, đánh trùm nhận thẻ bài =====
               // =====================================================
               (function () {
                  // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (chỉnh ở đây) <<<<<<<<<<<<<<<<
                  const FL_DAILY_GOLD_CAP = 1500; // Vàng tối đa MỖI NGƯỜI nhận từ trò này trong 1 ngày (reset 00h00 giờ VN, đồng bộ mây cùng save)
                  const FL_TK_MAX = 5; // Số vé miễn phí tối đa tích trữ được (1 vé = 1 lượt chơi, KHÔNG tốn vàng)
                  const FL_TK_REGEN = 120; // Mỗi bao nhiêu giây hồi 1 vé
                  const FL_LIVES = 3; // Số mạng mỗi lượt
                  const FL_VAL = [1, 5]; // Vàng khi nhặt: [xu, kim cương]
                  const FL_COIN_P = 0.35, FL_GEM_P = 0.03, FL_CORN_P = 0.06; // Tỉ lệ quái chết rơi: xu / kim cương / bắp ngô (nâng cấp súng)
                  const FL_BOSS_EVERY = 5; // Cứ mấy sóng thì có trùm
                  const FL_BOSS_COINS = 10, FL_BOSS_GEMS = 3; // Trùm chết rơi bao nhiêu xu / kim cương (+1 thẻ bài)
                  const FL_PET_WAVE = 3; // Từ sóng này có ong thợ bay theo hỗ trợ
                  const FL_HARD = 2; // ĐỘ KHÓ: 1 = bản cũ, 2 = gấp đôi, 3 = cực khó. Nhân máu quái, tăng tốc/số lượng quái, quái bắt đầu bắn đạn, trùm bắn dày + nhanh hơn
                  // >>>>>>>>>>>>>>>> HẾT BIẾN TÙY CHỈNH <<<<<<<<<<<<<<<<
                  const FW = 360, FH = 640, TAU = Math.PI * 2;
                  const $ = (id) => document.getElementById(id);
                  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
                  const rnd = (a, b) => a + Math.random() * (b - a);
                  const dec = (s) => { const t = document.createElement("textarea"); t.innerHTML = s; return t.value; };
                  const ENE = [{ e: "🪰", hp: 1, r: 14, sz: 30, sp: 95 }, { e: "🐛", hp: 3, r: 18, sz: 38, sp: 60 }, { e: "🐞", hp: 2, r: 15, sz: 32, sp: 120 }, { e: "🦗", hp: 50, r: 46, sz: 100, sp: 50 }];
                  const st = document.createElement("style");
                  st.textContent = `#flCard.fl-full{position:fixed;inset:0;z-index:2147483000;margin:0;border-radius:0;padding:0;overflow:hidden;background:#0d2b1a}
               #flCv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none}
               .fl-stat{position:absolute;left:8px;right:60px;top:calc(env(safe-area-inset-top,0px) + 8px);display:flex;gap:6px;flex-wrap:wrap;font-size:13px;font-weight:700;pointer-events:none;z-index:4}
               .fl-stat span{background:rgba(255,255,255,.94);border-radius:10px;padding:3px 9px;color:#33691e}
               .fl-x{position:absolute;right:8px;top:calc(env(safe-area-inset-top,0px) + 6px);width:38px;height:38px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:18px;z-index:6}
               #flMenu{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(8,28,16,.82);color:#fff;text-align:center;padding:20px;font-weight:700}
               #flMenu button{font-size:21px;padding:14px 30px;border-radius:30px;border:0;background:linear-gradient(#ffd54f,#ff9800);color:#4e342e;font-weight:800}
               #flMenu button:disabled{opacity:.45}`;
                  document.head.appendChild(st);
                  const card = document.createElement("div");
                  card.className = "card"; card.id = "flCard"; card.style.display = "none";
                  card.innerHTML = `<canvas id="flCv"></canvas><div class="fl-stat" id="flStat"></div><button class="fl-x" id="flX">X</button><div id="flMenu"></div>`;
                  $("panel-minigame").appendChild(card);
                  const btn = document.createElement("button");
                  btn.className = "mg-app";
                  btn.innerHTML = '<span class="mg-ico">🐔</span><span class="mg-name">Gà Bảo Vệ Vườn</span>';
                  btn.onclick = () => window.flOpen();
                  const apps = document.querySelector("#mgLauncher .mg-apps");
                  apps.insertBefore(btn, apps.children[1] || null);

                  // ---------- VÉ MIỄN PHÍ (tự hồi theo thời gian, lưu trong save) ----------
                  let TK = null;
                  function tkLoad() {
                     let o = null;
                     try { if (state.flwTk && typeof state.flwTk === "object") o = { a: +state.flwTk.a, t: +state.flwTk.t }; } catch (e) {}
                     try { const l = JSON.parse(localStorage.getItem("fl_tk") || "null"); if (l && isFinite(l.t) && (!o || !isFinite(o.t) || l.t > o.t)) o = { a: +l.a, t: +l.t }; } catch (e) {}
                     TK = o && isFinite(o.a) && isFinite(o.t) ? o : { a: FL_TK_MAX, t: nowMs() };
                     state.flwTk = TK;
                  }
                  function tkNow() { const ms = FL_TK_REGEN * 1000, el = Math.max(0, nowMs() - TK.t), n = Math.min(FL_TK_MAX, Math.max(0, TK.a) + Math.floor(el / ms)); return { n, rem: n >= FL_TK_MAX ? 0 : Math.ceil((ms - (el % ms)) / 1000) }; }
                  function tkUse() { const s = tkNow(), t = nowMs(), ms = FL_TK_REGEN * 1000, el = Math.max(0, t - TK.t); TK.a = s.n - 1; TK.t = s.n >= FL_TK_MAX ? t : TK.t + Math.floor(el / ms) * ms; state.flwTk = TK; }

                  // ---------- TRẠNG THÁI ----------
                  let G = null, raf = 0, last = 0, hudT = 0, flushT = 0, cloudT = 0, geo = { S: 1, ox: 0, oy: 0 };
                  const cv = $("flCv"), c2 = cv.getContext("2d");
                  function newGame() {
                     return { tm: 0, bgT: 0, x: FW / 2, y: FH - 120, tx: FW / 2, ty: FH - 120, px: FW / 2, py: FH - 90, lives: FL_LIVES, inv: 1.5, lvl: 1, cd: 0, pcd: 0, wave: 0, wt: 0, gap: 0, q: [], en: [], bl: [], eb: [], dr: [], pt: [], fx: [], pend: 0, paid: 0, over: false, ban: "", banT: 0, shake: 0, flash: 0, kills: 0, pet: false, capMsg: false };
                  }
                  function nextWave() {
                     const n = ++G.wave, boss = n % FL_BOSS_EVERY === 0; G.q = [];
                     G.ban = boss ? "🦗 TRÙM CHÂU CHẤU CHÚA!" : "🌊 Sóng " + n; G.banT = 2;
                     if (n === FL_PET_WAVE) { G.pet = true; G.ban += " - 🐝 Ong thợ hỗ trợ!"; }
                     if (boss) G.q.push({ t: 1, k: 3, x: FW / 2 });
                     const cm = 1 + 0.5 * (FL_HARD - 1), cnt = Math.round((boss ? 6 : 6 + Math.min(14, n * 2)) * cm), form = Math.floor(Math.random() * 3);
                     for (let i = 0; i < cnt; i++) {
                        const r = Math.random(); let k = 0;
                        if (n >= 2 && r < 0.35) k = 1; if (n >= 3 && r > 0.7) k = 2;
                        const x = form === 0 ? 40 + (i % 6) * 56 : form === 1 ? FW / 2 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 34 : rnd(30, FW - 30);
                        G.q.push({ t: 1 + i * (form === 2 ? 0.5 : 0.35), k, x: clamp(x, 24, FW - 24) });
                     }
                  }
                  function spawn(s) {
                     const d = ENE[s.k], n = G.wave, hp = Math.ceil((s.k === 3 ? 50 + n * 6 : d.hp + Math.floor(n / 4)) * FL_HARD);
                     G.en.push({ x: s.x, x0: s.x, y: -30, k: s.k, hp, mhp: hp, r: d.r, t: 0, ph: rnd(0, 6), sc: 1.5, rot: 0, h: 0 });
                  }
                  function burst(x, y, n, sp, h) { if (G.pt.length > 240) return; for (let i = 0; i < n; i++) { const a = rnd(0, TAU), v = sp * (0.3 + Math.random()); G.pt.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rnd(0.4, 0.9), h: h == null ? rnd(0, 360) : h + rnd(-20, 20) }); } }
                  function fx(x, y, txt, col) { G.fx.push({ x, y, txt, col, a: 0 }); }
                  function drop(t, x, y, id) { G.dr.push({ x, y, t, id, vx: rnd(-50, 50), vy: rnd(-90, -20), life: 14 }); }
                  function kill(e) {
                     G.kills++; burst(e.x, e.y, e.k === 3 ? 70 : 10, e.k === 3 ? 300 : 150);
                     if (e.k === 3) {
                        G.shake = 0.7; G.flash = 1;
                        for (let i = 0; i < FL_BOSS_COINS; i++) drop(0, e.x + rnd(-40, 40), e.y + rnd(-20, 20));
                        for (let i = 0; i < FL_BOSS_GEMS; i++) drop(1, e.x + rnd(-40, 40), e.y + rnd(-20, 20));
                        const cp = window.__cp, cr = cp && cp.pickCrop && cp.pickCrop();
                        if (cr) drop(3, e.x, e.y, cr.id);
                     } else {
                        if (Math.random() < FL_COIN_P) drop(0, e.x, e.y);
                        if (Math.random() < FL_GEM_P) drop(1, e.x, e.y);
                        if (Math.random() < FL_CORN_P || (G.lvl < 2 && G.wave >= 2 && Math.random() < 0.06)) drop(2, e.x, e.y);
                     }
                  }
                  function collect(d) {
                     if (d.t <= 1) {
                        const info = coopDailyInfo("flw", FL_DAILY_GOLD_CAP), give = Math.max(0, Math.min(FL_VAL[d.t], info.left - G.pend));
                        G.pend += give; fx(d.x, d.y, give > 0 ? "+" + give : "0", give > 0 ? (d.t ? "#4dd0e1" : "#fff59d") : "#ef9a9a");
                        if (info.left - G.pend <= 0 && !G.capMsg) { G.capMsg = true; G.ban = "🎉 Đạt giới hạn " + FL_DAILY_GOLD_CAP + " 🪙 hôm nay!"; G.banT = 3; }
                     } else if (d.t === 2) { G.lvl = Math.min(4, G.lvl + 1); G.flash = 0.6; fx(d.x, d.y, "🌽 Cấp " + G.lvl + "!", "#ffee58"); }
                     else {
                        const cp = window.__cp; if (!cp) return;
                        const cr = CROPS.find((x) => x.id === d.id), have = cp.cards(); have[d.id] = (have[d.id] || 0) + 1;
                        fx(d.x, d.y, "🃏 " + (cr ? dec(cr.icon) : "") + " " + Math.min(have[d.id], 3) + "/3", "#fff");
                        if (have[d.id] >= 3) { const g = cp.redeem(d.id, true); if (g > 0) { G.ban = "🎁 Đủ bộ thẻ! +" + g + " hạt " + (cr ? dec(cr.icon) : ""); G.banT = 3; } }
                        save();
                     }
                     try { navigator.vibrate && navigator.vibrate(6); } catch (e) {}
                  }
                  function hurt() {
                     if (G.inv > 0 || G.over) return;
                     G.inv = 1.8; G.shake = 0.35; G.lives--; G.lvl = Math.max(1, G.lvl - 1); burst(G.x, G.y, 26, 220, 0);
                     try { navigator.vibrate && navigator.vibrate([30, 20, 30]); } catch (e) {}
                     if (G.lives <= 0) endRun();
                  }
                  function flush(cloud) {
                     if (!G) return;
                     if (G.pend > 0) { const gr = coopGrantGold("flw", G.pend, FL_DAILY_GOLD_CAP); G.pend = 0; G.paid += gr.given; renderStats(); save(); }
                     try { localStorage.setItem("fl_tk", JSON.stringify(TK)); } catch (e) {}
                     if (cloud && typeof flushSaveToCloud === "function") flushSaveToCloud(true, 0);
                  }
                  function endRun() {
                     G.over = true; flush(true);
                     showMenu(`💥 Hết mạng!<br>Đạt <b>sóng ${G.wave}</b> · Diệt <b>${G.kills}</b> con<br>Nhận <b>+${G.paid} 🪙 vàng</b>`);
                  }
                  function shoot() {
                     const y = G.y - 24, add = (dx, vx) => G.bl.push({ x: G.x + dx, y, vx, vy: -560, l: G.lvl });
                     if (G.lvl === 1) add(0, 0); else if (G.lvl === 2) { add(-9, 0); add(9, 0); } else if (G.lvl === 3) { add(0, 0); add(-12, -70); add(12, 70); } else { add(0, 0); add(-8, 0); add(8, 0); add(-18, -110); add(18, 110); }
                  }
                  function step(dt) {
                     const g = G; g.tm += dt; g.bgT += dt; g.inv = Math.max(0, g.inv - dt); g.shake = Math.max(0, g.shake - dt); g.flash = Math.max(0, g.flash - dt * 2); g.banT = Math.max(0, g.banT - dt);
                     const f = Math.min(1, 16 * dt); g.x += (g.tx - g.x) * f; g.y += (g.ty - g.y) * f;
                     g.px += (g.x - 46 - g.px) * Math.min(1, 6 * dt); g.py += (g.y + 14 - g.py) * Math.min(1, 6 * dt);
                     g.cd -= dt; if (g.cd <= 0) { g.cd = 0.17; shoot(); }
                     if (g.pet) { g.pcd -= dt; if (g.pcd <= 0) { g.pcd = 0.3; g.bl.push({ x: g.px, y: g.py - 10, vx: 0, vy: -520, l: 0 }); } }
                     g.wt += dt;
                     while (g.q.length && g.wt >= g.q[0].t) spawn(g.q.shift());
                     if (!g.q.length && !g.en.length) { g.gap += dt; if (g.gap > (g.wave ? 1.4 : 0.5)) { g.gap = 0; g.wt = 0; nextWave(); } } else g.gap = 0;
                     const spd = (1 + g.wave * 0.03) * (1 + 0.35 * (FL_HARD - 1));
                     for (let i = g.en.length - 1; i >= 0; i--) {
                        const e = g.en[i], d = ENE[e.k]; e.t += dt; e.h = Math.max(0, e.h - dt * 6);
                        if (e.k === 0) { e.y += d.sp * spd * dt; e.x = e.x0 + Math.sin(e.t * 3 + e.ph) * 40; }
                        else if (e.k === 1) { e.y += d.sp * spd * dt; e.x = e.x0 + Math.sin(e.t * 1.5 + e.ph) * 20; }
                        else if (e.k === 2) { e.y += d.sp * spd * dt; if (e.y > 100) e.x += clamp(g.x - e.x, -1, 1) * 70 * dt; }
                        else {
                           e.y = Math.min(120, e.y + 60 * dt); e.x = FW / 2 + Math.sin(e.t * 0.9) * 110; e.sc -= dt;
                           if (e.sc <= 0) { e.sc = Math.max(0.5, (1.3 - g.wave * 0.02) / (1 + 0.4 * (FL_HARD - 1))); const nb = 5 + 2 * (FL_HARD - 1) + Math.min(6, Math.floor(g.wave / 5)), bs = 170 * (1 + 0.25 * (FL_HARD - 1)); e.rot += 0.4; for (let j = 0; j < nb; j++) { const a = Math.PI / 2 + (j - (nb - 1) / 2) * 0.28 + Math.sin(e.rot) * 0.3; g.eb.push({ x: e.x, y: e.y + 30, vx: Math.cos(a) * bs, vy: Math.sin(a) * bs }); } }
                        }
                        if (e.k < 3 && FL_HARD > 1 && g.wave >= 2 && (e.k > 0 || g.wave >= 4) && e.y > 20 && e.y < FH - 160) { e.sc -= dt; if (e.sc <= 0) { e.sc = rnd(3.5, 6) / FL_HARD; const a = Math.atan2(g.y - e.y, g.x - e.x); g.eb.push({ x: e.x, y: e.y + 10, vx: Math.cos(a) * 150, vy: Math.sin(a) * 150 }); } }
                        if (e.y > FH + 40) { g.en.splice(i, 1); continue; }
                        if (Math.hypot(e.x - g.x, e.y - g.y) < e.r + 10) { hurt(); if (e.k !== 3) { burst(e.x, e.y, 8, 120); g.en.splice(i, 1); } }
                     }
                     for (let i = g.bl.length - 1; i >= 0; i--) {
                        const b = g.bl[i]; b.x += b.vx * dt; b.y += b.vy * dt;
                        if (b.y < -20) { g.bl.splice(i, 1); continue; }
                        for (let j = 0; j < g.en.length; j++) {
                           const e = g.en[j];
                           if (Math.abs(b.x - e.x) < e.r + 4 && Math.abs(b.y - e.y) < e.r + 6) { e.hp--; e.h = 1; burst(b.x, b.y, 2, 80, 50); g.bl.splice(i, 1); if (e.hp <= 0) { g.en.splice(j, 1); kill(e); } break; }
                        }
                     }
                     for (let i = g.eb.length - 1; i >= 0; i--) { const b = g.eb[i]; b.x += b.vx * dt; b.y += b.vy * dt; if (b.y > FH + 20 || b.x < -20 || b.x > FW + 20) { g.eb.splice(i, 1); continue; } if (Math.hypot(b.x - g.x, b.y - g.y) < 14) { g.eb.splice(i, 1); hurt(); } }
                     for (let i = g.dr.length - 1; i >= 0; i--) {
                        const d = g.dr[i]; d.life -= dt; d.vy += 160 * dt; d.vy = Math.min(d.vy, 80); d.vx *= 0.97; d.x += d.vx * dt; d.y += d.vy * dt;
                        const dx = g.x - d.x, dy = g.y - d.y, dist = Math.hypot(dx, dy);
                        if (dist < 110) { d.x += (dx / dist) * 380 * dt; d.y += (dy / dist) * 380 * dt; }
                        if (dist < 28) { g.dr.splice(i, 1); collect(d); continue; }
                        if (d.y > FH + 20 || d.life <= 0) g.dr.splice(i, 1);
                     }
                     for (let i = g.pt.length - 1; i >= 0; i--) { const p = g.pt[i]; p.life -= dt; p.vy += 260 * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.life <= 0) g.pt.splice(i, 1); }
                     for (let i = g.fx.length - 1; i >= 0; i--) { const p = g.fx[i]; p.a += dt; p.y -= 40 * dt; if (p.a > 1) g.fx.splice(i, 1); }
                  }

                  // ---------- VẼ ----------
                  function draw() {
                     const dpr = Math.min(2.5, window.devicePixelRatio || 1), cw = Math.round(cv.clientWidth * dpr), ch = Math.round(cv.clientHeight * dpr);
                     if (!cw || !ch) return;
                     if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
                     const top = 56 * dpr, S = Math.max(0.2, Math.min(cw / (FW + 10), (ch - top - 10 * dpr) / FH));
                     geo = { S, ox: (cw - FW * S) / 2 + (G && G.shake > 0 ? (Math.random() - 0.5) * 10 * G.shake * dpr : 0), oy: top + (ch - top - FH * S) / 2 };
                     const c = c2, X = (x) => geo.ox + x * S, Y = (y) => geo.oy + y * S, t = performance.now() / 1000, bt = G ? G.bgT : t;
                     c.fillStyle = "#0d2b1a"; c.fillRect(0, 0, cw, ch);
                     c.save(); c.beginPath(); c.rect(X(0), Y(0), FW * S, FH * S); c.clip();
                     const off = (bt * 90) % 96;
                     for (let i = -1; i < 8; i++) { c.fillStyle = i % 2 ? "hsl(" + (95 + 10 * Math.sin(t / 4)) + ",45%,38%)" : "hsl(" + (100 + 10 * Math.sin(t / 4)) + ",50%,44%)"; c.fillRect(X(0), Y(i * 96 + off), FW * S, 96 * S); }
                     c.globalAlpha = 0.55; c.textAlign = "center"; c.textBaseline = "middle"; c.font = 26 * S + "px sans-serif";
                     const CR = ["🌽", "🥕", "🍅", "🌱", "🥬", "🍆"];
                     for (let i = 0; i < 14; i++) c.fillText(CR[i % 6], X((i * 97 + 20) % FW), Y(((i * 131 + bt * 90) % (FH + 60)) - 30));
                     c.globalAlpha = 0.35; c.fillStyle = "#fff";
                     for (let i = 0; i < 5; i++) { const cx = (i * 173 + bt * (12 + i * 5)) % (FW + 160) - 80, cy = ((i * 140 + bt * 30) % (FH + 100)) - 50; for (let j = 0; j < 3; j++) { c.beginPath(); c.arc(X(cx + j * 26), Y(cy + (j % 2) * 8), 22 * S, 0, 7); c.fill(); } }
                     c.globalAlpha = 1;
                     const emo = (ch2, x, y, sz) => { c.font = sz * S + "px sans-serif"; c.fillText(ch2, X(x), Y(y)); };
                     if (G) {
                        for (const d of G.dr) {
                           if (d.t === 3) { c.fillStyle = "#fffde7"; c.fillRect(X(d.x - 13), Y(d.y - 17), 26 * S, 34 * S); c.fillStyle = "#66bb6a"; c.fillRect(X(d.x - 13), Y(d.y - 17), 26 * S, 5 * S); const cr = CROPS.find((x) => x.id === d.id); emo(cr ? dec(cr.icon) : "?", d.x, d.y + 3, 20); }
                           else { c.save(); c.shadowColor = d.t === 2 ? "#ffee58" : d.t ? "#4dd0e1" : "#ffb300"; c.shadowBlur = 10 * dpr; emo(d.t === 0 ? "🪙" : d.t === 1 ? "💎" : "🌽", d.x, d.y, d.t === 2 ? 30 : 24); c.restore(); }
                        }
                        for (const e of G.en) {
                           const d = ENE[e.k];
                           if (e.k === 3) { c.save(); c.shadowColor = "#76ff03"; c.shadowBlur = 24 * dpr; emo(d.e, e.x, e.y, d.sz + Math.sin(e.t * 4) * 4); c.restore(); c.fillStyle = "rgba(0,0,0,.6)"; c.fillRect(X(e.x - 50), Y(e.y - 62), 100 * S, 8 * S); c.fillStyle = "#ef5350"; c.fillRect(X(e.x - 50), Y(e.y - 62), 100 * S * (e.hp / e.mhp), 8 * S); }
                           else { emo(d.e, e.x, e.y, d.sz); if (e.k === 1 && e.mhp > 1) { c.fillStyle = "rgba(0,0,0,.5)"; c.fillRect(X(e.x - 14), Y(e.y - 26), 28 * S, 4 * S); c.fillStyle = "#66bb6a"; c.fillRect(X(e.x - 14), Y(e.y - 26), 28 * S * (e.hp / e.mhp), 4 * S); } }
                           if (e.h > 0) { c.globalAlpha = e.h * 0.6; c.fillStyle = "#fff"; c.beginPath(); c.arc(X(e.x), Y(e.y), d.r * S, 0, 7); c.fill(); c.globalAlpha = 1; }
                        }
                        for (const b of G.bl) { c.fillStyle = b.l === 0 ? "#fff59d" : b.l === 1 ? "#fff" : b.l === 2 ? "#ffd54f" : "hsl(" + ((t * 400 + b.y) % 360) + ",100%,65%)"; c.beginPath(); c.ellipse(X(b.x), Y(b.y), 4.5 * S, 7 * S, 0, 0, TAU); c.fill(); c.globalAlpha = 0.3; c.beginPath(); c.ellipse(X(b.x), Y(b.y + 12), 3 * S, 9 * S, 0, 0, TAU); c.fill(); c.globalAlpha = 1; }
                        for (const b of G.eb) { c.save(); c.shadowColor = "#ff1744"; c.shadowBlur = 8 * dpr; c.fillStyle = "#ff5252"; c.beginPath(); c.arc(X(b.x), Y(b.y), 6 * S, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(X(b.x), Y(b.y), 2.5 * S, 0, 7); c.fill(); c.restore(); }
                        if (G.pet) emo("🐝", G.px, G.py + Math.sin(t * 8) * 3, 26);
                        {
                           const blink = G.inv > 0 ? 0.55 + 0.45 * Math.abs(Math.sin(t * 14)) : 1, hue = (G.lvl * 50 + t * 60) % 360;
                           c.save();
                           c.fillStyle = "rgba(10,30,15,.38)"; c.beginPath(); c.arc(X(G.x), Y(G.y), 29 * S, 0, 7); c.fill();
                           c.strokeStyle = "hsla(" + hue + ",100%,68%,.95)"; c.lineWidth = 2.5 * S; c.stroke();
                           c.globalAlpha = blink; c.shadowColor = "rgba(0,0,0,.75)"; c.shadowBlur = 7 * dpr; emo("🐔", G.x, G.y, 54);
                           c.restore();
                        }
                        for (const p of G.pt) { c.globalAlpha = Math.min(1, p.life * 2); c.fillStyle = "hsl(" + p.h + ",100%,65%)"; c.fillRect(X(p.x), Y(p.y), 3.5 * S, 3.5 * S); } c.globalAlpha = 1;
                        c.font = "bold " + 16 * S + "px sans-serif";
                        for (const p of G.fx) { c.globalAlpha = 1 - p.a; c.fillStyle = "#000"; c.fillText(p.txt, X(p.x) + 1, Y(p.y) + 1); c.fillStyle = p.col; c.fillText(p.txt, X(p.x), Y(p.y)); } c.globalAlpha = 1;
                        if (G.banT > 0) { c.globalAlpha = Math.min(1, G.banT * 1.5); c.font = "bold " + 22 * S + "px sans-serif"; c.fillStyle = "#000"; c.fillText(G.ban, X(FW / 2) + 2, Y(200) + 2); c.fillStyle = "#fff176"; c.fillText(G.ban, X(FW / 2), Y(200)); c.globalAlpha = 1; }
                        if (G.flash > 0) { c.fillStyle = "rgba(255,255,255," + G.flash * 0.35 + ")"; c.fillRect(X(0), Y(0), FW * S, FH * S); }
                     }
                     c.restore();
                     c.strokeStyle = "hsl(" + ((t * 50) % 360) + ",100%,60%)"; c.lineWidth = 3 * dpr; c.strokeRect(X(0), Y(0), FW * S, FH * S);
                  }
                  function tkUpd() {
                     const tk = tkNow(), el = $("flTk"), go = $("flGo"), info = coopDailyInfo("flw", FL_DAILY_GOLD_CAP);
                     if (el) el.innerHTML = `🎫 Vé: <b>${tk.n}/${FL_TK_MAX}</b>${tk.n < FL_TK_MAX ? " <small>(+1 sau " + tk.rem + "s)</small>" : ""}<br>💰 Hôm nay: <b>${info.used}/${FL_DAILY_GOLD_CAP}</b>`;
                     if (go) { go.disabled = tk.n <= 0; go.textContent = tk.n > 0 ? (G && G.over ? "Chơi lại!" : "Bay thôi!") : "Hết vé, chờ chút..."; }
                  }
                  function showMenu(res) {
                     const m = $("flMenu"); m.style.display = "flex";
                     m.innerHTML = `<div style="font-size:30px">🐔 Gà Bảo Vệ Vườn</div>${res ? `<div style="font-size:17px;line-height:1.6">${res}</div>` : `<div style="font-size:14px;font-weight:600;line-height:1.6;max-width:320px">Kéo ngón tay để bay và né. Gà tự bắn trứng diệt 🪰 🐛 🐞. Nhặt 🪙 💎 lấy vàng, 🌽 nâng cấp súng. Mỗi ${FL_BOSS_EVERY} sóng đánh bại 🦗 Châu chấu chúa để nhận thẻ bài 🃏 và nhiều vàng!</div>`}<div id="flTk" style="font-size:15px;line-height:1.6"></div><button id="flGo" onclick="flStart()">Bay thôi!</button>`;
                     tkUpd();
                  }
                  function loop(now) {
                     raf = requestAnimationFrame(loop);
                     const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
                     if (G && !G.over) { let acc = dt; while (acc > 1e-6) { const d = Math.min(acc, 1 / 60); step(d); acc -= d; if (G.over) break; } }
                     if (!G) G = null;
                     draw();
                     if (now - hudT > 200) {
                        hudT = now;
                        if (G && !G.over) { const info = coopDailyInfo("flw", FL_DAILY_GOLD_CAP); $("flStat").innerHTML = `<span>🐔 ${G.lives}</span><span>🌽 Cấp ${G.lvl}</span><span>🌊 Sóng ${G.wave}</span><span>💰 ${Math.min(FL_DAILY_GOLD_CAP, info.used + G.pend)}/${FL_DAILY_GOLD_CAP}</span>`; }
                        else { $("flStat").innerHTML = ""; tkUpd(); }
                     }
                     if (G && now - flushT > 4000) { flushT = now; flush(now - cloudT > 20000 && ((cloudT = now), true)); }
                  }
                  // ---------- ĐIỀU KHIỂN ----------
                  function pos(e) { const r = cv.getBoundingClientRect(), k = cv.width / (r.width || 1); return { x: ((e.clientX - r.left) * k - geo.ox) / geo.S, y: ((e.clientY - r.top) * k - geo.oy) / geo.S }; }
                  function aim(e) { if (!G || G.over) return; const p = pos(e); G.tx = clamp(p.x, 16, FW - 16); G.ty = clamp(p.y - 70, 60, FH - 30); }
                  cv.onpointerdown = (e) => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} aim(e); };
                  cv.onpointermove = (e) => aim(e);
                  const onKey = (e) => { if (!G || G.over) return; if (e.key === "ArrowLeft") G.tx = clamp(G.tx - 24, 16, FW - 16); else if (e.key === "ArrowRight") G.tx = clamp(G.tx + 24, 16, FW - 16); else if (e.key === "ArrowUp") G.ty = clamp(G.ty - 24, 60, FH - 30); else if (e.key === "ArrowDown") G.ty = clamp(G.ty + 24, 60, FH - 30); };
                  const onHide = () => { if (G && document.visibilityState === "hidden") flush(true); };
                  window.flStart = function () {
                     if (tkNow().n <= 0) return;
                     tkUse(); G = newGame(); $("flMenu").style.display = "none"; flushT = last; try { localStorage.setItem("fl_tk", JSON.stringify(TK)); } catch (e) {}
                  };
                  window.flOpen = function () {
                     tkLoad(); G = null; last = performance.now(); hudT = 0; flushT = last; cloudT = last;
                     $("mgLauncher").style.display = "none"; card.style.display = "block"; card.classList.add("fl-full"); document.body.style.overflow = "hidden";
                     try { navigator.wakeLock && navigator.wakeLock.request("screen"); } catch (e) {}
                     window.addEventListener("keydown", onKey); document.addEventListener("visibilitychange", onHide);
                     showMenu(""); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
                  };
                  window.flClose = function () {
                     const got = G ? G.paid + G.pend : 0; flush(true);
                     cancelAnimationFrame(raf); window.removeEventListener("keydown", onKey); document.removeEventListener("visibilitychange", onHide);
                     if (got > 0) showFloatingEffect("+" + got + " 🪙 Vàng từ Gà Bảo Vệ Vườn", "#7cb342");
                     G = null; card.classList.remove("fl-full"); document.body.style.overflow = ""; card.style.display = "none"; $("mgLauncher").style.display = "block";
                  };
                  $("flX").onclick = () => window.flClose();
                  window.addEventListener("pagehide", () => { if (G) flush(true); });
                  window.__fl = { step, draw, newGame, nextWave, flush, get G() { return G; }, set G(v) { G = v; }, tkLoad };
               })();

               // =====================================================
               // ===== RÚT TIỀN (Vàng -> VND) =========================
               // =====================================================
               const WD_MIN_LEVEL = 20; // cấp tối thiểu để mở khoá
               const WD_MIN_VND = 10000; // số tiền tối thiểu mỗi lần rút
               const WD_DIVISOR_OLD = 10000; // trước 00h00 02/12/2026: VND = Vàng * Cấp / 10.000
               const WD_DIVISOR_NEW = 500000; // từ 00h00 02/12/2026: VND = Vàng * Cấp / 500.000
               // 00h00 ngày 02/12/2026 (giờ Việt Nam, UTC+7) = 17h00 ngày 01/12/2026 (UTC)
               const WD_NEW_START_MS = Date.UTC(2026, 11, 1, 17, 0, 0);
               function wdDivisor() {
                  return nowMs() >= WD_NEW_START_MS ? WD_DIVISOR_NEW : WD_DIVISOR_OLD;
               }
               function wdDivisorTxt() {
                  return wdDivisor().toLocaleString("vi-VN");
               }
               const WD_COLLECTION = "withdrawals_001";
               const WD_METHODS = [
                  { id: "momo", label: "MoMo", type: "phone" },
                  { id: "zalopay", label: "ZaloPay", type: "phone" },
                  { id: "topup", label: "Nạp tiền điện thoại", type: "phone" },
                  { id: "bank", label: "Ngân hàng (ATM)", type: "bank" },
               ];
               let wdTab = "form";
               let wdUnsub = null;
               let wdBusy = false;
               let wdHistory = null; // null = đang tải
               let wdHistErr = "";
               const wdForm = {
                  method: "momo",
                  phone: "",
                  bankName: "",
                  bankNo: "",
                  bankHolder: "",
               };

               function wdVnd() {
                  return Math.floor(
                     ((Number(state.gold) || 0) * (Number(state.level) || 1)) /
                        wdDivisor(),
                  );
               }
               function wdFmt(n) {
                  return Number(n || 0).toLocaleString("vi-VN");
               }
               function wdEsc(s) {
                  return String(s == null ? "" : s).replace(
                     /[&<>"']/g,
                     (c) =>
                        ({
                           "&": "&amp;",
                           "<": "&lt;",
                           ">": "&gt;",
                           '"': "&quot;",
                           "'": "&#39;",
                        })[c],
                  );
               }
               function wdDate(v) {
                  if (!v) return "";
                  const d = typeof v.toDate === "function" ? v.toDate() : new Date(v);
                  if (isNaN(d)) return "";
                  const p = (n) => String(n).padStart(2, "0");
                  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
               }
               function wdMs(v) {
                  if (!v) return Date.now();
                  const d = typeof v.toDate === "function" ? v.toDate() : new Date(v);
                  return isNaN(d) ? Date.now() : d.getTime();
               }

               // Nhãn nhỏ dưới số Vàng trên thanh sticky
               function updateWithdrawTag() {
                  const tag = document.getElementById("wdTag");
                  if (!tag) return;
                  const lv = Number(state.level) || 1;
                  let cls, html;
                  if (lv < WD_MIN_LEVEL) {
                     cls = "wd-tag locked";
                     html = `<i class="fa-solid fa-lock"></i> Rút tiền: Cấp ${lv}/${WD_MIN_LEVEL}`;
                  } else {
                     const vnd = wdVnd();
                     if (vnd >= WD_MIN_VND) {
                        cls = "wd-tag ready";
                        html = `💵 Rút ngay . ${wdFmt(vnd)} VND`;
                     } else {
                        cls = "wd-tag open";
                        html = `💵 Rút tiền . ${wdFmt(vnd)} VND`;
                     }
                  }
                  if (tag.className !== cls) tag.className = cls;
                  if (tag.innerHTML !== html) tag.innerHTML = html;
                  const box = document.getElementById("goldBox");
                  if (box)
                     box.setAttribute(
                        "aria-disabled",
                        lv < WD_MIN_LEVEL ? "true" : "false",
                     );
               }

               window.openWithdraw = function () {
                  if (!currentUser) {
                     alert("Vui lòng đăng nhập để dùng tính năng Rút tiền.");
                     return;
                  }
                  wdTab = "form";
                  renderWd();
                  document.getElementById("withdrawModal").classList.add("show");
                  if ((Number(state.level) || 1) >= WD_MIN_LEVEL) startWdListener();
               };
               window.closeWithdraw = function () {
                  document.getElementById("withdrawModal").classList.remove("show");
                  stopWdListener();
               };

               function stopWdListener() {
                  if (wdUnsub) {
                     try {
                        wdUnsub();
                     } catch (e) {}
                     wdUnsub = null;
                  }
               }
               function startWdListener() {
                  stopWdListener();
                  wdHistory = null;
                  wdHistErr = "";
                  if (!db || !currentUser) return;
                  try {
                     const q = window.FB.query(
                        window.FB.collection(db, WD_COLLECTION),
                        window.FB.where("uid", "==", currentUser.uid),
                        window.FB.limit(50),
                     );
                     wdUnsub = window.FB.onSnapshot(
                        q,
                        (snap) => {
                           wdHistory = snap.docs.map((d) => ({
                              id: d.id,
                              ...d.data({ serverTimestamps: "estimate" }),
                           }));
                           renderWdHistory();
                        },
                        (err) => {
                           wdHistErr = err && err.message ? err.message : "Lỗi tải lịch sử";
                           wdHistory = [];
                           renderWdHistory();
                        },
                     );
                  } catch (e) {
                     wdHistErr = e.message || "Lỗi tải lịch sử";
                     wdHistory = [];
                  }
               }

               window.wdSwitch = function (tab) {
                  wdTab = tab;
                  renderWd();
               };
               window.wdPickMethod = function (id) {
                  wdForm.method = id;
                  renderWd();
               };
               window.wdSet = function (key, val) {
                  wdForm[key] = val;
               };

               function renderWd() {
                  const body = document.getElementById("wdBody");
                  if (!body) return;
                  const lv = Number(state.level) || 1;
                  const gold = Math.floor(Number(state.gold) || 0);

                  // ---- CHƯA ĐỦ CẤP: khoá + hướng dẫn ----
                  if (lv < WD_MIN_LEVEL) {
                     const pct = Math.min(100, Math.round((lv / WD_MIN_LEVEL) * 100));
                     const preview = Math.floor((gold * WD_MIN_LEVEL) / wdDivisor());
                     body.innerHTML = `
                        <div class="wd-lock">
                           <div class="wd-lock-ic">🔒</div>
                           <h4>Rút tiền mở khoá ở Cấp ${WD_MIN_LEVEL}</h4>
                           <div class="wd-prog"><div style="width:${pct}%"></div></div>
                           <div style="font-size:13px">Bạn đang ở <b>Cấp ${lv}</b> - còn <b>${WD_MIN_LEVEL - lv} cấp</b> nữa là rút được!</div>
                           <div class="wd-note" style="text-align:left">
                              <b>Cách tính tiền:</b> Vàng × Cấp ÷ ${wdDivisorTxt()} (làm tròn xuống).<br>
                              Cần ít nhất <b>${wdFmt(WD_MIN_VND)} VND</b> mới gửi được yêu cầu rút.<br>
                              Cấp càng cao, 1 Vàng càng đổi được nhiều tiền hơn. Với ${wdFmt(gold)} Vàng hiện có, ở Cấp ${WD_MIN_LEVEL} bạn sẽ có khoảng <b>${wdFmt(preview)} VND</b>.
                           </div>
                           <button class="primary" style="width:100%" onclick="closeWithdraw()">
                              <i class="fa-solid fa-seedling"></i> Tiếp tục chơi để lên cấp
                           </button>
                        </div>`;
                     return;
                  }

                  // ---- ĐÃ MỞ KHOÁ ----
                  const tabs = `
                     <div class="wd-tabs">
                        <button class="${wdTab === "form" ? "on" : ""}" onclick="wdSwitch('form')">💸 Rút tiền</button>
                        <button class="${wdTab === "history" ? "on" : ""}" onclick="wdSwitch('history')">🕘 Lịch sử thanh toán</button>
                     </div>`;

                  if (wdTab === "history") {
                     body.innerHTML = tabs + `<div id="wdHistList"></div>`;
                     renderWdHistory();
                     return;
                  }

                  const vnd = wdVnd();
                  const enough = vnd >= WD_MIN_VND;
                  const m = WD_METHODS.find((x) => x.id === wdForm.method) || WD_METHODS[0];
                  const missingGold = Math.max(
                     0,
                     Math.ceil((WD_MIN_VND * wdDivisor()) / lv) - gold,
                  );
                  const progress = enough
                     ? ""
                     : `<div class="wd-prog"><div style="width:${Math.min(100, (vnd / WD_MIN_VND) * 100)}%"></div></div>
                        <div class="wd-sub">Còn thiếu <b>${wdFmt(WD_MIN_VND - vnd)} VND</b> (khoảng ${wdFmt(missingGold)} Vàng nữa ở Cấp ${lv})</div>`;

                  const chips = WD_METHODS.map(
                     (x) =>
                        `<button class="wd-chip ${x.id === m.id ? "on" : ""}" onclick="wdPickMethod('${x.id}')">${x.label}</button>`,
                  ).join("");

                  let fields;
                  if (m.type === "bank") {
                     fields = `
                        <input class="wd-input" placeholder="Tên ngân hàng (vd: Vietcombank)" value="${wdEsc(wdForm.bankName)}" oninput="wdSet('bankName', this.value)">
                        <input class="wd-input" placeholder="Số tài khoản" inputmode="numeric" value="${wdEsc(wdForm.bankNo)}" oninput="wdSet('bankNo', this.value)">
                        <input class="wd-input" placeholder="Tên chủ tài khoản (không dấu)" value="${wdEsc(wdForm.bankHolder)}" oninput="wdSet('bankHolder', this.value)">`;
                  } else {
                     fields = `<input class="wd-input" placeholder="${m.id === "topup" ? "Số điện thoại cần nạp tiền" : "Số điện thoại " + m.label}  (vd: 09012345678)" inputmode="tel" value="${wdEsc(wdForm.phone)}" oninput="wdSet('phone', this.value)">`;
                  }

                  body.innerHTML =
                     tabs +
                     `
                     <div class="wd-hero">
                        <div style="font-size:14px">Số tiền hiện có:</div>
                        <div class="wd-big">${wdFmt(vnd)} VND</div>
                        <div class="wd-sub">${wdFmt(gold)} Vàng × Cấp ${lv} ÷ ${wdDivisorTxt()}</div>
                        ${progress}
                        <div class="wd-warn">Cần ít nhất ${wdFmt(WD_MIN_VND)} VND (mười nghìn đồng, bốn số không) mới yêu cầu rút được. Đừng nhầm giữa 10 VND và 10.000 VND!</div>
                     </div>
                     <div class="wd-label">Chọn hình thức nhận tiền:</div>
                     <div class="wd-methods">${chips}</div>
                     <div class="wd-label">Thông tin nhận tiền (${m.label}):</div>
                     ${fields}
                     <div class="wd-note">
                        Chọn hình thức thanh toán rồi nhập đúng thông tin. Ví điện tử / nạp tiền điện thoại: nhập số điện thoại. Ngân hàng: nhập đủ Tên ngân hàng, Số tài khoản, Tên chủ tài khoản.<br>
                        <b>Lưu ý:</b> gửi yêu cầu sẽ trừ <b>toàn bộ ${wdFmt(gold)} Vàng</b> để đổi lấy ${wdFmt(vnd)} VND. Nhập sai thông tin có thể không nhận được tiền.
                     </div>
                     <button id="wdSubmit" class="primary" style="width:100%;font-size:15px" ${enough && !wdBusy ? "" : "disabled"} onclick="submitWithdraw()">
                        ${wdBusy ? "Đang gửi..." : enough ? "GỬI YÊU CẦU RÚT TIỀN" : "CHƯA ĐỦ " + wdFmt(WD_MIN_VND) + " VND"}
                     </button>`;
               }

               function wdAccountText(r) {
                  const a = r.account || {};
                  if (r.method === "bank")
                     return `${wdEsc(a.bankName)} - ${wdEsc(a.accountNumber)} - ${wdEsc(a.accountName)}`;
                  return wdEsc(a.phone);
               }

               function renderWdHistory() {
                  const box = document.getElementById("wdHistList");
                  if (!box) return;
                  if (wdHistory === null) {
                     box.innerHTML = `<div class="wd-empty"><i class="fa-solid fa-spinner fa-spin"></i> Đang tải lịch sử...</div>`;
                     return;
                  }
                  if (wdHistErr) {
                     box.innerHTML = `<div class="wd-empty" style="color:var(--danger)">Không tải được lịch sử: ${wdEsc(wdHistErr)}</div>`;
                     return;
                  }
                  if (!wdHistory.length) {
                     box.innerHTML = `<div class="wd-empty">Bạn chưa có yêu cầu rút tiền nào.</div>`;
                     return;
                  }
                  const list = wdHistory
                     .slice()
                     .sort((a, b) => wdMs(b.createdAt) - wdMs(a.createdAt));
                  box.innerHTML =
                     `<div class="wd-sub" style="margin-bottom:8px">Trạng thái tự cập nhật khi yêu cầu được xử lý.</div>` +
                     list
                        .map((r) => {
                           const paid = r.status === "paid";
                           const pending = r.status === "pending";
                           const badge = paid
                              ? `<span class="wd-badge paid">✅ Đã thanh toán</span>`
                              : pending
                                ? `<span class="wd-badge pending">⏳ Đang xử lý</span>`
                                : `<span class="wd-badge other">${wdEsc(r.status || "-")}</span>`;
                           const steps = `
                              <div class="wd-steps">
                                 <span class="done">● Đã gửi</span>
                                 <i class="line ${paid ? "done" : ""}"></i>
                                 <span class="${paid ? "done" : pending ? "now" : ""}">● Đang xử lý</span>
                                 <i class="line ${paid ? "done" : ""}"></i>
                                 <span class="${paid ? "done" : ""}">${paid ? "●" : "○"} Đã thanh toán</span>
                              </div>`;
                           return `
                              <div class="wd-hi">
                                 <div class="wd-hi-top"><b>${wdFmt(r.amountVND)} VND</b>${badge}</div>
                                 <div class="wd-hi-meta">${wdEsc(r.methodLabel || r.method)} . ${wdAccountText(r)}</div>
                                 <div class="wd-hi-meta">Gửi lúc ${wdDate(r.createdAt)} . đã đổi ${wdFmt(r.gold)} Vàng (Cấp ${wdEsc(r.level)})</div>
                                 ${paid && r.paidAt ? `<div class="wd-hi-meta">Thanh toán lúc ${wdDate(r.paidAt)}</div>` : ""}
                                 ${steps}
                              </div>`;
                        })
                        .join("");
               }

               // Chuẩn hoá + kiểm tra thông tin nhận tiền
               function wdCollectAccount(m) {
                  if (m.type === "phone") {
                     let p = String(wdForm.phone || "").replace(/[\s.\-]/g, "");
                     if (p.startsWith("+84")) p = "0" + p.slice(3);
                     if (!/^0\d{9}$/.test(p))
                        return { ok: false, msg: "Số điện thoại không hợp lệ (cần 10 số, bắt đầu bằng 0)." };
                     return { ok: true, data: { phone: p } };
                  }
                  const bankName = String(wdForm.bankName || "").trim();
                  const bankNo = String(wdForm.bankNo || "").replace(/[\s.\-]/g, "");
                  const holder = String(wdForm.bankHolder || "")
                     .trim()
                     .normalize("NFD")
                     .replace(/[\u0300-\u036f]/g, "")
                     .replace(/đ/gi, "D")
                     .replace(/\s+/g, " ")
                     .toUpperCase();
                  if (bankName.length < 2)
                     return { ok: false, msg: "Vui lòng nhập tên ngân hàng." };
                  if (!/^\d{6,20}$/.test(bankNo))
                     return { ok: false, msg: "Số tài khoản không hợp lệ (6–20 chữ số)." };
                  if (!/^[A-Z ]{4,}$/.test(holder))
                     return { ok: false, msg: "Vui lòng nhập tên chủ tài khoản (chỉ chữ cái, không dấu)." };
                  return {
                     ok: true,
                     data: { bankName, accountNumber: bankNo, accountName: holder },
                  };
               }

               window.submitWithdraw = async function () {
                  if (wdBusy) return;
                  if (!currentUser || !db || !cloudReady || !isCloudStateLoaded) {
                     alert("Chưa kết nối máy chủ. Vui lòng đợi game tải xong rồi thử lại.");
                     return;
                  }
                  const lv = Number(state.level) || 1;
                  if (lv < WD_MIN_LEVEL) {
                     alert(`Bạn cần đạt Cấp ${WD_MIN_LEVEL} để rút tiền.`);
                     return;
                  }
                  const gold = Math.floor(Number(state.gold) || 0);
                  const vnd = Math.floor((gold * lv) / wdDivisor());
                  if (vnd < WD_MIN_VND) {
                     alert(`Cần ít nhất ${wdFmt(WD_MIN_VND)} VND mới rút được.`);
                     return;
                  }
                  const m = WD_METHODS.find((x) => x.id === wdForm.method) || WD_METHODS[0];
                  const acc = wdCollectAccount(m);
                  if (!acc.ok) {
                     alert(acc.msg);
                     return;
                  }
                  const accTxt =
                     m.type === "bank"
                        ? `${acc.data.bankName} - ${acc.data.accountNumber} - ${acc.data.accountName}`
                        : acc.data.phone;
                  if (
                     !confirm(
                        `Xác nhận rút ${wdFmt(vnd)} VND về ${m.label}:\n${accTxt}\n\nToàn bộ ${wdFmt(gold)} Vàng sẽ bị trừ. Bạn chắc chắn chứ?`,
                     )
                  )
                     return;

                  wdBusy = true;
                  state.gold -= gold; // giữ chỗ để không tiêu Vàng trong lúc gửi
                  renderStats();
                  renderWd();
                  try {
                     await window.FB.addDoc(window.FB.collection(db, WD_COLLECTION), {
                        uid: currentUser.uid,
                        displayName: currentUser.displayName || "Nông dân ẩn danh",
                        email: currentUser.email || "",
                        method: m.id,
                        methodLabel: m.label,
                        account: acc.data,
                        gold: gold,
                        level: lv,
                        amountVND: vnd,
                        status: "pending",
                        createdAt: window.FB.serverTimestamp(),
                        paidAt: null,
                     });
                  } catch (e) {
                     state.gold += gold; // gửi lỗi -> hoàn lại Vàng
                     wdBusy = false;
                     renderStats();
                     renderWd();
                     alert("Gửi yêu cầu thất bại: " + (e && e.message ? e.message : e));
                     return;
                  }
                  try {
                     save(true);
                     await flushSaveToCloud(true);
                  } catch (e) {}
                  wdBusy = false;
                  wdTab = "history";
                  renderStats();
                  renderWd();
                  alert("Đã gửi yêu cầu rút tiền! Bạn có thể theo dõi trạng thái ở mục Lịch sử thanh toán.");
               };

               function gameTick() {
                  if (srvBase === null && syncFail < 3) return;
                  processCrops();
                  processMachines();
                  processAnimals();
                  const activePanel = document.querySelector(".panel.active");
                  if (activePanel) {
                     const panelId = activePanel.id;
                     if (panelId === "panel-farm") renderFarm();
                     else if (panelId === "panel-machines") renderMachines();
                     else if (panelId === "panel-animals") renderAnimals();
                     else if (panelId === "panel-truck") renderTruck();
                  }
                  renderStats();
               }

               initFirebase();
               setInterval(gameTick, 1000);
               let hiddenAt = 0;
               document.addEventListener("visibilitychange", () => {
                  if (document.visibilityState === "hidden") {
                     hiddenAt = new Date().getTime();
                     flushSaveToCloud(false, 0); // chỉ lưu nếu có thay đổi (không giãn cách: lưới an toàn khi chuyển app/kill app)
                     flushLbQueue(true); // đẩy điểm BXH đang chờ (nếu có)
                  } else if (
                     currentUser &&
                     new Date().getTime() - hiddenAt > 2 * 60 * 1000
                  ) {
                     syncServerClock(); // rời app > 2 phút mới đồng bộ lại giờ
                  }
               });
               setInterval(
                  () => {
                     if (currentUser) syncServerClock();
                  },
                  10 * 60 * 1000,
               );
               setInterval(() => {
                  if (srvBase === null && currentUser) syncServerClock();
               }, 15000);
               window.addEventListener("beforeunload", () => {
                  flushSaveToCloud(false);
               });
			   window.addEventListener("pagehide", () => {
				   flushSaveToCloud(false, 0);
				});

               // ===== 🐟 AO CÁ NÔNG TRẠI (kiểu Insaniquarium): nuôi cá, nhặt xu, đập sâu bọ, hạ trùm trong 3 phút =====
               (function () {
                  // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
                  const AQ_TIME = 180;            // Thời gian 1 màn (giây)
                  const AQ_START_XU = 80;         // Xu trong ao lúc bắt đầu (xu chỉ dùng trong ván, KHÔNG phải Vàng)
                  const AQ_FISH_COST = 50;        // Giá mua 1 con cá
                  const AQ_FISH_MAX = 8;          // Số cá tối đa
                  const AQ_FOOD_COST = 5;         // Giá mỗi lần rải thức ăn
                  const AQ_FOOD_UP = [150, 300];  // Giá nâng cấp thức ăn (mỗi cấp +1 viên/lần rải)
                  const AQ_GUN_UP = [220, 420];   // Giá nâng cấp lực đập (mỗi cấp +1 sát thương)
                  const AQ_INV_AT = [25, 50, 75, 100];     // Giây xuất hiện sâu bọ
                  const AQ_INV_HP = 28;           // Máu sâu bọ
                  const AQ_BOSS_AT = 120;         // Giây xuất hiện trùm cua
                  const AQ_BOSS_HP = 110;          // Máu trùm
                  const AQ_GOLD_WIN = 20;         // Vàng cơ bản khi hạ trùm
                  const AQ_GOLD_BONUS_MAX = 20;   // Vàng thưởng thêm tối đa theo số xu nhặt được
                  const AQ_BONUS_SCORE = 700;     // Nhặt đủ chừng này xu thì nhận đủ thưởng thêm
                  const AQ_GOLD_LOSE = 2;         // Vàng an ủi khi thua
                  // AQ_DAILY_GOLD_CAP: trần/ngày giờ tính động bằng mgGameCap() (khối CÂN BẰNG THƯỞNG MINIGAME), thưởng nhân theo mgUnit()
                  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                  MG_FS_SKIP.mg_aq = 1; // tự toàn màn hình, không dùng khung chung
                  const W = 540, H = 340, FLOOR = H - 36;
                  const $ = (id) => document.getElementById(id);
                  const FE = ["\uD83D\uDC1F", "\uD83D\uDC20", "\uD83D\uDC21"], FP = [38, 54, 76], CV = [10, 25, 60], NEED = [5, 10];
                  let G = null, raf = 0, last = 0, ctx = null, cv = null;

                  const st = document.createElement("style");
                  st.textContent = `#mg_aq.aq-full{position:fixed;inset:0;z-index:2147483000;margin:0;border-radius:0;overflow-y:auto;background:#fff}
                  .aq-wrap{max-width:780px;margin:0 auto}.aq-wrap canvas{width:100%;height:auto;display:block;border-radius:12px;touch-action:none;background:#4dabf7}
                  .aq-hud{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;font-size:13px;font-weight:700;margin:6px 0}
                  .aq-hud span{background:#fff;border:1px solid var(--line);border-radius:8px;padding:2px 8px}
                  .aq-shop{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-width:780px;margin:8px auto 0}
                  .aq-shop button{padding:8px 4px;font-size:12px;line-height:1.25;white-space:pre-line}#aqB2,#aqB3{outline:2px dashed #fff;outline-offset:-5px}.aq-shop button:disabled{opacity:.55}`;
                  document.head.appendChild(st);
                  const card = document.createElement("div");
                  card.className = "card"; card.id = "mg_aq"; card.style.display = "none";
                  card.innerHTML = `<div class="row-between"><button class="ghost" onclick="aqClose()" style="padding:4px 10px">&#8592; Quay l\u1EA1i</button><b>\uD83D\uDC1F Ao C\u00E1 N\u00F4ng Tr\u1EA1i</b></div>
                  <div id="aqLobby"></div>
                  <div id="aqPlay" style="display:none"><div class="aq-hud" id="aqHud"></div>
                  <div class="aq-wrap"><canvas id="aqCv" width="${W}" height="${H}"></canvas></div>
                  <div style="text-align:center;font-size:12px;font-weight:700;margin-top:8px;color:var(--muted)">\uD83D\uDED2 C\u1EECA H\u00C0NG (tr\u1EA3 b\u1EB1ng xu trong v\u00E1n) \u2014 b\u1EA5m n\u00FAt \u0111\u1EC3 mua / n\u00E2ng c\u1EA5p</div><div class="aq-shop"><button class="primary" id="aqB1" onclick="aqBuy('f')"></button><button class="gold" id="aqB2" onclick="aqBuy('d')"></button><button class="blue" id="aqB3" onclick="aqBuy('g')"></button></div></div>
                  <div class="mem-result" id="aqRes" style="display:none;text-align:center"></div>`;
                  $("panel-minigame").appendChild(card);
                  cv = $("aqCv"); ctx = cv.getContext("2d");
                  const btn = document.createElement("button");
                  btn.className = "mg-app"; btn.onclick = () => window.aqOpen();
                  btn.innerHTML = '<span class="mg-ico">\uD83D\uDC1F</span><span class="mg-name">Ao C\u00E1 N\u00F4ng Tr\u1EA1i</span>';
                  $("mgLauncher").querySelector(".mg-apps").insertBefore(btn, $("mgLauncher").querySelector(".mg-apps").firstElementChild);

                  function lobby(note) {
                     $("aqLobby").style.display = "block"; $("aqPlay").style.display = "none"; $("aqRes").style.display = "none";
                     $("aqLobby").innerHTML = `${note || ""}<div style="font-size:13px;line-height:1.55;margin:10px 0;text-align:center">
                     \uD83C\uDF5E <b>Ch\u1EA1m v\u00E0o n\u01B0\u1EDBc</b> \u0111\u1EC3 r\u1EA3i th\u1EE9c \u0103n (${AQ_FOOD_COST} xu) \u2192 c\u00E1 \u0103n no s\u1EBD l\u1EDBn d\u1EA7n.<br>
                     \uD83E\uDE99 C\u00E1 l\u1EDBn <b>nh\u1EA3 xu</b>: ch\u1EA1m v\u00E0o xu \u0111\u1EC3 nh\u1EB7t, \u0111\u1EEBng \u0111\u1EC3 xu r\u01A1i qu\u00E1 l\u00E2u.<br>
                     \uD83D\uDC1B S\u00E2u b\u1ECD x\u00E2m nh\u1EADp ao: <b>ch\u1EA1m li\u00EAn t\u1EE5c</b> \u0111\u1EC3 \u0111\u1EADp, k\u1EBBo n\u00F3 \u0103n h\u1EBFt c\u00E1!<br>
                     \uD83E\uDD80 Cu\u1ED1i m\u00E0n c\u00F3 <b>Tr\u00F9m Cua</b>. H\u1EA1 tr\u00F9m trong ${AQ_TIME / 60} ph\u00FAt \u0111\u1EC3 th\u1EAFng.<br>
                     \uD83C\uDF81 Th\u1EAFng: <b>${AQ_GOLD_WIN}\u2013${AQ_GOLD_WIN + AQ_GOLD_BONUS_MAX} \uD83E\uDE99 V\u00E0ng</b> (nh\u1EB7t c\u00E0ng nhi\u1EC1u xu c\u00E0ng nhi\u1EC1u v\u00E0ng).</div>
                     ${coopDailyLine(mgDailyInfoKey("aq"))}
                     <div style="text-align:center;margin:10px 0"><button class="primary" onclick="aqStart()">\uD83C\uDFAE Ch\u01A1i ngay (c\u00F3 th\u01B0\u1EDFng \uD83E\uDE99)</button></div>`;
                  }
                  window.aqOpen = function () {
                     $("mgLauncher").style.display = "none"; card.style.display = "block"; card.classList.add("aq-full");
                     document.body.style.overflow = "hidden"; lobby(); window.scrollTo({ top: 0 });
                  };
                  window.aqClose = function () {
                     cancelAnimationFrame(raf); G = null; card.classList.remove("aq-full"); document.body.style.overflow = "";
                     card.style.display = "none"; $("mgLauncher").style.display = "block";
                  };
                  window.aqBack = function () { cancelAnimationFrame(raf); G = null; lobby(); };
                  window.aqStart = function () {
                     G = { t: AQ_TIME, xu: AQ_START_XU, score: 0, fish: [], food: [], coins: [], mons: [], fx: [], foodLv: 0, gunLv: 0, sp: {}, ban: "", banT: 0, over: false, ts: 0 };
                     addFish(); addFish();
                     $("aqLobby").style.display = "none"; $("aqRes").style.display = "none"; $("aqPlay").style.display = "block";
                     last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
                  };
                  function addFish() { G.fish.push({ x: 70 + Math.random() * (W - 140), y: 60 + Math.random() * 120, vx: Math.random() < .5 ? -32 : 32, ph: Math.random() * 6, s: 0, eat: 0, h: 100, ct: 3 + Math.random() * 3, dead: false }); }
                  window.aqBuy = function (k) {
                     if (!G || G.over) return;
                     if (k === "f") { if (G.xu >= AQ_FISH_COST && G.fish.length < AQ_FISH_MAX) { G.xu -= AQ_FISH_COST; addFish(); } }
                     else if (k === "d") { const c = AQ_FOOD_UP[G.foodLv]; if (c != null && G.xu >= c) { G.xu -= c; G.foodLv++; } }
                     else { const c = AQ_GUN_UP[G.gunLv]; if (c != null && G.xu >= c) { G.xu -= c; G.gunLv++; } }
                  };
                  const fx = (x, y, txt) => G.fx.push({ x, y, txt, life: 1 });
                  const banner = (t) => { G.ban = t; G.banT = 3; };
                  function spawn(boss) {
                     const hp = boss ? AQ_BOSS_HP : AQ_INV_HP;
                     G.mons.push({ x: W / 2 + (Math.random() - .5) * 300, y: -20, hp, max: hp, boss, eat: 1.2 });
                     banner(boss ? "\uD83E\uDD80 TR\u00D9M CUA XU\u1EA4T HI\u1EC6N! Ch\u1EA1m \u0111\u1EC3 \u0111\u1EADp!" : "\uD83D\uDC1B S\u00E2u b\u1ECD x\u00E2m nh\u1EADp! Ch\u1EA1m \u0111\u1EC3 \u0111\u1EADp!");
                  }
                  cv.addEventListener("pointerdown", (ev) => {
                     if (!G || G.over) return; ev.preventDefault();
                     const r = cv.getBoundingClientRect(), x = (ev.clientX - r.left) * W / r.width, y = (ev.clientY - r.top) * H / r.height;
                     for (const c of G.coins) if (!c.gone && Math.hypot(c.x - x, c.y - y) < 32) { c.gone = true; G.xu += c.v; G.score += c.v; fx(c.x, c.y, "+" + c.v); return; }
                     for (const m of G.mons) if (Math.hypot(m.x - x, m.y - y) < (m.boss ? 58 : 38)) {
                        m.hp -= 1 + G.gunLv; m.y -= 4; fx(x, y, "\uD83D\uDCA5");
                        if (m.hp <= 0) { m.gone = true; if (m.boss) { G.bossDead = true; } else { for (let i = 0; i < 3; i++) G.coins.push({ x: m.x + i * 14 - 14, y: m.y, v: 25, life: 9 }); } }
                        return;
                     }
                     if (G.xu >= AQ_FOOD_COST && G.food.length < 8) { G.xu -= AQ_FOOD_COST; for (let i = 0; i <= G.foodLv; i++) G.food.push({ x: x + (i - G.foodLv / 2) * 12, y: 8 }); }
                  });

                  function step(dt) {
                     G.t -= dt; G.ts += dt; const e = AQ_TIME - G.t;
                     AQ_INV_AT.forEach((a, i) => { if (e >= a && !G.sp["i" + i]) { G.sp["i" + i] = 1; spawn(false); } });
                     if (e >= AQ_BOSS_AT && !G.sp.b) { G.sp.b = 1; spawn(true); }
                     G.fish.forEach((f) => {
                        f.h -= dt * 9; let tx = null, ty = null;
                        if (f.h < 50) { let b = 1e9, t = null; G.food.forEach((o) => { const d = Math.hypot(o.x - f.x, o.y - f.y); if (!o.gone && d < b) { b = d; t = o; } }); if (t) { tx = t.x; ty = t.y; if (b < 22) { t.gone = true; f.h = 100; f.eat++; if (f.s < 2 && f.eat >= NEED[f.s]) { f.s++; f.eat = 0; fx(f.x, f.y - 20, "L\u1EDBn!"); } } } }
                        if (tx !== null) { const a = Math.atan2(ty - f.y, tx - f.x); f.vx = Math.cos(a) * 62; f.y += Math.sin(a) * 62 * dt; }
                        else { if (Math.abs(f.vx) < 20) f.vx = f.vx < 0 ? -32 : 32; f.y += Math.sin(G.ts * 1.3 + f.ph) * 14 * dt; }
                        f.x += f.vx * dt; if (f.x < 32) { f.x = 32; f.vx = Math.abs(f.vx); } if (f.x > W - 32) { f.x = W - 32; f.vx = -Math.abs(f.vx); }
                        f.y = Math.max(46, Math.min(FLOOR - 30, f.y));
                        f.ct -= dt; if (f.ct <= 0) { G.coins.push({ x: f.x, y: f.y, v: CV[f.s], life: 9 }); f.ct = 8.5 + Math.random() * 4; }
                        if (f.h <= 0) { f.dead = true; fx(f.x, f.y, "\uD83D\uDC80"); }
                     });
                     G.food.forEach((o) => { o.y += 42 * dt; if (o.y >= FLOOR) o.gone = true; });
                     G.coins.forEach((c) => { c.y = Math.min(FLOOR - 10, c.y + 55 * dt); c.life -= dt; if (c.life <= 0) c.gone = true; });
                     G.mons.forEach((m) => {
                        let b = 1e9, t = null; G.fish.forEach((f) => { const d = Math.hypot(f.x - m.x, f.y - m.y); if (!f.dead && d < b) { b = d; t = f; } });
                        if (t) { const a = Math.atan2(t.y - m.y, t.x - m.x), sp = m.boss ? 38 : 52; m.x += Math.cos(a) * sp * dt; m.y += Math.sin(a) * sp * dt;
                           if (b < (m.boss ? 48 : 32)) { m.eat -= dt; if (m.eat <= 0) { t.dead = true; m.eat = m.boss ? 1.7 : 1.5; fx(t.x, t.y, "\uD83D\uDE31"); } } }
                        else m.y = Math.min(m.y + 20 * dt, FLOOR - 30);
                     });
                     G.fish = G.fish.filter((f) => !f.dead); G.food = G.food.filter((o) => !o.gone); G.coins = G.coins.filter((c) => !c.gone); G.mons = G.mons.filter((m) => !m.gone);
                     G.fx.forEach((o) => { o.life -= dt * 1.2; o.y -= 24 * dt; }); G.fx = G.fx.filter((o) => o.life > 0);
                     if (G.banT > 0) G.banT -= dt;
                     if (G.bossDead) end(true); else if (G.t <= 0) end(false, "\uD83D\uDD52 H\u1EBFt gi\u1EDD m\u00E0 Tr\u00F9m Cua ch\u01B0a b\u1ECB h\u1EA1."); else if (!G.fish.length && G.xu < AQ_FISH_COST) end(false, "\uD83D\uDC1F C\u1EA3 ao \u0111\u00E3 h\u1EBFt c\u00E1.");
                  }
                  function E(ch, x, y, px, flip) {
                     ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
                     const sp = window.__emoSprite ? window.__emoSprite(ch, px) : null;
                     if (sp) ctx.drawImage(sp, -sp.width / 2, -sp.height / 2); else { ctx.font = px + "px serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(ch, 0, 0); }
                     ctx.restore();
                  }
                  function draw() {
                     const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#8ce0ff"); g.addColorStop(1, "#1c7ed6"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
                     ctx.fillStyle = "rgba(255,255,255,.18)"; for (let i = 0; i < 7; i++) { const bx = (i * 67 + 20) % W, by = H - ((G.ts * 20 + i * 53) % H); ctx.beginPath(); ctx.arc(bx, by, 3 + i % 3, 0, 7); ctx.fill(); }
                     ctx.fillStyle = "#e9d8a6"; ctx.fillRect(0, FLOOR + 6, W, H); [40, 170, 300, 430, 510].forEach((x, i) => E(i % 2 ? "\uD83C\uDF3E" : "\uD83C\uDF3F", x, FLOOR + 4, 42));
                     G.coins.forEach((c) => { if (c.life < 2 && Math.floor(c.life * 6) % 2) return;
                        if (c.v >= 60) E("\uD83D\uDC8E", c.x, c.y, 36); else { ctx.fillStyle = c.v >= 25 ? "#dee2e6" : "#ffd43b"; ctx.strokeStyle = "#e67700"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(c.x, c.y, c.v >= 25 ? 16 : 13, 0, 7); ctx.fill(); ctx.stroke(); } });
                     G.food.forEach((o) => { ctx.fillStyle = "#c2863a"; ctx.beginPath(); ctx.arc(o.x, o.y, 6, 0, 7); ctx.fill(); });
                     G.fish.forEach((f) => { E(FE[f.s], f.x, f.y, FP[f.s], f.vx > 0); if (f.h < 40 && Math.floor(G.ts * 4) % 2) { const hy = f.y - FP[f.s] * .75; ctx.fillStyle = "#e03131"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(f.x, hy, 10, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#fff"; ctx.font = "800 15px Arial,sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("!", f.x, hy + 1); } });
                     G.mons.forEach((m) => { E(m.boss ? "\uD83E\uDD80" : "\uD83D\uDC1B", m.x, m.y, m.boss ? 100 : 56);
                        const w = m.boss ? 96 : 56; ctx.fillStyle = "#212529"; ctx.fillRect(m.x - w / 2, m.y - (m.boss ? 64 : 40), w, 7); ctx.fillStyle = "#f03e3e"; ctx.fillRect(m.x - w / 2, m.y - (m.boss ? 64 : 40), w * Math.max(0, m.hp / m.max), 7); });
                     ctx.font = "800 22px 'Baloo 2',sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#fff";
                     G.fx.forEach((o) => { ctx.globalAlpha = Math.max(0, o.life); ctx.fillText(o.txt, o.x, o.y); }); ctx.globalAlpha = 1;
                     if (G.banT > 0) { ctx.font = "800 18px 'Baloo 2',sans-serif"; ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.fillRect(0, 40, W, 30); ctx.fillStyle = "#ffe066"; ctx.fillText(G.ban, W / 2, 56); }
                  }
                  function hud() {
                     const s = Math.max(0, Math.ceil(G.t));
                     $("aqHud").innerHTML = `<span>\uD83D\uDD52 ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}</span><span>\uD83E\uDE99 Xu: ${G.xu}</span><span>\u2B50 ${G.score}</span><span>\uD83D\uDC1F ${G.fish.length}/${AQ_FISH_MAX}</span><span>\uD83C\uDF5E Lv${G.foodLv + 1}</span><span>\uD83D\uDD28 Lv${G.gunLv + 1}</span>`;
                     const f = $("aqB1"), d = $("aqB2"), g = $("aqB3"), dc = AQ_FOOD_UP[G.foodLv], gc = AQ_GUN_UP[G.gunLv];
                     f.textContent = G.fish.length >= AQ_FISH_MAX ? "\uD83D\uDC1F Ao \u0111\u00E3 \u0111\u1EA7y c\u00E1" : `\uD83D\uDC1F MUA TH\u00CAM C\u00C1\n${AQ_FISH_COST} xu`; f.disabled = G.xu < AQ_FISH_COST || G.fish.length >= AQ_FISH_MAX;
                     d.textContent = dc == null ? "\u2714 Th\u1EE9c \u0103n\n\u0110\u00E3 t\u1ED1i \u0111a" : `\u25B2 N\u00C2NG C\u1EA4P\n\uD83C\uDF5E Th\u1EE9c \u0103n Lv${G.foodLv + 1} \u2192 ${G.foodLv + 2}\n${dc} xu`; d.disabled = dc == null || G.xu < dc;
                     g.textContent = gc == null ? "\u2714 B\u00FAa \u0111\u1EADp\n\u0110\u00E3 t\u1ED1i \u0111a" : `\u25B2 N\u00C2NG C\u1EA4P\n\uD83D\uDD28 B\u00FAa \u0111\u1EADp Lv${G.gunLv + 1} \u2192 ${G.gunLv + 2}\n${gc} xu`; g.disabled = gc == null || G.xu < gc;
                     [f, d, g].forEach((b) => (b.style.whiteSpace = "pre-line"));
                  }
                  function loop(ts) { if (!G || G.over) return; const dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts; step(dt); if (G && !G.over) { draw(); hud(); raf = requestAnimationFrame(loop); } }
                  function end(win, why) {
                     if (G.over) return; G.over = true; cancelAnimationFrame(raf); draw();
                     const want = win ? Math.round(AQ_GOLD_WIN + AQ_GOLD_BONUS_MAX * Math.min(1, G.score / AQ_BONUS_SCORE)) : AQ_GOLD_LOSE;
                     const gr = mgGrantScaled("aq", want * mgUnit(), mgGameCap());
                     renderStats(); save();
                     if (gr.given > 0) { showFloatingEffect("+" + gr.given + " \uD83E\uDE99 V\u00E0ng", "#fb8c00"); if (typeof flushSaveToCloud === "function") flushSaveToCloud(true, 0); }
                     const res = $("aqRes");
                     res.innerHTML = `<div style="font-size:17px;font-weight:700">${win ? "\uD83C\uDF89 B\u1EA1n \u0111\u00E3 h\u1EA1 Tr\u00F9m Cua, b\u1EA3o v\u1EC7 \u0111\u01B0\u1EE3c ao c\u00E1!" : "\uD83D\uDC80 Th\u1EA5t b\u1EA1i. " + why}</div>
                     <div style="margin:6px 0;font-size:13px">\u2B50 Xu nh\u1EB7t \u0111\u01B0\u1EE3c: <b>${G.score}</b>.${coopRewardNote(gr)}</div>
                     <div style="margin-top:8px"><button class="primary" onclick="aqStart()">Ch\u01A1i l\u1EA1i</button> <button class="ghost" onclick="aqBack()">V\u1EC1 s\u1EA3nh</button></div>`;
                     res.style.display = "block"; $("aqPlay").style.display = "none"; $("aqLobby").style.display = "none";
                  }
               })();

               // ===== ⛏️ ĐÀO VÀNG (Gold Miner): ông già thả móc câu vàng, đá, kim cương trước khi hết giờ =====
               (function () {
                  // >>>>>>>>>>>>>>>> CÁC BIẾN TÙY CHỈNH (sửa số ở đây) <<<<<<<<<<<<<<<<
                  const GM_TIME = 46;                 // Thời gian mỗi màn (giây)
                  const GM_GOALS = [700, 2000, 3500, 5000, 6500, 8500, 10000, 11500, 13000, 14500]; // Mục tiêu tiền (cộng dồn) của màn 1..10
                  const GM_GOAL_STEP = 1800;          // Từ màn 11 trở đi, mỗi màn cộng thêm chừng này
                  const GM_SWING = 1.5;               // Tốc độ đung đưa của móc (rad/giây)
                  const GM_OUT_SPEED = 380;           // Tốc độ thả móc đi ra
                  const GM_PULL_SPEED = 320;          // Tốc độ kéo móc về khi không có gì
                  const GM_DYN_START = 1;             // Số thuốc nổ lúc bắt đầu
                  const GM_DYN_MAX = 8;               // Số thuốc nổ tối đa
                  const GM_ROCK_BOOK_MUL = 4;         // Sách đá quý: đá đáng giá gấp mấy lần
                  const GM_DIA_POLISH_MUL = 1.5;      // Đánh bóng: kim cương đáng giá gấp mấy lần
                  const GM_GOLD_PER_LEVEL = 15;       // Vàng 🪙 thưởng cho mỗi màn vượt qua
                  const GM_MONEY_PER_GOLD = 100;      // Mỗi chừng này $ trong ván = +1 Vàng 🪙
                  const GM_GOLD_LOSE = 2;             // Vàng an ủi nếu thua ngay màn 1
                  const GM_DAILY_GOLD_CAP = 2000;     // Vàng tối đa MỖI NGƯỜI nhận từ trò này trong 1 ngày
                  // >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
                  MG_FS_SKIP.mg_gm = 1; // tự toàn màn hình, không dùng khung chung
                  const W = 640, H = 420, OX = W / 2, OY = 62, L0 = 30, MAXA = 1.3;
                  const $ = (id) => document.getElementById(id);
                  const rnd = (a, b) => a + Math.random() * (b - a);
                  const goalOf = (n) => (n <= GM_GOALS.length ? GM_GOALS[n - 1] : GM_GOALS[GM_GOALS.length - 1] + (n - GM_GOALS.length) * GM_GOAL_STEP);
                  const TYPES = {
                     g1: { r: 13, v: 50, sp: 230, kind: "gold" },
                     g2: { r: 21, v: 100, sp: 150, kind: "gold" },
                     g3: { r: 34, v: 250, sp: 68, kind: "gold" },
                     r1: { r: 15, v: 11, sp: 130, kind: "rock" },
                     r2: { r: 28, v: 20, sp: 62, kind: "rock" },
                     dm: { r: 11, v: 600, sp: 250, kind: "dia" },
                     bag: { r: 16, v: 0, sp: 170, kind: "bag" },
                     tnt: { r: 18, v: 0, sp: 200, kind: "tnt" },
                     mole: { r: 13, v: 30, sp: 240, kind: "mole" },
                  };
                  const SHOP = [
                     { k: "dyn", ico: "🧨", name: "Thuốc nổ", desc: "+1 quả: vứt món nặng đang kéo", base: 30 },
                     { k: "str", ico: "💪", name: "Nước tăng lực", desc: "Màn sau kéo nhanh hơn", base: 40 },
                     { k: "clover", ico: "🍀", name: "Cỏ bốn lá", desc: "Màn sau túi may mắn nhiều tiền hơn", base: 50 },
                     { k: "book", ico: "📖", name: "Sách đá quý", desc: "Màn sau đá đáng giá gấp " + GM_ROCK_BOOK_MUL, base: 40 },
                     { k: "pol", ico: "💎", name: "Đánh bóng kim cương", desc: "Màn sau kim cương +50% giá", base: 60 },
                  ];
                  const DOTS = []; for (let i = 0; i < 46; i++) DOTS.push({ x: Math.random() * W, y: 80 + Math.random() * (H - 80), r: 2 + Math.random() * 5 });
                  let G = null, raf = 0, last = 0, ctx = null, cv = null, hudKey = "";

                  const st = document.createElement("style");
                  st.textContent = `#mg_gm.gm-full{position:fixed;inset:0;z-index:2147483000;margin:0;border-radius:0;overflow-y:auto;background:#fff}
                  .gm-wrap{max-width:780px;margin:0 auto}.gm-wrap canvas{width:100%;height:auto;display:block;border-radius:12px;touch-action:none;background:#a47148}
                  .gm-hud{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;font-size:13px;font-weight:700;margin:6px 0}
                  .gm-hud span{background:#fff;border:1px solid var(--line);border-radius:8px;padding:2px 8px}
                  .gm-btns{display:flex;gap:8px;max-width:780px;margin:8px auto 0}.gm-btns button{flex:1;padding:12px 6px;font-size:15px;font-weight:700}.gm-btns button:disabled{opacity:.5}
                  .gm-shop{max-width:560px;margin:10px auto}.gm-it{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:12px;padding:8px 10px;margin:6px 0;background:#fff}
                  .gm-it .ic{font-size:28px}.gm-it .tx{flex:1;font-size:13px;line-height:1.35}.gm-it button:disabled{opacity:.5}`;
                  document.head.appendChild(st);
                  const card = document.createElement("div");
                  card.className = "card"; card.id = "mg_gm"; card.style.display = "none";
                  card.innerHTML = `<div class="row-between"><button class="ghost" onclick="gmClose()" style="padding:4px 10px">&#8592; Quay lại</button><b>⛏️ Đào Vàng</b></div>
                  <div id="gmLobby"></div>
                  <div id="gmPlay" style="display:none"><div class="gm-hud" id="gmHud"></div>
                  <div class="gm-wrap"><canvas id="gmCv" width="${W}" height="${H}"></canvas></div>
                  <div class="gm-btns"><button class="primary" id="gmFire" onclick="gmFire()">⬇️ THẢ MÓC</button><button class="ghost" id="gmDynB" onclick="gmDyn()">🧨 Thuốc nổ</button></div>
                  <div style="text-align:center;font-size:12px;color:var(--muted);margin-top:6px">Chạm vào màn hình hoặc nút ↓ để thả móc. Bấn nút Thuốc Nổ để ném thuốc nổ</div></div>
                  <div id="gmShop" style="display:none"></div>
                  <div class="mem-result" id="gmRes" style="display:none;text-align:center"></div>`;
                  $("panel-minigame").appendChild(card);
                  cv = $("gmCv"); ctx = cv.getContext("2d");
                  const btn = document.createElement("button");
                  btn.className = "mg-app"; btn.onclick = () => window.gmOpen();
                  btn.innerHTML = '<span class="mg-ico">⛏️</span><span class="mg-name">Đào Vàng</span><span style="position:absolute;top:2px;right:4px;font-size:10px;font-weight:800;color:#e03131;animation:mgNewBlink 1s infinite">MỚI!</span>';
                  btn.style.position = "relative";
                  const apps = $("mgLauncher").querySelector(".mg-apps");
                  apps.insertBefore(btn, apps.firstElementChild);
                  if (!document.getElementById("gmBlinkCss")) { const s2 = document.createElement("style"); s2.id = "gmBlinkCss"; s2.textContent = "@keyframes mgNewBlink{0%,100%{opacity:1}50%{opacity:.2}}"; document.head.appendChild(s2); }

                  function calcGold(cleared, money) { return cleared > 0 ? cleared * GM_GOLD_PER_LEVEL + Math.floor(Math.max(0, money) / GM_MONEY_PER_GOLD) : GM_GOLD_LOSE; }
                  function lobby(note) {
                     $("gmLobby").style.display = "block"; $("gmPlay").style.display = "none"; $("gmShop").style.display = "none"; $("gmRes").style.display = "none";
                     $("gmLobby").innerHTML = `${note || ""}<div style="font-size:13px;line-height:1.6;margin:10px 0;text-align:center">
                     ⛏️ Ông già đung đưa móc câu — <b>chạm để thả móc</b>, kéo <b>vàng 🟡, kim cương 💎, túi may mắn 💰</b> về.<br>
                     🪨 Đá nặng và rẻ, kéo rất chậm — dùng <b>🧨 thuốc nổ</b> để vứt đi cho nhanh.<br>
                     ⚠️ Thùng <b>TNT</b> chạm vào sẽ nổ, phá luôn đồ xung quanh! 🐹 Chuột chũi chạy qua chạy lại.<br>
                     🎯 Mỗi màn ${GM_TIME} giây, phải đạt <b>mục tiêu $</b> mới qua màn. Giữa các màn có cửa hàng mua đồ hỗ trợ.<br>
                     🎁 Thưởng: <b>${GM_GOLD_PER_LEVEL} 🪙 Vàng / màn</b> + <b>1 🪙 mỗi ${GM_MONEY_PER_GOLD}$</b> kiếm được (tiền $ chỉ dùng trong ván).</div>
                     ${coopDailyLine(coopDailyInfo("gm", GM_DAILY_GOLD_CAP))}
                     <div style="text-align:center;margin:10px 0"><button class="primary" onclick="gmStart()">🎮 Chơi ngay (có thưởng 🪙)</button></div>`;
                  }
                  window.gmOpen = function () {
                     $("mgLauncher").style.display = "none"; card.style.display = "block"; card.classList.add("gm-full");
                     document.body.style.overflow = "hidden"; lobby(); window.scrollTo({ top: 0 });
                  };
                  window.gmClose = function () {
                     cancelAnimationFrame(raf);
                     if (G && !G.over && G.cleared > 0) settle(); // thoát giữa chừng vẫn nhận thưởng các màn đã vượt qua
                     G = null; card.classList.remove("gm-full"); document.body.style.overflow = "";
                     card.style.display = "none"; $("mgLauncher").style.display = "block";
                  };
                  window.gmBack = function () { cancelAnimationFrame(raf); G = null; lobby(); };
                  window.gmStart = function () {
                     G = { lvl: 0, money: 0, cleared: 0, dyn: GM_DYN_START, P: {}, nextP: {}, over: false };
                     startLevel();
                  };

                  // ---------- TẠO MÀN CHƠI ----------
                  function shape() { const a = []; for (let i = 0; i < 10; i++) a.push(0.82 + Math.random() * 0.24); return a; }
                  function genItems(lvl, goal, money) {
                     const items = [];
                     const place = (k) => {
                        const T = TYPES[k];
                        for (let a = 0; a < 70; a++) {
                           const x = rnd(T.r + 12, W - T.r - 12), y = rnd(140 + T.r * 0.4, H - T.r - 12);
                           if (items.every((o) => Math.hypot(o.x - x, o.y - y) > o.r + T.r + 8)) {
                              const it = { k, x, y, r: T.r, v: T.v, sp: T.sp, kind: T.kind, sh: shape(), vx: 0, dia: false };
                              if (k === "mole") { it.vx = (Math.random() < 0.5 ? -1 : 1) * rnd(32, 48); it.dia = lvl >= 4 && Math.random() < 0.3; }
                              items.push(it); return it;
                           }
                        }
                        return null;
                     };
                     const need = Math.max(400, goal - money), supply = need * 1.7;
                     let sum = 0, cnt = 0, fails = 0, diaN = 0;
                     while (sum < supply && cnt < 22 && fails < 25) {
                        const r = Math.random() * (5 + 3 + 1.5 + lvl * 0.12 + 0.7);
                        let k = "g1";
                        if (r > 5) k = "g2";
                        if (r > 8) k = "g3";
                        if (r > 9.5 + lvl * 0.12 && diaN < 4) k = "dm";
                        const it = place(k);
                        if (it) { sum += it.v; cnt++; if (k === "dm") diaN++; } else fails++;
                     }
                     const rocks = 3 + Math.min(4, Math.floor(lvl / 2));
                     for (let i = 0; i < rocks; i++) place(Math.random() < 0.55 ? "r1" : "r2");
                     const bags = lvl >= 2 ? 2 : 1; for (let i = 0; i < bags; i++) place("bag");
                     if (lvl >= 2) { const m = 1 + (lvl >= 5 ? 1 : 0) + (lvl >= 8 ? 1 : 0); for (let i = 0; i < m; i++) place("mole"); }
                     if (lvl >= 3) { const t = 1 + (lvl >= 6 ? 1 : 0) + (lvl >= 9 ? 1 : 0); for (let i = 0; i < t; i++) place("tnt"); }
                     return items;
                  }
                  function startLevel() {
                     G.lvl++; G.goal = goalOf(G.lvl); G.P = G.nextP; G.nextP = {};
                     G.t = GM_TIME; G.timeUp = false; G.ang = 0; G.dir = 1; G.len = L0; G.st = "swing"; G.held = null; G.zip = false; G.fast = false;
                     G.items = genItems(G.lvl, G.goal, G.money); G.fx = []; G.pt = []; G.intro = 1.8; window.SFX&&SFX("start"); G.shake = 0; hookPos();
                     $("gmLobby").style.display = "none"; $("gmShop").style.display = "none"; $("gmRes").style.display = "none"; $("gmPlay").style.display = "block";
                     hudKey = ""; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
                  }
                  function hookPos() { G.hx = OX + Math.sin(G.ang) * G.len; G.hy = OY + Math.cos(G.ang) * G.len; }
                  const fx = (x, y, txt, col) => G.fx.push({ x, y, txt, col: col || "#fff", life: 1.1 });
                  function spark(x, y, n, col) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = rnd(40, 200); G.pt.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rnd(0.3, 0.8), col }); } }

                  // ---------- ĐIỀU KHIỂN ----------
                  window.gmFire = function () {
                     if (!G || G.over || G.phase === "shop" || G.intro > 0 || G.timeUp || G.st !== "swing") return;
                     G.st = "out"; window.SFX&&SFX("hookfire");
                  };
                  window.gmDyn = function () {
                     if (!G || G.over || G.st !== "back" || !G.held || G.dyn <= 0) return;
                     G.dyn--; window.SFX&&SFX("dyn"); G.held.gone = true; spark(G.hx, G.hy, 18, "#ffa94d"); fx(G.hx, G.hy, "💥", "#fff");
                     G.held = null; G.zip = true; G.items = G.items.filter((i) => !i.gone);
                  };
                  cv.addEventListener("pointerdown", (ev) => { ev.preventDefault(); window.gmFire(); });
                  document.addEventListener("keydown", (e) => {
                     if (!G || G.over || card.style.display === "none" || $("gmPlay").style.display === "none") return;
                     if (e.code === "Space" || e.code === "ArrowDown") { e.preventDefault(); window.gmFire(); }
                     else if (e.code === "ArrowUp" || e.code === "KeyD") { e.preventDefault(); window.gmDyn(); }
                  });

                  // ---------- VÒNG LẶP ----------
                  function boom(o) {
                     o.gone = true; window.SFX&&SFX("boom"); spark(o.x, o.y, 40, "#ff922b"); G.shake = 0.35; fx(o.x, o.y, "💥 BÙM!", "#ffe066");
                     for (const i of G.items) {
                        if (i.gone || i === o) continue;
                        if (Math.hypot(i.x - o.x, i.y - o.y) < 95) { if (i.kind === "tnt") boom(i); else { i.gone = true; spark(i.x, i.y, 8, "#ffd43b"); } }
                     }
                  }
                  function checkOut() {
                     if (G.hx < 6 || G.hx > W - 6 || G.hy > H - 6) { G.st = "back"; return true; }
                     for (const o of G.items) {
                        if (o.gone) continue;
                        if (Math.hypot(o.x - G.hx, o.y - G.hy) < o.r + 6) {
                           if (o.kind === "tnt") { boom(o); G.items = G.items.filter((i) => !i.gone); G.st = "back"; return true; }
                           G.held = o; G.st = "back"; window.SFX&&SFX("grab"); return true;
                        }
                     }
                     return false;
                  }
                  function arrive() {
                     const o = G.held;
                     if (o) {
                        const wasFast = G.fast; G.fast = false; window.SFX&&SFX(o.kind === "dia" ? "gem" : o.kind === "bag" ? "bag" : o.kind === "rock" ? "rock" : o.kind === "gold" && o.v >= 250 ? "cashbig" : "coin");
                        if (o.kind === "bag") {
                           const r = Math.random();
                           if (r < 0.55) { const v = Math.round(rnd(G.P.clover ? 200 : 50, G.P.clover ? 700 : 450) / 10) * 10; G.money += v; fx(OX, OY + 22, "+$" + v, "#8ce99a"); }
                           else if (r < 0.78 && G.dyn < GM_DYN_MAX) { G.dyn++; fx(OX, OY + 22, "+1 🧨", "#ffe066"); }
                           else if (r < 0.78) { G.money += 100; fx(OX, OY + 22, "+$100", "#8ce99a"); }
                           else { G.fast = true; fx(OX, OY + 22, "💪 Siêu lực!", "#ffe066"); }
                        } else {
                           let v = o.v;
                           if (o.kind === "rock" && G.P.book) v *= GM_ROCK_BOOK_MUL;
                           if (o.kind === "dia" && G.P.pol) v = Math.round(v * GM_DIA_POLISH_MUL);
                           if (o.kind === "mole" && o.dia) v += Math.round(600 * (G.P.pol ? GM_DIA_POLISH_MUL : 1));
                           G.money += v; fx(OX, OY + 22, "+$" + v, "#8ce99a");
                        }
                        o.gone = true; G.held = null; void wasFast;
                     }
                     G.zip = false; G.st = "swing"; G.len = L0; G.items = G.items.filter((i) => !i.gone);
                  }
                  function step(dt) {
                     if (G.shake > 0) G.shake -= dt;
                     G.fx.forEach((o) => { o.life -= dt; o.y -= 26 * dt; }); G.fx = G.fx.filter((o) => o.life > 0);
                     G.pt.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.life -= dt; }); G.pt = G.pt.filter((p) => p.life > 0);
                     if (G.intro > 0) { G.intro -= dt; return; }
                     G.items.forEach((o) => {
                        if (o.kind === "mole" && !o.gone && o !== G.held) {
                           o.x += o.vx * dt;
                           if (o.x < o.r + 8) { o.x = o.r + 8; o.vx = Math.abs(o.vx); }
                           if (o.x > W - o.r - 8) { o.x = W - o.r - 8; o.vx = -Math.abs(o.vx); }
                        }
                     });
                     if (!G.timeUp) { G.t -= dt; if (G.t <= 0) { G.t = 0; G.timeUp = true; } }
                     if (!G.timeUp && Math.ceil(G.t) <= 10 && Math.ceil(G.t) !== G.tk) { G.tk = Math.ceil(G.t); window.SFX&&SFX("tick"); }
                     if (G.st === "swing") {
                        if (G.timeUp) { finishLevel(); return; }
                        G.ang += G.dir * GM_SWING * dt;
                        if (G.ang > MAXA) { G.ang = MAXA; G.dir = -1; } if (G.ang < -MAXA) { G.ang = -MAXA; G.dir = 1; }
                        G.len = L0; hookPos();
                     } else if (G.st === "out") {
                        const mv = GM_OUT_SPEED * dt, n = Math.max(1, Math.ceil(mv / 8));
                        for (let i = 0; i < n; i++) { G.len += mv / n; hookPos(); if (checkOut()) break; }
                     } else if (G.st === "back") {
                        let sp = GM_PULL_SPEED;
                        if (G.held) { sp = G.held.sp * (G.P.str ? 1.4 : 1) * (G.fast ? 1.8 : 1); sp = Math.min(sp, 460); }
                        if (G.zip) sp = GM_PULL_SPEED * 1.7;
                        G.len -= sp * dt; hookPos();
                        if (G.held) { G.held.x = G.hx + Math.sin(G.ang) * G.held.r * 0.85; G.held.y = G.hy + Math.cos(G.ang) * G.held.r * 0.85; }
                        if (G.len <= L0) { G.len = L0; hookPos(); arrive(); }
                     }
                  }

                  // ---------- VẼ ----------
                  function E(ch, x, y, px, flip) {
                     ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
                     const sp = window.__emoSprite ? window.__emoSprite(ch, px) : null;
                     if (sp) ctx.drawImage(sp, -sp.width / 2, -sp.height / 2); else { ctx.font = px + "px serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(ch, 0, 0); }
                     ctx.restore();
                  }
                  function blob(o, fill, stroke, hi) {
                     ctx.beginPath();
                     for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.2832, rr = o.r * o.sh[i], px = o.x + Math.cos(a) * rr, py = o.y + Math.sin(a) * rr; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
                     ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = stroke; ctx.stroke();
                     ctx.fillStyle = hi; ctx.beginPath(); ctx.ellipse(o.x - o.r * 0.3, o.y - o.r * 0.35, o.r * 0.28, o.r * 0.16, -0.6, 0, 6.2832); ctx.fill();
                  }
                  function drawItem(o) {
                     if (o.kind === "gold") blob(o, "#ffd43b", "#e67700", "rgba(255,255,255,.75)");
                     else if (o.kind === "rock") blob(o, "#868e96", "#495057", "rgba(255,255,255,.35)");
                     else if (o.kind === "dia") E("💎", o.x, o.y, 30);
                     else if (o.kind === "bag") E("💰", o.x, o.y, 38);
                     else if (o.kind === "mole") { E("🐹", o.x, o.y, 32, o.vx > 0); if (o.dia) E("💎", o.x, o.y - 18, 16); }
                     else if (o.kind === "tnt") {
                        ctx.fillStyle = "#e03131"; ctx.strokeStyle = "#7a1313"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(o.x - 15, o.y - 17, 30, 34, 4) : ctx.rect(o.x - 15, o.y - 17, 30, 34); ctx.fill(); ctx.stroke();
                        ctx.fillStyle = "#fff"; ctx.font = "800 11px 'Baloo 2',sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("TNT", o.x, o.y);
                     }
                  }
                  function drawClaw(x, y, ang, open) {
                     ctx.save(); ctx.translate(x, y); ctx.rotate(-ang);
                     ctx.strokeStyle = "#495057"; ctx.fillStyle = "#adb5bd"; ctx.lineWidth = 3; ctx.lineCap = "round";
                     const s = open ? 11 : 5;
                     ctx.beginPath(); ctx.arc(0, 0, 5, 0, 6.2832); ctx.fill(); ctx.stroke();
                     ctx.beginPath(); ctx.moveTo(-3, 3); ctx.quadraticCurveTo(-s - 2, 8, -s + (open ? 1 : 2), 17); ctx.stroke();
                     ctx.beginPath(); ctx.moveTo(3, 3); ctx.quadraticCurveTo(s + 2, 8, s - (open ? 1 : 2), 17); ctx.stroke();
                     ctx.restore();
                  }
                  function draw() {
                     ctx.save();
                     if (G.shake > 0) ctx.translate(rnd(-4, 4), rnd(-4, 4));
                     const sky = ctx.createLinearGradient(0, 0, 0, OY + 6); sky.addColorStop(0, "#a5d8ff"); sky.addColorStop(1, "#e7f5ff"); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, OY + 6);
                     const gr = ctx.createLinearGradient(0, OY + 6, 0, H); gr.addColorStop(0, "#b07a4a"); gr.addColorStop(1, "#5a3a1f"); ctx.fillStyle = gr; ctx.fillRect(0, OY + 6, W, H);
                     ctx.fillStyle = "#51cf66"; ctx.fillRect(0, OY + 2, W, 7);
                     ctx.fillStyle = "rgba(0,0,0,.14)"; DOTS.forEach((d) => { ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.2832); ctx.fill(); });
                     E("\u2601\uFE0F", 90, 26, 30); E("\u2601\uFE0F", W - 110, 20, 26);
                     // ông già + tời
                     E("👴", OX - 36, 40, 44);
                     ctx.fillStyle = "#495057"; ctx.fillRect(OX - 14, 42, 28, 18); ctx.fillStyle = "#868e96"; ctx.fillRect(OX - 14, 42, 28, 5);
                     ctx.fillStyle = "#212529"; ctx.beginPath(); ctx.arc(OX - 8, 62, 5, 0, 6.2832); ctx.arc(OX + 8, 62, 5, 0, 6.2832); ctx.fill();
                     G.items.forEach((o) => { if (!o.gone && o !== G.held) drawItem(o); });
                     // dây + móc
                     ctx.strokeStyle = "#343a40"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(OX, OY); ctx.lineTo(G.hx, G.hy); ctx.stroke();
                     if (G.held) drawItem(G.held);
                     drawClaw(G.hx, G.hy, G.ang, !G.held && G.st !== "back");
                     G.pt.forEach((p) => { ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 2)); ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, 6.2832); ctx.fill(); }); ctx.globalAlpha = 1;
                     ctx.font = "800 20px 'Baloo 2',sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 4; ctx.strokeStyle = "rgba(0,0,0,.6)";
                     G.fx.forEach((o) => { ctx.globalAlpha = Math.max(0, Math.min(1, o.life * 1.5)); ctx.strokeText(o.txt, o.x, o.y); ctx.fillStyle = o.col; ctx.fillText(o.txt, o.x, o.y); }); ctx.globalAlpha = 1;
                     if (G.intro > 0) {
                        ctx.fillStyle = "rgba(0,0,0,.55)"; ctx.fillRect(0, H / 2 - 44, W, 88);
                        ctx.fillStyle = "#ffe066"; ctx.font = "800 28px 'Baloo 2',sans-serif"; ctx.fillText("\u26CF\uFE0F Màn " + G.lvl, W / 2, H / 2 - 12);
                        ctx.fillStyle = "#fff"; ctx.font = "800 20px 'Baloo 2',sans-serif"; ctx.fillText("Mục tiêu: $" + G.goal, W / 2, H / 2 + 22);
                     }
                     ctx.restore();
                  }
                  function hud() {
                     const boosts = (G.P.str ? "💪" : "") + (G.P.clover ? "🍀" : "") + (G.P.book ? "📖" : "") + (G.P.pol ? "💎" : "") + (G.fast ? "⚡" : "");
                     const canD = G.st === "back" && G.held && G.dyn > 0, canF = G.st === "swing" && G.intro <= 0 && !G.timeUp;
                     const key = [G.lvl, G.goal, G.money, Math.ceil(G.t), G.dyn, boosts, canD, canF].join("|");
                     if (key === hudKey) return; hudKey = key;
                     $("gmHud").innerHTML = `<span>⛏️ Màn ${G.lvl}</span><span>🎯 Mục tiêu: $${G.goal}</span><span style="${G.money >= G.goal ? "color:#2b8a3e" : ""}">💰 $${G.money}</span><span style="${G.t <= 10 ? "color:#e03131" : ""}">🕒 ${Math.ceil(G.t)}s</span>${boosts ? "<span>" + boosts + "</span>" : ""}`;
                     $("gmDynB").textContent = "\uD83E\uDDE8 Thu\u1ED1c n\u1ED5 \u00D7" + G.dyn; $("gmDynB").disabled = !canD; $("gmFire").disabled = !canF;
                  }
                  function loop(ts) {
                     if (!G || G.over || G.phase === "shop") return;
                     const dt = Math.min(0.05, (ts - last) / 1000 || 0); last = ts;
                     step(dt);
                     if (G && !G.over && G.phase !== "shop") { draw(); hud(); raf = requestAnimationFrame(loop); }
                  }

                  // ---------- KẾT THÚC MÀN / CỬA HÀNG / KẾT THÚC GAME ----------
                  function finishLevel() {
                     cancelAnimationFrame(raf);
                     if (G.money >= G.goal) { G.cleared++; window.SFX&&SFX("levelup"); shop(); }
                     else endGame("⏰ Hết giờ! Bạn chưa đạt mục tiêu <b>$" + G.goal + "</b> (đang có <b>$" + G.money + "</b>).");
                  }
                  const price = (b) => Math.round((b * (1 + (G.lvl - 1) * 0.18)) / 5) * 5;
                  function shop() {
                     G.phase = "shop"; draw();
                     $("gmPlay").style.display = "none"; $("gmRes").style.display = "none"; $("gmShop").style.display = "block";
                     const nextGoal = goalOf(G.lvl + 1), pre = calcGold(G.cleared, G.money), info = coopDailyInfo("gm", GM_DAILY_GOLD_CAP);
                     let h = `<div style="text-align:center;font-size:17px;font-weight:700;margin-top:8px">🎉 Vượt qua màn ${G.lvl}!</div>
                     <div style="text-align:center;font-size:13px;margin:4px 0">💰 Tiền đang có: <b>$${G.money}</b> · 🎯 Mục tiêu màn ${G.lvl + 1}: <b>$${nextGoal}</b></div>
                     <div class="gm-shop"><div style="text-align:center;font-weight:700;margin-bottom:4px">🏪 Cửa hàng (mua xong là trừ tiền $, vật phẩm chỉ dùng cho màn kế tiếp)</div>`;
                     SHOP.forEach((it) => {
                        const p = price(it.base), owned = it.k === "dyn" ? G.dyn >= GM_DYN_MAX : !!G.nextP[it.k];
                        const label = it.k === "dyn" ? `Có ${G.dyn}/${GM_DYN_MAX}` : owned ? "Đã mua" : "";
                        h += `<div class="gm-it"><span class="ic">${it.ico}</span><div class="tx"><b>${it.name}</b> ${label ? "<i>(" + label + ")</i>" : ""}<br>${it.desc}</div><button class="primary" ${owned || G.money < p ? "disabled" : ""} onclick="gmBuy('${it.k}')">$${p}</button></div>`;
                     });
                     h += `</div><div style="text-align:center;font-size:12px;margin:6px 0;color:var(--muted)">🎁 Nếu rút lui lúc này: <b>+${Math.min(pre, info.left)} 🪙 Vàng</b> (hôm nay đã nhận ${info.used}/${info.cap})</div>
                     <div style="text-align:center;margin:8px 0"><button class="primary" onclick="gmNext()">▶ Sang màn ${G.lvl + 1}</button> <button class="ghost" onclick="gmQuit()">🏁 Rút lui & nhận thưởng</button></div>`;
                     $("gmShop").innerHTML = h;
                  }
                  window.gmBuy = function (k) {
                     if (!G || G.phase !== "shop") return;
                     const it = SHOP.find((x) => x.k === k); if (!it) return; const p = price(it.base);
                     if (G.money < p) return;
                     if (k === "dyn") { if (G.dyn >= GM_DYN_MAX) return; G.dyn++; } else { if (G.nextP[k]) return; G.nextP[k] = true; }
                     G.money -= p; window.SFX&&SFX("buy"); shop();
                  };
                  window.gmNext = function () { if (!G || G.phase !== "shop") return; G.phase = ""; startLevel(); };
                  window.gmQuit = function () { if (!G || G.phase !== "shop") return; endGame("🏁 Bạn đã rút lui sau khi vượt qua <b>" + G.cleared + "</b> màn."); };
                  function settle() {
                     G.over = true;
                     const gr = coopGrantGold("gm", calcGold(G.cleared, G.money), GM_DAILY_GOLD_CAP);
                     renderStats(); save();
                     if (gr.given > 0) { showFloatingEffect("+" + gr.given + " 🪙 Vàng", "#fb8c00"); if (typeof flushSaveToCloud === "function") flushSaveToCloud(true, 0); }
                     return gr;
                  }
                  function endGame(why) { window.SFX&&SFX(G && G.phase !== "shop" ? "lose" : "levelup");
                     cancelAnimationFrame(raf);
                     const gr = settle();
                     const res = $("gmRes");
                     res.innerHTML = `<div style="font-size:17px;font-weight:700">${why}</div>
                     <div style="margin:6px 0;font-size:13px">⛏️ Số màn vượt qua: <b>${G.cleared}</b> · 💰 Tiền kiếm được: <b>$${G.money}</b>.${coopRewardNote(gr)}</div>
                     <div style="margin-top:8px"><button class="primary" onclick="gmStart()">Chơi lại</button> <button class="ghost" onclick="gmBack()">Về sảnh</button></div>`;
                     res.style.display = "block"; $("gmPlay").style.display = "none"; $("gmShop").style.display = "none"; $("gmLobby").style.display = "none";
                  }
               })();
            })();
