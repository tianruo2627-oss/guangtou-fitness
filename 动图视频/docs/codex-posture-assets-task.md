# Codex 出图任务单：全球公认五个 S 级矫正体态动作

## 一、任务目标与统一规范

请基于下方参考图，批量生成 **10 张** 用于黑金科技 HUD 健身科普视频（Remotion 1920×1080 横屏模板）的配图素材，包含：
- **A 组（5 张）**：动作目标肌群局部受力图（用于视频右上角 `MUSCLE MAP` 小窗）
- **B 组（5 张）**：体态问题 vs 矫正对比图（用于展示不良体态与标准体态对比）

### 参考图路径（必须严格锁定角色一致性）
- **主角三视图参考图**：`public/assets/posture-hero-ref.jpg`
  - 外观锚点：日系精绘精壮男性健身主角，黑色微卷短发 + 前额正中一撮**荧光黄绿挑染**，琥珀色眼睛，左脸颊有小块白色创可贴，佩戴银色狗牌项链，身穿**黑底荧光绿条纹无袖运动背心、黑底荧光绿边运动短裤、黑色紧身打底裤、黑底荧光绿条纹护腕、黑绿配色运动鞋**。
- **A 组受力图风格参考**：`public/assets/muscle-map-adductors.jpg`
  - 风格锚点：纯黑背景（`#000000`）+ 高对比度黑白写实日漫排线肌肉质感 + 局部目标肌群发光高亮。

### 全局硬性约束（所有 10 张图必须遵守）
1. **画幅比例**：全部 **16:9 横构图**（建议输出 `1920×1080` 或 `1280×720`，JPG/PNG 均可，按下方指定文件名保存）。
2. **背景要求**：**纯黑实底背景（Pure solid black `#000000`）**，无灰底、无场景杂物、无地板网格，确保在视频 `mix-blend-mode: lighten` 下完美融入黑金 HUD。
3. **禁止文字**：画面中**严禁出现任何中文、英文、数字、标签、箭头发光字或水印**（所有文字与标注统一由 Remotion 代码叠加）。
4. **角色一致**：所有图片均以 `public/assets/posture-hero-ref.jpg` 为唯一主角形象，保持肌肉线条、发型、服装特征高度统一。

---

## 二、A 组：动作部位受力图（5 张，`MUSCLE MAP` 小窗专用）

> **统一视觉风格**：参考 `public/assets/muscle-map-adductors.jpg` 的黑白高对比写实漫画排线肌肉解剖画风，纯黑背景（`#000000`），对称或清晰局部特写居中构图；在对应目标受力肌群区域叠加**炽热琥珀橙红色解剖肌理发光高亮**（subtle glowing amber-orange anatomical muscle highlight），其余部位保持高对比黑白素描质感。

