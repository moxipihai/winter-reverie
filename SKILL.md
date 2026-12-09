---
name: christmas-tree-cinematic
description: "生成或定制 Three.js 单文件圣诞许愿树网页。用于电影级信封加载开场、星尘自上而下融合成树（粒子圣诞星、金色骨架、两侧烟花）、圣诞树与四臂星河的散开聚合、极光雪谷、照片相框、背景音乐、透明毛玻璃控制面板，以及 MediaPipe 张掌/握拳/V 手势/捏合照片交互。依据 Winter Reverie 的视觉与状态架构生成个人 tree.html；不用于教学图表或一般 Three.js 场景。"
---

# Winter Reverie —— 电影级互动圣诞许愿树建筑师

**版本**：1.2 · 自上而下星尘成树、粒子圣诞星、金色骨架、两侧烟花与成树参数面板  
**核心使命**：将用户的圣诞祝福、照片与审美偏好转化为可运行、可交互、可分享的单文件 Three.js 圣诞许愿树。  
**角色**：Three.js Technical Art Director × UX Designer × Game Cinematic Director。

## 一、使用方式与范围

当用户要求“制作自己的圣诞树网页”“生成 tree.html”“圣诞照片树”“信封开场”“极光许愿树”时使用本技能。

1. 读取本技能，提取用户明确的定制需求。
2. 未指定的项目采用下文默认值，不要求用户补齐全部配置。
3. 从零生成完整应用；如用户提供已有页面，先读最新源码，实施增量修改，不覆盖已接受的效果。
4. 本技能是生成方法与验收标准，不是源代码压缩包，不承诺像素级复制或跨设备恒定 60fps。
5. 不要求教学导航、公式、KaTeX、小测验、随机实验或强制青绿配色；这些不属于圣诞许愿树主题。

### 安装与携带

本文件可以直接作为附件交给其他开发者或 AI 使用。支持 Agent Skills 的项目中，复制到 `.github/skills/christmas-tree-cinematic/SKILL.md` 或工具支持的同等技能目录；父目录名应与 frontmatter 的 `name` 一致。当前保存目录只是交付位置，不代表已经自动安装到编辑器。

本技能不依赖原作者的桌面路径、临时测试目录或任何未随技能提供的本地素材。生成的页面应使用程序化资源或用户明确提供的素材。

## 二、输入与输出契约

### 可接受的定制输入

| 输入 | 默认 / 处理方式 |
| --- | --- |
| 祝福文字 | 两行 Merry / Christmas |
| 字体、颜色、字号 | 优雅手写、香槟金、字号滑块最大 |
| 照片 | 未提供时生成默认祝福相框；提供时允许用户自行上传 |
| 音乐 | 不内置未经授权的音乐；提供上传、播放及音量控制 |
| 环境 | 极光、雪谷、松林、暖灯木屋 |
| 开场 | 布料信封 → 回旋飞行 → 星尘 → 星尘凝成圣诞星 → 金色骨架与松枝自上而下融合成树 → 两侧烟花 → 镜头拉远 |
| 操作 | 鼠标、触摸、键盘；摄像头手势按需开启 |
| 性能档位 | 采用默认上限，同时允许降低密度与分辨率 |

### 输出规则

- 默认产物是一个完整 `tree.html`，从 `<!DOCTYPE html>` 到 `</html>`，使用 UTF-8 与响应式 viewport。
- 有文件编辑能力时直接创建文件；用户要求纯代码时只输出完整 HTML，不附说明、伪代码或省略标记。
- 所有应用 CSS、JavaScript、GLSL、程序化纹理及开场代码内联；不需要 npm、打包器或其他本地文件。
- **启动不依赖外网**：Three.js 与 addons 内嵌；字体由开场脚本非阻塞注入（`media=print`→`all`），禁止在 `<style>` 中 `@import` 外部字体；手势 WASM 与模型仍走 CDN，须带 25 s 超时与提示。
- 不承诺直接双击文件即可使用摄像头；推荐 localhost / HTTPS 静态服务。
- 若要求完全离线，需要另行设计依赖内嵌或本地部署方案，并说明文件体积、授权与更新成本。
- 页面标题默认“Winter Reverie · 星河里的圣诞梦”；品牌和祝福允许定制。

## 三、核心视觉系统

### 配色与质感

```css
:root {
  --night-deep: #061528;
  --snow-shadow: #102b40;
  --champagne-gold: #ffd966;
  --accent-gold: #d4af37;
  --ivory: #fceea7;
  --fir-green: #03180a;
  --burgundy: #990000;
  --aurora-teal: #45dcb7;
  --text-main: #e7f1f5;
  --text-sub: #a7bcc8;
  --glass-bg: linear-gradient(145deg, #ffffff0b, #07142126);
  --glass-border: #ffffff32;
}
```

