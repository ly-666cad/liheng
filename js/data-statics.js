/* 力衡 · 理论力学交互实验室 —— 第一篇 静力学（第 1—5 章） */
window.CHAPTERS = (window.CHAPTERS || []).concat([
  {
    id: 1,
    part: "statics",
    title: "静力学公理和物体的受力分析",
    en: "Axioms of Statics",
    tagline: "把力画对，题就成功了一半。",
    minutes: 6,
    tags: ["受力图", "约束", "二力杆", "公理"],
    intro: "静力学研究力系的简化和平衡规律。本章是整个静力学的语言基础：理解五条公理、识别常见约束，并能在取出的分离体上画出完整、正确的受力图。",
    objectives: [
      "掌握静力学五条公理及其推论，理解二力杆与三力平衡汇交定理。",
      "识别柔索、光滑面、铰链等常见约束，并会确定约束反力的方向。",
      "熟练画出单个物体和简单物体系的受力图，区分主动力与约束力。"
    ],
    points: [
      {
        title: "力与刚体：静力学的两个基本概念",
        body: "力是物体间的相互机械作用，是矢量，由大小、方向、作用点三要素决定。刚体是受力后大小形状都不改变的理想模型。力的可传性只适用于刚体：沿力的作用线移动力的作用点，对刚体的外效应不变。"
      },
      {
        title: "静力学公理与推论",
        body: "五条公理：二力平衡公理、加减平衡力系公理（刚体）、力的平行四边形公理、作用与反作用公理、刚化公理。常用推论有：力的可传性（仅限刚体）、三力平衡汇交定理——刚体受三个不平行的力作用而平衡时，三力作用线必汇交于一点。"
      },
      {
        title: "常见约束及其约束反力",
        body: "柔索（绳、带）只能承受拉力，反力沿索背离物体；光滑接触面的反力沿公法线指向被约束物体；固定铰支座反力方向不定，用两个正交分力表示；活动铰支座（辊轴）只提供垂直于支承面的一个反力。"
      },
      {
        title: "画受力图的步骤",
        body: "① 取分离体，单独画出研究对象；② 先画主动力（重力、已知载荷）；③ 按约束类型画约束反力；④ 检查作用力与反作用力是否成对出现、方向是否画反。只画研究对象受到的力，不画它施加给别人的力。",
        tex: String.raw`\text{取分离体}\;\rightarrow\;\text{画主动力}\;\rightarrow\;\text{画约束反力}\;\rightarrow\;\text{检查}`
      }
    ],
    formulas: [
      { name: "二力平衡条件", tex: String.raw`\vec{F}_1=-\vec{F}_2`, note: "刚体受两力平衡的充要条件：等值、反向、共线。" },
      { name: "力的平行四边形法则", tex: String.raw`\vec{F}_R=\vec{F}_1+\vec{F}_2`, note: "两共点力可合成为一个合力，作用线过汇交点。" },
      { name: "三力平衡汇交定理", tex: String.raw`\vec{F}_1+\vec{F}_2+\vec{F}_3=\vec{0}`, note: "三力不平行而平衡时，作用线必汇交于一点。" },
      { name: "固定铰支座反力", tex: String.raw`\vec{F}_O=F_{Ox}\,\vec{i}+F_{Oy}\,\vec{j}`, note: "方向未知，一般用两个正交分力表示。" },
      { name: "光滑接触面约束", tex: String.raw`\vec{F}_N\perp\text{公法线}`, note: "沿接触面公法线，指向被约束物体。" },
      { name: "柔索约束", tex: String.raw`\vec{F}_T\ \text{沿索背离物体}`, note: "柔索只能受拉，不能受压。" }
    ],
    example: {
      title: "三铰刚架中二力杆的识别",
      problem: "三铰刚架 ABC 由 AC 段和 BC 段在 C 处铰接而成，A、B 为固定铰支座，BC 段上作用有水平力 F（作用点不在铰链上）。不计各杆自重。试判断 BC 段是否为二力杆，并说明 C 处反力的方向。",
      steps: [
        {
          title: "取分离体",
          body: "单独取出 BC 段为研究对象。它与其他部分的联系只有 B、C 两个铰链，自重不计，作用在 BC 段上的外力 F 是作用在杆上某点的主动力。注意：这里 F 作用在 BC 上，因此 BC 段并不是“只在两端受力”。"
        },
        {
          title: "判断二力杆",
          body: "若把 BC 段连同其上的力 F 一并考虑，BC 段实际受到 B 铰反力、C 铰反力以及主动力 F 三个力。二力杆要求杆上只在两点受力、其余无力，故此处 BC 段不是二力杆，B、C 两处反力不能简单地沿 BC 连线确定。",
          tex: String.raw`\text{二力杆}: \ \text{只受两个力而平衡的刚体} \ \Rightarrow\ \text{两力等值、反向、共线}`
        },
        {
          title: "改取整体与 AC 段",
          body: "若题目改为力 F 作用在 AC 段上，则 BC 段上除 B、C 两铰外不受其他力，此时 BC 段就是二力杆，其两端反力等值反向、沿 BC 连线。取出 AC 段时，C 铰处受到 BC 段给它的反力与 BC 段所受的 C 处反力是作用力与反作用力，方向沿 CB 连线。"
        },
        {
          title: "画出受力图",
          body: "对 AC 段：A 处固定铰画正交分力 F_Ax、F_Ay；C 处画沿 CB 连线的力 F_C；再画上主动力 F（若有）。对 BC 段：只画 B、C 两铰反力，等值反向沿 BC 连线。整体受力图上，A、B 两处的反力和主动力 F 构成平面任意力系。"
        }
      ],
      answer: "判断二力杆的关键是“只受两点、各一力、再不受别的力”。题中力 F 作用于 BC 段，所以 BC 不是二力杆；若 F 作用于 AC 段，则 BC 是二力杆，C 处反力沿 BC 连线。",
      answerTex: String.raw`\vec{F}_B=-\vec{F}_C,\qquad \vec{F}_B\parallel BC`
    },
    pitfalls: [
      "约束反力方向画反：光滑面反力沿公法线指向被约束物体，而不是物体压向支承面的方向。",
      "受力图上多画了研究对象施加给其他物体的力，或漏掉某个约束反力；固定铰绝不能只画一个方向的力。",
      "把力的可传性用于变形体，或在物体系受力图中把内力也当外力画出来。"
    ],
    tip: "一取二画三检查：取分离体、画主动力和约束反力、检查作用与反作用。"
  },

  {
    id: 2,
    part: "statics",
    title: "平面汇交力系与平面力偶系",
    en: "Concurrent Forces & Couples",
    tagline: "用三角形代替方程，用“力 × 力臂”度量转动效应。",
    minutes: 6,
    tags: ["力系合成", "力矩", "力偶"],
    intro: "平面汇交力系可合成为一个合力，平面力偶系可合成为一个合力偶。本章给出这两种最简单力系的简化与平衡条件，也是后续力系简化的基础。",
    objectives: [
      "会用几何法与解析法求平面汇交力系的合力与平衡。",
      "理解力对点之矩、力偶与力偶矩的概念及性质。",
      "掌握平面汇交力系和平面力偶系的平衡条件并求解简单问题。"
    ],
    points: [
      {
        title: "力在坐标轴上的投影与分解",
        body: "力在 x 轴上的投影是代数量：$F_x=F\\cos\\alpha$，正负号由力与轴正向的夹角决定；力沿正交坐标轴分解则得到矢量分量。解题时先建坐标系，再统一角度基准。"
      },
      {
        title: "平面汇交力系的合成",
        body: "几何法：各分力首尾相接画力多边形，合力由起点指向终点（力多边形法则）。解析法：合力在任一轴上的投影等于各分力在该轴上投影的代数和，即 $F_{Rx}=\\sum F_x$、$F_{Ry}=\\sum F_y$，再由勾股定理求合力大小与方向。"
      },
      {
        title: "力矩与力偶",
        body: "力对点之矩 $M_O(\\vec F)=\\pm F h$ 是代数量，逆时针为正、顺时针为负，其中 h 为力臂。力偶是一对等值、反向、不共线的力；力偶对其作用面内任意点之矩恒等于力偶矩 $M=\\pm F d$，与矩心无关。力偶不能与一个力等效，也不能用一个力来平衡。"
      },
      {
        title: "两种力系的平衡条件",
        body: "平面汇交力系平衡的充要条件：合力为零，解析形式为 $\\sum F_x=0$、$\\sum F_y=0$，只能解两个未知量。平面力偶系平衡的充要条件：合力偶矩为零，即 $\\sum M_i=0$。"
      }
    ],
    formulas: [
      { name: "力的投影", tex: String.raw`F_x=F\cos\alpha,\qquad F_y=F\sin\alpha`, note: "α 为力与 x 轴正向的夹角；投影为代数量。" },
      { name: "合力解析式", tex: String.raw`F_{Rx}=\sum F_x,\qquad F_{Ry}=\sum F_y`, note: "合力在任一轴上的投影等于各分力投影的代数和。" },
      { name: "合力大小与方向", tex: String.raw`F_R=\sqrt{F_{Rx}^2+F_{Ry}^2},\qquad \tan\alpha=\frac{F_{Ry}}{F_{Rx}}`, note: "由 tan 求出角度后，还要根据 F_Rx、F_Ry 的正负确定象限。" },
      { name: "力对点之矩", tex: String.raw`M_O(\vec F)=\pm F\,h`, note: "h 为力臂；逆时针为正，顺时针为负。" },
      { name: "力偶矩", tex: String.raw`M=\pm F\,d`, note: "d 为力偶臂；力偶矩与矩心位置无关。" },
      { name: "汇交力系平衡方程", tex: String.raw`\sum F_x=0,\qquad \sum F_y=0`, note: "两个独立方程，最多求解两个未知量。" },
      { name: "力偶系平衡方程", tex: String.raw`\sum M_i=0`, note: "各力偶矩取代数和，逆时针为正。" }
    ],
    example: {
      title: "平面汇交力系的合力",
      problem: "平面内某点作用三个汇交力：F₁ = 40 N 沿 x 轴正向；F₂ = 30 N，与 x 轴正向成 120°；F₃ = 50 N 沿 x 轴负向。求该力系的合力大小及其与 x 轴正向的夹角。",
      steps: [
        {
          title: "建立坐标系，求各力投影",
          body: "取汇交点为原点，x 轴水平向右、y 轴竖直向上。F₁ 沿 x 轴正向，投影为 (40, 0)；F₃ 沿 x 轴负向，投影为 (−50, 0)；F₂ 与 x 轴正向成 120°，投影为 F₂(cos120°, sin120°)。",
          tex: String.raw`F_{2x}=30\cos120^\circ=-15\ \text{N},\qquad F_{2y}=30\sin120^\circ\approx 25.98\ \text{N}`
        },
        {
          title: "求合力投影",
          body: "把三个力在同一轴上的投影代数相加。",
          tex: String.raw`\sum F_x=40-15-50=-25\ \text{N},\qquad \sum F_y=0+25.98+0\approx 25.98\ \text{N}`
        },
        {
          title: "求合力大小",
          body: "合力投影为 (−25, 25.98) N，由勾股定理得合力大小。",
          tex: String.raw`F_R=\sqrt{(-25)^2+25.98^2}\approx 36.06\ \text{N}`
        },
        {
          title: "确定合力方向",
          body: "F_Rx < 0、F_Ry > 0，合力在第二象限。先求它与 x 轴负向的锐角，再换算成与 x 轴正向的夹角。",
          tex: String.raw`\alpha'=\arctan\frac{25.98}{25}\approx 46.1^\circ,\qquad \alpha=180^\circ-46.1^\circ=133.9^\circ`
        }
      ],
      answer: "合力大小约 36.06 N，方向与 x 轴正向成 133.9°（指向第二象限）。",
      answerTex: String.raw`F_R\approx 36.06\ \text{N},\qquad \alpha\approx 133.9^\circ`
    },
    pitfalls: [
      "投影是代数量，忘记按方向取正负号；用 F sin α 时一定要先明确角度的基准轴。",
      "力矩正负号的约定要统一；单个力的力矩随矩心改变，而力偶矩与矩心无关。",
      "把力偶与一个力混为一谈：力偶不能用一个力等效替代，必须用力偶（或力偶系）来平衡。"
    ],
    tip: "汇交力系看投影，力偶系看矩；力偶矩永远与矩心无关。"
  },

  {
    id: 3,
    part: "statics",
    title: "平面任意力系",
    en: "General Coplanar Force Systems",
    tagline: "一条主矢、一条主矩，就能概括整个力系。",
    minutes: 7,
    tags: ["力的平移", "主矢主矩", "平衡方程", "物体系"],
    intro: "平面任意力系是最常用的力系模型。通过力的平移得到主矢和主矩，进而导出平衡方程，用于求解支座反力和物体系平衡问题。",
    objectives: [
      "理解力的平移定理、力系的主矢与主矩，了解简化结果的讨论。",
      "熟练写出平面任意力系平衡方程的基本形式、二矩式和三矩式。",
      "会选取整体与分离体，求解简单物体系的平衡问题。"
    ],
    points: [
      {
        title: "力的平移定理",
        body: "把刚体上 A 点的力平移到任一点 B，必须同时附加一个力偶，其力偶矩等于原力对 B 点之矩。它是把任意力系向一点简化的理论依据。",
        tex: String.raw`\vec F_B=\vec F_A,\qquad M_B=M_B(\vec F_A)=\pm F\,d`
      },
      {
        title: "力系向一点简化：主矢与主矩",
        body: "向任一点 O 简化，得到主矢 $\\vec F_R'=\\sum\\vec F_i$ 和主矩 $M_O=\\sum M_O(\\vec F_i)$。主矢等于各力的矢量和，与简化中心无关；主矩一般与简化中心有关。若主矩为零，力系合成为通过简化中心的一个力；若主矢为零而主矩不为零，合成为一个力偶。"
      },
      {
        title: "平衡方程及其附加条件",
        body: "平面任意力系平衡的充要条件是主矢和主矩都为零。基本形式：$\\sum F_x=0$、$\\sum F_y=0$、$\\sum M_O=0$。二矩式：$\\sum M_A=0$、$\\sum M_B=0$、$\\sum F_x=0$，附加条件为 A、B 连线不垂直于 x 轴。三矩式要求三个矩心 A、B、C 不共线。",
        tex: String.raw`\text{二矩式附加条件：}AB\not\perp x\ \text{轴};\qquad \text{三矩式：}A、B、C\ \text{不共线}`
      },
      {
        title: "物体系的平衡",
        body: "处理物体系问题：先判断能否取整体求出部分未知量，再取部分（分离体）求解内部约束力；也可先部分后整体。取整体时不画内部约束反力，取部分时用作用与反作用联系两部分。优先识别二力杆可以使未知量减少。"
      }
    ],
    formulas: [
      { name: "主矢", tex: String.raw`\vec F_R'=\sum_{i=1}^{n}\vec F_i`, note: "等于各力的矢量和，与简化中心的选择无关。" },
      { name: "对简化中心的主矩", tex: String.raw`M_O=\sum_{i=1}^{n}M_O(\vec F_i)`, note: "各力对 O 点之矩的代数和，一般随简化中心改变。" },
      { name: "基本平衡方程", tex: String.raw`\sum F_x=0,\quad \sum F_y=0,\quad \sum M_O(\vec F_i)=0`, note: "三个独立方程，最多解三个未知量。" },
      { name: "二矩式平衡方程", tex: String.raw`\sum M_A=0,\quad \sum M_B=0,\quad \sum F_x=0`, note: "附加条件：A、B 连线不垂直于 x 轴。" },
      { name: "合力矩定理", tex: String.raw`M_O(\vec F_R)=\sum_{i=1}^{n}M_O(\vec F_i)`, note: "合力对某点之矩等于各分力对该点之矩的代数和。" },
      { name: "平行分布载荷的合力", tex: String.raw`F_R=q\cdot l,\qquad x_C=\frac{l}{2}\ (\text{均布})`, note: "合力大小等于载荷图形面积，作用线过图形形心。" }
    ],
    example: {
      title: "简支梁的支座反力",
      problem: "简支梁 AB 长 l = 4 m，A 端为固定铰支座，B 端为活动铰支座。距 A 端 a = 1 m 处作用竖直向下的集中力 F = 10 kN，距 A 端 b = 3 m 处作用顺时针力偶 M = 6 kN·m，梁重不计。求 A、B 两处的支座反力。",
      steps: [
        {
          title: "取整体为研究对象并受力分析",
          body: "取梁 AB 为分离体。A 处画两个正交分力 F_Ax、F_Ay；B 处活动铰支座只画竖直反力 F_B；主动力为 F 和力偶 M。取水平向右为 x 轴正向，竖直向上为 y 轴正向，逆时针为正。"
        },
        {
          title: "对 A 点取矩求 F_B",
          body: "A 点的两个分力都过矩心，力偶 M 为顺时针取负，F 对 A 点产生顺时针矩（力臂 a），F_B 对 A 点产生逆时针矩（力臂 l）。",
          tex: String.raw`\sum M_A=0:\quad F_B\,l-F\,a-M=0\ \Rightarrow\ F_B=\frac{10\times1+6}{4}=4\ \text{kN}\ (\uparrow)`
        },
        {
          title: "由投影方程求 A 处反力",
          body: "水平方向只有 F_Ax 一个力，故 F_Ax=0。竖直方向由平衡方程求 F_Ay。",
          tex: String.raw`\sum F_x=0:\ F_{Ax}=0;\qquad \sum F_y=0:\ F_{Ay}+F_B-F=0\ \Rightarrow\ F_{Ay}=10-4=6\ \text{kN}\ (\uparrow)`
        },
        {
          title: "校核",
          body: "用对 B 点之矩校核：A 处正交分力中只有 F_Ay 对 B 有矩，F 在 B 左侧 3 m，力偶为顺时针。",
          tex: String.raw`\sum M_B=-F_{Ay}\times4+F\times3-M=-6\times4+10\times3-6=0\ \checkmark`
        }
      ],
      answer: "A 端反力 F_Ax = 0，F_Ay = 6 kN（竖直向上）；B 端反力 F_B = 4 kN（竖直向上）。",
      answerTex: String.raw`F_{Ax}=0,\qquad F_{Ay}=6\ \text{kN}\ (\uparrow),\qquad F_B=4\ \text{kN}\ (\uparrow)`
    },
    pitfalls: [
      "二矩式中两矩心连线不能与投影轴垂直；三矩式中三个矩心不能共线，否则方程不独立。",
      "取整体列方程时把内部铰链力、内力当外力画出；取部分时又忘记用作用与反作用与另一部分联系。",
      "漏掉力偶对任意点的矩都不变这一性质（力偶矩不乘力臂），或把分布载荷的合力作用点画错位置。"
    ],
    tip: "选矩心让尽量多的未知力过矩心——一个方程解一个未知量。"
  },

  {
    id: 4,
    part: "statics",
    title: "空间力系",
    en: "Spatial Force Systems",
    tagline: "多一个维度，多一条轴、多一个矩。",
    minutes: 7,
    tags: ["力对轴之矩", "空间平衡", "重心"],
    intro: "空间力系中力沿三轴分解，力对点之矩要用矢量叉积描述，力对轴之矩是代数量。本章研究空间力系的简化与平衡，以及物体重心的求法。",
    objectives: [
      "会计算力在空间坐标轴上的投影和对轴之矩。",
      "掌握空间任意力系的平衡方程（6 个独立方程）并能求解简单问题。",
      "理解重心概念，会用组合法与积分法求简单均质物体的重心。"
    ],
    points: [
      {
        title: "力在空间轴上的投影",
        body: "空间力可沿 x、y、z 三轴分解为三个正交分量。若力与坐标轴夹角不直观，可用二次投影法：先把力投影到某一坐标平面，再投影到坐标轴；注意每一步所在的平面。"
      },
      {
        title: "力对点之矩与对轴之矩",
        body: "力对点 O 之矩是矢量：$\\vec M_O(\\vec F)=\\vec r\\times\\vec F$，方向由右手螺旋定则确定，大小等于力与力臂的乘积。力对 z 轴之矩是代数量，等于力对 z 轴上任一点之矩矢在该轴上的投影；力与轴平行或相交时，对轴之矩为零。"
      },
      {
        title: "空间力系的简化与平衡",
        body: "向 O 点简化得主矢 $\\vec F_R'=\\sum\\vec F_i$ 与主矩 $\\vec M_O=\\sum\\vec r_i\\times\\vec F_i$。平衡的充要条件是主矢、主矩均为零，即三个投影方程和三个对轴之矩方程共 6 个独立方程。空间汇交力系只有 3 个投影方程。"
      },
      {
        title: "物体的重心",
        body: "重心是重力合力作用点，均质物体的重心与形心重合。求法：对称性法（重心在对称面、对称轴上）；分割法（规则形状的组合体）；积分法；负面积（负体积）法处理带孔洞的物体。"
      }
    ],
    formulas: [
      { name: "力对点之矩", tex: String.raw`\vec M_O(\vec F)=\vec r\times\vec F`, note: "r 为从矩心 O 到力作用点的矢径；方向由右手定则确定。" },
      { name: "叉积的行列式", tex: String.raw`\vec M_O=\begin{vmatrix}\vec i&\vec j&\vec k\\ x&y&z\\ F_x&F_y&F_z\end{vmatrix}`, note: "按第一行展开即得三个分量。" },
      { name: "力对 x、y、z 轴之矩", tex: String.raw`M_x=yF_z-zF_y,\quad M_y=zF_x-xF_z,\quad M_z=xF_y-yF_x`, note: "力的作用线通过矩轴或平行于矩轴时，对轴之矩为零。" },
      { name: "空间任意力系平衡方程", tex: String.raw`\sum F_x=0,\ \sum F_y=0,\ \sum F_z=0,\quad \sum M_x=0,\ \sum M_y=0,\ \sum M_z=0`, note: "6 个独立方程，最多解 6 个未知量。" },
      { name: "力矩关系定理", tex: String.raw`M_z(\vec F)=\big[\vec M_O(\vec F)\big]\cdot\vec k`, note: "O 为 z 轴上一点；力对轴之矩是力对点之矩矢在该轴上的投影。" },
      { name: "均质物体的重心", tex: String.raw`x_C=\frac{\int_V x\,\mathrm{d}V}{V}=\frac{\sum x_i V_i}{\sum V_i}`, note: "均质物体重心与体积形心重合，y、z 坐标同理。" }
    ],
    example: {
      title: "力对点之矩矢与对轴之矩",
      problem: "空间力 F = (3i + 4j + 5k) kN，作用点 A 的坐标为 (1, 2, 0) m，O 为原点。求该力对 O 点之矩矢 M_O，以及力对 z 轴之矩 M_z、力矩矢的大小。",
      steps: [
        {
          title: "写出力作用点的矢径",
          body: "力作用点 A 的坐标 (1, 2, 0) m，故 A 点相对原点 O 的矢径为：",
          tex: String.raw`\vec r=\vec i+2\vec j+0\vec k\ (\text{m}),\qquad \vec F=(3\vec i+4\vec j+5\vec k)\ \text{kN}`
        },
        {
          title: "用叉积求力对 O 点之矩矢",
          body: "代入 M_O = r × F，用行列式按第一行展开计算。",
          tex: String.raw`\vec M_O=\begin{vmatrix}\vec i&\vec j&\vec k\\ 1&2&0\\ 3&4&5\end{vmatrix}=(2\times5-0\times4)\vec i-(1\times5-0\times3)\vec j+(1\times4-2\times3)\vec k`
        },
        {
          title: "写出矩矢分量",
          body: "整理得三个分量，其中第三个分量就是力对 z 轴之矩。",
          tex: String.raw`\vec M_O=10\vec i-5\vec j-2\vec k\ (\text{kN}\cdot\text{m}),\qquad M_z=-2\ \text{kN}\cdot\text{m}`
        },
        {
          title: "求力矩矢大小并说明符号",
          body: "力矩矢大小为三个分量的平方和开方。M_z 为负，表示该力使物体绕 z 轴有顺时针（沿 z 轴负向，按右手定则）的转动趋势。",
          tex: String.raw`\big|\vec M_O\big|=\sqrt{10^2+(-5)^2+(-2)^2}=\sqrt{129}\approx 11.36\ \text{kN}\cdot\text{m}`
        }
      ],
      answer: "M_O = (10i − 5j − 2k) kN·m，大小约 11.36 kN·m；力对 z 轴之矩 M_z = −2 kN·m（负号表示绕 z 轴顺时针转动趋势）。",
      answerTex: String.raw`\vec M_O=(10\vec i-5\vec j-2\vec k)\ \text{kN}\cdot\text{m},\qquad M_z=-2\ \text{kN}\cdot\text{m}`
    },
    pitfalls: [
      "对点之矩是矢量，对轴之矩是代数量，二者不能混淆；对轴之矩为零的条件是力与轴平行或相交。",
      "用二次投影法分解力时角度所在平面判断错误，把空间角当成平面角直接投影。",
      "列空间平衡方程时未先判断未知量个数和方程的独立性；空间任意力系是 6 个方程，不是 3 个。"
    ],
    tip: "空间力矩用叉积，对轴之矩取投影；平行或相交，对轴之矩必为零。"
  },

  {
    id: 5,
    part: "statics",
    title: "摩擦",
    en: "Friction",
    tagline: "摩擦让平衡多了一个“范围”，也让方程组多了一个不等式。",
    minutes: 7,
    tags: ["滑动摩擦", "摩擦角", "自锁"],
    intro: "前几章假设接触面光滑，实际接触面存在摩擦。本章讨论滑动摩擦的规律、摩擦角与自锁，以及考虑摩擦时的平衡问题。",
    objectives: [
      "掌握静滑动摩擦力、最大静摩擦力与动滑动摩擦力的规律。",
      "理解摩擦角、摩擦锥与自锁现象。",
      "会解含摩擦的平衡问题，区分一般平衡状态与临界状态。"
    ],
    points: [
      {
        title: "滑动摩擦力",
        body: "两个相互接触的物体有相对滑动或相对滑动趋势时，接触面间产生阻碍相对滑动的力。静摩擦力 $0\\le F_f\\le F_{f\\max}$，方向沿接触面切向、与相对滑动趋势相反；最大静摩擦力 $F_{f\\max}=f_s F_N$。发生相对滑动后为动摩擦力 $F_f=f_k F_N$，一般 $f_k<f_s$。"
      },
      {
        title: "摩擦角与摩擦锥",
        body: "法向反力 $\\vec F_N$ 与摩擦力 $\\vec F_f$ 的合力称为全反力 $\\vec F_R$。一般状态时全反力与法线的夹角 θ 满足 $\\tan\\theta\\le f_s$；当摩擦力达到最大静摩擦力时，夹角达到最大，称为摩擦角 $\\varphi_f$，满足 $\\tan\\varphi_f=f_s$。全反力作用线绕法线形成的锥面（平面内为扇形）叫摩擦锥。"
      },
      {
        title: "自锁现象",
        body: "若主动力合力的作用线落在摩擦锥之内，则无论主动力多大，物体总保持静止，这种现象称为自锁。例如物块在倾角为 α 的斜面上能保持静止的条件为 $\\tan\\alpha\\le f_s$；斜面的自锁条件与物块重力无关。"
      },
      {
        title: "含摩擦的平衡问题",
        body: "解题思路：先假定物体静止，按平衡方程求出所需摩擦力；若 $|F_f|\\le F_{f\\max}=f_s F_N$，则假定成立；否则物体不能保持静止。临界状态取 $F_f=F_{f\\max}$ 列方程。摩擦力方向由相对滑动趋势判断，指向与趋势相反。"
      }
    ],
    formulas: [
      { name: "最大静摩擦力", tex: String.raw`F_{f\max}=f_s F_N`, note: "f_s 为静摩擦系数；只有临界状态才取最大值。" },
      { name: "动滑动摩擦力", tex: String.raw`F_f=f_k F_N`, note: "f_k 为动摩擦系数，一般略小于 f_s。" },
      { name: "静摩擦力范围", tex: String.raw`0\le F_f\le f_s F_N`, note: "具体数值由平衡方程确定，不是固定值。" },
      { name: "摩擦角", tex: String.raw`\tan\varphi_f=f_s`, note: "全反力与法线夹角的最大值。" },
      { name: "全反力与摩擦锥", tex: String.raw`\vec F_R=\vec F_N+\vec F_f,\qquad \tan\theta\le f_s`, note: "全反力作用线始终位于摩擦锥内。" },
      { name: "斜面自锁条件", tex: String.raw`\tan\alpha\le f_s`, note: "与物块重力无关。" },
      { name: "含摩擦的平衡方程", tex: String.raw`\sum F_x=0,\quad \sum F_y=0,\quad |F_f|\le f_s F_N`, note: "平衡方程配合摩擦力不等式判断状态。" }
    ],
    example: {
      title: "物块在斜面上能否静止",
      problem: "重 W = 200 N 的物块放在倾角 α = 30° 的斜面上，物块与斜面间的静摩擦系数 f_s = 0.3。试判断物块能否保持静止；若能，求摩擦力大小。",
      steps: [
        {
          title: "取物块并假设静止",
          body: "取物块为研究对象，假设它处于静止。它受到重力 W（竖直向下）、法向反力 F_N（垂直斜面向外）和静摩擦力 F_f（沿斜面方向，设沿斜面向上）。建立沿斜面向下为 x 轴、垂直斜面向上为 y 轴的坐标系。"
        },
        {
          title: "列沿斜面方向平衡方程",
          body: "重力沿斜面方向的分力为 W sin30°（沿斜面向下），与静摩擦力平衡，所以若静止所需摩擦力为：",
          tex: String.raw`\sum F_x=0:\quad W\sin30^\circ-F_f=0\ \Rightarrow\ F_f=200\times\frac12=100\ \text{N}\ (\text{沿斜面向上})`
        },
        {
          title: "求法向反力和最大静摩擦力",
          body: "垂直斜面方向：$F_N=W\\cos30^\\circ$。再由最大静摩擦力公式计算斜面孔能提供的最大摩擦力。",
          tex: String.raw`F_N=W\cos30^\circ=200\times\frac{\sqrt3}{2}\approx 173.2\ \text{N},\qquad F_{f\max}=f_sF_N=0.3\times173.2\approx 51.96\ \text{N}`
        },
        {
          title: "比较并判断",
          body: "维持静止所需的摩擦力 100 N 大于斜面能提供的最大静摩擦力 51.96 N，故“静止”的假设不成立。物块将沿斜面加速下滑；若是临界问题，应取 $F_f=F_{f\\max}$ 列方程。",
          tex: String.raw`F_f=100\ \text{N}>F_{f\max}=51.96\ \text{N}\ \Rightarrow\ \text{不能静止，将下滑}`
        }
      ],
      answer: "物块不能保持静止，将沿斜面下滑。因为维持平衡所需的静摩擦力 100 N 已超过最大静摩擦力约 51.96 N。",
      answerTex: String.raw`F_f^{(\text{需})}=100\ \text{N}>F_{f\max}\approx51.96\ \text{N}\ \Rightarrow\ \text{下滑}`
    },
    pitfalls: [
      "摩擦力方向不能想当然：它沿接触面切向，与相对滑动（趋势）方向相反，应由平衡方程或运动趋势确定。",
      "静摩擦力大小由平衡方程决定，并不恒等于 f_s F_N；只有处于临界状态时才取最大值。",
      "含摩擦时未知量可能多于方程数，要结合临界条件 F_f = f_s F_N 或平衡范围补充方程。"
    ],
    tip: "先假设、列平衡、比大小：求出的摩擦力不超过 f_s F_N 才敢说静止。"
  }
]);
