import { photoColors, photoDepartments, photoKinds, productPhotos } from "./product-photos";

export type ColorAttribute = {
	name: string;
	converted_name: string;
	image: string;
	color_code: string;
};

export type Category = {
	id: number;
	name: string;	slug: string;
	url: string;
	subcategories: number[];
	description: string;
	image: string;
	parentId?: number;
};

export type Product = {
	id: number;
	name: string;
	slug: string;
	description: string;
	price: number;
	list_price: number;
	on_sale: boolean;
	image: string;
	url: string;
	categories: number[];
	created_at: number;
	brand: string;
	color: ColorAttribute;
	reviews_amount: number;
	reviews_avg: number;
	material: string;
	size_options: string[];
	collection: string;
	season: string;
	tags: string[];
	stock_status: string;
	inventory: number;
	is_featured: boolean;
	is_new: boolean;
	department: string;
	sku: string;
	margin_group: number;
	profit: number;
	margin_percent: number;
	[key: string]: unknown;
};

export type BlogPage = {
	id: number;
	type: "blog";
	slug: string;
	url: string;
	title: string;
	text: string;
	image: string;
	keywords: string[];
	date: string;
};

const BASE_IMAGE = "/images/products";
const DAY = 86_400;
const CREATED_AT = 1_744_000_000;

export const storeName = "Awesome Store";