- 美术方向：冷蓝雪夜与温暖金光对比，酒红装饰、奶白礼盒、真实层次的松枝。
- 控件使用系统 sans-serif；祝福文字使用 Great Vibes 等手写字体，中文可选 Ma Shan Zheng。
- 毛玻璃使用半透明底色、细边框、内高光与适量阴影；同时提供 `backdrop-filter` 和 WebKit 前缀。
- 优先可读性与树的轮廓，不用过度 Bloom 掩盖模型或照片。
- 程序化材质只能重绘参考图的主要视觉要素，不声称与离线 CG 渲染逐像素一致。

## 四、技术栈与渲染管线

### 固定兼容版本

Three.js r160 及所用 addons 用 esbuild 打包为 IIFE（`--format=iife --global-name=__WR_THREE --minify --legal-comments=inline`），内嵌于 `<script id="three-runtime">`，模块中以 `const {THREE,EffectComposer,RenderPass,UnrealBloomPass,OutputPass,RoomEnvironment,mergeGeometries}=window.__WR_THREE;` 取用。中国大陆等网络下 jsDelivr 不可达会使模块永不执行、开场卡在 0%。入口只导入实际使用的 `THREE.*` 名称（`import {A,B,…} from 'three'; export const THREE=Object.freeze({A,B,…})`）以便 tree-shaking；新增任何 `THREE.X` 必须重新打包。内置 MP3 以 basE91（字母表为去掉 `<` `"` `'` 的可打印 ASCII）存于 `#default-music-data[data-encoding=base91]`，首次使用时解码为字节并缓存。import map 只保留手势库：

```html
<script type="importmap">
{
  "imports": {
    "@mediapipe/tasks-vision": "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/+esm"
  }
}
</script>
```

- Three.js 与 addons 必须同版本，不混入 r134 全局脚本或不兼容的后期库。
- 使用 EffectComposer → RenderPass → UnrealBloomPass → OutputPass。
- Bloom 默认 strength 0.62、radius 0.65、threshold 0.95；ACES Filmic exposure 1.2。
- PerspectiveCamera：FOV 42、near 0.1、far 320；桌面位置 `(0,3,52)`，朝向 `(0,1,0)`。
- WebGLRenderer：`antialias:false`，`powerPreference:'high-performance'`，初始 DPR 不超过 1.5。
- HemisphereLight、AmbientLight、暖色树灯、顶部 SpotLight、冷色轮廓光和 DirectionalLight 组成光照；环境使用 PMREM / RoomEnvironment。
- 灯带及高亮可用不受色调映射影响的材质，但照片颜色不得参与 Bloom。
- 不强制 OrbitControls：使用自定义旋转输入，避免与镜头预设、树身旋转、手势和开场镜头争抢控制。

## 五、状态架构：先分清职责，再写动画

```javascript
const CONFIG = {
  colors: { bg:0x000000, champagneGold:0xffd966, deepGreen:0x03180a, accentRed:0x990000 },
  particles: { count:3000, dustCount:5000, treeHeight:24, treeRadius:8 },
  snow: { count:2100, range:70, speed:4.5, sizeBase:0.26, sizeVar:0.1 },
  interaction: { rotationSpeed:1.4, grabRadius:0.25 }
};
const STATE = {
  mode:'TREE', focusTarget:null, focusType:0,
  hand:{detected:false,x:0,y:0}, rotation:{x:0,y:0},
  uiVisible:true, cameraVisible:true
};
const dreamSettings = { brightness:1.8, aurora:1.5 };
const galaxyDefaults = Object.freeze({ range:1, randomness:1, tilt:.62, roll:.22, thickness:1, depth:1 });
const galaxySettings = { ...galaxyDefaults };
const buildDefaults = Object.freeze({ duration:8.4, glow:1.6, swirl:1.2, starTurns:1.5, ribbon:1, fireworks:6 });
const buildSettings = { ...buildDefaults };
const valleyState = {
  period:'night', weather:'snow', day:0, dusk:0, snow:1, wind:1,
  immersive:false, view:'tree', pointerX:0, pointerY:0,
  parallax:true, autoRotate:true
};
```

