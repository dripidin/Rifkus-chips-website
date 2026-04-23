"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

interface Recipe {
  id: string;
  name: string;
  description: string;
  image: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: "Easy" | "Medium" | "Hard";
  ingredients: string[];
  instructions: string[];
  chipFlavor: string;
}

const RECIPES: Recipe[] = [
  {
    id: "nachos-supreme",
    name: "Loaded Nachos Supreme",
    description: "Crispy Rifkus chips topped with melted cheese, jalapeños, and all your favorite fixings. The ultimate party snack.",
    image: "/images/recipes/nachos.jpg",
    prepTime: "15 min",
    cookTime: "10 min",
    servings: 4,
    difficulty: "Easy",
    chipFlavor: "THREE CHEESE",
    ingredients: [
      "1 bag Rifkus Three Cheese Chips",
      "2 cups shredded cheddar cheese",
      "1 cup black beans, drained",
      "1/2 cup jalapeño slices",
      "1/4 cup sour cream",
      "1/4 cup guacamole",
      "2 tbsp fresh cilantro, chopped",
      "1/4 cup salsa",
      "1/2 cup ground beef (optional)",
    ],
    instructions: [
      "Preheat oven to 400°F (200°C). Spread Rifkus Three Cheese Chips evenly on a baking sheet.",
      "If using ground beef, cook it in a skillet over medium heat until browned. Drain excess fat.",
      "Sprinkle shredded cheese evenly over the chips. Add black beans and cooked beef if using.",
      "Bake for 8-10 minutes until cheese is melted and bubbly.",
      "Remove from oven and top with jalapeño slices, sour cream, guacamole, and salsa.",
      "Garnish with fresh cilantro and serve immediately while hot.",
    ],
  },
  {
    id: "chip-crusted-chicken",
    name: "Chip-Crusted Chicken Tenders",
    description: "Golden, crispy chicken tenders coated with crushed Rifkus chips. A crunchy twist on a classic favorite.",
    image: "/images/recipes/chicken.jpg",
    prepTime: "20 min",
    cookTime: "25 min",
    servings: 4,
    difficulty: "Medium",
    chipFlavor: "BEEF CHEDDAR",
    ingredients: [
      "1 lb chicken tenders",
      "1 bag Rifkus Beef Cheddar Chips, crushed",
      "1 cup all-purpose flour",
      "2 eggs, beaten",
      "1 tsp garlic powder",
      "1 tsp paprika",
      "Salt and pepper to taste",
      "Cooking spray or oil for frying",
    ],
    instructions: [
      "Preheat oven to 400°F (200°C). Line a baking sheet with parchment paper.",
      "In a shallow bowl, mix flour, garlic powder, paprika, salt, and pepper.",
      "In another bowl, beat the eggs. In a third bowl, place crushed Rifkus Beef Cheddar Chips.",
      "Dip each chicken tender in flour mixture, then egg, then coat thoroughly with crushed chips.",
      "Place coated tenders on the baking sheet. Spray lightly with cooking spray.",
      "Bake for 20-25 minutes, flipping halfway through, until golden and cooked through.",
      "Serve with your favorite dipping sauce.",
    ],
  },
  {
    id: "ketchup-rings-burger",
    name: "Ultimate Chip Burger",
    description: "Juicy burger topped with melted cheese and crispy Rifkus Ketchup Rings for that extra crunch.",
    image: "/images/recipes/burger.jpg",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: 4,
    difficulty: "Easy",
    chipFlavor: "KETCHUP RINGS",
    ingredients: [
      "4 burger buns",
      "1 lb ground beef",
      "4 slices cheddar cheese",
      "1 bag Rifkus Ketchup Rings Chips",
      "Lettuce, tomato, onion slices",
      "Ketchup and mustard",
      "Salt and pepper to taste",
      "2 tbsp butter for toasting buns",
    ],
    instructions: [
      "Form ground beef into 4 patties. Season generously with salt and pepper.",
      "Heat a grill or skillet over medium-high heat. Cook patties for 4-5 minutes per side.",
      "Add cheese slice to each patty in the last minute of cooking. Cover to melt.",
      "Toast burger buns with butter until golden.",
      "Assemble burgers: bun bottom, lettuce, patty with cheese, tomato, onion.",
      "Top with a generous handful of Rifkus Ketchup Rings Chips.",
      "Add ketchup and mustard, place bun top, and serve.",
    ],
  },
  {
    id: "harissa-dip",
    name: "Harissa Chip Dip",
    description: "Creamy, spicy dip featuring Rifkus Harissa chips. Perfect for parties and game nights.",
    image: "/images/recipes/dip.jpg",
    prepTime: "10 min",
    cookTime: "0 min",
    servings: 8,
    difficulty: "Easy",
    chipFlavor: "HARISSA",
    ingredients: [
      "1 bag Rifkus Harissa Chips, roughly crushed",
      "8 oz cream cheese, softened",
      "1/2 cup sour cream",
      "2 tbsp harissa paste",
      "1 tbsp lemon juice",
      "1 clove garlic, minced",
      "1/4 cup fresh parsley, chopped",
      "Salt to taste",
    ],
    instructions: [
      "In a large bowl, beat cream cheese until smooth.",
      "Add sour cream, harissa paste, lemon juice, and garlic. Mix until well combined.",
      "Fold in crushed Rifkus Harissa chips, reserving some for topping.",
      "Season with salt to taste.",
      "Transfer to a serving bowl and top with reserved crushed chips and parsley.",
      "Serve immediately with vegetable sticks, crackers, or more Rifkus chips.",
    ],
  },
  {
    id: "pizza-rings-melt",
    name: "Pizza Rings Melt",
    description: "Melty, cheesy goodness with Rifkus Pizza Rings. A quick and satisfying snack or meal.",
    image: "/images/recipes/melt.jpg",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 2,
    difficulty: "Easy",
    chipFlavor: "PIZZA RINGS",
    ingredients: [
      "4 slices sourdough bread",
      "1 bag Rifkus Pizza Rings Chips",
      "1 cup mozzarella cheese, shredded",
      "1/2 cup pepperoni slices",
      "1/4 cup marinara sauce",
      "2 tbsp butter",
      "Italian seasoning to taste",
    ],
    instructions: [
      "Preheat oven to 375°F (190°C). Butter one side of each bread slice.",
      "Place bread butter-side down on a baking sheet. Spread marinara on unbuttered side.",
      "Layer mozzarella cheese and pepperoni on each slice.",
      "Top generously with crushed Rifkus Pizza Rings Chips.",
      "Sprinkle with Italian seasoning.",
      "Bake for 10-12 minutes until cheese is melted and bread is crispy.",
      "Serve hot and enjoy the crunch!",
    ],
  },
];

