# 体态素材逐张验收记录

已按任务单生成 A 组 5 张和 B 组 5 张。全部为 1920×1080（16:9）RGB JPG，指定文件名保持不变。

唯一主角参考为 `public/assets/posture-hero-ref.jpg`；A 组另以 `public/assets/muscle-map-adductors.jpg` 为画风参考。生成方式：内置 image_gen。

## 核对方法

- 逐张目视检查：未见文字、数字、标签、箭头、勾叉图标或水印；角色与任务单主角特征一致。
- 背景：导出时将近黑像素归零；重新解码最终 JPG，四角 32×32 像素、左右 24 像素边带及主体边缘过渡区以外的背景检查区域均为 RGB(0,0,0)。
- 尺寸、格式、文件名及 SHA-256 记录在同目录的 JSON 验收数据中。

## 逐张结果

| 编号 | 文件 | 背景 | 文字/水印 | 高亮部位或体态核对 |
| --- | --- | --- | --- | --- |
| A1 | `posture-map-01-camel.jpg` | #000000，通过 | 未见，通过 | 胸大肌锁骨部、三角肌前侧及上腹前侧链；下胸和手臂保持灰阶。 |
| A2 | `posture-map-02-backbend.jpg` | #000000，通过 | 未见，通过 | 胸锁乳突肌、颈根部斜角肌区域及上胸前侧；后颈与面部保持灰阶。 |
| A3 | `posture-map-03-childpose.jpg` | #000000，通过 | 未见，通过 | 双侧背阔肌、斜方肌中下部及肩胛区；肩部和手臂保持灰阶。 |
| A4 | `posture-map-04-bridge.jpg` | #000000，通过 | 未见，通过 | 双侧臀大肌与大腿后侧腘绳肌；腰背与膝周保持灰阶。 |
| A5 | `posture-map-05-crunch.jpg` | #000000，通过 | 未见，通过 | 腹直肌、下肋缘腹横肌对应区域与前锯肌；胸肌及手臂保持灰阶。 |
| B1 | `posture-issue-01-rounded-shoulders.jpg` | #000000，通过 | 未见，通过 | 左侧肩头前扣、胸口内收；右侧开肩、胸腔展开。 |
| B2 | `posture-issue-02-forward-head.jpg` | #000000，通过 | 未见，通过 | 左侧耳部前移、探颈；右侧下巴微收、头颈回正。头颈肩近景。 |
| B3 | `posture-issue-03-hunchback.jpg` | #000000，通过 | 未见，通过 | 左侧上背明显弓起；右侧胸背展开、脊柱自然直立。 |
| B4 | `posture-issue-04-pelvic-tilt.jpg` | #000000，通过 | 未见，通过 | 左侧塌腰、腹部前顶、臀部后翘；右侧骨盆中立。 |
| B5 | `posture-issue-05-rib-flare.jpg` | #000000，通过 | 未见，通过 | 左侧下肋缘向前上方外顶；右侧肋缘内收、胸腹衔接平顺。 |

B 组全部为左侧不良体态、右侧矫正体态。A 组肌群采用橙红高亮和黑白解剖排线，B 组采用全彩日漫角色。

[完整提示词](codex-posture-assets-generation-prompts.json) · [像素检查与文件校验数据](codex-posture-assets-validation.json)
