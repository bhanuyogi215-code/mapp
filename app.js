const stateData = [
  { id: "pok", name: "PoK / Gilgit-Baltistan", short: "PoK", x: 315, y: 70, w: 130, h: 58, color: "#6f7fa8", type: "Claimed area", capital: "Shown with Jammu and Kashmir", facts: "Important for map marking: India shows this region within the Union Territory of Jammu and Kashmir.", rivers: "Indus system", cue: "Northern claimed area in India's official territorial claim." },
  { id: "jk", name: "Jammu and Kashmir", short: "J&K", x: 332, y: 128, w: 124, h: 64, color: "#5f78a8", type: "UT", capital: "Srinagar / Jammu", facts: "Himalayas, Kashmir valley, saffron, tourism, Line of Control.", rivers: "Jhelum, Chenab", cue: "Remember: Jhelum flows through Kashmir." },
  { id: "ladakh", name: "Ladakh", short: "Ladakh", x: 468, y: 126, w: 140, h: 66, color: "#7b8fbd", type: "UT", capital: "Leh", facts: "Cold desert, Karakoram, Zojila, high passes, Pangong Tso.", rivers: "Indus, Shyok, Zanskar", cue: "Cold desert of India." },
  { id: "hp", name: "Himachal Pradesh", short: "HP", x: 370, y: 204, w: 108, h: 58, color: "#579c82", type: "State", capital: "Shimla", facts: "Apple orchards, hydropower, Dhauladhar, Pir Panjal.", rivers: "Beas, Sutlej, Ravi", cue: "Apple state in the Himalayas." },
  { id: "punjab", name: "Punjab", short: "Punjab", x: 290, y: 226, w: 100, h: 66, color: "#65a667", type: "State", capital: "Chandigarh", facts: "Wheat bowl, green revolution, alluvial plains.", rivers: "Sutlej, Beas, Ravi", cue: "Five rivers region." },
  { id: "haryana", name: "Haryana", short: "Haryana", x: 334, y: 302, w: 96, h: 64, color: "#82aa53", type: "State", capital: "Chandigarh", facts: "High agriculture productivity, Aravalli edge, NCR influence.", rivers: "Yamuna, Ghaggar", cue: "Chandigarh is capital of Punjab and Haryana." },
  { id: "delhi", name: "Delhi", short: "Delhi", x: 440, y: 314, w: 56, h: 46, color: "#c06c5a", type: "UT", capital: "New Delhi", facts: "National capital territory, Yamuna river, Aravalli ridge.", rivers: "Yamuna", cue: "Capital of India." },
  { id: "uttarakhand", name: "Uttarakhand", short: "UK", x: 484, y: 242, w: 112, h: 64, color: "#4f9f8d", type: "State", capital: "Dehradun", facts: "Source region of Ganga and Yamuna, Char Dham, forests.", rivers: "Ganga, Yamuna, Alaknanda, Bhagirathi", cue: "Ganga begins at Gangotri system." },
  { id: "rajasthan", name: "Rajasthan", short: "Rajasthan", x: 205, y: 348, w: 170, h: 152, color: "#c9943c", type: "State", capital: "Jaipur", facts: "Largest state by area, Thar desert, Aravalli range, Luni river.", rivers: "Luni, Chambal, Banas", cue: "Largest state and desert state." },
  { id: "up", name: "Uttar Pradesh", short: "UP", x: 440, y: 386, w: 174, h: 102, color: "#b9a843", type: "State", capital: "Lucknow", facts: "Most populous state, Ganga plain, sugarcane belt.", rivers: "Ganga, Yamuna, Gomti, Ghaghara", cue: "Prayagraj: Ganga-Yamuna confluence." },
  { id: "bihar", name: "Bihar", short: "Bihar", x: 608, y: 408, w: 122, h: 78, color: "#9da74d", type: "State", capital: "Patna", facts: "Middle Ganga plain, fertile alluvium, flood-prone Kosi.", rivers: "Ganga, Kosi, Gandak, Son", cue: "Kosi is called sorrow of Bihar." },
  { id: "sikkim", name: "Sikkim", short: "Sikkim", x: 692, y: 322, w: 72, h: 54, color: "#4e9a79", type: "State", capital: "Gangtok", facts: "Least populous state, Kanchenjunga, Teesta river.", rivers: "Teesta", cue: "Small Himalayan state between Nepal and Bhutan." },
  { id: "arunachal", name: "Arunachal Pradesh", short: "Arunachal", x: 746, y: 352, w: 118, h: 72, color: "#4f8fb4", type: "State", capital: "Itanagar", facts: "Easternmost state, high rainfall zones, Tawang, Namdapha.", rivers: "Siang, Subansiri, Lohit", cue: "Land of rising sun in India." },
  { id: "assam", name: "Assam", short: "Assam", x: 700, y: 438, w: 130, h: 62, color: "#4f9d69", type: "State", capital: "Dispur", facts: "Brahmaputra valley, tea, oil, Kaziranga National Park.", rivers: "Brahmaputra, Barak", cue: "Tea and one-horned rhino." },
  { id: "meghalaya", name: "Meghalaya", short: "Meghalaya", x: 690, y: 512, w: 100, h: 50, color: "#3f8f76", type: "State", capital: "Shillong", facts: "Mawsynram/Cherrapunji rainfall, Khasi-Garo-Jaintia hills.", rivers: "Umngot, Simsang", cue: "Very high rainfall." },
  { id: "nagaland", name: "Nagaland", short: "Nagaland", x: 808, y: 492, w: 72, h: 58, color: "#6a9465", type: "State", capital: "Kohima", facts: "Naga hills, Dzukou valley, borders Myanmar.", rivers: "Doyang", cue: "Kohima in the eastern hills." },
  { id: "manipur", name: "Manipur", short: "Manipur", x: 778, y: 560, w: 72, h: 62, color: "#8d8f54", type: "State", capital: "Imphal", facts: "Loktak lake, floating phumdis, Keibul Lamjao.", rivers: "Manipur, Barak", cue: "Loktak lake is key." },
  { id: "mizoram", name: "Mizoram", short: "Mizoram", x: 740, y: 632, w: 70, h: 70, color: "#74915d", type: "State", capital: "Aizawl", facts: "Lushai hills, bamboo forests, high literacy.", rivers: "Tlawng, Chhimtuipui", cue: "Southern hill state of Northeast." },
  { id: "tripura", name: "Tripura", short: "Tripura", x: 668, y: 596, w: 66, h: 58, color: "#7b9b56", type: "State", capital: "Agartala", facts: "Almost surrounded by Bangladesh, rubber and bamboo.", rivers: "Gomati, Manu", cue: "Agartala is close to Bangladesh." },
  { id: "gujarat", name: "Gujarat", short: "Gujarat", x: 126, y: 520, w: 158, h: 118, color: "#d08a3d", type: "State", capital: "Gandhinagar", facts: "Longest coastline among states, Rann of Kutch, Gir lions.", rivers: "Narmada, Tapi, Sabarmati", cue: "Gir forest: Asiatic lion." },
  { id: "mp", name: "Madhya Pradesh", short: "MP", x: 330, y: 512, w: 184, h: 120, color: "#b38448", type: "State", capital: "Bhopal", facts: "Central India, forests, diamond mines at Panna, Satpura/Vindhya.", rivers: "Narmada, Tapti, Chambal, Betwa", cue: "Narmada flows west." },
  { id: "jharkhand", name: "Jharkhand", short: "Jharkhand", x: 548, y: 508, w: 112, h: 82, color: "#837d54", type: "State", capital: "Ranchi", facts: "Mineral-rich plateau, coal, iron ore, mica.", rivers: "Damodar, Subarnarekha", cue: "Damodar valley and coal belt." },
  { id: "wb", name: "West Bengal", short: "WB", x: 652, y: 506, w: 82, h: 126, color: "#4d8e8f", type: "State", capital: "Kolkata", facts: "Sundarbans delta, tea in Darjeeling, Bay of Bengal coast.", rivers: "Ganga/Hooghly, Teesta, Damodar", cue: "Sundarbans mangrove delta." },
  { id: "chhattisgarh", name: "Chhattisgarh", short: "Chhattisgarh", x: 482, y: 608, w: 122, h: 116, color: "#6f9453", type: "State", capital: "Raipur", facts: "Rice bowl of central India, forests, minerals.", rivers: "Mahanadi, Indravati", cue: "Mahanadi basin." },
  { id: "odisha", name: "Odisha", short: "Odisha", x: 586, y: 648, w: 122, h: 96, color: "#5e9795", type: "State", capital: "Bhubaneswar", facts: "Chilika lake, Mahanadi delta, minerals, cyclone-prone coast.", rivers: "Mahanadi, Brahmani, Baitarani", cue: "Chilika is India's largest brackish lagoon." },
  { id: "maharashtra", name: "Maharashtra", short: "Maharashtra", x: 284, y: 654, w: 192, h: 118, color: "#c46f4c", type: "State", capital: "Mumbai", facts: "Western Ghats, Deccan plateau, cotton, major ports.", rivers: "Godavari, Krishna, Tapi", cue: "Mumbai is India's financial capital." },
  { id: "goa", name: "Goa", short: "Goa", x: 276, y: 788, w: 56, h: 48, color: "#3e96a1", type: "State", capital: "Panaji", facts: "Smallest state by area, Konkan coast, tourism.", rivers: "Mandovi, Zuari", cue: "Smallest state by area." },
  { id: "telangana", name: "Telangana", short: "Telangana", x: 442, y: 760, w: 118, h: 92, color: "#b35f5f", type: "State", capital: "Hyderabad", facts: "Deccan plateau, IT, cotton, irrigation projects.", rivers: "Godavari, Krishna", cue: "Hyderabad is the capital." },
  { id: "ap", name: "Andhra Pradesh", short: "Andhra", x: 542, y: 774, w: 128, h: 102, color: "#c07945", type: "State", capital: "Amaravati", facts: "Long eastern coastline, Krishna-Godavari delta, rice.", rivers: "Godavari, Krishna, Penna", cue: "Krishna-Godavari delta." },
  { id: "karnataka", name: "Karnataka", short: "Karnataka", x: 322, y: 820, w: 126, h: 112, color: "#8572a9", type: "State", capital: "Bengaluru", facts: "Western Ghats, coffee, IT, Jog Falls.", rivers: "Krishna, Kaveri, Tungabhadra", cue: "Bengaluru and coffee areas." },
  { id: "tn", name: "Tamil Nadu", short: "Tamil Nadu", x: 456, y: 878, w: 118, h: 94, color: "#9e6f9e", type: "State", capital: "Chennai", facts: "Coromandel coast, textile, temples, Nilgiri meeting zone.", rivers: "Kaveri, Vaigai, Palar", cue: "Kaveri delta is rice bowl." },
  { id: "kerala", name: "Kerala", short: "Kerala", x: 330, y: 922, w: 74, h: 72, color: "#3f9a7f", type: "State", capital: "Thiruvananthapuram", facts: "Malabar coast, backwaters, highest literacy, spices.", rivers: "Periyar, Bharathapuzha", cue: "Backwaters and spices." },
  { id: "puducherry", name: "Puducherry", short: "Pudu", x: 594, y: 890, w: 46, h: 36, color: "#c45f86", type: "UT", capital: "Puducherry", facts: "Coastal enclaves; often asked in UT map marking.", rivers: "Ariyankuppam", cue: "Small UT on the Coromandel coast." },
  { id: "andaman", name: "Andaman and Nicobar Islands", short: "A&N", x: 760, y: 760, w: 68, h: 136, color: "#427aa1", type: "UT", capital: "Port Blair", facts: "Island chain in Bay of Bengal, Barren Island volcano, Indira Point.", rivers: "Island streams", cue: "India's only active volcano: Barren Island." },
  { id: "lakshadweep", name: "Lakshadweep", short: "LD", x: 130, y: 798, w: 54, h: 96, color: "#438b9a", type: "UT", capital: "Kavaratti", facts: "Coral islands in Arabian Sea.", rivers: "No major rivers", cue: "Coral island UT." },
  { id: "dnhdd", name: "Dadra and Nagar Haveli and Daman and Diu", short: "DNH/DD", x: 210, y: 650, w: 74, h: 46, color: "#ad7d68", type: "UT", capital: "Daman", facts: "Western coastal UT and inland enclave near Gujarat/Maharashtra.", rivers: "Daman Ganga", cue: "Daman is the capital." }
];