interface RecipeCardProps {
  recipe: Recipe;
  onClick: () => void;
}

function RecipeCard({ recipe, onClick }: RecipeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -12 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className="group cursor-pointer"
      style={{ willChange: 'opacity, transform' }}
    >
      <div 
        className="relative aspect-[4/3] rounded-2xl overflow-hidden border-2 border-brand-blue/20 hover:border-brand-yellow transition-all duration-500 mb-6 shadow-lg hover:shadow-2xl"
      >
        <Image
          src={recipe.image}
          alt={recipe.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
        <div className="absolute top-4 right-4 z-20">
          <span className="font-mono text-[10px] tracking-[0.2em] bg-brand-yellow text-brand-dark px-3 py-1.5 rounded-full uppercase font-bold shadow-lg">
            {recipe.difficulty}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4 z-20">
          <span className="font-heading font-black text-xs text-brand-yellow uppercase tracking-[0.15em] mb-2 block">
            {recipe.chipFlavor}
          </span>
          <h3 className="font-heading font-black text-xl sm:text-2xl text-white leading-tight">
            {recipe.name}
          </h3>
        </div>
      </div>
      <div className="flex items-center justify-between text-sm font-mono text-brand-dark/70">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="text-brand-orange">⏱</span> {recipe.prepTime}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-brand-blue">👥</span> {recipe.servings}
          </span>
        </div>
        <span className="text-brand-yellow font-bold text-xs uppercase tracking-wider group-hover:translate-x-1 transition-transform duration-300">
          View Recipe →
        </span>
      </div>
    </motion.div>
  );
}

interface RecipeModalProps {
  recipe: Recipe | null;
  onClose: () => void;
}

