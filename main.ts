// One Pound, One Perfect Banana Cake — writes the recipe to <outputDir>/entry.txt
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const RECIPE = `One Pound Perfect Banana Cake

Need: 1 lb (454g) flour; 1 lb (454g) soft butter; 1 lb (454g) sugar; 1 lb (454g) eggs (~8); 1 lb (454g) very ripe bananas (black-speckled); 2 tsp baking powder; 1 tsp vanilla; 1/2 tsp salt.

Method: 1) Heat oven 350°F/175°C; butter+flour two 9x5-inch loaf pans. 2) Mash bananas. 3) Beat butter+sugar 3 min till pale, fluffy. 4) Beat in eggs 1 by 1, then vanilla, banana. 5) Fold in flour, baking powder, salt till mixed. 6) Divide between pans; bake 55-65 min till golden, springy, skewer with few moist crumbs. Cool 15 min; rack.

Expect: golden crust, soft tender moist crumb, warm caramel-banana aroma.

Variations: A) Choc-walnut: fold in 1/2 cup choc chips + 1/2 cup walnuts. B) Spiced coffee: 2 tsp cinnamon + 1 tbsp espresso; dust cocoa.

Fail-proof tips: 1) Moist crumb: stop once flour vanishes—overmixing toughens gluten. 2) Even rise: room-temp eggs+butter emulsify it, no sunken middle. 3) Banana flavour: black bananas only—more sugar, deeper taste.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), RECIPE, "utf8");