export const categories: Category[] = [
	{
		id: 100,
		name: "Apparel",
		slug: "apparel",
		url: "/category/apparel",
		subcategories: [101, 102, 103],
		description: "Quiet layers and everyday staples with considered details.",
		image: `${BASE_IMAGE}/product-0001.jpg`,
	},
	{
		id: 101,
		name: "Shirts & layers",
		slug: "shirts-layers",
		url: "/category/shirts-layers",
		subcategories: [],
		parentId: 100,
		description: "Lightweight overshirts, knits, and easy layers.",
		image: `${BASE_IMAGE}/product-0001.jpg`,
	},
	{
		id: 102,
		name: "Tops",
		slug: "tops",
		url: "/category/tops",
		subcategories: [],
		parentId: 100,
		description: "Soft jersey essentials for the everyday rotation.",
		image: `${BASE_IMAGE}/product-0014.jpg`,
	},
	{
		id: 103,
		name: "Bottoms",
		slug: "bottoms",
		url: "/category/bottoms",
		subcategories: [],
		parentId: 100,
		description: "Relaxed trousers and refined everyday bottoms.",
		image: `${BASE_IMAGE}/product-0027.jpg`,
	},
	{
		id: 200,
		name: "Footwear",
		slug: "footwear",
		url: "/category/footwear",
		subcategories: [201, 202],
		description: "Comfort-first footwear made for the long way around.",
		image: `${BASE_IMAGE}/product-0036.jpg`,
	},
	{
		id: 201,
		name: "Everyday shoes",
		slug: "everyday-shoes",
		url: "/category/everyday-shoes",
		subcategories: [],
		parentId: 200,
		description: "Clean silhouettes for commutes, cafés, and city miles.",
		image: `${BASE_IMAGE}/product-0036.jpg`,
	},
	{
		id: 202,
		name: "Trail & active",
		slug: "trail-active",
		url: "/category/trail-active",
		subcategories: [],
		parentId: 200,
		description: "Practical traction and breathable comfort for outside.",
		image: `${BASE_IMAGE}/product-0047.jpg`,
	},
	{
		id: 300,
		name: "Bags & travel",
		slug: "bags-travel",
		url: "/category/bags-travel",
		subcategories: [301, 302],
		description: "Carry systems for short trips and long weekends.",
		image: `${BASE_IMAGE}/product-0061.jpg`,
	},
	{
		id: 301,
		name: "Bags",
		slug: "bags",
		url: "/category/bags",
		subcategories: [],
		parentId: 300,
		description: "Well-made totes, packs, and crossbody carry.",
		image: `${BASE_IMAGE}/product-0061.jpg`,
	},
	{
		id: 302,
		name: "Travel accessories",
		slug: "travel-accessories",
		url: "/category/travel-accessories",
		subcategories: [],
		parentId: 300,
		description: "Small tools that make leaving home feel easy.",
		image: `${BASE_IMAGE}/product-0071.jpg`,
	},
	{
		id: 400,
		name: "Home",
		slug: "home",
		url: "/category/home",
		subcategories: [401, 402, 403],
		description: "Useful objects with a little more thought in them.",
		image: `${BASE_IMAGE}/product-0003.jpg`,
	},
	{
		id: 401,
		name: "Kitchen & table",
		slug: "kitchen-table",
		url: "/category/kitchen-table",
		subcategories: [],
		parentId: 400,
		description: "Ceramics, glassware, and tools for daily rituals.",
		image: `${BASE_IMAGE}/product-0214.jpg`,
	},
	{
		id: 402,
		name: "Soft goods",
		slug: "soft-goods",
		url: "/category/soft-goods",
		subcategories: [],
		parentId: 400,
		description: "Texture and comfort for the corners you live in.",
		image: `${BASE_IMAGE}/product-0091.jpg`,
	},
	{
		id: 403,
		name: "Lighting & objects",
		slug: "lighting-objects",
		url: "/category/lighting-objects",
		subcategories: [],
		parentId: 400,
		description: "Small-scale lighting and sculptural everyday pieces.",
		image: `${BASE_IMAGE}/product-0005.jpg`,
	},
	{
		id: 500,
		name: "Desk & tech",
		slug: "desk-tech",
		url: "/category/desk-tech",
		subcategories: [501, 502],
		description: "A calmer setup for focused work and clear thinking.",
		image: `${BASE_IMAGE}/product-0291.jpg`,
	},
	{
		id: 501,
		name: "Desk essentials",
		slug: "desk-essentials",
		url: "/category/desk-essentials",
		subcategories: [],
		parentId: 500,
		description: "Pens, notebooks, and tools that earn their space.",
		image: `${BASE_IMAGE}/product-0307.jpg`,
	},
	{
		id: 502,
		name: "Power & audio",
		slug: "power-audio",
		url: "/category/power-audio",
		subcategories: [],
		parentId: 500,
		description: "Thoughtful tech accessories without the visual noise.",
		image: `${BASE_IMAGE}/product-0131.jpg`,
	},
	{
		id: 600,
		name: "Wellness",
		slug: "wellness",
		url: "/category/wellness",
		subcategories: [601, 602],
		description: "Small rituals for slower mornings and better evenings.",
		image: `${BASE_IMAGE}/product-0149.jpg`,
	},
	{
		id: 601,
		name: "Bath & body",
		slug: "bath-body",
		url: "/category/bath-body",
		subcategories: [],
		parentId: 600,
		description: "Simple, tactile objects for the daily reset.",
		image: `${BASE_IMAGE}/product-0140.jpg`,
	},
	{
		id: 602,
		name: "Movement",
		slug: "movement",
		url: "/category/movement",
		subcategories: [],
		parentId: 600,
		description: "Lightweight essentials for stretching, walking, and going.",
		image: `${BASE_IMAGE}/product-0149.jpg`,
	},
	{
		id: 700,
		name: "Outdoor",
		slug: "outdoor",
		url: "/category/outdoor",
		subcategories: [701, 702],
		description: "Reliable pieces for fresh air and open space.",
		image: `${BASE_IMAGE}/product-0168.jpg`,
	},
	{
		id: 701,
		name: "Camp & picnic",
		slug: "camp-picnic",
		url: "/category/camp-picnic",
		subcategories: [],
		parentId: 700,
		description: "Practical gear for afternoons outside.",
		image: `${BASE_IMAGE}/product-0419.jpg`,
	},
	{
		id: 702,
		name: "Weather-ready",
		slug: "weather-ready",
		url: "/category/weather-ready",
		subcategories: [],
		parentId: 700,
		description: "Layers and accessories for shifting skies.",
		image: `${BASE_IMAGE}/product-0168.jpg`,
	},
	{
		id: 800,
		name: "Gifts",
		slug: "gifts",
		url: "/category/gifts",
		subcategories: [801, 802],
		description: "Good-looking little things for people you like.",
		image: `${BASE_IMAGE}/product-0189.jpg`,
	},
	{
		id: 801,
		name: "Under €50",
		slug: "gifts-under-50",
		url: "/category/gifts-under-50",
		subcategories: [],
		parentId: 800,
		description: "Small gestures with a strong point of view.",
		image: `${BASE_IMAGE}/product-0180.jpg`,
	},
	{
		id: 802,
		name: "For the host",
		slug: "gifts-for-the-host",
		url: "/category/gifts-for-the-host",
		subcategories: [],
		parentId: 800,
		description: "Useful, memorable pieces for open doors and full tables.",
		image: `${BASE_IMAGE}/product-0193.jpg`,
	},
];