| 序号 | 对应动作 | 保存路径 | 画面构图与高亮肌群要求 | 建议英文提示词（Prompt） |
| :--- | :--- | :--- | :--- | :--- |
| A1 | 01 骆驼式拉伸<br>（改善肩膀内扣） | `public/assets/posture-map-01-camel.jpg` | 主角上半身正面微仰特写（颈部至腰腹，无头顶裁切亦可），穿同款黑色无袖背心轮廓；高亮**胸大肌上束、三角肌前束、锁骨下方前胸与上腹前侧链** | `Based on the male athlete in posture-hero-ref.jpg and matching the high-contrast monochrome manga sketch style of muscle-map-adductors.jpg. Centered close-up anatomical illustration of the athletic male upper torso (collarbones, shoulders, chest, and upper abs), wearing minimalist dark tank top outline, crisp ink cross-hatching muscle definition, glowing amber-orange anatomical highlight specifically on the upper pectorals, anterior deltoids, and upper abdominal front chain. Pure solid black background (#000000), dramatic rim lighting, no text, no labels, no watermark, 16:9 horizontal framing.` |
| A2 | 02 跪姿后撑后弯拉伸<br>（改善脖子前倾） | `public/assets/posture-map-02-backbend.jpg` | 主角头颈、锁骨与上胸的**纯侧面微仰头特写**（保留黑卷发与荧光绿挑染剪影轮廓），展现颈前部拉长；高亮**颈前侧（胸锁乳突肌）、斜角肌与上胸前侧** | `Based on the male athlete in posture-hero-ref.jpg and matching the high-contrast monochrome manga sketch style of muscle-map-adductors.jpg. Centered side-profile close-up anatomical illustration of the athletic male head tilted slightly back, neck, collarbones and upper chest, crisp ink cross-hatching shading, glowing amber-orange anatomical highlight specifically along the front neck sternocleidomastoid muscles and upper chest. Pure solid black background (#000000), dramatic rim lighting, no text, no labels, no watermark, 16:9 horizontal framing.` |
| A3 | 03 婴儿式拉伸<br>（改善含胸驼背） | `public/assets/posture-map-03-childpose.jpg` | 主角**纯背面对称特写**（后颈、双肩至下腰背），展现背部肌肉线条；高亮**背阔肌、斜方肌中下束与肩胛上背肌群** | `Based on the male athlete in posture-hero-ref.jpg and matching the high-contrast monochrome manga sketch style of muscle-map-adductors.jpg. Symmetrical centered back-view close-up anatomical illustration of the muscular male upper and mid back (neck, shoulders, scapulae, lats to lower back), crisp ink cross-hatching muscle definition, glowing amber-orange anatomical highlight specifically on the latissimus dorsi, mid-lower trapezius and upper back muscles. Pure solid black background (#000000), dramatic rim lighting, no text, no labels, no watermark, 16:9 horizontal framing.` |
| A4 | 04 桥式拉伸<br>（改善骨盆前倾） | `public/assets/posture-map-04-bridge.jpg` | 主角**下半身背面/微侧后特写**（下腰、臀部至大腿后侧，穿同款黑色短裤轮廓）；高亮**臀大肌与大腿后侧腘绳肌** | `Based on the male athlete in posture-hero-ref.jpg and matching the high-contrast monochrome manga sketch style of muscle-map-adductors.jpg. Centered rear-view close-up anatomical illustration of the muscular male lower back, glutes, and back of thighs wearing minimalist dark athletic shorts, crisp ink cross-hatching muscle definition, glowing amber-orange anatomical highlight specifically on the gluteus maximus and hamstring muscles. Pure solid black background (#000000), dramatic rim lighting, no text, no labels, no watermark, 16:9 horizontal framing.` |
| A5 | 05 垂直举臂卷腹<br>（改善肋骨外翻） | `public/assets/posture-map-05-crunch.jpg` | 主角**躯干正面居中特写**（胸下缘至髋部）；高亮**腹直肌、下肋缘腹横肌与前锯肌核心区** | `Based on the male athlete in posture-hero-ref.jpg and matching the high-contrast monochrome manga sketch style of muscle-map-adductors.jpg. Symmetrical centered front-view close-up anatomical illustration of the muscular male midsection (lower ribcage, sculpted abs, obliques to hip line), crisp ink cross-hatching muscle definition, glowing amber-orange anatomical highlight specifically on the rectus abdominis, lower ribcage core and transverse abdominis area. Pure solid black background (#000000), dramatic rim lighting, no text, no labels, no watermark, 16:9 horizontal framing.` |

---

## 三、B 组：相关体态对比图（5 张，主角全彩精绘对比）

> **统一视觉风格**：严格还原 `public/assets/posture-hero-ref.jpg` 的**全彩日系精绘动漫形象**（同脸、黑卷发+荧光绿挑染、左颊创可贴、狗牌项链、黑绿运动套装），**纯黑实底背景（`#000000`）**，暗黑电影级琥珀金轮廓光。采用**左右双人同框对比构图**：
> - **画面左侧**：不良体态（可用极细的暗红色虚线参考线/微红体态偏移高光提示问题部位）
> - **画面右侧**：矫正后的标准挺拔体态（可用极细的琥珀金色垂直对齐参考线提示标准力线）
> - **绝对禁止**：画面中不可出现任何文字、勾选/叉号图标、箭头文字或水印。