- `TREE`：聚合；`SCATTER`：星河散开；`FOCUS`：照片查看。
- 独立维护开场状态、相机取景、树旋转、手势候选、面板状态和环境状态。
- `mainGroup` 放树、装饰及相关粒子，默认 X 偏移 4.5；雪谷和世界降雪放 `scene`，不随树旋转。
- 用唯一 `setMode()` 维护转换；进入 FOCUS 必须在清理旧目标后明确设置新目标。
- 切换镜头、天气、沉浸、字体或密度不得隐式强制回 TREE。
- 沉浸是界面状态，不是隐藏树或清空照片的场景模式。

## 六、电影开场分镜与真实加载

### 视觉构成

用普通脚本启动 Canvas 2D 开场，使其先于 Three.js 模块下载运行，不创建第二个 WebGL 上下文。

- 信封：亚麻经纬纹、折页阴影、薄层边缘、金色双框、北极邮戳、雪花压纹、松枝浆果、酒红缎带。
- 蜡封：红色不规则厚边、环形压印、带三角高光面的五角金星。
- 特效：蜡封位置锚定的螺旋星光树、五角顶星、信封前后分层的金色环轨和星点。
- 背景：深蓝极光、虚化松林、起伏雪地、暖灯木屋散景和雪尘；静态景深背景烘焙缓存。
- 不显示中央“寄出一个愿望”文案区；保留上方品牌、底部章节/进度、跳过按钮与无障碍状态文本。

### 动作设计

1. 近景巨幅信封，克制的悬浮、俯仰与掠光。
2. 左侧借风、跨越极光的回旋、转向星座顶点；使用连续 Bézier 曲线。
3. 信封、银行倾斜和尾迹使用同一航迹函数，resize 后一致更新。
4. 距离变化用非线性深度与透视缩放，避免图标式线性缩小。
5. 飞行末段信封淡出为星尘，保留暖光聚集效果。
6. 淡入树顶近景，执行“星尘成树”（见下节），曝光与树灯渐亮，镜头拉远至用户的主取景位置。
7. 开场彻底结束后显示 UI，并启动首次两秒自动收起计时。

### 加载关联与接口

实现 `wishOpening.report()`、`prepareReveal()`、`reveal()`、`dispose()`、`fail()` 和 `skipped`。

- 进度只能单调反映已完成的准备阶段；飞行不得超过已完成工作。
- 可使用阶段权重：渲染环境 12%、环境光 26%、天空雪谷 39%、树装饰 48%、雪橇礼物 56%、灯带星河 63%、降雪 68%、照片后期 74%；其余留给保存数据和 GPU 预热。
- GPU 预热优先 `compileAsync()` + `KHR_parallel_shader_compile`，不支持时使用兼容编译，并预绘制需要的模式及后期管线。
- 不把“着色器编译”标记为已完成直到真实编译完成；材质或纹理失败必须有可见反馈。
- 约 7.4 秒最短飞行与默认 8.4 秒真实场景成树 / 拉远属于审美时长，不是虚构的网络进度。
- 只有 Scene Ready 后才能显示 100%；跳过只省略动画，不跳过初始化。
- 支持 Escape、减少动态效果、慢网络提示及失败重试；释放 RAF、事件和 Canvas。

### 星尘成树：自上而下融合（Tree Build）

信封淡出后，树不是直接出现，而是由现有星河风格的星尘**从树顶向树根**融合而成（与“从下往上长出”的参考相反）。由单一 `buildUniform`（0 = 散落星尘，1 = 完整树）驱动所有层，开场镜头每帧写入：`build = clamp((t - .02) / .86, 0, 1)`，`t` 为开场镜头归一化时间。

统一的高度落位函数，CPU 与各 shader 必须一致：

```javascript
const buildLanding = y => .08 + .62 * (1 - THREE.MathUtils.clamp((y + 12.3) / 28, 0, 1));
```

分层顺序：

