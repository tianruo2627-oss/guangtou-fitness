# Codex 出图任务单：全球公认瘦肚子最快的运动

## 一、任务目标与统一规范

请基于下方参考图，按**分步出图门禁（先出样图 → 用户确认后再批量出全量）**生成 **10 张** 用于黑金科技 HUD 健身科普视频（Remotion 1920×1080 横屏模板）的配图素材，包含：
- **A 组（5 张）**：动作目标燃脂/受力肌群局部图（用于视频右上角 `MUSCLE MAP` 小窗）
- **B 组（5 张）**：腰腹减脂效果对比图（用于视频左上角 `FAT LOSS` 对称对比小窗）

### 参考图路径（必须严格锁定角色一致性）
- **主角三视图参考图**：`public/assets/belly-hero-ref.jpg`（与 `public/assets/posture-hero-ref.jpg` 同一主角）
  - 外观锚点：日系精绘精壮男性健身主角，黑色微卷短发 + 前额正中一撮**荧光黄绿挑染**，琥珀色眼睛，脸颊有小块白色创可贴，佩戴银色矩形吊牌项链，身穿**黑底荧光绿条纹无袖运动背心、黑底荧光绿边运动短裤、黑色紧身打底裤、黑底荧光绿条纹护腕、黑绿配色运动鞋**。
  - 注：B 组减脂对比图为清晰展示腹部脂肪/肌肉变化，角色可**赤膊上身（保留完整头部、黑卷发荧光绿挑染、创可贴、银色吊牌项链、黑绿护腕与黑绿运动短裤）**或**卷起黑绿背心下摆露出完整腰腹**，务必保证脸部、发型、配饰和下装与参考图 100% 一致。
- **A 组受力图风格参考**：`public/assets/muscle-map-adductors.jpg`
  - 风格锚点：纯黑背景（`#000000`）+ 高对比度黑白写实日漫排线肌肉质感 + 局部目标肌群炽热琥珀橙红发光高亮。

### 全局硬性约束（所有 10 张图必须遵守）
1. **画幅比例**：全部 **16:9 横构图（`1920×1080`）**，JPG 格式，严格按下方指定文件名保存至 `public/assets/`。
2. **背景要求**：**纯黑实底背景（Pure solid black `#000000`）**，无灰底、无场景杂物、无地板网格、无灰白边框，确保在视频 `mix-blend-mode: lighten` 下零抠图无缝融合。
3. **零文字红线**：画面中**严禁出现任何中文、英文、数字、标签、箭头发光字、勾叉图标或水印**（所有文字、对比角标与标注线均由 Remotion 统一叠加）。
4. **角色一致**：所有图片均严格锁定 `public/assets/belly-hero-ref.jpg` 为唯一主角形象，保持五官、发型挑染、配饰与服装特征高度统一。

---

## 二、分步出图执行门禁（必须严格遵守）

### Step 1：样图试产（先只生成 2 张，完成后停下来等用户审图）
- 仅先生成第 1 个动作对应的 **2 张样图**：
  1. `public/assets/belly-map-01-clap.jpg`（A1 受力图）
  2. `public/assets/belly-compare-01-lower.jpg`（B1 减脂对比图）
- 生成完成后**立即停止**，不要继续生成其余 8 张，向用户汇报文件路径与自检结果，等待用户确认画风、主角一致性、纯黑底与对比清晰度无误。

### Step 2：全量批量生成（仅在用户确认 Step 1 样图通过后执行）
- 沿用与 Step 1 完全一致的画风参数、纯黑底与主角锁定标准，批量生成剩余 8 张图片（`A2~A5` + `B2~B5`），并在全部完成后输出验收记录。

---

## 三、A 组：动作部位受力图（5 张，`MUSCLE MAP` 小窗专用）

> **统一视觉风格**：参考 `public/assets/muscle-map-adductors.jpg` 的黑白高对比写实漫画排线肌肉解剖画风，纯黑背景（`#000000`），对称或清晰局部特写居中构图；在对应目标受力/燃脂肌群区域叠加**炽热琥珀橙红色解剖肌理发光高亮**（glowing amber-orange anatomical muscle highlight），其余部位保持高对比黑白素描排线质感。