// Preserve the original prices and URLs for the 512 SKUs in the order archive.
// Product metadata comes from the explicit photo catalog below.
const archivedGroups = [
	{
		types: ["Overshirt", "Crewneck"],
		descriptors: ["Studio", "Transit", "Field", "Form", "Daily", "Canvas", "Drift", "Signal", "Soft", "Line"],
		basePrice: 88,
		colors: ["Cobalt", "Oat", "Charcoal", "Moss"],
	},
	{
		types: ["T-Shirt", "Long Sleeve"],
		descriptors: ["Cloud", "Rib", "Studio", "Clean", "Essential", "Air", "Frame", "Easy", "Balance", "Core"],
		basePrice: 42,
		colors: ["Chalk", "Ink", "Coral", "Sky"],
	},
	{
		types: ["Trouser", "Short"],
		descriptors: ["Relaxed", "Utility", "Pleat", "Ridge", "Weekend", "Straight", "Harbor", "Studio", "Move", "Easy"],
		basePrice: 96,
		colors: ["Stone", "Olive", "Navy", "Clay"],
	},
	{
		types: ["Runner", "Slip-On"],
		descriptors: ["Metro", "Loop", "Daily", "Lane", "Pace", "Mile", "Transit", "Low", "Round", "Walk"],
		basePrice: 118,
		colors: ["Rust", "Black", "Fog", "Sage"],
	},
	{
		types: ["Trail Shoe", "Hiker"],
		descriptors: ["Summit", "Ridge", "Switchback", "Cairn", "Traverse", "Pine", "Terrain", "Contour", "Track", "Roam"],
		basePrice: 144,
		colors: ["Rust", "Forest", "Slate", "Sand"],
	},
	{
		types: ["Tote", "Daypack"],
		descriptors: ["Market", "Transit", "Work", "Open", "Field", "Carry", "Studio", "Weekender", "Utility", "Everyday"],
		basePrice: 74,
		colors: ["Olive", "Ink", "Natural", "Cobalt"],
	},
	{
		types: ["Packing Cube", "Travel Case"],
		descriptors: ["Fold", "Air", "Route", "Transit", "Carry", "Zip", "Cloud", "Map", "Stay", "Ready"],
		basePrice: 28,
		colors: ["Cobalt", "Coral", "Stone", "Charcoal"],
	},
	{
		types: ["Carafe", "Serving Bowl"],
		descriptors: ["Forma", "Dune", "Still", "Arc", "Field", "Ledge", "Morrow", "Stack", "Curve", "Ritual"],
		basePrice: 38,
		colors: ["Chalk", "Smoke", "Amber", "Ink"],
	},
	{
		types: ["Throw", "Cushion"],
		descriptors: ["Cloud", "Grid", "Hearth", "Loom", "Quiet", "Fold", "Soft", "Horizon", "Woven", "Rest"],
		basePrice: 54,
		colors: ["Oat", "Rust", "Sage", "Ink"],
	},
	{
		types: ["Desk Lamp", "Candle Holder"],
		descriptors: ["Halo", "Beam", "Orbit", "Dome", "North", "Glow", "Arc", "Signal", "Still", "Focus"],
		basePrice: 62,
		colors: ["Aluminum", "Black", "Warm White", "Brass"],
	},
	{
		types: ["Notebook", "Desk Tray"],
		descriptors: ["Index", "Ledger", "Daily", "Grid", "Field", "Focus", "Record", "Open", "Stack", "Mark"],
		basePrice: 22,
		colors: ["Navy", "Chalk", "Rust", "Moss"],
	},
	{
		types: ["Desk Speaker", "Charging Dock"],
		descriptors: ["Mono", "Link", "Pulse", "Dock", "Wave", "Port", "Relay", "Tone", "Charge", "Loop"],
		basePrice: 46,
		colors: ["Charcoal", "Chalk", "Cobalt", "Coral"],
	},
	{
		types: ["Bath Towel", "Body Brush"],
		descriptors: ["Steam", "Rinse", "Cloud", "Earth", "Soft", "Ritual", "Daily", "Calm", "Warm", "Care"],
		basePrice: 18,
		colors: ["Oat", "Sage", "Chalk", "Clay"],
	},
	{
		types: ["Yoga Mat", "Stretch Strap"],
		descriptors: ["Ground", "Flow", "Balance", "Open", "Range", "Still", "Pace", "Center", "Ease", "Form"],
		basePrice: 34,
		colors: ["Forest", "Cobalt", "Clay", "Charcoal"],
	},
	{
		types: ["Camp Mug", "Picnic Blanket"],
		descriptors: ["Ember", "Field", "Camp", "Flint", "Pine", "Open", "Summit", "Trail", "Gather", "Ridge"],
		basePrice: 26,
		colors: ["Forest", "Rust", "Navy", "Chalk"],
	},
	{
		types: ["Rain Shell", "Wool Cap"],
		descriptors: ["Cloudbreak", "North", "Drift", "Storm", "Mist", "Shelter", "Weather", "Coast", "Layer", "Wind"],
		basePrice: 64,
		colors: ["Cobalt", "Olive", "Charcoal", "Coral"],
	},
	{
		types: ["Matchbox", "Small Vase"],
		descriptors: ["Little", "Bright", "Tiny", "Pocket", "Good", "Kind", "Daily", "Simple", "Lucky", "Small"],
		basePrice: 14,
		colors: ["Coral", "Cobalt", "Chalk", "Amber"],
	},
	{
		types: ["Serving Board", "Linen Napkin Set"],
		descriptors: ["Gather", "Host", "Table", "Share", "Open", "Welcome", "Sunday", "Guest", "Common", "Pour"],
		basePrice: 48,
		colors: ["Natural", "Oat", "Forest", "Ink"],
	},
];