const originalMapHotspots = {
  pok: { x: 166, y: 12, w: 56, h: 26 },
  jk: { x: 174, y: 32, w: 48, h: 35 },
  ladakh: { x: 219, y: 24, w: 54, h: 32 },
  hp: { x: 193, y: 71, w: 26, h: 27 },
  punjab: { x: 176, y: 80, w: 25, h: 26 },
  haryana: { x: 181, y: 96, w: 26, h: 29 },
  delhi: { x: 214, y: 111, w: 17, h: 15 },
  uttarakhand: { x: 210, y: 91, w: 28, h: 25 },
  rajasthan: { x: 134, y: 103, w: 77, h: 70 },
  up: { x: 204, y: 103, w: 69, h: 62 },
  bihar: { x: 263, y: 130, w: 42, h: 30 },
  sikkim: { x: 305, y: 122, w: 6, h: 8 },
  arunachal: { x: 336, y: 104, w: 49, h: 43 },
  assam: { x: 321, y: 118, w: 52, h: 40 },
  meghalaya: { x: 346, y: 157, w: 10, h: 25 },
  nagaland: { x: 353, y: 144, w: 14, h: 17 },
  manipur: { x: 386, y: 184, w: 29, h: 28 },
  mizoram: { x: 374, y: 213, w: 30, h: 36 },
  tripura: { x: 354, y: 197, w: 27, h: 27 },
  gujarat: { x: 119, y: 158, w: 57, h: 46 },
  mp: { x: 175, y: 137, w: 81, h: 58 },
  jharkhand: { x: 263, y: 152, w: 40, h: 32 },
  wb: { x: 286, y: 157, w: 30, h: 31 },
  chhattisgarh: { x: 234, y: 166, w: 36, h: 64 },
  odisha: { x: 245, y: 181, w: 56, h: 48 },
  maharashtra: { x: 160, y: 187, w: 77, h: 71 },
  goa: { x: 184, y: 286, w: 18, h: 15 },
  telangana: { x: 205, y: 210, w: 39, h: 40 },
  ap: { x: 199, y: 218, w: 77, h: 61 },
  karnataka: { x: 172, y: 225, w: 42, h: 67 },
  tn: { x: 196, y: 276, w: 37, h: 52 },
  kerala: { x: 181, y: 284, w: 21, h: 40 },
  puducherry: { x: 292, y: 322, w: 14, h: 14 },
  andaman: { x: 424, y: 252, w: 24, h: 65 },
  lakshadweep: { x: 84, y: 276, w: 21, h: 44 },
  dnhdd: { x: 151, y: 229, w: 26, h: 18 }
};