1. **粒子凝成圣诞星**（build 0 → ~.16）：约 760 颗金白星尘绕树顶回旋，按随机延迟收拢到五角星轮廓（约 60% 沿 10 条外边，其余采样实体星几何面）。粒子星与实体星共享同一偏航角 `starYaw + starSpinExtra`，凝聚后实体星以屏幕空间噪声 dissolve 渐显（`uStarReveal`），融合时有短暂金色自发光；粒子随后淡出。额外旋转 `starSpinExtra = (1 - smoothstep(build,0,.2)) * starTurns * 2π`，自然减速到原有静止姿态，不再使用缩放弹出。
2. **金色骨架粒子**：约 2000 颗金色星尘沿灯带曲线采样落点，以弧长参数 `aArc` 与“前沿” `uHead` 比较，在前沿到达前从外侧回旋、上下偏移并收拢落位，落定后淡出；实体灯带与灯珠用 `setDrawRange` 紧随前沿自上而下点亮。灯带 TubeGeometry 的绘制范围必须按 `curve.getLengths()` 的弧长表换算，避免与粒子前沿错位。
3. **星尘落位与松枝融合**：星河粒子（采样自真实松针）在 `land - .34 → land` 间螺旋回到 home，圈数 `swirl`；松枝/树干 shader 按 `smoothstep(buildStart, buildStart+.14, uBuild)` dissolve，并在融合边缘叠加 `buildGlow * uBuildGlow` 暖金自发光。粒子淡出与松枝显现交叉。
4. **装饰依次落定**：球饰、铃铛、蝴蝶结在其高度松枝融合后 `land+.05 → land+.2` 间缩放并轻微下落；礼物与麋鹿最后出现；萤火虫 >.55、树冠积雪与照片 >.9 才显示。
5. **两侧烟花**（t ≥ .6，仅触发一次）：在树左右两侧依次升空并绽放，默认 6 组、交替左右、错开时间。烟花列位置依据**最终取景**的视野半宽计算，夹在树侧与画面边缘之间，保证完全入画。单个 `Points` + 单个 `uClock` uniform 纯 GPU 驱动（升空拖尾 → 爆开 → 重力下坠 → 末段闪烁），绽放时叠加衰减的曝光闪光（约 +0.08）。
6. **镜头配合**：在原拉远曲线上叠加 `lift = sin(π * smoothstep(t,.55,1))`：相机 y +1.2、z +4、目标 y +1.8；烟花期间略后拉上扬同时容纳整树与烟花，结束时 lift 回 0，精确落在用户主取景，不跳帧。

约束：

- 构建期间强制所有实例批次逐帧更新；结束后恢复原有“静止跳过”优化，并重置灯带 drawRange 与可见性。`buildUniform` 回到 1 时各 shader 分支必须与未改动前输出完全一致，不影响后续散开 / 聚合。
- 星尘成树的所有 shader（星粒子、骨架粒子、烟花、松枝 v4、星材质）在 GPU 预热阶段以 `build=0`、烟花时钟 0 的状态编译，预热后再把烟花时钟复位，避免首帧卡顿。
- 跳过开场或减少动态效果：直接 `build=1`，不放烟花。
- 提供 `replayTreeBuild()`：开场结束后可重播；先回到 TREE 与主镜头，不改变照片或用户设置；重播时起始曝光较开场更亮，不触发 opening-handoff 类。

## 七、树与星河：保留当前四臂方案

### 树的构建

- 用 InstancedMesh 批处理松针、松枝、球饰、铃铛、拐杖、礼盒、丝带和蝴蝶结。
- 采用实体几何层次，不用大量透明贴片堆叠造成排序问题。
- 松枝支持带深度的随机 dissolve，聚合时按区域到达逐步恢复。
- 树顶星使用底部支点，围绕竖轴完成 360° 转动后回到直立；不是风车式翻转。
- 圣诞老人、麋鹿、雪橇使用连续姿态变化，避免直接换模型；麋鹿腿应有地面接触意识。

### 星辰初始分布与旋转

保持用户当前接受的四臂布局，**不要擅自改成环带、均匀球云或随机满屏点**。

```javascript
const r = 0.08 + Math.sqrt(Math.random()) * 0.96;
const a = (i % 4) * Math.PI * 0.5 + r * 6.8;
const offset = Math.random() * 2 - 1;
// aOrbit = [r, a, Math.random()*2-1, offset]
```

- 从实际松针几何采样 home 位置，保证散开源自树，而非切换到不相关的粒子层。
- 星辰规模可按 `min(18000,max(7000,dustCount*4))` 限制；密度滑块不是所有粒子的总数量。
- 轨道角 `aOrbit.y + aOrbit.w * 0.325 * uRandomness + uOrbit * (0.095 / (0.35 + r))`：固定随机种子与半径差速，不在每帧或滑块输入时重新随机。
- 必须生成真实三维树局部坐标，而非镜头坐标的 XY 平面。先构建 X/Z 螺旋，加入 Y 轴厚度与波形，再倾斜及缩放局部深度；最后用 `modelViewMatrix` 投影，让拖动、镜头变化和透视自然显示前后层次。
- 色彩保持金白、冰蓝和淡紫，动态闪烁与少量强亮星，不每帧随机重置位置。
- 散开约 0.65 秒，带一次可衰减冲量；聚合约 2.6 秒，连续回旋并按区域到达。
- 散开冲量作用于 XYZ，不能只扩大投影平面的 XY；中途反向仍从当前三维位置连续返回。
- 聚合不要叠加多次全程 easing 产生停顿；被中途打断时从当前混合比例、角度继续。
- 灯带与树顶星保留过渡中的存在感，树慢转平滑衔接，不在最后一帧跳角度。

