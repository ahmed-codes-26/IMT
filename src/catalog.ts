export type Language = 'en' | 'ur'
export type Localized = readonly [english: string, urdu: string]

export function localize(value: Localized, language: Language) {
  return value[language === 'ur' ? 1 : 0]
}

export const families = [
  { id: 'copper', name: ['Copper', 'کاپر'], description: ['Copper in round, flat, coiled, and stranded forms for electrical and industrial work', 'الیکٹریکل اور صنعتی کام کے لیے گول، چپٹی، کوائل اور رسی کی شکل میں کاپر'] },
  { id: 'earthing', name: ['Earthing & lightning protection', 'ارتھنگ اور لائٹننگ پروٹیکشن'], description: ['Conductors, fittings, and connections for earthing and lightning protection', 'ارتھنگ اور بجلی سے تحفظ کے لیے کنڈکٹر، فٹنگز اور کنکشن'] },
  { id: 'electrical', name: ['Brass & electrical fittings', 'پیتل اور الیکٹریکل فٹنگز'], description: ['Fittings for cable entry, termination, insulation, and electrical assemblies', 'کیبل کے داخلے، ٹرمینیشن، انسولیشن اور الیکٹریکل اسمبلیوں کے لیے فٹنگز'] },
  { id: 'steel', name: ['Steel wire & hardware', 'اسٹیل وائر اور ہارڈویئر'], description: ['Steel wire, fasteners, and fixings for construction and fabrication', 'تعمیر اور فیبریکیشن کے لیے اسٹیل وائر، فاسٹنرز اور فکسنگز'] },
  { id: 'solar', name: ['Solar mounting', 'سولر ماؤنٹنگ'], description: ['Rails, clamps, and hardware for solar panel mounting', 'سولر پینل ماؤنٹ کرنے کے لیے ریلیں، کلیمپ اور ہارڈویئر'] },
] as const