const stateShapes = {
  pok: "M171 14 L199 11 L220 22 L213 34 L189 34 L165 27 Z",
  jk: "M171 31 L194 34 L216 39 L213 61 L190 69 L171 56 L162 42 Z",
  ladakh: "M213 24 L241 24 L272 40 L264 57 L232 62 L211 49 Z",
  hp: "M193 80 L195 74 L201 71 L202 71 L215 77 L219 83 L219 88 L218 91 L208 98 L207 98 L197 88 Z",
  punjab: "M176 99 L184 83 L190 80 L192 82 L199 91 L201 96 L201 99 L195 104 L193 105 L189 106 L188 106 L176 102 Z",
  haryana: "M181 109 L182 105 L203 96 L207 100 L207 124 L206 125 L203 125 L194 124 Z",
  delhi: "M215 111 L226 113 L226 123 L216 126 L210 119 Z",
  uttarakhand: "M210 103 L211 96 L212 93 L214 91 L224 92 L228 94 L237 100 L238 101 L238 102 L231 115 L230 116 L229 116 L223 115 L212 107 Z",
  rajasthan: "M134 131 L141 123 L172 103 L174 103 L178 104 L180 105 L188 112 L205 127 L211 137 L201 159 L199 163 L177 173 L176 173 L174 172 L147 156 L138 144 L134 135 Z",
  up: "M204 114 L205 107 L207 103 L264 130 L266 131 L269 136 L273 147 L260 165 L258 165 L219 163 L214 160 L213 159 L204 117 Z",
  bihar: "M263 153 L268 132 L269 130 L305 139 L304 147 L296 157 L294 158 L291 159 L276 160 L273 160 L265 159 L263 157 Z",
  sikkim: "M305 123 L308 122 L311 122 L311 129 L308 130 L306 130 L305 127 Z",
  arunachal: "M336 123 L354 110 L360 106 L372 104 L373 104 L385 116 L385 117 L384 125 L366 143 L356 147 L355 146 L337 125 Z",
  assam: "M321 140 L323 135 L325 133 L370 118 L372 118 L373 123 L373 124 L351 155 L346 158 L345 158 L322 142 Z",
  meghalaya: "M346 162 L347 160 L349 157 L354 161 L355 162 L356 164 L356 170 L355 178 L351 182 L347 167 L346 163 Z",
  nagaland: "M353 153 L355 149 L360 145 L363 144 L364 144 L367 147 L367 148 L366 152 L362 161 L361 161 L357 160 L353 158 Z",
  manipur: "M389 184 L412 187 L417 207 L400 220 L385 206 Z",
  mizoram: "M379 214 L400 219 L404 245 L388 255 L374 238 Z",
  tripura: "M354 195 L376 201 L373 220 L357 226 L348 211 Z",
  gujarat: "M119 165 L121 162 L126 160 L146 158 L156 158 L165 161 L175 174 L176 177 L176 178 L170 199 L164 204 L163 204 L141 197 L137 195 L129 187 L126 181 Z",
  mp: "M175 181 L182 159 L185 156 L201 145 L214 137 L215 137 L220 139 L256 160 L256 162 L255 166 L247 180 L236 193 L194 195 L185 192 L179 189 L175 185 Z",
  jharkhand: "M263 162 L264 161 L300 152 L303 152 L303 159 L302 162 L293 180 L287 184 L280 184 L271 181 L263 164 Z",
  wb: "M286 171 L305 157 L312 161 L315 172 L316 178 L316 186 L311 188 L304 188 L298 185 L287 174 L286 172 Z",
  chhattisgarh: "M234 217 L235 206 L236 196 L238 190 L247 168 L262 166 L263 166 L268 170 L270 178 L251 218 L250 220 L243 229 L242 230 L241 229 L235 221 L234 218 Z",
  odisha: "M245 228 L250 208 L254 199 L265 186 L268 184 L270 183 L289 181 L290 181 L301 187 L301 189 L297 200 L295 203 L290 208 L272 219 L252 227 L245 229 Z",
  maharashtra: "M160 206 L172 188 L173 187 L232 191 L235 194 L237 213 L237 214 L232 220 L172 258 L171 258 L166 247 L164 242 L161 225 L160 216 Z",
  goa: "M184 287 L200 286 L203 299 L189 304 L181 296 Z",
  telangana: "M205 239 L207 224 L210 216 L214 211 L215 210 L217 210 L228 213 L229 214 L244 231 L244 232 L243 234 L242 235 L221 246 L211 250 L207 249 L206 248 L205 244 Z",
  ap: "M199 259 L202 250 L266 218 L276 218 L232 275 L223 278 L216 279 L203 271 L199 264 Z",
  karnataka: "M172 260 L173 251 L175 243 L188 234 L202 226 L205 225 L206 227 L214 274 L214 279 L206 288 L204 290 L197 292 L196 292 L187 287 L181 281 L179 278 L175 270 L174 267 Z",
  tn: "M196 294 L209 282 L226 277 L233 276 L233 280 L229 306 L220 316 L209 326 L205 328 L203 327 L202 326 L196 295 Z",
  kerala: "M181 284 L182 284 L189 289 L192 292 L196 297 L201 307 L202 314 L202 316 L201 324 L200 324 L195 321 L193 316 L181 285 Z",
  puducherry: "M292 322 L304 323 L303 334 L292 334 Z",
  andaman: "M427 252 L444 252 L449 285 L442 319 L427 316 L422 282 Z",
  lakshadweep: "M87 278 L103 278 L105 303 L96 321 L84 307 Z",
  dnhdd: "M151 229 L174 229 L177 244 L156 249 L148 239 Z"
};