function slugify(value: string) {
	return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function money(value: number) {
	return Math.round(value * 100) / 100;
}

const ARCHIVED_PRODUCT_COUNT = 512;
const archivedProductSeeds = archivedGroups.flatMap((group, groupIndex) =>
	Array.from({ length: groupIndex < 8 ? 29 : 28 }, (_, localIndex) => {
		const edition = Math.floor(localIndex / (group.descriptors.length * group.types.length));
		const type = group.types[Math.floor(localIndex / group.descriptors.length) % group.types.length];
		const descriptor = group.descriptors[localIndex % group.descriptors.length];
		const color = group.colors[(localIndex + groupIndex) % group.colors.length];
		const legacyName = `${descriptor} ${color} ${type}${edition ? ` Edition ${edition + 1}` : ""}`;
		return { groupIndex, localIndex, basePrice: group.basePrice, legacyName };
	}),
);

const categoryById = new Map(categories.map((category) => [category.id, category]));

function createProduct(photoNumber: number, [kind, shade, model]: (typeof productPhotos)[number]): Product {
	const [label, profile, material, sizes] = photoKinds[kind];
	const details = photoDepartments[profile];
	const color = photoColors[shade];
	const productIndex = photoNumber - 1;
	const id = 10_000 + photoNumber;
	const image = `${BASE_IMAGE}/product-${String(photoNumber).padStart(4, "0")}.jpg`;
	const name = `${model} ${color.name} ${label}`;
	const slug = `${slugify(name)}-${id}`;

	const seed = archivedProductSeeds[productIndex];
	const { groupIndex, localIndex, basePrice } = seed ?? { groupIndex: 0, localIndex: productIndex, basePrice: 40 };
	const listPrice = money(basePrice + (localIndex % 5) * 9 + groupIndex * 3);
	const onSale = (localIndex + groupIndex) % 7 === 0;
	const price = onSale ? money(listPrice * 0.8) : listPrice;
	const marginGroup = ((productIndex * 3 + groupIndex) % 5) + 1;
	// Keep the cost basis fixed between list and selling price when discounted.
	const regularMargin = (28 + (marginGroup - 1) * 8 + ((id + groupIndex) % 5) - 2) / 100;
	const estimatedUnitCost = money(listPrice * (1 - regularMargin));
	const profit = money(price - estimatedUnitCost);
	const marginPercent = money(profit / price * 100);
	const createdAt = productIndex < ARCHIVED_PRODUCT_COUNT
		? CREATED_AT - (ARCHIVED_PRODUCT_COUNT - productIndex) * DAY
		: CREATED_AT + (productIndex - ARCHIVED_PRODUCT_COUNT + 1) * DAY;

	const categoryIds: number[] = [];
	const primaryCategoryId = profile === "host" ? 401 : details.categoryId;
	categoryIds.push(profile === "gifts" && price < 50 ? 801 : primaryCategoryId);
	if (profile === "host" || ["ceramicVase", "metalVase", "glassVase", "candleHolder", "candleSet"].includes(kind)) {
		categoryIds.push(802);
	}
	const primaryCategory = categoryById.get(categoryIds[0])!;
	const department = primaryCategory.parentId ? categoryById.get(primaryCategory.parentId)!.name : primaryCategory.name;

	return {
		id,
		name,
		slug,
		description: `${name} by ${details.brand}, in ${material}. ${details.usage}`,
		price,
		list_price: listPrice,
		on_sale: onSale,
		image,
		url: `/product/${slug}`,
		categories: categoryIds,
		created_at: createdAt,
		brand: details.brand,
		color: { ...color, image },
		reviews_amount: 18 + ((localIndex * 17 + groupIndex * 13) % 183),
		reviews_avg: money(4 + ((localIndex + groupIndex) % 10) / 10),
		material,
		size_options: sizes ?? ("sizes" in details ? details.sizes : ["One size"]),
		collection: details.collection,
		season: ["Spring", "Summer", "Autumn", "Winter"][(localIndex + groupIndex) % 4],
		tags: [...details.tags, slugify(label).replaceAll("-", " "), color.converted_name.toLowerCase()],
		stock_status: localIndex % 11 === 0 ? "low_stock" : "in_stock",
		inventory: 4 + ((localIndex * 29 + groupIndex * 11) % 96),
		is_featured: (localIndex + groupIndex) % 4 === 0,
		is_new: localIndex < 3,
		department,
		sku: `AWS-${String(id).padStart(5, "0")}`,
		margin_group: marginGroup,
		profit,
		margin_percent: marginPercent,
	};
}

export const products: Product[] = Object.entries(productPhotos).map(([number, photo]) => createProduct(Number(number), photo));
export const legacyProductSlugs = new Map(archivedProductSeeds.map(({ legacyName }, index) => {
	const id = 10_001 + index;
	return [id, `${slugify(legacyName)}-${id}`] as const;
}));

export const blogPages: BlogPage[] = [
	{
		id: 9001,
		type: "blog",
		slug: "the-case-for-fewer-better-things",
		url: "/blog/the-case-for-fewer-better-things",
		title: "The case for fewer, better things",
		text: "A good object earns its place slowly. We look at the details that make everyday pieces easier to live with, from a handle that sits naturally in the hand to a fabric that gets better with wear. At Awesome Store, we choose products for the repeat moments: the first coffee, the last train, the open door. The goal is not more stuff. It is a collection that works harder and asks less of you.",
		image: `${BASE_IMAGE}/product-0081.jpg`,
		keywords: ["design", "everyday", "objects", "living"],
		date: "2026-08-28",
	},
	{
		id: 9002,
		type: "blog",
		slug: "a-lightweight-kit-for-the-long-weekend",
		url: "/blog/a-lightweight-kit-for-the-long-weekend",
		title: "A lightweight kit for the long weekend",
		text: "The best travel list is short enough to remember. Start with one reliable layer, one flexible pair of shoes, and a bag that keeps the small stuff visible. Add something for the weather, a notebook for the in-between moments, and leave a little room for whatever you find along the way. Our long-weekend edit is built around that simple rhythm.",
		image: `${BASE_IMAGE}/product-0061.jpg`,
		keywords: ["travel", "packing", "weekend", "outdoors"],
		date: "2026-08-12",
	},
	{
		id: 9003,
		type: "blog",
		slug: "small-rituals-for-a-clearer-desk",
		url: "/blog/small-rituals-for-a-clearer-desk",
		title: "Small rituals for a clearer desk",
		text: "A clear desk is less about discipline than about giving every useful thing a home. We asked a few makers and writers about the objects that help them start, stop, and return to focused work. The answers were modest: a good light, one open notebook, a tray for the loose pieces, and a daily habit of leaving the next step visible.",
		image: `${BASE_IMAGE}/product-0121.jpg`,
		keywords: ["desk", "work", "focus", "ritual"],
		date: "2026-07-26",
	},
];

export function getCategoryBySlug(slug: string) {
	return categories.find((category) => category.slug === slug);
}

export function getProductBySlug(slug: string) {
	return products.find((product) => product.slug === slug);
}

export function getBlogPageBySlug(slug: string) {
	return blogPages.find((page) => page.slug === slug);
}

export function getCategoryTreeIds(categoryId: number): number[] {
	const category = categories.find((candidate) => candidate.id === categoryId);
	if (!category) return [];
	return [category.id, ...category.subcategories.flatMap((childId) => getCategoryTreeIds(childId))];
}

export function productsForCategory(categoryId: number) {
	const ids = new Set(getCategoryTreeIds(categoryId));
	return products.filter((product) => product.categories.some((id) => ids.has(id)));
}

export const topLevelCategories = categories.filter((category) => !category.parentId);
export const featuredProducts = products.filter((product) => product.is_featured).slice(0, 8);
export const newProducts = products.filter((product) => product.is_new).slice(0, 8);
