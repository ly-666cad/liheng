/* 力衡 · 理论力学交互实验室 —— 第二篇 运动学（第 6—9 章） */
window.CHAPTERS = (window.CHAPTERS || []).concat([
  {
    id: 6,
    part: "kinematics",
    title: "点的运动学",
    en: "Kinematics of a Particle",
    tagline: "不管力，先把“怎么动”用方程写清楚。",
    minutes: 6,
    tags: ["运动方程", "自然坐标", "切向法向加速度"],
    intro: "点的运动学研究点相对于所选参考系的几何位置随时间的变化。核心是确定运动方程，并通过对时间求导得到速度与加速度。",
    objectives: [
      "掌握矢量法、直角坐标法和自然法描述点的运动。",
      "会由运动方程求点的速度、加速度及其在坐标轴上的投影。",
      "理解切向加速度与法向加速度的物理意义，并会计算曲率半径。"
    ],
    points: [
      {
        title: "矢量法",
        body: String.raw`用位置矢径 $\vec r=\vec r(t)$ 描述点的位置，矢端曲线就是轨迹。速度 $\vec v=\mathrm{d}\vec r/\mathrm{d}t$ 沿轨迹切线；加速度 $\vec a=\mathrm{d}\vec v/\mathrm{d}t=\mathrm{d}^2\vec r/\mathrm{d}t^2$。`
      },
      {
        title: "直角坐标法",
        body: String.raw`运动方程 $x=x(t)$、$y=y(t)$、$z=z(t)$。速度在各轴的投影为 $v_x=\dot x$、$v_y=\dot y$、$v_z=\dot z$；加速度投影为 $a_x=\ddot x$、$a_y=\ddot y$、$a_z=\ddot z$。合速度与合加速度由分量合成得到。`
      },
      {
        title: "自然法：弧坐标与速度",
        body: String.raw`沿已知轨迹取弧坐标 $s(t)$，速度 $v=\mathrm{d}s/\mathrm{d}t=\dot s$ 是代数量，可正可负，正负表示沿弧坐标正向还是反向运动。直角坐标法求速度大小，自然法更便于分析沿轨迹的运动。`
      },
      {
        title: "切向加速度与法向加速度",
        body: String.raw`加速度分解为：切向加速度 $a_\tau=\mathrm{d}v/\mathrm{d}t=\ddot s$，反映速度大小的变化，沿轨迹切线；法向加速度 $a_n=v^2/\rho$，反映速度方向的变化，永远指向曲率中心。全加速度 $a=\sqrt{a_\tau^2+a_n^2}$。匀速曲线运动 $a_\tau=0$ 但 $a_n\ne0$；直线运动 $a_n=0$。`
      }
    ],
    formulas: [
      { name: "矢量形式", tex: String.raw`\vec v=\frac{\mathrm{d}\vec r}{\mathrm{d}t},\qquad \vec a=\frac{\mathrm{d}\vec v}{\mathrm{d}t}=\frac{\mathrm{d}^2\vec r}{\mathrm{d}t^2}`, note: "速度沿轨迹切线，加速度指向轨迹凹侧。" },
      { name: "直角坐标中的速度", tex: String.raw`v_x=\frac{\mathrm{d}x}{\mathrm{d}t},\quad v_y=\frac{\mathrm{d}y}{\mathrm{d}t},\quad v_z=\frac{\mathrm{d}z}{\mathrm{d}t}`, note: "速度大小 v = √(v_x² + v_y² + v_z²)。" },
      { name: "直角坐标中的加速度", tex: String.raw`a_x=\frac{\mathrm{d}^2x}{\mathrm{d}t^2},\quad a_y=\frac{\mathrm{d}^2y}{\mathrm{d}t^2},\quad a_z=\frac{\mathrm{d}^2z}{\mathrm{d}t^2}`, note: "由运动方程求两次导数即得。" },
      { name: "自然法速度", tex: String.raw`v=\frac{\mathrm{d}s}{\mathrm{d}t}=\dot s`, note: "代数量；正负表示沿弧坐标正向或反向。" },
      { name: "切向与法向加速度", tex: String.raw`a_\tau=\frac{\mathrm{d}v}{\mathrm{d}t}=\ddot s,\qquad a_n=\frac{v^2}{\rho}`, note: "ρ 为轨迹在点的曲率半径；a_n 指向曲率中心。" },
      { name: "全加速度", tex: String.raw`a=\sqrt{a_\tau^2+a_n^2},\qquad \tan\varphi=\frac{|a_\tau|}{a_n}`, note: "φ 为全加速度与法线的夹角。" }
    ],
    example: {
      title: "由运动方程求速度、加速度与曲率半径",
      problem: "已知动点的运动方程为 x = 2t（m），y = t²（m），t 以秒计。求 t = 1 s 时动点的速度、加速度、切向加速度、法向加速度及轨迹的曲率半径。",
      steps: [
        {
          title: "求速度分量",
          body: "对运动方程求一阶导数得速度投影，代入 t = 1 s。",
          tex: String.raw`v_x=\frac{\mathrm dx}{\mathrm dt}=2,\qquad v_y=\frac{\mathrm dy}{\mathrm dt}=2t\ \xrightarrow{\,t=1\,}\ \vec v=2\vec i+2\vec j\ (\text{m/s})`
        },
        {
          title: "求速度大小与加速度",
          body: "速度大小为分量的平方和开方；再对速度求导得加速度分量，加速度大小也可直接求出。",
          tex: String.raw`v=\sqrt{2^2+2^2}=2\sqrt2\approx2.83\ \text{m/s};\qquad a_x=0,\ a_y=2\ \Rightarrow\ \vec a=2\vec j\ (\text{m/s}^2),\ a=2\ \text{m/s}^2`
        },
        {
          title: "求切向加速度",
          body: "加速度沿速度方向的投影就是切向加速度，可用 $a_\\tau=(\\vec v\\cdot\\vec a)/v$ 计算。",
          tex: String.raw`a_\tau=\frac{\vec v\cdot\vec a}{v}=\frac{2\times0+2\times2}{2\sqrt2}=\sqrt2\approx1.41\ \text{m/s}^2`
        },
        {
          title: "求法向加速度与曲率半径",
          body: "先由全加速度分解出法向加速度，再用 $a_n=v^2/\\rho$ 求曲率半径。",
          tex: String.raw`a_n=\sqrt{a^2-a_\tau^2}=\sqrt{2^2-(\sqrt2)^2}=\sqrt2\approx1.41\ \text{m/s}^2,\qquad \rho=\frac{v^2}{a_n}=\frac{8}{\sqrt2}=4\sqrt2\approx5.66\ \text{m}`
        }
      ],
      answer: "t = 1 s 时：v = 2√2 ≈ 2.83 m/s，a = 2 m/s²（方向竖直向上），a_τ = a_n = √2 ≈ 1.41 m/s²，曲率半径 ρ = 4√2 ≈ 5.66 m。",
      answerTex: String.raw`v=2\sqrt2\ \text{m/s},\quad a=2\ \text{m/s}^2,\quad a_\tau=a_n=\sqrt2\ \text{m/s}^2,\quad \rho=4\sqrt2\approx5.66\ \text{m}`
    },
    pitfalls: [
      "混淆位移与路程、速度与速率；自然法中 v = ds/dt 是代数量，可正可负。",
      "认为加速度方向总沿速度方向：曲线运动中加速度有法向分量，方向指向轨迹凹侧。",
      "对运动方程求导时漏掉链式法则，例如 x = sin ωt 对时间求导要乘以 ω。"
    ],
    tip: "直角坐标求导，自然坐标分解；先算 a_τ 再算 a_n，别忘 v²/ρ。"
  },

  {
    id: 7,
    part: "kinematics",
    title: "刚体的简单运动",
    en: "Rigid Body: Translation & Rotation",
    tagline: "平移与定轴转动，是刚体一切复杂运动的积木。",
    minutes: 6,
    tags: ["刚体平移", "定轴转动", "传动比"],
    intro: "本章研究刚体的两种基本运动——平行移动和定轴转动，重点掌握定轴转动的角速度、角加速度，以及转动刚体上各点速度、加速度的分布规律。",
    objectives: [
      "理解刚体平移的特点，掌握平移刚体上各点速度、加速度的关系。",
      "掌握定轴转动的转动方程、角速度和角加速度，会解匀变速转动问题。",
      "会求定轴转动刚体上任意点的速度与加速度，理解传动比。"
    ],
    points: [
      {
        title: "刚体平行移动",
        body: "刚体运动时，若其上任意一条直线始终保持与初始位置平行，这种运动称为平行移动（平移）。平移刚体上各点的轨迹形状相同（可以是直线，也可以是曲线），在同一瞬时各点的速度相同、加速度相同。因此平移刚体的运动可以用其上任意一点的运动来代表。"
      },
      {
        title: "定轴转动与转动方程",
        body: String.raw`刚体运动时，若上有一直线始终固定不动，则称定轴转动，该直线为转轴。用角坐标 $\varphi=\varphi(t)$ 描述转动，称为转动方程。角速度 $\omega=\mathrm d\varphi/\mathrm dt$，角加速度 $\alpha=\mathrm d\omega/\mathrm dt=\mathrm d^2\varphi/\mathrm dt^2$。它们是整个刚体共同的量，各点相同。`
      },
      {
        title: "转动刚体上点的速度和加速度",
        body: String.raw`距转轴为 R 的点作圆周运动：速度 $v=R\omega$，方向沿圆周切线；切向加速度 $a_\tau=R\alpha$，法向加速度 $a_n=R\omega^2$，指向轴心；全加速度 $a=\sqrt{a_\tau^2+a_n^2}$，其方向与法向（指向轴心）的夹角 $\theta$ 满足 $\tan\theta=a_\tau/a_n$。`
      },
      {
        title: "传动关系",
        body: String.raw`齿轮传动或带传动中，接触点（啮合点）的速度相等，这是列传动关系的关键。外啮合两轮转向相反，内啮合转向相同；传动比 $i_{12}=\omega_1/\omega_2=R_2/R_1=z_2/z_1$，其中 z 为齿数。`
      }
    ],
    formulas: [
      { name: "转动方程与角速度", tex: String.raw`\varphi=\varphi(t),\qquad \omega=\frac{\mathrm d\varphi}{\mathrm dt}`, note: "ω 是刚体整体的量。" },
      { name: "角加速度", tex: String.raw`\alpha=\frac{\mathrm d\omega}{\mathrm dt}=\frac{\mathrm d^2\varphi}{\mathrm dt^2}`, note: "α 与 ω 同向时加速转动，反向时减速转动。" },
      { name: "匀变速转动公式", tex: String.raw`\omega=\omega_0+\alpha t,\qquad \varphi=\varphi_0+\omega_0 t+\frac12\alpha t^2`, note: "α 为常数；使用时注意正负号。" },
      { name: "转动刚体上点的速度", tex: String.raw`v=R\omega`, note: "方向沿圆周切线，垂直于半径。" },
      { name: "点的切向与法向加速度", tex: String.raw`a_\tau=R\alpha,\qquad a_n=R\omega^2=\frac{v^2}{R}`, note: "a_τ 改变速度大小，a_n 指向轴心、改变速度方向。" },
      { name: "全加速度", tex: String.raw`a=\sqrt{a_\tau^2+a_n^2},\qquad \tan\theta=\frac{a_\tau}{a_n}`, note: "θ 为全加速度与法线（半径）的夹角。" },
      { name: "传动比", tex: String.raw`i_{12}=\frac{\omega_1}{\omega_2}=\frac{R_2}{R_1}=\frac{z_2}{z_1}`, note: "接触点速度相等；外啮合转向相反，内啮合相同。" }
    ],
    example: {
      title: "带轮制动：匀变速定轴转动",
      problem: "半径 R = 0.4 m 的带轮以初角速度 ω₀ = 10 rad/s 转动，制动后作匀减速转动，经过 t = 5 s 停止。求角加速度的大小、制动期间带轮转过的角度以及轮缘上一点走过的路程。",
      steps: [
        {
          title: "判断运动类型并求角加速度",
          body: "制动过程为匀变速转动，已知 ω₀ = 10 rad/s、末角速度 ω = 0、时间 t = 5 s。取转动方向为正，由匀变速公式求角加速度。",
          tex: String.raw`\alpha=\frac{\omega-\omega_0}{t}=\frac{0-10}{5}=-2\ \text{rad/s}^2`
        },
        {
          title: "求转过的角度",
          body: "α 为负表示与转动方向相反（减速）。代入匀变速转动公式求转角。",
          tex: String.raw`\varphi=\omega_0 t+\frac12\alpha t^2=10\times5+\frac12\times(-2)\times5^2=50-25=25\ \text{rad}`
        },
        {
          title: "换算成圈数",
          body: "把弧度换算为转数，便于直观理解。",
          tex: String.raw`n=\frac{\varphi}{2\pi}=\frac{25}{2\pi}\approx3.98\ \text{圈}`
        },
        {
          title: "求轮缘一点走过的路程",
          body: "轮缘上点到轴的距离为 R，弧长等于半径乘转角（弧度的定义）。",
          tex: String.raw`s=R\varphi=0.4\times25=10\ \text{m}`
        }
      ],
      answer: "角加速度大小为 2 rad/s²，方向与转动方向相反；制动期间转过的角度为 25 rad（约 3.98 圈）；轮缘上一点走过的路程为 10 m。",
      answerTex: String.raw`|\alpha|=2\ \text{rad/s}^2,\quad \varphi=25\ \text{rad},\quad s=R\varphi=10\ \text{m}`
    },
    pitfalls: [
      "ω、α 是整个刚体的量，各点相同；而 v、a 与点到轴的距离 R 有关，不能把 v = ωR 用在不在刚体上的点。",
      "法向加速度 a_n = Rω² 永远指向轴心，切向加速度 a_τ = Rα 沿切线，两者物理意义不同，不能混淆。",
      "匀变速转动公式中 α 是带正负号的代数量；计算前先规定正方向，减速时 α 与 ω 反号。"
    ],
    tip: "刚体转，ω、α 人人相同；点的线量，v = Rω 分层看。"
  },

  {
    id: 8,
    part: "kinematics",
    title: "点的合成运动",
    en: "Relative Motion of a Particle",
    tagline: "换个参考系看运动：绝对 = 牵连 + 相对。",
    minutes: 8,
    tags: ["动点动系", "速度合成", "科氏加速度"],
    intro: "同一动点相对不同参考系的运动不同。本章建立绝对运动、相对运动与牵连运动的概念，并用速度合成定理和加速度合成定理（含科氏加速度）把三者联系起来。",
    objectives: [
      "会恰当选取动点与动系，正确区分三种运动及三种速度、加速度。",
      "掌握点的速度合成定理，会用矢量图或投影法求解速度。",
      "掌握牵连运动为转动时的加速度合成定理，理解并计算科氏加速度。"
    ],
    points: [
      {
        title: "三种运动、三种速度与加速度",
        body: String.raw`动点相对定系的运动称为绝对运动（速度 $\vec v_a$、加速度 $\vec a_a$）；动点相对动系的运动称为相对运动（$\vec v_r$、$\vec a_r$）；动系相对定系的运动称为牵连运动，动系上与动点重合的那一点的速度、加速度称为牵连速度、牵连加速度（$\vec v_e$、$\vec a_e$）。牵连点是“动系上与该瞬时动点重合的点”，不是动点本身。`
      },
      {
        title: "速度合成定理",
        body: String.raw`在任一瞬时，动点的绝对速度等于牵连速度与相对速度的矢量和：$\vec v_a=\vec v_e+\vec v_r$。三个速度都是矢量，通常画速度平行四边形或用投影方程求解。`
      },
      {
        title: "牵连运动为平移时的加速度合成",
        body: String.raw`当动系作平移时，没有科氏加速度：$\vec a_a=\vec a_e+\vec a_r$。这是加速度合成定理的简单情形。`
      },
      {
        title: "牵连运动为转动时的加速度合成（科氏定理）",
        body: String.raw`当动系作转动时，$\vec a_a=\vec a_e+\vec a_r+\vec a_k$。科氏加速度 $\vec a_k=2\vec\omega_e\times\vec v_r$，大小 $a_k=2\omega_e v_r\sin\theta$（θ 为 $\vec\omega_e$ 与 $\vec v_r$ 的夹角），方向由右手螺旋定则确定；当 $\vec\omega_e\parallel\vec v_r$ 时 $a_k=0$。`
      }
    ],
    formulas: [
      { name: "速度合成定理", tex: String.raw`\vec v_a=\vec v_e+\vec v_r`, note: "绝对速度 = 牵连速度 + 相对速度（矢量和）。" },
      { name: "牵连速度", tex: String.raw`\vec v_e=\vec\omega_e\times\vec r`, note: "r 为动系上牵连点到转轴的矢径。" },
      { name: "加速度合成（牵连转动）", tex: String.raw`\vec a_a=\vec a_e+\vec a_r+\vec a_k`, note: "牵连运动为转动时必须计入科氏加速度。" },
      { name: "科氏加速度", tex: String.raw`\vec a_k=2\vec\omega_e\times\vec v_r,\qquad a_k=2\omega_e v_r\sin\theta`, note: "方向由右手螺旋定则；ω_e 与 v_r 平行时为零。" },
      { name: "加速度合成（牵连平移）", tex: String.raw`\vec a_a=\vec a_e+\vec a_r`, note: "动系平移时没有科氏加速度。" },
      { name: "相对运动与牵连运动", tex: String.raw`\vec v_r=\frac{\mathrm d\vec r'}{\mathrm dt},\qquad \vec v_e=\vec\omega_e\times\vec r`, note: "r′ 为动点在动系中的位置矢径。" }
    ],
    example: {
      title: "小船渡河：速度合成与运动分解",
      problem: "河宽 d = 120 m，水流速度 v_e = 3 m/s 沿河岸向下游。小船相对水的速度 v_r = 4 m/s，船头始终垂直于河岸。求船相对岸的速度大小与方向、渡河时间以及船被冲向下游的距离。",
      steps: [
        {
          title: "选动点、动系，分析三种运动",
          body: "以岸为定系，以随水一起流动的坐标系为动系，取小船为动点。则：船相对水的速度为相对速度 v_r = 4 m/s，方向垂直河岸指向对岸；水相对岸的速度为牵连速度 v_e = 3 m/s，方向沿河岸向下游；船相对岸的速度为绝对速度 v_a。"
        },
        {
          title: "由速度合成定理求绝对速度",
          body: "牵连速度与相对速度互相垂直，绝对速度是二者的矢量和，用勾股定理求大小。",
          tex: String.raw`\vec v_a=\vec v_e+\vec v_r,\qquad v_a=\sqrt{v_e^2+v_r^2}=\sqrt{3^2+4^2}=5\ \text{m/s}`
        },
        {
          title: "确定绝对速度的方向",
          body: "设绝对速度与河岸（下游方向）的夹角为 θ。",
          tex: String.raw`\tan\theta=\frac{v_r}{v_e}=\frac43\ \Rightarrow\ \theta\approx53.13^\circ\ (\text{偏向上游对岸一侧})`
        },
        {
          title: "求渡河时间与下游漂移距离",
          body: "渡河时间只由垂直河岸的速度分量决定，即相对速度。下游漂移由水流速度和时间决定。",
          tex: String.raw`t=\frac{d}{v_r}=\frac{120}{4}=30\ \text{s};\qquad x=v_e t=3\times30=90\ \text{m}`
        }
      ],
      answer: "船相对岸的速度大小为 5 m/s，与河岸下游方向成约 53.13° 斜向对岸；渡河时间 30 s；被冲向下游 90 m。",
      answerTex: String.raw`v_a=5\ \text{m/s},\quad t=30\ \text{s},\quad x=90\ \text{m}`
    },
    pitfalls: [
      "动点、动系选取不当：动点应选运动明确、相对动系运动简单的点，动系应固连在运动刚体上；三者选错会导致三种运动判断混乱。",
      "加速度合成时漏掉科氏加速度，或把科氏加速度加在牵连运动为平移的情形；科氏加速度方向要用右手螺旋定则判断。",
      "把牵连速度当成动系上任意点的速度：牵连点是动系上与动点瞬时重合的点，不是动点本身，也不一定在动系刚体上。"
    ],
    tip: "定动点、选动系、画三速；速度用合成，加速度遇转动别忘 a_k。"
  },

  {
    id: 9,
    part: "kinematics",
    title: "刚体的平面运动",
    en: "Plane Motion of a Rigid Body",
    tagline: "分解为“随基点的平移 + 绕基点的转动”，再用瞬心一眼看穿速度。",
    minutes: 8,
    tags: ["基点法", "速度瞬心", "速度投影", "平面运动方程"],
    intro: "刚体平面运动是工程中最常见的刚体运动。本章用基点法、速度投影定理和瞬心法研究平面图形上各点的速度，用基点法求加速度。",
    objectives: [
      "理解平面运动的分解：随基点的平移 + 绕基点的转动。",
      "掌握基点法、速度投影定理和瞬心法，会求平面图形上各点的速度。",
      "会用基点法求平面图形上各点的加速度，理解瞬心法的适用范围与限制。"
    ],
    points: [
      {
        title: "平面运动方程与运动分解",
        body: String.raw`作平面运动的刚体，其上任一点都在同一平面内运动。平面运动可以分解为随基点 A 的平移和绕基点 A 的转动：$\vec v_M=\vec v_A+\vec v_{MA}$。刚体的角速度 ω、角加速度 α 对刚体唯一，与基点的选择无关；但不同点的速度、加速度不同。`
      },
      {
        title: "基点法求速度",
        body: String.raw`$\vec v_M=\vec v_A+\vec v_{MA}$，其中相对速度 $\vec v_{MA}=\vec\omega\times\vec r_{AM}$ 垂直于 A、M 的连线，大小为 $\omega\cdot AM$。速度投影定理：刚体上任意两点的速度在该两点连线上的投影相等，即 $[\vec v_A]_{AB}=[\vec v_B]_{AB}$。`
      },
      {
        title: "速度瞬心法",
        body: String.raw`某瞬时平面图形上速度为零的点 P 称为速度瞬心。此时图形上各点的速度分布与绕 P 定轴转动相同：$v_M=\omega\cdot PM$，方向垂直于 PM，转向与 ω 一致。瞬心位置可由两点速度方向的垂线交点确定；当两点速度平行时，用相似三角形比例法求。注意瞬心的位置随瞬时变化，且瞬心加速度一般不为零。`
      },
      {
        title: "加速度的基点法",
        body: String.raw`$\vec a_M=\vec a_A+\vec a_{MA}^n+\vec a_{MA}^\tau$。法向分量 $a_{MA}^n=\omega^2\cdot AM$，方向由 M 指向 A；切向分量 $a_{MA}^\tau=\alpha\cdot AM$，方向垂直于 AM，转向与 α 一致。求加速度一般不能用瞬心法，因为瞬心加速度一般不为零。`
      }
    ],
    formulas: [
      { name: "速度基点法", tex: String.raw`\vec v_M=\vec v_A+\vec v_{MA},\qquad \vec v_{MA}=\vec\omega\times\vec r_{AM}`, note: "v_MA 垂直于 AM，大小为 ω·AM。" },
      { name: "速度投影定理", tex: String.raw`\big[\vec v_A\big]_{AB}=\big[\vec v_B\big]_{AB}`, note: "两点速度在两点连线上投影相等，常用于求速度大小。" },
      { name: "速度瞬心法", tex: String.raw`v_M=\omega\cdot PM`, note: "P 为速度瞬心，v_M 方向垂直于 PM，转向与 ω 一致。" },
      { name: "加速度基点法", tex: String.raw`\vec a_M=\vec a_A+\vec a_{MA}^{n}+\vec a_{MA}^{\tau}`, note: "法向指向 A，切向垂直于 AM。" },
      { name: "加速度分量", tex: String.raw`a_{MA}^{n}=\omega^2\,AM,\qquad a_{MA}^{\tau}=\alpha\,AM`, note: "ω、α 为整个刚体的角速度与角加速度。" },
      { name: "纯滚动圆轮的瞬心", tex: String.raw`\omega=\frac{v_O}{R},\qquad v_P=0`, note: "接触点 P 为瞬心，v_O = ωR。" }
    ],
    example: {
      title: "纯滚动圆轮上点的速度",
      problem: "半径 R = 0.2 m 的圆轮沿水平地面作纯滚动，轮心 O 的速度 v_O = 1 m/s。求轮子的角速度，以及轮缘最高点 A 和最右端点 B 的速度。",
      steps: [
        {
          title: "确定速度瞬心与角速度",
          body: "纯滚动时轮与地面的接触点 P 瞬时速度为零，P 即速度瞬心。轮心速度为 v_O = ωR，方向向右；轮子顺时针转动。",
          tex: String.raw`\omega=\frac{v_O}{R}=\frac{1}{0.2}=5\ \text{rad/s}\ (\text{顺时针})`
        },
        {
          title: "求最高点 A 的速度",
          body: "最高点 A 到瞬心 P 的距离为 2R，速度方向垂直于 PA，即水平方向。",
          tex: String.raw`PA=2R=0.4\ \text{m},\qquad v_A=\omega\cdot PA=5\times0.4=2\ \text{m/s}\ (\text{水平向右})`
        },
        {
          title: "求最右端点 B 的速度大小",
          body: "最右端点 B 到瞬心 P 的距离为正方形的对角线长度。",
          tex: String.raw`PB=\sqrt{R^2+R^2}=\sqrt2R\approx0.283\ \text{m},\qquad v_B=\omega\cdot PB=5\times\sqrt2\times0.2=\sqrt2\approx1.41\ \text{m/s}`
        },
        {
          title: "确定 B 点速度方向并校核",
          body: "v_B 垂直于 PB，指向右下方（与水平方向成 45°）。也可用基点法校核：$\\vec v_B=\\vec v_O+\\vec\\omega\\times\\vec r_{OB}=(1,-1)$ m/s。",
          tex: String.raw`\vec v_B=\vec v_O+\vec\omega\times\vec r_{OB}=1\vec i-\omega R\vec j=(1,-1)\ \text{m/s}\ \Rightarrow\ v_B=\sqrt2\ \text{m/s},\ \text{指向右下 }45^\circ`
        }
      ],
      answer: "轮子角速度 ω = 5 rad/s（顺时针）；最高点 A 速度 2 m/s，水平向右；最右端点 B 速度 √2 ≈ 1.41 m/s，方向垂直于 PB 向右下，与水平成 45°。",
      answerTex: String.raw`\omega=5\ \text{rad/s}\ (\text{顺时针}),\quad v_A=2\ \text{m/s}\ (\rightarrow),\quad v_B=\sqrt2\ \text{m/s}\ (\searrow 45^\circ)`
    },
    pitfalls: [
      "把速度瞬心当成加速度为零的点：瞬心只是瞬时速度为零，其加速度一般不为零，求加速度必须用基点法。",
      "认为瞬心在空间中的位置固定不变；瞬心随运动瞬时改变，纯滚动圆轮的瞬心总在接触点，但接触点在不断更换。",
      "用基点法时把相对速度 v_MA 方向画错：它垂直于连线 AM，转向应与 ω 一致，而不是沿连线或沿速度方向。"
    ],
    tip: "求速度找瞬心，求加速度回基点；ω、α 对全刚体唯一，别对每个点重新算。"
  }
]);