| 序号 | 对应动作 | 保存路径 | 画面构图与高亮肌群要求 | 建议英文提示词（Prompt） |
| :--- | :--- | :--- | :--- | :--- |
| **A1**<br>*(Step 1 样图)* | 01 胯下击掌<br>（下腹燃脂+屈髋） | `public/assets/belly-map-01-clap.jpg` | 主角正面腰腹至大腿上段居中特写（穿极简黑色运动短裤轮廓）；高亮**下腹腹直肌（肚脐以下核心区）与双侧髂腰肌/大腿前侧上部** | `Based on the male athlete in belly-hero-ref.jpg and matching the high-contrast monochrome manga sketch style of muscle-map-adductors.jpg. Symmetrical centered front-view close-up anatomical illustration of the muscular male lower abdomen, pelvis, and upper thighs wearing minimalist dark athletic shorts outline, crisp ink cross-hatching muscle definition, glowing amber-orange anatomical highlight specifically on the lower rectus abdominis and bilateral hip flexors / upper front thighs. Pure solid black background (#000000), dramatic rim lighting, no text, no labels, no watermark, 16:9 horizontal 1920x1080 framing.` |
| A2 | 02 提膝下压<br>（腹直肌整体收紧） | `public/assets/belly-map-02-kneepress.jpg` | 主角正面躯干居中特写（胸下缘至髋部）；高亮**完整腹直肌（上、中、下六块腹肌纵向核心链）** | `Based on the male athlete in belly-hero-ref.jpg and matching the high-contrast monochrome manga sketch style of muscle-map-adductors.jpg. Symmetrical centered front-view close-up anatomical illustration of the muscular male midsection from lower chest to hips, crisp ink cross-hatching muscle definition, glowing amber-orange anatomical highlight specifically across the entire rectus abdominis (upper, middle, and lower six-pack core). Pure solid black background (#000000), dramatic rim lighting, no text, no labels, no watermark, 16:9 horizontal 1920x1080 framing.` |
| A3 | 03 对侧提膝<br>（腹斜肌扭转燃脂） | `public/assets/belly-map-03-crossknee.jpg` | 主角微侧转体躯干特写（胸廓至髋部呈现核心扭转张力）；高亮**腹外斜肌、腹内斜肌对角线扭转区与侧腰核心** | `Based on the male athlete in belly-hero-ref.jpg and matching the high-contrast monochrome manga sketch style of muscle-map-adductors.jpg. Centered dynamic 3/4 twisted torso close-up anatomical illustration of the muscular male midsection from ribcage to hips, crisp ink cross-hatching muscle definition, glowing amber-orange anatomical highlight specifically along the diagonal external and internal oblique muscles and twisting core. Pure solid black background (#000000), dramatic rim lighting, no text, no labels, no watermark, 16:9 horizontal 1920x1080 framing.` |
| A4 | 04 同侧提膝<br>（侧腰精准雕琢） | `public/assets/belly-map-04-sideknee.jpg` | 主角正面微侧屈躯干特写（展现单侧腰腹强烈挤压收缩）；高亮**左右侧腰腹斜肌与腹直肌外侧缘** | `Based on the male athlete in belly-hero-ref.jpg and matching the high-contrast monochrome manga sketch style of muscle-map-adductors.jpg. Centered front-view slightly side-crunched torso close-up anatomical illustration of the muscular male waist and abdomen, crisp ink cross-hatching muscle definition, glowing amber-orange anatomical highlight specifically focused on the lateral obliques and side waist muscles under compression. Pure solid black background (#000000), dramatic rim lighting, no text, no labels, no watermark, 16:9 horizontal 1920x1080 framing.` |
| A5 | 05 波比跳<br>（全身极限刷脂） | `public/assets/belly-map-05-burpee.jpg` | 主角 3/4 侧面大半身运动解剖特写（肩胸、腰腹至大腿）；高亮**核心腹肌、股四头肌与三角肌/手臂前链（全身协同燃脂感）** | `Based on the male athlete in belly-hero-ref.jpg and matching the high-contrast monochrome manga sketch style of muscle-map-adductors.jpg. Centered 3/4 view athletic full-torso-to-thighs anatomical illustration of the muscular male in an explosive dynamic stance, crisp ink cross-hatching muscle definition, glowing amber-orange anatomical highlight simultaneously on the abdominal core, quadriceps thighs, and front shoulders/arms to show full-body fat-burning engagement. Pure solid black background (#000000), dramatic rim lighting, no text, no labels, no watermark, 16:9 horizontal 1920x1080 framing.` |