stateData.forEach((state) => Object.assign(state, originalMapHotspots[state.id], { shape: stateShapes[state.id] }));

const borderData = [
  { id: "pakistan", name: "India-Pakistan Border", length: "3,323 km", path: "M170 23 C166 42 163 56 151 75 C137 97 127 119 119 146 C112 170 102 189 104 204", color: "#ba4f4f", label: [129, 112], note: "Touches Gujarat, Rajasthan, Punjab, Jammu and Kashmir, and Ladakh in Indian mapping." },
  { id: "afghanistan", name: "India-Afghanistan Border", length: "106 km", path: "M171 16 C184 12 197 13 209 19", color: "#7056a8", label: [185, 13], note: "Shown in India's official claim through the northern claimed area." },
  { id: "china", name: "India-China Border", length: "3,488 km", path: "M210 20 C236 25 259 34 272 49 C286 66 305 81 326 90 C354 101 390 92 421 103", color: "#a94f68", label: [313, 69], note: "Runs along Ladakh, Himachal Pradesh, Uttarakhand, Sikkim, and Arunachal Pradesh sectors." },
  { id: "nepal", name: "India-Nepal Border", length: "1,751 km", path: "M233 106 C255 113 281 118 304 122 C316 124 326 121 337 116", color: "#31805a", label: [286, 114], note: "Open border; touches Uttarakhand, Uttar Pradesh, Bihar, West Bengal, and Sikkim." },
  { id: "bhutan", name: "India-Bhutan Border", length: "699 km", path: "M337 119 C351 130 369 132 385 125", color: "#bd7b17", label: [361, 128], note: "Touches Sikkim, West Bengal, Assam, and Arunachal Pradesh." },
  { id: "bangladesh", name: "India-Bangladesh Border", length: "4,096.7 km", path: "M349 162 C365 166 371 178 369 190 C368 203 356 210 355 222 C368 220 382 209 387 192 C392 174 381 161 363 153", color: "#1e6f9f", label: [382, 204], note: "India's longest international land boundary." },
  { id: "myanmar", name: "India-Myanmar Border", length: "1,643 km", path: "M416 134 C425 157 421 185 412 207 C405 226 397 241 388 254", color: "#8d6b2c", label: [424, 194], note: "Touches Arunachal Pradesh, Nagaland, Manipur, and Mizoram." },
  { id: "coastline", name: "Mainland Coastline", length: "6,100 km approx.", path: "M103 204 C115 225 137 239 158 252 C181 267 199 297 217 350 M286 351 C301 326 319 308 334 287 C348 268 361 255 369 244", color: "#236f8f", label: [248, 348], note: "India's total coastline including islands is about 7,516.6 km." }
];

