---
title: 丰盛大餐与展示乐事
---

# 丰盛大餐与展示乐事

[模组总览](/guide/survival/mods/) · [查配方](./recipes)

## 1. LargeMeals：先做能吃的“大餐”

### 炖锅是主设备

LargeMeals 的 `recipes/cp/` 配方全部标记为 `cooking_pot`，包括 `chicken_curry`、`cod_deluxe`、`hearty_lunch`、`omurice`、`pasta_with_mushroom_sauce`、`mushroom_pot_pie`、`potato_soup`、`pufferfish_broth`、`red_soup`、`rice_pudding`、`sweet_berry_custard`、`tomato_egg_soup` 等。先把炖锅放在热源上，再按配方书的 3×3 输入摆放。

### 可复现示例：蛋包饭（omurice）

行为包有两套 `largemeals:omurice` / `omurice1` 配方，分别兼容整鸡+整卷心菜，以及鸡肉块+卷心菜叶：

| 位置 | 整鸡版 | 鸡肉丁版 |
| --- | --- | --- |
| 上排 | 稻米、生鸡肉、鸡蛋 | 稻米、生鸡肉丁、鸡蛋 |
| 中排 | 奶桶、胡萝卜、卷心菜 | 奶瓶、胡萝卜、卷心菜叶 |
| 下排 | 碗、空、空 | 碗、空、空 |
| 返回容器 | 空桶 | 玻璃瓶 |

两套都得到可放置的整份蛋包饭。要装盘先分出单份，整块和单份不是同一件物品。不要混搭两列材料。

### 大型方块与切片

LargeMeals 的方块目录包含蘑菇派、蛋包饭和烤羊排架的完整块、切片状态与盘子块（例如 `blocks/mushroom_pie/*slice*.json`、`blocks/omurice/omurice1.json`、`blocks/roasted_mutton_rack/roasted_mutton_rack1.json`）。制作出可放置的大餐后，优先按方块形态放置；取食/破坏时会按当前切片状态掉落对应物品。不要把这些展示块当成普通不可堆叠物品反复合成。

### 其他获取方式

- `recipes/f/cooked_mutton_rack.json` 是熔炉标签配方，用于把 `raw_mutton_rack` 烤成熟羊排架材料。
- `recipes/ct/roasted_mutton_rack_block.json` 是工作台配方，用于把烤羊排架转成可放置方块。
- `recipes/cp/pie/` 下的蘑菇派配方仍要求炖锅；不要用普通工作台替代。

## 2. DisplayDelight：制作盘子，再放入成品

### 空盘配方

- `displaydelight:food_plate`：工作台图案为木台阶“`S S` / ` S `”，产出 **2 个**大盘。
- `displaydelight:small_food_plate`：工作台一行“`SS`”，产出 **2 个**小盘。

配方键使用 `minecraft:wooden_slabs` 标签，因此任意木台阶都可作为 S。

### 放置与取回的真实交互

1. 手持空盘放置到地面，再手持支持的食物对空盘右键。`PlateFood.js` 会根据 `PlatePlaceMap.js` 的映射把空盘替换成对应的 plated 方块，并消耗主手 1 份食物。
2. 先试一份黄金虾炒饭或单份蛋包饭。展示盘只接受已登记的食物，不能把整桌菜或任意原料放上去。
3. 映射中带 `max` 的食物支持叠加：继续对同一盘右键可增加份数，达到上限后不再增加。上限由 `PlatePlaceMap.js` 的 `max` 值决定，不能凭外观猜测。
4. 空手且不潜行右键已摆盘方块，会取下一份食物；若盘上仍有多份，方块状态递减并掉落 1 份，最后一份取走后收回盘子。
5. 破坏摆盘方块时，脚本会按 `displaydelight:plate_food` 状态掉落盘上剩余食物，并额外掉落盘子；空盘则只掉落空盘。请不要在红石活塞/高频破坏器中批量测试，以免掉落堆积。

## 3. 推荐工作流：做菜 → 摆盘 → 取食

1. 用 LargeMeals 的炖锅配方先做成品（例如蛋包饭、土豆汤、蘑菇派、甜浆果奶油）。
2. 工作台用木台阶合成空盘；需要多份同菜时优先准备大盘，切片/单份甜点可用小盘映射。
3. 空盘放地面，手持成品右键；观察方块是否变为对应 `displaydelight:*` 方块。
4. 聚餐时空手右键逐份取食；若要整盘回收，直接挖掉摆盘方块，脚本会同时掉落剩余食物与盘子。

## 4. 故障排查

- **空盘不接受食物**：确认手中是 `PlatePlaceMap.js` 中的完整命名空间物品。仅中文名相同但命名空间不同的物品不会匹配，例如 `largemeals:omurice` 与普通鸡蛋料理不是一回事。
- **只能放 1 份**：该映射的 `max` 可能就是 1；脚本只有在 `max > 1` 时才允许继续叠放。
- **右键马上又触发使用/消耗异常**：脚本用 `platePlacedTicks` 防止同 tick 重复触发；连续点击时留一个 tick 间隔，或先收回手再操作。
- **取食不掉落盘子**：只有最后一份被取走时才恢复空盘；盘上仍有多份时只会减少状态并掉落一份食物。
- **破坏后没掉落**：脚本会检查玩家是否允许有限材料掉落（`hasLimitedMaterials`）。在特殊保护/创造权限环境中，掉落行为可能被权限或服务器规则拦截。
- **LargeMeals 成品做不出**：确认在炖锅而非工作台；蛋包饭还要选择整鸡+整卷心菜+奶桶，或鸡肉块+卷心菜叶+牛奶瓶的完整方案，不要交叉混合。

<GuideMeta />