type Family = typeof families[number]['id']
const descriptions = {
  'copper-rod': ["Solid round stock for electrical conductors and fabrication","الیکٹریکل کنڈکٹر اور فیبریکیشن کے لیے ٹھوس گول کاپر"],
  'copper-plate': ["Flat copper stock for fabrication and electrical assemblies","فیبریکیشن اور الیکٹریکل اسمبلیوں کے لیے چپٹی کاپر پلیٹ"],
  'copper-wire': ["Copper in wire form for electrical connections and winding","الیکٹریکل کنکشن اور وائنڈنگ کے لیے کاپر وائر"],
  'copper-strip-patti': ["Flat copper strip used in earthing and lightning protection systems","ارتھنگ اور بجلی سے تحفظ کے نظام میں استعمال ہونے والی چپٹی کاپر پٹی"],
  'copper-rope': ["Flexible stranded copper conductor for bonding and earthing connections","بانڈنگ اور ارتھنگ کنکشن کے لیے لچکدار تاروں سے بنی کاپر رسی"],
  'copper-busbar': ["Rigid copper conductor that distributes current inside electrical panels","الیکٹریکل پینل کے اندر کرنٹ تقسیم کرنے والا سخت کاپر کنڈکٹر"],
  'earthing-rod': ["Pointed ground electrode for connecting an earthing system to the soil","ارتھنگ نظام کو زمین سے جوڑنے کے لیے نوک دار ارتھنگ راڈ"],
  'lightning-arrester': ["A rooftop terminal connected to a building’s lightning protection system","عمارت کے بجلی سے تحفظ کے نظام سے جڑا چھت پر لگنے والا ٹرمینل"],
  'arrester-base': ["Mounting base that supports a lightning arrester or air terminal","لائٹننگ اریسٹر یا ایئر ٹرمینل کو سہارا دینے والا ماؤنٹنگ بیس"],
  'earth-test-point': ["Accessible connection point for checking an earthing system","ارتھنگ نظام کی جانچ کے لیے قابل رسائی کنکشن پوائنٹ"],
  'db-earth-wire': ["Earthing conductor for a distribution board and its connections","ڈسٹری بیوشن بورڈ اور اس کے کنکشن کے لیے ارتھنگ وائر"],
  'earth-connection': ["Fitting that connects a conductor to an earthing point","کنڈکٹر کو ارتھنگ پوائنٹ سے جوڑنے والی فٹنگ"],
  'strip-saddle': ["Saddle fitting that holds flat earthing strip against a surface","چپٹی ارتھنگ پٹی کو سطح پر تھامنے والی سیڈل فٹنگ"],
  'strip-joint': ["Connector that joins lengths of flat earthing strip","چپٹی ارتھنگ پٹی کے حصوں کو جوڑنے والا کنیکٹر"],
  'earthing-clamp': ["Clamp used to connect an earthing conductor to a rod or terminal","ارتھنگ کنڈکٹر کو راڈ یا ٹرمینل سے جوڑنے والا کلیمپ"],
  'brass-cable-gland': ["Brass fitting that secures a cable where it enters an enclosure","انکلوژر میں داخل ہونے والی کیبل کو تھامنے والی پیتل کی فٹنگ"],
  'bimetallic-lug': ["Cable terminal with two metals used to connect aluminium cable to copper equipment","ایلومینیم کیبل کو کاپر کے آلات سے جوڑنے والا دو دھاتوں کا کیبل ٹرمینل"],
  'brass-fittings': ["Brass connectors and fittings for assemblies that call for threaded metal parts","تھریڈ والے دھاتی پرزوں کی اسمبلیوں کے لیے پیتل کے کنیکٹر اور فٹنگز"],
  'gi-gland': ["Galvanized metal gland for securing cable at an enclosure opening","انکلوژر کے سوراخ میں کیبل کو تھامنے والا جستی دھاتی گلینڈ"],
  'pvc-gland': ["PVC gland for guiding and securing a cable at an entry point","داخلی مقام پر کیبل کو گزارنے اور تھامنے والا پی وی سی گلینڈ"],
  'lugs': ["Terminals for connecting cable ends to studs or equipment","کیبل کے سروں کو اسٹڈ یا آلات سے جوڑنے والے ٹرمینل"],
  'insulator': ["Insulating support that separates a live conductor from its mounting surface","برقی کنڈکٹر کو اس کی ماؤنٹنگ سطح سے الگ رکھنے والا انسولیٹنگ سہارا"],
  'heat-shrink': ["Tubing that contracts around a cable joint or terminal when heated","گرم کرنے پر کیبل کے جوڑ یا ٹرمینل کے گرد سکڑنے والی ٹیوب"],
  'shroud': ["Cover that fits over a cable gland or termination","کیبل گلینڈ یا ٹرمینیشن پر چڑھنے والا کور"],
  'cable-tie': ["Fastener for bundling and organizing wires or cables","تاروں یا کیبلوں کو اکٹھا اور منظم کرنے والا فاسٹنر"],
  'ht-tape': ["Insulating tape used in cable jointing and electrical insulation work","کیبل جوڑنے اور الیکٹریکل انسولیشن کے کام میں استعمال ہونے والی ٹیپ"],
  'spiral-pipe': ["Flexible corrugated sleeve for routing and protecting cables","کیبل گزارنے اور محفوظ رکھنے کے لیے لچکدار نالی دار آستین"],
  'gi-conduit': ["Flexible galvanized conduit for routing cables around bends","موڑوں سے کیبل گزارنے کے لیے لچکدار جستی کنڈوئٹ"],
  'slotted-duct': ["Channel with side slots for organizing wires inside a panel","پینل میں تاریں منظم کرنے کے لیے سائیڈ سلاٹ والا چینل"],
  'waterproof-box': ["Electrical enclosure for protecting wiring connections from moisture","وائرنگ کنکشنز کو نمی سے بچانے والا الیکٹریکل باکس"],
  'rope-joint': ["Fitting for joining lengths of stranded conductor or wire rope","تاروں والے کنڈکٹر یا تار کی رسی کے حصوں کو جوڑنے والی فٹنگ"],
  'pg-joint': ["Parallel-groove connector that clamps two conductors side by side","دو کنڈکٹر ساتھ ساتھ پکڑنے والا متوازی نالیوں کا کنیکٹر"],
  'discharge-handle': ["Insulated handle used to connect equipment to a static discharge point","آلات کو جامد چارج خارج کرنے کے پوائنٹ سے جوڑنے والا انسولیٹڈ ہینڈل"],
  'indicator-light': ["Panel-mounted light that signals equipment status","آلات کی حالت بتانے والی پینل پر لگنے والی لائٹ"],
  'tower-light': ["Signal light for making equipment status visible at a distance","آلات کی حالت دور سے دکھانے والی سگنل لائٹ"],
  'steel-wire': ["Coiled steel wire for fabrication and industrial work","فیبریکیشن اور صنعتی کام کے لیے کوائل میں اسٹیل وائر"],
  'anchor-bolt': ["Fixing that anchors a bracket, frame, or base to concrete","بریکٹ، فریم یا بیس کو کنکریٹ سے جوڑنے والی فکسنگ"],
  'binding-wire': ["Flexible wire for tying reinforcing bars together during construction","تعمیر میں سریے کو آپس میں باندھنے کے لیے لچکدار تار"],
  'nuts-bolts': ["Threaded fasteners for securing assembled mechanical parts","مکینیکل پرزوں کو جوڑ کر باندھنے والے تھریڈ والے فاسٹنرز"],
  'c-ring-clamps': ["C-shaped and ring-shaped hardware that grips an item around its profile","پرزے کو اس کے گرد سے پکڑنے والا سی یا رنگ کی شکل کا ہارڈویئر"],
  'u-clamps': ["U-shaped clamps for holding rounded parts against a support","گول پرزے کو سہارے کے ساتھ پکڑنے والے یو شکل کے کلیمپ"],
  'rawl-bolts': ["Expansion fixings for attaching hardware to concrete or suitable masonry","ہارڈویئر کو کنکریٹ یا موزوں چنائی سے جوڑنے والی پھیلنے والی فکسنگ"],
  'metal-fixings': ["Metal brackets and related fittings for mounting and securing assemblies","اسمبلیاں لگانے اور باندھنے کے لیے دھاتی بریکٹ اور متعلقہ فٹنگز"],
  'solar-mounting-rail': ["Profiled rail that supports solar panels and receives mounting clamps","سولر پینل کو سہارا دینے اور ماؤنٹنگ کلیمپ لگانے والی پروفائل ریل"],
  'solar-mounting-clamp': ["Clamp that grips a panel frame and secures it to the mounting rail","پینل کا فریم پکڑ کر اسے ماؤنٹنگ ریل سے جوڑنے والا کلیمپ"],
  'solar-fasteners': ["Bolts and related fasteners used to assemble solar mounting hardware","سولر ماؤنٹنگ ہارڈویئر جوڑنے کے لیے بولٹ اور متعلقہ فاسٹنرز"],
  'solar-hardware': ["Brackets and fittings that connect solar rails to their supporting structure","سولر ریل کو اس کے سہارے سے جوڑنے والے بریکٹ اور فٹنگز"],
} as const satisfies Record<string, Localized>