const quickFacts = [
  "Largest state: Rajasthan",
  "Smallest state: Goa",
  "Longest international border: Bangladesh",
  "Total land boundary: 15,106.7 km",
  "Total coastline: 7,516.6 km",
  "Highest peak in India: Kangchenjunga",
  "Longest river in India: Ganga",
  "Largest brackish lagoon: Chilika",
  "Cold desert: Ladakh",
  "Active volcano: Barren Island"
];

const questions = [
  "Which Indian state is the largest by area?",
  "Which neighboring country shares India's longest land boundary?",
  "Which river system is associated with Jammu and Kashmir?",
  "Which state is famous for Chilika Lake?",
  "Which state is called the cold desert region of India?",
  "Which river is called the sorrow of Bihar?",
  "Which state is associated with the Gir forest and Asiatic lion?",
  "Which northeastern state has Loktak Lake?"
];

function requireElement(selector) {
  const el = document.querySelector(selector);
  if (!el) throw new Error(`Required element not found: ${selector}`);
  return el;
}

const stateLayer = requireElement("#stateLayer");
const labelLayer = requireElement("#labelLayer");
const borderLayer = requireElement("#borderLayer");
const factGrid = requireElement("#factGrid");
const selectedType = requireElement("#selectedType");
const selectedTitle = requireElement("#selectedTitle");
const selectedSummary = requireElement("#selectedSummary");
const quickChips = requireElement("#quickChips");
const quizQuestion = requireElement("#quizQuestion");

