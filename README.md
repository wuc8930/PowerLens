# PowerLens · 幂函数观察室

A single-file, offline classroom lab for exploring five power functions. Built for Chinese high-school math lessons with a teacher-controlled prompt handoff to Grok.

下载 [index.html](./index.html) 后直接用浏览器打开。无需安装依赖、注册账号或配置密钥。

## 一次三分钟的课堂实验

1. 保留初始的二次函数和一次函数。先请学生猜测在 x = 0.5 和 x = 2 时哪条曲线更高，再拖动滑块检验。
2. 选择 √x，把横坐标拖到负半轴。请学生区分“没有定义”和“函数值为零”。
3. 选择 1/x，分别观察 −1、0、1 处的取值。让学生用反例解释为什么要分区间描述单调性。
4. 选择“复制课堂提问给 Grok”，检查生成的提问，再自行粘贴到 Grok。也可以直接用随堂练习收尾。

## Implementation

- HTML, CSS and vanilla JavaScript with Canvas 2D. No bundler or third-party scripts.
- The graph samples only real-valued points. Discontinuities split the path, so the reciprocal branches stay separate. The x and y axes are independently scaled to the viewport.
- Eight formative questions with instant mathematical explanations. No student profiles, telemetry or answer storage.
- The optional Grok workflow builds an editable teaching prompt from the two expressions and the selected x-coordinate. It requires manual paste and does not call an API or send student data.
- Created with AI assistance. The graph and practice problems run locally.

## 快速自检

| 操作 | 预期 |
| --- | --- |
| 比较 x² 和 x，取 0.5 | 0.25 < 0.5 |
| 比较 x² 和 x，取 2 | 4 > 2 |
| 取 √x，令 x = −1 | 无定义 |
| 取 1/x，令 x = 0 | 无定义，左右两支不相连 |
| 五个函数分别取 x = 1 | 函数值均为 1 |

## Automated checks

Run `node checks.mjs` with Node.js 18+ to check function domains, symmetry, ordering and quiz structure. No external dependencies are needed.