function RecipeModal({ recipe, onClose }: RecipeModalProps) {
  if (!recipe) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/80"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 30, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden bg-brand-neutral rounded-3xl shadow-2xl border border-brand-blue/20"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-12 h-12 flex items-center justify-center bg-brand-dark/80 text-white rounded-full hover:bg-brand-orange transition-all duration-300 shadow-lg"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Hero image */}
          <div className="relative h-64 sm:h-80 lg:h-96">
            <Image
              src={recipe.image}
              alt={recipe.name}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-neutral via-brand-neutral/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 z-10">
              <span className="inline-block font-mono text-[10px] tracking-[0.3em] text-brand-yellow uppercase mb-3">
                RECIPE
              </span>
              <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[0.95] text-brand-dark mb-2">
                {recipe.name}
              </h2>
              <p className="font-accent text-lg text-brand-dark/70 max-w-2xl">
                {recipe.description}
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 lg:p-12 overflow-y-auto max-h-[calc(90vh-24rem)]">
            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              <div className="bg-brand-blue/10 rounded-xl p-4 border border-brand-blue/20">
                <span className="font-mono text-xs tracking-[0.15em] text-brand-blue/70 uppercase block mb-1">Prep</span>
                <span className="font-heading font-bold text-brand-dark">{recipe.prepTime}</span>
              </div>
              <div className="bg-brand-orange/10 rounded-xl p-4 border border-brand-orange/20">
                <span className="font-mono text-xs tracking-[0.15em] text-brand-orange/70 uppercase block mb-1">Cook</span>
                <span className="font-heading font-bold text-brand-dark">{recipe.cookTime}</span>
              </div>
              <div className="bg-brand-yellow/10 rounded-xl p-4 border border-brand-yellow/20">
                <span className="font-mono text-xs tracking-[0.15em] text-brand-yellow/70 uppercase block mb-1">Servings</span>
                <span className="font-heading font-bold text-brand-dark">{recipe.servings}</span>
              </div>
              <div className="bg-brand-dark/10 rounded-xl p-4 border border-brand-dark/20">
                <span className="font-mono text-xs tracking-[0.15em] text-brand-dark/70 uppercase block mb-1">Level</span>
                <span className="font-heading font-bold text-brand-dark">{recipe.difficulty}</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {/* Ingredients */}
              <div>
                <h3 className="font-heading font-black text-2xl text-brand-dark mb-6 flex items-center gap-3">
                  <span className="w-10 h-10 bg-brand-yellow flex items-center justify-center rounded-xl text-brand-dark">
                    🥗
                  </span>
                  Ingredients
                </h3>
                <ul className="space-y-3">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start gap-3 text-brand-dark/80">
                      <span className="w-7 h-7 bg-brand-blue/20 flex items-center justify-center rounded-lg text-brand-blue text-xs font-mono font-bold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="font-accent">{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Instructions */}
              <div>
                <h3 className="font-heading font-black text-2xl text-brand-dark mb-6 flex items-center gap-3">
                  <span className="w-10 h-10 bg-brand-orange flex items-center justify-center rounded-xl text-white">
                    👨‍🍳
                  </span>
                  Instructions
                </h3>
                <ol className="space-y-4">
                  {recipe.instructions.map((instruction, index) => (
                    <li key={index} className="flex items-start gap-4">
                      <span className="w-8 h-8 bg-brand-dark flex items-center justify-center rounded-lg text-white font-heading font-black flex-shrink-0">
                        {index + 1}
                      </span>
                      <p className="font-accent text-brand-dark/80 pt-1 leading-relaxed">{instruction}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Pro tip */}
            <div className="mt-8 pt-8 border-t-2 border-brand-blue/20">
              <div className="bg-brand-yellow/10 rounded-2xl p-6 border border-brand-yellow/20">
                <p className="font-accent text-brand-dark font-medium flex items-center gap-2">
                  <span className="text-xl">💡</span>
                  Pro tip: Use <span className="text-brand-orange font-bold">{recipe.chipFlavor}</span> Rifkus chips for the best results!
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Recipes() {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  return (
    <section
      id="recipes"
      className="relative py-20 sm:py-32 bg-brand-neutral"
      aria-label="Recipes using Rifkus chips"
    >
      {/* Section header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ willChange: 'opacity, transform' }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-xs tracking-[0.3em] text-brand-blue opacity-50">
              03
            </span>
            <div className="h-px flex-1 bg-brand-blue/20" />
          </div>
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] text-brand-dark mb-6">
            COOK WITH <span className="text-brand-orange">RIFKUS</span>
          </h2>
          <p className="font-accent text-[clamp(1rem,1.5vw,1.25rem)] text-brand-dark/70 max-w-2xl leading-relaxed">
            From quick snacks to impressive dinners. Discover delicious recipes featuring your favorite chips.
          </p>
        </motion.div>
      </div>

      {/* Recipe grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {RECIPES.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onClick={() => setSelectedRecipe(recipe)}
            />
          ))}
        </div>
      </div>

      {/* Recipe modal */}
      <AnimatePresence>
        {selectedRecipe && (
          <RecipeModal
            recipe={selectedRecipe}
            onClose={() => setSelectedRecipe(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