let activeState = null;
let activeBorder = null;
let currentMode = "states";

function roundedHexPath(x, y, w, h) {
  const r = Math.min(22, w * 0.18, h * 0.28);
  const left = x;
  const right = x + w;
  const top = y;
  const bottom = y + h;
  const midY = y + h / 2;
  return [
    `M ${left + r} ${top}`,
    `L ${right - r} ${top}`,
    `Q ${right} ${top} ${right} ${top + r}`,
    `L ${right} ${midY - 2}`,
    `L ${right - r} ${bottom}`,
    `L ${left + r} ${bottom}`,
    `L ${left} ${midY + 2}`,
    `L ${left} ${top + r}`,
    `Q ${left} ${top} ${left + r} ${top}`,
    "Z"
  ].join(" ");
}

function statePath(state) {
  return state.shape || roundedHexPath(state.x, state.y, state.w, state.h);
}

function addFact(label, value) {
  const row = document.createElement("div");
  const dt = document.createElement("dt");
  const dd = document.createElement("dd");
  dt.textContent = label;
  dd.textContent = value;
  row.append(dt, dd);
  factGrid.append(row);
}

function selectState(id) {
  const item = stateData.find((state) => state.id === id);
  if (!item) {
    console.error(`selectState: unknown state id "${id}"`);
    return;
  }
  activeState = id;
  activeBorder = null;
  document.querySelectorAll(".state").forEach((node) => {
    node.classList.toggle("active", node.dataset.id === id);
    node.classList.toggle("dimmed", node.dataset.id !== id && currentMode === "states");
    if (node.dataset.id === id) stateLayer.append(node);
  });
  document.querySelectorAll(".state-label").forEach((node) => {
    node.classList.toggle("active-label", node.dataset.id === id);
    if (node.dataset.id === id) labelLayer.append(node);
  });
  document.querySelectorAll(".border-path").forEach((node) => node.classList.remove("active"));
  selectedType.textContent = `${item.type} selected`;
  selectedTitle.textContent = item.name;
  selectedSummary.textContent = item.facts;
  factGrid.replaceChildren();
  addFact("Capital", item.capital);
  addFact("Rivers", item.rivers);
  addFact("Memory cue", item.cue);
}

