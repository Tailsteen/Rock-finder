rock.js// rock.js



export const rocks = [

  //  Igneous Rocks — Formed from cooled magma or lava.

    {
      name: "Granite",
      type: "Igneous",
      hardness: "hard",
      weight: "heavy",
      luster: "dull to slightly glassy",
      color: ["gray", "pink", "white", "black"],
      texture: ["coarse-grained", "granular"],
      features: ["visible crystals of quartz, feldspar, and mica"],
      description: "Granite is a coarse-grained intrusive igneous rock composed mainly of quartz, feldspar, and mica. It forms from the slow cooling of magma deep underground and is commonly used in countertops, monuments, and building materials.",
      imageUrls: ["images/granite1.jpg"]
    },
    {
      name: "Basalt",
      type: "Igneous",
      hardness: "hard",
      weight: "heavy",
      luster: "dull",
      color: ["dark gray", "black"],
      texture: ["fine-grained"],
      features: ["may contain vesicles from gas bubbles"],
      description: "Basalt is a dark, fine-grained extrusive igneous rock that forms from the rapid cooling of low-silica lava at the Earth's surface. It is the most common volcanic rock, covering much of the ocean floor and continental crust.",
      imageUrls: ["images/basalt1.jpg"]
    },
    {
      name: "Obsidian",
      type: "Igneous",
      hardness: "hard",
      weight: "medium",
      luster: "glassy",
      color: ["black", "dark brown", "green", "red"],
      texture: ["glassy", "smooth"],
      features: ["conchoidal fracture", "sharp edges"],
      description: "Obsidian is a natural volcanic glass formed when felsic lava cools so rapidly that crystals do not have time to form. It has a smooth, glassy texture and fractures into extremely sharp edges.",
      imageUrls: ["images/obsidian1.jpg"]
    },
    {
      name: "Pumice",
      type: "Igneous",
      hardness: "soft",
      weight: "light",
      luster: "dull",
      color: ["light gray", "white", "tan"],
      texture: ["porous", "rough"],
      features: ["vesicular texture", "can float on water"],
      description: "Pumice is a highly vesicular volcanic rock formed from gas-rich lava that cools rapidly, trapping bubbles. It is lightweight enough to float and is used as an abrasive in cleaning and beauty products.",
      imageUrls: ["images/pumice1.jpg"]
    },
    {
      name: "Andesite",
      type: "Igneous",
      hardness: "hard",
      weight: "medium",
      luster: "dull",
      color: ["gray", "greenish-gray"],
      texture: ["fine-grained", "porphyritic"],
      features: ["may contain visible crystals of plagioclase"],
      description: "Andesite is a fine-grained volcanic rock intermediate in composition between basalt and rhyolite. It commonly forms in volcanic mountain chains above subduction zones, such as the Andes Mountains.",
      imageUrls: ["images/andesite1.jpg"]
    },
    {
      name: "Diorite",
      type: "Igneous",
      hardness: "hard",
      weight: "heavy",
      luster: "dull to slightly reflective",
      color: ["black", "white", "gray"],
      texture: ["coarse-grained"],
      features: ["'salt and pepper' appearance from light and dark minerals"],
      description: "Diorite is an intrusive igneous rock with a balanced mix of light and dark minerals, mainly plagioclase feldspar and amphibole. It forms deep underground and has a characteristic 'salt-and-pepper' look.",
      imageUrls: ["images/diorite1.jpg"]
    },
    {
      name: "Gabbro",
      type: "Igneous",
      hardness: "hard",
      weight: "heavy",
      luster: "dull",
      color: ["dark gray", "black", "greenish-black"],
      texture: ["coarse-grained"],
      features: ["visible crystals of pyroxene and plagioclase"],
      description: "Gabbro is a coarse-grained mafic intrusive rock chemically equivalent to basalt. It forms when magma cools slowly beneath the surface and is commonly found in oceanic crust.",
      imageUrls: ["images/gabbro1.jpeg"]
    },
    {
      name: "Rhyolite",
      type: "Igneous",
      hardness: "hard",
      weight: "medium",
      luster: "dull to slightly glassy",
      color: ["light gray", "pink", "lavender"],
      texture: ["fine-grained", "porphyritic"],
      features: ["similar composition to granite", "may show flow banding"],
      description: "Rhyolite is a fine-grained extrusive rock chemically similar to granite, formed from high-silica lava that cools quickly at the surface. It is often light-colored and may contain visible quartz or feldspar crystals.",
      imageUrls: ["images/rhyolite1.jpeg"]
    },
    {
      name: "Scoria",
      type: "Igneous",
      hardness: "hard",
      weight: "light",
      luster: "dull",
      color: ["red", "black", "dark brown"],
      texture: ["porous", "rough"],
      features: ["vesicular texture", "gas bubble holes"],
      description: "Scoria is a dark, vesicular volcanic rock formed from basaltic lava ejected during explosive eruptions. It has numerous gas cavities and is commonly used in landscaping and as a lightweight aggregate.",
      imageUrls: ["images/scoria1.jpeg"]
    },
    {
      name: "Pegmatite",
      type: "Igneous",
      hardness: "hard",
      weight: "heavy",
      luster: "dull to glassy",
      color: ["pink", "white", "gray"],
      texture: ["very coarse-grained"],
      features: ["large visible crystals", "often contains gemstones"],
      description: "Pegmatite is an extremely coarse-grained intrusive igneous rock that forms during the final stages of magma crystallization. It often contains large crystals of quartz, feldspar, and mica, and can host gemstones like tourmaline or beryl.",
      imageUrls: ["images/pegmatite1.webp"]
    },
  


















    //  Sedimentary Rocks — Formed from layers of sediment compacted and cemented over time.
  
    {
      name: "Sandstone",
      type: "Sedimentary",
      hardness: "medium",
      weight: "medium",
      luster: "dull",
      color: ["tan", "red", "brown", "yellow", "white"],
      texture: ["grainy"],
      features: ["visible sand-sized grains", "may show layering or cross-bedding"],
      description: "Sandstone is a clastic sedimentary rock composed mainly of sand-sized mineral particles or rock fragments. It forms in deserts, beaches, and riverbeds and may contain quartz, feldspar, or iron oxides.",
      imageUrls: ["images/sandstone1.jpeg"]
    },
    {
      name: "Limestone",
      type: "Sedimentary",
      hardness: "medium",
      weight: "medium",
      luster: "dull",
      color: ["gray", "white", "tan"],
      texture: ["smooth", "fine-grained"],
      features: ["reacts with acid", "may contain fossils"],
      description: "Limestone is a sedimentary rock composed mainly of the mineral calcite, formed from the accumulation of shell, coral, algal, and fecal debris. It commonly forms in marine environments and can dissolve to form caves.",
      imageUrls: ["images/limestone1.webp"]
    },
    {
      name: "Shale",
      type: "Sedimentary",
      hardness: "soft",
      weight: "light",
      luster: "dull",
      color: ["gray", "black", "brown", "greenish-gray"],
      texture: ["smooth", "layered"],
      features: ["splits easily into thin sheets", "fine-grained"],
      description: "Shale is a fine-grained clastic sedimentary rock formed from compacted clay and silt particles. It forms in calm water environments such as lakes, lagoons, and ocean floors.",
      imageUrls: ["images/shale1.jpg"]
    },
    {
      name: "Conglomerate",
      type: "Sedimentary",
      hardness: "medium",
      weight: "heavy",
      luster: "dull",
      color: ["gray", "brown", "multicolored"],
      texture: ["coarse-grained", "pebbly"],
      features: ["rounded pebbles cemented together"],
      description: "Conglomerate is a clastic sedimentary rock composed of rounded pebbles and gravel cemented together by finer materials like sand or clay. It forms in high-energy environments such as river channels or beaches.",
      imageUrls: ["images/conglomerate1.jpeg"]
    },
    {
      name: "Breccia",
      type: "Sedimentary",
      hardness: "medium",
      weight: "heavy",
      luster: "dull",
      color: ["gray", "brown", "red"],
      texture: ["coarse-grained", "angular fragments"],
      features: ["sharp-edged rock pieces in a fine-grained matrix"],
      description: "Breccia is a clastic sedimentary rock similar to conglomerate but composed of angular fragments instead of rounded ones. It forms from rock fragments that break and cement together rapidly, often near faults or volcanic areas.",
      imageUrls: ["images/breccia1.jpg"]
    },
    {
      name: "Siltstone",
      type: "Sedimentary",
      hardness: "medium",
      weight: "medium",
      luster: "dull",
      color: ["brown", "gray", "red"],
      texture: ["slightly grainy", "smooth"],
      features: ["finer than sandstone but coarser than shale"],
      description: "Siltstone is a sedimentary rock formed from silt-sized particles. It typically feels gritty to the touch and forms in quiet water settings where fine sediment slowly accumulates, such as river deltas or floodplains.",
      imageUrls: ["images/siltstone1.avif"]
    },
    {
      name: "Chalk",
      type: "Sedimentary",
      hardness: "soft",
      weight: "light",
      luster: "dull",
      color: ["white", "cream"],
      texture: ["powdery", "fine-grained"],
      features: ["reacts with acid", "can write on surfaces"],
      description: "Chalk is a soft, fine-grained form of limestone composed mainly of microscopic marine organisms’ shells. It forms in deep marine settings and reacts vigorously with dilute acid.",
      imageUrls: ["images/chalk1.avif"]
    },
    {
      name: "Coquina",
      type: "Sedimentary",
      hardness: "soft",
      weight: "light",
      luster: "dull",
      color: ["cream", "white", "tan"],
      texture: ["rough", "crumbly"],
      features: ["made of crushed seashells", "porous texture"],
      description: "Coquina is a bioclastic sedimentary rock made almost entirely of cemented shell fragments. It forms in high-energy beach environments and is often fragile and porous.",
      imageUrls: ["images/coquina1.avif"]
    },
    {
      name: "Dolostone (Dolomite)",
      type: "Sedimentary",
      hardness: "medium",
      weight: "medium",
      luster: "dull",
      color: ["gray", "tan", "white"],
      texture: ["smooth", "fine-grained"],
      features: ["similar to limestone but reacts weakly with acid"],
      description: "Dolostone is similar to limestone but composed mainly of the mineral dolomite, which contains magnesium. It forms through chemical alteration of limestone by magnesium-rich fluids.",
      imageUrls: ["images/dolostone1.avif"]
    },
    {
      name: "Coal",
      type: "Sedimentary",
      hardness: "soft to medium",
      weight: "light",
      luster: "shiny to dull",
      color: ["black", "dark brown"],
      texture: ["smooth", "brittle"],
      features: ["burns easily", "may show plant fossil traces"],
      description: "Coal is an organic sedimentary rock formed from the compaction of plant material in swampy environments. It is classified into types such as lignite, bituminous, and anthracite based on carbon content and hardness.",
      imageUrls: ["images/coal1.webp"]
    },

















    //  METAMORPHIC ROCKS
{
  name: "Marble",
  type: "Metamorphic",
  hardness: "medium-hard",
  weight: "medium",
  luster: "sparkly to dull",
  color: ["white", "pink", "green"],
  texture: ["smooth", "granular"],
  features: ["can sparkle", "reacts with acid"],
  description: "Marble forms when limestone undergoes metamorphism due to heat and pressure. It’s composed mostly of recrystallized calcite and often used in sculpture and architecture. It can fizz with acid due to its carbonate minerals.",
  imageUrls: ["images/marble1.jpg"]
},
{
  name: "Slate",
  type: "Metamorphic",
  hardness: "hard",
  weight: "medium",
  luster: "dull to slightly silky",
  color: ["gray", "black", "red"],
  texture: ["smooth", "layered"],
  features: ["splits into flat sheets", "fine-grained"],
  description: "Slate forms from shale under low-grade metamorphism. It has perfect foliation, allowing it to break into thin, flat layers, making it useful for roofing and tiles.",
  imageUrls: ["images/slate1.jpeg"]
},
{
  name: "Schist",
  type: "Metamorphic",
  hardness: "hard",
  weight: "heavy",
  luster: "shiny",
  color: ["silver", "gray", "gold"],
  texture: ["flaky", "coarse-grained"],
  features: ["visible mica crystals", "shiny surface"],
  description: "Schist is a medium- to high-grade metamorphic rock rich in platy minerals like mica, giving it a shiny appearance. It often forms from mudstone or shale under directed pressure.",
  imageUrls: ["images/schist1.avif"]
},
{
  name: "Gneiss",
  type: "Metamorphic",
  hardness: "hard",
  weight: "heavy",
  luster: "dull to shiny bands",
  color: ["black", "white", "gray"],
  texture: ["banded", "coarse-grained"],
  features: ["light and dark mineral bands", "distinct foliation"],
  description: "Gneiss is a high-grade metamorphic rock characterized by alternating light and dark mineral bands. It forms from granite or sedimentary rocks subjected to intense heat and pressure deep within Earth's crust.",
  imageUrls: ["images/gneiss1.webp"]
},
{
  name: "Quartzite",
  type: "Metamorphic",
  hardness: "very hard",
  weight: "heavy",
  luster: "glassy to dull",
  color: ["white", "pink", "gray"],
  texture: ["smooth", "interlocking crystals"],
  features: ["crystals fused tightly", "very hard to scratch"],
  description: "Quartzite forms when quartz-rich sandstone is metamorphosed. It becomes extremely hard and durable, with quartz grains welded together under high heat and pressure.",
  imageUrls: ["images/quartzite1.webp"]
},
{
  name: "Phyllite",
  type: "Metamorphic",
  hardness: "hard",
  weight: "medium",
  luster: "silky sheen",
  color: ["gray", "greenish"],
  texture: ["wavy", "fine-grained"],
  features: ["wavy layers", "slightly shiny appearance"],
  description: "Phyllite forms from slate with slightly higher metamorphic grade, showing a silky sheen and gentle folds called crenulations. Its sheen comes from fine-grained mica minerals.",
  imageUrls: ["images/Phyllite1.avif"]
},
{
  name: "Amphibolite",
  type: "Metamorphic",
  hardness: "hard",
  weight: "heavy",
  luster: "dull to shiny",
  color: ["black", "green"],
  texture: ["coarse-grained"],
  features: ["shiny amphibole crystals", "banded texture possible"],
  description: "Amphibolite forms from basaltic rocks metamorphosed under medium to high pressure. It’s mostly composed of amphibole and plagioclase, and often appears dark and dense.",
  imageUrls: ["images/amphibolite1.jpg"]
},
{
  name: "Serpentinite",
  type: "Metamorphic",
  hardness: "medium",
  weight: "medium",
  luster: "waxy or silky",
  color: ["green"],
  texture: ["smooth", "sometimes scaly"],
  features: ["slippery feel", "waxy look"],
  description: "Serpentinite forms from the alteration of ultramafic rocks like peridotite. It’s named for its snake-like green color and smooth texture, often associated with tectonic plate boundaries.",
  imageUrls: ["images/serpentinite1.avif"]
},
{
  name: "Eclogite",
  type: "Metamorphic",
  hardness: "very hard",
  weight: "heavy",
  luster: "dull to glassy",
  color: ["red", "green"],
  texture: ["coarse-grained"],
  features: ["gem-like garnet crystals", "high-pressure origin"],
  description: "Eclogite forms under extreme pressure deep within subduction zones. It contains red garnet and green pyroxene, giving it a striking gem-like appearance.",
  imageUrls: ["images/eclogite1.jpg"]
},
{
  name: "Anthracite",
  type: "Metamorphic",
  hardness: "hard",
  weight: "light",
  luster: "metallic",
  color: ["black"],
  texture: ["smooth", "glassy"],
  features: ["hardest type of coal", "metallic luster"],
  description: "Anthracite is the highest-grade coal formed from bituminous coal under heat and pressure. It burns cleanly with a high carbon content and metallic sheen.",
  imageUrls: ["images/anthracite1.jpeg"]
},
























// FAMOUS MINERALS / GEMSTONES
{
  name: "Quartz",
  type: "Mineral",
  hardness: "hard",
  weight: "medium",
  luster: "glassy",
  color: ["clear", "white", "purple", "pink"],
  texture: ["crystalline"],
  features: ["common crystals", "many varieties"],
  description: "💎 Quartz is one of Earth's most abundant minerals, found in igneous, metamorphic, and sedimentary rocks. It forms six-sided crystals and comes in many varieties such as amethyst and rose quartz.",
  imageUrls: ["images/quartz1.jpeg"]
},
{
  name: "Amethyst",
  type: "Mineral",
  hardness: "hard",
  weight: "medium",
  luster: "glassy",
  color: ["purple"],
  texture: ["crystalline"],
  features: ["variety of quartz", "distinct purple color"],
  description: "Amethyst is a purple variety of quartz colored by trace iron and radiation. It forms in volcanic geodes and is prized as a gemstone worldwide.",
  imageUrls: ["images/amethyst1.jpg"]
},
{
  name: "Calcite",
  type: "Mineral",
  hardness: "medium",
  weight: "light",
  luster: "vitreous",
  color: ["clear", "white"],
  texture: ["smooth"],
  features: ["reacts with acid", "double refraction"],
  description: "Calcite is a carbonate mineral that reacts with dilute acid. It often forms rhombohedral crystals and can show optical doubling when viewed through clear specimens.",
  imageUrls: ["images/calcite1.jpeg"]
},
{
  name: "Halite",
  type: "Mineral",
  hardness: "soft",
  weight: "light",
  luster: "glassy",
  color: ["clear", "white"],
  texture: ["crystalline"],
  features: ["salty taste (do not lick samples!)"],
  description: "Halite, or rock salt, forms from evaporating seawater in arid environments. It’s easily dissolved in water and forms cubic crystals.",
  imageUrls: ["images/halite1.jpeg"]
},
{
  name: "Gypsum",
  type: "Mineral",
  hardness: "very soft",
  weight: "light",
  luster: "pearly to silky",
  color: ["white", "pink"],
  texture: ["smooth"],
  features: ["can be scratched with a fingernail"],
  description: "Gypsum is a soft sulfate mineral found in evaporite deposits. It’s used in drywall and plaster and can form beautiful crystals like selenite.",
  imageUrls: ["images/gypsum1.jpeg"]
},
{
  name: "Fluorite",
  type: "Mineral",
  hardness: "medium",
  weight: "medium",
  luster: "glassy",
  color: ["purple", "green", "yellow"],
  texture: ["crystalline"],
  features: ["glows under UV light"],
  description: "Fluorite forms colorful cubic crystals and fluoresces brightly under ultraviolet light. It’s used in optics, metallurgy, and as a decorative stone.",
  imageUrls: ["images/fluorite1.jpeg"]
},
{
  name: "Pyrite",
  type: "Mineral",
  hardness: "hard",
  weight: "heavy",
  luster: "metallic",
  color: ["gold"],
  texture: ["crystalline"],
  features: ["‘fool’s gold’ appearance"],
  description: "Pyrite’s metallic luster and brass-yellow color resemble gold, earning it the nickname ‘fool’s gold.’ It commonly forms in sedimentary and metamorphic rocks.",
  imageUrls: ["images/pyrite1.jpeg"]
},
{
  name: "Hematite",
  type: "Mineral",
  hardness: "hard",
  weight: "heavy",
  luster: "metallic to dull",
  color: ["silver", "red", "black"],
  texture: ["crystalline"],
  features: ["red streak when scratched"],
  description: "Hematite is an iron oxide mineral often giving soils and rocks a reddish tint. It’s an important iron ore with a distinctive red streak.",
  imageUrls: ["images/hematite1.jpeg"]
},
{
  name: "Magnetite",
  type: "Mineral",
  hardness: "hard",
  weight: "heavy",
  luster: "metallic",
  color: ["black"],
  texture: ["crystalline"],
  features: ["magnetic"],
  description: "Magnetite is a naturally magnetic iron oxide mineral and one of Earth’s main iron ores. It often occurs in igneous and metamorphic rocks.",
  imageUrls: ["images/magnetite1.jpeg"]
},
{
  name: "Mica",
  type: "Mineral",
  hardness: "soft",
  weight: "light",
  luster: "shiny",
  color: ["silver", "black", "brown"],
  texture: ["flaky"],
  features: ["peels into thin sheets"],
  description: "Mica refers to a group of silicate minerals that can split into very thin, flexible sheets. Common varieties include muscovite and biotite.",
  imageUrls: ["images/mica1.jpeg"]
},
{
  name: "Feldspar",
  type: "Mineral",
  hardness: "hard",
  weight: "medium",
  luster: "dull to glassy",
  color: ["pink", "white", "gray"],
  texture: ["smooth"],
  features: ["major mineral in granite"],
  description: "Feldspar is the most abundant group of minerals in Earth’s crust, forming much of igneous rocks like granite. It weathers to form clays.",
  imageUrls: ["images/feldspar1.jpeg"]
},
{
  name: "Beryl",
  type: "Mineral",
  hardness: "hard",
  weight: "medium",
  luster: "glassy",
  color: ["green", "blue"],
  texture: ["crystalline"],
  features: ["gem varieties include emerald and aquamarine"],
  description: "Beryl is a beryllium aluminum silicate mineral known for its gem varieties. Emerald is green from chromium, while aquamarine is blue from iron.",
  imageUrls: ["images/beryl1.jpeg"]
},
{
  name: "Topaz",
  type: "Mineral",
  hardness: "hard",
  weight: "medium",
  luster: "glassy",
  color: ["yellow", "clear", "blue"],
  texture: ["crystalline"],
  features: ["gemstone sparkle"],
  description: "Topaz is a silicate mineral prized for its brilliance and hardness. It forms in igneous rocks and comes in many colors, including golden and blue.",
  imageUrls: ["images/topaz1.jpeg"]
},
{
  name: "Garnet",
  type: "Mineral",
  hardness: "hard",
  weight: "heavy",
  luster: "glassy",
  color: ["red", "brown"],
  texture: ["crystalline"],
  features: ["used in jewelry and abrasives"],
  description: "Garnet is a group of silicate minerals that form in metamorphic rocks. Known for its deep red hue, it’s used as a gemstone and abrasive.",
  imageUrls: ["images/garnet1.jpeg"]
},
{
  name: "Turquoise",
  type: "Mineral",
  hardness: "medium",
  weight: "light",
  luster: "waxy",
  color: ["blue-green"],
  texture: ["smooth"],
  features: ["decorative stone", "copper mineral"],
  description: "Turquoise is a hydrous phosphate of copper and aluminum, prized for its sky-blue to green color. It forms in arid regions from groundwater activity.",
  imageUrls: ["images/turquoise1.jpeg"]
},
{
  name: "Malachite",
  type: "Mineral",
  hardness: "medium",
  weight: "medium",
  luster: "silky to earthy",
  color: ["bright green"],
  texture: ["banded"],
  features: ["green bands", "copper mineral"],
  description: "Malachite is a copper carbonate mineral with vivid green banding. It forms near copper deposits and has been used as a decorative stone for millennia.",
  imageUrls: ["images/malachite1.jpeg"]
},
{
  name: "Jade",
  type: "Mineral",
  hardness: "hard",
  weight: "heavy",
  luster: "waxy to glassy",
  color: ["green"],
  texture: ["smooth"],
  features: ["polishes well", "used for carving"],
  description: "Jade refers to jadeite and nephrite, both tough, green gemstones historically used for tools, ornaments, and jewelry due to their toughness and polishability.",
  imageUrls: ["images/jade1.jpeg"]
},
{
  name: "Opal",
  type: "Mineral",
  hardness: "soft–medium",
  weight: "light",
  luster: "glassy to pearly",
  color: ["multicolored"],
  texture: ["smooth"],
  features: ["shimmering color play"],
  description: "Opal is a hydrated form of silica that diffracts light, producing a play of color. It forms from silica-rich water in rock cavities.",
  imageUrls: ["images/opal1.jpeg"]
},
{
  name: "Corundum",
  type: "Mineral",
  hardness: "very hard",
  weight: "heavy",
  luster: "glassy",
  color: ["red", "blue"],
  texture: ["crystalline"],
  features: ["2nd hardest mineral", "gem varieties include ruby and sapphire"],
  description: "Corundum is aluminum oxide, second only to diamond in hardness. Red corundum is ruby; blue is sapphire — both prized gemstones.",
  imageUrls: ["images/corundum1.jpeg"]
},
{
  name: "Diamond",
  type: "Mineral",
  hardness: "hardest",
  weight: "light",
  luster: "adamantine",
  color: ["clear", "yellow"],
  texture: ["crystalline"],
  features: ["hardest natural material", "brilliant sparkle"],
  description: "Diamond forms deep within Earth’s mantle under immense pressure. It’s composed of pure carbon arranged in a crystal lattice, giving it unmatched hardness and brilliance.",
  imageUrls: ["images/diamond1.jpeg"]
}

  


];