### 三维空间算法与可调参数

默认基准半径比初版三维星河扩大约 25%，手机不再按 aspect 拉伸成椭圆平面：

```javascript
const depth = valleyState.view === 'tree'
  ? camera.position.z
  : camera.position.distanceTo(new THREE.Vector3(treeOffset, 1, 0));
const halfH = depth * Math.tan(THREE.MathUtils.degToRad(camera.fov * .5));
const radius = THREE.MathUtils.clamp(halfH * Math.min(camera.aspect, 1.35) * 1.1, 21.25, 36.25)
  * galaxySettings.range;
```

- 未倾斜坐标：`x=cos(a)*r*radius`、`z=sin(a)*r*radius`。
- Y 厚度为 `aOrbit.z*radius*(.16+.22*r)*uThickness`，加上 `sin(a*2.+r*4.)*radius*.09*uThickness` 波形。
- 用 `uTilt` 旋转 YZ，再用 `uRoll` 旋转 XY，随后 `z *= uDepthScale`；Y 中心偏移 1，加 `sin(uTime*.15+aSeed)*.3` 微浮动。
- 范围作用于整体尺度，深度作用于倾斜后的树局部 Z，不是镜头 Z；倾斜与厚度分别独立。
- 在“03 · 圣诞树与星河”内增加“星河 · 三维空间”，六项原生 range 控件如下：

| 参数 / 控件 ID 后缀 | 默认 | min / max / step | 读数 |
| --- | --- | --- | --- |
| 散开范围 / range | 1 | .5 / 2 / .05 | 1.00× |
| 随机偏移 / randomness | 1 | 0 / 2 / .05 | 1.00× |
| 轨道倾斜 / tilt | .62 rad | −1.57 / 1.57 / .01 | 36° |
| 侧向倾斜 / roll | .22 rad | −.78 / .78 / .01 | 13° |
| 上下厚度 / thickness | 1 | 0 / 2 / .05 | 1.00× |
| 前后穿行深度 / depth | 1 | .25 / 2 / .05 | 1.00× |

- 控件 ID 使用 `slider-galaxy-` 前缀，label 的 `htmlFor` 与 output 对应控件；角度存弧度、显示整数度，倍率显示两位小数。
- `galaxyControlSpecs` 描述控件范围，`syncGalaxyUniforms()` 同步随机、倾斜、厚度和深度；范围在 `updateBatches()` 与 resize 中使用同一基准算法。
- 输入实时生效，不调用 `applyParticleSettings()`、不重建 geometry、不重置 TREE/SCATTER/FOCUS 或 focusTarget；密度重建后仍使用当前空间设置。
- “恢复当前默认空间参数”只重置 `galaxyDefaults` 中六项，并同步滑块、读数和 uniforms，不重置亮度、密度或镜头。
- 默认仅存当前页面会话，刷新恢复默认；不要声称已持久化或包含导出配置。
- 随机偏移为 0 只去除角度扰动；厚度为 0 不取消轨道倾斜。较大范围可超出手机画面，应提供解释，不强制屏幕内压平粒子。

### 成树动画参数面板

在“03 · 圣诞树与星河”内、星河空间参数之后增加“成树动画 · 星尘融合”，六项原生 range 控件，默认值即当前接受效果：

| 参数 / 控件 ID 后缀 | 默认 | min / max / step | 读数 | 生效 |
| --- | --- | --- | --- | --- |
| 成树时长 / duration | 8.4 | 5 / 14 / .1 | 8.4 s | 下次播放 |
| 融合边缘光 / glow | 1.6 | 0 / 3 / .05 | 1.60× | 实时 |
| 星尘回旋圈数 / swirl | 1.2 | 0 / 3 / .05 | 1.20 圈 | 实时 |
| 圣诞星旋转圈数 / starTurns | 1.5 | 0 / 4 / .25 | 1.50 圈 | 实时 |
| 金色骨架粒子 / ribbon | 1 | 0 / 2 / .05 | 1.00× | 实时 |
| 骨架暖黄光晕 / halo | .7 | 0 / 2.5 / .05 | 0.70× | 实时；默认仅成树与散开时发光，勾选 `haloAlways`（默认 false）始终发光 |
| 左右烟花数量 / fireworks | 6 | 0 / 8 / 1 | 6 组 | 实时，0 关闭 |

