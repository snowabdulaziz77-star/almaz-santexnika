let products=[
{id:1,name:"Zamonaviy oshxona krani",category:"Kranlar",price:285000,tag:"",image:"https://www.creavit.com.tr/media/zoweqwzi/lu1500.jpg"},
{id:2,name:"Dush komplekti — Classic",category:"Dush tizimlari",price:420000,tag:"",image:"https://www.aguacanada.com/cdn/shop/files/VIANCA_grande.jpg?v=1755185339"},
{id:3,name:"Oq rangli rakvina",category:"Rakvina",price:560000,tag:"",image:"https://image.made-in-china.com/2f0j00UJzVIDRdnyue/Bathroom-Sink-Ceramic-Wash-Basin-China-Manufacturer-Art-Basin-White-Sanitary-Ware.jpg"},
{id:4,name:"Suv quvuri to‘plami",category:"Quvurlar",price:95000,tag:"",image:"https://dandomanufacturing.com/storage/products/2026/05/k2DQcRHqvDjGBnfDDV5SmWTYKiUt.png"},
{id:5,name:"Vanna uchun kran",category:"Kranlar",price:375000,tag:"",image:"https://www.deltafaucet.com/dw/image/v2/BFJJ_PRD/on/demandware.static/-/Sites-delta-master-catalog/default/dw5fc5a5c2/images/large/19730LF-B1.png?sh=560&sm=fit&sw=560"},
{id:6,name:"Dush shlangi va aksessuar",category:"Aksessuarlar",price:78000,tag:"",image:"https://images.emero.de/products/for/568x568/fortis-brauseset-mit-armatur-handbrause-mit-1-strahlart-brausestange-brauseschlauch-chrom--for-8451100pc-50129ttpc-53162150pc-15505pc_0.jpg"},
{id:7,name:"Minimalist rakvina",category:"Rakvina",price:610000,tag:"",image:"https://images.rawpixel.com/image_social_landscape/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA4L3Jhd3BpeGVsb2ZmaWNlMTRfcGhvdG9fb2ZfYmF0aHJvb21fYmFzaW4zZF9yZWFsaXN0aWNfaXNvbGF0ZWRfb19iMTM2YzZmNC02NGI4LTQ5ZWItOTEwYS00YzgyZmRiYjQzM2VfMi5qcGc.jpg"},
{id:8,name:"Santexnika ulash moslamasi",category:"Aksessuarlar",price:45000,tag:"",image:"https://s.alicdn.com/@sc04/kf/H17aeaa77e79145d8a3e4e6d8efbe6c71K/PN20-PN25-Polypropylene-PPR-Pipe-Fittings-Elbow-Tee-Coupling-Socket-for-Hot-and-Cold-Water-Plumbing-System.jpg"},
{id:9,name:"Oshxona uchun ixcham kran",category:"Kranlar",price:315000,tag:"",image:"https://images.pexels.com/photos/36446634/pexels-photo-36446634.jpeg"},
{id:10,name:"Dush kallagi — zamonaviy",category:"Dush tizimlari",price:185000,tag:"",image:"https://webassets.silvan.dk/resources/Images/9844475_02_Large.jpg"},
{id:11,name:"Dush ustuni komplekti",category:"Dush tizimlari",price:520000,tag:"",image:"https://m.media-amazon.com/images/I/51udCegXKEL.jpg"},
{id:12,name:"Rakvina sifoni",category:"Sifonlar",price:68000,tag:"",image:"https://hamat.co.il/uploads/product_images/549-image.jpg"},
{id:13,name:"Rakvina uchun aralashtirgich",category:"Rakvina",price:245000,tag:"",image:"https://images.pexels.com/photos/30547730/pexels-photo-30547730.jpeg?cs=srgb&dl=pexels-magica-production-2148564841-30547730.jpg&fm=jpg"},
{id:14,name:"Suv quvuri ulash burchagi",category:"Quvurlar",price:25000,tag:"",image:"https://www.hailigd.com/upfile/pvc-drainage-pipe%20%281%29575.webp"},
{id:15,name:"Quvur uchun ulash muftasi",category:"Quvurlar",price:18000,tag:"",image:"https://image.made-in-china.com/202f0j00tUucHgZdhpqF/Factory-Price-PPR-PP-PVC-Pipe-and-Fittings-for-Water-Supply-Full-Size-20-160mm-High-Quality-PPR-Pipe-Fittings-PPR-Tube-Building-Material.webp"},
{id:16,name:"Santexnika montaj aksessuari",category:"Montaj materiallari",price:35000,tag:"",image:"https://www.slov-aqua.eu/user/categories/orig/tesniaci_material_a_spony.jpg"},
{id:17,name:"Dush uchun termostatli aralashtirgich",category:"Kranlar",price:465000,tag:"",image:"https://images.pexels.com/photos/36446634/pexels-photo-36446634.jpeg?cs=srgb&dl=pexels-navlakha-36446634.jpg&fm=jpg"},
{id:18,name:"Devorga o‘rnatiladigan vanna krani",category:"Kranlar",price:395000,tag:"",image:"https://images.pexels.com/photos/36446634/pexels-photo-36446634.jpeg"},
{id:19,name:"Sensorli qo‘l yuvish krani",category:"Kranlar",price:690000,tag:"",image:"https://www.deltafaucet.com/dw/image/v2/BFJJ_PRD/on/demandware.static/-/Sites-delta-master-catalog/default/dw5fc5a5c2/images/large/19730LF-B1.png?sh=560&sm=fit&sw=560"},
{id:20,name:"Ikki tutqichli oshxona krani",category:"Kranlar",price:220000,tag:"",image:"https://images.pexels.com/photos/36446634/pexels-photo-36446634.jpeg?cs=srgb&dl=pexels-navlakha-36446634.jpg&fm=jpg"},
{id:21,name:"Dush kabinasi uchun kran",category:"Kranlar",price:355000,tag:"",image:"https://images.emero.de/products/for/568x568/fortis-brauseset-mit-armatur-handbrause-mit-1-strahlart-brausestange-brauseschlauch-chrom--for-8451100pc-50129ttpc-53162150pc-15505pc_0.jpg"},
{id:22,name:"Qo‘l dushi",category:"Dush tizimlari",price:95000,tag:"",image:"https://images.signaturehardware.com/i/signaturehdwr/350735-Donovan-slide-bar-CP-Beauty10.jpg"},
{id:23,name:"Dush shlangi 1.5 metr",category:"Dush tizimlari",price:45000,tag:"",image:"https://webassets.silvan.dk/resources/Images/9844475_02_Large.jpg"},
{id:24,name:"Dush shtangasi",category:"Dush tizimlari",price:125000,tag:"",image:"https://images.signaturehardware.com/i/signaturehdwr/350735-Donovan-slide-bar-CP-Beauty10.jpg"},
{id:25,name:"Yuqori yomg‘ir dushi",category:"Dush tizimlari",price:285000,tag:"",image:"https://images.emero.de/products/for/568x568/fortis-brauseset-mit-armatur-handbrause-mit-1-strahlart-brausestange-brauseschlauch-chrom--for-8451100pc-50129ttpc-53162150pc-15505pc_0.jpg"},
{id:26,name:"Dush kabinasi komplekti",category:"Dush tizimlari",price:1250000,tag:"",image:"https://webassets.silvan.dk/resources/Images/9844475_02_Large.jpg"},
{id:27,name:"Oshxona uchun zanglamas po‘lat rakvina",category:"Rakvina",price:480000,tag:"",image:"https://media.bad.no/cdn/shop/products/intra-omnia-600-sf-kjokkenvask-intra-kjokkenvask-ah-6320004-34355693584583.jpg?quality=65&v=1654714240&width=1920"},
{id:28,name:"Rakvina ustuni",category:"Rakvina",price:275000,tag:"",image:"https://media.jtatkinson.co.uk/ik/pkas365_1"},
{id:29,name:"Rakvina uchun oyoq",category:"Rakvina",price:165000,tag:"",image:"https://image.made-in-china.com/2f0j00UJzVIDRdnyue/Bathroom-Sink-Ceramic-Wash-Basin-China-Manufacturer-Art-Basin-White-Sanitary-Ware.jpg"},
{id:30,name:"Rakvina kronshteyni",category:"Rakvina",price:55000,tag:"",image:"https://www.bathroom-house.co.uk/media/catalog/product/cache/1/image/1800x/040ec09b1e35df139433887a97daa66f/c/b/cbm313-nuie-hudson-reed-600mm-compact-ceramic-basin-bathroom-house-co-1_1.jpg"},
{id:31,name:"Rakvina chiqish qopqog‘i",category:"Rakvina",price:35000,tag:"",image:"https://images.rawpixel.com/image_social_landscape/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA4L3Jhd3BpeGVsb2ZmaWNlMTRfcGhvdG9fb2ZfYmF0aHJvb21fYmFzaW4zZF9yZWFsaXN0aWNfaXNvbGF0ZWRfb19iMTM2YzZmNC02NGI4LTQ5ZWItOTEwYS00YzgyZmRiYjQzM2VfMi5qcGc.jpg"},
{id:32,name:"Polga o‘rnatiladigan unitaz",category:"Unitazlar",price:950000,tag:"",image:"https://kehu02.grofrom.com/www.anyisanitaryware.com/3fbe2cab6c30ef02afd26698b976f709.jpg"},
{id:33,name:"Osma unitaz kosasi",category:"Unitazlar",price:1350000,tag:"",image:"https://image.made-in-china.com/202f0j00AmNWlbRsGdcT/Cambodia-Thai-Top-Sells-One-Piece-3L-6L-Flush-300mm-Single-Hole-Big-Pipe-Siphonic-Toilets-Bathroom-Ceramic-Toilet.webp"},
{id:34,name:"Unitaz bak komplekti",category:"Unitazlar",price:420000,tag:"",image:"https://cdn.awsli.com.br/2500x2500/2626/2626073/produto/22651805954875f77e7.jpg"},
{id:35,name:"Unitaz o‘rindig‘i",category:"Unitazlar",price:125000,tag:"",image:"https://images.pexels.com/photos/30547730/pexels-photo-30547730.jpeg?cs=srgb&dl=pexels-magica-production-2148564841-30547730.jpg&fm=jpg"},
{id:36,name:"Unitaz uchun armatura",category:"Unitazlar",price:145000,tag:"",image:"https://cdn.awsli.com.br/2500x2500/2626/2626073/produto/22651805954875f77e7.jpg"},
{id:37,name:"Akril vanna",category:"Vannalar",price:1850000,tag:"",image:"https://karbin.pl/userdata/public/gfx/138/Wanna-wolnostojaca-akrylowa-Karbin---Chrom-Przelew-170x75x58-K-SEP19.jpg"},
{id:38,name:"Vanna sifoni komplekti",category:"Vannalar",price:115000,tag:"",image:"https://static.tildacdn.com/tild3432-3237-4032-a437-393361626666/B40059.png"},
{id:39,name:"Vanna oyoqlari to‘plami",category:"Vannalar",price:95000,tag:"",image:"https://cdn.vseinstrumenti.ru/images/goods/santehnicheskoe-oborudovanie/sanfayans/15117502/1000x1000/173793334.jpg"},
{id:40,name:"Vanna uchun ekran",category:"Vannalar",price:380000,tag:"",image:"https://images.thdstatic.com/productImages/30170fa8-7e45-490c-ac39-b87122b4825b/svn/white-vanityfus-freestanding-tubs-vf-bf13121-64_600.jpg"},
{id:41,name:"PPR burchak 90°",category:"Fitinglar",price:8000,tag:"",image:"https://s.alicdn.com/@sc04/kf/H17aeaa77e79145d8a3e4e6d8efbe6c71K/PN20-PN25-Polypropylene-PPR-Pipe-Fittings-Elbow-Tee-Coupling-Socket-for-Hot-and-Cold-Water-Plumbing-System.jpg"},
{id:42,name:"PPR troynik",category:"Fitinglar",price:12000,tag:"",image:"https://s.alicdn.com/@sc04/kf/H17aeaa77e79145d8a3e4e6d8efbe6c71K/PN20-PN25-Polypropylene-PPR-Pipe-Fittings-Elbow-Tee-Coupling-Socket-for-Hot-and-Cold-Water-Plumbing-System.jpg"},
{id:43,name:"PPR mufta",category:"Fitinglar",price:7000,tag:"",image:"https://s.alicdn.com/@sc04/kf/H17aeaa77e79145d8a3e4e6d8efbe6c71K/PN20-PN25-Polypropylene-PPR-Pipe-Fittings-Elbow-Tee-Coupling-Socket-for-Hot-and-Cold-Water-Plumbing-System.jpg"},
{id:44,name:"PPR tashqi rezbali adapter",category:"Fitinglar",price:18000,tag:"",image:"https://s.alicdn.com/@sc04/kf/H17aeaa77e79145d8a3e4e6d8efbe6c71K/PN20-PN25-Polypropylene-PPR-Pipe-Fittings-Elbow-Tee-Coupling-Socket-for-Hot-and-Cold-Water-Plumbing-System.jpg"},
{id:45,name:"PPR ichki rezbali adapter",category:"Fitinglar",price:19000,tag:"",image:"https://s.alicdn.com/@sc04/kf/H17aeaa77e79145d8a3e4e6d8efbe6c71K/PN20-PN25-Polypropylene-PPR-Pipe-Fittings-Elbow-Tee-Coupling-Socket-for-Hot-and-Cold-Water-Plumbing-System.jpg"},
{id:46,name:"PPR kran",category:"Fitinglar",price:65000,tag:"",image:"https://s.alicdn.com/@sc04/kf/H17aeaa77e79145d8a3e4e6d8efbe6c71K/PN20-PN25-Polypropylene-PPR-Pipe-Fittings-Elbow-Tee-Coupling-Socket-for-Hot-and-Cold-Water-Plumbing-System.jpg"},
{id:47,name:"Metall-plastik quvur fittingi",category:"Fitinglar",price:22000,tag:"",image:"https://s.alicdn.com/@sc04/kf/H17aeaa77e79145d8a3e4e6d8efbe6c71K/PN20-PN25-Polypropylene-PPR-Pipe-Fittings-Elbow-Tee-Coupling-Socket-for-Hot-and-Cold-Water-Plumbing-System.jpg"},
{id:48,name:"Oshxona rakvinasi sifoni",category:"Sifonlar",price:58000,tag:"",image:"https://static.toom.de/produkte/bilder/10413574/10413574_01.png"},
{id:49,name:"Ikki kosali rakvina sifoni",category:"Sifonlar",price:85000,tag:"",image:"https://static.toom.de/produkte/bilder/10413574/10413574_01.png"},
{id:50,name:"Gofra sifon",category:"Sifonlar",price:32000,tag:"",image:"https://goods-photos.static1-sima-land.com/items/921974/0/1600.jpg?v=1734066151"},
{id:51,name:"Dush trap drenaj",category:"Sifonlar",price:175000,tag:"",image:"https://media.adeo.com/mkp/de9288fb953ed645e552e5f2c40744d5/media.jpeg?fit=bounds&format=jpg&height=650&quality=80&width=650"},
{id:52,name:"Suv bosimini oshiruvchi nasos",category:"Nasoslar",price:780000,tag:"",image:"https://www.rhinojamaica.com/wp-content/uploads/2022/09/CAM50N-00-110-230-50-hydromatic.jpg"},
{id:53,name:"Suv uchun sirkulyatsion nasos",category:"Nasoslar",price:620000,tag:"",image:"https://image.made-in-china.com/2f0j00gvliTmrnEzoF/Water-Pressure-Boosting-Cpm-180-1-5HP-Centrifugal-Water-Supply-Pump.jpg"},
{id:54,name:"Drenaj nasosi",category:"Nasoslar",price:950000,tag:"",image:"https://www.cer.com.ar/web/image/product.template/25148/image_1024?unique=2be2e8e"},
{id:55,name:"Ichimlik suvi filtri",category:"Filtrlar",price:450000,tag:"",image:"https://pictures.aqva.fi/0/1/original/6499.webp"},
{id:56,name:"Mexanik suv filtri",category:"Filtrlar",price:125000,tag:"",image:"https://waterfilter.com.au/cdn/shop/products/TM-310122-1048-min_1500x.png?v=1695901964"},
{id:57,name:"Filtr kartriji",category:"Filtrlar",price:65000,tag:"",image:"https://pictures.aqva.fi/0/1/original/6499.webp"},
{id:58,name:"Radiator krani",category:"Isitish",price:85000,tag:"",image:"https://feniks-trade.ru/image/cache/catalog/klapan/4/radiatornyj-klapan-ventil-ruchnoj-regulirovki-varmega-vm10101-1-2-vr-nr-pryamoj-296046723-1000x1000.jpg"},
{id:59,name:"Radiator ulash komplekti",category:"Isitish",price:145000,tag:"",image:"https://cdn.27.ua/sc--media--prod/default/32/aa/c0/32aac0b2-3463-44d1-a0b1-c9b78f627844.jpg"},
{id:60,name:"Pol isitish kollektor bloki",category:"Isitish",price:1250000,tag:"",image:"https://cdn.manomano.com/images/images_products/38212111/P/159118194_1.jpg"},
{id:61,name:"PPR quvur 20 mm",category:"Quvurlar",price:18000,tag:"",image:"https://dandomanufacturing.com/storage/products/2026/05/k2DQcRHqvDjGBnfDDV5SmWTYKiUt.png"},
{id:62,name:"PPR quvur 25 mm",category:"Quvurlar",price:26000,tag:"",image:"https://www.hailigd.com/upfile/pvc-drainage-pipe%20%281%29575.webp"},
{id:63,name:"Kanalizatsiya quvuri 50 mm",category:"Quvurlar",price:42000,tag:"",image:"https://image.made-in-china.com/202f0j00tUucHgZdhpqF/Factory-Price-PPR-PP-PVC-Pipe-and-Fittings-for-Water-Supply-Full-Size-20-160mm-High-Quality-PPR-Pipe-Fittings-PPR-Tube-Building-Material.webp"},
{id:64,name:"Kanalizatsiya quvuri 110 mm",category:"Quvurlar",price:78000,tag:"",image:"https://dandomanufacturing.com/storage/products/2026/05/k2DQcRHqvDjGBnfDDV5SmWTYKiUt.png"},
{id:65,name:"Metall-plastik quvur",category:"Quvurlar",price:35000,tag:"",image:"https://www.hailigd.com/upfile/pvc-drainage-pipe%20%281%29575.webp"},
{id:66,name:"FUM lenta",category:"Montaj materiallari",price:12000,tag:"",image:"https://www.slov-aqua.eu/user/categories/orig/tesniaci_material_a_spony.jpg"},
{id:67,name:"Santexnika germetigi",category:"Montaj materiallari",price:45000,tag:"",image:"https://www.slov-aqua.eu/user/categories/orig/tesniaci_material_a_spony.jpg"},
{id:68,name:"Quvur izolyatsiyasi",category:"Montaj materiallari",price:22000,tag:"",image:"https://www.slov-aqua.eu/user/categories/orig/tesniaci_material_a_spony.jpg"},
{id:69,name:"Quvur uchun xomut",category:"Montaj materiallari",price:9000,tag:"",image:"https://www.slov-aqua.eu/user/categories/orig/tesniaci_material_a_spony.jpg"},
{id:70,name:"Rezina prokladkalar to‘plami",category:"Montaj materiallari",price:18000,tag:"",image:"https://www.slov-aqua.eu/user/categories/orig/tesniaci_material_a_spony.jpg"},
{id:71,name:"Sovun idishi",category:"Aksessuarlar",price:55000,tag:"",image:"https://img.reuter.com/products/hg/1400x1400/hg-41749000-41770000-41745000_0.jpg"},
{id:72,name:"Sochiq ilgichi",category:"Aksessuarlar",price:65000,tag:"",image:"https://dikalan.ru/image/cache/catalog/%E6%9D%82%E7%89%A9-700x700.jpg"},
{id:73,name:"Hojatxona qog‘ozi ushlagichi",category:"Aksessuarlar",price:58000,tag:"",image:"https://img.reuter.com/products/hg/1400x1400/hg-41749000-41770000-41745000_0.jpg"},
{id:74,name:"Hammom javonchasi",category:"Aksessuarlar",price:95000,tag:"",image:"https://dikalan.ru/image/cache/catalog/%E6%9D%82%E7%89%A9-700x700.jpg"},
{id:75,name:"Rakvina aralashtirgich aeratori",category:"Aksessuarlar",price:22000,tag:"",image:"https://img.reuter.com/products/hg/1400x1400/hg-41749000-41770000-41745000_0.jpg"},
{id:76,name:"Suv hisoblagich",category:"Aksessuarlar",price:165000,tag:"",image:"https://www.measureman.com/cdn/shop/files/2_580x.jpg?v=1713950882"},
{id:77,name:"Sharli kran",category:"Aksessuarlar",price:55000,tag:"",image:"https://bizweb.dktcdn.net/thumb/grande/100/430/221/products/mbv.jpg?v=1636166652557"}
];
function readSaved(key,fallback){try{const value=JSON.parse(localStorage.getItem(key));return value??fallback}catch{return fallback}}
const savedCart=readSaved("almasantexnika_cart",[]);
const savedFavorites=readSaved("almasantexnika_favorites",[]);
const state={category:"Barchasi",search:"",sort:"featured",priceRange:"all",favoritesOnly:false,cart:Array.isArray(savedCart)?savedCart.map(x=>{const p=products.find(p=>p.id===x.id);return p?{...p,qty:Math.max(1,Number(x.qty)||1)}:null}).filter(Boolean):[],favorites:new Set(Array.isArray(savedFavorites)?savedFavorites:[]),compare:new Set()};
function persistState(){try{localStorage.setItem("almasantexnika_cart",JSON.stringify(state.cart.map(({id,qty})=>({id,qty}))));localStorage.setItem("almasantexnika_favorites",JSON.stringify([...state.favorites]))}catch{}}
const $=s=>document.querySelector(s);
const money=n=>n==null?"Narxni aniqlash":new Intl.NumberFormat("uz-UZ").format(n)+" so‘m";
function renderProducts(){
 let list=products.filter(p=>(state.category==="Barchasi"||p.category===state.category)&&(!state.favoritesOnly||state.favorites.has(p.id))&&(state.priceRange==="all"||(p.price==null||(state.priceRange==="500001"?p.price>500000:p.price<=Number(state.priceRange))))&&(p.name+" "+p.category+" "+(p.tag||"")+" "+(p.code||"")+" "+(p.size||"")).toLowerCase().includes(state.search.toLowerCase()));
 if(state.sort==="low")list.sort((a,b)=>(a.price??Infinity)-(b.price??Infinity));
 if(state.sort==="high")list.sort((a,b)=>(b.price??-1)-(a.price??-1));
 if(state.sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name,"uz"));
 $("#resultCount").textContent=list.length+" ta mahsulot topildi";
 const hasFilters=state.category!=="Barchasi"||state.search.trim()!==""||state.sort!=="featured"||state.priceRange!=="all"||state.favoritesOnly;
 $("#resetCatalog").hidden=!hasFilters;
 $("#clearSearch").hidden=!state.search;
 $("#productGrid").innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image-wrap"><img class="product-image" data-product-image="${p.id}" src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.source==="WaterPRO"?"WaterPRO katalogi":(p.tag||p.category)}</span><button class="favorite-btn ${state.favorites.has(p.id)?"active":""}" data-favorite="${p.id}" aria-label="Sevimlilarga qo‘shish">${state.favorites.has(p.id)?"♥":"♡"}</button></div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><div class="product-bottom"><div class="product-price">${money(p.price)}<small>${p.source==="WaterPRO"?"Narx va mavjudlik tekshirilmoqda":"Namuna narx"}</small></div>${p.source==="WaterPRO"?`<button class="add-btn" data-inquire="${p.id}" aria-label="Narxni so‘rash">↗</button>`:`<button class="add-btn" data-add="${p.id}" aria-label="Savatga qo‘shish">+</button>`}</div><button class="product-details-btn" data-details="${p.id}" type="button">Mahsulot haqida batafsil</button><button class="compare-btn ${state.compare.has(p.id)?"active":""}" data-compare="${p.id}" type="button" aria-pressed="${state.compare.has(p.id)}">${state.compare.has(p.id)?"✓ Taqqoslashda":"⇄ Taqqoslash"}</button></div></article>`).join(""):'<div class="empty-results"><strong>Hozircha mahsulot topilmadi</strong><p>Qidiruv so‘zini o‘zgartiring yoki filtrlarni tozalab, barcha mahsulotlarni ko‘ring.</p><button class="btn btn-primary" type="button" data-reset-catalog>Filtrlarni tozalash <span>↻</span></button></div>';
 renderCompareBar();
 persistState();
}
function renderCompareBar(){
 let bar=$("#compareBar");
 if(!bar)return;
 const chosen=[...state.compare].map(id=>products.find(p=>p.id===id)).filter(Boolean);
 bar.classList.toggle("visible",chosen.length>0);
 $("#compareCount").textContent=chosen.length+" / 3";
 $("#compareNames").textContent=chosen.length?chosen.map(p=>p.name).join(" · "):"Taqqoslash uchun mahsulot tanlang";
 $("#compareOpen").disabled=chosen.length<2;
}
function showComparison(){
 const chosen=[...state.compare].map(id=>products.find(p=>p.id===id)).filter(Boolean);
 if(chosen.length<2)return;
 $("#productModalContent").innerHTML=`<button class="close-drawer product-modal-close" id="closeProductModal" aria-label="Yopish">×</button><div class="comparison-content"><span class="eyebrow dark">MAHSULOTLAR TAQQOSLANISHI</span><h2>Tanlovingizni solishtiring</h2><div class="comparison-table" style="--compare-columns:${chosen.length}"><div class="comparison-label">Mahsulot</div>${chosen.map(p=>`<div class="comparison-product"><img data-product-image="${p.id}" src="${p.image}" alt="${p.name}"><strong>${p.name}</strong></div>`).join("")}<div class="comparison-label">Kategoriya</div>${chosen.map(p=>`<div>${p.category}</div>`).join("")}<div class="comparison-label">Namuna narx</div>${chosen.map(p=>`<div class="comparison-price">${money(p.price)}</div>`).join("")}</div><p class="comparison-disclaimer">Narxlar namuna sifatida ko‘rsatilgan. Haqiqiy narx va mavjudlikni do‘kon bilan aniqlashtiring.</p></div>`;
 $("#productModal").classList.add("show");
 $("#closeProductModal").addEventListener("click",closeProduct);
}
function renderCart(){
 const count=state.cart.reduce((s,x)=>s+x.qty,0),total=state.cart.reduce((s,x)=>s+x.qty*x.price,0);
 $("#cartCount").textContent=count;$("#cartTotal").textContent=money(total);
 $("#cartItems").innerHTML=state.cart.map(x=>`<div class="cart-row"><img data-product-image="${x.id}" src="${x.image}" alt=""><div><strong>${x.name}</strong><small>${money(x.price)}</small><div class="qty-control"><button data-qty="-1" data-id="${x.id}">−</button><span>${x.qty}</span><button data-qty="1" data-id="${x.id}">+</button></div></div><span class="line-price">${money(x.price*x.qty)}</span></div>`).join("");
 $("#cartEmpty").style.display=count?"none":"flex";$("#cartSummary").style.display=count?"block":"none";
 persistState();
}
function showProduct(p){
 if(!p)return;
 if(p.source==="WaterPRO"){
  const sourcePrice=p.sourcePrice?String(p.sourcePrice)+" (valyutasi aniqlashtirilmagan)":"Katalogda ko‘rsatilmagan";
  const message=encodeURIComponent("Assalomu alaykum! WaterPRO mahsuloti bo‘yicha ma’lumot kerak. Kod: "+p.code+"; "+p.name+"; o‘lcham: "+(p.size||"ko‘rsatilmagan"));
  $( "#productModalContent").innerHTML=`<button class="close-drawer product-modal-close" id="closeProductModal" aria-label="Yopish">×</button><img class="product-modal-image" src="${p.image}" alt="WaterPRO katalog rasmi"><div class="product-modal-copy"><span class="product-category">${p.category}</span><h2>${p.name}</h2><p>Bu mahsulot WaterPRO yetkazib beruvchi katalogidan olindi. ALMAZ do‘konida mavjudligi, yakuniy narxi va rasmi hali tasdiqlanmagan.</p><div class="product-modal-price">Narxni aniqlashtiring <small>Yetkazib beruvchi katalogidagi narx: ${sourcePrice}</small></div><div class="product-specs"><div><span>Mahsulot kodi</span><b>${p.code}</b></div><div><span>O‘lcham</span><b>${p.size||"Ko‘rsatilmagan"}</b></div><div><span>Qadoq / miqdor</span><b>${p.package||"Ko‘rsatilmagan"}</b></div><div><span>O‘lchov birligi</span><b>${p.unit||"Aniqlashtiriladi"}</b></div><div><span>Manba sahifa</span><b>${p.sourcePage||"—"}</b></div><div><span>Do‘kondagi qoldiq</span><b>Hali tekshirilmagan</b></div></div><div class="product-modal-actions"><a class="btn btn-primary" href="https://t.me/DoniyorAhmedov?text=${message}" target="_blank" rel="noopener">Telegram orqali so‘rash <span>↗</span></a></div></div>`;
  $( "#productModal").classList.add("show");
  $( "#closeProductModal").addEventListener("click",closeProduct);
  return;
 }
 $( "#productModalContent").innerHTML=`<button class="close-drawer product-modal-close" id="closeProductModal" aria-label="Yopish">×</button><img class="product-modal-image" data-product-image="${p.id}" src="${p.image}" alt="${p.name}"><div class="product-modal-copy"><span class="product-category">${p.category}</span><h2>${p.name}</h2><p>Ushbu mahsulot bo‘yicha batafsil ma’lumot, mavjudligi va yakuniy narxni do‘konimiz bilan buyurtmani tasdiqlash vaqtida aniqlashtiring.</p><div class="product-modal-price">${money(p.price)} <small>Namuna narx</small></div><div class="product-specs"><div><span>Kategoriya</span><b>${p.category}</b></div><div><span>Material</span><b>Do‘kondan aniqlashtiring</b></div><div><span>O‘lcham va rang</span><b>Do‘kondan aniqlashtiring</b></div><div><span>Komplekt va kafolat</span><b>Do‘kondan aniqlashtiring</b></div></div><div class="product-modal-actions"><button class="btn btn-primary" id="detailAdd" data-id="${p.id}">Savatga qo‘shish <span>＋</span></button><button class="btn" id="detailFavorite" data-id="${p.id}" style="background:#edf5fa;color:#173958">♡ Sevimlilarga</button></div></div>`;
 $( "#productModal").classList.add("show");
 $( "#closeProductModal").addEventListener("click",closeProduct);
 $( "#detailAdd").addEventListener("click",()=>{const found=state.cart.find(x=>x.id===p.id);found?found.qty++:state.cart.push({...p,qty:1});renderCart();closeProduct();toast("Mahsulot savatga qo‘shildi")});
 $( "#detailFavorite").addEventListener("click",()=>{state.favorites.has(p.id)?state.favorites.delete(p.id):state.favorites.add(p.id);renderProducts();closeProduct();toast("Sevimlilar ro‘yxati yangilandi")});
}
function closeProduct(){$("#productModal").classList.remove("show")}
$("#productModal").addEventListener("click",e=>{if(e.target===$("#productModal"))closeProduct()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeProduct();closeCheckout();closeCart()}});
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2300)}
function openCart(){ $("#cartDrawer").classList.add("open");$("#drawerBackdrop").classList.add("show");$("#cartDrawer").setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeCart(){ $("#cartDrawer").classList.remove("open");$("#drawerBackdrop").classList.remove("show");$("#cartDrawer").setAttribute("aria-hidden","true");document.body.style.overflow=""}
$("#productGrid").addEventListener("click",e=>{
 if(e.target.closest("[data-reset-catalog]")){state.category="Barchasi";state.search="";state.sort="featured";state.priceRange="all";state.favoritesOnly=false;$("#searchInput").value="";$("#sortSelect").value="featured";$("#priceFilter").value="all";document.querySelectorAll(".category-chip").forEach(x=>x.classList.toggle("active",x.dataset.category==="Barchasi"));$("#favoritesFilter").classList.remove("active");renderProducts();return;}
 const add=e.target.closest("[data-add]"),inquire=e.target.closest("[data-inquire]"),fav=e.target.closest("[data-favorite]"),details=e.target.closest("[data-details]"),compare=e.target.closest("[data-compare]");
 if(inquire){const p=products.find(x=>x.id===Number(inquire.dataset.inquire));if(p){const message=encodeURIComponent("Assalomu alaykum! WaterPRO mahsuloti bo‘yicha ma’lumot kerak. Kod: "+p.code+"; "+p.name+"; o‘lcham: "+(p.size||"ko‘rsatilmagan"));window.open("https://t.me/DoniyorAhmedov?text="+message,"_blank","noopener");}}
 if(add){const p=products.find(x=>x.id===Number(add.dataset.add));const found=state.cart.find(x=>x.id===p.id);found?found.qty++:state.cart.push({...p,qty:1});renderCart();toast("Mahsulot savatga qo‘shildi")}
 if(fav){const id=Number(fav.dataset.favorite);state.favorites.has(id)?state.favorites.delete(id):state.favorites.add(id);renderProducts();toast("Sevimlilar ro‘yxati yangilandi")}
 if(details){const p=products.find(x=>x.id===Number(details.dataset.details));showProduct(p)}
 if(compare){const id=Number(compare.dataset.compare);if(state.compare.has(id)){state.compare.delete(id)}else if(state.compare.size>=3){toast("Bir vaqtning o‘zida 3 tagacha mahsulotni solishtirish mumkin.");return}else{state.compare.add(id)}renderProducts();toast(state.compare.has(id)?"Taqqoslash ro‘yxatiga qo‘shildi":"Taqqoslashdan olib tashlandi")}
});
$("#cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(!b)return;const item=state.cart.find(x=>x.id===Number(b.dataset.id));item.qty+=Number(b.dataset.qty);if(item.qty<=0)state.cart=state.cart.filter(x=>x.id!==item.id);renderCart()});
document.addEventListener("click",e=>{const jump=e.target.closest("[data-jump-category]");if(jump){const category=jump.dataset.jumpCategory;state.category=category;state.favoritesOnly=false;document.querySelectorAll(".category-chip").forEach(x=>x.classList.toggle("active",x.dataset.category===category));$("#favoritesFilter").classList.remove("active");renderProducts();$("#catalog").scrollIntoView({behavior:"smooth"});return;}});
$("#categoryList").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;state.category=b.dataset.category;state.favoritesOnly=false;document.querySelectorAll(".category-chip").forEach(x=>x.classList.toggle("active",x===b));$("#favoritesFilter").classList.remove("active");renderProducts()});
$("#favoritesFilter").addEventListener("click",()=>{state.favoritesOnly=!state.favoritesOnly;state.category="Barchasi";document.querySelectorAll(".category-chip[data-category]").forEach(x=>x.classList.toggle("active",x.dataset.category==="Barchasi"&&!state.favoritesOnly));$("#favoritesFilter").classList.toggle("active",state.favoritesOnly);renderProducts()});
$("#searchInput").addEventListener("input",e=>{state.search=e.target.value;renderProducts()});
$("#clearSearch").addEventListener("click",()=>{$("#searchInput").value="";state.search="";renderProducts();$("#searchInput").focus()});
function resetCatalog(){
 state.category="Barchasi";state.search="";state.sort="featured";state.priceRange="all";state.favoritesOnly=false;
 $("#searchInput").value="";$("#sortSelect").value="featured";$("#priceFilter").value="all";
 document.querySelectorAll(".category-chip[data-category]").forEach(x=>x.classList.toggle("active",x.dataset.category==="Barchasi"));
 $("#favoritesFilter").classList.remove("active");renderProducts();
}
$("#resetCatalog").addEventListener("click",resetCatalog);
$("#sortSelect").addEventListener("change",e=>{state.sort=e.target.value;renderProducts()});
$("#priceFilter").addEventListener("change",e=>{state.priceRange=e.target.value;renderProducts()});
$("#openCart").addEventListener("click",openCart);$("#closeCart").addEventListener("click",closeCart);$("#drawerBackdrop").addEventListener("click",closeCart);
$("#searchFocus").addEventListener("click",()=>{$("#searchInput").focus();$("#catalog").scrollIntoView({behavior:"smooth"})});
$("#mobileMenu").addEventListener("click",()=>{const nav=$(".main-nav");const open=nav.classList.toggle("open");$("#mobileMenu").setAttribute("aria-expanded",String(open));$("#mobileMenu").setAttribute("aria-label",open?"Menyuni yopish":"Menyuni ochish");});
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>{$(".main-nav").classList.remove("open");$("#mobileMenu").setAttribute("aria-expanded","false");$("#mobileMenu").setAttribute("aria-label","Menyuni ochish")}));
$("#checkoutButton").addEventListener("click",()=>{if(!state.cart.length)return;$("#checkoutModal").classList.add("show")});
function closeCheckout(){$("#checkoutModal").classList.remove("show")}
$("#closeCheckout").addEventListener("click",closeCheckout);
$("#checkoutModal").addEventListener("click",e=>{if(e.target===$("#checkoutModal"))closeCheckout()});
// Worker deploy qilingach, shu manzilga uning HTTPS URL manzilini kiriting.
const ORDER_API_URL = "https://misty-wood-8a41.deutschpower.workers.dev";
$("#checkoutForm").addEventListener("submit",async e=>{
 e.preventDefault();
 if(!ORDER_API_URL){toast("Buyurtma serveri hali ulanmagan. Hozircha demo rejim.");return;}
 if(!state.cart.length)return;
 const form=e.currentTarget;
 const submit=form.querySelector('button[type="submit"]');
 const original=submit.innerHTML;
 const data=Object.fromEntries(new FormData(form).entries());
 const digits=String(data.phone||"").replace(/\D/g,"");
 if(String(data.name||"").trim().length<2||digits.length<9){toast("Ism yoki telefon raqamini tekshiring.");return;}
 submit.disabled=true;submit.textContent="Yuborilmoqda…";
 try{
  const response=await fetch(ORDER_API_URL,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
   customerName:String(data.name).trim(),phone:String(data.phone).trim(),address:String(data.address||"").trim(),note:String(data.note||"").trim(),
   items:state.cart.map(item=>({id:item.id,quantity:item.qty}))
  })});
  const result=await response.json().catch(()=>({}));
  if(!response.ok||!result.ok)throw new Error(result.error||"Buyurtma yuborilmadi.");
  state.cart=[];renderCart();closeCheckout();closeCart();form.reset();
  toast("Buyurtma "+result.orderId+" qabul qilindi!");
 }catch(error){toast(error.message||"Ulanishda xatolik. Qayta urinib ko‘ring.");}
 finally{submit.disabled=false;submit.innerHTML=original;}
});
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#catalog").scrollIntoView({behavior:"smooth"});setTimeout(()=>$("#searchInput").focus(),250);}});
const backToTop=$("#backToTop");
window.addEventListener("scroll",()=>backToTop.classList.toggle("visible",window.scrollY>500),{passive:true});
backToTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
$("#compareOpen").addEventListener("click",showComparison);
$("#compareClear").addEventListener("click",()=>{state.compare.clear();renderProducts()});
$("#year").textContent=new Date().getFullYear();
renderProducts();renderCart();
// Asosiy rasm ochilmasa, shu mahsulot kategoriyasiga mos zaxira rasmni yuklaymiz.
const categoryImageFallback={
 "Kranlar":"https://images.pexels.com/photos/36446634/pexels-photo-36446634.jpeg",
 "Dush tizimlari":"https://www.aguacanada.com/cdn/shop/files/VIANCA_grande.jpg?v=1755185339",
 "Rakvina":"https://image.made-in-china.com/2f0j00UJzVIDRdnyue/Bathroom-Sink-Ceramic-Wash-Basin-China-Manufacturer-Art-Basin-White-Sanitary-Ware.jpg",
 "Unitazlar":"https://kehu02.grofrom.com/www.anyisanitaryware.com/3fbe2cab6c30ef02afd26698b976f709.jpg",
 "Vannalar":"https://images.thdstatic.com/productImages/30170fa8-7e45-490c-ac39-b87122b4825b/svn/white-vanityfus-freestanding-tubs-vf-bf13121-64_600.jpg",
 "Quvurlar":"https://www.hailigd.com/upfile/pvc-drainage-pipe%20%281%29575.webp",
 "Fitinglar":"https://s.alicdn.com/@sc04/kf/H17aeaa77e79145d8a3e4e6d8efbe6c71K/PN20-PN25-Polypropylene-PPR-Pipe-Fittings-Elbow-Tee-Coupling-Socket-for-Hot-and-Cold-Water-Plumbing-System.jpg",
 "Sifonlar":"https://static.tildacdn.com/tild3432-3237-4032-a437-393361626666/B40059.png",
 "Nasoslar":"https://www.rhinojamaica.com/wp-content/uploads/2022/09/CAM50N-00-110-230-50-hydromatic.jpg",
 "Filtrlar":"https://waterfilter.com.au/cdn/shop/products/TM-310122-1048-min_1500x.png?v=1695901964",
 "Isitish":"https://cdn.manomano.com/images/images_products/38212111/P/159118194_1.jpg",
 "Montaj materiallari":"https://www.slov-aqua.eu/user/categories/orig/tesniaci_material_a_spony.jpg",
 "Aksessuarlar":"https://img.reuter.com/products/hg/1400x1400/hg-41749000-41770000-41745000_0.jpg"
};
document.addEventListener("error",e=>{
 const img=e.target;
 if(!(img instanceof HTMLImageElement))return;
 if(img.dataset.productImage&&!img.dataset.fallbackTried){
   const product=products.find(p=>p.id===Number(img.dataset.productImage));
   const fallback=product&&categoryImageFallback[product.category];
   img.dataset.fallbackTried="1";
   if(fallback&&img.src!==fallback){img.src=fallback;return;}
 }
 if(img.closest(".product-image-wrap,.cart-row,.product-modal,.comparison-product,.collection-card,.story-visual")){
   img.style.display="none";
   img.parentElement?.classList.add("image-fallback");
 }
},true);