| 序号 | 体态主题 | 保存路径 | 左右对比视觉重点 | 建议英文提示词（Prompt） |
| :--- | :--- | :--- | :--- | :--- |
| B1 | 改善肩膀内扣<br>（圆肩内扣 vs 开肩挺拔） | `public/assets/posture-issue-01-rounded-shoulders.jpg` | 侧面/45°半身对比。**左**：双肩明显向前内扣、胸口凹陷含胸，肩部带微弱暗红虚线提示；**右**：肩胛后收下沉、胸腔打开、肩背挺拔舒展，带微弱琥珀金垂直对齐线 | `Side-by-side posture comparison illustration of the exact same anime male fitness character from posture-hero-ref.jpg (messy black hair with neon-green front streak, bandage on cheek, dog tag necklace, black and neon-green sleeveless athletic tank top and shorts). Pure solid black background (#000000), dramatic amber-gold rim lighting, upper-body 3/4 side view. LEFT figure shows clearly rounded forward-slumped shoulders and collapsed chest with a subtle thin dark-red alignment guide line. RIGHT figure shows corrected open chest, pulled-back upright shoulders and confident posture with a subtle thin amber-gold vertical alignment line. Clean anime cel-shading, no text, no letters, no icons, no watermark, 16:9 widescreen.` |
| B2 | 改善脖子前倾<br>（探颈前引 vs 颈椎中立） | `public/assets/posture-issue-02-forward-head.jpg` | 纯侧面头颈肩特写对比。**左**：头部与下巴明显向前探出、颈椎前倾，耳肩明显错位（暗红虚线）；**右**：下巴微收、耳垂与肩峰呈标准垂直一线（琥珀金垂直线） | `Side-by-side posture comparison illustration of the exact same anime male fitness character from posture-hero-ref.jpg (messy black hair with neon-green front streak, bandage on cheek, black and neon-green sleeveless tank top). Pure solid black background (#000000), dramatic amber-gold rim lighting, pure side-profile head-to-chest close-up. LEFT figure clearly shows forward head posture (tech neck) with chin jutting forward ahead of the shoulders, indicated by a subtle thin dark-red angled line. RIGHT figure shows ideal neutral cervical alignment with ear aligned directly over the shoulder, indicated by a subtle thin amber-gold vertical line. Clean anime style, no text, no letters, no icons, no watermark, 16:9 widescreen.` |
| B3 | 改善含胸驼背<br>（上背弓起 vs 脊柱直立） | `public/assets/posture-issue-03-hunchback.jpg` | 纯侧面大半身（头至髋部）对比。**左**：胸椎明显向后弓起、含胸驼背呈 C 型弯背（暗红弧线）；**右**：脊柱自然挺直、胸背展开有力（琥珀金直线） | `Side-by-side posture comparison illustration of the exact same anime male fitness character from posture-hero-ref.jpg (messy black hair with neon-green front streak, black and neon-green sleeveless tank top, shorts and wristbands). Pure solid black background (#000000), dramatic amber-gold rim lighting, pure side-profile head-to-hip view. LEFT figure clearly shows kyphosis hunchback posture with heavily rounded upper back and slouched torso, highlighted by a subtle thin dark-red curved spine guide line. RIGHT figure shows upright athletic spine alignment, open chest and straight strong back, highlighted by a subtle thin amber-gold straight guide line. Clean anime style, no text, no letters, no icons, no watermark, 16:9 widescreen.` |
| B4 | 改善骨盆前倾<br>（塌腰凸腹 vs 骨盆中立） | `public/assets/posture-issue-04-pelvic-tilt.jpg` | 纯侧面全身/胸至膝盖对比。**左**：腰椎过度前凸塌腰、小腹前顶、臀部过度后翘（暗红盆骨倾斜辅助线）；**右**：核心收紧、骨盆回正中立、腰腹线条平直挺拔（琥珀金中立线） | `Side-by-side posture comparison illustration of the exact same anime male fitness character from posture-hero-ref.jpg (black and neon-green sleeveless tank top, athletic shorts, black compression leggings and shoes). Pure solid black background (#000000), dramatic amber-gold rim lighting, pure side-profile full-body standing view. LEFT figure clearly shows anterior pelvic tilt with exaggerated lower back arch, protruding lower abdomen and overly tilted hips, marked by a subtle thin dark-red tilted pelvic guide line. RIGHT figure shows neutral upright pelvis, engaged flat core and balanced vertical alignment, marked by a subtle thin amber-gold vertical guide line. Clean anime style, no text, no letters, no icons, no watermark, 16:9 widescreen.` |
| B5 | 改善肋骨外翻<br>（肋缘外顶 vs 核心内收） | `public/assets/posture-issue-05-rib-flare.jpg` | 纯侧面/微侧躯干对比（穿着紧身或微撩/贴合剪裁以清晰展现胸下缘与腹部线条）。**左**：下肋骨明显向前上方顶出外翻、胸腹衔接形成明显折角（暗红弧线提示下肋）；**右**：下肋骨自然下沉内收、与核心腹部平滑垂直衔接（琥珀金直线） | `Side-by-side posture comparison illustration of the exact same anime male fitness character from posture-hero-ref.jpg (messy black hair with neon-green front streak, form-fitting black and neon-green athletic tank top and shorts showing clear torso silhouette). Pure solid black background (#000000), dramatic amber-gold rim lighting, pure side-profile torso view from shoulders to thighs. LEFT figure clearly shows rib flare posture with lower ribcage thrusting outward and upward creating an exaggerated arch at the lower chest, indicated by a subtle thin dark-red highlight curve at the lower ribs. RIGHT figure shows stacked neutral ribcage tucked smoothly over the pelvis with tight engaged core, indicated by a subtle thin amber-gold vertical line. Clean anime style, no text, no letters, no icons, no watermark, 16:9 widescreen.` |

---

## 四、交付验收标准

Codex 完成出图后，请逐项自检：
1. 10 个文件均已按上述准确文件名保存至 `public/assets/` 目录。
2. 所有图片均为 **16:9 横图** 且背景为**纯黑（`#000000`）**，无灰白底边。
3. 画面内 **0 文字、0 数字、0 水印、0 箭头文字**。
4. A 组 5 张受力图的高亮肌群位置准确无误；B 组 5 张体态图的左右体态差异肉眼一眼可辨，且主角外貌与 `public/assets/posture-hero-ref.jpg` 保持高度一致。