function selectBorder(id) {
  const item = borderData.find((border) => border.id === id);
  if (!item) {
    console.error(`selectBorder: unknown border id "${id}"`);
    return;
  }
  activeBorder = id;
  activeState = null;
  document.querySelectorAll(".state").forEach((node) => {
    node.classList.remove("active");
    node.classList.add("dimmed");
  });
  document.querySelectorAll(".state-label").forEach((node) => node.classList.remove("active-label"));
  document.querySelectorAll(".border-path").forEach((node) => {
    node.classList.toggle("active", node.dataset.id === id);
  });
  selectedType.textContent = "Boundary selected";
  selectedTitle.textContent = item.name;
  selectedSummary.textContent = item.note;
  factGrid.replaceChildren();
  addFact("Length", item.length);
  addFact("SSC point", item.id === "bangladesh" ? "Longest international border of India." : "Mark this in border-length questions.");
  addFact("Map cue", item.name.replace("India-", ""));
}

function setMode(mode) {
  currentMode = mode;
  document.querySelectorAll(".mode-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });
  borderLayer.classList.toggle("borders-visible", mode === "borders");
  stateLayer.classList.toggle("state-layer-hidden", mode === "borders");
  if (mode === "borders") {
    selectBorder(activeBorder || "bangladesh");
  } else {
    document.querySelectorAll(".border-path").forEach((node) => node.classList.remove("active"));
    document.querySelectorAll(".state").forEach((node) => node.classList.remove("dimmed"));
    if (activeState) selectState(activeState);
  }
}

function renderStates() {
  stateData.forEach((state) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", statePath(state));
    path.setAttribute("fill", state.color);
    path.setAttribute("class", "state");
    path.dataset.id = state.id;
    path.setAttribute("tabindex", "0");
    path.setAttribute("role", "button");
    path.setAttribute("aria-label", state.name);
    path.addEventListener("click", () => selectState(state.id));
    path.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectState(state.id);
      }
    });
    stateLayer.append(path);

    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", state.x + state.w / 2);
    text.setAttribute("y", state.y + state.h / 2 + 5);
    text.setAttribute("class", `state-label ${state.w < 82 ? "small-label" : ""}`);
    text.dataset.id = state.id;
    text.textContent = state.short;
    labelLayer.append(text);
  });
}

