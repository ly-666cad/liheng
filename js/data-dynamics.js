/* 力衡 · 理论力学交互实验室 —— 第三篇 动力学（第 10—17 章） */
window.CHAPTERS = (window.CHAPTERS || []).concat([
  {
    id: 10,
    part: "dynamics",
    title: "质点动力学的基本方程",
    en: "Equations of Motion of a Particle",
    tagline: "牛顿三定律在工程坐标下的落地：列方程、求加速度、反求力。",
    minutes: 6,
    tags: ["牛顿第二定律", "微分方程", "惯性系"],
    intro: "质点动力学研究力与质点运动之间的关系。把牛顿第二定律用坐标投影写出来，就得到质点运动微分方程；已知力求运动，或已知运动求力，是两类基本问题。",
    objectives: [
      "理解惯性参考系、质量与力的概念，掌握牛顿第二定律。",
      "会把质点运动微分方程写成直角坐标、自然坐标和极坐标投影式。",
      "掌握动力学两类基本问题的求解思路，了解非惯性系与惯性力。"
    ],
    points: [
      {
        title: "牛顿第二定律与惯性参考系",
        body: String.raw`在惯性参考系中，质点的加速度与所受合力成正比、与质量成反比，且方向与合力相同：$\vec F=m\vec a$。它仅适用于惯性参考系中的质点，且力、质量、加速度需用国际单位制（N、kg、m/s²）。`
      },
      {
        title: "直角坐标形式的运动微分方程",
        body: String.raw`将 $\vec F=m\vec a$ 投影到固定直角坐标轴：$\sum F_x=m\ddot x$，$\sum F_y=m\ddot y$，$\sum F_z=m\ddot z$。积分求解时要注意初始条件（初位置与初速度）。`
      },
      {
        title: "自然坐标形式的运动微分方程",
        body: String.raw`沿轨迹切线与主法线投影：$\sum F_\tau=m\ddot s$，$\sum F_n=m v^2/\rho$，$\sum F_b=0$（副法线方向）。它把切向的运动变化与法向的向心需求分开，特别适合沿已知轨迹运动的问题。`
      },
      {
        title: "两类基本问题与惯性力",
        body: String.raw`第一类：已知质点运动，求作用力（对运动方程求导）；第二类：已知作用力，求运动（解微分方程或积分）。在非惯性参考系中，可引入惯性力 $\vec F_I=-m\vec a_e$ 后按静力学方式列式。`
      }
    ],
    formulas: [
      { name: "牛顿第二定律", tex: String.raw`\vec F=m\vec a=m\frac{\mathrm d\vec v}{\mathrm dt}=m\frac{\mathrm d^2\vec r}{\mathrm dt^2}`, note: "惯性系、质点、矢量形式。" },
      { name: "直角坐标运动微分方程", tex: String.raw`\sum F_x=m\ddot x,\qquad \sum F_y=m\ddot y,\qquad \sum F_z=m\ddot z`, note: "最常用的求解形式。" },
      { name: "自然坐标运动微分方程", tex: String.raw`\sum F_\tau=m\ddot s,\qquad \sum F_n=\frac{mv^2}{\rho},\qquad \sum F_b=0`, note: "适合沿已知轨迹运动的问题。" },
      { name: "极坐标运动微分方程", tex: String.raw`\sum F_r=m(\ddot r-r\dot\varphi^2),\qquad \sum F_\varphi=m(r\ddot\varphi+2\dot r\dot\varphi)`, note: "注意法向加速度来自旋转。" },
      { name: "惯性力", tex: String.raw`\vec F_I=-m\,\vec a_e`, note: "非惯性系中引入，方向与牵连加速度相反。" },
      { name: "运动学关系", tex: String.raw`a_\tau=\frac{\mathrm dv}{\mathrm dt},\qquad a_n=\frac{v^2}{\rho}`, note: "用于把运动微分方程投影到切向与法向。" }
    ],
    example: {
      title: "水平面上受恒力作用：已知力求运动",
      problem: "质量 m = 2 kg 的物体静止于水平面上，在水平恒力 F = 10 N 作用下开始运动，物体与水平面间的动摩擦因数 μ = 0.2，g 取 10 m/s²。求物体的加速度、3 s 内滑行的距离和 3 s 末的速度。",
      steps: [
        {
          title: "受力分析与正压力",
          body: "物体在竖直方向无加速度，受重力 G = mg 与支持力 N 平衡。",
          tex: String.raw`\sum F_y=0:\quad N-mg=0\ \Rightarrow\ N=2\times10=20\ \text{N}`
        },
        {
          title: "求摩擦力与加速度",
          body: "滑动摩擦力 f = μN。水平方向由牛顿第二定律求加速度。",
          tex: String.raw`f=\mu N=0.2\times20=4\ \text{N},\qquad a=\frac{F-f}{m}=\frac{10-4}{2}=3\ \text{m/s}^2`
        },
        {
          title: "求 3 s 末速度",
          body: "物体作匀加速直线运动，初速度为零。",
          tex: String.raw`v=at=3\times3=9\ \text{m/s}`
        },
        {
          title: "求 3 s 内位移",
          body: "由匀变速直线运动的位移公式求得。",
          tex: String.raw`s=\frac12at^2=\frac12\times3\times3^2=13.5\ \text{m}`
        }
      ],
      answer: "物体加速度为 3 m/s²；3 s 内滑行 13.5 m；3 s 末速度为 9 m/s。",
      answerTex: String.raw`a=3\ \text{m/s}^2,\qquad s=13.5\ \text{m},\qquad v=9\ \text{m/s}`
    },
    pitfalls: [
      "忘记判断支持力：在水平面或斜面上，支持力 N 不一定等于 mg，需要由竖直方向的平衡方程求出。",
      "摩擦力方向或大小判断错误：静止物体受静摩擦力，其大小由平衡条件决定，不一定等于 μN；滑动摩擦力才用 f = μN。",
      "第二类问题积分时漏掉积分常数或初始条件；求加速度时未把坐标轴方向与运动方向统一。"
    ],
    tip: "受力分析定坐标，列牛顿方程解出 a，再积分或运动学公式求 v、s。"
  },

  {
    id: 11,
    part: "dynamics",
    title: "动量定理",
    en: "Momentum Theorem",
    tagline: "不用关心中间过程的力，只看冲量前后动量怎么变。",
    minutes: 7,
    tags: ["动量", "冲量", "质心运动定理"],
    intro: "动量定理把力的时间累积效应与动量变化联系起来。对质点系，内力相互抵消，因此外力冲量决定总动量的变化；质心运动定理揭示质心运动与外力主矢的关系。",
    objectives: [
      "掌握动量、冲量的概念及动量定理的微分与积分形式。",
      "理解质点系动量定理与动量守恒定律，会判断守恒条件。",
      "掌握质心运动定理，并会求解变质量系统的简单问题。"
    ],
    points: [
      {
        title: "动量与冲量",
        body: String.raw`质点的动量 $\vec p=m\vec v$ 是矢量，方向与速度相同；冲量 $\vec I=\int_{t_1}^{t_2}\vec F\mathrm dt$ 是力对时间的累积。恒力冲量 $\vec I=\vec F(t_2-t_1)$，方向与力相同。`
      },
      {
        title: "动量定理",
        body: String.raw`微分形式：$\mathrm d\vec p/\mathrm dt=\vec F$，即质点动量的时间变化率等于作用力。积分形式：$\vec p_2-\vec p_1=\vec I$，在一段时间内动量的增量等于这段时间内力的冲量。投影到坐标轴可得分量式。`
      },
      {
        title: "质点系动量定理与守恒",
        body: String.raw`质点系总动量 $\vec P=\sum m_i\vec v_i=M\vec v_C$（M 为总质量，$\vec v_C$ 为质心速度）。$\mathrm d\vec P/\mathrm dt=\sum\vec F_i^{(e)}$，内力对总动量无贡献。若外力主矢为零，则总动量守恒；若某轴方向外力主矢为零，则该方向动量守恒。`
      },
      {
        title: "质心运动定理",
        body: String.raw`$\sum\vec F_i^{(e)}=M\vec a_C$。质心运动如同一个质点，其质量等于系统总质量，所受的力是全部外力的主矢。由此可得质心运动守恒的条件：外力主矢为零时质心静止或匀速直线运动。`
      }
    ],
    formulas: [
      { name: "质点动量", tex: String.raw`\vec p=m\vec v`, note: "矢量，方向与速度相同。" },
      { name: "冲量", tex: String.raw`\vec I=\int_{t_1}^{t_2}\vec F\,\mathrm dt`, note: "恒力时 I = F(t₂ − t₁)。" },
      { name: "质点动量定理", tex: String.raw`\frac{\mathrm d\vec p}{\mathrm dt}=\vec F,\qquad \vec p_2-\vec p_1=\vec I`, note: "可投影到各直角坐标轴。" },
      { name: "质点系动量定理", tex: String.raw`\frac{\mathrm d\vec P}{\mathrm dt}=\sum\vec F^{(e)},\qquad \vec P=\sum m_i\vec v_i=M\vec v_C`, note: "内力不改变系统总动量。" },
      { name: "动量守恒", tex: String.raw`\sum\vec F^{(e)}=\vec 0\ \Rightarrow\ \vec P=\text{常矢量}`, note: "某一方向外力为零，则该方向动量守恒。" },
      { name: "质心运动定理", tex: String.raw`\sum\vec F^{(e)}=M\vec a_C,\qquad \vec r_C=\frac{\sum m_i\vec r_i}{M}`, note: "质心运动与质量分布无关。" }
    ],
    example: {
      title: "子弹射入木块：动量守恒与能量损失",
      problem: "光滑水平面上静止一质量 M = 2 kg 的木块，一颗质量 m = 0.01 kg 的子弹以水平速度 v₀ = 500 m/s 射入木块并留在其中。求子弹与木块共同运动的速度，以及碰撞过程损失的动能。",
      steps: [
        {
          title: "确定研究对象与守恒条件",
          body: "以子弹和木块为系统。水平面光滑，水平方向合外力为零，故水平方向动量守恒；竖直方向重力与支持力平衡。碰撞时间很短，内力远大于外力。",
          tex: String.raw`\text{系统水平方向：}\ \sum F_x^{(e)}=0\ \Rightarrow\ p_x\ \text{守恒}`
        },
        {
          title: "列动量守恒方程求共同速度",
          body: "碰前总动量为子弹的动量，碰后两者以共同速度 v 运动。",
          tex: String.raw`mv_0=(M+m)v\ \Rightarrow\ v=\frac{mv_0}{M+m}=\frac{0.01\times500}{2.01}\approx2.49\ \text{m/s}`
        },
        {
          title: "求碰前、碰后的总动能",
          body: "直接代入动能的定义计算。",
          tex: String.raw`T_1=\frac12mv_0^2=\frac12\times0.01\times500^2=1250\ \text{J};\qquad T_2=\frac12(M+m)v^2=\frac12\times2.01\times2.49^2\approx6.22\ \text{J}`
        },
        {
          title: "求损失的动能",
          body: "碰撞中大部分机械能转化为内能（发热、变形）。",
          tex: String.raw`\Delta T=T_1-T_2=1250-6.22\approx1243.8\ \text{J}\ (\text{约占 }99.5\%)`
        }
      ],
      answer: "共同速度为约 2.49 m/s；碰撞过程损失动能约 1243.8 J（约占初始动能的 99.5%）。",
      answerTex: String.raw`v=\frac{mv_0}{M+m}\approx2.49\ \text{m/s},\qquad \Delta T\approx1243.8\ \text{J}`
    },
    pitfalls: [
      "动量是矢量，解题时必须规定正方向，代入时用带正负号的代数量，不能只比较大小。",
      "误用动量守恒：系统动量守恒的条件是合外力为零，而不是“没有外力”或“碰撞很快”；某个方向合外力为零即可在该方向应用守恒。",
      "子弹射入木块过程机械能不守恒：完全非弹性碰撞中动能损失最大，但动量仍守恒；两者不要混淆。"
    ],
    tip: "动量守恒先判方向，冲量等于动量变化；子弹打木块：动量守、动能损。"
  },

  {
    id: 12,
    part: "dynamics",
    title: "动量矩定理",
    en: "Angular Momentum Theorem",
    tagline: "转动问题的“牛顿第二定律”：力矩等于动量矩的时间变化率。",
    minutes: 8,
    tags: ["转动惯量", "动量矩", "转动微分方程", "动量矩守恒"],
    intro: "动量矩定理描述力矩与转动运动的关系，是研究刚体转动和平面运动的基本方程。核心概念是转动惯量与动量矩，定轴转动微分方程是它的直接应用。",
    objectives: [
      "理解质点、质点系动量矩的概念，掌握动量矩定理及其守恒定律。",
      "会计算简单刚体的转动惯量并灵活运用平行移轴定理。",
      "掌握刚体定轴转动微分方程，会分析角加速度与力矩的关系。"
    ],
    points: [
      {
        title: "动量矩",
        body: String.raw`质点的动量矩（角动量）$\vec L_O=\vec r\times m\vec v$，大小为 $mv\cdot d$，方向由右手螺旋定则确定；质点系的动量矩为各质点动量矩的矢量和。动量矩与矩心的选择有关。`
      },
      {
        title: "动量矩定理",
        body: String.raw`对固定点 O：$\mathrm d\vec L_O/\mathrm dt=\sum\vec M_O(\vec F^{(e)})$，即质点系对固定点动量矩的时间变化率等于外力对同一点的主矩。对质心 C 也有类似形式：$\mathrm d\vec L_C/\mathrm dt=\sum\vec M_C(\vec F^{(e)})$。若外力主矩为零，则动量矩守恒。`
      },
      {
        title: "转动惯量与转动微分方程",
        body: String.raw`刚体对轴 z 的转动惯量 $J_z=\sum m_i r_i^2$，取决于质量大小与分布。定轴转动微分方程 $J_z\alpha=\sum M_z(\vec F^{(e)})$，与牛顿第二定律形式相似。常见刚体：均质细杆绕端 $J=ml^2/3$；均质圆盘绕中心轴 $J=\frac12 mR^2$；均质圆环绕中心轴 $J=mR^2$。平行移轴定理 $J_z=J_C+m d^2$。`
      },
      {
        title: "刚体平面运动的微分方程",
        body: String.raw`取质心为基点：$M a_{Cx}=\sum F_x^{(e)}$，$M a_{Cy}=\sum F_y^{(e)}$，$J_C\alpha=\sum M_C(\vec F^{(e)})$。三个方程分别描述质心平动和绕质心转动，是求平面运动刚体加速度与约束反力的基本工具。`
      }
    ],
    formulas: [
      { name: "质点动量矩", tex: String.raw`\vec L_O=\vec r\times m\vec v,\qquad L_O=mvd`, note: "d 为矩心到速度作用线的垂直距离。" },
      { name: "动量矩定理", tex: String.raw`\frac{\mathrm d\vec L_O}{\mathrm dt}=\sum\vec M_O(\vec F^{(e)})`, note: "对固定点或质心均成立。" },
      { name: "定轴转动微分方程", tex: String.raw`J_z\alpha=\sum M_z(\vec F^{(e)}),\qquad J_z=\sum m_i r_i^2`, note: "J_z 为对转轴的转动惯量。" },
      { name: "常见转动惯量", tex: String.raw`\text{细杆(端) }J=\tfrac13ml^2;\quad \text{圆盘(中心) }J=\tfrac12mR^2;\quad \text{圆环 }J=mR^2`, note: "细杆绕中点：J = ml²/12。" },
      { name: "平行移轴定理", tex: String.raw`J_z=J_{z_C}+md^2`, note: "d 为两平行轴间的距离，J_C 必须对质心轴。" },
      { name: "平面运动微分方程", tex: String.raw`Ma_{Cx}=\sum F_x^{(e)},\quad Ma_{Cy}=\sum F_y^{(e)},\quad J_C\alpha=\sum M_C(\vec F^{(e)})`, note: "质心运动 + 绕质心转动。" }
    ],
    example: {
      title: "圆盘制动：定轴转动微分方程",
      problem: "质量 m = 50 kg、半径 R = 0.4 m 的均质圆盘绕其中心水平轴转动，初始静止。现施加主动力矩 M = 20 N·m 使其转动，轴承摩擦阻力矩恒为 M_f = 4 N·m（方向与转动方向相反）。求圆盘的角加速度以及启动 5 s 后的角速度。",
      steps: [
        {
          title: "求圆盘对转轴的转动惯量",
          body: "均质圆盘绕通过质心并垂直于盘面的轴，转动惯量为 J = ½mR²。",
          tex: String.raw`J=\frac12mR^2=\frac12\times50\times0.4^2=4\ \text{kg·m}^2`
        },
        {
          title: "列定轴转动微分方程求角加速度",
          body: "取转动方向为正，主动力矩为正，摩擦阻力矩为负。",
          tex: String.raw`J\alpha=M-M_f\ \Rightarrow\ \alpha=\frac{20-4}{4}=4\ \text{rad/s}^2`
        },
        {
          title: "求 5 s 后的角速度",
          body: "圆盘作匀角加速转动，初角速度为零。",
          tex: String.raw`\omega=\alpha t=4\times5=20\ \text{rad/s}`
        },
        {
          title: "补充：若摩擦可忽略",
          body: "若轴承光滑（M_f = 0），角加速度会更大，可见阻力矩的影响不可忽视。",
          tex: String.raw`\alpha_0=\frac{M}{J}=\frac{20}{4}=5\ \text{rad/s}^2,\qquad \omega_0=5\times5=25\ \text{rad/s}`
        }
      ],
      answer: "圆盘角加速度为 4 rad/s²；启动 5 s 后角速度为 20 rad/s。（若忽略摩擦，角加速度为 5 rad/s²，5 s 后为 25 rad/s。）",
      answerTex: String.raw`\alpha=4\ \text{rad/s}^2,\qquad \omega=20\ \text{rad/s}`
    },
    pitfalls: [
      "转动惯量必须对指定轴计算，不能随意套用公式；圆盘对边缘轴的转动惯量要用平行移轴定理 J = ½mR² + mR² = 3/2 mR²。",
      "求动量矩时只算平动部分而漏掉转动部分，或对动点用动量矩定理时忘记附加项；对固定点和质心使用定理最稳妥。",
      "平行移轴定理中两轴必须平行，且 J_C 必须是对过质心的平行轴的转动惯量；对任意轴不能直接套用。"
    ],
    tip: "力矩找矩心，转动惯量看分布；定轴转动一条式：Jα = ΣM_z。"
  },

  {
    id: 13,
    part: "dynamics",
    title: "动能定理",
    en: "Work-Energy Theorem",
    tagline: "力的空间累积 = 动能的改变，求解速度与位移的利器。",
    minutes: 8,
    tags: ["功", "动能", "势能", "机械能守恒"],
    intro: "动能定理把力的空间累积效应与动能变化联系起来。它只涉及功与动能两个标量，求速度、位移和功时非常方便；引入势能后可得机械能守恒定律。",
    objectives: [
      "掌握力的功、功率的计算，会求常见力（重力、弹力、摩擦力、力偶）的功。",
      "理解动能、势能的概念，掌握质点系动能定理与机械能守恒条件。",
      "会运用动能定理求解速度、位移、功等动力学问题。"
    ],
    points: [
      {
        title: "力的功与功率",
        body: String.raw`力的元功 $\delta W=\vec F\cdot\mathrm d\vec r=F\,\mathrm ds\cos\theta$；恒力功 $W=F s\cos\theta$。重力的功只与起止点高度差有关，$W=mg(h_1-h_2)$；弹性力 $F=-kx$ 的功 $W=\frac12k(x_1^2-x_2^2)$；摩擦力做负功。功率 $P=\delta W/\mathrm dt=\vec F\cdot\vec v$。`
      },
      {
        title: "动能与动能定理",
        body: String.raw`质点动能 $T=\frac12mv^2$；质点系动能 $T=\sum\frac12m_i v_i^2$。微分形式：$\mathrm dT=\sum\delta W$；积分形式：$T_2-T_1=\sum W$，即质点系在某一过程中动能的改变等于所有力（外力和内力）在此过程中所做功的代数和。理想约束（光滑铰链、光滑接触、刚性杆）的内力不做功或做功之和为零。`
      },
      {
        title: "势能、保守力与机械能守恒",
        body: String.raw`若力的功只与起止位置有关而与路径无关，称为保守力（重力、弹力、万有引力）。保守力势能 $V$ 满足 $W_{\text{保}}=V_1-V_2$。体系机械能 $E=T+V$；当只有保守力做功（非保守力不做功或不做功合为零）时，机械能守恒：$E_1=E_2$。`
      },
      {
        title: "功率方程与机械效率",
        body: String.raw`质点系功率方程：$\mathrm dT/\mathrm dt=\sum P_i$，即动能的时间变化率等于输入功率与消耗功率之差。机械效率 $\eta=P_{\text{有用}}/P_{\text{输入}}$，总是小于 1。`
      }
    ],
    formulas: [
      { name: "力的元功与功", tex: String.raw`\delta W=\vec F\cdot\mathrm d\vec r,\qquad W=\int_A^B F\,,\mathrm ds\cos\theta`, note: "功是标量，可正可负。" },
      { name: "重力的功", tex: String.raw`W=mg(h_1-h_2)`, note: "只与起止点高度有关。" },
      { name: "弹力的功", tex: String.raw`W=\frac12k(x_1^2-x_2^2)`, note: "x 为弹簧的伸长量或压缩量。" },
      { name: "质点动能与动能定理", tex: String.raw`T=\frac12mv^2,\qquad T_2-T_1=W`, note: "质点系中 W 含所有力的功。" },
      { name: "质点系动能", tex: String.raw`T=\sum\frac12m_i v_i^2`, note: "也可写成 T = T_C + T_rel 的形式。" },
      { name: "机械能守恒", tex: String.raw`E=T+V=\text{常量}\quad(\text{只有保守力做功})`, note: "非保守力做功不为零时机械能不守恒。" },
      { name: "功率", tex: String.raw`P=\frac{\delta W}{\mathrm dt}=\vec F\cdot\vec v,\qquad \eta=\frac{P_{\text{有用}}}{P_{\text{输入}}}`, note: "效率总小于 1。" }
    ],
    example: {
      title: "斜面下滑：有摩擦时的动能定理",
      problem: "质量 m = 2 kg 的物体从静止开始沿倾角 θ = 30° 的斜面下滑，滑行距离 s = 4 m 后到达底端。物体与斜面间的动摩擦因数 μ = 0.2，g 取 10 m/s²。求物体到达底端时的速度大小。",
      steps: [
        {
          title: "受力分析与各力做功",
          body: "物体受重力 G、支持力 N 和摩擦力 f。支持力与位移垂直不做功；重力做正功，摩擦力做负功。",
          tex: String.raw`W_G=mgs\sin\theta=2\times10\times4\times0.5=40\ \text{J};\qquad N=mg\cos\theta,\ \ f=\mu N=0.2\times2\times10\times\frac{\sqrt3}{2}\approx3.464\ \text{N}`
        },
        {
          title: "求摩擦力做的功",
          body: "摩擦力方向与位移方向相反，做负功。",
          tex: String.raw`W_f=-fs=-3.464\times4\approx-13.86\ \text{J}`
        },
        {
          title: "用动能定理求速度",
          body: "初动能为零，总功等于末动能。",
          tex: String.raw`W_G+W_f=\frac12mv^2-0\ \Rightarrow\ 40-13.86=26.14\ \text{J}=\frac12\times2\times v^2\ \Rightarrow\ v=\sqrt{26.14}\approx5.11\ \text{m/s}`
        },
        {
          title: "对照：光滑斜面的速度",
          body: "若 μ = 0，全部重力功转为动能，速度更大。",
          tex: String.raw`\mu=0:\quad v=\sqrt{2gs\sin\theta}=\sqrt{2\times10\times4\times\frac12}=\sqrt{40}\approx6.32\ \text{m/s}`
        }
      ],
      answer: "物体到达斜面底端时的速度约为 5.11 m/s（若斜面光滑则为 6.32 m/s）。",
      answerTex: String.raw`v\approx5.11\ \text{m/s}`
    },
    pitfalls: [
      "漏算或错算摩擦力做功：摩擦力方向与相对运动方向相反，做负功，且功与路程有关而不是位移。",
      "动能定理适用于整个质点系时，除了外力还要考虑内力做的功；只有在理想约束或刚体内部才有内力功之和为零的简化。",
      "误用机械能守恒：有摩擦力、非保守力做功时机械能不守恒，但动能定理仍然成立。"
    ],
    tip: "求速度用动能，先算总功再算能；有摩擦减功，光滑守机械能。"
  },

  {
    id: 14,
    part: "dynamics",
    title: "达朗贝尔原理（动静法）",
    en: "D'Alembert's Principle",
    tagline: "加一个惯性力，把动力学问题“变”成静力学问题。",
    minutes: 7,
    tags: ["惯性力", "动静法", "惯性力系简化"],
    intro: "达朗贝尔原理通过引入惯性力，把动力学方程写成静力平衡方程的形式，称为动静法。它在求解刚体系统的约束反力和动反力时十分方便。",
    objectives: [
      "理解惯性力的概念，掌握达朗贝尔原理的表述。",
      "掌握平移、定轴转动、平面运动刚体惯性力系的简化结果。",
      "会用动静法求解刚体系统问题，了解转动刚体的动反力。"
    ],
    points: [
      {
        title: "惯性力与达朗贝尔原理",
        body: String.raw`质点相对惯性系运动时，定义惯性力 $\vec F_I=-m\vec a$（与加速度方向相反）。达朗贝尔原理：在质点运动的每一瞬时，作用于质点的主动力、约束反力与惯性力构成平衡力系：$\vec F+\vec F_N+\vec F_I=0$。对质点系同样成立（各质点的惯性力均需计入）。`
      },
      {
        title: "平移刚体的惯性力系",
        body: String.raw`平移刚体各点加速度相同，惯性力系可简化为通过质心的一个合力：$\vec F_I=-M\vec a_C$，对质心的惯性力偶矩为零。`
      },
      {
        title: "定轴转动刚体的惯性力系",
        body: String.raw`绕定轴匀速转动且轴线通过质心的刚体，各点惯性力构成汇交于轴的力系；惯性力系向转轴上一点简化，可得到一个惯性力（主矢）和一个惯性力偶（主矩）。一般 $\vec F_I=-M\vec a_C$；绕定轴转动时惯性力偶矩 $M_I=J_z\alpha$（对转轴）。对于质量分布不匀或转轴不通过质心的转子，将出现动反力，需要动平衡。`
      },
      {
        title: "平面运动刚体的惯性力系",
        body: String.raw`以质心为简化中心：惯性力 $\vec F_I=-M\vec a_C$，惯性力偶矩 $M_{IC}=-J_C\alpha$（方向与 α 相反）。与达朗贝尔原理结合，可列静力平衡方程求解约束反力。`
      }
    ],
    formulas: [
      { name: "惯性力", tex: String.raw`\vec F_I=-m\vec a`, note: "方向与加速度相反，是假想力。" },
      { name: "达朗贝尔原理", tex: String.raw`\vec F+\vec F_N+\vec F_I=\vec 0\quad(\text{质点})`, note: "主动力 + 约束反力 + 惯性力 = 0。" },
      { name: "平移刚体的惯性力", tex: String.raw`\vec F_I=-M\vec a_C,\qquad M_{IC}=0`, note: "通过质心，无惯性力偶。" },
      { name: "平面运动刚体的惯性力系", tex: String.raw`\vec F_I=-M\vec a_C,\qquad M_{IC}=-J_C\alpha`, note: "均作用于质心简化中心。" },
      { name: "定轴转动的惯性力偶", tex: String.raw`M_I=J_z\alpha\ (\text{对转轴})`, note: "方向与角加速度相反。" },
      { name: "动静法平衡方程", tex: String.raw`\sum\vec F=0:\ \sum F_x=0,\ \sum F_y=0,\ \sum M_O=0`, note: "把惯性力视作真实力列静力平衡。" }
    ],
    example: {
      title: "用动静法求圆盘制动的力矩",
      problem: "均质圆盘质量 m = 20 kg，半径 R = 0.3 m，绕通过质心的水平轴以角速度 ω₀ = 30 rad/s 转动。现施加制动力矩，使圆盘在 t = 5 s 内匀减速停止。用动静法求制动力矩的大小。",
      steps: [
        {
          title: "确定运动学量与角加速度",
          body: "匀减速转动，末角速度为零。取转动方向为正，则角加速度为负。",
          tex: String.raw`\alpha=\frac{\omega-\omega_0}{t}=\frac{0-30}{5}=-6\ \text{rad/s}^2`
        },
        {
          title: "求圆盘对转轴的转动惯量",
          body: "均质圆盘绕通过质心并垂直于盘面的轴转动。",
          tex: String.raw`J_C=\frac12mR^2=\frac12\times20\times0.3^2=0.9\ \text{kg·m}^2`
        },
        {
          title: "加惯性力偶并列动静法平衡方程",
          body: "圆盘质心在转轴上，惯性主矢为零；惯性力偶矩大小 M_I = |J_C α|，方向与角加速度相反（即与转动方向相同）。制动后圆盘只受制动力矩 M 与惯性力偶，对转轴取矩平衡。",
          tex: String.raw`M_I=J_C|\alpha|=0.9\times6=5.4\ \text{N·m};\qquad \sum M_O=0:\ -M+M_I=0\ \Rightarrow\ M=M_I=5.4\ \text{N·m}`
        },
        {
          title: "校核：用动量矩定理",
          body: "直接列定轴转动微分方程，结果一致。",
          tex: String.raw`M=J_C|\alpha|=5.4\ \text{N·m}`
        }
      ],
      answer: "制动力矩的大小为 5.4 N·m，方向与圆盘的转动方向相同（起阻碍转动的作用）。",
      answerTex: String.raw`M=J_C|\alpha|=\frac12mR^2|\alpha|=5.4\ \text{N·m}`
    },
    pitfalls: [
      "惯性力是假想力，不能作为一个真实的受力画在受力图上代替约束反力；它是为列动静法平衡方程而“补”的。",
      "惯性力系的简化点选错：对平面运动刚体，惯性力偶矩必须对质心计算，惯性力简化为通过质心的主矢。",
      "只考虑平动惯性力而忽略了转动惯性力偶，或把惯性力矩方向弄反（惯性力矩方向与角加速度方向相反）。"
    ],
    tip: "加个惯性力，动力变静力；质心矢、质心偶，方向都与 a、α 反。"
  },

  {
    id: 15,
    part: "dynamics",
    title: "虚位移原理",
    en: "Principle of Virtual Work",
    tagline: "理想约束下，给系统一个“假想的小位移”，虚功之和为零便是平衡。",
    minutes: 7,
    tags: ["虚位移", "理想约束", "虚功方程"],
    intro: "虚位移原理用虚功方程给出了质点系平衡的充要条件，是分析力学的基础。它只考虑主动力，不涉及约束反力，特别适用于复杂机构平衡问题。",
    objectives: [
      "理解虚位移、理想约束的概念，掌握虚位移原理的表述。",
      "会建立虚功方程求解系统的平衡位置或平衡力。",
      "了解自由度和广义坐标的概念，会求简单的广义力。"
    ],
    points: [
      {
        title: "虚位移与理想约束",
        body: "在给定瞬时，质点在约束允许的条件下可能发生的无限小位移，称为虚位移（δr，是变分而不是真实位移）。约束反力在虚位移上所做虚功之和为零的约束称为理想约束，如光滑固定面、光滑铰链、不可伸长的柔索、刚性连接等。"
      },
      {
        title: "虚位移原理",
        body: String.raw`具有理想、双面、定常约束的质点系，在给定位置上保持平衡的充要条件是：作用于系统的所有主动力在任意虚位移中所做虚功之和为零，即 $\delta W=\sum\vec F_i\cdot\delta\vec r_i=0$。其解析形式为 $\sum(F_{xi}\delta x_i+F_{yi}\delta y_i+F_{zi}\delta z_i)=0$。`
      },
      {
        title: "用虚位移原理求约束反力",
        body: "求解某约束反力时，可解除该约束并以相应的反力代替，同时给该约束方向一个虚位移，再列虚功方程。注意此时把该反力当作主动力处理。"
      },
      {
        title: "自由度与广义坐标",
        body: String.raw`确定质点系位置的独立坐标数称为自由度，这些独立坐标称为广义坐标。广义力 $Q_j=\delta W/\delta q_j$，当 $\delta W=Q_1\delta q_1+\cdots+Q_k\delta q_k$ 时，平衡条件为所有 $Q_j=0$。`
      }
    ],
    formulas: [
      { name: "虚功", tex: String.raw`\delta W=\vec F\cdot\delta\vec r=F\,\delta s\cos\theta`, note: "δr 为约束允许的无限小虚位移。" },
      { name: "虚位移原理", tex: String.raw`\sum\vec F_i\cdot\delta\vec r_i=0\quad(\text{对任意虚位移})`, note: "理想约束下只计主动力的虚功。" },
      { name: "解析形式", tex: String.raw`\sum_i(F_{xi}\delta x_i+F_{yi}\delta y_i+F_{zi}\delta z_i)=0`, note: "将各力投影到坐标轴上。" },
      { name: "理想约束条件", tex: String.raw`\sum\vec F_{Ni}\cdot\delta\vec r_i=0`, note: "光滑面、光滑铰链、不可伸长柔索等。" },
      { name: "广义力与平衡条件", tex: String.raw`Q_j=\frac{\delta W}{\delta q_j},\qquad Q_j=0\ (j=1,\dots,k)`, note: "平衡时所有广义力为零。" },
      { name: "常见虚位移关系", tex: String.raw`s=r\varphi,\qquad \delta s=r\,\delta\varphi`, note: "定轴转动中弧位移与转角的关系。" }
    ],
    example: {
      title: "简支梁支座反力的虚位移解法",
      problem: "长为 l 的简支梁 AB，在距 A 端 a 处受向下的集中力 F 作用。梁的自重不计。用虚位移原理求 B 端支座的反力。",
      steps: [
        {
          title: "解除约束，代以约束反力",
          body: "解除 B 端的支座约束，代之以竖向反力 N_B（假设向上为正）。此时梁可绕 A 端作定轴转动，系统有一个自由度。",
          tex: String.raw`\delta\theta\ \text{为梁绕 A 的虚转角，}\ N_B\ \text{视为主动力}`
        },
        {
          title: "建立各力作用点的虚位移关系",
          body: "力 F 的作用点距 A 为 a，B 端距 A 为 l。梁绕 A 点微转时，各点虚位移的大小等于该点到 A 的距离乘以虚转角 δθ，方向竖直（顺时针微转时向下）。",
          tex: String.raw`\delta y_P=a\,\delta\theta,\qquad \delta y_B=l\,\delta\theta`
        },
        {
          title: "列虚功方程",
          body: "取梁绕 A 点顺时针虚转 δθ：力 F 的作用点下移 a δθ，向下的 F 做正功 F·a δθ；B 端下移 l δθ，而假设向上的反力 N_B 做负功 −N_B·l δθ。令虚功之和为零，即可解出 N_B。",
          tex: String.raw`\delta W=F\cdot a\,\delta\theta-N_B\cdot l\,\delta\theta=0\ \Rightarrow\ N_B=\frac{Fa}{l}`
        },
        {
          title: "校核：用静力平衡方程",
          body: "对 A 点取矩，由力矩平衡可得相同结果。",
          tex: String.raw`\sum M_A=0:\ F\cdot a-N_B\cdot l=0\ \Rightarrow\ N_B=\frac{Fa}{l}`
        }
      ],
      answer: "B 端支座反力大小为 N_B = Fa/l，方向竖直向上（与假设一致）。",
      answerTex: String.raw`N_B=\frac{Fa}{l}\ (\text{向上})`
    },
    pitfalls: [
      "把虚位移与真实位移混淆：虚位移是在给定瞬时约束允许的假想无限小位移，与时间、实际运动无关。",
      "应用虚功方程时漏掉某些作用点的虚位移，或虚位移方向与力方向不匹配导致正负号错误；应统一选取广义虚位移方向。",
      "若约束不是理想约束（如有摩擦），摩擦力也应作为主动力计入虚功方程。"
    ],
    tip: "解约束、给虚位移、算虚功；理想约束不算功，平衡条件 ΣδW = 0。"
  },

  {
    id: 16,
    part: "dynamics",
    title: "碰撞",
    en: "Impact",
    tagline: "极其短暂、极其剧烈的相互作用：动量守恒 + 恢复系数。",
    minutes: 6,
    tags: ["碰撞冲量", "恢复系数", "动能损失", "撞击中心"],
    intro: "碰撞是物体在极短时间内速度发生突变的现象。碰撞过程中碰撞力很大、作用时间极短，通常忽略普通力；动量守恒与恢复系数是分析碰撞的两大支柱。",
    objectives: [
      "理解碰撞的特点、基本假设及碰撞的分类。",
      "掌握恢复系数与两球对心碰撞的速度公式。",
      "会求碰撞中的冲量、动能损失，了解撞击中心的概念。"
    ],
    points: [
      {
        title: "碰撞的特点与分类",
        body: "碰撞过程中物体间的作用力（碰撞力）很大，作用时间极短。合理假设：碰撞期间物体位移极小可忽略（位置不变），普通力（重力等）的冲量远小于碰撞冲量可忽略；碰撞只改变速度而不改变位置。按恢复情况分为完全弹性碰撞、弹性碰撞（部分恢复）和塑性碰撞（完全非弹性）。"
      },
      {
        title: "恢复系数",
        body: String.raw`两物体碰撞后分离的相对速度与碰撞前接近的相对速度之比，称为恢复系数：$e=\frac{v_2'-v_1'}{v_1-v_2}$（对心碰撞，沿连心线取正方向）。$e=1$ 为完全弹性碰撞，$e=0$ 为完全非弹性碰撞（碰后粘在一起）；实际碰撞 $0<e<1$。`
      },
      {
        title: "对心碰撞的速度公式",
        body: String.raw`两球质量 m₁、m₂，碰前速度 v₁、v₂（同向），恢复系数 e。由动量守恒 $m_1v_1+m_2v_2=m_1v_1'+m_2v_2'$ 与恢复系数定义 $v_2'-v_1'=e(v_1-v_2)$ 联立，可解得碰后速度。特别地，完全非弹性碰撞 $v_1'=v_2'=\frac{m_1v_1+m_2v_2}{m_1+m_2}$。`
      },
      {
        title: "碰撞的动能损失与撞击中心",
        body: String.raw`碰撞中由于物体变形发热等原因，动能会有损失，损失量可通过碰前、碰后动能之差求得，它与恢复系数有关。绕定轴转动的刚体受到撞击时，若冲量垂直于转轴与质心的连线，且作用点到转轴的距离满足 $l=\frac{J_z}{m r_C}$（$r_C$ 为质心到转轴的距离），该作用点即为撞击中心：冲量作用线通过它时，轴承处不会产生附加的碰撞反力。`
      }
    ],
    formulas: [
      { name: "恢复系数", tex: String.raw`e=\frac{v_2'-v_1'}{v_1-v_2}`, note: "沿连心线方向；完全弹性 e=1，塑性 e=0。" },
      { name: "对心碰撞动量守恒", tex: String.raw`m_1v_1+m_2v_2=m_1v_1'+m_2v_2'`, note: "碰撞冲量远大于外力冲量。" },
      { name: "碰后速度公式", tex: String.raw`v_1'=\frac{m_1v_1+m_2v_2-m_2e(v_1-v_2)}{m_1+m_2}`, note: "v₂′ 可对称交换下标得到。" },
      { name: "完全非弹性碰撞", tex: String.raw`e=0:\quad v_1'=v_2'=\frac{m_1v_1+m_2v_2}{m_1+m_2}`, note: "动能损失最大，动量仍守恒。" },
      { name: "动能损失", tex: String.raw`\Delta T=\frac12\frac{m_1m_2}{m_1+m_2}(1-e^2)(v_1-v_2)^2`, note: "e = 1 时损失为零。" },
      { name: "完全弹性对心碰撞", tex: String.raw`e=1:\quad v_1'=\frac{(m_1-m_2)v_1+2m_2v_2}{m_1+m_2}`, note: "等质量两球交换速度。" }
    ],
    example: {
      title: "两球对心部分弹性碰撞",
      problem: "光滑水平面上，质量 m₁ = 2 kg 的小球以速度 v₁ = 6 m/s 向右运动，与静止的质量 m₂ = 1 kg 的小球发生对心碰撞，恢复系数 e = 0.5。求碰后两球的速度及碰撞中损失的动能。",
      steps: [
        {
          title: "列动量守恒方程",
          body: "水平方向无外力，总动量守恒；碰前 m₂ 静止。",
          tex: String.raw`m_1v_1+0=m_1v_1'+m_2v_2'\ \Rightarrow\ 2\times6=2v_1'+v_2'\ \Rightarrow\ 2v_1'+v_2'=12`
        },
        {
          title: "列恢复系数关系",
          body: "由恢复系数的定义写出碰后相对速度与碰前相对速度的关系。",
          tex: String.raw`v_2'-v_1'=e(v_1-v_2)=0.5\times(6-0)=3`
        },
        {
          title: "联立求解碰后速度",
          body: "把 v₂′ = v₁′ + 3 代入动量方程。",
          tex: String.raw`2v_1'+(v_1'+3)=12\ \Rightarrow\ v_1'=3\ \text{m/s},\qquad v_2'=6\ \text{m/s}`
        },
        {
          title: "求损失的动能",
          body: "分别计算碰前、碰后的总动能之差。",
          tex: String.raw`T_1=\frac12\times2\times6^2=36\ \text{J},\quad T_2=\frac12\times2\times3^2+\frac12\times1\times6^2=9+18=27\ \text{J}\ \Rightarrow\ \Delta T=9\ \text{J}`
        }
      ],
      answer: "碰后 m₁ 的速度为 3 m/s，m₂ 的速度为 6 m/s（均沿原方向向右）；碰撞损失动能为 9 J。",
      answerTex: String.raw`v_1'=3\ \text{m/s},\quad v_2'=6\ \text{m/s},\quad \Delta T=9\ \text{J}`
    },
    pitfalls: [
      "直接使用动量守恒而忽略恢复系数，导致两个未知速度无法确定；需要动量方程与恢复系数方程联立。",
      "恢复系数定义中的相对速度方向弄错：分子是碰后分离的相对速度（v₂′−v₁′），分母是碰前接近的相对速度（v₁−v₂），两者按同一坐标正方向取。",
      "忽略碰撞中的能量损失，误认为所有碰撞动能都守恒；只有完全弹性碰撞才守恒。"
    ],
    tip: "碰前接近、碰后分离，e = 分离/接近；动量守恒求速度，动能差算损失。"
  },

  {
    id: 17,
    part: "dynamics",
    title: "机械振动",
    en: "Mechanical Vibration",
    tagline: "围绕平衡位置的往复运动：看频率、看阻尼、看共振。",
    minutes: 7,
    tags: ["简谐振动", "固有频率", "阻尼振动", "受迫振动", "共振"],
    intro: "机械振动是工程中普遍存在的现象。本章研究单自由度系统的自由振动、阻尼振动和受迫振动，掌握固有频率、振幅、共振等基本概念与计算方法。",
    objectives: [
      "掌握单自由度系统自由振动的微分方程、固有频率与周期。",
      "会求弹簧-质量系统及等效系统的固有频率，了解能量法。",
      "理解阻尼振动和受迫振动的特点，掌握共振条件。"
    ],
    points: [
      {
        title: "自由振动与固有频率",
        body: String.raw`单自由度无阻尼系统在恢复力作用下的运动微分方程为 $\ddot x+\omega_n^2 x=0$，其解 $x=A\sin(\omega_n t+\varphi)$ 为简谐振动。固有频率 $\omega_n=\sqrt{k/m}$，周期 $T=2\pi/\omega_n$，频率 $f=1/T$。ω_n 只由系统的质量与刚度决定，与初始条件无关。`
      },
      {
        title: "等效刚度与能量法",
        body: String.raw`对于弹簧串联、并联或复杂系统，可求等效刚度 $k_{eq}$ 代入 $\omega_n=\sqrt{k_{eq}/m_{eq}}$。能量法：无阻尼自由振动中机械能守恒，$T_{\max}=V_{\max}$，可由此求固有频率。`
      },
      {
        title: "阻尼自由振动",
        body: String.raw`考虑粘性阻尼时，$\ddot x+2\zeta\omega_n\dot x+\omega_n^2 x=0$。当阻尼较小（ζ<1）时，运动为衰减振动，$\omega_d=\omega_n\sqrt{1-\zeta^2}$，振幅按指数规律衰减。阻尼比 ζ 越大，衰减越快。`
      },
      {
        title: "受迫振动与共振",
        body: String.raw`简谐激励 $F=F_0\sin\omega t$ 下，稳态响应也是同频率简谐振动，振幅随频率比变化。当激励频率接近固有频率（$\omega\approx\omega_n$）时，振幅达到峰值，发生共振；阻尼越小，共振峰越高越尖锐。工程上要避开共振，或利用阻尼抑制振动。`
      }
    ],
    formulas: [
      { name: "自由振动微分方程", tex: String.raw`\ddot x+\omega_n^2x=0,\qquad \omega_n=\sqrt{\frac{k}{m}}`, note: "ω_n 为固有角频率。" },
      { name: "振动周期与频率", tex: String.raw`T=\frac{2\pi}{\omega_n}=2\pi\sqrt{\frac{m}{k}},\qquad f=\frac1T`, note: "T 只与系统参数有关。" },
      { name: "简谐振动位移", tex: String.raw`x=A\sin(\omega_n t+\varphi)`, note: "A 为振幅，φ 为初相位，由初始条件确定。" },
      { name: "最大速度与加速度", tex: String.raw`v_{\max}=\omega_n A,\qquad a_{\max}=\omega_n^2A`, note: "加速度与位移成正比且反向。" },
      { name: "阻尼自由振动", tex: String.raw`\ddot x+2\zeta\omega_n\dot x+\omega_n^2x=0,\qquad \omega_d=\omega_n\sqrt{1-\zeta^2}`, note: "ζ<1 时为衰减振动。" },
      { name: "能量法求固有频率", tex: String.raw`T_{\max}=V_{\max}\ \Rightarrow\ \omega_n`, note: "无阻尼自由振动中机械能守恒。" },
      { name: "受迫振动共振条件", tex: String.raw`\omega=\omega_n`, note: "此时振幅最大；阻尼可抑制共振峰值。" }
    ],
    example: {
      title: "弹簧-质量系统：固有频率与简谐振动",
      problem: "质量 m = 0.5 kg 的物块挂在刚度 k = 200 N/m 的轻弹簧下端，在竖直方向作自由振动。初始时将物块从静平衡位置向下拉 0.02 m 后释放（初速度为零）。求系统的固有频率、周期、振幅、最大速度与最大加速度。",
      steps: [
        {
          title: "求固有角频率与周期",
          body: "单自由度弹簧-质量系统的固有角频率只由 k 与 m 决定。",
          tex: String.raw`\omega_n=\sqrt{\frac km}=\sqrt{\frac{200}{0.5}}=\sqrt{400}=20\ \text{rad/s};\qquad T=\frac{2\pi}{\omega_n}=\frac{2\pi}{20}\approx0.314\ \text{s}`
        },
        {
          title: "求振幅与初相位",
          body: "振幅由初始位移和初始速度决定，初速度为零，所以平衡位置到释放点的距离就是振幅。",
          tex: String.raw`A=\sqrt{x_0^2+\left(\frac{v_0}{\omega_n}\right)^2}=0.02\ \text{m},\qquad \varphi=\frac\pi2\ (\text{取 }x=A\cos\omega_nt)`
        },
        {
          title: "求最大速度",
          body: "由简谐振动的速度公式求最大值，注意与振幅的关系。",
          tex: String.raw`v_{\max}=\omega_n A=20\times0.02=0.4\ \text{m/s}`
        },
        {
          title: "求最大加速度",
          body: "由简谐振动的加速度公式求最大值。",
          tex: String.raw`a_{\max}=\omega_n^2 A=20^2\times0.02=8\ \text{m/s}^2`
        }
      ],
      answer: "固有角频率 ω_n = 20 rad/s，周期 T ≈ 0.314 s，振幅 A = 0.02 m，最大速度 0.4 m/s，最大加速度 8 m/s²。",
      answerTex: String.raw`\omega_n=20\ \text{rad/s},\ T\approx0.314\ \text{s},\ A=0.02\ \text{m},\ v_{\max}=0.4\ \text{m/s},\ a_{\max}=8\ \text{m/s}^2`
    },
    pitfalls: [
      "固有频率与初始条件无关：ω_n 只由系统的质量、刚度决定；初始位移和初速度只影响振幅和初相位。",
      "混淆位移最大处与速度最大处：振幅位置速度为零、加速度最大；平衡位置速度最大、加速度为零。",
      "忽略重力的影响：竖直弹簧振子的静平衡位置已经包含了重力引起的伸长，以静平衡位置为坐标原点时振动微分方程与水平弹簧相同。"
    ],
    tip: "ω_n 看 k/m，周期 2π/ω；位移最大速度零，平衡位置速度最大。"
  }
]);
