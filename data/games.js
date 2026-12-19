window.ACADEMY_GAMES = {
  "predict": [
    {
      "title": {
        "hu": "`missing` háromértékű logika",
        "en": "Three-Valued `missing` Math",
        "zh": "`missing` 三值逻辑"
      },
      "prompt": {
        "hu": "Mit ad vissza ez a Julia kifejezés?",
        "en": "What does this Julia expression evaluate to?",
        "zh": "这段 Julia 表达式求值结果是什么？"
      },
      "code": "sum([-7.0, 0.0, missing])",
      "options": [
        "missing",
        "-7.0",
        "0.0"
      ],
      "answer": 0,
      "explain": {
        "hu": "`missing` továbbterjed az összegzésen — csak `sum(skipmissing(...))` hagyja ki!",
        "en": "`missing` propagates through `sum`; use `sum(skipmissing(...))` to exclude it!",
        "zh": "`missing` 会在 `sum` 中传播，必须使用 `sum(skipmissing(...))` 过滤！"
      }
    },
    {
      "title": {
        "hu": "`missing == missing` csapda",
        "en": "The `missing == missing` Trap",
        "zh": "`missing == missing` 陷阱"
      },
      "prompt": {
        "hu": "Mi lesz `a` és `b` értéke?",
        "en": "What are `a` and `b`?",
        "zh": "`a` 和 `b` 分别是什么？"
      },
      "code": "a = (missing == missing)\nb = isequal(missing, missing)",
      "options": [
        {
          "hu": "`a = missing`, `b = true`",
          "en": "`a = missing`, `b = true`",
          "zh": "`a = missing`，`b = true`"
        },
        {
          "hu": "`a = true`, `b = true`",
          "en": "`a = true`, `b = true`",
          "zh": "`a = true`，`b = true`"
        },
        {
          "hu": "`a = false`, `b = false`",
          "en": "`a = false`, `b = false`",
          "zh": "`a = false`，`b = false`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Háromértékű `==` eredménye `missing`; `isequal` mindig szigorú `Bool`!",
        "en": "Three-valued `==` gives `missing`; `isequal` always returns strict `Bool`!",
        "zh": "三值 `==` 返回 `missing`，`isequal` 始终返回严格布尔值！"
      }
    },
    {
      "title": {
        "hu": "0.0°C vs `missing` szűrés",
        "en": "`0.0°C` vs `missing` Filter",
        "zh": "`0.0°C` 对比 `missing` 过滤"
      },
      "prompt": {
        "hu": "Mit ad vissza a kifejezés?",
        "en": "What does this return?",
        "zh": "该表达式返回什么？"
      },
      "code": "maximum(skipmissing([0.0, -4.0, missing]))",
      "options": [
        "0.0",
        "-4.0",
        "missing"
      ],
      "answer": 0,
      "explain": {
        "hu": "`skipmissing` kizárja `missing`-et, és `0.0 > -4.0`!",
        "en": "`skipmissing` skips `missing` while `0.0 > -4.0` wins cleanly!",
        "zh": "`skipmissing` 排除 `missing`，`0.0 > -4.0` 胜出！"
      }
    },
    {
      "title": {
        "hu": "Dual szám deriváltja",
        "en": "Dual Number Derivative",
        "zh": "对偶数自动微分"
      },
      "prompt": {
        "hu": "Ha `f(x) = x * x`, mit ad `f(Dual(5.0, 1.0))`?",
        "en": "For `f(x) = x * x`, what is `f(Dual(5.0, 1.0))`?",
        "zh": "对于 `f(x) = x * x`，`f(Dual(5.0, 1.0))` 返回什么？"
      },
      "code": "f(Dual(5.0, 1.0))",
      "options": [
        "Dual(25.0, 10.0)",
        "Dual(25.0, 1.0)",
        "Dual(10.0, 25.0)"
      ],
      "answer": 0,
      "explain": {
        "hu": "`f(5) = 25.0` és `f'(5) = 2*5 = 10.0` egyetlen menetben!",
        "en": "`f(5) = 25.0` and `f'(5) = 2*5 = 10.0` in one pass!",
        "zh": "一次前向计算同时给出 `f(5)=25.0` 与 `f'(5)=10.0`！"
      }
    },
    {
      "title": {
        "hu": "`zero(T)` típusstabilitás",
        "en": "`zero(T)` Type Stability",
        "zh": "`zero(T)` 类型稳定"
      },
      "prompt": {
        "hu": "Mi a `typeof(zero(Float32))` eredménye?",
        "en": "What is `typeof(zero(Float32))`?",
        "zh": "`typeof(zero(Float32))` 的结果是什么？"
      },
      "code": "typeof(zero(Float32))",
      "options": [
        "Float32",
        "Int64",
        "Float64"
      ],
      "answer": 0,
      "explain": {
        "hu": "`zero(T)` mindig a kért `T` típus nulla elemét adja (`0.0f0`).",
        "en": "`zero(T)` always yields the additive identity of exact type `T` (`0.0f0`).",
        "zh": "`zero(T)` 始终返回精确类型 `T` 的零元（`0.0f0`）。"
      }
    }
  ],
  "builder": [
    {
      "title": {
        "hu": "Típusstabil `weather_report`",
        "en": "Type-Stable `weather_report`",
        "zh": "类型稳定的 `weather_report`"
      },
      "hint": {
        "hu": "Szűrés (`!ismissing`) -> üres-őrszem (`isempty && return missing`) -> `argmax`.",
        "en": "Filter `!ismissing` -> guard `isempty` -> `argmax`.",
        "zh": "先过滤 `!ismissing` -> 判空返回 `missing` -> 再 `argmax`。"
      },
      "correctLines": [
        "function warmest(xs::Vector{Station})",
        "    online = filter(s -> !ismissing(s.tempC), xs)",
        "    isempty(online) && return missing",
        "    return argmax(s -> Float64(s.tempC), online)",
        "end"
      ],
      "scrambledOrder": [
        0,
        2,
        1,
        4,
        3
      ]
    },
    {
      "title": {
        "hu": "Oszlopfolytonos mátrix-összegzés",
        "en": "Column-Major Matrix Sum",
        "zh": "列主序矩阵求和"
      },
      "hint": {
        "hu": "Előbb `s = zero(eltype(A))`, majd külső ciklus `j in axes(A, 2)`, belső ciklus `i in axes(A, 1)`!",
        "en": "`zero(eltype(A))`, outer `j in axes(A, 2)`, inner `i in axes(A, 1)`!",
        "zh": "先 `zero(eltype(A))`，外层列 `j`，内层行 `i`！"
      },
      "correctLines": [
        "s = zero(eltype(A))",
        "for j in axes(A, 2), i in axes(A, 1)",
        "    s += A[i, j]",
        "end"
      ],
      "scrambledOrder": [
        1,
        0,
        3,
        2
      ]
    },
    {
      "title": {
        "hu": "Helyes JIT bemelegített allokáció-audit",
        "en": "Warmed-Up Allocation Audit",
        "zh": "预热后零分配审计"
      },
      "hint": {
        "hu": "1. JIT warm-up hívás -> 2. `@inferred` -> 3. `@allocated` ellenőrzés.",
        "en": "1. Warm-up call -> 2. `@inferred` -> 3. `@allocated` check.",
        "zh": "先预热调用 -> 再 `@inferred` -> 最后 `@allocated` 断言。"
      },
      "correctLines": [
        "sum_sq(v)",
        "res = @inferred sum_sq(v)",
        "allocs = @allocated sum_sq(v)",
        "@test allocs == 0"
      ],
      "scrambledOrder": [
        2,
        0,
        3,
        1
      ]
    }
  ],
  "arena": [
    {
      "title": {
        "hu": "Dispatch Aréna #1: Absztrakt mezőtípus",
        "en": "Dispatch Arena #1: Abstract Struct Field",
        "zh": "分派竞技场 #1：抽象结构体字段"
      },
      "scenario": {
        "hu": "Miért lassú és sokat allokáló ez a struct?",
        "en": "Why is this struct slow and allocating on the heap?",
        "zh": "为什么这个结构体性能低且频繁堆分配？"
      },
      "code": "struct Reading\n    temp::Real\nend",
      "options": [
        {
          "hu": "`Real` absztrakt típus — cseréld parametrikus `struct Reading{T<:Real}; temp::T; end`-re!",
          "en": "`Real` is abstract — make it parametric `struct Reading{T<:Real}; temp::T; end`!",
          "zh": "`Real` 是抽象类型——改为参数化 `struct Reading{T<:Real}; temp::T; end`！"
        },
        {
          "hu": "Túl rövid a mezőnév",
          "en": "Field name is too short",
          "zh": "字段名太短"
        },
        {
          "hu": "Hiányzik a `mutable`",
          "en": "Missing `mutable`",
          "zh": "缺少 `mutable`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Konkrét vagy parametrikus mezőtípusok nélkül a Julia nem tudja elkerülni a heap boxingot.",
        "en": "Without concrete/parametric fields, Julia must box every value on the heap.",
        "zh": "没有具体或参数化字段类型，Julia 只能逐个堆装箱。"
      }
    },
    {
      "title": {
        "hu": "Dispatch Aréna #2: Globális nem-const változó",
        "en": "Dispatch Arena #2: Non-Const Global",
        "zh": "分派竞技场 #2：非 const 全局变量"
      },
      "scenario": {
        "hu": "Miért bukik el `@inferred` ezen a függvényen?",
        "en": "Why does `@inferred` fail on this function?",
        "zh": "为什么这个函数通不过 `@inferred`？"
      },
      "code": "scale = 1.8\nto_f(c) = scale * c + 32.0",
      "options": [
        {
          "hu": "A `scale` nem-`const` globális változó (típusa `Any`); írj `const SCALE = 1.8`-at vagy add át argumentumként!",
          "en": "`scale` is a non-`const` global (`Any`); declare `const SCALE = 1.8` or pass it as an argument!",
          "zh": "`scale` 是非 `const` 全局变量（推断为 `Any`）；改为 `const SCALE = 1.8` 或传参！"
        },
        {
          "hu": "A `32.0` hibás",
          "en": "`32.0` is invalid",
          "zh": "`32.0` 有误"
        },
        {
          "hu": "A szorzás lassú",
          "en": "Multiplication is slow",
          "zh": "乘法慢"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A nem-`const` globális változó a #1 Julia teljesítmény-csapda.",
        "en": "Untyped non-const globals are the #1 Julia performance pitfall.",
        "zh": "非 `const` 全局变量是 Julia 头号性能陷阱。"
      }
    },
    {
      "title": {
        "hu": "Dispatch Aréna #3: GPU `Float64` promóció",
        "en": "Dispatch Arena #3: GPU `Float64` Promotion",
        "zh": "分派竞技场 #3：GPU 浮点提升陷阱"
      },
      "scenario": {
        "hu": "Miért lassult le 16x-osára a `Float32` GPU tömb művelete?",
        "en": "Why did this `Float32` GPU array broadcast suddenly slow down 16x?",
        "zh": "为什么这段 `Float32` GPU 数组广播突然慢了 16 倍？"
      },
      "code": "y_gpu = @. 1.8 * x_gpu + 32.0",
      "options": [
        {
          "hu": "`1.8` és `32.0` `Float64` literálok — írj `1.8f0` és `32.0f0`-t, hogy `Float32` maradjon!",
          "en": "`1.8` and `32.0` are `Float64` literals — write `1.8f0` and `32.0f0` to stay `Float32`!",
          "zh": "`1.8` 与 `32.0` 是 `Float64`——应改写为 `1.8f0` 与 `32.0f0` 保持 `Float32`！"
        },
        {
          "hu": "Az `@.` nem működik GPU-n",
          "en": "`@.` doesn't work on GPU",
          "zh": "`@.` 不支持 GPU"
        },
        {
          "hu": "Túl kicsi a tömb",
          "en": "Array is too small",
          "zh": "数组太小"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `Float32` literálok (`f0`) elengedhetetlenek GPU és Metal munkaterheléseknél.",
        "en": "`Float32` `f0` literals prevent silent 64-bit promotion on GPUs.",
        "zh": "使用 `f0` 字面量避免在 GPU 上静默提升为 64 位。"
      }
    },
    {
      "title": {
        "hu": "Dispatch Aréna #4: `A[:, j]` felesleges másolás",
        "en": "Dispatch Arena #4: Unintended Slice Copy",
        "zh": "分派竞技场 #4：切片意外拷贝"
      },
      "scenario": {
        "hu": "Miért allokál ez a ciklus minden iterációban új vektort?",
        "en": "Why does this loop allocate a fresh vector on every column?",
        "zh": "为什么这个循环每列都在分配新向量？"
      },
      "code": "for j in axes(M, 2)\n    s += sum(M[:, j])\nend",
      "options": [
        {
          "hu": "`M[:, j]` másolatot készít — tegyél `@views` makrót a ciklus elé!",
          "en": "`M[:, j]` copies the column — prefix with `@views` for zero-allocation views!",
          "zh": "`M[:, j]` 会拷贝整列——在循环前加 `@views` 实现零分配视图！"
        },
        {
          "hu": "A `sum` hibás",
          "en": "`sum` is broken",
          "zh": "`sum` 有缺陷"
        },
        {
          "hu": "A `for` ciklus allokál",
          "en": "`for` loops allocate",
          "zh": "`for` 循环会分配"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "`@views` 0 bájt allokációval adja át a `SubArray`-t a `sum`-nak.",
        "en": "`@views` passes a zero-copy `SubArray` straight into `sum`.",
        "zh": "`@views` 直接向 `sum` 传入零拷贝 `SubArray`。"
      }
    }
  ],
  "agentRouter": [
    {
      "title": {
        "hu": "Ágens Router #1: Lassú hidegindítás",
        "en": "Agent Router #1: Slow CLI Cold Start",
        "zh": "智能体路由 #1：CLI 冷启动慢"
      },
      "scenario": {
        "hu": "Az MCP szerver 4 másodpercig indul minden konténer-indításkor. Mivel csökkented 20 ms-ra?",
        "en": "Your Julia MCP server takes 4s on cold start in K8s. What brings it down to ~20ms?",
        "zh": "Julia MCP 服务冷启动需 4 秒，用什么能压到 ~20ms？"
      },
      "options": [
        {
          "hu": "`PrecompileTools.@compile_workload` (és/vagy `PackageCompiler.create_app` sysimage)",
          "en": "`PrecompileTools.@compile_workload` (and/or `PackageCompiler.create_app` sysimage)",
          "zh": "`PrecompileTools.@compile_workload`（及/或 `PackageCompiler.create_app` 系统镜像）"
        },
        {
          "hu": "Kapcsold ki a típusokat",
          "en": "Remove all types",
          "zh": "去掉所有类型"
        },
        {
          "hu": "Írd át `sleep(10)`-re",
          "en": "Add `sleep(10)`",
          "zh": "加上 `sleep(10)`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A natív `pkgimage` / sysimage azonnal eltávolítja az LLVM bemelegítési időt.",
        "en": "Precompiled pkgimages/sysimages eliminate cold-start LLVM latency.",
        "zh": "预编译镜像彻底消除冷启动 LLVM 编译耗时。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #2: Nem reprodukálható szimuláció",
        "en": "Agent Router #2: Non-Reproducible Sim",
        "zh": "智能体路由 #2：仿真无法复现"
      },
      "scenario": {
        "hu": "A többszálú Monte-Carlo eval minden futásban más eredményt ad. Mi a megoldás?",
        "en": "A multi-threaded Monte Carlo eval produces different numbers every run. Best fix?",
        "zh": "多线程蒙特卡洛评测每次结果都不同，最佳方案是？"
      },
      "options": [
        {
          "hu": "Külön, determinisztikusan seedelt `Xoshiro(base_seed + task_id)` generátor minden taskhoz",
          "en": "Give each task its own deterministically seeded `Xoshiro(base_seed + task_id)` RNG",
          "zh": "为每个并发任务分配独立且确定性种子的 `Xoshiro(base_seed + task_id)`"
        },
        {
          "hu": "Kapcsold ki a teszteket",
          "en": "Disable tests",
          "zh": "关闭测试"
        },
        {
          "hu": "Futtasd egyszer",
          "en": "Run only once",
          "zh": "只跑一次"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Task-szintű RNG seedelés 100%-os bit-reprodukálhatóságot ad szál-ütemezéstől függetlenül!",
        "en": "Per-task seeded RNG guarantees bit-exact results regardless of thread scheduling!",
        "zh": "任务级独立种子保证结果不受线程调度顺序影响，100% 比特级可复现！"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #3: Hallucinált fizikai paraméter",
        "en": "Agent Router #3: Unphysical LLM Parameter",
        "zh": "智能体路由 #3：违背物理规律的参数"
      },
      "scenario": {
        "hu": "Az LLM `k_cooling = -10.0` értéket adott ki, amitől az ODE exponenciálisan felrobbant. Mit tegyél be?",
        "en": "An LLM proposed `k_cooling = -10.0`, causing the ODE solver to diverge. What guard stops it?",
        "zh": "LLM 输出 `k_cooling = -10.0` 导致 ODE 发散，应加什么守卫？"
      },
      "options": [
        {
          "hu": "Fizikai invariáns-validátor (`k > 0 && isfinite(k)`) + lépéskorlát az ODE megoldón (`maxiters`)",
          "en": "Physical domain validator (`k > 0 && isfinite(k)`) plus solver step cap (`maxiters`)",
          "zh": "物理域不变量校验（`k > 0 && isfinite(k)`）加求解器最大迭代上限（`maxiters`）"
        },
        {
          "hu": "Fogadd el vakon",
          "en": "Accept blindly",
          "zh": "盲目接受"
        },
        {
          "hu": "Töröld a negatív előjelet minden hőmérsékletről",
          "en": "Strip minus signs from temperatures too",
          "zh": "把温度负号也删掉"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A hőmérséklet lehet negatív (`-7°C`), a hűlési együttható `k` viszont kizárólag pozitív!",
        "en": "Temperatures can be negative (`-7°C`), whereas cooling rate `k` must be strictly positive!",
        "zh": "温度可为负（`-7°C`），但冷却系数 `k` 必须严格为正！"
      }
    }
  ],
  "mcpLab": [
    {
      "title": {
        "hu": "MCP Lab #1: Pufferelt `stdout`",
        "en": "MCP Lab #1: Buffered `stdout` Stall",
        "zh": "MCP 实验 #1：`stdout` 缓冲卡死"
      },
      "question": {
        "hu": "Az MCP kliens elküldte a kérést a Julia szervernek, de a válasz sosem érkezik meg. Mi maradt le?",
        "en": "The MCP client sent a request to your Julia stdio server and hangs forever. What's missing?",
        "zh": "MCP 客户端向 Julia stdio 服务器发请求后一直挂起，漏了什么？"
      },
      "code": "println(stdout, json_response)\n# ???",
      "options": [
        {
          "hu": "`flush(stdout)` a `println` után!",
          "en": "`flush(stdout)` immediately after `println`!",
          "zh": "在 `println` 后立即调用 `flush(stdout)`！"
        },
        {
          "hu": "`sleep(60)`",
          "en": "`sleep(60)`",
          "zh": "`sleep(60)`"
        },
        {
          "hu": "`exit(1)`",
          "en": "`exit(1)`",
          "zh": "`exit(1)`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Pipe-oknál a `stdout` blokk-pufferelt, ezért a `flush(stdout)` kötelező.",
        "en": "Pipes are block-buffered; `flush(stdout)` delivers the JSON-RPC frame immediately.",
        "zh": "管道默认块缓冲，`flush(stdout)` 才能立即送出 JSON-RPC 帧。"
      }
    },
    {
      "title": {
        "hu": "MCP Lab #2: `eval` tilalom",
        "en": "MCP Lab #2: Banning Host `eval`",
        "zh": "MCP 实验 #2：禁止宿主 `eval`"
      },
      "question": {
        "hu": "Hogyan fogadj biztonságosan tudományos parancsokat egy Julia MCP szerverben?",
        "en": "How should a Julia MCP server dispatch incoming scientific tool calls safely?",
        "zh": "Julia MCP 服务器应如何安全分发传入的科学工具调用？"
      },
      "code": "# Incoming tool: \"weather_report\"",
      "options": [
        {
          "hu": "Szigorú allowlist diszpécser (`Val(:weather_report)`), vagy izolált `--network=none` sandbox konténer",
          "en": "Strict allowlist dispatch (`Val(:weather_report)`), or an isolated `--network=none` sandbox container",
          "zh": "严格白名单分派（`Val(:weather_report)`），或隔离的 `--network=none` 沙箱容器"
        },
        {
          "hu": "`eval(Meta.parse(req.code))` a fő folyamatban",
          "en": "`eval(Meta.parse(req.code))` in the host process",
          "zh": "在宿主进程直接 `eval(Meta.parse(req.code))`"
        },
        {
          "hu": "`run(`sh -c $(req.cmd)`)`",
          "en": "`run(`sh -c $(req.cmd)`)`",
          "zh": "`run(`sh -c $(req.cmd)`)`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Allowlist dispatch 100%-ban kizárja az önkényes kódfuttatást.",
        "en": "Allowlist dispatch eliminates arbitrary code execution completely.",
        "zh": "白名单分派彻底杜绝任意代码执行。"
      }
    },
    {
      "title": {
        "hu": "MCP Lab #3: JSON `null` <-> `missing`",
        "en": "MCP Lab #3: JSON `null` <-> `missing`",
        "zh": "MCP 实验 #3：JSON `null` 与 `missing` 转换"
      },
      "question": {
        "hu": "Hogyan adja vissza a Julia MCP eszköz az offline `Lake` állomást JSON-RPC-ben?",
        "en": "How should the Julia MCP tool encode an offline `Lake` (`missing`) reading in JSON-RPC?",
        "zh": "Julia MCP 工具在 JSON-RPC 中应如何编码离线站 `Lake`（`missing`）？"
      },
      "code": "Station(\"Lake\", missing)",
      "options": [
        {
          "hu": "`{\"name\":\"Lake\",\"tempC\":null}`",
          "en": "`{\"name\":\"Lake\",\"tempC\":null}`",
          "zh": "`{\"name\":\"Lake\",\"tempC\":null}`"
        },
        {
          "hu": "`{\"name\":\"Lake\",\"tempC\":0}`",
          "en": "`{\"name\":\"Lake\",\"tempC\":0}`",
          "zh": "`{\"name\":\"Lake\",\"tempC\":0}`"
        },
        {
          "hu": "`{\"name\":\"Lake\",\"tempC\":-999}`",
          "en": "`{\"name\":\"Lake\",\"tempC\":-999}`",
          "zh": "`{\"name\":\"Lake\",\"tempC\":-999}`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `null` 1:1-ben megőrzi a Julia `missing` szemantikát más nyelvek felé.",
        "en": "JSON `null` preserves Julia `missing` semantics cleanly across languages.",
        "zh": "JSON `null` 跨语言 1:1 保留 Julia `missing` 语义。"
      }
    }
  ]
};
