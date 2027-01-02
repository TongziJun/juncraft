---
title: 捕蟹、下界与末地料理
---

# 捕蟹、下界与末地料理

[模组总览](/guide/survival/mods/) · [查配方](./recipes)

## 1. 蟹农乐事（Crabber's Delight）

### 先做什么

1. 做捕蟹笼：工作台上排「线、木棍、线」，中排「木棍、空、木棍」，下排 3 块橡木台阶。
2. 把笼放在浅水里。以笼为中心的 3×3×3 范围内至少要有 **3 格水方块**。正上方紧贴的锁链只切换外观，不是产出开关。
3. 打开笼子，把生鳕鱼、生鲑鱼、热带鱼或河豚放在首格，后面留空收货。已有专用诱饵桶时，可分别针对蛤蜊、爪兽、螃蟹或虾。空饵也有单独的随机掉落，不保证出指定海鲜。
4. 捞到生虾先留一只做黄金虾炒饭：炖锅首排放米饭、洋葱、生虾，第二排左边放胡萝卜，第三排左边放碗。熟螃蟹可上砧板用刀切成 4 条蟹腿。

### 烹饪路线

1. 需要熟料时才把捕获的原料按 `cooked_*` 熔炉配方烤熟，再作为复合料理输入；例如 `cooked_crab`、`cooked_shrimp`、`cooked_clam_meat` 等均有对应物品定义。
2. 复合菜集中在 `items/food`：`bisque`、`clam_bake`、`clam_chowder`、`seafood_gumbo`、`shrimp_fried_rice`、`surf_and_turf`、`coral_crunch`、`stuffed_nautilus_shell` 等。不要凭菜名猜材料；在游戏内以配方书/农夫乐事炖锅配方为准。
3. 饮品包括 `kelp_shake`、`sea_pickle_juice`、`jar_of_pickles`。需要罐/瓶时先准备对应容器，避免把饮品当作普通固体食物处理。
4. `can.json` 明确是熔炉配方：`crabbersdelight:can` → `minecraft:iron_nugget`。因此空罐不要丢弃，可回炉回收铁粒。

### 常见故障

- **笼子没有链条外观**：检查链条是否正上方一格；脚本只认 `minecraft:chain`，铁栏杆、栅栏或斜向链条都不算。
- **没有收获**：确认水量、首格饵料和剩余槽位，在附近等待，不要反复拆笼。
- **想直接合成成品**：多数海鲜菜是独立 food item，先确认是否需要熟肉/切片或农夫乐事基础食材；不要用同名原版鱼肉替代带命名空间的输入。

## 2. 下界乐事（Nether's Delight）

### 关键材料与工具

下界采集重点是疣猪兽掉落的 `nethersdelight:hoglin_loin`、`hoglin_hide`，以及绯红/诡异菌根。包内还提供铁、金、钻石、下界合金砍刀（`*_machete`）配方；砍刀用于下界材料处理，但食谱本身仍以配方文件要求为准。

### 可复现的填馅疣猪兽流程

1. 击杀疣猪兽取得 `hoglin_loin` 与 `hoglin_hide`；留两份生腰肉，先不要加工成肉排。
2. 在工作台按 `raw_stuffed_hoglin.json` 的 3×3 配方摆放：第一行 `minecraft:warped_roots`、`minecraft:crimson_fungus`、`minecraft:crimson_roots`；第二行 `hoglin_loin`、`hoglin_hide`、`hoglin_loin`；第三行 `farmersdelight:ham`、`farmersdelight:nether_salad`、`farmersdelight:ham`。产出 `nethersdelight:raw_stuffed_hoglin`。
3. 把生填馅疣猪兽放入农夫乐事炖锅，并在同一配方中放入两份 `farmersdelight:nether_salad`（`stuffed_hoglin.json` 的形状为 `ABA`，A=下界沙拉、B=生填馅疣猪兽）。产出 `nethersdelight:stuffed_hoglin`。
4. 放置后的疣猪兽由 `stuffed_hoglin_block`/实体脚本管理切片；脚本会根据方块 `block:slice` 状态切换 0–12 片外观。取食或破坏时若只剩一部分，按当前切片状态处理，不要把它当普通整方块。