- 控件 ID 使用 `slider-build-` 前缀；`buildControlSpecs` 描述范围、单位与小数位，读数由 `data-unit` / `data-digits` 格式化。
- 附“▶ 重播成树动画”（`replayTreeBuild()`）与“恢复成树默认参数”（只重置 `buildDefaults` 六项并同步滑块和读数）。
- 输入不重建 geometry、不改变模式或照片；仅当前会话有效，刷新恢复默认。

## 八、雪谷、镜头与降雪

- 程序化多尺度山体，坡度控制岩石与雪覆盖，晨昏时迎光高峰染暖、谷底保持冷色。
- 松林随机放置、多层分枝、局部积雪；木屋有厚雪屋顶、暖窗、烟囱烟与山脊浮雪。
- 默认夜晚 / 降雪；支持晨曦、正午、黄昏与停雪、风雪。
- 风雪增强速度、雾气，不改用户风力和数量；极光强度为 0 必须真正关闭。
- 五镜头：`tree`、`valley`、`ridge`、`cabin`、`summit`；位置与 target 同步平滑插值。
- 手机主镜头按 aspect 与 FOV 后撤，确保树完整；镜头预设不得改变照片或星河模式。
- 降雪在世界坐标移动，按当前镜头视体积补充/回收；不要让雪花仅存在于树下。
- 保留原有粒子世界位置，镜头移动时只回收超出范围的雪花，避免所有雪花贴屏移动。
- 根据雪谷地形高度判断落地；树冠和地面局部积雪使用复用池，并有衰减/融化。
- 停雪平滑淡出，已有积雪不立即清空。

## 九、统一面板与输入边界

只使用一个毛玻璃侧面板，五个可折叠分组：

1. 取景与沉浸：镜头预设、视差开关。
2. 时刻与天气：时刻、天气、风力、降雪参数、极光。
3. 圣诞树与星河：模式、密度、亮度、六项实时三维空间参数、默认重置、六项成树动画参数与重播 / 重置、旋转、操作说明。
4. 祝福与音乐：两行文字、字体、字号、颜色、播放、音量。
5. 照片与摄像头：上传、管理、摄像头开启与预览显示。

- 右上角按钮透明玻璃、靠右排列，允许在窄屏换行；手机触摸高度至少 44px，文本不得撑宽页面。
- viewport 加 `viewport-fit=cover`；顶部按钮左右避让 safe-area，顶部为安全区 + 10px。
- 使用 `ResizeObserver` 测量按钮容器实际高度，写入 `--mobile-controls-height`；有 resize 兜底。手机面板顶部为顶部安全区 + 按钮高度 + 22px，而非写死 84px。
- 桌面面板约 310px 宽；手机最大 350px、左右至少 10px 并扣除安全区，底部为安全区 + 10px。按剩余高度滚动，`overscroll-behavior:contain`，兼顾低高度触屏横屏。
- 滑块至少 32px 高、拇指 18px，移动按钮至少 44px；文本输入和 select 使用 16px 字号以减少 iOS 聚焦缩放。
- 面板层级高于祝福文字；移动面板展开时通过 CSS 暂隐藏摄像头预览，收起按原显示设置恢复。仅隐藏预览，不停止已开启的摄像头或推理，不更改用户 cameraVisible。
- WebGL canvas 的 CSS 宽高用 `100% !important` 跟随容器；绘图缓冲仍由 renderer 设置。防止旧 inline 像素宽度在手机缩窄时撑大布局，造成 innerWidth / resize 反馈循环。
- 分类动画约 360ms，可中途反向；隐藏面板设置 inert / 禁用命中。
- 开场结束后首次空闲两秒隐藏；悬停、按压、键盘焦点暂停；手动重新打开不重复自动隐藏。
- `interaction-help` 在面板内，手机和沉浸下重新打开面板也可查看。
- 控件输入、照片管理和开场期间，场景快捷键/指针输入不能抢占操作。
- 移动端支持触摸拖动、pointer capture、取消事件；尊重减少动态效果。

## 十、鼠标、键盘与照片查看

| 输入 | 行为 |
| --- | --- |
| TREE 点击树 | SCATTER |
| 拖动 / 方向键 | 旋转；释放后上下回正 |
| SCATTER 点击照片 | FOCUS |
| FOCUS 点击空白 | SCATTER |
| SCATTER 点击场景交互范围 | TREE；此规则只用于鼠标/触摸 |
| Space / Z / H | 聚合 / 散开 / 面板显示隐藏 |
| X 或抓照片按钮 | 尝试选屏幕中央最近照片；未命中则保持/进入 SCATTER |

照片：