// WaterPRO yetkazib beruvchi katalogi: narx va ombor qoldig‘i tasdiqlanmaguncha savatga sotuv narxi sifatida kiritilmaydi.
(async function loadWaterProCatalog(){
 try{
  const response=await fetch("data/waterpro-catalog.json");
  if(!response.ok)throw new Error("Katalog fayli yuklanmadi");
  const rows=await response.json();
  const known=new Set(products.map(p=>String(p.code||"")));
  const incoming=rows.filter(x=>x.code&&!known.has(String(x.code))).map(x=>({...x,tag:"WaterPRO",price:null,stock:null}));
  products=[...products,...incoming];
  const categories=[...new Set(incoming.map(p=>p.category))];
  const favorites=$("#favoritesFilter");
  categories.forEach(category=>{if(!document.querySelector('[data-category="'+CSS.escape(category)+'"]')){const button=document.createElement("button");button.className="category-chip";button.dataset.category=category;button.textContent=category;$("#categoryList").insertBefore(button,favorites);}});
  renderProducts();
  const note=document.querySelector(".demo-note");
  if(note)note.textContent="WaterPRO katalogi qo‘shildi. Yetkazib beruvchi narxlari, rasmlar va do‘kondagi qoldiq tasdiqlanmaguncha vaqtinchalik ma’lumot hisoblanadi.";
 }catch(error){console.warn("WaterPRO katalogi:",error);}
})();
