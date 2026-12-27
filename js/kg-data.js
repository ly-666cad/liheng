/* ============================================================
   力衡 · 理论力学知识图谱
   data: 87 knowledge nodes / typed relations / 5 interactive themes
   ============================================================ */
(function () {
  "use strict";

  const DOMAINS = {
    statics:    { name: "静力学", en: "STATICS",     color: "#4fd8c8" },
    kinematics: { name: "运动学", en: "KINEMATICS",  color: "#8ea2ff" },
    dynamics:   { name: "动力学", en: "DYNAMICS",    color: "#f7b45c" },
    app:        { name: "工程主题", en: "THEMES",    color: "#5fe3a8" },
    lab:        { name: "交互实验", en: "LABS",      color: "#fb8fa7" }
  };

  const TYPES = {
    concept: { label: "概念" },
    law:     { label: "定理 · 定律" },
    method:  { label: "方法" },
    app:     { label: "主题应用" },
    lab:     { label: "交互实验" }
  };

  const N = (id, label, en, domain, type, ch, desc) => ({ id, label, en, domain, type, ch, desc });

  const nodes = [
    /* ---------------- 静力学 ---------------- */
    N("force", "力", "Force", "statics", "concept", 1, "力是物体间的相互机械作用，由大小、方向、作用点三要素决定，是矢量。"),
    N("rigidbody", "刚体", "Rigid Body", "statics", "concept", 1, "受力后大小和形状保持不变的理想模型，是静力学研究的对象。"),
    N("axioms", "静力学公理", "Axioms of Statics", "statics", "law", 1, "二力平衡、加减平衡力系、力的平行四边形、作用与反作用、刚化公理，以及力的可传性等推论。"),
    N("two-force", "二力杆", "Two-force Member", "statics", "concept", 1, "只在两点受力且处于平衡的刚体，两力必等值、反向、共线。"),
    N("constraints", "约束与约束力", "Constraints", "statics", "concept", 1, "柔索只能受拉；光滑面沿公法线；固定铰支座用两个正交分力；活动铰支座提供垂直于支承面的一个反力。"),
    N("fbd", "受力分析与受力图", "Free-body Diagram", "statics", "method", 1, "取分离体 → 画主动力 → 按约束类型画约束反力 → 检查作用力与反作用力。"),
    N("three-force", "三力平衡汇交定理", "Three-force Concurrency", "statics", "law", 1, "刚体受三个不平行的力作用而平衡时，三力作用线必汇交于一点。"),
    N("projection", "力的投影与分解", "Force Projection", "statics", "method", 2, "F_x = F cos α，F_y = F sin α（或 F sin β）；力沿坐标轴分解后，矢量运算转化为代数运算。"),
    N("concurrent", "平面汇交力系", "Concurrent Forces", "statics", "concept", 2, "作用线全部汇交于一点的力系，可连续用力的平行四边形法则合成为一个合力。"),
    N("moment", "力对点之矩", "Moment of a Force", "statics", "concept", 2, "力对点之矩 M_O(F) = ± F·d，大小等于力与力臂的乘积，方向由转向确定。"),
    N("couple", "力偶与力偶矩", "Force Couple", "statics", "concept", 2, "大小相等、方向相反、不共线的两个力组成的力系；力偶矩 M = ± F·d，与矩心无关。"),
    N("concurrent-eq", "汇交力系平衡", "Equilibrium of Concurrent Forces", "statics", "law", 2, "ΣF_x = 0，ΣF_y = 0；合力为零是平面汇交力系平衡的充要条件。"),
    N("couple-eq", "力偶系平衡", "Equilibrium of Couples", "statics", "law", 2, "ΣM = 0；平面力偶系平衡时各力偶矩的代数和为零。"),
    N("force-trans", "力的平移定理", "Force Translation", "statics", "law", 3, "把力平移到任一点，须附加一个力偶，其矩等于原力对该点之矩。"),
    N("simplify", "力系简化：主矢与主矩", "Reduction of Force Systems", "statics", "method", 3, "力系向任一点 O 简化，得到主矢 F_R′ = ΣF_i（与简化中心无关）与主矩 M_O = ΣM_O(F_i)（一般随简化中心改变）。"),
    N("resultant-theorem", "合力矩定理", "Varignon's Theorem", "statics", "law", 3, "平面任意力系的合力对任一点之矩，等于各分力对同一点之矩的代数和。"),
    N("general-eq", "平面任意力系平衡方程", "Equilibrium of General Coplanar Forces", "statics", "law", 3, "ΣF_x = 0，ΣF_y = 0，ΣM_O(F) = 0；平面任意力系平衡的充要条件。"),
    N("two-moment", "二矩式与三矩式", "Two/Three-moment Equations", "statics", "method", 3, "ΣM_A = 0，ΣM_B = 0，ΣF_x = 0（A、B 连线不垂直于 x 轴）；或 ΣM_A = ΣM_B = ΣM_C = 0（三点不共线）。"),
    N("system-eq", "物体系的平衡", "Equilibrium of Systems", "statics", "method", 3, "先取整体求部分反力，再拆取分离体列平衡方程；注意作用力与反作用力成对出现。"),
    N("parallel", "平面平行力系", "Parallel Force System", "statics", "concept", 3, "各力作用线互相平行的力系；平衡时 ΣF = 0 且 ΣM = 0（对任一点的力矩代数和为零）。"),
    N("space-proj", "力在空间轴上的投影", "3D Force Projection", "statics", "method", 4, "F_x = F cos γ_x 等三次投影；先求力在空间轴上的投影，再讨论对轴之矩与空间平衡。"),
    N("moment-axis", "力对轴之矩", "Moment about an Axis", "statics", "concept", 4, "力对轴之矩等于力在垂直于该轴的平面上的投影对轴与该平面交点的矩：M_z(F) = ± F_xy·d。"),
    N("space-eq", "空间力系平衡方程", "Equilibrium in 3D", "statics", "law", 4, "空间任意力系平衡：ΣF_x = ΣF_y = ΣF_z = 0，ΣM_x = ΣM_y = ΣM_z = 0，共六个方程。"),
    N("center-gravity", "重心", "Center of Gravity", "statics", "method", 4, "重心坐标等于各质点坐标对重量的加权平均：x_C = ΣG_i x_i / G；均质物体可由对称性或积分确定。"),
    N("friction-slide", "滑动摩擦力", "Sliding Friction", "statics", "concept", 5, "两接触物体相对滑动时，动摩擦力 F_f = μN，方向与相对滑动方向相反；未滑动时静摩擦力在 0 到 F_max 之间取值。"),
    N("friction-angle", "摩擦角与摩擦锥", "Friction Angle", "statics", "concept", 5, "最大静摩擦力与法向反力的夹角 tan φ_s = f_s，摩擦锥表示全反力方向的许可范围。"),
    N("self-lock", "自锁现象", "Self-locking", "statics", "law", 5, "当主动力作用线位于摩擦锥内时，无论主动力多大都不能使物体滑动，称为自锁。"),
    N("friction-eq", "含摩擦的平衡问题", "Equilibrium with Friction", "statics", "method", 5, "先假设物体静止，列平衡方程求出所需静摩擦力，再与最大静摩擦力 F_max = f_s N 比较判断。"),

    /* ---------------- 运动学 ---------------- */
    N("motion-vec", "矢量法", "Vector Description", "kinematics", "method", 6, "位置 r = r(t)，速度 v = dr/dt，加速度 a = dv/dt，用矢量描述点的运动。"),
    N("motion-cart", "直角坐标法", "Cartesian Method", "kinematics", "method", 6, "用坐标 x(t)、y(t)、z(t) 描述运动：v_x = dx/dt，a_x = d²x/dt²，依此类推。"),
    N("natural-coord", "自然坐标法", "Natural Coordinates", "kinematics", "method", 6, "沿轨迹建立弧坐标 s 与自然轴系：速度 v = ds/dt 沿切向，a = a_t τ + a_n n。"),
    N("tan-acc", "切向加速度", "Tangential Acceleration", "kinematics", "concept", 6, "a_t = dv/dt，反映速度大小的变化，方向沿轨迹切线。"),
    N("normal-acc", "法向加速度", "Normal Acceleration", "kinematics", "concept", 6, "a_n = v²/ρ，反映速度方向的变化，方向沿主法线指向曲率中心；圆周运动时 a_n = v²/R。"),
    N("translation", "刚体平移", "Rigid Translation", "kinematics", "concept", 7, "刚体运动时任意两点连线方向保持不变，各点轨迹相同，速度与加速度相同。"),
    N("fixed-axis", "定轴转动", "Fixed-axis Rotation", "kinematics", "concept", 7, "刚体上两点保持不动，其余各点绕固定轴作圆周运动；转动方程为 φ = φ(t)。"),
    N("angvel", "角速度与角加速度", "Angular Velocity", "kinematics", "concept", 7, "ω = dφ/dt（rad/s），α = dω/dt = d²φ/dt²；匀速转动时 ω 为常量。"),
    N("rotation-velocity", "转动刚体点的速度", "Velocity in Rotation", "kinematics", "law", 7, "转动刚体上一点的速度 v = rω，方向垂直于转动半径；加速度有切向 a_t = αr 与法向 a_n = ω²r。"),
    N("transmission", "传动比", "Transmission Ratio", "kinematics", "method", 7, "定轴转动传动中，传动比 i = d₁/d₂ = z₂/z₁ = ω₁/ω₂。"),
    N("composition", "点的合成运动", "Composition of Motions", "kinematics", "concept", 8, "研究动点相对两个参考系的运动，把绝对运动分解为牵连运动与相对运动。"),
    N("relative-abs", "绝对 · 相对 · 牵连", "Absolute, Relative & Transport", "kinematics", "concept", 8, "动点相对定系的为绝对运动；相对动系的为相对运动；动系上与动点重合点的运动为牵连运动。"),
    N("vel-comp", "速度合成定理", "Velocity Composition", "kinematics", "law", 8, "v_a = v_e + v_r；任一瞬时绝对速度等于牵连速度与相对速度的矢量和。"),
    N("coriolis", "科氏加速度", "Coriolis Acceleration", "kinematics", "law", 8, "牵连运动为转动时 a_a = a_e + a_r + a_k，科氏加速度 a_k = 2ω_e × v_r，大小 2ω_e v_r sin θ，方向由右手螺旋定则确定。"),
    N("planar", "刚体平面运动", "Planar Motion of Rigid Bodies", "kinematics", "concept", 9, "刚体运动时其上任一点到某固定平面的距离保持不变，可分解为随基点的平移与绕基点的转动。"),
    N("base-point", "基点法", "Base-point Method", "kinematics", "method", 9, "v_B = v_A + v_BA = v_A + ω × r_BA；选基点 A 后先求 v_A，再叠加绕 A 转动的速度。"),
    N("instant-center", "速度瞬心法", "Instantaneous Center", "kinematics", "method", 9, "平面图形在任一瞬时速度为零的点 P 称为速度瞬心；v_A = ω·PA，各点速度分布绕 P 成转动。"),
    N("vel-proj", "速度投影定理", "Velocity Projection", "kinematics", "law", 9, "同一刚体上任意两点的速度在该两点连线上的投影相等：v_A cos α = v_B cos β。"),
    N("pure-roll", "纯滚动", "Pure Rolling", "kinematics", "concept", 9, "圆轮沿固定直线无滑动滚动时，接触点即为速度瞬心；轮心速度 v_O = ωR，轮上点的速度可由瞬心法求得。"),

    /* ---------------- 动力学 ---------------- */
    N("newton2", "质点动力学基本方程", "Newton's Second Law", "dynamics", "law", 10, "ma = F（或 m d²r/dt² = ΣF_i）；只在惯性参考系中成立。"),
    N("motion-diff", "运动微分方程", "Equations of Motion", "dynamics", "method", 10, "将牛顿第二定律投影到直角坐标或自然坐标，得到运动微分方程，用于已知力求运动或已知运动求力。"),
    N("inertia-force", "惯性力", "Inertial Force", "dynamics", "concept", 10, "非惯性参考系中引入惯性力 F_I = −ma_e；在惯性系中分析时，达朗贝尔惯性力可看作假想的力。"),
    N("momentum", "动量与冲量", "Momentum & Impulse", "dynamics", "concept", 11, "质点动量 p = mv，是矢量；冲量 I = ∫F dt 度量力对时间的累积效应。"),
    N("momentum-thm", "动量定理", "Momentum Theorem", "dynamics", "law", 11, "dp/dt = F 或 p₂ − p₁ = I；质点系动量的导数等于外力主矢，质点系动量定理常与质心运动定理联用。"),
    N("momentum-cons", "动量守恒", "Momentum Conservation", "dynamics", "law", 11, "当外力主矢为零时，质点系动量守恒：Σm_i v_i = 常矢量。"),
    N("center-mass", "质心运动定理", "Center-of-mass Theorem", "dynamics", "law", 11, "M a_C = F_R^e；质心的运动如同全部质量集中于质心、受同样外力的质点运动。"),
    N("angular-momentum", "动量矩", "Angular Momentum", "dynamics", "concept", 12, "质点对点 O 的动量矩 L_O = r × mv；对轴的动量矩等于对轴上一点之矩沿该轴的投影。"),
    N("angular-momentum-thm", "动量矩定理", "Angular Momentum Theorem", "dynamics", "law", 12, "dL_O/dt = M_O^e；质点系对定点的动量矩对时间的导数等于外力对同点的主矩。"),
    N("inertia-moment", "转动惯量", "Moment of Inertia", "dynamics", "concept", 12, "刚体对轴 z 的转动惯量 I_z = Σm_i r_i²（或 ∫r²dm），度量转动惯性的大小。"),
    N("parallel-axis", "平行移轴定理", "Parallel Axis Theorem", "dynamics", "law", 12, "I_z = I_zC + Md²：刚体对任一轴的转动惯量等于对过质心平行轴的转动惯量加上 M 乘两轴距离平方。"),
    N("rigid-rot-eq", "刚体定轴转动微分方程", "Rotation Equation of a Rigid Body", "dynamics", "law", 12, "I_z α = M_z^e（或 I_z d²φ/dt² = M_z^e）；刚体定轴转动的动力学基本方程。"),
    N("work", "力的功与功率", "Work & Power", "dynamics", "concept", 13, "力对质点沿路径的元功 δW = F·dr = F ds cos θ；恒力做功 W = F s cos θ，重力做功与路径无关。"),
    N("kinetic-energy", "动能定理", "Work-Energy Theorem", "dynamics", "law", 13, "质点动能 T = ½mv²；动能定理 W = ΔT（质点系需计入内力功）。"),
    N("potential", "势能与保守力", "Potential Energy", "dynamics", "concept", 13, "只与位置有关、做功与路径无关的力为保守力；势能 V 满足 W = V₁ − V₂，如重力势能 V = mgh。"),
    N("energy-cons", "机械能守恒", "Conservation of Mechanical Energy", "dynamics", "law", 13, "当系统只有保守力做功时机械能守恒：T₁ + V₁ = T₂ + V₂。"),
    N("d-alembert", "达朗贝尔原理", "d'Alembert's Principle", "dynamics", "law", 14, "在质点运动的每一瞬时，主动力、约束力与惯性力组成平衡力系：F + F_N + F_I = 0，可用静力学方法解动力学问题。"),
    N("inertia-system", "惯性力系简化", "Reduction of Inertial Forces", "dynamics", "method", 14, "将刚体各质点的惯性力系向一点简化，得到惯性力主矢 F_I^R = −Ma_C 与惯性力偶矩 M_I^C = −I_C α（平面运动）。"),
    N("virtual-disp", "虚位移与理想约束", "Virtual Displacements", "dynamics", "concept", 15, "在给定瞬时，质点系在约束允许条件下作的无限小位移称为虚位移；理想约束下约束反力在虚位移上做功之和为零。"),
    N("virtual-work", "虚位移原理", "Principle of Virtual Work", "dynamics", "law", 15, "具有理想约束的质点系在给定位置平衡的充要条件：所有主动力在任意虚位移上所作虚功之和为零，δW = ΣF_i·δr_i = 0。"),
    N("dof", "自由度与广义坐标", "DOF & Generalized Coordinates", "dynamics", "concept", 15, "确定质点系位置的独立坐标数称为自由度数；完整约束下独立虚位移的个数等于自由度数。"),
    N("impact", "碰撞与恢复系数", "Impact & Restitution", "dynamics", "concept", 16, "碰撞时相互作用时间极短、冲量有限，动量守恒；恢复系数 e = |v₂′ − v₁′| / (v₁ − v₂)，0 ≤ e ≤ 1。"),
    N("impact-eq", "对心碰撞速度公式", "Central Impact", "dynamics", "law", 16, "m₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′；v₁′ = v₁ − (1+e)m₂(v₁−v₂)/(m₁+m₂)，v₂′ = v₂ + (1+e)m₁(v₁−v₂)/(m₁+m₂)。"),
    N("impact-loss", "碰撞动能损失", "Energy Loss in Impact", "dynamics", "law", 16, "ΔT = (1−e²)m₁m₂(v₁−v₂)² / [2(m₁+m₂)]；完全弹性 e = 1 无动能损失，完全非弹性 e = 0 损失最大。"),
    N("vibration", "自由振动", "Free Vibration", "dynamics", "concept", 17, "单自由度系统在恢复力作用下的自由振动微分方程 x″ + ω_n²x = 0，其解为简谐振动。"),
    N("natural-freq", "固有频率与周期", "Natural Frequency", "dynamics", "concept", 17, "ω_n = √(k_eq/m_eq)，周期 T = 2π/ω_n，频率 f = 1/T = ω_n/(2π)；由系统本身质量与刚度决定。"),
    N("damping-vib", "阻尼自由振动", "Damped Vibration", "dynamics", "concept", 17, "有阻尼自由振动 x″ + 2ζω_n x′ + ω_n²x = 0，阻尼使振幅按指数衰减、周期变长。"),
    N("resonance", "受迫振动与共振", "Forced Vibration & Resonance", "dynamics", "concept", 17, "受迫振动稳定后频率等于干扰频率；当干扰频率接近固有频率时发生共振，振幅达到极大。"),

    /* ---------------- 工程主题 ---------------- */
    N("crane-app", "塔机配重平衡", "Tower Crane Balance", "app", "app", 3, "塔式起重机起吊载荷时绕轨道不翻倒：合力作用点必须落在两轨道之间，由此确定配重的安全范围。"),
    N("beam-app", "简支梁支座反力", "Simply Supported Beam", "app", "app", 3, "简支梁受集中力时，用平面任意力系平衡方程求两端支座反力，并用 ΣF_y = 0 校核。"),
    N("car-brake", "汽车制动距离", "Braking Distance", "app", "app", 13, "汽车制动时路面滑动摩擦力做负功消耗动能，由动能定理求制动距离，再加上反应距离得到停车总距离。"),
    N("car-turn", "弯道安全限速", "Safe Cornering Speed", "app", "app", 10, "汽车在水平路面转弯时由静摩擦力提供向心力；最大安全车速由最大静摩擦力与弯道半径决定。"),
    N("crank-slider", "曲柄滑块机构", "Slider-crank Mechanism", "app", "app", 9, "曲柄等速转动带动连杆与活塞往复运动；由运动方程求导或速度瞬心法可求活塞的位移与速度。"),
    N("coaster-loop", "过山车竖直圆环", "Roller Coaster Loop", "app", "app", 13, "过山车沿光滑竖直圆环运动：重力提供最高点临界向心力，机械能守恒联系最低点与最高点的速度。"),

    /* ---------------- 交互实验 ---------------- */
    N("lab-incline", "斜面滑块实验", "Inclined Plane Lab", "lab", "lab", 5, "改变斜面倾角与摩擦因数，观察物块静止或下滑时摩擦力、支持力与加速度的变化。"),
    N("lab-river", "小船渡河实验", "River Crossing Lab", "lab", "lab", 8, "拖动船速与水流速度，验证 v_a = v_e + v_r、渡河时间 t = d/v_r 与漂移距离 x = v_e t。"),
    N("lab-instant", "靠墙滑杆实验", "Ladder Sliding Lab", "lab", "lab", 9, "拖动靠墙滑杆，观察速度瞬心 P 与 A、B 速度方向，验证 v_A : v_B = PA : PB。"),
    N("lab-pendulum", "单摆动力学实验", "Simple Pendulum Lab", "lab", "lab", 17, "改变摆长与初始摆角，观察单摆周期、能量转化与受迫共振。"),
    N("lab-collision", "一维对心碰撞实验", "Collision Lab", "lab", "lab", 16, "改变质量、初速度与恢复系数，验证一维碰撞的动量守恒、碰后速度与动能损失。")
  ];

  /* 关系类型：prereq 前置基础 / derive 推导发展 / apply 应用求解 / verify 实验验证 */
  const E = (s, t, ty) => [s, t, ty || "prereq"];
  const links = [
    /* 静力学 */
    E("force", "projection", "derive"), E("force", "moment", "derive"), E("force", "concurrent", "prereq"),
    E("rigidbody", "fbd"), E("axioms", "fbd"), E("axioms", "two-force", "derive"), E("axioms", "three-force", "derive"),
    E("constraints", "fbd"), E("two-force", "fbd"), E("three-force", "fbd"),
    E("fbd", "concurrent-eq"), E("fbd", "general-eq"), E("fbd", "parallel"), E("fbd", "system-eq"),
    E("fbd", "space-eq"), E("fbd", "friction-eq"),
    E("projection", "concurrent", "prereq"), E("concurrent", "concurrent-eq", "derive"),
    E("moment", "couple", "prereq"), E("moment", "general-eq", "prereq"), E("couple", "couple-eq", "derive"),
    E("moment", "resultant-theorem", "derive"),
    E("force-trans", "simplify"), E("couple", "simplify"), E("moment", "simplify"),
    E("simplify", "general-eq", "derive"), E("general-eq", "two-moment", "derive"), E("general-eq", "parallel", "derive"),
    E("general-eq", "system-eq"), E("general-eq", "space-eq", "derive"),
    E("moment", "moment-axis", "derive"), E("space-proj", "space-eq"), E("moment-axis", "space-eq", "prereq"),
    E("resultant-theorem", "center-gravity", "derive"), E("moment", "center-gravity", "derive"),
    E("friction-slide", "friction-angle", "derive"), E("friction-slide", "friction-eq"), E("friction-angle", "self-lock", "derive"),
    E("projection", "motion-cart", "prereq"), E("moment", "angular-momentum", "prereq"),

    /* 运动学 */
    E("motion-vec", "motion-cart", "derive"), E("motion-vec", "natural-coord", "derive"),
    E("natural-coord", "tan-acc", "derive"), E("natural-coord", "normal-acc", "derive"),
    E("translation", "planar"), E("fixed-axis", "planar"), E("fixed-axis", "angvel", "derive"),
    E("angvel", "rotation-velocity", "derive"), E("rotation-velocity", "transmission", "derive"),
    E("normal-acc", "rotation-velocity", "prereq"), E("tan-acc", "rotation-velocity", "prereq"),
    E("fixed-axis", "relative-abs", "prereq"), E("composition", "relative-abs", "prereq"),
    E("relative-abs", "vel-comp", "derive"), E("vel-comp", "coriolis", "prereq"), E("fixed-axis", "vel-comp", "prereq"),
    E("planar", "base-point", "derive"), E("base-point", "instant-center", "derive"), E("base-point", "vel-proj", "derive"),
    E("instant-center", "pure-roll", "derive"),

    /* 动力学 */
    E("normal-acc", "newton2", "prereq"),
    E("newton2", "motion-diff", "derive"), E("newton2", "inertia-force", "derive"), E("newton2", "momentum-thm", "derive"),
    E("fixed-axis", "rigid-rot-eq", "prereq"),
    E("momentum", "momentum-thm", "prereq"), E("momentum-thm", "momentum-cons", "derive"), E("momentum-thm", "center-mass", "derive"),
    E("momentum", "angular-momentum", "prereq"), E("angular-momentum", "angular-momentum-thm", "prereq"),
    E("inertia-moment", "rigid-rot-eq", "prereq"), E("angular-momentum-thm", "rigid-rot-eq", "derive"),
    E("inertia-moment", "parallel-axis", "derive"),
    E("force", "work", "prereq"), E("work", "kinetic-energy", "prereq"), E("newton2", "kinetic-energy", "derive"),
    E("work", "potential", "derive"), E("potential", "energy-cons", "prereq"), E("kinetic-energy", "energy-cons", "derive"),
    E("inertia-force", "d-alembert", "derive"), E("d-alembert", "inertia-system", "derive"),
    E("constraints", "virtual-disp", "prereq"), E("virtual-disp", "virtual-work", "derive"), E("virtual-work", "dof", "derive"),
    E("momentum-cons", "impact", "derive"), E("kinetic-energy", "impact-loss", "prereq"),
    E("impact", "impact-eq", "derive"), E("impact-eq", "impact-loss", "derive"),
    E("newton2", "vibration", "derive"), E("vibration", "natural-freq", "derive"), E("energy-cons", "natural-freq", "derive"),
    E("vibration", "damping-vib", "derive"), E("vibration", "resonance", "derive"), E("natural-freq", "resonance", "prereq"),

    /* 工程主题 */
    E("general-eq", "crane-app", "apply"), E("parallel", "crane-app", "apply"), E("center-gravity", "crane-app", "apply"), E("moment", "crane-app", "apply"),
    E("general-eq", "beam-app", "apply"), E("two-moment", "beam-app", "apply"),
    E("friction-slide", "car-brake", "apply"), E("kinetic-energy", "car-brake", "apply"),
    E("newton2", "car-turn", "apply"), E("normal-acc", "car-turn", "apply"), E("friction-slide", "car-turn", "apply"),
    E("motion-cart", "crank-slider", "apply"), E("fixed-axis", "crank-slider", "apply"), E("angvel", "crank-slider", "apply"), E("instant-center", "crank-slider", "apply"),
    E("newton2", "coaster-loop", "apply"), E("normal-acc", "coaster-loop", "apply"), E("energy-cons", "coaster-loop", "apply"),

    /* 交互实验 */
    E("friction-slide", "lab-incline", "verify"), E("friction-eq", "lab-incline", "verify"),
    E("vel-comp", "lab-river", "verify"), E("relative-abs", "lab-river", "verify"),
    E("instant-center", "lab-instant", "verify"), E("planar", "lab-instant", "verify"),
    E("vibration", "lab-pendulum", "verify"), E("energy-cons", "lab-pendulum", "verify"),
    E("impact", "lab-collision", "verify"), E("impact-eq", "lab-collision", "verify"),
    E("momentum-cons", "lab-collision", "verify"), E("impact-loss", "lab-collision", "verify")
  ];

  /* ---------- 小工具 ---------- */
  const f = (n, d) => (Math.abs(n) < 5e-10 ? 0 : n).toFixed(d);
  const sgn = (n, d) => (n >= 0 ? "+" : "−") + f(Math.abs(n), d);
  const C = { statics: "#4fd8c8", kinematics: "#8ea2ff", dynamics: "#f7b45c", app: "#5fe3a8", lab: "#fb8fa7", ink: "#cbd8ea", mute: "#7f92ad", dim: "#43536b" };

  const arrow = (x1, y1, x2, y2, color, id) => {
    const a = Math.atan2(y2 - y1, x2 - x1), s = 6;
    const p1 = `${x2 - s * Math.cos(a - 0.42)},${y2 - s * Math.sin(a - 0.42)}`;
    const p2 = `${x2 - s * Math.cos(a + 0.42)},${y2 - s * Math.sin(a + 0.42)}`;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.8" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`;
  };

  /* ============================================================
     THEMES
     ============================================================ */
  const themes = [
    /* ---------------- 1. 塔机配重 ---------------- */
    {
      id: "crane", chip: "塔机配重", tag: "静力学 · 工程结构", title: "塔式起重机 · 配重平衡",
      story: "一台塔机架在轨距 d = 4 m 的两条轨道上，机架自重 P₁ = 700 kN，作用线通过塔架中心线。吊重 P₂ 位于塔架右侧 R 处，配重在左侧 l_c = 6 m 处。配重多少吨，才能既不被吊重拉翻，也不会空载后翻？",
      notes: "常量：P₁ = 700 kN · 轨距 d = 4 m · 配重臂 l_c = 6 m · g 已并入 kN",
      params: [
        { key: "P2", label: "起吊载荷 P₂", min: 0, max: 300, step: 5, value: 200, unit: "kN", digits: 0 },
        { key: "R",  label: "最大幅度 R",  min: 6, max: 16,  step: 0.5, value: 12, unit: "m", digits: 1 },
        { key: "P3", label: "配重 P₃",     min: 0, max: 450, step: 5, value: 180, unit: "kN", digits: 0 }
      ],
      outputs: [
        { key: "xR", label: "合力作用点 x_R", unit: "m", digits: 2 },
        { key: "lower", label: "配重下限 P₃,min", unit: "kN", digits: 1 },
        { key: "upper", label: "配重上限 P₃,max", unit: "kN", digits: 1 }
      ],
      nodes: ["constraints", "fbd", "moment", "general-eq", "parallel", "center-gravity", "crane-app"],
      calc(p) {
        const P1 = 700, d = 4, lc = 6;
        const total = P1 + p.P2 + p.P3;
        const M = p.P2 * p.R - p.P3 * lc;
        const xR = M / total;
        const lower = Math.max(0, (p.P2 * (p.R - d / 2) - P1 * d / 2) / (lc + d / 2));
        const upper = (P1 * d / 2) / (lc - d / 2);
        const NA = total * (0.5 - xR / d), NB = total * (0.5 + xR / d);
        let tone = "ok", status = "稳定 · 合力作用点落在两条轨道之间";
        if (xR > d / 2) { tone = "danger"; status = `向右倾覆风险 · x_R 已超出右轨 ${f(xR - d / 2, 2)} m`; }
        else if (xR < -d / 2) { tone = "danger"; status = `向后倾覆风险 · x_R 已超出左轨 ${f(-d / 2 - xR, 2)} m`; }
        else if (p.P3 > upper && p.P2 === 0) { tone = "warn"; status = "空载时配重过大 · 有后翻风险"; }
        else if (p.P3 < lower - 1e-9) { tone = "danger"; status = "配重低于推荐下限 · 有向右倾覆风险"; }
        else if (p.P3 > upper) { tone = "warn"; status = "当前有载稳定 · 但空载时配重超出上限"; }
        return { out: { xR, lower, upper }, tone, status, extra: { total, M, NA, NB, P1, d, lc } };
      },
      steps: [
        { node: "fbd", title: "取塔机整体为研究对象，画受力图",
          body: (p) => `主动力：机架重 <b>P₁ = 700 kN</b>（过塔架中心线）、吊重 <b>P₂ = ${f(p.P2, 0)} kN</b>（右侧 R = ${f(p.R, 1)} m）、配重 <b>P₃ = ${f(p.P3, 0)} kN</b>（左侧 l_c = 6 m）。约束力：两条轨道竖直向上的反力 N_A、N_B。`,
          tex: String.raw`\text{主动力：}P_1,\ P_2,\ P_3\qquad \text{约束力：}N_A,\ N_B` },
        { node: "moment", title: "向塔架中心线简化，求各重力之矩",
          body: (p, r) => `取塔架中心线为 x = 0，向右为正。吊重产生顺时针矩 <b>P₂·R = ${f(p.P2 * p.R, 1)} kN·m</b>，配重产生逆时针矩 <b>P₃·l_c = ${f(p.P3 * 6, 1)} kN·m</b>，合力矩 <b>M = ${f(r.extra.M, 1)} kN·m</b>。`,
          tex: String.raw`M_O=\sum M_O(F_i)=P_2R-P_3l_c` },
        { node: "center-gravity", title: "求重力系的合力作用点",
          body: (p, r) => `总重力 ΣP = <b>${f(r.extra.total, 0)} kN</b>。由合力矩定理，合力作用点 x_R = M / ΣP = <b>${f(r.out.xR, 2)} m</b>，即整台塔机的“重心”位置。`,
          tex: String.raw`x_R=\dfrac{P_2R-P_3l_c}{P_1+P_2+P_3}` },
        { node: "parallel", title: "对平面平行力系列平衡方程",
          body: (p, r) => `ΣF_y = 0 与对中心线取矩联立，得 N_A = <b>${f(r.extra.NA, 1)} kN</b>、N_B = <b>${f(r.extra.NB, 1)} kN</b>。轨道反力必须非负，这等价于 −d/2 ≤ x_R ≤ d/2。`,
          tex: String.raw`\Sigma F_y=0:\ N_A+N_B=\Sigma P\qquad \Sigma M_O=0:\ (N_B-N_A)\tfrac{d}{2}=\Sigma P\cdot x_R` },
        { node: "general-eq", title: "由不倾覆条件反推配重范围",
          body: (p, r) => `有载时不绕右轨翻倒要求 P₃ ≥ <b>${f(r.out.lower, 1)} kN</b>；空载（P₂ = 0）时不绕左轨后翻要求 P₃ ≤ <b>${f(r.out.upper, 1)} kN</b>。两者取交集即得安全配重范围。`,
          tex: String.raw`P_3\ \ge\ \dfrac{P_2(R-d/2)-P_1d/2}{l_c+d/2}\qquad P_3\ \le\ \dfrac{P_1d}{2(l_c-d/2)}` },
        { node: "crane-app", title: "代入数值，判断当前配重是否安全",
          body: (p, r) => `当前 P₃ = ${f(p.P3, 0)} kN，合力作用点 x_R = <b>${f(r.out.xR, 2)} m</b>。${r.status}。`,
          tex: String.raw`-\dfrac{d}{2}\le x_R\le \dfrac{d}{2}\quad\Longleftrightarrow\quad \text{塔机不倾覆}` }
      ],
      viz: function (p, r) {
        const ty = 56, base = 158, tx = 150, sc = 10.5;
        const cwx = tx - 6 * sc, lx = tx + p.R * sc, b = r.tone === "danger" ? "#fb7185" : "#5fe3a8";
        const xrpx = tx + Math.max(-72, Math.min(74, (r.out.xR / 2) * 22));
        const px = (v) => f(v, 1);
        return `<svg viewBox="0 0 360 196" role="img" aria-label="塔式起重机受力示意图">
          <line x1="16" y1="${base}" x2="344" y2="${base}" stroke="#33465f" stroke-width="1.5"/>
          <polygon points="128,${base} 134,${base - 8} 140,${base}" fill="#5b7293"/>
          <polygon points="160,${base} 166,${base - 8} 172,${base}" fill="#5b7293"/>
          <line x1="146" y1="${ty}" x2="146" y2="${base - 4}" stroke="#9db2cf" stroke-width="2.2"/>
          <line x1="154" y1="${ty}" x2="154" y2="${base - 4}" stroke="#9db2cf" stroke-width="2.2"/>
          ${[0, 1, 2, 3, 4, 5].map(i => { const y1 = ty + 8 + i * 17, y2 = y1 + 17; return `<line x1="146" y1="${y1}" x2="154" y2="${y2}" stroke="#5b7293" stroke-width="1"/><line x1="154" y1="${y1}" x2="146" y2="${y2}" stroke="#5b7293" stroke-width="1"/>`; }).join("")}
          <line x1="52" y1="${ty}" x2="344" y2="${ty}" stroke="#b7c8e0" stroke-width="2.6"/>
          <line x1="52" y1="${ty + 9}" x2="344" y2="${ty + 9}" stroke="#6f86a6" stroke-width="1.4"/>
          ${Array.from({ length: 16 }, (_, i) => { const x = 60 + i * 18; return `<line x1="${x}" y1="${ty}" x2="${x + 9}" y2="${ty + 9}" stroke="#5b7293" stroke-width="0.8"/>`; }).join("")}
          <line x1="${cwx}" y1="${ty}" x2="${cwx}" y2="${ty + 26}" stroke="#8aa0bf" stroke-width="1.2"/>
          <rect x="${cwx - 15}" y="${ty + 22}" width="30" height="22" rx="3" fill="#f7b45c" opacity="0.92"/>
          <text x="${cwx}" y="${ty + 37}" text-anchor="middle" font-size="10" font-weight="700" fill="#1c1305">P₃</text>
          ${arrow(cwx, ty + 50, cwx, ty + 76, "#f7b45c")}
          <text x="${cwx - 8}" y="${ty + 70}" text-anchor="end" font-size="10" fill="#f7b45c" font-family="JetBrains Mono, monospace">${f(p.P3, 0)} kN</text>
          <line x1="${lx}" y1="${ty + 9}" x2="${lx}" y2="${ty + 48}" stroke="#8aa0bf" stroke-width="1.2"/>
          <rect x="${lx - 12}" y="${ty + 46}" width="24" height="17" rx="3" fill="#4fd8c8" opacity="0.94"/>
          <text x="${lx}" y="${ty + 58}" text-anchor="middle" font-size="9" font-weight="700" fill="#04201e">P₂</text>
          ${arrow(lx, ty + 70, lx, ty + 94, "#4fd8c8")}
          <text x="${lx + 9}" y="${ty + 88}" font-size="10" fill="#4fd8c8" font-family="JetBrains Mono, monospace">${f(p.P2, 0)} kN</text>
          <text x="${tx}" y="${ty - 8}" text-anchor="middle" font-size="9.5" fill="#9fb4d0">塔架中心线 · P₁ = 700 kN</text>
          <line x1="${lx}" y1="${ty + 104}" x2="${lx}" y2="${ty + 104}" stroke="none"/>
          <text x="24" y="${ty + 30}" font-size="9.5" fill="#7f92ad">配重臂 l_c = 6 m</text>
          <text x="252" y="${ty + 26}" font-size="9.5" fill="#7f92ad">幅度 R = ${f(p.R, 1)} m</text>
          <line x1="${xrpx}" y1="${base}" x2="${xrpx}" y2="${base + 12}" stroke="${b}" stroke-width="2"/>
          <circle cx="${xrpx}" cy="${base}" r="4.5" fill="${b}"><animate attributeName="opacity" values="1;.45;1" dur="1.8s" repeatCount="indefinite"/></circle>
          <text x="${Math.min(318, Math.max(42, xrpx))}" y="${base + 27}" text-anchor="middle" font-size="9.5" fill="${b}">合力作用点 x_R = ${f(r.out.xR, 2)} m</text>
          <rect x="200" y="${base - 34}" width="140" height="26" rx="7" fill="${b}" fill-opacity="0.10" stroke="${b}" stroke-opacity="0.35" stroke-width="1"/>
          <text x="270" y="${base - 17}" text-anchor="middle" font-size="10" font-weight="600" fill="${b}">${r.tone === "danger" ? "⚠ " : "✓ "}${r.tone === "danger" ? "合力偏出轨道" : r.tone === "warn" ? "当前有载稳定" : "合力落在轨道内"}</text>
        </svg>`;
      }
    },

    /* ---------------- 2. 简支梁 ---------------- */
    {
      id: "beam", chip: "简支梁", tag: "静力学 · 桥架结构", title: "简支梁 · 支座反力",
      story: "一根跨度为 L 的简支梁 AB，在距左端 a 处承受集中力 F。A 为固定铰支座，B 为活动铰支座（辊轴）。求两端支座反力，并校核梁的平衡。",
      notes: "模型：水平放置、忽略梁自重 · A 处水平反力由 ΣF_x = 0 得 0",
      params: [
        { key: "F", label: "集中力 F", min: 0, max: 60, step: 1, value: 20, unit: "kN", digits: 0 },
        { key: "L", label: "跨度 L",   min: 4, max: 12, step: 0.5, value: 8, unit: "m", digits: 1 },
        { key: "a", label: "作用点距 A 端 a", min: 0, max: 12, step: 0.5, value: 2, unit: "m", digits: 1 }
      ],
      outputs: [
        { key: "RA", label: "支座反力 R_A", unit: "kN", digits: 2 },
        { key: "RB", label: "支座反力 R_B", unit: "kN", digits: 2 },
        { key: "Mmax", label: "危险截面弯矩 M(a)", unit: "kN·m", digits: 2 }
      ],
      nodes: ["constraints", "fbd", "moment", "general-eq", "two-moment", "beam-app"],
      calc(p) {
        const a = Math.min(p.a, p.L);
        const RB = p.F * a / p.L, RA = p.F * (p.L - a) / p.L;
        return { out: { RA, RB, Mmax: RA * a }, tone: "ok", status: `平衡校核：R_A + R_B = ${f(RA + RB, 2)} kN = F ✓`, extra: { a } };
      },
      steps: [
        { node: "fbd", title: "取梁 AB 为研究对象，画受力图",
          body: (p) => `A 为固定铰支座，其水平反力由 ΣF_x = 0 得 0、竖向反力记为 R_A；B 为活动铰支座，反力 R_B 竖直向上；主动力 F = <b>${f(p.F, 0)} kN</b> 作用于距 A 端 a = <b>${f(p.a, 1)} m</b> 处。`,
          tex: String.raw`R_A+R_B=F` },
        { node: "moment", title: "对 A 点取矩，求右端反力 R_B",
          body: (p, r) => `ΣM_A = 0：R_B·L − F·a = 0 ⇒ R_B = F·a / L = <b>${f(r.out.RB, 2)} kN</b>。`,
          tex: String.raw`\Sigma M_A(F)=0:\quad R_B\,L-F\,a=0` },
        { node: "general-eq", title: "由投影方程求 R_A，并作平衡校核",
          body: (p, r) => `ΣF_y = 0：R_A = F − R_B = F(L − a) / L = <b>${f(r.out.RA, 2)} kN</b>。也可用二矩式 ΣM_A = 0、ΣM_B = 0 直接解出两个未知反力。ΣF_y 校核：${f(r.out.RA, 2)} + ${f(r.out.RB, 2)} = ${f(p.F, 2)} kN ✓`,
          tex: String.raw`R_A=\dfrac{F(L-a)}{L},\qquad R_B=\dfrac{Fa}{L}` },
        { node: "two-moment", title: "二矩式与三矩式（独立方程条件）",
          body: () => `二矩式：ΣM_A = 0，ΣM_B = 0，ΣF_x = 0，要求 <b>A、B 连线不垂直于 x 轴</b>；三矩式：ΣM_A = ΣM_B = ΣM_C = 0，要求 A、B、C 三点不共线。本梁的 A、B 不重合，二矩式两个取矩方程彼此独立。`,
          tex: String.raw`\Sigma M_A=0,\quad \Sigma M_B=0,\quad \Sigma F_x=0` },
        { node: "beam-app", title: "结论与扩展：危险截面弯矩",
          body: (p, r) => `两支座反力：R_A = <b>${f(r.out.RA, 2)} kN</b>（向上），R_B = <b>${f(r.out.RB, 2)} kN</b>（向上）。在力作用截面，左段对其余部分提供的内力偶即弯矩 M(a) = R_A·a = <b>${f(r.out.Mmax, 2)} kN·m</b>。`,
          tex: String.raw`M(a)=R_A\cdot a=\dfrac{F\,a(L-a)}{L}` }
      ],
      viz: function (p, r) {
        const x1 = 34, x2 = 326, by = 88, span = x2 - x1, a = Math.min(p.a, p.L), px = x1 + (a / p.L) * span;
        return `<svg viewBox="0 0 360 196" role="img" aria-label="简支梁受力示意图">
          <line x1="18" y1="${by}" x2="342" y2="${by}" stroke="#b7c8e0" stroke-width="4" stroke-linecap="round"/>
          <polygon points="${x1},${by + 2} ${x1 - 11},${by + 20} ${x1 + 11},${by + 20}" fill="none" stroke="#4fd8c8" stroke-width="1.8"/>
          <line x1="${x1 - 16}" y1="${by + 21}" x2="${x1 + 16}" y2="${by + 21}" stroke="#4fd8c8" stroke-width="1.8"/>
          <polygon points="${x2},${by + 2} ${x2 - 10},${by + 18} ${x2 + 10},${by + 18}" fill="none" stroke="#4fd8c8" stroke-width="1.8"/>
          <circle cx="${x2 - 6}" cy="${by + 23}" r="3" fill="none" stroke="#4fd8c8" stroke-width="1.5"/>
          <circle cx="${x2 + 6}" cy="${by + 23}" r="3" fill="none" stroke="#4fd8c8" stroke-width="1.5"/>
          <line x1="${x2 - 14}" y1="${by + 27}" x2="${x2 + 14}" y2="${by + 27}" stroke="#4fd8c8" stroke-width="1.5"/>
          <line x1="${px}" y1="22" x2="${px}" y2="${by - 7}" stroke="#f7b45c" stroke-width="2"/>
          <polygon points="${px},${by - 5} ${px - 6},${by - 16} ${px + 6},${by - 16}" fill="#f7b45c"/>
          <text x="${px}" y="16" text-anchor="middle" font-size="11" font-weight="600" fill="#f7b45c" font-family="JetBrains Mono, monospace">F = ${f(p.F, 0)} kN</text>
          <line x1="${px}" y1="${by + 6}" x2="${px}" y2="${by + 18}" stroke="#f7b45c" stroke-dasharray="3 3" stroke-width="1"/>
          ${arrow(x1, 166, x1, 128, C.statics)}
          ${arrow(x2, 166, x2, 128, C.statics)}
          <text x="${x1}" y="180" text-anchor="middle" font-size="9.5" fill="${C.statics}" font-family="JetBrains Mono, monospace">R_A ${f(r.out.RA, 1)} kN</text>
          <text x="${x2}" y="180" text-anchor="middle" font-size="9.5" fill="${C.statics}" font-family="JetBrains Mono, monospace">R_B ${f(r.out.RB, 1)} kN</text>
          <line x1="${x1}" y1="${by + 38}" x2="${x2}" y2="${by + 38}" stroke="#5b7293" stroke-width="1"/>
          <line x1="${x1}" y1="${by + 33}" x2="${x1}" y2="${by + 43}" stroke="#5b7293"/>
          <line x1="${x2}" y1="${by + 33}" x2="${x2}" y2="${by + 43}" stroke="#5b7293"/>
          <text x="${(x1 + x2) / 2}" y="${by + 34}" text-anchor="middle" font-size="9.5" fill="#9fb4d0">跨度 L = ${f(p.L, 1)} m</text>
          <text x="${Math.min(x2 - 24, px + 8)}" y="${by - 28}" text-anchor="start" font-size="9.5" fill="#f7b45c">a = ${f(a, 1)} m</text>
          <text x="18" y="24" font-size="9.5" fill="#7f92ad">M(a) = R_A·a = ${f(r.out.Mmax, 1)} kN·m</text>
          <rect x="232" y="8" width="112" height="26" rx="7" fill="#4fd8c8" fill-opacity="0.08" stroke="#4fd8c8" stroke-opacity="0.35"/>
          <text x="288" y="25" text-anchor="middle" font-size="10" font-weight="600" fill="#4fd8c8">✓ ΣF_y 平衡校核通过</text>
        </svg>`;
      }
    },

    /* ---------------- 3. 汽车安全 ---------------- */
    {
      id: "car", chip: "汽车安全", tag: "动力学 · 交通出行", title: "汽车制动与弯道限速",
      story: "一辆汽车以车速 v₀ 在水平路面行驶。遇到突发情况时，驾驶员经反应时间 t_r 后全力制动；同一辆车还要以该车速通过半径 R 的弯道。路面与轮胎间的摩擦因数为 μ，求停车总距离与弯道的最高安全车速。",
      notes: "模型：汽车视为质点，忽略空气阻力与滚动阻力 · g = 9.8 m/s² · 1 m/s = 3.6 km/h",
      params: [
        { key: "v0", label: "行驶车速 v₀", min: 30, max: 120, step: 5, value: 80, unit: "km/h", digits: 0 },
        { key: "mu", label: "路面摩擦因数 μ", min: 0.2, max: 0.9, step: 0.05, value: 0.6, unit: "", digits: 2 },
        { key: "R",  label: "弯道半径 R", min: 40, max: 400, step: 10, value: 120, unit: "m", digits: 0 },
        { key: "tr", label: "反应时间 t_r", min: 0, max: 2, step: 0.1, value: 0.8, unit: "s", digits: 1 }
      ],
      outputs: [
        { key: "sTotal", label: "停车总距离", unit: "m", digits: 1 },
        { key: "sBrake", label: "纯制动距离", unit: "m", digits: 1 },
        { key: "vmax", label: "弯道最高车速", unit: "km/h", digits: 1 },
        { key: "sReact", label: "反应距离", unit: "m", digits: 1 }
      ],
      nodes: ["newton2", "friction-slide", "work", "kinetic-energy", "normal-acc", "car-brake", "car-turn"],
      calc(p) {
        const g = 9.8, v = p.v0 / 3.6;
        const sBrake = v * v / (2 * p.mu * g);
        const sReact = v * p.tr;
        const sTotal = sBrake + sReact;
        const vmaxMs = Math.sqrt(p.mu * g * p.R);
        const vmax = vmaxMs * 3.6;
        const over = p.v0 > vmax;
        return { out: { sTotal, sBrake, vmax, sReact }, tone: over ? "danger" : "ok",
          status: over ? `弯道超速：${f(p.v0, 0)} km/h ＞ 安全限速 ${f(vmax, 1)} km/h` : `弯道安全：${f(p.v0, 0)} km/h ≤ 限速 ${f(vmax, 1)} km/h`,
          extra: { v, vmaxMs } };
      },
      steps: [
        { node: "newton2", title: "模型简化：汽车视为质点",
          body: (p, r) => `汽车质量 m 在以下推导中约去，不影响结果。车速 v₀ = ${f(p.v0, 0)} km/h = <b>${f(r.extra.v, 2)} m/s</b>。竖直方向重力与支持力平衡，水平方向只有摩擦力。`,
          tex: String.raw`v_0=\dfrac{v_0(\mathrm{km/h})}{3.6}` },
        { node: "work", title: "刹车过程：摩擦力做负功",
          body: (p, r) => `轮胎抱死滑行时滑动摩擦力 f = μmg = <b>${f(p.mu, 2)}·m·g</b>（m 为汽车质量，后续会约去）。从开始制动到停下，位移为 s = ${f(r.out.sBrake, 1)} m，摩擦力做负功 W_f = −μmg·s = <b>−m · ${f(p.mu * 9.8 * r.out.sBrake, 2)} J</b>。`,
          tex: String.raw`f=\mu m g,\qquad W_f=-f\,s=-\mu m g\,s` },
        { node: "kinetic-energy", title: "动能定理：求纯制动距离与停车总距离",
          body: (p, r) => `−μmg·s = 0 − ½mv₀² ⇒ s = v₀²/(2μg) = <b>${f(r.out.sBrake, 1)} m</b>。反应时间 t_r = ${f(p.tr, 1)} s 内汽车匀速行驶 v₀·t_r = <b>${f(r.out.sReact, 1)} m</b>，故停车总距离 s_total = <b>${f(r.out.sTotal, 1)} m</b>。`,
          tex: String.raw`-\mu m g\,s=0-\tfrac12 m v_0^2\ \Longrightarrow\ s=\dfrac{v_0^2}{2\mu g}` },
        { node: "normal-acc", title: "弯道模型：静摩擦力提供法向加速度",
          body: (p, r) => `水平路面转弯时，静摩擦力指向圆心：f_s = m v²/R，法向加速度 a_n = v²/R = <b>${f(r.extra.v * r.extra.v / p.R, 2)} m/s²</b>。不侧滑要求 f_s ≤ μmg。`,
          tex: String.raw`f_s=\mu m g\ \ge\ m\dfrac{v^2}{R}\ \Longleftrightarrow\ v\le\sqrt{\mu g R}` },
        { node: "car-brake", title: "制动结论：总距离由反应距离与制动距离组成",
          body: (p, r) => `停车总距离 = 反应距离 ${f(r.out.sReact, 1)} m + 纯制动距离 ${f(r.out.sBrake, 1)} m = <b>${f(r.out.sTotal, 1)} m</b>。车速从 80 km/h 降到 60 km/h，制动距离会降为原来的 56%——这就是“限速”的物理含义。`,
          tex: String.raw`s_{total}=v_0t_r+\dfrac{v_0^2}{2\mu g}` },
        { node: "car-turn", title: "弯道结论：安全限速",
          body: (p, r) => `代入 μ = ${f(p.mu, 2)}、R = ${f(p.R, 0)} m：v_max = √(μgR) = ${f(r.extra.vmaxMs, 2)} m/s = <b>${f(r.out.vmax, 1)} km/h</b>。${r.status}。`,
          tex: String.raw`v_{max}=\sqrt{\mu g R}` }
      ],
      viz: function (p, r) {
        const road = 138, carX = 38, carW = 66;
        const totalPx = Math.min(190, 24 + (Math.min(r.out.sTotal, 150) / 150) * 170);
        const endX = carX + carW + totalPx;
        const brakeStart = carX + carW + Math.min(180, (r.out.sReact / Math.max(0.01, r.out.sTotal)) * totalPx);
        const col = r.tone === "danger" ? "#fb7185" : "#5fe3a8";
        return `<svg viewBox="0 0 360 200" role="img" aria-label="汽车制动示意图">
          <line x1="16" y1="${road}" x2="344" y2="${road}" stroke="#3b4f6b" stroke-width="2"/>
          ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<line x1="${24 + i * 40}" y1="${road + 8}" x2="${38 + i * 40}" y2="${road + 8}" stroke="#2a3b54" stroke-width="1.4"/>`).join("")}
          <g>
            <rect x="${carX}" y="${road - 34}" width="${carW}" height="22" rx="8" fill="#8ea2ff"/>
            <path d="M ${carX + 14} ${road - 34} l 9 -15 h 22 l 10 15 z" fill="#b9c7ff"/>
            <rect x="${carX + 26}" y="${road - 46}" width="18" height="10" rx="2" fill="#0c1930" opacity=".65"/>
            <circle cx="${carX + 16}" cy="${road - 10}" r="8" fill="#0b1426" stroke="#cbd8ea" stroke-width="2"/>
            <circle cx="${carX + 52}" cy="${road - 10}" r="8" fill="#0b1426" stroke="#cbd8ea" stroke-width="2"/>
            <circle cx="${carX + 16}" cy="${road - 10}" r="2.5" fill="#cbd8ea"/><circle cx="${carX + 52}" cy="${road - 10}" r="2.5" fill="#cbd8ea"/>
          </g>
          ${arrow(endX - 26, road - 22, endX, road - 22, "#f7b45c")}
          <text x="${carX}" y="${road - 58}" font-size="10" fill="#cbd8ea">v₀ = ${f(p.v0, 0)} km/h</text>
          <line x1="${carX + carW}" y1="${road + 28}" x2="${endX}" y2="${road + 28}" stroke="${col}" stroke-width="1.4"/>
          <line x1="${carX + carW}" y1="${road + 22}" x2="${carX + carW}" y2="${road + 34}" stroke="${col}" stroke-width="1.4"/>
          <line x1="${endX}" y1="${road + 22}" x2="${endX}" y2="${road + 34}" stroke="${col}" stroke-width="1.4"/>
          <line x1="${brakeStart}" y1="${road + 22}" x2="${brakeStart}" y2="${road + 34}" stroke="#f7b45c" stroke-dasharray="2 3"/>
          <line x1="${carX + carW}" y1="${road + 28}" x2="${brakeStart}" y2="${road + 28}" stroke="#f7b45c" stroke-width="2"/>
          <text x="${(carX + carW + endX) / 2}" y="${road + 52}" text-anchor="middle" font-size="10" fill="${col}">停车总距离 s = ${f(r.out.sTotal, 1)} m</text>
          <text x="${carX + 2}" y="${road + 52}" font-size="9.5" fill="#f7b45c">反应 ${f(r.out.sReact, 1)} m</text>
          <text x="${Math.min(260, (brakeStart + endX) / 2 - 16)}" y="${road + 67}" font-size="9.5" fill="#f7b45c">制动 ${f(r.out.sBrake, 1)} m</text>
          <g transform="translate(300 34)">
            <path d="M -26 14 A 30 30 0 0 1 28 12" fill="none" stroke="#3b4f6b" stroke-width="5" stroke-linecap="round"/>
            <path d="M -26 14 A 30 30 0 0 1 28 12" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 4"/>
            <circle cx="28" cy="12" r="4" fill="${col}"/>
            <text x="0" y="36" text-anchor="middle" font-size="9.5" fill="${col}">弯道限速 ${f(r.out.vmax, 1)} km/h</text>
          </g>
        </svg>`;
      }
    },

    /* ---------------- 4. 曲柄滑块 ---------------- */
    {
      id: "crank", chip: "曲柄滑块", tag: "运动学 · 机械机构", title: "曲柄滑块机构 · 发动机活塞",
      story: "发动机的曲柄 OB 以匀角速度 ω 绕 O 定轴转动，通过长连杆 AB 带动活塞（滑块）沿过 O 的水平滑道往复运动。已知曲柄半径 r、连杆长 l 与转角 θ，求活塞的位移 x、速度 v 与连杆摆角 β。",
      notes: "模型：曲柄匀速转动 · 连杆与滑道均在同一平面 · θ 从 x 轴正向逆时针度量",
      params: [
        { key: "r",  label: "曲柄半径 r", min: 0.06, max: 0.24, step: 0.01, value: 0.12, unit: "m", digits: 2 },
        { key: "l",  label: "连杆长度 l", min: 0.30, max: 0.80, step: 0.02, value: 0.46, unit: "m", digits: 2 },
        { key: "w",  label: "曲柄角速度 ω", min: 20, max: 180, step: 5, value: 60, unit: "rad/s", digits: 0 },
        { key: "th", label: "曲柄转角 θ", min: 0, max: 360, step: 1, value: 70, unit: "°", digits: 0, animate: true }
      ],
      outputs: [
        { key: "x", label: "活塞位移 x", unit: "m", digits: 3 },
        { key: "v", label: "活塞速度 v", unit: "m/s", digits: 2 },
        { key: "beta", label: "连杆摆角 β", unit: "°", digits: 1 },
        { key: "rpm", label: "曲柄转速 n", unit: "r/min", digits: 0 }
      ],
      nodes: ["motion-cart", "fixed-axis", "angvel", "instant-center", "crank-slider"],
      calc(p) {
        const th = p.th * Math.PI / 180, s = Math.sqrt(p.l * p.l - (p.r * Math.sin(th)) ** 2);
        const x = p.r * Math.cos(th) + s;
        const v = -p.r * p.w * Math.sin(th) - (p.r * p.r * p.w * Math.sin(th) * Math.cos(th)) / s;
        const beta = Math.asin((p.r / p.l) * Math.sin(th)) * 180 / Math.PI;
        const rpm = p.w * 60 / (2 * Math.PI);
        return { out: { x, v, beta, rpm }, tone: "ok", status: `行程 S = 2r = ${f(2 * p.r, 2)} m · 当前活塞位于 x = ${f(x, 3)} m`,
          extra: { th, s, beta, vA: p.r * p.w, stroke: 2 * p.r } };
      },
      steps: [
        { node: "motion-cart", title: "建立坐标系，写出活塞的位置方程",
          body: (p) => `取 O 为原点，x 轴沿滑道向右。曲柄销 A(r cos θ, r sin θ)，连杆 AB 长 l，活塞 B 在 x 轴上，故 x = r cos θ + √(l² − r² sin² θ)。`,
          tex: String.raw`x=r\cos\theta+\sqrt{l^{\,2}-r^{\,2}\sin^2\theta}` },
        { node: "fixed-axis", title: "曲柄作定轴转动，求角量与 A 点速度",
          body: (p, r) => `曲柄绕 O 定轴转动：θ = ωt，ω = <b>${f(p.w, 0)} rad/s</b>（n = 60ω/2π = <b>${f(r.out.rpm, 0)} r/min</b>）；A 点速度 v_A = rω = <b>${f(r.extra.vA, 2)} m/s</b>，方向沿圆周切线。`,
          tex: String.raw`\theta=\omega t,\qquad v_A=r\omega` },
        { node: "angvel", title: "对时间求导，得到活塞速度公式",
          body: (p, r) => `把 x 看作 θ 的复合函数，利用 dθ/dt = ω：dx/dt = (dx/dθ)·ω。连杆摆角满足 sin β = (r/l) sin θ，当前 β = <b>${f(r.out.beta, 1)}°</b>。`,
          tex: String.raw`v=\dfrac{dx}{dt}=\left(-r\sin\theta-\dfrac{r^2\sin\theta\cos\theta}{\sqrt{l^2-r^2\sin^2\theta}}\right)\omega` },
        { node: "crank-slider", title: "代入数值并分析极值",
          body: (p, r) => `当 θ = ${f(p.th, 0)}°、r = ${f(p.r, 2)} m、l = ${f(p.l, 2)} m、ω = ${f(p.w, 0)} rad/s 时：x = <b>${f(r.out.x, 3)} m</b>，v = <b>${sgn(r.out.v, 2)} m/s</b>。θ = 0° 或 180° 时活塞速度为零；θ ≈ 90° 时速度接近最大值 rω。`,
          tex: String.raw`v_{max}\approx r\omega` }
      ],
      viz: function (p, r) {
        const ox = 104, oy = 108, sc = 138, th = r.extra.th;
        const ar = p.r * sc, al = p.l * sc;
        const ax = ox + ar * Math.cos(th), ay = oy + ar * Math.sin(th);
        const bx = ox + ar * Math.cos(th) + Math.sqrt(al * al - (ar * Math.sin(th)) ** 2);
        const bxr = Math.min(316, bx);
        return `<svg viewBox="0 0 360 200" role="img" aria-label="曲柄滑块机构示意图">
          <line x1="36" y1="${oy}" x2="338" y2="${oy}" stroke="#33465f" stroke-width="1.2" stroke-dasharray="4 4"/>
          ${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${52 + i * 28}" y1="${oy + 38}" x2="${52 + i * 28 + 8}" y2="${oy + 30}" stroke="#33465f" stroke-width="1"/>`).join("")}
          <line x1="44" y1="${oy + 38}" x2="238" y2="${oy + 38}" stroke="#3b4f6b" stroke-width="1.4"/>
          <circle cx="${ox}" cy="${oy}" r="${f(ar, 1)}" fill="none" stroke="#3b5a78" stroke-width="1" stroke-dasharray="3 4"/>
          <line x1="${ox}" y1="${oy}" x2="${f(ax, 1)}" y2="${f(ay, 1)}" stroke="${C.kinematics}" stroke-width="4" stroke-linecap="round"/>
          <line x1="${f(ax, 1)}" y1="${f(ay, 1)}" x2="${f(bxr, 1)}" y2="${oy}" stroke="#f7b45c" stroke-width="4" stroke-linecap="round"/>
          <circle cx="${ox}" cy="${oy}" r="6" fill="#0b1426" stroke="#cbd8ea" stroke-width="2"/>
          <circle cx="${f(ax, 1)}" cy="${f(ay, 1)}" r="5.5" fill="#0b1426" stroke="${C.kinematics}" stroke-width="2.4"/>
          <circle cx="${f(bxr, 1)}" cy="${oy}" r="5.5" fill="#0b1426" stroke="#f7b45c" stroke-width="2.4"/>
          <rect x="${f(bxr - 8, 1)}" y="${oy - 14}" width="38" height="28" rx="4" fill="#f7b45c" fill-opacity="0.16" stroke="#f7b45c" stroke-width="1.8"/>
          <path d="M ${ox + 20} ${oy - 4} A 20 20 0 0 1 ${f(ox + 20 * Math.cos(th), 1)} ${f(oy - 20 * Math.sin(th), 1)}" fill="none" stroke="#4fd8c8" stroke-width="1.4"/>
          ${arrow(ox + 40, oy - 34, ox + 56, oy - 16, "#4fd8c8")}
          <text x="${ox - 4}" y="${oy + 22}" font-size="10" fill="#cbd8ea">O</text>
          <text x="${f(ax + 8, 1)}" y="${f(ay - 8, 1)}" font-size="10" fill="${C.kinematics}">A</text>
          <text x="${f(bxr + 6, 1)}" y="${oy - 20}" font-size="10" fill="#f7b45c">B</text>
          <text x="${f(ax + 24, 1)}" y="${f(oy - 30, 1)}" font-size="10" fill="#4fd8c8" font-family="JetBrains Mono, monospace">ω ${f(p.w, 0)} rad/s</text>
          <text x="44" y="26" font-size="10" fill="#7f92ad">r = ${f(p.r, 2)} m · l = ${f(p.l, 2)} m · θ = ${f(p.th, 0)}°</text>
          <text x="44" y="44" font-size="10" fill="#cbd8ea" font-family="JetBrains Mono, monospace">x = ${f(r.out.x, 3)} m　v = ${sgn(r.out.v, 2)} m/s</text>
          <text x="252" y="190" text-anchor="middle" font-size="9.5" fill="#7f92ad">θ 增大方向：逆时针</text>
        </svg>`;
      }
    },

    /* ---------------- 5. 过山车 ---------------- */
    {
      id: "coaster", chip: "过山车", tag: "动力学 · 娱乐安全", title: "过山车 · 竖直圆环的临界速度",
      story: "过山车沿光滑的竖直圆环轨道内侧运动，圆环半径 R，车厢与乘客总质量 m。要保证车厢在圆环最高点不脱离轨道，最低点速度至少要多大？最高点与最低点轨道对车厢的压力又各是多少？",
      notes: "模型：质点 · 光滑轨道 · 忽略空气阻力与摩擦 · 圆环在竖直平面内 · g = 9.8 m/s²",
      params: [
        { key: "R", label: "圆环半径 R", min: 5, max: 20, step: 0.5, value: 10, unit: "m", digits: 1 },
        { key: "m", label: "车厢总质量 m", min: 300, max: 2500, step: 100, value: 800, unit: "kg", digits: 0 }
      ],
      outputs: [
        { key: "vtop", label: "最高点临界速度 v_top", unit: "m/s", digits: 2 },
        { key: "vbot", label: "最低点所需速度 v_b", unit: "m/s", digits: 2 },
        { key: "Nbot", label: "最低点轨道压力 N", unit: "kN", digits: 1 }
      ],
      nodes: ["newton2", "normal-acc", "work", "kinetic-energy", "potential", "energy-cons", "coaster-loop"],
      calc(p) {
        const g = 9.8, vtop = Math.sqrt(g * p.R), vbot = Math.sqrt(5 * g * p.R), Nbot = 6 * p.m * g;
        return { out: { vtop, vbot, Nbot: Nbot / 1000 }, tone: "ok",
          status: `最低点至少需要 ${f(vbot, 2)} m/s（${f(vbot * 3.6, 1)} km/h），重力约 ${f(p.m * g / 1000, 1)} kN`, extra: { g, Nbot } };
      },
      steps: [
        { node: "work", title: "简化模型：只有重力做功",
          body: () => `车厢视为质点，轨道光滑，只有重力做功；取最低点所在水平面为重力势能零点，整个过程中机械能守恒。`,
          tex: String.raw`W_G=-\Delta V,\qquad T+V=E=\text{const}` },
        { node: "newton2", title: "最高点临界条件：重力恰好提供向心力",
          body: (p) => `轨道只能推、不能拉。最高点轨道压力 N_top ≥ 0，临界状态 N_top = 0：mg = m v_top² / R ⇒ v_top = √(gR)。`,
          tex: String.raw`mg=m\dfrac{v_{top}^{\,2}}{R}\ \Longrightarrow\ v_{top}=\sqrt{gR}` },
        { node: "energy-cons", title: "机械能守恒：联系最低点与最高点",
          body: (p, r) => `从最低点到最高点：½ m v_b² = ½ m v_top² + mg·(2R) = (5/2)mgR ⇒ v_b = √(5gR) = <b>${f(r.out.vbot, 2)} m/s</b>（${f(r.out.vbot * 3.6, 1)} km/h）。最高点临界速度 v_top = √(gR) = <b>${f(r.out.vtop, 2)} m/s</b>。`,
          tex: String.raw`\tfrac12 m v_b^2=\tfrac12 m v_{top}^2+2mgR\ \Longrightarrow\ v_b=\sqrt{5gR}` },
        { node: "normal-acc", title: "最低点：由法向方程求轨道压力",
          body: (p, r) => `最低点法向加速度向上，大小 a_n = v_b²/R = 5g。N − mg = m v_b²/R = 5mg ⇒ N = 6mg = <b>${f(r.out.Nbot, 1)} kN</b>。`,
          tex: String.raw`N=mg+m\dfrac{v_b^2}{R}=6mg` },
        { node: "coaster-loop", title: "结论：设计安全速度",
          body: (p, r) => `R = ${f(p.R, 1)} m、m = ${f(p.m, 0)} kg 时：最高点至少 v_top = <b>${f(r.out.vtop, 2)} m/s</b>，最低点至少 v_b = <b>${f(r.out.vbot, 2)} m/s</b>；最低点轨道压力约为自重的 <b>6 倍</b>（${f(r.out.Nbot, 1)} kN），这也是乘客在环底感到“被压向座椅”的原因。`,
          tex: String.raw`v_b:v_{top}=1:\sqrt{5}` }
      ],
      viz: function (p, r) {
        const cx = 180, cy = 96, R = Math.max(44, Math.min(70, 40 + p.R * 1.6));
        const dx = R * 0.643, xl = cx - dx, xr = cx + dx, by = cy + R * 0.766;
        return `<svg viewBox="0 0 360 200" role="img" aria-label="过山车竖直圆环示意图">
          <line x1="20" y1="${by + 16}" x2="340" y2="${by + 16}" stroke="#33465f" stroke-width="1"/>
          <path d="M 22 ${f(by, 1)} L ${f(xl, 1)} ${f(by, 1)} A ${R} ${R} 0 1 1 ${f(xr, 1)} ${f(by, 1)} L 338 ${f(by, 1)}" fill="none" stroke="#8ea2ff" stroke-width="4" stroke-linecap="round" opacity="0.9"/>
          <path d="M 22 ${f(by, 1)} L ${f(xl, 1)} ${f(by, 1)} A ${R} ${R} 0 1 1 ${f(xr, 1)} ${f(by, 1)} L 338 ${f(by, 1)}" fill="none" stroke="#cbd8ea" stroke-width="1" stroke-dasharray="2 10" stroke-linecap="round" opacity="0.7"/>
          <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${f(cy - R, 1)}" stroke="#4fd8c8" stroke-width="1.2" stroke-dasharray="4 4"/>
          <text x="${cx + 6}" y="${f(cy - R / 2, 1)}" font-size="10" fill="#4fd8c8">R = ${f(p.R, 1)} m</text>
          <circle cx="${cx}" cy="${f(cy - R, 1)}" r="6" fill="#f7b45c"/>
          ${arrow(cx - 26, firstY(cy, R), cx - 70, firstY(cy, R), "#f7b45c")}
          <text x="${cx}" y="${f(cy - R - 16, 1)}" text-anchor="middle" font-size="10.5" fill="#f7b45c" font-family="JetBrains Mono, monospace">v_top = ${f(r.out.vtop, 2)} m/s</text>
          <circle cx="${cx}" cy="${f(cy + R, 1)}" r="6" fill="#5fe3a8"/>
          ${arrow(cx + 26, secondY(cy, R), cx + 70, secondY(cy, R), "#5fe3a8")}
          <text x="${cx}" y="${f(cy + R + 25, 1)}" text-anchor="middle" font-size="10.5" fill="#5fe3a8" font-family="JetBrains Mono, monospace">v_b = ${f(r.out.vbot, 2)} m/s</text>
          <text x="22" y="26" font-size="10" fill="#7f92ad">质量 m = ${f(p.m, 0)} kg · 最低点压力 N = ${f(r.out.Nbot, 1)} kN = 6mg</text>
        </svg>`;
      }
    }
  ];

  /* helpers used inside the coaster SVG string (kept outside for readability) */
  function firstY(cy, R) { return cy - R - 1; }
  function secondY(cy, R) { return cy + R + 1; }

  window.KG = { domains: DOMAINS, types: TYPES, nodes, links, themes };
})();