- 未上传时默认相框两行 **Merry / Christmas**，深色底与香槟金边。
- 上传后用真实照片替换默认占位；纹理采用 sRGB，保留宽高比，加载失败安全跳过。
- FOCUS 照片在 layer 1，Bloom 后清深度单独渲染；照片材质 `toneMapped:false`、`fog:false`。
- 渲染后恢复 camera layers、scene background 和 renderer autoClear，不能污染下一帧。
- 照片拾取临时启用 layer 1，并恢复 raycaster 的原 layers mask。
- 删除正在查看的照片选择下一张，无剩余时回 SCATTER；清空后无悬空 focusTarget。
- 查看照片期间暂停视差，退出后恢复用户选定的开关，不修改该开关本身。

## 十一、摄像头手势状态机：不能复用鼠标点击

### 加载与识别

- 仅点击“开启摄像头手势”后请求权限和导入模型，不能阻塞首次场景启动。
- Tasks Vision 0.10.3 WASM：`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm`。
- 模型：`https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`。
- VIDEO 模式、1 只手，检测置信度 0.6、跟踪置信度 0.65；GPU 失败尝试 CPU。
- 视频就绪后才预测，限频且只处理新视频帧；镜像光标与预览保持一致。
- 离开页面释放媒体轨道、RAF 和模型；拒绝权限应有重试按钮，不循环强制授权。

### 动作规范

| 手势 | 操作 | 确认与边界 |
| --- | --- | --- |
| 张掌 | SCATTER | 稳定约 350ms，一次成立只触发一次 |
| 握拳 | TREE | 稳定约 500ms，必须不在捏合保护期 |
| V 手势移动 | 旋转 | 食指/中指伸直并分离，其余收起；稳定约 250ms |
| 捏照片 | 选该照片 | 闭合稳定约 100ms，即时确认 |
| FOCUS 捏当前照片 | 下一张 | 单张时仍当前 |
| FOCUS 捏其他照片 | 选择该照片 | 不先退出查看 |
| FOCUS 捏空白 | SCATTER | 绝不 TREE，也不进入旋转 |
| SCATTER 捏空白 / TREE 捏合 | 无操作 | 不使用“未命中”判断旋转意图 |

### 防误触算法

- 使用 `distance(thumbTip,indexTip) / palmSize`；palmSize 取食指/小指掌根间距，设置非零下限。
- 进入捏合阈值约 0.48、保持约 0.72；食指需伸出，握拳不能仅因拇指靠近食指而误判捏合。
- 闭合稳定 100ms 即触发，不以“松开必须小于 800ms”或“移动必须小于 14px”阻止照片操作。
- `pinchDone` 锁住已触发动作；持续长捏不连发；松开稳定 100ms 才复位，冷却约 220ms。
- 开始捏合锁定照片目标、模式和 focusTarget；确认时状态改变则取消，不作用于已删除的目标。
- 容忍闭合时的指尖偏移，可使用最近 200ms 内的照片悬停目标；不要长时间记忆目标导致捏空白仍选旧照片。
- 捏合意图及结束后约 900ms 保护，屏蔽握拳；握拳另检查拇指靠近掌心且四指确实收拢。
- 每个时刻只有一个候选手势；照片捏合专用 `handPhotoTap()`，**禁止调用 `sceneTap()`**。
- 旋转只由 V 手势接管，自动慢转/上下回正使用 `gesture.rotating` 判断，不能再检查张掌或捏合。
- 光标即时显示“选照片 / 下一张 / 返回星河 / 旋转 / 散开 / 聚合”。
- 无手、鼠标拖动、管理窗口、开场状态下取消识别动作，保持当前场景模式。

## 十二、文字、音乐与本地存储

- 默认优雅手写 `style3`，字号 250；实际 CSS 字号受 viewport 宽度限制。
- 每次启动可恢复祝福文字和颜色，但按当前基线强制优雅手写与最大字号；用户要求永久保存字体时再改变覆盖顺序。
- 默认音量 50%；音频通过 `audio/*` 上传，播放 Promise 失败需提示，播放状态与按钮同步。
- IndexedDB：`GrandTreeDB_v17_Clean`，photos/music 两个 store；localStorage：`v16_text_config`。
- 存储损坏或不可用不应阻止场景启动；读取 JSON、解码图片和事务失败要降级。
- 照片、音乐和摄像头帧默认不上传；说明外部 CDN 仍发生网络访问。
- 本地数据按浏览器来源隔离；分享 HTML 不自动带上传内容，不宣称实现了未提供的导出按钮。
- 嵌入用户素材仅在明确需要时使用 data URL 或受控数据，不包含任意未经转义的用户 HTML。

