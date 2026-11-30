'use strict';

(() => {
  // The first spelling is the glossary heading. Other spellings share its definition.
  const entries = [
    ['β-amylolytic limit|β-amylolytic limits', 'The percentage of the starting glucan that β-amylase can release as maltose before it runs out of accessible chain ends to trim under the assay conditions.'],
    ['semi-crystalline|semicrystalline|semi-crystallinity', 'Containing both regularly packed and less ordered regions. In a starch granule, only some stretches of the glucose chains line up in repeating patterns.'],
    ['gelatinization|gelatinisation|gelatinized|gelatinised|gelatinizes|gelatinises', 'When starch is heated with enough water, the granules absorb water, swell and lose some or all of their ordered packing. This can make chains easier for enzymes to reach.'],
    ['crystalline|crystallinity', 'Describes molecules or parts of molecules packed in a regular, repeating arrangement.'],
    ['granule|granules|granular', 'In starch, a microscopic storage particle made of many packed glucose chains.'],
    ['hydrated', 'Surrounded by or associated with water molecules.'],
    ['glucan|glucans|α-glucan|α-glucans', 'A chain or branched network built from glucose units. In an α-glucan, the links from glucose C1 have the alpha configuration.'],
    ['glucose', 'A simple sugar that serves as the building block of starch and glycogen.'],
    ['starch', 'The glucose reserve of plants, typically containing amylose and amylopectin.'],
    ['amylose', 'A component of starch made mostly of long, unbranched chains of glucose.'],
    ['amylopectin', 'The branched component of starch. Side chains attach to the main chains through α(1→6) bonds.'],
    ['pre-amylopectin', 'A growing, branched precursor that is remodelled as amylopectin forms.'],
    ['glycogen', 'A highly branched glucose reserve found in animals, fungi and some microbes.'],
    ['polymer|polymers|polysaccharide|polysaccharides', 'A polymer is a large molecule built from repeating units. A polysaccharide is a polymer whose units are sugars.'],
    ['monomer|monomers', 'A small building block that can be joined into a polymer, such as glucose in starch.'],
    ['residue|residues', 'Here, one glucose unit incorporated into a chain.'],
    ['oligosaccharide|oligosaccharides|maltooligosaccharides|malto-oligosaccharides', 'A short chain of sugar units. Malto-oligosaccharides contain glucose units linked mainly by α(1→4) bonds.'],
    ['maltose|β-maltose', 'A sugar made of two glucose units joined by an α(1→4) bond. The β in β-maltose describes the configuration at the free reducing end when released.'],
    ['maltotriose', 'A chain of three glucose units joined by α(1→4) bonds.'],
    ['maltopentaose', 'A chain of five glucose units joined by α(1→4) bonds.'],
    ['limit dextrin|limit dextrins', 'The branched fragment left when an amylase has cut the accessible bonds it can act on.'],
    ['dextrin|dextrins', 'Fragments of glucose chains formed during partial starch breakdown. They can retain branches.'],
    ['glycosidic|linkage|linkages', 'A chemical bond joining a sugar through its anomeric carbon to another group. In these chains it joins two glucose units.'],
    ['α(1→4)|α1→4|α1–4', 'An alpha bond from carbon 1 of one glucose to carbon 4 of the next. It extends the chain.'],
    ['α(1→6)|α1→6|α1–6', 'An alpha bond from carbon 1 of one glucose to carbon 6 of another. It attaches a side chain at a branch point.'],
    ['backbone', 'The continuous main chain to which side branches can be attached.'],
    ['reducing end|reducing ends', 'The chain end with a free anomeric carbon (C1). Its terminal glucose ring can open.'],
    ['nonreducing end|nonreducing ends|non-reducing end|non-reducing ends', 'An outer chain end whose terminal glucose has C1 tied up in a bond. A branched glucan can have many such ends.'],
    ['anomeric|anomeric carbon', 'The carbon that becomes a new stereochemical centre when a sugar closes into a ring. In glucose it is C1.'],
    ['C1|C4|C6', 'A numbered carbon atom in glucose. C1 is the anomeric carbon, C4 lies in the ring, and C6 is outside the ring.'],
    ['helix|helices|helical', 'A spiral shape that a chain can adopt. Iodine can bind inside suitable glucose-chain helices.'],
    ['enzyme|enzymes', 'A biological catalyst that speeds up a reaction. The enzymes here act on specific molecules and bonds.'],
    ['substrate|substrates', 'The material an enzyme acts on. In the tube experiments this is the starting glucan.'],
    ['synthesis|biosynthesis', 'Building a molecule from smaller units.'],
    ['degradation|breakdown', 'Breaking a larger molecule into smaller molecules.'],
    ['mobilization|mobilisation', 'Releasing stored material so the cell can use it.'],
    ['metabolism', 'The chemical reactions through which a cell builds, breaks down and uses molecules.'],
    ['hydrolysis|hydrolyses|hydrolyse|hydrolyzes|hydrolyze|hydrolysed|hydrolyzed', 'Splitting a chemical bond using water. In this exercise it separates glucose units or chains.'],
    ['cleavage|cleave|cleaves|cleaved', 'Breaking a chemical bond. Which bond breaks determines which fragments are released.'],
    ['endo-acting', 'Acting at bonds inside a chain.'],
    ['exo-acting|exo-enzyme', 'Acting from a chain end and removing units successively.'],
    ['debranching|debrancher|debranchers|debranch|debranched', 'Removing a side chain by cutting the bond that attaches it to the parent chain.'],
    ['α-amylase|alpha-amylase', 'An enzyme that cuts internal α(1→4) bonds in sufficiently long glucose chains.'],
    ['β-amylase|beta-amylase', 'An enzyme that releases maltose successively from accessible nonreducing ends of glucose chains.'],
    ['isoamylase|isoamylases|ISA|isoamylase complex', 'A debranching enzyme, or enzyme complex, that cuts α(1→6) bonds in branched glucans.'],
    ['pullulanase|PUL|pullulanase-type', 'A debranching enzyme that can cut α(1→6) bonds. Its name comes from the glucan pullulan.'],
    ['ADP-glucose pyrophosphorylase|AGPase', 'The enzyme that uses glucose 1-phosphate and ATP to make ADP-glucose, an activated glucose donor.'],
    ['starch synthase|starch synthases', 'An enzyme that transfers glucose from ADP-glucose to a growing starch chain.'],
    ['granule-bound starch synthase|GBSS', 'A starch synthase associated with the granule that builds amylose.'],
    ['soluble starch synthase|soluble starch synthases|SSS', 'A group of starch synthases that extend the chains of amylopectin.'],
    ['starch branching enzyme|branching enzyme|SBE', 'An enzyme that moves a segment of a chain and attaches it through a new α(1→6) branch bond.'],
    ['disproportionating enzyme 1|DPE1', 'A plant enzyme that transfers a segment between glucose chains in the plastid. It can use maltotriose.'],
    ['disproportionating enzyme 2|DPE2', 'A plant enzyme in the cytosol that transfers a glucose unit from maltose to an acceptor glucan.'],
    ['ADP-glucose', 'An activated form of glucose that supplies the glucose unit added by starch synthases.'],
    ['glucose 1-phosphate', 'Glucose with a phosphate group attached to carbon 1.'],
    ['ATP', 'Adenosine triphosphate, a nucleotide used in this pathway to make ADP-glucose.'],
    ['ADP', 'Adenosine diphosphate, released when starch synthase transfers glucose from ADP-glucose.'],
    ['PPi|pyrophosphate', 'Inorganic pyrophosphate: two phosphate groups joined together.'],
    ['acceptor|acceptors', 'The molecule or group that receives the unit being transferred.'],
    ['donor', 'The molecule or group that supplies the unit being transferred.'],
    ['Tris buffer|Tris', 'A substance used to keep pH fairly constant. The Tris-only tubes provide a comparison without added enzyme.'],
    ['buffer', 'A solution that resists changes in acidity (pH).'],
    ['matched control|matched controls|matching control', 'A comparison sample prepared the same way except for the factor being tested.'],
    ['Lugol’s iodine|Lugol’s solution|iodine', 'The iodine stain used here contains iodine and iodide. Its colour changes when it binds to accessible helical stretches of glucan.'],
    ['assay|assays', 'A test used to detect a substance, property or enzyme activity.'],
    ['pretreatment|pretreated|preheated', 'A step applied before the reaction. In this lab the substrate alone receives the heat treatment.'],
    ['incubation|incubate|incubated', 'Holding a sample under specified conditions for a set time so a reaction can proceed.'],
    ['qualitative', 'Describes a property such as colour or the presence of a change, without assigning a measured amount.'],
    ['quantify|quantitative|quantification', 'Determine an amount or express a result numerically using a suitable measurement.'],
    ['calibrated|calibration', 'Checked against known reference values so a signal can be related to a measured quantity.'],
    ['absorbance', 'A measure of how much light a sample absorbs at a particular wavelength.'],
    ['yield', 'The amount of product obtained, often expressed relative to the starting material.'],
    ['endpoint|endpoints', 'The point at which the reaction is assessed, here after the stated incubation time.'],
    ['kinetic|kinetics', 'Relating to the rate of a reaction and how it changes with time or conditions.'],
    ['in silico', 'Carried out using a computer model or simulation.'],
    ['µM|μM', 'Micromolar: one millionth of a mole of solute per litre of solution.'],
    ['µl|μl', 'Microlitre: one millionth of a litre, or one thousandth of a millilitre.'],
    ['Arabidopsis', 'A small flowering plant widely used to study plant biology. The seedlings here are Arabidopsis thaliana.'],
    ['cotyledon|cotyledons', 'A seed leaf formed in the plant embryo and visible in a young seedling.'],
    ['wild type|wild-type', 'The reference form used for comparison with a mutant.'],
    ['mutant|mutation|mutations', 'A mutation is a change in DNA. A mutant carries such a change.'],
    ['transitory starch', 'Starch stored temporarily in leaves, typically made during the day and used at night.'],
    ['plastid|plastidial', 'A plant cell compartment. Chloroplasts are plastids that carry out photosynthesis and can store starch.'],
    ['cytosol|cytosolic', 'The fluid portion of the cell outside membrane-bound organelles.'],
    ['phosphoglucomutase|PGM', 'An enzyme that interconverts glucose 1-phosphate and glucose 6-phosphate.'],
    ['accessibility|accessible', 'How readily an enzyme or stain can physically reach the relevant part of a molecule.'],
    ['concentration', 'The amount of a substance in a given volume.'],
    ['reagent', 'A substance used to carry out a reaction or reveal a feature of a sample.'],
    ['specificity', 'Which molecules or bonds an enzyme can act on.'],
    ['hydroxyl', 'An oxygen and hydrogen bonded together as an –OH group.'],
    ['tuber|tubers', 'A swollen plant storage organ, such as a potato.'],
    ['anomer|anomers', 'Forms of the same sugar that differ in the arrangement of groups at the anomeric carbon. In glucose these forms are called alpha and beta.'],
    ['biosynthetic', 'Involved in building molecules in a living cell.'],
    ['phosphate', 'A chemical group containing phosphorus and oxygen that can be attached to sugars and other molecules.'],
    ['hydrolytic', 'Describes a reaction that uses water to split a chemical bond.'],
    ['disproportionation', 'In these pathways, a transfer between sugar chains that lengthens one and shortens the other.'],
    ['glycosyl transfer|glucosyl transfer', 'Moving a sugar unit from a donor molecule to an acceptor. A glucosyl unit comes from glucose.'],
    ['steric|sterically', 'Describes an effect caused by the space molecules occupy, for example when a branch physically obstructs an enzyme.'],
    ['transgenic', 'Describes an organism whose DNA has been altered by introducing genetic material.'],
    ['photosynthetic|photosynthesis', 'The process plants use to turn light energy into chemical energy and build organic molecules from carbon dioxide.'],
    ['conformation', 'The three-dimensional shape a molecule adopts.'],
    ['kinase', 'An enzyme that transfers a phosphate group, commonly from ATP, to another molecule.'],
    ['terminal', 'Located at the end of a chain.']
  ];

  const examTerms = [
    ['β-amylolytisk grænse|β-amylolytiske grænse|β-amylolytiske grænser', 'Den andel af stivelsen eller glykogenet, som β-amylase kan frigøre som maltose under de givne forsøgsbetingelser.'],
    ['semikrystallinsk|semikrystallinske', 'Et stivelseskorn indeholder både områder, hvor kæderne er pakket regelmæssigt, og områder, hvor de er mindre ordnede.'],
    ['gelatinisering|gelatiniseret|gelatiniserede', 'Ved opvarmning i vand optager stivelseskornene vand og svulmer op. Deres ordnede struktur opløses helt eller delvist, så enzymer lettere kan nå kæderne.'],
    ['stivelse|stivelsen|kartoffelstivelse|kartoffelstivelsen|kartoffelstivelsens|majsstivelse|majsstivelsen|majsstivelsens', 'Planters lager af glukose. Stivelse består typisk af amylose og amylopektin.'],
    ['stivelseskorn|stivelseskornene', 'Små partikler i planteceller, hvor mange stivelseskæder er pakket sammen.'],
    ['buffer', 'En opløsning, der modvirker ændringer i pH.'],
    ['substrat|substratet', 'Det stof, et enzym virker på. Her undersøges stivelse eller glykogen.'],
    ['amylopektin|amylopektinets', 'Den forgrenede del af stivelse. Sidekæderne er bundet til andre kæder med α(1→6)-bindinger.'],
    ['amylose|amylosekæde|amylosekæden', 'Den del af stivelsen, der hovedsageligt består af lange, lineære kæder af glukose.'],
    ['glykogen|glykogens|glykogenet', 'Et stærkt forgrenet lagerstof opbygget af glukose. Det findes blandt andet i lever og muskler.'],
    ['maltose|maltosen|maltosemolekyle|maltosemolekyler', 'Et sukker, der består af to glukoseenheder bundet sammen med en α(1→4)-binding.'],
    ['glukose|glukosemolekyle|glukoseenheder', 'Et simpelt sukker, der er byggesten i stivelse og glykogen.'],
    ['β-amylase', 'Et enzym, der spalter α(1→4)-bindinger og frigør maltose fra kædernes ikke-reducerende ender.'],
    ['α-amylase', 'Et enzym, der spalter α(1→4)-bindinger inde i tilstrækkeligt lange glukosekæder.'],
    ['ikke-reducerende ende|ikke-reducerende ender', 'En kædeende, hvor kulstofatom 1 i den yderste glukoseenhed indgår i en binding til den næste enhed. Her kan β-amylase begynde.'],
    ['reducerende ende', 'Den ende af kæden, hvor den yderste glukoseenhed har et frit anomert kulstofatom (C1), så ringen kan åbne sig.'],
    ['α(1→4)|α(1→4)-bindinger|α(1→4)-binding', 'En binding fra kulstofatom 1 i én glukoseenhed til kulstofatom 4 i den næste. Den forlænger kæden.'],
    ['α(1→6)|α(1→6)-bindinger|α(1→6)-bindingerne', 'En binding fra kulstofatom 1 i én glukoseenhed til kulstofatom 6 i en anden. I stivelse og glykogen danner den et forgreningspunkt.'],
    ['forgrening|forgreningspunkt|forgreningspunkterne|forgreningerne', 'Det sted, hvor en sidekæde er bundet til en anden glukosekæde.'],
    ['yderkæder|yderkæderne', 'De yderste kædestykker mellem den sidste forgrening og de ikke-reducerende ender.'],
    ['forgreningstætheden|forgreningsmønster', 'Forgreningstætheden beskriver, hvor hyppigt kæderne forgrener sig. Forgreningsmønstret omfatter også forgreningernes placering.'],
    ['forgreningsenzym', 'Et enzym, der flytter et kædestykke og danner en ny α(1→6)-binding.'],
    ['afgrening', 'Spaltning af bindingerne ved forgreningspunkterne, så sidekæder frigøres.'],
    ['isoamylase|pullulanase', 'Et afgrenende enzym, der kan spalte α(1→6)-bindinger og frigøre sidekæder.'],
    ['disakkarid', 'Et sukker opbygget af to sukkerenheder, for eksempel maltose.'],
    ['polysakkarider', 'Store molekyler opbygget af mange sukkerenheder. Stivelse og glykogen er eksempler.'],
    ['maltoseudbyttet|maltoseudbytte|udbyttet', 'Den mængde maltose, der dannes, ofte angivet i forhold til mængden af substrat ved start.'],
    ['forbehandling', 'Et trin, der udføres før selve enzymreaktionen.'],
    ['starthastigheden', 'Hvor hurtigt der dannes produkt i begyndelsen af en reaktion.'],
    ['enzympræparatet', 'Det enzymholdige materiale, der anvendes i forsøget.']
  ];
  function compile(terms) {
    const definitions = new Map();
    for (const [spellings, meaning] of terms) {
      for (const spelling of spellings.split('|')) definitions.set(spelling.toLowerCase(), meaning);
    }
    const alternatives = [...definitions.keys()].sort((a, b) => b.length - a.length)
      .map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    const pattern = new RegExp('(?<![\\p{L}\\p{N}_])(?:' + alternatives + ')(?![\\p{L}\\p{N}_])', 'giu');
    return {definitions, pattern};
  }
  const english = compile(entries);
  const danish = compile(examTerms);
  const skip = 'script,style,svg,canvas,textarea,input,select,button,a,summary,form,[contenteditable],.term-help,#term-definition,#course-glossary,[data-legacy-response],#sources,#group,#save-status';

  function annotate(node) {
    if (!node.parentElement || node.parentElement.closest(skip)) return;
    const {pattern, definitions} = node.parentElement.closest('[lang="da"]') ? danish : english;
    const text = node.data;
    const parts = document.createDocumentFragment();
    let end = 0;
    for (const match of text.matchAll(pattern)) {
      parts.append(text.slice(end, match.index));
      const term = document.createElement('span');
      term.className = 'term-help';
      term.tabIndex = 0;
      term.setAttribute('role', 'button');
      term.textContent = match[0];
      term.dataset.definition = definitions.get(match[0].toLowerCase());
      parts.append(term);
      end = match.index + match[0].length;
    }
    if (end) {
      parts.append(text.slice(end));
      node.replaceWith(parts);
    }
  }
  function scan(root) {
    if (root.nodeType === Node.TEXT_NODE) { annotate(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE || root.closest(skip)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(annotate);
  }

  const list = document.querySelector('#course-glossary dl');
  if (list) {
    for (const [spellings, meaning] of [...entries].sort((a, b) => a[0].localeCompare(b[0]))) {
      const dt = document.createElement('dt');
      const [name, ...aliases] = spellings.split('|');
      const abbreviations = aliases.filter(alias => /^[A-Z]{2,}\d*$/.test(alias));
      dt.textContent = [name, ...abbreviations].join(' · ');
      const dd = document.createElement('dd');
      dd.textContent = meaning;
      list.append(dt, dd);
    }
  }
  const tip = document.createElement('div');
  tip.id = 'term-definition';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = true;
  document.body.append(tip);
  let active, pinned, timer;
  function close() {
    clearTimeout(timer);
    active?.removeAttribute('aria-describedby');
    active = pinned = null;
    tip.hidden = true;
  }
  function position() {
    if (!active) return;
    const box = active.getBoundingClientRect();
    if (!active.isConnected || box.bottom < 0 || box.top > innerHeight) { close(); return; }
    tip.style.left = Math.max(8, Math.min(box.left, innerWidth - tip.offsetWidth - 8)) + 'px';
    const below = box.bottom + 5;
    tip.style.top = (below + tip.offsetHeight < innerHeight ? below : Math.max(4, box.top - tip.offsetHeight - 5)) + 'px';
  }
  function show(term) {
    clearTimeout(timer);
    if (term !== active) close();
    active = term;
    tip.lang = term.closest('[lang="da"]') ? 'da' : 'en';
    tip.textContent = term.dataset.definition;
    term.setAttribute('aria-describedby', tip.id);
    tip.hidden = false;
    position();
  }
  function toggle(term) {
    if (term === pinned) { close(); return; }
    show(term);
    pinned = term;
  }
  document.addEventListener('pointerover', e => {
    const term = e.target.closest('.term-help');
    if (term && e.pointerType !== 'touch') show(term);
    if (e.target === tip) clearTimeout(timer);
  });
  document.addEventListener('pointerout', e => {
    if ((e.target === active || e.target === tip) && !pinned) timer = setTimeout(close, 180);
  });
  document.addEventListener('focusin', e => {
    if (e.target.matches('.term-help')) show(e.target);
    else close();
  });
  document.addEventListener('focusout', e => { if (e.target === active) close(); });
  document.addEventListener('click', e => {
    const term = e.target.closest('.term-help');
    if (term) { e.preventDefault(); toggle(term); }
    else if (e.target !== tip) close();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    if (e.target.matches('.term-help') && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      toggle(e.target);
    }
  });
  document.addEventListener('scroll', position, true);
  window.addEventListener('resize', position);

  scan(document.body);
  const observer = new MutationObserver(records => {
    observer.disconnect();
    for (const record of records) for (const node of record.addedNodes) if (node.isConnected) scan(node);
    if (active && !active.isConnected) close();
    observer.observe(document.body, {childList:true, subtree:true});
  });
  observer.observe(document.body, {childList:true, subtree:true});
})();
