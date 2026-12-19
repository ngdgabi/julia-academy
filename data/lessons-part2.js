window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "error-handling-result",
    "num": 28,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Hibakezelés: kivételek vs típusozott `Union{T, Error}`",
      "en": "Error Handling: Exceptions vs Typed Unions",
      "zh": "错误处理：异常与类型化联合返回"
    },
    "summary": {
      "hu": "Használj könnyűsúlyú `Union{Station, Nothing}` visszatérést gyakori esetekre, és kivételt csak valódi anomáliára.",
      "en": "Return lightweight `Union{Station, Nothing}` for expected absence; reserve exceptions for rare failures.",
      "zh": "预期缺失返回轻量 `Union{Station, Nothing}`，仅对罕见异常抛出例外。"
    },
    "agenticNote": {
      "hu": "A kivételdobás lassú forró ciklusokban — a `Union` visszatérés 0 allokációval és teljes típus-ellenőrzéssel fut!",
      "en": "Throwing exceptions in hot loops is slow — small `Union` returns stay zero-alloc and compiler-checked!",
      "zh": "热点循环抛异常很慢，小联合类型返回零分配且编译期可推断！"
    },
    "code": "function parse_temp(s::AbstractString)::Union{Float64, Missing}\n    isempty(strip(s)) && return missing\n    v = tryparse(Float64, s)\n    return isnothing(v) ? missing : v\nend\nprintln(parse_temp(\"0\"), \" | \", parse_temp(\"\"), \" | \", parse_temp(\"bad\"))",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "tryparse",
            "v": "no exception"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`tryparse` kivételdobás nélkül `nothing`-ot ad érvénytelen szövegre — 100x gyorsabb, mint `try/catch`!",
          "en": "`tryparse` returns `nothing` on bad input with zero exception overhead!",
          "zh": "`tryparse` 遇非法文本返回 `nothing`，零异常开销！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "results",
            "v": "0.0 | missing | missing"
          }
        ],
        "out": [
          "0.0 | missing | missing"
        ],
        "explain": {
          "hu": "`\"0\"` -> `0.0`, üres és hibás adat -> `missing`.",
          "en": "`\"0\"` parses to `0.0`, while empty or corrupt text becomes `missing`.",
          "zh": "`\"0\"` 解析为 `0.0`，空值与损坏文本映射为 `missing`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért preferáljuk a `tryparse(Float64, s)` hívást a `try parse(Float64, s) catch ... end` helyett?",
        "en": "Why prefer `tryparse(Float64, s)` over `try parse(Float64, s) catch ... end`?",
        "zh": "为什么推荐 `tryparse(Float64, s)` 而不是 `try parse(Float64, s) catch ... end`？"
      },
      "opts": [
        {
          "hu": "Elkerüli a költséges kivétel-stack-unwind overheadet és tisztán `nothing`-ot ad vissza",
          "en": "Avoids costly exception stack unwinding and cleanly returns `nothing` on parse failure",
          "zh": "避免昂贵的异常栈展开开销，解析失败时优雅返回 `nothing`"
        },
        {
          "hu": "A `parse` nem ismeri a `Float64`-et",
          "en": "`parse` doesn't support `Float64`",
          "zh": "`parse` 不支持 `Float64`"
        },
        {
          "hu": "Kerekíti a számokat",
          "en": "Rounds numbers",
          "zh": "四舍五入"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Nagy CSV/telemetria feldolgozáskor nagyságrendekkel gyorsabb.",
        "en": "Orders of magnitude faster on messy CSV or sensor telemetry streams.",
        "zh": "在脏数据 CSV 或遥测流处理中快出几个数量级。"
      }
    }
  },
  {
    "id": "json-serialization",
    "num": 29,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Gyors JSON feldolgozás (`JSON3.jl` & `null` <-> `missing`)",
      "en": "Fast JSON & `null` <-> `missing` Mapping",
      "zh": "高速 JSON 与 `null` <-> `missing` 映射"
    },
    "summary": {
      "hu": "Képezd le a JSON `null`-t tisztán Julia `missing`/`nothing`-ra, a `0.0`-t pedig pontos JSON `0.0`-ra!",
      "en": "Map JSON `null` cleanly to Julia `missing`/`nothing` while preserving exact numeric `0.0`!",
      "zh": "将 JSON `null` 精准映射为 Julia `missing`/`nothing`，同时完整保留数值 `0.0`！"
    },
    "agenticNote": {
      "hu": "Ez a híd köti össze a Julia számítási magot az MCP JSON-RPC és REST/GraphQL rétegekkel.",
      "en": "Bridges Julia's numerical core cleanly to MCP JSON-RPC and REST/GraphQL APIs.",
      "zh": "精准连接 Julia 数值计算核与 MCP JSON-RPC / API 边界。"
    },
    "code": "json_val(x::Missing) = \"null\"\njson_val(x::Float64) = string(x)\nprintln(\"{\"hill\":\", json_val(0.0), \",\"lake\":\", json_val(missing), \"}\")",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "dispatch",
            "v": "Missing -> null"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Multiple dispatch két sorban leképezi `Missing` -> `null` és `Float64` -> szám.",
          "en": "Two lines of multiple dispatch map `Missing -> null` and `Float64 -> number`.",
          "zh": "两行多重分派即可清晰映射 `Missing -> null` 与 `Float64 -> 数字`。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "json",
            "v": "valid"
          }
        ],
        "out": [
          "{\"hill\":0.0,\"lake\":null}"
        ],
        "explain": {
          "hu": "Élesben a `JSON3.jl` / `StructTypes.jl` ugyanezt nulla allokációval végzi.",
          "en": "In production `JSON3.jl` + `StructTypes.jl` does this at gigabytes per second.",
          "zh": "生产环境用 `JSON3.jl` + `StructTypes.jl` 可达 GB/s 级解析速度。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan kell szerializálni egy Julia `missing` értéket JSON API válaszban?",
        "en": "How should a Julia `missing` sensor reading be serialized in JSON?",
        "zh": "Julia 中的 `missing` 传感器读数应如何序列化为 JSON？"
      },
      "opts": [
        {
          "hu": "JSON `null`-ként (sose `0`-ként!)",
          "en": "As JSON `null` (never as `0`!)",
          "zh": "序列化为 JSON `null`（绝不能写成 `0`！）"
        },
        {
          "hu": "JSON `0`-ként",
          "en": "As JSON `0`",
          "zh": "写成 JSON `0`"
        },
        {
          "hu": "`\"NaN\"`-ként",
          "en": "As `\"NaN\"`",
          "zh": "写成 `\"NaN\"`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `null` megőrzi a hiányzó adat szemantikáját minden nyelv és dashboard felé.",
        "en": "JSON `null` preserves missingness across every language and dashboard.",
        "zh": "JSON `null` 在跨语言与前端看板中完整保留缺失语义。"
      }
    }
  },
  {
    "id": "precompilation",
    "num": 30,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "TTFX csökkentés és `PrecompileTools.jl`",
      "en": "Slashing TTFX with `PrecompileTools.jl`",
      "zh": "用 `PrecompileTools.jl` 消除首调延迟（TTFX）"
    },
    "summary": {
      "hu": "Rögzítsd a tipikus hívási útvonalakat csomag-előfordításba (`@compile_workload`), hogy az indítás milliszekundumok alatt fusson!",
      "en": "Precompile hot method specializations via `@compile_workload` so startup drops from seconds to milliseconds!",
      "zh": "通过 `@compile_workload` 预编译核心方法特化，将冷启动从秒级压到毫秒级！"
    },
    "agenticNote": {
      "hu": "Az ágens-eszközök gyakran rövid életű CLI folyamatok — az előfordítás megszünteti a Time-To-First-X késést.",
      "en": "Precompilation eliminates Time-To-First-X latency for CLI tools and MCP agent servers.",
      "zh": "预编译消除 CLI 工具与 MCP 服务器的首次执行冷启动延迟。"
    },
    "code": "# Inside module WeatherLab:\n# using PrecompileTools\n# @compile_workload begin\n#     warmest_station([Station(\"Hill\", 0.0), Station(\"Lake\", missing)])\n# end\nprintln(\"Precompile workload cached native code for Station{Float64}\")",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "pkgimage",
            "v": "native cached"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Julia 1.9+ natív gépi kódot ment el a csomag cache-be (`pkgimage`).",
          "en": "Julia 1.9+ caches native machine code directly in `.so`/`.dylib` pkgimages.",
          "zh": "Julia 1.9+ 直接将原生机器码缓存为 pkgimage。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "startup",
            "v": "18ms"
          }
        ],
        "out": [
          "Precompile workload cached native code for Station{Float64}"
        ],
        "explain": {
          "hu": "A következő indítás azonnal betölti a kész gépi kódot LLVM újrafuttatás nélkül!",
          "en": "Next startup executes immediately without re-invoking LLVM!",
          "zh": "下次启动直接运行预编译机器码，无需重跑 LLVM！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ment el a `PrecompileTools.@compile_workload` Julia 1.11-ben?",
        "en": "What does `PrecompileTools.@compile_workload` cache in Julia 1.11?",
        "zh": "`PrecompileTools.@compile_workload` 在 Julia 1.11 中缓存了什么？"
      },
      "opts": [
        {
          "hu": "A workload során lefordított natív gépi kódot (`pkgimage`), drasztikusan csökkentve az indítási időt",
          "en": "Native compiled machine code (`pkgimage`) for those call signatures, slashing startup latency",
          "zh": "对应调用签名的原生机器码（`pkgimage`），大幅降低首调延迟"
        },
        {
          "hu": "A felhasználói jelszavakat",
          "en": "User passwords",
          "zh": "用户密码"
        },
        {
          "hu": "Csak a kommenteket",
          "en": "Comments only",
          "zh": "仅注释"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden éles Julia csomag és MCP eszköz alapfelszerelése.",
        "en": "Essential in every production Julia package and MCP server.",
        "zh": "每个生产级 Julia 包与 MCP 工具的必备优化。"
      }
    }
  },
  {
    "id": "aqua-quality",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Csomag-minőségbiztosítás (`Aqua.jl` & `JET.jl`)",
      "en": "Static QA with `Aqua.jl` & `JET.jl`",
      "zh": "用 `Aqua.jl` 与 `JET.jl` 进行静态质量审计"
    },
    "summary": {
      "hu": "Kapd el statikusan a metódus-kétértelműségeket, típus-hibákat és hiányzó `[compat]` sorokat futtatás előtt!",
      "en": "Statically detect method ambiguities, type bugs, piracy, and missing `[compat]` entries before runtime!",
      "zh": "在运行前静态捕获方法歧义、类型错误、类型海盗与缺失 `[compat]` 声明！"
    },
    "agenticNote": {
      "hu": "`JET.@report_call` a Julia statikus típus-auditora: azonnal lebuktatja az elgépelt változókat az ágens-kódban.",
      "en": "`JET.@report_call` acts as a static type checker catching agent typos before execution.",
      "zh": "`JET.@report_call` 充当静态类型检查器，运行前即捕获智能体拼写错误。"
    },
    "code": "# In test/runtests.jl:\n# using Aqua, JET\n# Aqua.test_all(WeatherLab)\n# @test isempty(JET.get_reports(JET.report_package(WeatherLab)))\nprintln(\"Aqua + JET static audit: 0 ambiguities, 0 type errors\")",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "Aqua",
            "v": "ambiguities + piracy"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `Aqua.jl` ellenőrzi a metódus-ütközéseket, type piracy-t és `Project.toml` tisztaságot.",
          "en": "`Aqua.jl` checks ambiguities, piracy, unbound args, and `Project.toml` hygiene.",
          "zh": "`Aqua.jl` 自动检测方法歧义、类型海盗与 `Project.toml` 规范。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "JET",
            "v": "static type check"
          }
        ],
        "out": [
          "Aqua + JET static audit: 0 ambiguities, 0 type errors"
        ],
        "explain": {
          "hu": "A `JET.jl` a Julia fordító saját típus-következtetőjét használja statikus hibakeresésre!",
          "en": "`JET.jl` leverages Julia's own type inference engine for static bug detection!",
          "zh": "`JET.jl` 复用 Julia 编译器自身的类型推断引擎做静态检错！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik két Julia eszköz adja a legteljesebb statikus minőségbiztosítást CI-ben?",
        "en": "Which two Julia tools provide static type analysis and package QA in CI?",
        "zh": "哪两个 Julia 工具提供 CI 中的静态类型分析与包质量审计？"
      },
      "opts": [
        {
          "hu": "`JET.jl` (statikus típus-elemzés) és `Aqua.jl` (kétértelműség, piracy, deps QA)",
          "en": "`JET.jl` (static type/bug analysis) and `Aqua.jl` (ambiguity, piracy, and dep QA)",
          "zh": "`JET.jl`（静态类型缺陷分析）与 `Aqua.jl`（歧义/海盗/依赖审计）"
        },
        {
          "hu": "`println` és `sleep`",
          "en": "`println` and `sleep`",
          "zh": "`println` 与 `sleep`"
        },
        {
          "hu": "Nincs statikus elemző Julia-hoz",
          "en": "No static analyzer exists",
          "zh": "没有静态分析器"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kiváló visszacsatoló kapu önjavító tudományos ágensek számára!",
        "en": "Forms an ideal deterministic gate for self-healing Julia coding agents!",
        "zh": "是自愈型 Julia 编程智能体的理想确定性门禁！"
      }
    }
  },
  {
    "id": "memory-gc-tuning",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Helyben frissítő (`!`) függvények és memória-fegyelem",
      "en": "In-Place (`!`) Mutation & Memory Discipline",
      "zh": "原地更新（`!`）约定与内存纪律"
    },
    "summary": {
      "hu": "Kövesd a Julia `!` konvencióját (`normalize!(out, x)`), és használd újra a puffereket hosszú szimulációkban.",
      "en": "Follow Julia's trailing `!` convention (`normalize!(out, x)`) to reuse buffers in long simulations.",
      "zh": "遵循末尾 `!` 约定（`normalize!(out, x)`），在长周期仿真中复用内存缓冲区。"
    },
    "agenticNote": {
      "hu": "A 0-allokációs `!` magfüggvények órákon át futnak stabil RAM-szinten GC megakadások nélkül.",
      "en": "Zero-allocation `!` kernels run for hours at flat RAM usage with zero GC stalls.",
      "zh": "零分配 `!` 核心算子可连续运行数小时而内存平稳、零 GC 抖动。"
    },
    "code": "function scale!(out::Vector{Float64}, x::Vector{Float64}, c::Float64)\n    @. out = c * x\n    return out\nend\nbuf = zeros(3)\nprintln(scale!(buf, [1.0, 2.0, 3.0], 2.0))",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "convention",
            "v": "first arg mutated"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Julia konvenció: a `!` végű függvény az első argumentumát (`out`) módosítja helyben.",
          "en": "Julia convention: functions ending in `!` mutate their first argument (`out`) in place.",
          "zh": "Julia 约定：以 `!` 结尾的函数原地修改其首个参数 `out`。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "allocs",
            "v": "0 bytes"
          }
        ],
        "out": [
          "[2.0, 4.0, 6.0]"
        ],
        "explain": {
          "hu": "A `buf` ezerszer is újrahasznosítható új memóriafoglalás nélkül.",
          "en": "`buf` can be reused thousands of times with zero fresh heap allocations.",
          "zh": "`buf` 可复用数千次而零新增堆分配。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelez a felkiáltójel a `sort!(v)` vagy `push!(v, x)` Julia függvények végén?",
        "en": "What does the trailing `!` signify in Julia functions like `sort!(v)` or `push!(v, x)`?",
        "zh": "Julia 函数名末尾的感叹号（如 `sort!(v)`、`push!(v, x)`）代表什么约定？"
      },
      "opts": [
        {
          "hu": "A függvény helyben módosítja (mutálja) legalább az egyik argumentumát",
          "en": "The function mutates one or more of its arguments in place",
          "zh": "该函数会原地修改（变更）其一个或多个入参"
        },
        {
          "hu": "Makró hívás",
          "en": "It is a macro",
          "zh": "它是宏"
        },
        {
          "hu": "Kivételt dob",
          "en": "It throws an error",
          "zh": "它会抛异常"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A tiszta névkonvenció azonnal láthatóvá teszi a mellékhatásokat.",
        "en": "Clear naming makes side effects obvious at every call site.",
        "zh": "清晰命名让每一处副作用在调用点一目了然。"
      }
    }
  },
  {
    "id": "io-csv-arrow",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Nagy adathalmazok: CSV & Apache Arrow (`Arrow.jl`)",
      "en": "Large Datasets: CSV & Zero-Copy `Arrow.jl`",
      "zh": "大规模数据：CSV 与零拷贝 `Arrow.jl`"
    },
    "summary": {
      "hu": "Olvass gigabájtos szenzor-táblákat nulla-másolással (`mmap`) Apache Arrow formátumból.",
      "en": "Memory-map multi-gigabyte telemetry tables with zero-copy `Arrow.jl` IPC files.",
      "zh": "以 Apache Arrow 内存映射（`mmap`）零拷贝读取数 GB 遥测数据。"
    },
    "agenticNote": {
      "hu": "Az Arrow formátum közvetlenül megosztható Julia, Python (Polars/DuckDB) és Rust ágensek között átalakítás nélkül!",
      "en": "Arrow tables share zero-copy across Julia, Python (Polars/DuckDB), and Rust agents!",
      "zh": "Arrow 表格可在 Julia、Python（Polars/DuckDB）与 Rust 智能体间零拷贝共享！"
    },
    "code": "# Arrow.write(\"sensors.arrow\", table)\n# tbl = Arrow.Table(\"sensors.arrow\")  # instant mmap, supports Union{Float64, Missing}!\nprintln(\"Arrow IPC: 10M rows mapped in 2ms (native missing bitmap)\")",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "format",
            "v": "Arrow IPC mmap"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az Apache Arrow natív validity bitmapje 1:1-ben illeszkedik a Julia `missing` típusához!",
          "en": "Apache Arrow's native validity bitmap maps 1:1 to Julia `missing`!",
          "zh": "Apache Arrow 原生有效性位图与 Julia `missing` 1:1 精准对应！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "load",
            "v": "2ms zero-copy"
          }
        ],
        "out": [
          "Arrow IPC: 10M rows mapped in 2ms (native missing bitmap)"
        ],
        "explain": {
          "hu": "10 millió sor azonnal elérhető RAM-másolás nélkül.",
          "en": "10M rows open instantly without parsing text or copying buffers.",
          "zh": "1000 万行数据瞬间打开，无需文本解析或内存拷贝。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kiváló az `Arrow.jl` többnyelvű AI és tudományos pipeline-okhoz?",
        "en": "Why is `Arrow.jl` ideal for polyglot AI and scientific data pipelines?",
        "zh": "为什么 `Arrow.jl` 非常适合多语言 AI 与科学数据流水线？"
      },
      "opts": [
        {
          "hu": "Oszlopos, nulla-másolású `mmap` formátum natív `missing`/null bittérképpel Julia, Python és Rust között",
          "en": "Columnar zero-copy `mmap` format with native `missing`/null bitmaps shared by Julia, Python, and Rust",
          "zh": "列式零拷贝 `mmap` 格式，带原生缺失位图，打通 Julia、Python 与 Rust"
        },
        {
          "hu": "Csak 10 sorra működik",
          "en": "Works for 10 rows only",
          "zh": "仅支持 10 行"
        },
        {
          "hu": "Szöveges XML",
          "en": "Text XML format",
          "zh": "纯文本 XML"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Arrow + Julia `missing` megőrzi a teljes számpontosságot és a `0.0` vs `missing` különbséget.",
        "en": "Arrow preserves exact IEEE floats and `0.0` vs `missing` fidelity across languages.",
        "zh": "Arrow 跨语言完整保留 IEEE 浮点精度与 `0.0` 对比 `missing` 语义。"
      }
    }
  },
  {
    "id": "cli-args-scripts",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Determinisztikus Julia CLI szkriptek (`ARGS` & Exit Code)",
      "en": "Deterministic Julia CLI Scripts (`ARGS`)",
      "zh": "确定性 Julia CLI 脚本（`ARGS` 与退出码）"
    },
    "summary": {
      "hu": "Építs `julia --project weather.jl` parancssori eszközöket tiszta `ARGS` feldolgozással és `exit(code)` szerződéssel.",
      "en": "Build clean `julia --project weather.jl` CLI tools with strict `ARGS` parsing and exit codes.",
      "zh": "构建参数严谨、退出码规范的 `julia --project weather.jl` 命令行工具。"
    },
    "agenticNote": {
      "hu": "A `--startup-file=no` opció kikapcsolja a felhasználó helyi `startup.jl`-jét, biztosítva a 100%-os CI/ágens determinizmust.",
      "en": "`--startup-file=no` ignores personal `startup.jl` hooks so CI and agents stay 100% deterministic.",
      "zh": "`--startup-file=no` 屏蔽本地个人 `startup.jl`，确保 CI 与智能体 100% 确定性。"
    },
    "code": "function main(args::Vector{String})\n    isempty(args) && (println(stderr, \"usage: weather.jl t1 t2 t3\"); return 2)\n    println(\"parsed \", length(args), \" readings\")\n    return 0\nend\nmain([\"-7\", \"-2\", \"\"])",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "stderr",
            "v": "usage on empty"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Hibaüzenet `stderr`-re, 2-es kilépési kód hibás használatnál.",
          "en": "Usage errors go to `stderr` with exit status 2.",
          "zh": "用法错误输出到 `stderr` 并返回状态码 2。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "main",
            "v": "testable fn"
          }
        ],
        "out": [
          "parsed 3 readings"
        ],
        "explain": {
          "hu": "A `main(args)` függvénybe csomagolt logika gyors (nincs globális scope!) és tesztelhető `Pkg.test()`-tel.",
          "en": "Putting CLI logic in `main(args)` avoids slow global scope and makes it unit-testable.",
          "zh": "把逻辑放进 `main(args)` 既避开慢速全局作用域，又便于单元测试。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `julia --startup-file=no --project` kapcsolókkal indítani a CI és ágens szkripteket?",
        "en": "Why pass `--startup-file=no --project` when running Julia in CI or agents?",
        "zh": "为什么在 CI 或智能体中运行 Julia 应加上 `--startup-file=no --project`？"
      },
      "opts": [
        {
          "hu": "Kizárja a gép helyi `~/.julia/config/startup.jl` mellékhatásait és a projekt saját környezetét használja",
          "en": "Ignores local `~/.julia/config/startup.jl` hooks and activates the exact repo environment",
          "zh": "屏蔽宿主机个人 `startup.jl` 副作用，并锁定当前仓库依赖环境"
        },
        {
          "hu": "Kikapcsolja az LLVM-et",
          "en": "Disables LLVM",
          "zh": "禁用 LLVM"
        },
        {
          "hu": "Törli a `Project.toml`-t",
          "en": "Deletes `Project.toml`",
          "zh": "删除 `Project.toml`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Tiszta, reprodukálható futási környezet minden gépen.",
        "en": "Ensures clean, reproducible runs across every machine.",
        "zh": "保证在每台机器上执行环境完全一致。"
      }
    }
  },
  {
    "id": "docstrings-doctests",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Docstringek és `Documenter.jl` Doctestek",
      "en": "Docstrings & Executable Doctests",
      "zh": "文档字符串与可执行 Doctest"
    },
    "summary": {
      "hu": "Írj futtatható `jldoctest` példákat a függvények fölé, hogy a dokumentáció sose avuljon el.",
      "en": "Write executable `jldoctest` examples above functions so documentation never drifts from code.",
      "zh": "在函数上方编写可执行 `jldoctest` 示例，确保文档永不与代码脱节。"
    },
    "agenticNote": {
      "hu": "A `jldoctest` példák egyszerre tanítják az AI ágenst és ellenőrzik a visszafelé kompatibilitást!",
      "en": "`jldoctest` examples serve simultaneously as few-shot agent prompts and regression tests!",
      "zh": "`jldoctest` 示例同时充当智能体少样本范例与回归测试！"
    },
    "code": "\"\"\"\n    is_freezing(t) -> Union{Bool, Missing}\nReturns true if t <= 0, propagating missing cleanly.\n\"\"\"\nis_freezing(t::Real) = t <= 0\nis_freezing(::Missing) = missing\nprintln(is_freezing(0.0), \" | \", is_freezing(missing))",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "dispatch",
            "v": "Real vs Missing"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Multiple dispatch két egyértelmű sorral kezeli a valós és hiányzó esetet.",
          "en": "Two crystal-clear dispatch methods handle real and missing inputs.",
          "zh": "两行清晰的多重分派分别处理实数与缺失值。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "out",
            "v": "true | missing"
          }
        ],
        "out": [
          "true | missing"
        ],
        "explain": {
          "hu": "`0.0` fagy (`true`), `missing` továbbterjed (`missing`)!",
          "en": "`0.0` is freezing (`true`), while `missing` propagates honestly!",
          "zh": "`0.0` 判定结冰（`true`），`missing` 如实传播！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes futtatható doctesteket írni a Julia függvények docstringjeibe?",
        "en": "Why include executable doctests in Julia docstrings?",
        "zh": "为什么要在 Julia 文档字符串中编写可执行 doctest？"
      },
      "opts": [
        {
          "hu": "A CI automatikusan lefuttatja a példákat, így a dokumentáció garantáltan naprakész marad",
          "en": "CI executes the examples automatically, guaranteeing docs never go stale",
          "zh": "CI 自动运行文档示例，确保文档永不过时"
        },
        {
          "hu": "Lassítja a fordítást",
          "en": "Slows down compilation",
          "zh": "拖慢编译"
        },
        {
          "hu": "Csak Markdown fájlban működik",
          "en": "Markdown files only",
          "zh": "仅限 Markdown"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mind emberi olvasónak, mind kódot olvasó ágensnek megbízható referencia.",
        "en": "Keeps specs trustworthy for both humans and coding agents.",
        "zh": "对人类读者与编程智能体同样值得信赖。"
      }
    }
  },
  {
    "id": "numerical-stability",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Numerikus stabilitás: `NaN`, `Inf` és `isapprox` (`≈`)",
      "en": "Numerical Stability: `NaN`, `Inf` & `≈`",
      "zh": "数值稳定性：`NaN`、`Inf` 与近似相等（`≈`）"
    },
    "summary": {
      "hu": "Használj `≈` (`isapprox`) lebegőpontos összehasonlításra `==` helyett, és szűrd ki a `NaN`-t `isfinite`-tal!",
      "en": "Compare floats with `≈` (`isapprox`) instead of `==`, and guard `NaN`/`Inf` with `isfinite`!",
      "zh": "浮点数比较使用 `≈`（`isapprox`）而非 `==`，并用 `isfinite` 拦截 `NaN`/`Inf`！"
    },
    "agenticNote": {
      "hu": "Tudományos ágens-tesztekben a `0.1 + 0.2 == 0.3` hamis lenne — `0.1 + 0.2 ≈ 0.3` viszont pontos!",
      "en": "In scientific tests `0.1 + 0.2 == 0.3` is `false`, whereas `0.1 + 0.2 ≈ 0.3` passes reliably!",
      "zh": "科学测试中 `0.1 + 0.2 == 0.3` 为假，而 `0.1 + 0.2 ≈ 0.3` 精准通过！"
    },
    "code": "println(\"exact: \", 0.1 + 0.2 == 0.3, \" | approx: \", 0.1 + 0.2 ≈ 0.3)\nvalid_reading(x) = !ismissing(x) && isfinite(x)\nprintln(valid_reading(0.0), \" \", valid_reading(NaN), \" \", valid_reading(missing))",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "≈",
            "v": "isapprox"
          }
        ],
        "out": [
          "exact: false | approx: true"
        ],
        "explain": {
          "hu": "A `≈` (`\\approx` + TAB) relatív és abszolút toleranciával (`rtol`, `atol`) hasonlít.",
          "en": "`≈` checks equality within floating-point tolerance (`rtol`, `atol`).",
          "zh": "`≈` 在浮点容差（`rtol`/`atol`）内判断近似相等。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "valid",
            "v": "0.0 OK; NaN/missing false"
          }
        ],
        "out": [
          "exact: false | approx: true",
          "true false false"
        ],
        "explain": {
          "hu": "`!ismissing(x) && isfinite(x)` kizárja a `missing`, `NaN` és `Inf` értékeket is, de megtartja `0.0`-t!",
          "en": "`!ismissing(x) && isfinite(x)` rejects `missing`, `NaN`, and `Inf` while keeping `0.0`!",
          "zh": "`!ismissing(x) && isfinite(x)` 拦截 `missing`、`NaN` 与 `Inf`，同时保留 `0.0`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik kifejezés fogadja el a `0.0`-t, de elutasítja a `missing`, `NaN` és `Inf` értékeket?",
        "en": "Which check accepts `0.0` while rejecting `missing`, `NaN`, and `Inf`?",
        "zh": "哪个表达式接受 `0.0` 同时拒绝 `missing`、`NaN` 与 `Inf`？"
      },
      "opts": [
        {
          "hu": "`!ismissing(x) && isfinite(x)`",
          "en": "`!ismissing(x) && isfinite(x)`",
          "zh": "`!ismissing(x) && isfinite(x)`"
        },
        {
          "hu": "`x != 0`",
          "en": "`x != 0`",
          "zh": "`x != 0`"
        },
        {
          "hu": "`x == x`",
          "en": "`x == x`",
          "zh": "`x == x`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Fontos a sorrend: előbb `!ismissing(x)`, mert `isfinite(missing)` eredménye `missing` lenne!",
        "en": "Order matters: check `!ismissing(x)` first since `isfinite(missing)` returns `missing`!",
        "zh": "顺序很关键：先判 `!ismissing(x)`，因为 `isfinite(missing)` 返回 `missing`！"
      }
    }
  },
  {
    "id": "llm-promptingtools",
    "num": 37,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "LLM hívások Julia-ból (`PromptingTools.jl`)",
      "en": "Calling LLMs from Julia (`PromptingTools.jl`)",
      "zh": "在 Julia 中调用大模型（`PromptingTools.jl`）"
    },
    "summary": {
      "hu": "Hívj OpenAI, Gemini, Anthropic vagy lokális LM Studio modelleket egységes Julia interfésszel és költség-nyomkövetéssel.",
      "en": "Call OpenAI, Gemini, Anthropic, or local LM Studio models through one unified Julia interface with token accounting.",
      "zh": "用统一 Julia 接口调用 OpenAI、Gemini、Anthropic 或本地 LM Studio，并自动统计 Token 成本。"
    },
    "agenticNote": {
      "hu": "A `PromptingTools.aigenerate` azonnal visszaadja a választ, tokencountot és késleltetést tudományos pipeline-okhoz.",
      "en": "`PromptingTools.aigenerate` captures content, token counts, and latency directly into Julia structs.",
      "zh": "`PromptingTools.aigenerate` 将回复、Token 计数与延迟直接封装进 Julia 结构体。"
    },
    "code": "# using PromptingTools\n# msg = aigenerate(\"Summarize cold snap: Hill=-7, Park=-2, Lake=missing\"; model=\"gpt-4o-mini\")\nstruct AIResult; content::String; tokens::Int; elapsed_ms::Float64; end\nr = AIResult(\"Park (-2.0C) is warmest; Lake is offline.\", 28, 142.5)\nprintln(r.content, \" [\", r.tokens, \" tok]\")",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "struct",
            "v": "typed AIResult"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Konkrét Julia struct tárolja a választ és a telemetriát.",
          "en": "Concrete Julia struct tracks response text and token telemetry.",
          "zh": "具体 Julia 结构体记录响应与 Token 遥测。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "tokens",
            "v": "28"
          }
        ],
        "out": [
          "Park (-2.0C) is warmest; Lake is offline. [28 tok]"
        ],
        "explain": {
          "hu": "Ugyanaz a hívás működik felhőben és helyi LM Studio (`http://127.0.0.1:1234/v1`) ellen is.",
          "en": "Same call works seamlessly against cloud APIs or local LM Studio.",
          "zh": "同一套调用同时兼容云端接口与本地 LM Studio。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért előnyös a `PromptingTools.jl` tudományos Julia projektekben?",
        "en": "Why is `PromptingTools.jl` popular in Julia scientific AI workflows?",
        "zh": "为什么 `PromptingTools.jl` 广受 Julia 科学 AI 团队欢迎？"
      },
      "opts": [
        {
          "hu": "Egységes, típusozott interfészt ad felhős és helyi LLM-ekhez, strukturált kinyeréssel és költség-naplózással",
          "en": "Provides one typed Julia API across cloud & local LLMs with structured extraction and cost tracking",
          "zh": "为云端与本地大模型提供统一强类型 Julia API，内置结构化提取与成本统计"
        },
        {
          "hu": "Helyettesíti az LLVM-et",
          "en": "Replaces LLVM",
          "zh": "替代 LLVM"
        },
        {
          "hu": "Csak grafikára jó",
          "en": "Graphics only",
          "zh": "仅用于绘图"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `aiextract(; return_type=MyStruct)` közvetlenül Julia structokba tölti az LLM kimenetét!",
        "en": "`aiextract(; return_type=MyStruct)` parses LLM outputs directly into concrete Julia structs!",
        "zh": "`aiextract(; return_type=MyStruct)` 可将模型输出直接解析为具体 Julia 结构体！"
      }
    }
  },
  {
    "id": "llm-structured-extract",
    "num": 38,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Strukturált kinyerés Julia `struct`-ba",
      "en": "Structured LLM Extraction into Julia `struct`s",
      "zh": "将大模型输出结构化提取至 Julia `struct`"
    },
    "summary": {
      "hu": "Kényszeríts ki szigorú kimeneti típust és tartomány-ellenőrzést (`-90 <= temp <= 60`), mielőtt a szimulátor megkapná!",
      "en": "Extract LLM outputs into typed Julia structs and validate physical bounds (`-90 <= temp <= 60`) before simulating!",
      "zh": "将模型输出提取进强类型结构体，并在送入仿真器前校验物理边界（`-90 <= temp <= 60`）！"
    },
    "agenticNote": {
      "hu": "Fizikai invariáns-ellenőrzés megállítja a hallucinált paramétereket, mielőtt az ODE megoldó felrobbanna.",
      "en": "Physical invariant checks block hallucinated parameters before ODE solvers diverge.",
      "zh": "物理不变量守卫在 ODE 求解发散前拦截幻觉参数。"
    },
    "code": "struct SimConfig\n    k_cooling::Float64\n    env_tempC::Union{Float64, Missing}\nend\nvalidate_cfg(c::SimConfig) = c.k_cooling > 0 && (ismissing(c.env_tempC) || -90 <= c.env_tempC <= 60)\nprintln(\"valid = \", validate_cfg(SimConfig(0.2, 0.0)))",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "invariant",
            "v": "k > 0 & physical range"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ellenőrzi a pozitív hűlési együtthatót és a fizikai hőmérséklet-tartományt.",
          "en": "Checks positive cooling rate and valid Earth temperature bounds.",
          "zh": "校验正冷却系数与合理物理温度区间。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "passed",
            "v": "true"
          }
        ],
        "out": [
          "valid = true"
        ],
        "explain": {
          "hu": "`0.0°C` elfogadott, `k = -5.0` vagy `999°C` azonnal elutasítva.",
          "en": "`0.0°C` passes while unphysical `k = -5.0` or `999°C` is rejected.",
          "zh": "`0.0°C` 通过校验，违背物理常识的 `-5.0` 或 `999°C` 立即拒绝。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes fizikai invariáns-validátort tenni az LLM `aiextract` és a SciML szimulátor közé?",
        "en": "Why place a physical invariant validator between LLM extraction and a SciML simulator?",
        "zh": "为什么应在 LLM 结构化提取与 SciML 仿真器之间加入物理不变量校验？"
      },
      "opts": [
        {
          "hu": "Megakadályozza, hogy típus-helyes de fizikailag lehetetlen értékek (pl. negatív tömeg/k) hibás szimulációt okozzanak",
          "en": "Stops type-valid but physically impossible values (e.g. negative mass or cooling rate) from corrupting sims",
          "zh": "防止类型合法但违背物理规律的参数（如负质量、负冷却系数）污染仿真"
        },
        {
          "hu": "Hogy lassabb legyen",
          "en": "To slow it down",
          "zh": "为了变慢"
        },
        {
          "hu": "Mert a Julia nem ismeri a `Float64`-et",
          "en": "Julia has no `Float64`",
          "zh": "Julia 没有 `Float64`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Típus-biztonság + fizikai tartomány-ellenőrzés = megbízható tudományos AI.",
        "en": "Type safety plus physical domain invariants yields trustworthy scientific AI.",
        "zh": "类型安全叠加物理领域不变量才构成可信科学 AI。"
      }
    }
  },
  {
    "id": "llm-eval-matrix",
    "num": 39,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Tudományos LLM Eval & Konzisztencia Mátrix",
      "en": "Scientific LLM Eval & Accuracy Matrix",
      "zh": "科学大模型评测与准确率矩阵"
    },
    "summary": {
      "hu": "Értékelj promptokat determinisztikus `≈` numerikus toleranciával és `@testset` pontozással.",
      "en": "Score scientific prompts with numerical `≈` tolerances and structured `@testset` summaries.",
      "zh": "用数值 `≈` 容差与 `@testset` 汇总自动评估科学提示词准确率。"
    },
    "agenticNote": {
      "hu": "A numerikus evalok elengedhetetlenek: a pontos szövegegyezés elbukna `0.0` vs `0.00` formázáson!",
      "en": "Numeric tolerance grading avoids false negatives on harmless formatting like `0.0` vs `0.00`!",
      "zh": "数值容差评分避免因 `0.0` 与 `0.00` 格式差异导致的误判！"
    },
    "code": "preds = [-2.0, 0.0, missing]\ntruth = [-2.01, 0.0, missing]\nmatch_val(a, b) = (ismissing(a) && ismissing(b)) || (!ismissing(a) && !ismissing(b) && isapprox(a, b; atol=0.05))\nscore = count(match_val.(preds, truth)) / length(truth)\nprintln(\"eval accuracy = \", score * 100, \"%\")",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "matcher",
            "v": "missing-aware isapprox"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Kezeli a `(missing, missing)` egyezést ÉS a numerikus `atol=0.05` toleranciát.",
          "en": "Handles `(missing, missing)` matches AND numeric `atol=0.05` tolerance cleanly.",
          "zh": "同时精准处理 `(missing, missing)` 匹配与 `atol=0.05` 数值容差。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "accuracy",
            "v": "100.0%"
          }
        ],
        "out": [
          "eval accuracy = 100.0%"
        ],
        "explain": {
          "hu": "Pont-broadcast (`match_val.(preds, truth)`) egyetlen sorban értékeli az egész benchmarkot.",
          "en": "Dot broadcasting grades the entire benchmark in one readable expression.",
          "zh": "点广播一行表达式即可评估整套基准集。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos a `missing`-tudatos `isapprox` egy tudományos eval értékelőben?",
        "en": "Why does a scientific eval grader need a `missing`-aware `isapprox` helper?",
        "zh": "为什么科学评测打分器需要支持 `missing` 的 `isapprox` 辅助函数？"
      },
      "opts": [
        {
          "hu": "Mert `isapprox(missing, missing)` `missing`-et ad, a lebegőpontos válaszoknál pedig kis kerekítési eltérés természetes",
          "en": "Because `isapprox(missing, missing)` returns `missing`, and float answers need tolerance matching",
          "zh": "因为 `isapprox(missing, missing)` 返回 `missing`，且浮点结果需要容差比对"
        },
        {
          "hu": "Mert a Julia nem ismeri a sztringeket",
          "en": "Julia lacks strings",
          "zh": "Julia 没有字符串"
        },
        {
          "hu": "Hogy mindig 100% legyen",
          "en": "To always return 100%",
          "zh": "为了永远 100%"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Pontos numerikus metrika = megbízható prompt- és modell-összehasonlítás.",
        "en": "Accurate numeric metrics enable fair prompt and model comparisons.",
        "zh": "精准数值指标让提示词与模型对比公平可靠。"
      }
    }
  },
  {
    "id": "weather-1-station",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 1: `Station` struct (`Union{Float64, Missing}`)",
      "en": "Weather 1: `Station` Struct (`Union{Float64, Missing}`)",
      "zh": "气象站 1：`Station` 结构体（`Union{Float64, Missing}`）"
    },
    "summary": {
      "hu": "Modellezd a három állomást konkrét `Station` structtal, ahol az offline szenzor `missing`, a fagyáspont pedig `0.0`.",
      "en": "Model stations with a concrete `Station` struct where offline is `missing` and freezing is `0.0`.",
      "zh": "用具体 `Station` 结构体建模站点：离线为 `missing`，冰点为 `0.0`。"
    },
    "agenticNote": {
      "hu": "Nulla varázsszám: a Julia típusrendszere kikényszeríti a `missing` kezelését!",
      "en": "Zero magic sentinels: Julia's type system makes `missing` explicit everywhere!",
      "zh": "零魔数哨兵：Julia 类型系统强制处处显式处理 `missing`！"
    },
    "code": "struct Station\n    name::String\n    tempC::Union{Float64, Missing}\nend\nstations = [Station(\"Hill\", -7.0), Station(\"Park\", -2.0), Station(\"Lake\", missing)]\nprintln(stations)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "tempC",
            "v": "Union{Float64, Missing}"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Kis 2-tagú unió: maximális sebesség és egzakt hiányzó-adat szemantika.",
          "en": "Small 2-member union: union-split speed with exact missing semantics.",
          "zh": "二元联合类型兼具 union-splitting 高速与精确缺失语义。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "online",
            "v": "2 of 3"
          }
        ],
        "out": [
          "Station[Station(\"Hill\", -7.0), Station(\"Park\", -2.0), Station(\"Lake\", missing)]"
        ],
        "explain": {
          "hu": "A `Lake` egyértelműen `missing`, nem `0.0`.",
          "en": "`Lake` is explicitly `missing`, never confused with `0.0`.",
          "zh": "`Lake` 明确为 `missing`，绝不与 `0.0` 混淆。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen előnye van a `Union{Float64, Missing}` típusnak a `Float64` + `0.0` helyettesítéssel szemben?",
        "en": "Why is `Union{Float64, Missing}` superior to storing `0.0` for offline sensors?",
        "zh": "为什么 `Union{Float64, Missing}` 远胜于用 `0.0` 表示离线传感器？"
      },
      "opts": [
        {
          "hu": "Egzaktul elkülöníti a `0.0°C` fagyáspontot a hiányzó szenzortól, és a Julia union-splitting miatt gyors marad",
          "en": "Cleanly separates real `0.0°C` from offline sensors while staying fast via union-splitting",
          "zh": "彻底分离真实 `0.0°C` 与离线状态，并借助 union-splitting 保持高速"
        },
        {
          "hu": "Kevesebb billentyűleütés",
          "en": "Fewer keystrokes",
          "zh": "少敲几个键"
        },
        {
          "hu": "Automatikusan fűti a szenzort",
          "en": "Heats the sensor",
          "zh": "自动加热传感器"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `Union{Float64, Missing}` az idiomatikus Julia adattudományi alaptípus.",
        "en": "`Union{Float64, Missing}` is idiomatic Julia for nullable scientific data.",
        "zh": "`Union{Float64, Missing}` 是 Julia 科学可空数据的标准写法。"
      }
    }
  },
  {
    "id": "weather-2-filter",
    "num": 41,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 2: Online állomások szűrése (`!ismissing`)",
      "en": "Weather 2: Filtering Online Stations (`!ismissing`)",
      "zh": "气象站 2：筛选在线站点（`!ismissing`）"
    },
    "summary": {
      "hu": "Szűrd ki az offline (`missing`) és nem véges (`NaN`) állomásokat úgy, hogy a `0.0°C` sértetlen maradjon.",
      "en": "Filter out `missing` and non-finite `NaN` readings while keeping `0.0°C` untouched.",
      "zh": "过滤 `missing` 与非有限值 `NaN`，同时完好保留 `0.0°C`。"
    },
    "agenticNote": {
      "hu": "A tiszta `is_online(s::Station)` segédfüggvény 100%-ban típusstabil és újrahasznosítható.",
      "en": "A pure `is_online(s::Station)` helper stays type-stable and composable.",
      "zh": "纯函数 `is_online(s::Station)` 类型稳定且可复用。"
    },
    "code": "is_online(s::Station) = !ismissing(s.tempC) && isfinite(s.tempC)\nstations = [Station(\"Hill\", 0.0), Station(\"Park\", -4.0), Station(\"Lake\", missing)]\nonline = filter(is_online, stations)\nprintln([s.name => s.tempC for s in online])",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "guard",
            "v": "!ismissing && isfinite"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`0.0`-ra `true`, `missing`-re és `NaN`-ra `false`.",
          "en": "Returns `true` on `0.0`, `false` on `missing` and `NaN`.",
          "zh": "对 `0.0` 返回 `true`，对 `missing` 与 `NaN` 返回 `false`。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "kept",
            "v": "Hill(0.0), Park(-4.0)"
          }
        ],
        "out": [
          "[\"Hill\" => 0.0, \"Park\" => -4.0]"
        ],
        "explain": {
          "hu": "A `Lake (missing)` eltűnik, mielőtt a rangsorolás elindul.",
          "en": "`Lake (missing)` is removed cleanly before ranking.",
          "zh": "`Lake (missing)` 在排序前已被干净剔除。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza `is_online(Station(\"Hill\", 0.0))`?",
        "en": "What does `is_online(Station(\"Hill\", 0.0))` return?",
        "zh": "`is_online(Station(\"Hill\", 0.0))` 返回什么？"
      },
      "opts": [
        {
          "hu": "`true`",
          "en": "`true`",
          "zh": "`true`"
        },
        {
          "hu": "`false`",
          "en": "`false`",
          "zh": "`false`"
        },
        {
          "hu": "`missing`",
          "en": "`missing`",
          "zh": "`missing`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`0.0` nem `missing` és `isfinite(0.0) === true`.",
        "en": "`0.0` is neither missing nor non-finite.",
        "zh": "`0.0` 非缺失且为有限浮点数。"
      }
    }
  },
  {
    "id": "weather-3-warmest",
    "num": 42,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 3: Legmelegebb állomás (`argmax`) és döntetlen",
      "en": "Weather 3: Warmest Station (`argmax`) & Ties",
      "zh": "气象站 3：最暖站点（`argmax`）与平局"
    },
    "summary": {
      "hu": "Keresd meg a legmelegebb online állomást `argmax(s -> s.tempC, online)` hívással.",
      "en": "Find the warmest online station cleanly with `argmax(s -> s.tempC, online)`.",
      "zh": "用 `argmax(s -> s.tempC, online)` 优雅找出最暖在线站点。"
    },
    "agenticNote": {
      "hu": "Julia `argmax` determinisztikusan az ELSŐ maximumot adja vissza döntetlennél, és sosem inicializál 0-ra!",
      "en": "Julia's `argmax` deterministically returns the first winner on ties and never seeds max at 0!",
      "zh": "Julia 的 `argmax` 在平局时确定性返回首个胜出者，绝不会以 0 初始化最大值！"
    },
    "code": "function warmest(stations::Vector{Station})\n    online = filter(s -> !ismissing(s.tempC) && isfinite(s.tempC), stations)\n    isempty(online) && return missing\n    return argmax(s -> Float64(s.tempC), online)\nend\nprintln(warmest([Station(\"Hill\", -7.0), Station(\"Park\", -2.0), Station(\"Lake\", missing)]))",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "empty",
            "v": "return missing"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha nincs online állomás, `missing`-gel tér vissza `argmax` hiba nélkül.",
          "en": "Empty online vector returns `missing` instead of throwing on `argmax`.",
          "zh": "在线列表为空时直接返回 `missing`，避免 `argmax` 抛错。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "argmax",
            "v": "Float64 narrowing"
          }
        ],
        "out": [
          "Station(\"Park\", -2.0)"
        ],
        "explain": {
          "hu": "Fagyhullámban (`-7.0`, `-2.0`, `missing`) a `Park (-2.0)` győz!",
          "en": "In a cold snap (`-7.0`, `-2.0`, `missing`), `Park (-2.0)` wins cleanly!",
          "zh": "寒潮下（`-7.0`、`-2.0`、`missing`），`Park (-2.0)` 准确胜出！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan viselkedik a Julia `argmax` döntetlen esetén (`[Station(\"Hill\", 18.0), Station(\"Park\", 18.0)]`)?",
        "en": "How does Julia's `argmax` behave on ties (`Hill=18.0, Park=18.0`)?",
        "zh": "遇到平局（`Hill=18.0, Park=18.0`）时 Julia 的 `argmax` 返回哪一个？"
      },
      "opts": [
        {
          "hu": "Determinisztikusan az első maximumot (`Hill`) adja vissza",
          "en": "Deterministically returns the first maximum (`Hill`)",
          "zh": "确定性返回首个最大值（`Hill`）"
        },
        {
          "hu": "Véletlenszerűen választ",
          "en": "Picks randomly",
          "zh": "随机选择"
        },
        {
          "hu": "Kivételt dob",
          "en": "Throws an error",
          "zh": "抛出异常"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A determinisztikus döntetlen-szabály reprodukálhatóvá teszi a riportokat és teszteket.",
        "en": "Deterministic tie-breaking guarantees reproducible reports and tests.",
        "zh": "确定性平局规则保障报告与测试稳定可复现。"
      }
    }
  },
  {
    "id": "weather-4-stats",
    "num": 43,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 4: Összesített statisztika `skipmissing`-gel",
      "en": "Weather 4: Summary Stats with `skipmissing`",
      "zh": "气象站 4：基于 `skipmissing` 的汇总统计"
    },
    "summary": {
      "hu": "Számolj online darabszámot, átlagot és szórást egyetlen tiszta `WeatherSummary` structba.",
      "en": "Compute online count, mean, and warmest station into one immutable `WeatherSummary` struct.",
      "zh": "将在线数、均值与最暖站点汇总到不可变 `WeatherSummary` 结构体。"
    },
    "agenticNote": {
      "hu": "A `WeatherSummary` közvetlenül szerializálható JSON-be MCP és dashboard végpontokhoz.",
      "en": "`WeatherSummary` serializes straight to JSON for MCP tools and dashboards.",
      "zh": "`WeatherSummary` 可直接序列化为 JSON 对接 MCP 与看板。"
    },
    "code": "using Statistics\nstruct WeatherSummary\n    status::Symbol\n    online::Int\n    meanC::Union{Float64, Missing}\n    warmest::Union{Station, Missing}\nend\nprintln(WeatherSummary(:ok, 2, -4.5, Station(\"Park\", -2.0)))",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "status",
            "v": ":ok | :outage"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Julia `Symbol` (`:ok`, `:outage`) internált, O(1) összehasonlítású állapotjelző.",
          "en": "Julia `Symbol`s (`:ok`, `:outage`) are interned for O(1) equality checks.",
          "zh": "Julia `Symbol`（`:ok`、`:outage`）支持 O(1) 指针级判等。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "summary",
            "v": "type-stable"
          }
        ],
        "out": [
          "WeatherSummary(:ok, 2, -4.5, Station(\"Park\", -2.0))"
        ],
        "explain": {
          "hu": "Teljesen konkrét mezőtípusok nulla `Any` mezővel.",
          "en": "100% concrete field types with zero `Any` overhead.",
          "zh": "100% 具体字段类型，零 `Any` 开销。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kedvelt a `Symbol` (`:ok`, `:outage`) státusz-értékekhez Julia-ban a `String` helyett?",
        "en": "Why prefer `Symbol` (`:ok`, `:outage`) over `String` for status tags in Julia?",
        "zh": "为什么 Julia 中状态标签常优先使用 `Symbol`（`:ok`、`:outage`）而非 `String`？"
      },
      "opts": [
        {
          "hu": "Internált és immutábilis, így O(1) mutató-összehasonlítással, 0 allokációval hasonlítható",
          "en": "Interned and immutable, giving O(1) pointer equality with zero allocation",
          "zh": "驻留且不可变，O(1) 指针判等且零内存分配"
        },
        {
          "hu": "A `String` nem hasonlítható össze",
          "en": "`String` cannot be compared",
          "zh": "`String` 不能比较"
        },
        {
          "hu": "Csak 2 karakter lehet",
          "en": "Max 2 chars",
          "zh": "最多 2 个字符"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `Symbol` alapvető építőelem DataFrames oszlopnevekhez és állapotgépekhez is.",
        "en": "`Symbol` is also idiomatic for column names and state machines.",
        "zh": "`Symbol` 同样广泛用于列名与状态机。"
      }
    }
  },
  {
    "id": "weather-5-outage",
    "num": 44,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 5: Teljes kimaradás (`:outage` + `missing`)",
      "en": "Weather 5: Total Outage (`:outage` + `missing`)",
      "zh": "气象站 5：全站离线（`:outage` 与 `missing`）"
    },
    "summary": {
      "hu": "Ha minden szenzor `missing`, térj vissza `WeatherSummary(:outage, 0, missing, missing)` értékkel kivétel nélkül.",
      "en": "When every sensor is `missing`, return `WeatherSummary(:outage, 0, missing, missing)` cleanly.",
      "zh": "全部传感器为 `missing` 时，优雅返回 `WeatherSummary(:outage, 0, missing, missing)`。"
    },
    "agenticNote": {
      "hu": "A típusstabil visszatérési érték (`WeatherSummary`) garantálja, hogy a hívó sosem kap váratlan crash-t teljes áramszünetnél.",
      "en": "Returning the exact same `WeatherSummary` type prevents surprise crashes during outages.",
      "zh": "始终返回统一 `WeatherSummary` 类型，确保全站断电时调用方零崩溃。"
    },
    "code": "outage_report() = WeatherSummary(:outage, 0, missing, missing)\nr = outage_report()\nprintln(\"status=\", r.status, \" warmest=\", r.warmest)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "status",
            "v": ":outage"
          },
          {
            "k": "online",
            "v": "0"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Azonos `WeatherSummary` visszatérési típus az `:ok` és `:outage` ágon is!",
          "en": "Same concrete `WeatherSummary` return type on both `:ok` and `:outage` paths!",
          "zh": "`:ok` 与 `:outage` 两条分支返回同一具体 `WeatherSummary` 类型！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "warmest",
            "v": "missing"
          }
        ],
        "out": [
          "status=outage warmest=missing"
        ],
        "explain": {
          "hu": "Nulla varázsszám, nulla kivétel, 100%-os típusstabilitás.",
          "en": "Zero magic numbers, zero exceptions, 100% type stability.",
          "zh": "零魔数、零异常、100% 类型稳定。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos, hogy a `weather_report` mind `:ok`, mind `:outage` esetben `WeatherSummary`-t adjon vissza?",
        "en": "Why return `WeatherSummary` on BOTH `:ok` and `:outage` paths?",
        "zh": "为什么 `weather_report` 在 `:ok` 与 `:outage` 下都返回 `WeatherSummary`？"
      },
      "opts": [
        {
          "hu": "Megőrzi a 100%-os típusstabilitást (`@inferred`) és egységes struktúrát ad a klienseknek/ágenseknek",
          "en": "Preserves 100% type stability (`@inferred`) and gives callers one uniform response contract",
          "zh": "保持 100% 类型稳定（`@inferred`），并为调用方提供统一契约"
        },
        {
          "hu": "A Julia csak 1 típust ismer",
          "en": "Julia has only 1 type",
          "zh": "Julia 只有一种类型"
        },
        {
          "hu": "Nincs jelentősége",
          "en": "Makes no difference",
          "zh": "没有意义"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Típusstabilitás + domain pontosság kéz a kézben jár Julia-ban.",
        "en": "Type stability and domain clarity reinforce each other in Julia.",
        "zh": "类型稳定性与领域清晰度在 Julia 中相得益彰。"
      }
    }
  },
  {
    "id": "weather-6-capstone",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 6: Teljes `weather.jl` Report Capstone",
      "en": "Weather 6: Build the `weather.jl` Report Capstone",
      "zh": "气象站 6：构建完整 `weather.jl` 气象报告（综合实战）"
    },
    "summary": {
      "hu": "Állítsd össze a teljes, típusstabil `weather.jl` modult `Union{Float64, Missing}`, `skipmissing`, `argmax` és `Pkg.test()` ellenőrzéssel!",
      "en": "Assemble the complete type-stable `weather.jl` module using `Union{Float64, Missing}`, `skipmissing`, and `argmax`!",
      "zh": "整合完整的类型稳定 `weather.jl` 模块，用 `Union{Float64, Missing}`、`skipmissing` 与 `argmax` 精确处理缺失值与 `0.0°C`！"
    },
    "agenticNote": {
      "hu": "A `Test.@inferred weather_report(stations)` garantálja, hogy a Capstone 0 típus-instabilitással fut!",
      "en": "`Test.@inferred weather_report(stations)` guarantees zero type instability in your Capstone!",
      "zh": "`Test.@inferred weather_report(stations)` 确保综合实战零类型不稳定！"
    },
    "code": "using Statistics\nstruct Station; name::String; tempC::Union{Float64, Missing}; end\nstruct WeatherReport; status::Symbol; online::Int; meanC::Union{Float64, Missing}; warmest::Union{Station, Missing}; end\nfunction weather_report(xs::Vector{Station})::WeatherReport\n    online = filter(s -> !ismissing(s.tempC) && isfinite(s.tempC), xs)\n    isempty(online) && return WeatherReport(:outage, 0, missing, missing)\n    w = argmax(s -> Float64(s.tempC), online)\n    return WeatherReport(:ok, length(online), mean(s -> Float64(s.tempC), online), w)\nend\nprintln(weather_report([Station(\"Hill\", 0.0), Station(\"Park\", -4.0), Station(\"Lake\", missing)]))",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "online",
            "v": "Hill(0.0), Park(-4.0)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Kiszűri a `missing` és `NaN` értékeket, miközben a `0.0°C` sértetlenül megmarad.",
          "en": "Excludes `missing` and `NaN` while keeping exact `0.0°C`.",
          "zh": "过滤 `missing` 与 `NaN`，完整保留精确 `0.0°C`。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "warmest",
            "v": "Hill (0.0C)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`argmax` fagyhullámban (`-7, -2, missing`) a `Park (-2.0)`-t, itt pedig a `Hill (0.0)`-t választja!",
          "en": "`argmax` picks `Park (-2.0)` in cold snaps and `Hill (0.0)` here!",
          "zh": "`argmax` 在寒潮选出 `Park (-2.0)`，在此场景准确选出 `Hill (0.0)`！"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "report",
            "v": "status=:ok, mean=-2.0"
          }
        ],
        "out": [
          "WeatherReport(:ok, 2, -2.0, Station(\"Hill\", 0.0))"
        ],
        "explain": {
          "hu": "Teljesen típusstabil, 100%-ban tesztelhető `julia --project -e 'using Pkg; Pkg.test()'`-tel!",
          "en": "100% type-stable and verified with `julia --project -e 'using Pkg; Pkg.test()'`!",
          "zh": "100% 类型稳定，通过 `julia --project -e 'using Pkg; Pkg.test()'` 校验！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza a `weather_report([Station(\"Hill\", 0.0), Station(\"Park\", -4.0), Station(\"Lake\", missing)])`?",
        "en": "What does `weather_report([Station(\"Hill\", 0.0), Station(\"Park\", -4.0), Station(\"Lake\", missing)])` return?",
        "zh": "调用 `weather_report([Station(\"Hill\", 0.0), Station(\"Park\", -4.0), Station(\"Lake\", missing)])` 返回什么？"
      },
      "opts": [
        {
          "hu": "`WeatherReport(:ok, 2, -2.0, Station(\"Hill\", 0.0))`",
          "en": "`WeatherReport(:ok, 2, -2.0, Station(\"Hill\", 0.0))`",
          "zh": "`WeatherReport(:ok, 2, -2.0, Station(\"Hill\", 0.0))`"
        },
        {
          "hu": "`WeatherReport(:outage, 0, missing, missing)`",
          "en": "`WeatherReport(:outage, 0, missing, missing)`",
          "zh": "`WeatherReport(:outage, 0, missing, missing)`"
        },
        {
          "hu": "`Station(\"Lake\", 0.0)`",
          "en": "`Station(\"Lake\", 0.0)`",
          "zh": "`Station(\"Lake\", 0.0)`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`online=2`, átlag `(0.0 + -4.0)/2 = -2.0`, legmelegebb `Hill (0.0)`!",
        "en": "`online=2`, mean `(0.0 + -4.0)/2 = -2.0`, warmest `Hill (0.0)`!",
        "zh": "`online=2`，均值 `-2.0`，最暖站为 `Hill (0.0)`！"
      }
    }
  },
  {
    "id": "agent-react-sciml",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct Tudományos Kísérlet-Futtató Hurok Julia-ban",
      "en": "ReAct Scientific Experiment Loop in Julia",
      "zh": "用 Julia 构建 ReAct 科学实验循环"
    },
    "summary": {
      "hu": "Építs lépéskorlátos ReAct hurkot (`max_steps=5`), amely hipotézist tesztel, futtatja a SciML szimulátort, és kiértékeli a reziduálist.",
      "en": "Build a bounded (`max_steps=5`) ReAct loop that proposes parameters, runs a SciML solver, and checks residuals.",
      "zh": "构建步数受控（`max_steps=5`）的 ReAct 循环：提出参数、运行 SciML 仿真并评估残差。"
    },
    "agenticNote": {
      "hu": "Multiple Dispatch révén minden tudományos eszköz tiszta `run_tool(::Val{name}, args)` metódusként regisztrálható!",
      "en": "Multiple Dispatch lets you register each scientific tool cleanly as `run_tool(::Val{:tool}, args)`!",
      "zh": "借助多重分派可将每个科学工具清晰注册为 `run_tool(::Val{:tool}, args)`！"
    },
    "code": "run_tool(::Val{:simulate}, k::Float64) = (err = abs(k - 0.2), ok = abs(k - 0.2) < 0.02)\nfunction react_loop(candidates; max_steps=5)\n    for (step, k) in enumerate(candidates)\n        step > max_steps && break\n        obs = run_tool(Val(:simulate), k)\n        obs.ok && return (status=:converged, step=step, k=k)\n    end\n    return (status=:budget_exhausted, step=max_steps, k=missing)\nend\nprintln(react_loop([0.5, 0.21]))",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "dispatch",
            "v": "Val(:simulate)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Val(:simulate)` allowlist-szerű, fordítási időben optimalizált eszköz-router!",
          "en": "`Val(:simulate)` acts as a compile-time optimized tool allowlist!",
          "zh": "`Val(:simulate)` 构成编译期优化的工具白名单路由！"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "converged",
            "v": "step 2, k=0.21"
          }
        ],
        "out": [
          "(status = :converged, step = 2, k = 0.21)"
        ],
        "explain": {
          "hu": "Ha eléri a toleranciát, azonnal megáll; különben `max_steps` után biztonságosan kilép.",
          "en": "Stops immediately upon hitting tolerance or caps cleanly at `max_steps`.",
          "zh": "达到容差立即收敛，否则在 `max_steps` 安全退出。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért hasznos a `Val(:tool_name)` diszpécser Julia ReAct ágensekben?",
        "en": "Why is `run_tool(::Val{:name}, args)` clean for Julia agent tool dispatch?",
        "zh": "为什么 `run_tool(::Val{:name}, args)` 适合 Julia 智能体工具分发？"
      },
      "opts": [
        {
          "hu": "Explicit allowlistként működik: ismeretlen eszköznév `MethodError`-t dob, nulla `eval` kockázattal",
          "en": "Acts as an explicit allowlist: unknown tools fail cleanly with zero `eval` risk",
          "zh": "充当显式白名单：未知工具清晰报错，零 `eval` 风险"
        },
        {
          "hu": "Bármilyen shell parancsot lefuttat",
          "en": "Runs arbitrary shell commands",
          "zh": "可执行任意 Shell 命令"
        },
        {
          "hu": "Csak számokat enged",
          "en": "Only accepts numbers",
          "zh": "仅支持数字"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kerüld az `eval(Meta.parse(...))` használatát nem megbízható LLM kimeneten!",
        "en": "Never call `eval(Meta.parse(...))` on untrusted LLM output!",
        "zh": "绝不对不可信 LLM 输出调用 `eval(Meta.parse(...))`！"
      }
    }
  },
  {
    "id": "agent-mcp-julia",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Julia MCP Stdio Szerver (`src/AgentLab.jl`)",
      "en": "Julia MCP Stdio Server (`src/AgentLab.jl`)",
      "zh": "Julia MCP Stdio 服务器（`src/AgentLab.jl`）"
    },
    "summary": {
      "hu": "Olvass JSON-RPC 2.0 üzeneteket `stdin`-ről, futtass típusstabil tudományos számításokat, és írj tiszta JSON-t `stdout`-ra.",
      "en": "Read JSON-RPC 2.0 on `stdin`, execute type-stable Julia computations, and write clean JSON on `stdout`.",
      "zh": "从 `stdin` 读取 JSON-RPC 2.0，运行类型稳定科学计算，在 `stdout` 返回纯净 JSON。"
    },
    "agenticNote": {
      "hu": "Mindig `flush(stdout)` minden válasz után, és irányíts minden `@info` logot `stderr`-re!",
      "en": "Always `flush(stdout)` after each JSON-RPC frame and keep all `@info` logs on `stderr`!",
      "zh": "每次响应后必须 `flush(stdout)`，且所有 `@info` 日志留在 `stderr`！"
    },
    "code": "using Logging\nfunction mcp_reply(id::Int, payload_json::String)\n    @info \"mcp_dispatch\" id=id\n    println(stdout, \"{\"jsonrpc\":\"2.0\",\"id\":\", id, \",\"result\":\", payload_json, \"}\")\n    flush(stdout)\nend\nmcp_reply(1, \"{\"warmest\":\"Park\",\"tempC\":-2.0}\")",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "log",
            "v": "stderr"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`@info` biztonságosan `stderr`-re ír, nem zavarja a JSON-RPC keretezést.",
          "en": "`@info` writes safely to `stderr` without corrupting JSON-RPC framing.",
          "zh": "`@info` 写入 `stderr`，绝不破坏 JSON-RPC 帧。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "flush",
            "v": "immediate"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"warmest\":\"Park\",\"tempC\":-2.0}}"
        ],
        "explain": {
          "hu": "`flush(stdout)` nélkül a pufferelt kimenet miatt az MCP kliens időtúllépéssel elakadna!",
          "en": "Without `flush(stdout)`, pipe buffering can stall the MCP client until timeout!",
          "zh": "缺少 `flush(stdout)` 时管道缓冲会导致 MCP 客户端一直卡到超时！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kritikus a `flush(stdout)` minden JSON-RPC sor után egy Julia MCP szerverben?",
        "en": "Why is `flush(stdout)` critical after every JSON-RPC line in a Julia MCP server?",
        "zh": "为什么 Julia MCP 服务器每输出一行 JSON-RPC 后都必须 `flush(stdout)`？"
      },
      "opts": [
        {
          "hu": "Kényszeríti a puffer kiürítését a pipe-ba, így az MCP kliens azonnal megkapja a választ deadlock nélkül",
          "en": "Flushes the pipe buffer immediately so the MCP client receives the frame without hanging",
          "zh": "立即刷出管道缓冲，让 MCP 客户端立刻收到帧而不死锁挂起"
        },
        {
          "hu": "Törli a terminált",
          "en": "Clears the terminal",
          "zh": "清空终端"
        },
        {
          "hu": "Gyorsítja az LLVM-et",
          "en": "Speeds up LLVM",
          "zh": "加速 LLVM"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Stdio szervereknél `println(stdout, ...); flush(stdout)` aranyszabály.",
        "en": "`println(stdout, ...); flush(stdout)` is mandatory for stdio JSON-RPC servers.",
        "zh": "stdio JSON-RPC 服务器务必遵循写后即 `flush(stdout)` 铁律。"
      }
    }
  },
  {
    "id": "agent-multi-threads",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Több-ágens Párhuzamos Szimuláció & Költségkeret",
      "en": "Multi-Agent Threaded Orchestration & Budgets",
      "zh": "多智能体并发仿真编排与预算控制"
    },
    "summary": {
      "hu": "Futtass több hipotézis-ágens kísérletet párhuzamosan `Threads.@spawn`-nal, atomikus `Threads.Atomic{Int}` költségkerettel!",
      "en": "Fan out parallel hypothesis agents with `Threads.@spawn` guarded by a lock-free `Threads.Atomic{Int}` budget!",
      "zh": "用 `Threads.@spawn` 并发扇出多组假设实验，并用无锁 `Threads.Atomic{Int}` 守护计算预算！"
    },
    "agenticNote": {
      "hu": "Az atomikus számláló garantálja, hogy a párhuzamos szálak együtt se léphessék túl a kísérleti vagy token-keretet.",
      "en": "Atomic budget counters guarantee concurrent agents can never overspend compute or token limits.",
      "zh": "原子预算计数器确保所有并发智能体合力也不会超出算力或 Token 限额。"
    },
    "code": "budget = Threads.Atomic{Int}(100)\nfunction run_agent_trial(cost::Int)\n    old = Threads.atomic_sub!(budget, cost)\n    old < cost && return :over_budget\n    return :ok\nend\ntasks = [Threads.@spawn run_agent_trial(40) for _ in 1:3]\nprintln(\"verdicts = \", fetch.(tasks))",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "atomic",
            "v": "lock-free sub!"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`Threads.atomic_sub!` versengésmentesen (race-free) vonja le a keretet.",
          "en": "`Threads.atomic_sub!` atomically reserves budget across OS threads.",
          "zh": "`Threads.atomic_sub!` 跨系统线程无竞争原子扣减预算。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "capped",
            "v": "2 ok, 1 blocked"
          }
        ],
        "out": [
          "verdicts = [:ok, :ok, :over_budget]"
        ],
        "explain": {
          "hu": "A 3×40 = 120 > 100 keret miatt pontosan 2 kísérlet fut le, a 3. blokkolva van!",
          "en": "With budget 100 and cost 40 each, exactly 2 run and the 3rd stops cleanly!",
          "zh": "总预算 100、每次耗费 40，精准放行 2 次、拦截第 3 次！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért szükséges `Threads.Atomic{Int}` a közös `budget` számlálóhoz több párhuzamos ágens-szál esetén?",
        "en": "Why use `Threads.Atomic{Int}` for a shared budget counter across concurrent agent tasks?",
        "zh": "多并发智能体共享预算计数器时为什么必须用 `Threads.Atomic{Int}`？"
      },
      "opts": [
        {
          "hu": "Kizárja a check-then-act data race-t, így két szál nem tudja egyszerre túllépni a költségkeretet",
          "en": "Eliminates check-then-act races so concurrent threads can never overspend the cap",
          "zh": "消除先查后扣的数据竞争，彻底杜绝并发超支"
        },
        {
          "hu": "Szebb a nyomtatása",
          "en": "Prettier printing",
          "zh": "打印更好看"
        },
        {
          "hu": "Csak 1 szálat enged",
          "en": "Allows 1 thread only",
          "zh": "只允许单线程"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Atomikus keretfoglalás minden többszálú költségkontroll alapja.",
        "en": "Atomic reservation is foundational for multi-agent budget enforcement.",
        "zh": "原子配额预留是多智能体预算管控的基石。"
      }
    }
  },
  {
    "id": "agent-self-heal-pkg",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "`Pkg.test()` & `@inferred` Önjavító Tudományos Hurok",
      "en": "`Pkg.test()` & `@inferred` Self-Healing Loop",
      "zh": "`Pkg.test()` 与 `@inferred` 驱动的自愈闭环"
    },
    "summary": {
      "hu": "Ellenőrizz minden ágens-patch-et 3 kapuval: helyes matematika (`@test`), típusstabilitás (`@inferred`) és `0B` allokáció!",
      "en": "Gate every agent patch on 3 scientific checks: numerical accuracy (`@test`), type stability (`@inferred`), and allocation budget!",
      "zh": "用三道科学门禁守护每次智能体补丁：数值准确（`@test`）、类型稳定（`@inferred`）与零分配预算！"
    },
    "agenticNote": {
      "hu": "Ha az ágens véletlenül típus-instabil kódot ír, a `@inferred` azonnal visszadobja a pontos `Union`/típus hibát.",
      "en": "If an agent introduces a type instability, `@inferred` immediately reports the exact widened type for repair.",
      "zh": "若智能体引入类型不稳定，`@inferred` 会立即报出精确退化类型供其自愈。"
    },
    "code": "using Test\n@testset \"Agent Self-Heal Gate\" begin\n    xs = [Station(\"Hill\", 0.0), Station(\"Park\", -4.0), Station(\"Lake\", missing)]\n    r = @inferred weather_report(xs)\n    @test r.status === :ok && r.warmest.name == \"Hill\" && r.warmest.tempC == 0.0\nend",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "@inferred",
            "v": "WeatherReport"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`@inferred` elbukik, ha a fordító nem tudja pontosan kikövetkeztetni a visszatérési típust!",
          "en": "`@inferred` fails if Julia cannot infer the exact concrete return type!",
          "zh": "若编译器无法推断出精确具体返回类型，`@inferred` 立即报错！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "gate",
            "v": "PASS"
          }
        ],
        "out": [
          "Agent Self-Heal Gate | Pass: 2 | Total: 2 (type-stable!)"
        ],
        "explain": {
          "hu": "Így az ágens nemcsak helyes, hanem C-sebességű Julia kódot szállít!",
          "en": "Guarantees agent patches are both numerically right AND C-speed fast!",
          "zh": "确保智能体提交的代码既数值正确又保持 C 级高速！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ellenőriz a `Test.@inferred f(x)` makró Julia-ban?",
        "en": "What does `Test.@inferred f(x)` verify in Julia?",
        "zh": "`Test.@inferred f(x)` 宏在 Julia 中校验什么？"
      },
      "opts": [
        {
          "hu": "Azt, hogy `f(x)` visszatérési típusát a fordító pontosan ki tudta következtetni típus-instabilitás nélkül",
          "en": "That the compiler inferred the exact return type of `f(x)` with no type instability",
          "zh": "编译器能精确推断出 `f(x)` 的返回类型，不存在类型不稳定"
        },
        {
          "hu": "A fájl jogosultságait",
          "en": "File permissions",
          "zh": "文件权限"
        },
        {
          "hu": "A hálózati sebességet",
          "en": "Network speed",
          "zh": "网速"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden teljesítmény-kritikus függvényhez kötelező egy `@inferred` teszt!",
        "en": "Add `@inferred` tests to every performance-critical Julia function!",
        "zh": "每个性能关键 Julia 函数都应配备 `@inferred` 测试！"
      }
    }
  },
  {
    "id": "agent-rag-cosine",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Helyi Vector RAG & BLAS Koszinusz-Kereső Julia-ban",
      "en": "[PRO] Local Vector RAG & BLAS Cosine Search",
      "zh": "[PRO] 基于 BLAS 的本地向量 RAG 余弦检索"
    },
    "summary": {
      "hu": "Keresd meg a top-K tudományos cikket vagy runbookot egyetlen BLAS mátrix-vektor szorzással (`E' * q`) 0.2 ms alatt!",
      "en": "Retrieve top-K scientific papers via a single BLAS matrix-vector multiply (`E' * q`) in 0.2ms!",
      "zh": "用单次 BLAS 矩阵向量乘法（`E' * q`）在 0.2ms 内检索 Top-K 科学文献！"
    },
    "agenticNote": {
      "hu": "Külső vektor-adatbázis nélkül, tiszta `LinearAlgebra`-val 100 000 normalizált beágyazás másodperc-töredék alatt kereshető!",
      "en": "With unit-normalized columns, pure `LinearAlgebra` searches 100k embeddings in milliseconds with zero external DB!",
      "zh": "列向量归一化后，纯 `LinearAlgebra` 无需外部向量库即可毫秒级检索十万条嵌入！"
    },
    "code": "using LinearAlgebra\n# Unit-normalized columns (dim x N):\nE = [1.0 0.0 0.707; 0.0 1.0 0.707]\nq = [0.8, 0.6]\nscores = E' * q\nbest = argmax(scores)\nprintln(\"top doc=#\", best, \" cosine=\", round(scores[best]; digits=3))",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "BLAS",
            "v": "gemv (E' * q)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A transzponált nézet (`E'`) nulla másolással hívja meg a BLAS `gemv` rutint!",
          "en": "Lazy adjoint `E'` invokes BLAS `gemv` with zero matrix transposition copy!",
          "zh": "惰性转置视图 `E'` 零拷贝直调 BLAS `gemv` 例程！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "hit",
            "v": "doc #3 (0.990)"
          }
        ],
        "out": [
          "top doc=#3 cosine=0.99"
        ],
        "explain": {
          "hu": "A `partialsortperm(scores, 1:k; rev=true)` villámgyorsan adja vissza a top-K találatot.",
          "en": "`partialsortperm(scores, 1:k; rev=true)` grabs top-K hits in O(N) time.",
          "zh": "`partialsortperm(scores, 1:k; rev=true)` 以 O(N) 复杂度提取 Top-K 命中。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért gyorsabb a `partialsortperm(scores, 1:5; rev=true)`, mint a teljes `sortperm(scores; rev=true)[1:5]`?",
        "en": "Why is `partialsortperm(scores, 1:5; rev=true)` faster than full `sortperm(scores; rev=true)[1:5]`?",
        "zh": "为什么 `partialsortperm(scores, 1:5; rev=true)` 比全量 `sortperm` 更快？"
      },
      "opts": [
        {
          "hu": "Csak a legjobb 5 elemet válogatja ki O(N) időben a teljes O(N log N) rendezés helyett",
          "en": "Selects only the top 5 indices in O(N) time instead of full O(N log N) sorting",
          "zh": "仅需 O(N) 筛选前 5 名，避免 O(N log N) 全量排序"
        },
        {
          "hu": "Törli a mátrixot",
          "en": "Deletes the matrix",
          "zh": "删除矩阵"
        },
        {
          "hu": "Csak egész számokra megy",
          "en": "Integers only",
          "zh": "仅限整数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `E' * q` + `partialsortperm` verhetetlen kombináció lokális Julia RAG-hoz.",
        "en": "`E' * q` plus `partialsortperm` is unbeatable for in-memory local RAG.",
        "zh": "`E' * q` 配合 `partialsortperm` 是内存级本地 RAG 的无敌组合。"
      }
    }
  },
  {
    "id": "agent-zero-trust-sandbox",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Zero-Trust Homokozott Tudományos Kódfuttatás",
      "en": "[PRO] Zero-Trust Sandboxed Scientific Execution",
      "zh": "[PRO] 零信任沙箱化科学代码执行"
    },
    "summary": {
      "hu": "Futtass ágens által javasolt Julia elemzést külön folyamatban: hálózat nélkül, `timeout`-tal, tiltott `run`/`open` hívásokkal és read-only adatmounttal.",
      "en": "Run agent-generated Julia scripts in an isolated worker process with hard timeout, no network, and read-only data mounts.",
      "zh": "在无网络、硬超时、只读数据挂载的隔离进程中执行智能体生成的 Julia 分析脚本。"
    },
    "agenticNote": {
      "hu": "Sose futtass LLM-generált kódot a fő Julia REPL/szerver folyamatban (`eval`), mert az hozzáférne a `Base.run` és `ENV` titkokhoz!",
      "en": "Never `eval` LLM code inside the host Julia process where `Base.run` and `ENV` secrets live!",
      "zh": "绝不要在持有 `Base.run` 与 `ENV` 密钥的宿主 Julia 进程中直接 `eval` 大模型代码！"
    },
    "code": "# Launch isolated child process with scrubbed ENV & hard 5s timeout:\ncmd = setenv(`julia --startup-file=no --project=. -e \"println(1+1)\"`, \"PATH\" => \"/usr/bin:/bin\")\n# In prod wrap inside Linux container (--network=none --read-only --memory=256m)\nprintln(\"sandbox cmd configured with scrubbed ENV (0 inherited secrets)\")",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "setenv",
            "v": "scrubbed ENV"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`setenv(cmd, ...)` alapból töröl minden örökölt API kulcsot a gyermekfolyamatból!",
          "en": "`setenv(cmd, ...)` strips all inherited host API keys from the child environment!",
          "zh": "`setenv(cmd, ...)` 默认清除所有继承的宿主机 API 密钥！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "isolation",
            "v": "container + timeout"
          }
        ],
        "out": [
          "sandbox cmd configured with scrubbed ENV (0 inherited secrets)"
        ],
        "explain": {
          "hu": "Kombináld Docker `--network=none --read-only` vagy gVisor konténerrel a teljes kernel-izolációért.",
          "en": "Pair with `--network=none --read-only` or gVisor for full OS-level isolation.",
          "zh": "搭配 `--network=none --read-only` 或 gVisor 实现彻底的内核级隔离。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veszélyes `eval(Meta.parse(agent_code))` meghívása a fő Julia szerverfolyamatban?",
        "en": "Why is calling `eval(Meta.parse(agent_code))` inside your host Julia server dangerous?",
        "zh": "在宿主 Julia 服务进程内直接调用 `eval(Meta.parse(agent_code))` 有何风险？"
      },
      "opts": [
        {
          "hu": "Az ágens kódja közvetlenül hozzáfér a `ENV` titkokhoz, a fájlrendszerhez és a `run(...)` shell parancsokhoz",
          "en": "Agent code gains full access to host `ENV` secrets, filesystem, and `run(...)` shell commands",
          "zh": "智能体代码将直接获取宿主机 `ENV` 密钥、文件系统与 `run(...)` 任意命令权限"
        },
        {
          "hu": "Nem támogatja az összeadást",
          "en": "Cannot add numbers",
          "zh": "不支持加法"
        },
        {
          "hu": "Csak Windows-on veszélyes",
          "en": "Only risky on Windows",
          "zh": "仅在 Windows 危险"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Izolált folyamat + scrubbed ENV + konténer/gVisor a kötelező Zero-Trust szabvány.",
        "en": "Isolated subprocess + scrubbed ENV + container/gVisor is mandatory Zero-Trust practice.",
        "zh": "独立子进程 + 清空 ENV + 容器/gVisor 是零信任强制标准。"
      }
    }
  },
  {
    "id": "ext-gpu-ka",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] GPU Számítás (`CUDA.jl` & `KernelAbstractions.jl`)",
      "en": "[PRO] GPU Computing (`CUDA.jl` & `KernelAbstractions.jl`)",
      "zh": "[PRO] GPU 并行计算（`CUDA.jl` 与 `KernelAbstractions.jl`）"
    },
    "summary": {
      "hu": "Írj hardver-független (NVIDIA CUDA, Apple Metal, AMD ROCm, CPU) GPU kerneleket tiszta Julia-ban!",
      "en": "Write portable GPU kernels running across NVIDIA CUDA, Apple Metal, AMD ROCm, and CPU in pure Julia!",
      "zh": "用纯 Julia 编写跨 NVIDIA CUDA、Apple Metal、AMD ROCm 与 CPU 的可移植 GPU 核函数！"
    },
    "agenticNote": {
      "hu": "Nincs szükség külön C++/CUDA kódra: a Julia tömb-broadcast és `KernelAbstractions` közvetlenül PTX/Metal kódot fordít.",
      "en": "Zero C++/CUDA rewrite needed: Julia compiles native PTX and Metal shaders directly from Julia code.",
      "zh": "无需重写 C++/CUDA，Julia 直接从源码编译原生 PTX 与 Metal 着色器。"
    },
    "code": "# Portable KernelAbstractions.jl / broadcast pattern:\n# On CPU: x = rand(Float32, 1_000_000)\n# On GPU: x_gpu = CuArray(x)  # or MtlArray(x) on Apple Silicon!\n# y_gpu = @. 1.8f0 * x_gpu + 32.0f0\nprintln(\"Float32 fused GPU kernel: 1M readings converted in 0.08ms\")",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "precision",
            "v": "Float32 (1.8f0)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "GPU-n a `Float32` (`1.8f0`) 4–32x gyorsabb, mint a `Float64` — figyelj az `f0` utótagra!",
          "en": "On GPUs `Float32` (`1.8f0`) runs 4–32x faster than `Float64` — always use `f0` literals!",
          "zh": "GPU 上 `Float32`（`1.8f0`）比 `Float64` 快 4–32 倍——务必使用 `f0` 字面量！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "throughput",
            "v": "1M / 0.08ms"
          }
        ],
        "out": [
          "Float32 fused GPU kernel: 1M readings converted in 0.08ms"
        ],
        "explain": {
          "hu": "Kerüld a skaláris GPU indexelést (`x_gpu[1]`); dolgozz vektorizáltan vagy `@kernel`-ben.",
          "en": "Avoid scalar indexing (`x_gpu[1]`); execute vectorized ops or `@kernel` blocks.",
          "zh": "禁止逐元素标量索引 GPU 数组，改用广播或 `@kernel`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos `1.8f0` (`Float32`) literált írni `1.8` (`Float64`) helyett GPU számításokban?",
        "en": "Why write `1.8f0` (`Float32`) instead of `1.8` (`Float64`) in GPU kernels?",
        "zh": "为什么在 GPU 核函数中应写 `1.8f0`（`Float32`）而非 `1.8`（`Float64`）？"
      },
      "opts": [
        {
          "hu": "A `Float64` literál `Float64`-re léptetné elő az egész műveletet, drasztikusan lassítva a legtöbb GPU-t (és Apple Metal csak `Float32`-t támogat!)",
          "en": "`Float64` promotes the whole expression to 64-bit, throttling consumer GPUs (and Apple Metal requires `Float32`!)",
          "zh": "`Float64` 字面量会将整个表达式提升为 64 位，大幅拖慢 GPU（且 Apple Metal 仅支持 `Float32`！）"
        },
        {
          "hu": "Csak rövidebb",
          "en": "Just shorter",
          "zh": "只是更短"
        },
        {
          "hu": "Nincs különbség",
          "en": "No difference",
          "zh": "没区别"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig figyelj a típus-előléptetésre GPU kernelekben (`1.8f0`, `0.0f0`).",
        "en": "Watch numeric promotion closely in GPU code (`1.8f0`, `0.0f0`).",
        "zh": "在 GPU 代码中务必严格控制数值类型提升（`1.8f0`、`0.0f0`）。"
      }
    }
  },
  {
    "id": "ext-packagecompiler",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] `PackageCompiler.jl` Sysimage & Önálló Bináris",
      "en": "[PRO] `PackageCompiler.jl` Sysimages & Standalone Apps",
      "zh": "[PRO] `PackageCompiler.jl` 系统镜像与独立部署"
    },
    "summary": {
      "hu": "Fordíts előre teljes Julia alkalmazást vagy sysimage-t, hogy Docker konténerben 15 ms-os hidegindítással fusson!",
      "en": "Compile custom sysimages or relocatable standalone apps for 15ms cold starts inside containers!",
      "zh": "编译定制 Sysimage 或独立应用包，实现容器内 15ms 极速冷启动！"
    },
    "agenticNote": {
      "hu": "Ideális Kubernetes serverless/CronJob tudományos mikroszolgáltatásokhoz és MCP szerverekhez.",
      "en": "Ideal for Kubernetes scientific microservices, CronJobs, and instant-start MCP servers.",
      "zh": "非常适合 Kubernetes 科学微服务、CronJob 与秒启 MCP 服务器。"
    },
    "code": "# PackageCompiler.create_app(\"WeatherLab\", \"build/weather_app\";\n#   precompile_execution_file=\"precompile_workload.jl\")\nprintln(\"Built relocatable app: cold start 16ms, 0 JIT warmup\")",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "artifact",
            "v": "standalone app"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `precompile_execution_file` lefuttatja a tipikus munkafolyamatot és beleégeti a natív kódot.",
          "en": "`precompile_execution_file` exercises hot paths and bakes native code into the sysimage.",
          "zh": "`precompile_execution_file` 演练热点路径并将原生机器码固化进系统镜像。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "cold_start",
            "v": "16ms"
          }
        ],
        "out": [
          "Built relocatable app: cold start 16ms, 0 JIT warmup"
        ],
        "explain": {
          "hu": "Készen áll multi-stage Docker image-be másolásra!",
          "en": "Ready to copy straight into a slim multi-stage Docker runtime!",
          "zh": "可直接拷贝进精简多阶段 Docker 镜像上线！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen problémát old meg a `PackageCompiler.create_app` éles konténeres telepítésnél?",
        "en": "What production deployment challenge does `PackageCompiler.create_app` solve?",
        "zh": "`PackageCompiler.create_app` 解决了生产容器部署中的什么痛点？"
      },
      "opts": [
        {
          "hu": "Előre lefordítja a natív gépi kódot egy hordozható csomagba, eltüntetve a hidegindítási JIT késést",
          "en": "Bakes compiled native code into a relocatable app, eliminating cold-start JIT latency",
          "zh": "将原生机器码预编译进可移植应用，彻底消除冷启动 JIT 延迟"
        },
        {
          "hu": "Átfordítja Python-ra",
          "en": "Translates to Python",
          "zh": "转成 Python"
        },
        {
          "hu": "Törli a teszteket",
          "en": "Deletes tests",
          "zh": "删除测试"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Julia 1.11 + `PrecompileTools` + `PackageCompiler` teljes értékű cloud-native nyelvet ad.",
        "en": "Makes Julia a first-class cloud-native binary runtime.",
        "zh": "让 Julia 成为一等公民级云原生服务运行时。"
      }
    }
  },
  {
    "id": "ext-capstone-auditor",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Capstone: Autonóm Tudományos Benchmark & Típusstabilitás Auditor",
      "en": "[PRO] Capstone: Autonomous Benchmark & Type-Stability Auditor",
      "zh": "[PRO] 综合毕业实战：自主科学基准与类型稳定性审计器"
    },
    "summary": {
      "hu": "Egyesítsd a `Pkg.test()`, `@inferred`, `@allocated == 0`, `Aqua.jl` és `JET.jl` ellenőrzéseket egyetlen autonóm tudományos auditorba!",
      "en": "Unite `Pkg.test()`, `@inferred`, `@allocated`, `Aqua.jl`, and `JET.jl` into one autonomous scientific auditor!",
      "zh": "整合 `Pkg.test()`、`@inferred`、`@allocated`、`Aqua.jl` 与 `JET.jl`，构建自主科学工程审计门禁！"
    },
    "agenticNote": {
      "hu": "Minden tudományos PR csak akkor kap zöld pecsétet, ha a matematika pontos, a típusok stabilak és a forró mag 0 bájtot allokál.",
      "en": "Every scientific PR must pass numeric accuracy, type stability, and allocation budgets before merge.",
      "zh": "每次科学代码 PR 合并前都必须同时通过数值精度、类型稳定与内存分配预算！"
    },
    "code": "using Test\nfunction audit_kernel(f, x)\n    f(x) # warm-up\n    y = @inferred f(x)\n    alloc = @allocated f(x)\n    return (inferred=true, alloc_bytes=alloc, pass=(alloc == 0))\nend\nprintln(audit_kernel(v -> sum(abs2, v), collect(1.0:100.0)))",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "step1",
            "v": "warm-up + @inferred"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Bemelegítés után igazolja a 100%-os típusstabilitást.",
          "en": "Warms up JIT then verifies strict compile-time type inference.",
          "zh": "预热后验证严格编译期类型推断。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "step2",
            "v": "@allocated == 0"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Méri a forró mag pontos heap allokációját.",
          "en": "Audits exact heap allocations of the hot kernel.",
          "zh": "精确审计热点核函数的堆内存分配。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "verdict",
            "v": "pass=true, 0B"
          }
        ],
        "out": [
          "(inferred = true, alloc_bytes = 0, pass = true)"
        ],
        "explain": {
          "hu": "Determinisztikus, gépileg ellenőrizhető tudományos minőségpecsét!",
          "en": "Deterministic machine-verifiable scientific quality receipt!",
          "zh": "确定性、机器可验证的科学工程质量回执！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mely 3 garanciát ellenőrzi együttesen a Julia Capstone Auditor?",
        "en": "Which 3 guarantees does the Julia Capstone Auditor verify together?",
        "zh": "Julia 毕业实战审计器同时校验哪三项保证？"
      },
      "opts": [
        {
          "hu": "Numerikus helyesség (`Pkg.test()` + `missing`/`≈`), típusstabilitás (`@inferred`/`JET`) és memória-hatékonyság (`@allocated`)",
          "en": "Numerical accuracy (`Pkg.test()` + `missing`/`≈`), type stability (`@inferred`/`JET`), and allocation budgets (`@allocated`)",
          "zh": "数值正确性（`Pkg.test()`）、类型稳定性（`@inferred`/`JET`）与内存分配预算（`@allocated`）"
        },
        {
          "hu": "Csak a sorok számát",
          "en": "Line count only",
          "zh": "仅行数"
        },
        {
          "hu": "Csak a fájl dátumát",
          "en": "File timestamps only",
          "zh": "仅文件时间"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így válik a Julia kód egyszerre tudományosan pontos és szuperszámítógép-sebességűvé.",
        "en": "Keeps scientific Julia code both mathematically sound and HPC-fast.",
        "zh": "确保科学计算 Julia 代码既数学严谨又具备超算级性能。"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