---

## 四、B 组：腰腹减脂效果对比图（5 张，`FAT LOSS` 左上小窗专用）

> **统一视觉风格**：严格还原 `public/assets/belly-hero-ref.jpg` 的**全彩日系精绘动漫形象**（同五官、黑微卷发 + 前额荧光绿挑染、脸颊小创可贴、银色吊牌项链、黑绿护腕、黑绿运动短裤），**纯黑实底背景（`#000000`）**，暗黑电影级琥珀金轮廓光。采用**左右双人同框对比构图**：
> - **画面左侧**：减脂前的腰腹痛点状态（小肚腩凸出/腰腹松弛/侧腰游泳圈，用极细暗红色轮廓光/微弱暗红虚线强调多余脂肪轮廓）；
> - **画面右侧**：坚持训练后的紧致减脂状态（平坦下腹/清晰腹肌/紧致侧腰，用极细琥珀金色轮廓光/垂直对齐光效强调紧致线条）；
> - **绝对禁止**：画面中不可出现任何文字、数字、勾选/叉号图标、箭头文字或水印。

| 序号 | 减脂对比主题 | 保存路径 | 左右对比视觉重点 | 建议英文提示词（Prompt） |
| :--- | :--- | :--- | :--- | :--- |
| **B1**<br>*(Step 1 样图)* | 消除下腹小肚腩<br>（下腹凸出 vs 平坦紧致） | `public/assets/belly-compare-01-lower.jpg` | 3/4 侧面腰腹至大腿上段半身对比（赤膊上身配同款黑绿短裤与吊牌项链，露出清晰腹部侧轮廓）。**左**：下腹明显前凸松弛、小肚腩圆润下垂（微弱暗红轮廓线提示）；**右**：下腹平坦内收、紧致腹肌与人鱼线清晰（琥珀金轮廓线提示） | `Side-by-side fat loss transformation comparison illustration of the exact same anime male fitness character from belly-hero-ref.jpg (messy black hair with neon-green front streak, small white bandage on cheek, silver dog tag necklace, black and neon-green wristbands and athletic shorts, shirtless to clearly show abdominal contour). Pure solid black background (#000000), dramatic dark studio lighting, 3/4 side profile from head to upper thighs. LEFT figure clearly shows soft protruding lower belly pooch and stubborn lower abdominal fat with a subtle thin dark-red contour highlight. RIGHT figure shows flat tight lower abdomen, lean sculpted core and V-line definition with a subtle thin amber-gold contour highlight. Clean anime cel-shading, no text, no letters, no icons, no watermark, 16:9 horizontal 1920x1080.` |
| B2 | 紧致整个腹部<br>（松弛圆腹 vs 清晰腹肌） | `public/assets/belly-compare-02-mid.jpg` | 正面头至髋部半身对比（赤膊上身配同款黑绿短裤与吊牌项链）。**左**：整个腹部圆润厚实、缺乏肌肉线条（暗红微光提示）；**右**：腹直肌清晰立体、核心紧实干练（琥珀金轮廓光提示） | `Side-by-side fat loss transformation comparison illustration of the exact same anime male fitness character from belly-hero-ref.jpg (messy black hair with neon-green front streak, cheek bandage, silver dog tag necklace, black and neon-green athletic shorts, shirtless to clearly show torso). Pure solid black background (#000000), dramatic studio lighting, front view from head to hips. LEFT figure shows soft bloated midsection with excess belly fat and no abdominal definition, accented by subtle thin dark-red contour lighting. RIGHT figure shows lean defined six-pack abs and tight flat core, accented by subtle amber-gold rim lighting. Clean anime cel-shading, no text, no letters, no icons, no watermark, 16:9 horizontal 1920x1080.` |
| B3 | 甩掉腰侧游泳圈<br>（侧腰赘肉 vs 收窄腰线） | `public/assets/belly-compare-03-oblique.jpg` | 正面半身对比（突出腰部两侧宽度对比）。**左**：腰部两侧明显脂肪外溢堆积呈游泳圈状（微弱暗红弧线提示两侧）；**右**：侧腰大幅收窄、紧致腹斜肌与倒三角腰线利落（琥珀金竖向轮廓光） | `Side-by-side fat loss transformation comparison illustration of the exact same anime male fitness character from belly-hero-ref.jpg (messy black hair with neon-green front streak, cheek bandage, silver dog tag necklace, black and neon-green athletic shorts, shirtless). Pure solid black background (#000000), dramatic studio lighting, front view from shoulders to upper thighs. LEFT figure clearly shows love handles and bulging side-waist fat spilling over the waistband, indicated by subtle thin dark-red side contour lines. RIGHT figure shows tapered narrow waist, tight sculpted obliques and crisp athletic V-taper silhouette, indicated by subtle thin amber-gold contour lines. Clean anime cel-shading, no text, no letters, no icons, no watermark, 16:9 horizontal 1920x1080.` |
| B4 | 雕琢侧腰马甲/鲨鱼线<br>（直粗水桶腰 vs 紧致折线） | `public/assets/belly-compare-04-waist.jpg` | 正面偏 30° 半身对比。**左**：腰身直粗厚实无凹凸曲线（暗红虚线提示）；**右**：侧腰收紧内凹、清晰的侧腰折线与腹外斜肌线条（琥珀金轮廓光） | `Side-by-side fat loss transformation comparison illustration of the exact same anime male fitness character from belly-hero-ref.jpg (messy black hair with neon-green front streak, cheek bandage, silver dog tag necklace, black and neon-green athletic shorts, shirtless). Pure solid black background (#000000), dramatic studio lighting, slight 3/4 front view from head to hips. LEFT figure shows thick boxy waist with soft side fat and flat undefined flank, marked by subtle thin dark-red vertical contour line. RIGHT figure shows chiseled cinched side waist with sharp oblique and serratus muscle definition, marked by subtle thin amber-gold contour line. Clean anime cel-shading, no text, no letters, no icons, no watermark, 16:9 horizontal 1920x1080.` |
| B5 | 全身高效刷脂<br>（高体脂松弛 vs 低体脂精壮） | `public/assets/belly-compare-05-full.jpg` | 3/4 侧面大半身（头至膝盖）对比（同款黑绿短裤 + 黑色压缩裤）。**左**：整体体脂偏高、腹部微凸且肩臂线条偏圆润松弛（暗红微光提示）；**右**：全身低体脂精壮挺拔、腹部平坦紧致、肌肉分离度高（琥珀金电影级轮廓光） | `Side-by-side full-body fat loss transformation comparison illustration of the exact same anime male fitness character from belly-hero-ref.jpg (messy black hair with neon-green front streak, cheek bandage, silver dog tag necklace, black and neon-green athletic shorts and compression leggings, shirtless). Pure solid black background (#000000), dramatic studio lighting, 3/4 view from head to knees. LEFT figure shows higher body fat, soft protruding belly and less defined shoulders and thighs with subtle dark-red rim shadow. RIGHT figure shows shredded low-body-fat athletic physique, tight flat core, crisp muscle separation across abs, arms and legs with vibrant amber-gold rim lighting. Clean anime cel-shading, no text, no letters, no icons, no watermark, 16:9 horizontal 1920x1080.` |

---

## 五、交付验收标准

每一步完成后请逐项自检：
1. **精确路径与尺寸**：所有文件严格按上表路径保存至 `public/assets/`，分辨率为 **1920×1080（16:9）**。
2. **纯黑实底**：背景为纯粹 `#000000`，无灰底、无白边、无杂物。
3. **零文字零图标**：画面中 0 中文、0 英文、0 数字、0 勾叉符号、0 水印。
4. **准确性与一致性**：A 组高亮肌群位置与对应动作完全匹配；B 组左右减脂前后反差一眼可辨，且主角外貌、挑染与配饰严格对齐 `public/assets/belly-hero-ref.jpg`。