### 其他下界料理

炖锅配方目录还包含 `grilled_strider`、`strider_moss_stew`；`warped_moldy_meat` 是熔炉配方（`hoglin_sirloin` → `warped_moldy_meat`）。该食物的脚本效果包含短暂反胃/失明，第一次食用请留意状态栏。

### 常见故障

- **炖锅不出填馅疣猪兽**：确认输入是 `raw_stuffed_hoglin`，不是已加工的 `hoglin_sirloin`；并放入两份 `farmersdelight:nether_salad`。
- **工作台摆不出半成品**：检查是否把 `ham`、`nether_salad` 放在第三行；该 3×3 图案不是无序配方。
- **切片/取食状态异常**：不要用活塞或指令强改切片方块；其脚本会按实体和 `block:slice` 状态同步，破坏后重新放置成品最稳妥。

## 3. 末地乐事（End's Delight）

### 远征采集清单

末地路线需要 紫颂果与紫颂花、龙息、末影人/潜影贝相关掉落，以及龙蛋等稀有材料。包内可核对到的成品包括 `dragon_breath_and_chorus_soup`、`ender_congee`、`bubble_tea`、`chorus_fruit_milk_tea`、`chorus_fruit_wine`、`dragon_breath_soda`、`grilled_shulker`、`dragon_meat_stew`、`steamed_dragon_egg` 等；不同菜品分别分布在工作台、炖锅、熔炉配方目录。

### 龙息紫颂汤（可核对示例）

`recipes/cooking_pot/dragon_breath_and_chorus_soup.json` 明确要求炖锅 3×3：

- 第一行：`minecraft:suspicious_stew`、`minecraft:dragon_breath`、`minecraft:chorus_flower`；
- 第二行：`minecraft:chorus_fruit`、`minecraft:chorus_fruit`、空；
- 第三行：`minecraft:bowl`、空、空。

结果是 `ends_delight:dragon_breath_and_chorus_soup`，并返还 1 个 `minecraft:bowl`。如果结果只有空碗，优先检查龙息、紫颂花和两份紫颂果是否放在正确格子。

### 推荐处理顺序

1. 先在主世界准备炖锅、碗/瓶和基础农夫乐事食材，再进末地；这样不必带着战利品临时找工作台。
2. 末地先采 紫颂果与紫颂花，再按炖锅配方做茶、汤和粥；龙息、龙蛋、潜影贝材料留到确认对应配方后再投入。
3. 需要熟肉时走 `recipes/furnace/` 下的熔炉/烟熏炉配方（如 roasted dragon meat、roasted shulker meat）；不要把“roasted”物品直接当生肉再次加工。

### 常见故障

- **炖锅配方不匹配**：末地乐事的配方标签是 `cooking_pot`，普通工作台不会识别；反之，`chorus_flower_pie`、`assorted_salad` 等工作台配方也不会在炖锅里自动出现。
- **缺少容器**：汤类通常需要碗，茶/酒类需要瓶或牛奶瓶；先看配方 result 是否返还空容器，再决定携带数量。
- **龙息消耗后没有成品**：检查是否误用普通玻璃瓶代替 `minecraft:dragon_breath`，以及 chorus flower 是否放在第一行第三格。

## 4. 远征准备与总排错

- 出发前带：工作台、炖锅、熔炉/烟熏炉燃料、碗与玻璃瓶、剪刀/砍刀、链条和备用箱。
- 物品 ID 以命名空间区分：`crabbersdelight:*`、`nethersdelight:*`、`ends_delight:*` 与 `farmersdelight:*` 不能只看中文名混用。
- 先用常见材料试锅。稀有材料确认产出后再投入，尤其不要用仅有的龙蛋试错。

<GuideMeta />
