const pageBody = document.body;
const navToggle = document.querySelector('.nav-toggle');
const backTop = document.querySelector('.back-top');
const filterButtons = document.querySelectorAll('.filter-btn');
const recipeCards = document.querySelectorAll('[data-category]');
const searchInput = document.getElementById('recipe-search');
const loadMoreBtn = document.getElementById('load-more');
const carouselTrack = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.carousel-control.prev');
const nextBtn = document.querySelector('.carousel-control.next');
const printRecipeBtn = document.getElementById('print-recipe');
const saveRecipeBtn = document.getElementById('save-recipe');

function toggleNav() {
  pageBody.classList.toggle('nav-open');
}

function updateBackTop() {
  if (window.scrollY > 300) {
    backTop?.classList.add('visible');
  } else {
    backTop?.classList.remove('visible');
  }
}

function smoothScroll(target) {
  const el = document.querySelector(target);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showCards(count = 6) {
  const hiddenCards = document.querySelectorAll('.hidden-card');
  hiddenCards.forEach((card, index) => {
    if (index < count) {
      card.classList.remove('hidden-card');
    }
  });
  if (!document.querySelector('.hidden-card')) {
    loadMoreBtn?.classList.add('hidden');
  }
}

function setFilter(category) {
  // Show/hide whole category sections using a class so transitions can animate.
  const sections = document.querySelectorAll('.category-section');
  if (!sections.length) return;
  sections.forEach(sec => {
    if (category === 'all') {
      sec.classList.remove('hidden-section');
    } else {
      if (sec.id === category) {
        sec.classList.remove('hidden-section');
      } else {
        sec.classList.add('hidden-section');
      }
    }
  });
}

function resetButtons(activeBtn) {
  filterButtons.forEach(btn => btn.classList.remove('active'));
  activeBtn?.classList.add('active');
}

function handleFilterClick(e) {
  const target = e.target.closest('.filter-btn');
  if (!target) return;
  const category = target.dataset.filter;
  resetButtons(target);
  setFilter(category);
}

function handleSearch() {
  const query = searchInput?.value.trim().toLowerCase();
  if (!searchInput) return;
  const sections = document.querySelectorAll('.category-section');
  const activeFilterBtn = document.querySelector('.filter-btn.active');
  const activeFilter = activeFilterBtn ? activeFilterBtn.dataset.filter : 'all';

  if (!query) {
    // restore to the current active category filter
    setFilter(activeFilter || 'all');
    return;
  }

  sections.forEach(sec => {
    // if a category filter is active, skip other categories
    if (activeFilter && activeFilter !== 'all' && sec.id !== activeFilter) {
      sec.classList.add('hidden-section');
      return;
    }

    const cards = Array.from(sec.querySelectorAll('.recipe-card'));
    const anyMatch = cards.some(card => {
      const title = (card.dataset.title || '').toLowerCase();
      const description = (card.textContent || '').toLowerCase();
      return title.includes(query) || description.includes(query);
    });

    if (anyMatch) {
      sec.classList.remove('hidden-section');
    } else {
      sec.classList.add('hidden-section');
    }
  });
}

const recipesData = {
  "mandazi-chai": {
    title: "Mandazi & Chai Brunch",
    description: "Light coconut mandazi served with sweet spiced tea for a cozy morning.",
    image: "images/mandazi and tea.jpg",
    alt: "Mandazi and chai",
    ingredients: [
      "2 cups all-purpose flour",
      "1/4 cup sugar",
      "1 tsp baking powder",
      "1/2 cup coconut milk",
      "1 egg",
      "1/4 tsp cardamom",
      "Vegetable oil for frying"
    ],
    nutrition: ["Calories 340", "Fat 18g", "Carbs 40g", "Protein 6g"],
    directions: [
      "Whisk flour, sugar, baking powder, salt, and cardamom in a bowl.",
      "Stir in coconut milk and egg until a soft dough forms.",
      "Roll out the dough and cut it into triangles.",
      "Fry in hot oil until puffed and golden, then drain on paper towels."
    ],
    notes: "Serve warm with sweet chai and a sprinkle of cinnamon for the best brunch experience.",
    info: { prep: "15 min", cook: "10 min", serves: "4", difficulty: "Easy" },
    related: ["maple-cinnamon-oat-bowl", "citrus-yogurt-parfait", "avocado-kale-salad"]
  },
  "maple-cinnamon-oat-bowl": {
    title: "Maple Cinnamon Oat Bowl",
    description: "Warm oats swirled with maple, toasted almonds, and a hint of spice.",
    image: "images/maple cinamon.jpg",
    alt: "Oat bowl with cinnamon and maple",
    ingredients: [
      "1 cup rolled oats",
      "2 cups milk or plant milk",
      "1 tbsp maple syrup",
      "1/2 tsp ground cinnamon",
      "1/4 cup chopped almonds",
      "Pinch of salt"
    ],
    nutrition: ["Calories 320", "Fat 12g", "Carbs 42g", "Protein 9g"],
    directions: [
      "Bring milk to a simmer and stir in oats, cinnamon, and salt.",
      "Cook over medium heat for 5–7 minutes until creamy.",
      "Transfer to a bowl and top with maple syrup and toasted almonds.",
      "Finish with fresh fruit if desired."
    ],
    notes: "For extra richness, stir in a spoonful of Greek yogurt or nut butter.",
    info: { prep: "5 min", cook: "10 min", serves: "2", difficulty: "Easy" },
    related: ["mandazi-chai-brunch", "berry-yogurt-parfait", "zesty-quinoa-salad"]
  },
  "citrus-yogurt-parfait": {
    title: "Citrus Yogurt Parfait",
    description: "Greek yogurt layered with honey, berries, and crunchy almond granola.",
    image: "images/yogurt pafette.jpg",
    alt: "Citrus yogurt parfait",
    ingredients: [
      "2 cups Greek yogurt",
      "1/4 cup honey",
      "1 orange, segmented",
      "1/2 cup berries",
      "1/3 cup almond granola",
      "Fresh mint for garnish"
    ],
    nutrition: ["Calories 260", "Fat 8g", "Carbs 32g", "Protein 15g"],
    directions: [
      "Layer yogurt, honey, fruit, and granola in serving glasses.",
      "Repeat until the glasses are filled.",
      "Drizzle with additional honey.",
      "Garnish with mint and serve chilled."
    ],
    notes: "Swap the berries for seasonal fruit for a fresh flavor variation.",
    info: { prep: "10 min", cook: "0 min", serves: "2", difficulty: "Easy" },
    related: ["mandazi-chai-brunch", "berry-almond-tart", "berry-yogurt-parfait"]
  },
  "almond-banana-pancakes": {
    title: "Almond Banana Pancakes",
    description: "Fluffy pancakes made with almond flour and ripe banana.",
    image: "images/almond pancakes.jpg",
    alt: "Almond banana pancakes",
    ingredients: [
      "1 cup almond flour",
      "1 ripe banana, mashed",
      "2 eggs",
      "1 tbsp maple syrup",
      "1/2 tsp baking powder",
      "Pinch of salt"
    ],
    nutrition: ["Calories 290", "Fat 18g", "Carbs 22g", "Protein 11g"],
    directions: [
      "Whisk together almond flour, baking powder, and salt.",
      "Fold in mashed banana, eggs, and maple syrup.",
      "Cook batter in a hot nonstick skillet until bubbles form.",
      "Flip pancakes and cook until golden brown on both sides."
    ],
    notes: "Serve with sliced banana and a drizzle of extra maple syrup.",
    info: { prep: "10 min", cook: "10 min", serves: "2", difficulty: "Easy" },
    related: ["maple-cinnamon-oat-bowl", "cinnamon-swirl-muffins", "honey-panna-cotta"]
  },
  "savory-spinach-frittata": {
    title: "Savory Spinach Frittata",
    description: "Eggs, greens, and herbs baked into a golden, satisfying dish.",
    image: "images/spinach frittata.jpg",
    alt: "Spinach frittata",
    ingredients: [
      "8 eggs",
      "1 cup baby spinach",
      "1/2 cup grated cheese",
      "1/4 cup milk",
      "1 small onion, sliced",
      "1 tbsp olive oil"
    ],
    nutrition: ["Calories 210", "Fat 15g", "Carbs 4g", "Protein 14g"],
    directions: [
      "Preheat the oven to 180°C / 350°F.",
      "Sauté onion in olive oil until soft, then add spinach until wilted.",
      "Whisk eggs, milk, salt, and pepper and pour over the vegetables.",
      "Bake until the frittata is set and lightly golden."
    ],
    notes: "Let it cool slightly before slicing to keep the pieces intact.",
    info: { prep: "10 min", cook: "25 min", serves: "4", difficulty: "Medium" },
    related: ["almond-banana-pancakes", "avocado-kale-salad", "berry-yogurt-parfait"]
  },
  "nyama-choma-bowl": {
    title: "Nyama Choma Bowl",
    description: "Smoky grilled beef paired with fresh salad and warm grains.",
    image: "images/nyamachoma2.jpg",
    alt: "Nyama choma bowl",
    ingredients: [
      "500g beef, cut into strips",
      "2 tbsp chili powder",
      "Juice of 2 limes",
      "2 cups mixed greens",
      "1 cup cooked rice",
      "1 tomato, chopped"
    ],
    nutrition: ["Calories 500", "Fat 28g", "Carbs 30g", "Protein 32g"],
    directions: [
      "Marinate beef with chili powder, lime juice, salt, and pepper.",
      "Grill or pan-sear until charred and cooked through.",
      "Assemble bowls with rice, greens, tomatoes, and sliced beef.",
      "Finish with fresh cilantro and extra lime wedges."
    ],
    notes: "Use a cast-iron pan if you don’t have a grill to get a nice sear.",
    info: { prep: "15 min", cook: "20 min", serves: "4", difficulty: "Medium" },
    related: ["matoke-stew", "grilled-chicken-wrap", "sweet-potato-grain-bowl"]
  },
  "tomato-basil-soup": {
    title: "Tomato Basil Soup",
    description: "Silky tomato soup topped with fresh basil and a drizzle of cream.",
    image: "images/basil soup.jpg",
    alt: "Tomato basil soup",
    ingredients: [
      "1 kg ripe tomatoes",
      "1 onion, chopped",
      "2 cloves garlic",
      "2 cups vegetable broth",
      "1/2 cup cream",
      "Fresh basil leaves"
    ],
    nutrition: ["Calories 180", "Fat 9g", "Carbs 18g", "Protein 4g"],
    directions: [
      "Sauté onion and garlic until softened.",
      "Add tomatoes and broth, then simmer for 20 minutes.",
      "Blend the soup until smooth and stir in cream.",
      "Top with basil and serve warm."
    ],
    notes: "For a richer flavor, roast the tomatoes before simmering.",
    info: { prep: "10 min", cook: "25 min", serves: "4", difficulty: "Easy" },
    related: ["quinoa-harvest-salad", "lemon-herb-salmon", "citrus-refresher"]
  },
  "grilled-chicken-wrap": {
    title: "Grilled Chicken Wrap",
    description: "Juicy chicken, crisp greens, and tangy dressing rolled into a warm wrap.",
    image: "images/grilled chickenwrap.jpg",
    alt: "Grilled chicken wrap",
    ingredients: [
      "2 chicken breasts",
      "4 tortillas",
      "1 cup mixed greens",
      "1/2 cup sliced cucumber",
      "1/4 cup yogurt dressing",
      "1 tbsp olive oil"
    ],
    nutrition: ["Calories 380", "Fat 14g", "Carbs 32g", "Protein 28g"],
    directions: [
      "Season and grill chicken until cooked through.",
      "Slice chicken and divide among tortillas.",
      "Add greens, cucumber, and dressing.",
      "Fold the wraps and serve immediately."
    ],
    notes: "Warm the tortillas gently before rolling so they stay soft.",
    info: { prep: "10 min", cook: "15 min", serves: "2", difficulty: "Easy" },
    related: ["quinoa-harvest-salad", "avocado-kale-salad", "almond-milk-latte"]
  },
  "quinoa-harvest-salad": {
    title: "Quinoa Harvest Salad",
    description: "Bright quinoa with roasted vegetables, seeds, and citrus dressing.",
    image: "images/quinoa harvest.jpg",
    alt: "Quinoa harvest salad",
    ingredients: [
      "1 cup cooked quinoa",
      "1 cup roasted squash",
      "1/4 cup pumpkin seeds",
      "1/2 cup pomegranate seeds",
      "2 tbsp olive oil",
      "1 lemon, juiced"
    ],
    nutrition: ["Calories 320", "Fat 14g", "Carbs 36g", "Protein 9g"],
    directions: [
      "Combine quinoa with roasted squash and seeds.",
      "Whisk together olive oil, lemon juice, salt, and pepper.",
      "Drizzle dressing over the salad.",
      "Toss gently and serve at room temperature."
    ],
    notes: "Add crumbled feta or toasted nuts for extra richness.",
    info: { prep: "15 min", cook: "15 min", serves: "3", difficulty: "Easy" },
    related: ["zesty-quinoa-salad", "avocado-kale-salad", "berry-almond-tart"]
  },
  "sweet-potato-grain-bowl": {
    title: "Sweet Potato Grain Bowl",
    description: "Roasted sweet potato, greens, and grains in a nutty tahini sauce.",
    image: "images/sweetpotato bowl.jpg",
    alt: "Sweet potato grain bowl",
    ingredients: [
      "2 sweet potatoes, cubed",
      "1 cup cooked farro or brown rice",
      "1 cup baby spinach",
      "2 tbsp tahini",
      "1 tbsp lemon juice",
      "1 tbsp olive oil"
    ],
    nutrition: ["Calories 370", "Fat 16g", "Carbs 45g", "Protein 8g"],
    directions: [
      "Roast sweet potato until tender and browned.",
      "Whisk tahini with lemon juice, water, salt, and pepper.",
      "Layer grains, greens, and roasted sweet potato.",
      "Drizzle with tahini sauce and serve."
    ],
    notes: "Feel free to swap farro for quinoa or bulgur.",
    info: { prep: "15 min", cook: "35 min", serves: "2", difficulty: "Medium" },
    related: ["quinoa-harvest-salad", "zesty-quinoa-salad", "baked-sweet-potato-fries"]
  },
  "spaghetti-bolognese": {
    title: "Spaghetti Bolognese",
    description: "Rich meat sauce tossed with al dente spaghetti and finished with parmesan.",
    image: "images/spagheti.jpg",
    alt: "Spaghetti Bolognese",
    ingredients: [
      "400g spaghetti",
      "500g ground beef",
      "1 onion, chopped",
      "2 cloves garlic",
      "400g canned tomatoes",
      "2 tbsp tomato paste"
    ],
    nutrition: ["Calories 560", "Fat 22g", "Carbs 60g", "Protein 28g"],
    directions: [
      "Cook spaghetti until al dente.",
      "Sauté onion and garlic, then brown the beef.",
      "Add tomatoes and paste, simmer for 20 minutes.",
      "Toss sauce with pasta and top with parmesan."
    ],
    notes: "Let the sauce simmer longer for deeper flavor.",
    info: { prep: "15 min", cook: "30 min", serves: "4", difficulty: "Medium" },
    related: ["lemon-herb-salmon", "chicken-pot-pie", "classic-tiramisu"]
  },
  "lemon-herb-salmon": {
    title: "Lemon Herb Salmon",
    description: "Juicy salmon fillets with zesty herbs, served with roasted vegetables.",
    image: "images/salmon.jpg",
    alt: "Lemon herb salmon",
    ingredients: [
      "4 salmon fillets",
      "2 lemons",
      "2 tbsp fresh parsley",
      "1 tbsp olive oil",
      "1 tsp dried thyme",
      "Salt and pepper"
    ],
    nutrition: ["Calories 410", "Fat 26g", "Carbs 4g", "Protein 36g"],
    directions: [
      "Preheat oven to 200°C / 400°F.",
      "Place salmon on a baking sheet and drizzle with olive oil.",
      "Top with lemon slices, parsley, thyme, salt, and pepper.",
      "Roast for 12–15 minutes until salmon flakes easily."
    ],
    notes: "Serve with your favorite roasted or steamed vegetables.",
    info: { prep: "10 min", cook: "15 min", serves: "4", difficulty: "Easy" },
    related: ["tomato-basil-soup", "quinoa-harvest-salad", "iced-cold-brew"]
  },
  "matoke-stew": {
    title: "Matoke Stew",
    description: "Plantains simmered in coconut tomato sauce with chicken and warm spice notes.",
    image: "images/matoke.jpg",
    alt: "Matoke stew",
    ingredients: [
      "4 green plantains",
      "2 chicken thighs",
      "1 onion, chopped",
      "2 tomatoes, chopped",
      "1 cup coconut milk",
      "1 tsp curry powder"
    ],
    nutrition: ["Calories 420", "Fat 22g", "Carbs 35g", "Protein 16g"],
    directions: [
      "Sauté onion and spices until fragrant.",
      "Add chicken, tomatoes, and coconut milk, simmer for 20 minutes.",
      "Stir in sliced plantains and cook until tender.",
      "Season with salt and serve warm."
    ],
    notes: "Swap chicken for beef or tofu if preferred.",
    info: { prep: "20 min", cook: "35 min", serves: "4", difficulty: "Medium" },
    related: ["nyama-choma-bowl", "sweet-potato-grain-bowl", "avocado-kale-salad"]
  },
  "mushroom-risotto": {
    title: "Mushroom Risotto",
    description: "Creamy risotto with wild mushrooms, parmesan, and fresh thyme.",
    image: "images/mushroom risotto.jpg",
    alt: "Mushroom risotto",
    ingredients: [
      "1 1/2 cups arborio rice",
      "2 cups mushrooms",
      "1 onion, chopped",
      "4 cups vegetable broth",
      "1/2 cup parmesan",
      "2 tbsp butter"
    ],
    nutrition: ["Calories 340", "Fat 14g", "Carbs 40g", "Protein 10g"],
    directions: [
      "Sauté onion and mushrooms in butter.",
      "Stir in rice until translucent.",
      "Ladle in warm broth one cup at a time while stirring.",
      "Finish with parmesan and thyme."
    ],
    notes: "Use a gentle simmer and stir constantly for a smooth texture.",
    info: { prep: "15 min", cook: "25 min", serves: "4", difficulty: "Medium" },
    related: ["spaghetti-bolognese", "classic-tiramisu", "berry-almond-tart"]
  },
  "chicken-pot-pie": {
    title: "Chicken Pot Pie",
    description: "Comforting pie filled with chicken, vegetables, and flaky pastry.",
    image: "images/chicken potpie.jpg",
    alt: "Chicken pot pie",
    ingredients: [
      "2 cups cooked chicken",
      "1 cup peas and carrots",
      "1/2 cup milk",
      "1/4 cup flour",
      "1 sheet puff pastry",
      "1 tbsp butter"
    ],
    nutrition: ["Calories 520", "Fat 28g", "Carbs 42g", "Protein 22g"],
    directions: [
      "Make a roux with butter and flour, then whisk in milk.",
      "Stir in chicken and vegetables until thickened.",
      "Pour filling into a baking dish and top with puff pastry.",
      "Bake until the crust is golden and bubbling."
    ],
    notes: "Brush the crust with egg wash for a shiny finish.",
    info: { prep: "20 min", cook: "30 min", serves: "4", difficulty: "Medium" },
    related: ["spaghetti-bolognese", "lemon-herb-salmon", "honey-walnut-danish"]
  },
  "classic-tiramisu": {
    title: "Classic Tiramisu",
    description: "Layered espresso-soaked ladyfingers and mascarpone for an elegant dessert finish.",
    image: "images/tiramisu.jpg",
    alt: "Classic Tiramisu",
    ingredients: [
      "200g ladyfingers",
      "1 cup espresso",
      "250g mascarpone",
      "2 eggs",
      "1/4 cup sugar",
      "Cocoa powder"
    ],
    nutrition: ["Calories 390", "Fat 24g", "Carbs 32g", "Protein 8g"],
    directions: [
      "Separate eggs and whisk yolks with sugar.",
      "Fold mascarpone into the yolk mixture.",
      "Dip ladyfingers in espresso and layer with cream.",
      "Chill for at least 4 hours and dust with cocoa."
    ],
    notes: "Use fresh espresso for the best coffee flavor.",
    info: { prep: "20 min", cook: "0 min", serves: "6", difficulty: "Medium" },
    related: ["berry-almond-tart", "dark-chocolate-mousse", "honey-panna-cotta"]
  },
  "berry-almond-tart": {
    title: "Berry Almond Tart",
    description: "Sweet berries nestled in a tender almond crust with crème fraîche.",
    image: "images/almond tart.jpg",
    alt: "Berry almond tart",
    ingredients: [
      "1 tart crust",
      "1 cup mixed berries",
      "1/2 cup almond meal",
      "1/4 cup sugar",
      "1 egg",
      "1/2 cup crème fraîche"
    ],
    nutrition: ["Calories 320", "Fat 18g", "Carbs 32g", "Protein 6g"],
    directions: [
      "Press crust into a tart pan and prebake.",
      "Mix almond meal, sugar, and egg for the filling.",
      "Spread filling in the crust and top with berries.",
      "Bake until the crust is golden and berries are bubbling."
    ],
    notes: "Let the tart cool before adding crème fraîche for a clean slice.",
    info: { prep: "20 min", cook: "35 min", serves: "8", difficulty: "Medium" },
    related: ["classic-tiramisu", "caramel-apple-crumble", "berry-yogurt-parfait"]
  },
  "caramel-apple-crumble": {
    title: "Caramel Apple Crumble",
    description: "Warm apple filling topped with crunchy oat crumble and caramel drizzle.",
    image: "images/apple crumble.jpg",
    alt: "Caramel apple crumble",
    ingredients: [
      "4 apples, sliced",
      "1/2 cup brown sugar",
      "1 cup oats",
      "1/2 cup flour",
      "1/4 cup butter",
      "1/2 tsp cinnamon"
    ],
    nutrition: ["Calories 350", "Fat 14g", "Carbs 52g", "Protein 4g"],
    directions: [
      "Toss apples with cinnamon and sugar and place in a baking dish.",
      "Mix oats, flour, butter, and sugar until crumbly.",
      "Sprinkle crumble over the apples.",
      "Bake until the topping is golden and apples are tender."
    ],
    notes: "Serve with vanilla ice cream for a cozy dessert.",
    info: { prep: "15 min", cook: "35 min", serves: "6", difficulty: "Easy" },
    related: ["classic-tiramisu", "dark-chocolate-mousse", "honey-walnut-danish"]
  },
  "dark-chocolate-mousse": {
    title: "Dark Chocolate Mousse",
    description: "Silky mousse with deep chocolate flavor and a light whipped topping.",
    image: "images/chocolate mousse.jpg",
    alt: "Dark chocolate mousse",
    ingredients: [
      "200g dark chocolate",
      "3 eggs, separated",
      "1/4 cup sugar",
      "1 cup cream",
      "1 tsp vanilla extract"
    ],
    nutrition: ["Calories 280", "Fat 21g", "Carbs 20g", "Protein 5g"],
    directions: [
      "Melt chocolate gently and let cool slightly.",
      "Whip egg whites until stiff peaks form.",
      "Fold yolks and chocolate, then fold in whipped cream.",
      "Chill until set and serve with berries."
    ],
    notes: "Use chocolate with at least 70% cocoa for rich flavor.",
    info: { prep: "20 min", cook: "0 min", serves: "4", difficulty: "Medium" },
    related: ["classic-tiramisu", "honey-panna-cotta", "hazelnut-chocolate-croissants"]
  },
  "honey-panna-cotta": {
    title: "Honey Panna Cotta",
    description: "Delicate cream dessert sweetened with honey and topped with berries.",
    image: "images/pana cotta.jpg",
    alt: "Honey panna cotta",
    ingredients: [
      "2 cups cream",
      "1/2 cup milk",
      "1/3 cup honey",
      "2 tsp gelatin",
      "1 tsp vanilla extract",
      "Fresh berries"
    ],
    nutrition: ["Calories 310", "Fat 24g", "Carbs 20g", "Protein 4g"],
    directions: [
      "Heat cream, milk, vanilla, and honey until just warm.",
      "Stir in dissolved gelatin until fully combined.",
      "Pour into molds and chill until firm.",
      "Unmold and top with fresh berries."
    ],
    notes: "Use local honey and berries for the best natural sweetness.",
    info: { prep: "15 min", cook: "10 min", serves: "4", difficulty: "Easy" },
    related: ["dark-chocolate-mousse", "berry-almond-tart", "citrus-refresher"]
  },
  "cinnamon-swirl-muffins": {
    title: "Cinnamon Swirl Muffins",
    description: "Soft muffins swirled with cinnamon sugar and finished with a warm glaze.",
    image: "images/cinammon muffins.jpg",
    alt: "Cinnamon swirl muffins",
    ingredients: [
      "2 cups flour",
      "1 cup sugar",
      "2 tsp baking powder",
      "1 cup milk",
      "1 egg",
      "1/4 cup melted butter",
      "1 tbsp cinnamon"
    ],
    nutrition: ["Calories 320", "Fat 12g", "Carbs 48g", "Protein 5g"],
    directions: [
      "Mix flour, sugar, baking powder, and salt.",
      "Whisk milk, egg, and butter, then combine with dry ingredients.",
      "Spoon batter into muffin tin and swirl cinnamon sugar in each cup.",
      "Bake until the muffins are golden and a toothpick comes out clean."
    ],
    notes: "Serve warm with a drizzle of vanilla glaze.",
    info: { prep: "10 min", cook: "20 min", serves: "12", difficulty: "Easy" },
    related: ["almond-banana-pancakes", "cardamom-coconut-buns", "honey-walnut-danish"]
  },
  "cardamom-coconut-buns": {
    title: "Cardamom Coconut Buns",
    description: "Flaky buns kissed with cardamom and shredded coconut.",
    image: "images/cardamon bun.jpg",
    alt: "Cardamom coconut buns",
    ingredients: [
      "3 cups flour",
      "1/2 cup sugar",
      "2 tsp cardamom",
      "1/2 cup coconut milk",
      "1 packet yeast",
      "1/4 cup butter"
    ],
    nutrition: ["Calories 310", "Fat 10g", "Carbs 48g", "Protein 6g"],
    directions: [
      "Make a dough with flour, sugar, yeast, and coconut milk.",
      "Let rise until doubled.",
      "Shape into buns, sprinkle with coconut, and bake until golden.",
      "Brush with melted butter before serving."
    ],
    notes: "These buns are best eaten fresh from the oven.",
    info: { prep: "20 min", cook: "18 min", serves: "8", difficulty: "Medium" },
    related: ["cinnamon-swirl-muffins", "hazelnut-chocolate-croissants", "honey-walnut-danish"]
  },
  "apricot-oat-scones": {
    title: "Apricot Oat Scones",
    description: "Warm scones studded with dried apricots and golden oats.",
    image: "images/oat scones.jpg",
    alt: "Apricot oat scones",
    ingredients: [
      "2 cups flour",
      "1 cup oats",
      "1/3 cup sugar",
      "1 cup dried apricots",
      "1/2 cup butter",
      "3/4 cup milk"
    ],
    nutrition: ["Calories 290", "Fat 12g", "Carbs 42g", "Protein 5g"],
    directions: [
      "Mix flour, oats, sugar, and baking powder.",
      "Cut in butter until the mixture resembles crumbs.",
      "Stir in apricots and milk, then shape into rounds.",
      "Bake until lightly golden."
    ],
    notes: "Brush tops with milk or egg wash for a richer color.",
    info: { prep: "15 min", cook: "18 min", serves: "8", difficulty: "Easy" },
    related: ["cinnamon-swirl-muffins", "berry-yogurt-parfait", "honey-panna-cotta"]
  },
  "hazelnut-chocolate-croissants": {
    title: "Hazelnut Chocolate Croissants",
    description: "Buttery croissants filled with melted hazelnut chocolate.",
    image: "images/Hazelnut Chocolate Croissants.jpg",
    alt: "Hazelnut chocolate croissants",
    ingredients: [
      "1 sheet puff pastry",
      "1/2 cup hazelnut spread",
      "1 egg",
      "1 tbsp sugar",
      "1 tbsp milk"
    ],
    nutrition: ["Calories 360", "Fat 22g", "Carbs 36g", "Protein 5g"],
    directions: [
      "Cut puff pastry into triangles.",
      "Spread hazelnut spread on each triangle and roll up.",
      "Brush with egg wash and bake until golden.",
      "Dust with powdered sugar before serving."
    ],
    notes: "Serve warm so the chocolate is gooey and soft.",
    info: { prep: "10 min", cook: "18 min", serves: "6", difficulty: "Medium" },
    related: ["cardamom-coconut-buns", "dark-chocolate-mousse", "classic-tiramisu"]
  },
  "honey-walnut-danish": {
    title: "Honey Walnut Danish",
    description: "Flaky pastry layered with honey, nuts, and a caramel glaze.",
    image: "images/Honey Walnut Danish.jpg",
    alt: "Honey walnut danish",
    ingredients: [
      "1 sheet puff pastry",
      "1/2 cup chopped walnuts",
      "2 tbsp honey",
      "1 egg",
      "1 tbsp milk"
    ],
    nutrition: ["Calories 340", "Fat 18g", "Carbs 38g", "Protein 5g"],
    directions: [
      "Fold pastry around walnuts and drizzle with honey.",
      "Brush with egg wash and bake until puffed.",
      "Glaze with extra honey when warm.",
      "Serve fresh from the oven."
    ],
    notes: "For extra crispness, bake on a preheated baking sheet.",
    info: { prep: "15 min", cook: "20 min", serves: "4", difficulty: "Medium" },
    related: ["apricot-oat-scones", "cinnamon-swirl-muffins", "classic-tiramisu"]
  },
  "iced-cold-brew": {
    title: "Iced Cold Brew",
    description: "Bold cold brew coffee served over ice for a refreshing pick-me-up.",
    image: "images/Iced Cold Brew.jpg",
    alt: "Iced cold brew",
    ingredients: [
      "1/2 cup coarse coffee grounds",
      "4 cups cold water",
      "Ice cubes",
      "Milk or cream optional",
      "Simple syrup optional"
    ],
    nutrition: ["Calories 5", "Fat 0g", "Carbs 0g", "Protein 0g"],
    directions: [
      "Combine coffee grounds and water in a jar.",
      "Steep in the refrigerator for 12–16 hours.",
      "Strain through a fine mesh or cheesecloth.",
      "Serve over ice with milk or sweetener if desired."
    ],
    notes: "Use a dark roast for the most flavorful cold brew.",
    info: { prep: "5 min", cook: "12 hr", serves: "4", difficulty: "Easy" },
    related: ["spiced-chai-latte", "mango-ginger-smoothie", "citrus-refresher"]
  },
  "mango-ginger-smoothie": {
    title: "Mango Ginger Smoothie",
    description: "Fresh mango blended with ginger and creamy almond milk.",
    image: "images/Mango Ginger Smoothie.jpg",
    alt: "Mango ginger smoothie",
    ingredients: [
      "1 ripe mango",
      "1/2 cup almond milk",
      "1 tsp grated ginger",
      "1/2 banana",
      "1 tsp honey"
    ],
    nutrition: ["Calories 220", "Fat 6g", "Carbs 36g", "Protein 3g"],
    directions: [
      "Combine all ingredients in a blender.",
      "Blend until smooth and creamy.",
      "Pour into a glass and garnish with mango slices.",
      "Serve chilled."
    ],
    notes: "Add a few ice cubes for a thicker smoothie.",
    info: { prep: "5 min", cook: "0 min", serves: "2", difficulty: "Easy" },
    related: ["iced-cold-brew", "berry-yogurt-parfait", "avocado-kale-salad"]
  },
  "spiced-chai-latte": {
    title: "Spiced Chai Latte",
    description: "Warm chai steeped with cinnamon, cloves, and creamy milk.",
    image: "images/Spiced Chai Latte.jpg",
    alt: "Spiced chai latte",
    ingredients: [
      "2 black tea bags",
      "1 cup milk",
      "1 cinnamon stick",
      "2 cardamom pods",
      "2 cloves",
      "1 tbsp honey"
    ],
    nutrition: ["Calories 140", "Fat 5g", "Carbs 18g", "Protein 5g"],
    directions: [
      "Simmer milk with spices for 5 minutes.",
      "Add tea bags and steep for 3 minutes.",
      "Strain into cups and sweeten with honey.",
      "Serve warm."
    ],
    notes: "Use whole milk for a richer latte.",
    info: { prep: "5 min", cook: "10 min", serves: "2", difficulty: "Easy" },
    related: ["iced-cold-brew", "almond-milk-latte", "mandazi-chai-brunch"]
  },
  "almond-milk-latte": {
    title: "Almond Milk Latte",
    description: "Smooth espresso with steamed almond milk and a touch of vanilla.",
    image: "images/Almond Milk Latte.jpg",
    alt: "Almond milk latte",
    ingredients: [
      "1 shot espresso",
      "1 cup almond milk",
      "1 tsp vanilla syrup",
      "Cinnamon for garnish"
    ],
    nutrition: ["Calories 80", "Fat 3g", "Carbs 10g", "Protein 2g"],
    directions: [
      "Brew espresso and set aside.",
      "Steam almond milk until frothy.",
      "Pour milk over espresso and stir in vanilla.",
      "Sprinkle with cinnamon and serve."
    ],
    notes: "Try coconut milk if you want a sweeter dairy-free latte.",
    info: { prep: "5 min", cook: "5 min", serves: "1", difficulty: "Easy" },
    related: ["spiced-chai-latte", "iced-cold-brew", "citrus-refresher"]
  },
  "citrus-refresher": {
    title: "Citrus Refresher",
    description: "Light citrus soda with ginger, mint, and a splash of honey.",
    image: "images/Citrus Refresher.jpg",
    alt: "Citrus refresher drink",
    ingredients: [
      "1 orange",
      "1 lemon",
      "1 sprig mint",
      "1 tsp honey",
      "Sparkling water",
      "1 slice ginger"
    ],
    nutrition: ["Calories 60", "Fat 0g", "Carbs 15g", "Protein 0g"],
    directions: [
      "Juice the orange and lemon.",
      "Muddle mint and ginger with honey.",
      "Stir in citrus juice and top with sparkling water.",
      "Serve over ice."
    ],
    notes: "Adjust the honey to taste for a lighter or sweeter drink.",
    info: { prep: "5 min", cook: "0 min", serves: "2", difficulty: "Easy" },
    related: ["mango-ginger-smoothie", "tomato-basil-soup", "honey-panna-cotta"]
  },
  "avocado-kale-salad": {
    title: "Avocado Kale Salad",
    description: "A crisp salad with creamy avocado, toasted seeds, and bright lemon vinaigrette.",
    image: "images/Avocado Kale Salad.jpg",
    alt: "Avocado kale salad",
    ingredients: [
      "3 cups chopped kale",
      "1 avocado, sliced",
      "2 tbsp pumpkin seeds",
      "1 lemon, juiced",
      "1 tbsp olive oil",
      "Salt and pepper"
    ],
    nutrition: ["Calories 220", "Fat 16g", "Carbs 14g", "Protein 5g"],
    directions: [
      "Massage kale with lemon juice and olive oil.",
      "Toss in avocado and pumpkin seeds.",
      "Season with salt and pepper.",
      "Serve immediately while the greens are tender."
    ],
    notes: "Add crumbled feta or grilled chicken for a heartier salad.",
    info: { prep: "10 min", cook: "0 min", serves: "2", difficulty: "Easy" },
    related: ["quinoa-harvest-salad", "grilled-chicken-wrap", "citrus-yogurt-parfait"]
  },
  "berry-yogurt-parfait": {
    title: "Berry Yogurt Parfait",
    description: "Layers of creamy yogurt, berries, and granola make a bright, healthy snack.",
    image: "images/Berry Yogurt Parfait.jpg",
    alt: "Berry yogurt parfait",
    ingredients: [
      "2 cups yogurt",
      "1 cup mixed berries",
      "1/2 cup granola",
      "1 tbsp honey",
      "Fresh mint"
    ],
    nutrition: ["Calories 240", "Fat 7g", "Carbs 32g", "Protein 12g"],
    directions: [
      "Layer yogurt, berries, and granola in a glass.",
      "Repeat until the glass is full.",
      "Drizzle with honey.",
      "Garnish with mint and serve."
    ],
    notes: "Use Greek yogurt for extra protein and richness.",
    info: { prep: "5 min", cook: "0 min", serves: "2", difficulty: "Easy" },
    related: ["citrus-yogurt-parfait", "almond-banana-pancakes", "zesty-quinoa-salad"]
  },
  "lentil-veggie-bowl": {
    title: "Lentil Veggie Bowl",
    description: "Warm lentils, roasted vegetables, and herbs create a filling bowl.",
    image: "images/veggie bowl.jpg",
    alt: "Lentil veggie bowl",
    ingredients: [
      "1 cup cooked lentils",
      "1 cup roasted vegetables",
      "1/4 cup chopped parsley",
      "1 tbsp olive oil",
      "1 lemon, juiced",
      "Salt and pepper"
    ],
    nutrition: ["Calories 320", "Fat 10g", "Carbs 44g", "Protein 14g"],
    directions: [
      "Toss lentils with roasted vegetables.",
      "Whisk lemon juice, olive oil, salt, and pepper.",
      "Pour dressing over the bowl and toss.",
      "Top with parsley and serve warm."
    ],
    notes: "Use any seasonal vegetables you have on hand.",
    info: { prep: "10 min", cook: "20 min", serves: "2", difficulty: "Easy" },
    related: ["avocado-kale-salad", "zesty-quinoa-salad", "sweet-potato-grain-bowl"]
  },
  "zesty-quinoa-salad": {
    title: "Zesty Quinoa Salad",
    description: "Quinoa tossed with citrus, herbs, and crisp vegetables.",
    image: "images/Zesty Quinoa Salad.jpg",
    alt: "Zesty quinoa salad",
    ingredients: [
      "1 cup cooked quinoa",
      "1 cucumber, diced",
      "1 red pepper, diced",
      "1/4 cup chopped parsley",
      "1 orange, juiced",
      "1 tbsp olive oil"
    ],
    nutrition: ["Calories 280", "Fat 10g", "Carbs 36g", "Protein 8g"],
    directions: [
      "Combine quinoa and chopped vegetables.",
      "Whisk orange juice with olive oil and herbs.",
      "Pour dressing over salad and toss.",
      "Chill briefly before serving."
    ],
    notes: "A sprinkle of feta or toasted nuts adds extra texture.",
    info: { prep: "15 min", cook: "0 min", serves: "3", difficulty: "Easy" },
    related: ["quinoa-harvest-salad", "sweet-potato-grain-bowl", "berry-yogurt-parfait"]
  },
  "baked-sweet-potato-fries": {
    title: "Baked Sweet Potato Fries",
    description: "Crisp roasted sweet potato fries seasoned with smoked paprika.",
    image: "images/Baked Sweet Potato Fries.jpg",
    alt: "Baked sweet potato fries",
    ingredients: [
      "2 sweet potatoes",
      "1 tbsp olive oil",
      "1 tsp smoked paprika",
      "1/2 tsp garlic powder",
      "Salt and pepper"
    ],
    nutrition: ["Calories 180", "Fat 7g", "Carbs 28g", "Protein 2g"],
    directions: [
      "Toss sweet potato sticks with oil and spices.",
      "Spread evenly on a baking sheet.",
      "Bake at 220°C / 430°F for 20–25 minutes.",
      "Flip halfway through until golden and crisp."
    ],
    notes: "Soak the fries briefly before baking for an extra crisp finish.",
    info: { prep: "10 min", cook: "25 min", serves: "3", difficulty: "Easy" },
    related: ["sweet-potato-grain-bowl", "grilled-chicken-wrap", "avocado-kale-salad"]
  }
  ,
  "savory-shakshuka-bowl": {
    title: "Savory Shakshuka Bowl",
    description: "Spiced tomato and pepper sauce with eggs, served with crusty bread.",
    image: "images/shakshuka.jpg",
    alt: "Savory shakshuka bowl",
    ingredients: [
      "2 tbsp olive oil",
      "1 onion, diced",
      "2 bell peppers, sliced",
      "4 cloves garlic, minced",
      "1 tsp smoked paprika",
      "1 tsp ground cumin",
      "1 can (400g) crushed tomatoes",
      "4 eggs",
      "Fresh parsley for garnish"
    ],
    nutrition: ["Calories 320", "Fat 18g", "Carbs 20g", "Protein 14g"],
    directions: [
      "Heat oil and sauté onion and peppers until softened.",
      "Add garlic, paprika, and cumin and cook 1 minute.",
      "Pour in tomatoes, simmer 10 minutes until saucy.",
      "Make wells and crack eggs into the sauce; cover and cook until eggs are set.",
      "Garnish with parsley and serve with crusty bread."
    ],
    notes: "For extra heat add a pinch of red pepper flakes.",
    info: { prep: "10 min", cook: "20 min", serves: "2-3", difficulty: "Easy" },
    related: ["mandazi-chai-brunch", "savory-spinach-frittata", "grilled-chicken-wrap"]
  },
  "truffle-mushroom-pasta": {
    title: "Truffle Mushroom Pasta",
    description: "Creamy pasta tossed with wild mushrooms and a hint of truffle oil.",
    image: "images/truffle pasta.jpg",
    alt: "Truffle mushroom pasta",
    ingredients: [
      "300g pasta",
      "2 tbsp olive oil",
      "300g mixed mushrooms",
      "2 cloves garlic, minced",
      "1/2 cup cream",
      "1 tbsp truffle oil (optional)",
      "Parmesan for serving"
    ],
    nutrition: ["Calories 520", "Fat 22g", "Carbs 60g", "Protein 15g"],
    directions: [
      "Cook pasta until al dente.",
      "Sauté mushrooms and garlic in olive oil until golden.",
      "Stir in cream and a splash of pasta water, toss with pasta.",
      "Finish with truffle oil and grated Parmesan."
    ],
    notes: "Truffle oil is optional but elevates the flavor; a little goes a long way.",
    info: { prep: "10 min", cook: "20 min", serves: "4", difficulty: "Easy" },
    related: ["mushroom-risotto", "spaghetti-bolognese", "classic-tiramisu"]
  },
  "espresso-velvet-martini": {
    title: "Espresso Velvet Martini",
    description: "Smooth evening cocktail with deep espresso and chocolate notes.",
    image: "images/velvet martini.jpg",
    alt: "Espresso velvet martini",
    ingredients: [
      "1 shot espresso",
      "45ml vodka",
      "15ml coffee liqueur",
      "Ice",
      "Cocoa powder or coffee beans for garnish"
    ],
    nutrition: ["Calories 160", "Fat 0g", "Carbs 6g", "Protein 0g"],
    directions: [
      "Shake espresso, vodka, and coffee liqueur with ice until frothy.",
      "Strain into a chilled martini glass.",
      "Garnish with cocoa powder or a few coffee beans."
    ],
    notes: "Use fresh, hot espresso for the best crema when shaking.",
    info: { prep: "5 min", cook: "0 min", serves: "1", difficulty: "Easy" },
    related: ["iced-cold-brew", "almond-milk-latte", "dark-chocolate-mousse"]
  },
  "slow-braised-short-ribs": {
    title: "Slow-Braised Short Ribs with Red Wine Jus",
    description: "Fork-tender short ribs braised low and slow in red wine and beef stock.",
    image: "images/short rib.jpg",
    alt: "Slow braised short ribs",
    ingredients: [
      "2 kg beef short ribs",
      "Salt and freshly ground black pepper",
      "2 tbsp olive oil",
      "1 onion, diced",
      "2 carrots, chopped",
      "2 celery stalks, chopped",
      "3 cloves garlic, smashed",
      "2 cups red wine",
      "4 cups beef stock",
      "2 sprigs fresh rosemary",
      "2 bay leaves"
    ],
    nutrition: ["Calories 650", "Fat 45g", "Carbs 8g", "Protein 46g"],
    directions: [
      "Preheat oven to 160°C / 325°F.",
      "Season ribs with salt and pepper, sear in hot oil until browned on all sides; set aside.",
      "Sauté onion, carrot, and celery until softened; add garlic and cook 1 minute.",
      "Pour in red wine and reduce by half, scraping up browned bits.",
      "Return ribs to the pot, add beef stock, rosemary, and bay leaves; bring to a simmer.",
      "Cover and braise in the oven for 3 to 3.5 hours until tender.",
      "Remove ribs and strain cooking liquid; reduce the liquid to a saucy jus and season to taste.",
      "Serve ribs with the red wine jus and creamy mashed potatoes or polenta."
    ],
    notes: "For best flavor, braise low and slow and rest the meat before serving.",
    info: { prep: "30 min", cook: "3 hr", serves: "4", difficulty: "Medium" },
    related: ["spaghetti-bolognese", "lemon-herb-salmon", "chicken-pot-pie"]
  }
};

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function setRecipeLinks() {
  document.querySelectorAll('.recipe-card').forEach(card => {
    const title = card.dataset.title;
    const link = card.querySelector('a[href^="recipe.html"]');
    if (!title || !link) return;
    link.href = `recipe.html?id=${slugify(title)}`;
  });
}

function renderList(items, elementId, tagName = 'li') {
  const container = document.getElementById(elementId);
  if (!container) return;
  container.innerHTML = '';
  items.forEach(item => {
    const element = document.createElement(tagName);
    element.textContent = item;
    container.appendChild(element);
  });
}

function getRecipeFromUrl() {
  const id = new URLSearchParams(window.location.search).get('id');
  return recipesData[id] || null;
}

function populateRecipePage() {
  const recipe = getRecipeFromUrl() || recipesData[Object.keys(recipesData)[0]];
  if (!recipe) return;

  document.getElementById('recipe-image').src = recipe.image;
  document.getElementById('recipe-image').alt = recipe.alt;
  const heroSection = document.querySelector('.recipe-hero');
  if (heroSection) {
    heroSection.style.backgroundImage = `linear-gradient(180deg, rgba(250,249,246,0.38), rgba(58,77,57,0.18)), url('${recipe.image}')`;
    heroSection.classList.add('hero-bg-loaded');
  }
  document.getElementById('recipe-title').textContent = recipe.title;
  document.getElementById('recipe-description').textContent = recipe.description;
  document.getElementById('prep-time').textContent = recipe.info.prep;
  document.getElementById('cook-time').textContent = recipe.info.cook;
  document.getElementById('serves').textContent = recipe.info.serves;
  renderList(recipe.ingredients, 'ingredients-list');
  renderList(recipe.nutrition, 'nutrition-list');
  renderList(recipe.directions, 'directions-list', 'li');
  document.getElementById('recipe-notes').textContent = recipe.notes;
  document.getElementById('info-prep').textContent = recipe.info.prep;
  document.getElementById('info-cook').textContent = recipe.info.cook;
  document.getElementById('info-serves').textContent = recipe.info.serves;
  document.getElementById('info-difficulty').textContent = recipe.info.difficulty;
  document.title = `${recipe.title} | Annie's Kitchen`;

  const related = recipe.related || [];
  const relatedContainer = document.getElementById('related-recipes');
  if (relatedContainer) {
    relatedContainer.innerHTML = '';
    related.forEach(id => {
      const relatedRecipe = recipesData[id];
      if (!relatedRecipe) return;
      const anchor = document.createElement('a');
      anchor.href = `recipe.html?id=${id}`;
      anchor.textContent = relatedRecipe.title;
      relatedContainer.appendChild(anchor);
    });
  }
}

function initCarousel() {
  if (!carouselTrack || !prevBtn || !nextBtn) return;
  let offset = 0;
  const cardWidth = carouselTrack.querySelector('.recipe-card')?.clientWidth || 0;
  const gap = 24;
  const maxOffset = -(cardWidth + gap) * (carouselTrack.children.length - 1);

  function moveTrack(delta) {
    offset = Math.max(Math.min(offset + delta, 0), maxOffset);
    carouselTrack.style.transform = `translateX(${offset}px)`;
  }

  prevBtn.addEventListener('click', () => moveTrack(cardWidth + gap));
  nextBtn.addEventListener('click', () => moveTrack(-cardWidth - gap));
}

function initFavoriteButtons() {
  document.querySelectorAll('.recipe-card').forEach(card => {
    if (card.querySelector('.favorite-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'favorite-btn';
    btn.setAttribute('aria-label', 'Save recipe');
    btn.innerHTML = '<span aria-hidden="true">♡</span>';
    btn.addEventListener('click', () => btn.classList.toggle('saved'));
    const img = card.querySelector('img');
    if (img && img.parentNode) {
      card.insertBefore(btn, img.nextSibling);
    } else {
      card.appendChild(btn);
    }
  });
}

function handlePrint() {
  window.print();
}

function handleSave() {
  if (!saveRecipeBtn) return;
  saveRecipeBtn.classList.toggle('saved');
  saveRecipeBtn.textContent = saveRecipeBtn.classList.contains('saved') ? 'Saved' : 'Save Favorite';
}

function init() {
  pageBody.classList.add('page-loaded');

  navToggle?.addEventListener('click', toggleNav);
  backTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', updateBackTop);

  filterButtons.forEach(button => button.addEventListener('click', handleFilterClick));
  searchInput?.addEventListener('input', handleSearch);
  loadMoreBtn?.addEventListener('click', () => showCards(3));
  setRecipeLinks();
  if (document.getElementById('recipe-title')) {
    populateRecipePage();
  }

  document.querySelectorAll('.main-nav a').forEach(link => {
    const samePageLink = link.hash && link.href.includes(window.location.pathname);
    if (samePageLink) {
      link.addEventListener('click', event => {
        event.preventDefault();
        smoothScroll(link.hash);
        pageBody.classList.remove('nav-open');
      });
    }
  });

  initFavoriteButtons();
  initCarousel();
  printRecipeBtn?.addEventListener('click', handlePrint);
  saveRecipeBtn?.addEventListener('click', handleSave);

  showCards();
}

window.addEventListener('DOMContentLoaded', init);