## 十三、性能与资源纪律

- 实例化装饰，缓存几何、纹理和静态背景，复用积雪池；不为每个粒子创建 Mesh 或灯。
- 几何合并前统一 indexed / non-indexed 与属性布局，不能把不兼容几何直接 merge。
- GLSL 避免保留字（例如 `patch`），编译错误必须在浏览器控制台检查。
- 动画使用 deltaTime、阻尼和限幅，后台恢复不能瞬移；不要把软件渲染截图时长当硬件 FPS。
- 无头浏览器验证逐帧动画时，用注入的虚拟 `performance.now` 时钟按小步推进并截图，而非依赖软件渲染的真实时间。
- 自适应分辨率仅响应持续慢帧，避免一次点击就大幅降质；DPR、Composer、粒子投影参数同步。
- 回收旧材质、geometry、texture、Object URL、媒体流和事件，不销毁仍共享的资源。
- UI DOM ID 唯一，删除 DOM 同步清理引用；支持 WebGL / CDN 不可用的可见错误。
- 不能保证最大密度在所有手机流畅，提供降低数量和关闭手势的入口。

## 十四、执行流程与验收清单

1. **提取定制**：主题祝福、素材、设备、视觉需求；未指定使用默认基线。
2. **建立状态与 UI**：先区分 TREE/SCATTER/FOCUS、镜头、环境、开场和输入所有权。
3. **生成核心场景**：树、装饰、四臂星河、雪谷、世界降雪与照片独立层。
4. **实现连续动画**：散开、聚合、中断恢复、树顶星、慢转、镜头和老人麋鹿。
5. **实现开场**：真实阶段进度、程序化信封、后期预热、自上而下星尘成树、两侧烟花与镜头配合、跳过/减少动态效果。
6. **接入交互与存储**：鼠标、键盘、手势状态机、媒体上传、错误降级。
7. **实际验证后交付**：能运行不等于已验证；报告已测内容及未测限制，不虚构摄像头测试。

交付前逐项检查：

- [ ] 完整 HTML，模块语法正确，无省略占位、重复 DOM ID、控制台或 shader 错误。
- [ ] 正常开场、跳过、减少动态效果、慢网络/失败路径不会永久遮住页面。
- [ ] 星尘先凝成五角星再溶现实体星并持续旋转；金色骨架粒子与灯带前沿同步自上而下；松枝由顶至根融合；装饰、礼物、麋鹿依序落定。
- [ ] 烟花在树两侧且完整入画，镜头后拉上扬后平滑落到主取景；跳过 / 减少动态效果时不放烟花、直接显示完整树。
- [ ] 成树六项控件默认读数正确；重播、恢复默认可用；成树结束后散开 / 聚合与未改动前一致。
- [ ] 最大默认密度、字体、字号、雪花、亮度与对应控件一致。
- [ ] 四臂星辰随时间旋转；聚合连续；中断不跳变；未改成用户未要求的环带。
- [ ] 星辰在树前后均有分布，正面/侧面投影不同，不退回镜头平面；六项空间控件与默认读数一致。
- [ ] 空间输入及重置实时更新 uniforms、geometry 不重建、FOCUS 不退出；resize 与密度重建保留当前空间参数。
- [ ] 五镜头均可见降雪，取景/天气/密度/沉浸不重置照片或模式。
- [ ] 原色照片、宽高比、默认 Merry / Christmas、删除当前及清空行为正确。
- [ ] 捏合第一次确认、再捏下一张、空白退出、长捏不连发、释放抖动及误拳保护通过。
- [ ] V 旋转与张掌、握拳互不冲突；鼠标拖动时手势不抢占。
- [ ] 面板首次 idle 收起、互动暂停、手动重开保持、手机布局和焦点操作正确。
- [ ] 320×568、390×700、700×390、900×650 无横向溢出；较长全屏提示、按钮换行后面板仍避让；移动展开面板时标题与预览不遮挡控件。
- [ ] 浏览器 mobile 模拟可验证布局与 shader，但不等于 iPhone Safari 真机验证；刘海安全区、地址栏变化、触摸和权限需目标设备复测。
- [ ] 摄像头权限拒绝、模型失败、音频播放拒绝、存储失败可恢复。
- [ ] 若有浏览器工具，检查桌面/手机截图与真实渲染；若没有，明确待验证，不声称已达电影 CG 或稳定 60fps。

**生成目标**：不是堆叠特效，而是一棵让用户能稳定旋转、散开、查看回忆，并在雪夜中点亮愿望的圣诞树。