type Entry = readonly [id: keyof typeof descriptions, english: string, urdu: string]

function productsFor(family: Family, entries: Entry[]) {
  return entries.map(([id, en, ur]) => ({
    id, family, name: [en, ur] as Localized, description: descriptions[id],
  }))
}

export const products = [
  ...productsFor('copper', [
    ['copper-rod', 'Copper rods', 'کاپر راڈ'],
    ['copper-plate', 'Copper plates', 'کاپر پلیٹ'],
    ['copper-wire', 'Copper wire', 'کاپر وائر'],
    ['copper-strip-patti', 'Copper strip (patti)', 'کاپر پٹی'],
    ['copper-rope', 'Copper rope', 'کاپر رسی'],
    ['copper-busbar', 'Copper busbars', 'کاپر بسبار'],
  ]),
  ...productsFor('earthing', [
    ['earthing-rod', 'Pointed earthing rods', 'نوک دار ارتھنگ راڈ'],
    ['lightning-arrester', 'Lightning arresters', 'لائٹننگ اریسٹر'],
    ['arrester-base', 'Arrester bases', 'اریسٹر بیس'],
    ['earth-test-point', 'Earth test points', 'ارتھ ٹیسٹ پوائنٹ'],
    ['db-earth-wire', 'DB earth wire', 'ڈی بی ارتھ وائر'],
    ['earth-connection', 'Earth connections', 'ارتھ کنکشن'],
    ['strip-saddle', 'Strip saddles', 'پٹی کی سیڈل'],
    ['strip-joint', 'Strip joints', 'پٹی کے جوڑ'],
    ['earthing-clamp', 'Earthing clamps', 'ارتھنگ کلیمپ'],
  ]),
  ...productsFor('electrical', [
    ['brass-cable-gland', 'Brass cable glands', 'پیتل کے کیبل گلینڈ'],
    ['bimetallic-lug', 'Bi-metallic lugs', 'بائی میٹلک لگ'],
    ['brass-fittings', 'Brass fittings', 'پیتل کی فٹنگز'],
    ['gi-gland', 'GI glands', 'جی آئی گلینڈ'],
    ['pvc-gland', 'PVC glands', 'پی وی سی گلینڈ'],
    ['lugs', 'Cable lugs', 'کیبل لگ'],
    ['insulator', 'Insulators', 'انسولیٹر'],
    ['heat-shrink', 'Heat shrink', 'ہیٹ شرنک'],
    ['shroud', 'Shrouds', 'شراؤڈ'],
    ['cable-tie', 'Cable ties', 'کیبل ٹائیز'],
    ['ht-tape', 'HT tape', 'ایچ ٹی ٹیپ'],
    ['spiral-pipe', 'Spiral pipe', 'اسپائرل پائپ'],
    ['gi-conduit', 'GI flexible conduit', 'جی آئی فلیکسبل کنڈوئٹ'],
    ['slotted-duct', 'Slotted duct', 'سلاٹڈ ڈکٹ'],
    ['waterproof-box', 'Waterproof boxes', 'واٹر پروف باکس'],
    ['rope-joint', 'Rope joints', 'رسی کے جوڑ'],
    ['pg-joint', 'PG joints', 'پی جی جوڑ'],
    ['discharge-handle', 'Static discharge handles', 'اسٹیٹک ڈسچارج ہینڈل'],
    ['indicator-light', 'Indicator lights', 'انڈیکیٹر لائٹس'],
    ['tower-light', 'Tower lights', 'ٹاور لائٹس'],
  ]),
  ...productsFor('steel', [
    ['steel-wire', 'Steel wire', 'اسٹیل وائر'],
    ['anchor-bolt', 'Anchor bolts', 'اینکر بولٹ'],
    ['binding-wire', 'Binding wire', 'بائنڈنگ وائر'],
    ['nuts-bolts', 'Nuts and bolts', 'نٹ اور بولٹ'],
    ['c-ring-clamps', 'C-clamps and ring clamps', 'سی کلیمپ اور رنگ کلیمپ'],
    ['u-clamps', 'U-clamps', 'یو کلیمپ'],
    ['rawl-bolts', 'Rawl bolts', 'راول بولٹ'],
    ['metal-fixings', 'Metal fixings', 'میٹل فکسنگز'],
  ]),
  ...productsFor('solar', [
    ['solar-mounting-rail', 'Solar mounting rails', 'سولر ماؤنٹنگ ریل'],
    ['solar-mounting-clamp', 'Solar mounting clamps', 'سولر ماؤنٹنگ کلیمپ'],
    ['solar-fasteners', 'Solar mounting fasteners', 'سولر ماؤنٹنگ فاسٹنرز'],
    ['solar-hardware', 'Other mounting hardware', 'دیگر ماؤنٹنگ ہارڈویئر'],
  ]),
]