function renderBorders() {
  borderData.forEach((border) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", border.path);
    path.setAttribute("stroke", border.color);
    path.setAttribute("class", "border-path");
    path.dataset.id = border.id;
    path.setAttribute("tabindex", "0");
    path.setAttribute("role", "button");
    path.setAttribute("aria-label", `${border.name}, ${border.length}`);
    path.addEventListener("click", () => selectBorder(border.id));
    path.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectBorder(border.id);
      }
    });
    borderLayer.append(path);

    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("x", border.label[0]);
    label.setAttribute("y", border.label[1]);
    label.setAttribute("class", "border-label");
    label.textContent = border.length;
    borderLayer.append(label);
  });
}

function renderChips() {
  quickFacts.forEach((fact) => {
    const chip = document.createElement("button");
    chip.className = "chip";
    chip.textContent = fact;
    chip.addEventListener("click", () => {
      selectedType.textContent = "Quick fact";
      selectedTitle.textContent = fact.split(":")[0];
      selectedSummary.textContent = fact;
      factGrid.replaceChildren();
      addFact("Use", "One-line revision point for SSC geography.");
    });
    quickChips.append(chip);
  });
}

try {
  document.querySelectorAll(".mode-button").forEach((button) => {
    button.addEventListener("click", () => setMode(button.dataset.mode));
  });

  requireElement("#quizButton").addEventListener("click", () => {
    const index = Math.floor(Math.random() * questions.length);
    quizQuestion.textContent = questions[index];
  });

  renderBorders();
  renderStates();
  renderChips();
  selectState("rajasthan");
} catch (error) {
  console.error("Map Trainer failed to initialise:", error);
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<div style="padding:20px;background:#ba4f4f;color:#fff;font-weight:700;text-align:center">
      The map could not load. Please refresh the page or check the browser console for details.
    </div>`
  );
}