const searchAliases: Partial<Record<ProductId, string>> = {
  'earthing-rod': 'ground rod grounding rod',
  'pvc-gland': 'PVC cable gland',
  'gi-gland': 'GI cable gland',
}

type ProductId = keyof typeof descriptions

export function searchProducts(query: string) {
  const terms = query.normalize('NFKC').toLowerCase().match(/[\p{L}\p{N}]+/gu)
  if (!terms) return null

  return products.filter(({ id, name }) => {
    const searchable = `${name.join(' ')} ${id} ${searchAliases[id] ?? ''}`.normalize('NFKC').toLowerCase()
    return terms.every((term) => searchable.includes(term))
  })
}

export const jobs = [
  { id: 'earthing-building', name: ['Earthing a building', 'عمارت کی ارتھنگ'], products: ['earthing-rod', 'copper-strip-patti', 'earth-test-point', 'db-earth-wire', 'earth-connection', 'earthing-clamp', 'strip-joint', 'strip-saddle'] },
  { id: 'lightning-protection', name: ['Lightning protection', 'بجلی سے تحفظ'], products: ['lightning-arrester', 'arrester-base', 'copper-strip-patti', 'earthing-clamp'] },
  { id: 'mounting-solar', name: ['Mounting solar panels', 'سولر پینل لگانا'], products: ['solar-mounting-rail', 'solar-mounting-clamp', 'solar-fasteners', 'solar-hardware'] },
  { id: 'panel-cable-work', name: ['Panel & cable work', 'پینل اور کیبل کا کام'], products: ['copper-busbar', 'copper-strip-patti', 'brass-cable-gland', 'bimetallic-lug', 'lugs', 'gi-gland', 'pvc-gland', 'slotted-duct', 'insulator', 'heat-shrink'] },
  { id: 'fixing-concrete', name: ['Fixing to concrete', 'کنکریٹ پر فکسنگ'], products: ['anchor-bolt', 'rawl-bolts', 'metal-fixings'] },
  { id: 'steel-binding-wire', name: ['Steel & binding wire', 'اسٹیل اور بائنڈنگ وائر'], products: ['steel-wire', 'binding-wire'] },
] as const

const images = import.meta.glob('../assets/web/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

export function asset(id: string) {
  return images[`../assets/web/${id}.webp`]
}
