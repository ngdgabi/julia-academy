window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "hello-jit",
    "num": 1,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Hello, Julia 1.11 és LLVM JIT fordítás",
      "en": "Hello, Julia 1.11 & LLVM JIT Compilation",
      "zh": "你好，Julia 1.11 与 LLVM 即时编译"
    },
    "summary": {
      "hu": "Írj Python-szerűen tömör kódot, amely C-sebességű natív gépi kóddá fordul LLVM-mel.",
      "en": "Write expressive high-level code that LLVM compiles to native C-speed machine instructions.",
      "zh": "用如 Python 般简洁的语法写出经 LLVM 编译的 C 级原生机器码。"
    },
    "agenticNote": {
      "hu": "A kétnyelvű probléma megszűnik: a tudományos szimuláció ÉS az AI ágens vezérlőhurok egyaránt 100% Julia lehet.",
      "en": "Solves the two-language problem: scientific simulation AND agent orchestration live in one fast language.",
      "zh": "彻底解决双语言难题：科学仿真与智能体编排均可用同一门高性能语言完成。"
    },
    "code": "greet(name::String) = \"Hello, $name from Julia $(VERSION)!\"\nprintln(greet(\"SciML\"))",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "method",
            "v": "greet(::String)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A rövid függvény-definíció típus-specializált LLVM kódot fordít az első híváskor.",
          "en": "One-line function compiles specialized native LLVM code on first call.",
          "zh": "单行函数定义在首次调用时由 LLVM 编译为特化原生机器码。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "VERSION",
            "v": "1.11.x"
          }
        ],
        "out": [
          "Hello, SciML from Julia 1.11.2!"
        ],
        "explain": {
          "hu": "A `$name` és `$(VERSION)` sztring-interpoláció közvetlenül beágyazza az értékeket.",
          "en": "`$name` and `$(VERSION)` interpolate values cleanly into strings.",
          "zh": "`$name` 与 `$(VERSION)` 直接完成字符串插值。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért gyors a Julia az értelmezett szkriptnyelvekkel szemben?",
        "en": "Why does Julia achieve C-like performance despite dynamic syntax?",
        "zh": "为什么 Julia 拥有动态语法却能达到 C 语言级性能？"
      },
      "opts": [
        {
          "hu": "Az LLVM JIT minden konkrét argumentum-típusra specializált natív gépi kódot fordít",
          "en": "LLVM JIT-compiles type-specialized native machine code for concrete argument types",
          "zh": "LLVM 会针对具体参数类型即时编译高度特化的原生机器码"
        },
        {
          "hu": "Kihagyja a számításokat",
          "en": "Skips calculations",
          "zh": "跳过计算"
        },
        {
          "hu": "Csak egész számokat ismer",
          "en": "Only supports integers",
          "zh": "只支持整数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A típus-specializáció + LLVM optimalizáció adja a Julia híres sebességét.",
        "en": "Type specialization paired with LLVM optimization powers Julia's speed.",
        "zh": "类型特化配合 LLVM 优化是 Julia 高性能的核心秘密。"
      }
    }
  },
  {
    "id": "missing-vs-nothing",
    "num": 2,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`missing` vs `nothing` vs `0.0` (Adattudományi precizitás)",
      "en": "`missing` vs `nothing` vs `0.0`",
      "zh": "`missing`、`nothing` 与 `0.0` 的严格区分"
    },
    "summary": {
      "hu": "Különítsd el a statisztikai hiányzó adatot (`missing`), a vezérlési ürességet (`nothing`) és a valódi `0.0` mérést!",
      "en": "Distinguish statistical missing data (`missing`), software absence (`nothing`), and real `0.0` measurements!",
      "zh": "严格区分统计缺失值（`missing`）、程序空值（`nothing`）与真实读数 `0.0`！"
    },
    "agenticNote": {
      "hu": "A Julia beépített `missing` értéke háromértékű logikával terjed — sosem cseréli le csendben 0-ra az offline szenzort!",
      "en": "Julia's built-in `missing` propagates with three-valued logic — never silently substituting 0!",
      "zh": "Julia 原生 `missing` 遵循三值逻辑传播，绝不会静默把离线传感器变成 0！"
    },
    "code": "temps = Union{Float64, Missing}[-7.0, 0.0, missing]\nprintln(\"raw sum = \", sum(temps))\nprintln(\"online sum = \", sum(skipmissing(temps)))",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "eltype",
            "v": "Union{Float64, Missing}"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kis `Union{Float64, Missing}` típus-szétbontással (union-splitting) nulla-allokációsan gyors Julia-ban!",
          "en": "Small `Union{Float64, Missing}` arrays stay blazing fast via LLVM union-splitting!",
          "zh": "小型联合类型 `Union{Float64, Missing}` 借助 union-splitting 保持极高性能！"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "sum",
            "v": "missing"
          }
        ],
        "out": [
          "raw sum = missing"
        ],
        "explain": {
          "hu": "`-7.0 + 0.0 + missing === missing` — a hiányzó adat nem mérgezhető csendben 0-val!",
          "en": "`-7.0 + 0.0 + missing === missing` — missing values propagate honestly!",
          "zh": "`-7.0 + 0.0 + missing === missing`，缺失值诚实传播绝不隐瞒！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "skipmissing",
            "v": "[-7.0, 0.0]"
          }
        ],
        "out": [
          "raw sum = missing",
          "online sum = -7.0"
        ],
        "explain": {
          "hu": "`skipmissing` lusta iterátor: kizárja `missing`-et és megőrzi `0.0`-t!",
          "en": "`skipmissing` lazily drops `missing` while keeping exact `0.0`!",
          "zh": "`skipmissing` 惰性跳过 `missing` 并完整保留 `0.0`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mire való a `missing` és mire a `nothing` Julia-ban?",
        "en": "What is the semantic difference between `missing` and `nothing` in Julia?",
        "zh": "在 Julia 中 `missing` 与 `nothing` 在语义上有何区别？"
      },
      "opts": [
        {
          "hu": "`missing` statisztikai/szenzor hiányzó adat (`1 + missing === missing`); `nothing` programozási 'nincs visszatérési érték'",
          "en": "`missing` represents missing data (`1 + missing === missing`); `nothing` represents absence of a software value",
          "zh": "`missing` 表示统计或传感器缺失数据；`nothing` 表示程序层面的无返回值"
        },
        {
          "hu": "Mindkettő egyenlő `0`-val",
          "en": "Both equal `0`",
          "zh": "两者都等于 `0`"
        },
        {
          "hu": "Nincs különbség",
          "en": "No difference",
          "zh": "没有区别"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Julia első osztályú `missing` típusa a tudományos adatfeldolgozás egyik legnagyobb erőssége.",
        "en": "First-class `missing` is a superpower of Julia for reliable scientific telemetry.",
        "zh": "一等公民 `missing` 是 Julia 科学遥测可靠性的核心优势。"
      }
    }
  },
  {
    "id": "arrays-colmajor",
    "num": 3,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "1-alapú indexelés és oszlopfolytonos (Column-Major) tömbök",
      "en": "1-Based Indexing & Column-Major Arrays",
      "zh": "1 起始索引与列主序（Column-Major）数组"
    },
    "summary": {
      "hu": "Járd be a mátrixokat oszloponként (`for j in cols, i in rows`) a maximális CPU cache-találatért!",
      "en": "Iterate matrices column-by-column (`for j in axes(A,2), i in axes(A,1)`) for peak L1 cache speed!",
      "zh": "按列遍历矩阵（`for j in axes(A,2), i in axes(A,1)`）以获得极致 L1 缓存命中率！"
    },
    "agenticNote": {
      "hu": "A helyes memóriabejárás 5–10x gyorsulást ad tudományos szimulációknál és helyi vektor-RAG keresésnél!",
      "en": "Column-major traversal yields 5–10x speedups in physics sims and local vector RAG dot products!",
      "zh": "列主序遍历可为物理仿真与本地向量 RAG 检索带来 5–10 倍提速！"
    },
    "code": "A = [1.0 2.0; 3.0 4.0]\ns = 0.0\nfor j in axes(A, 2), i in axes(A, 1)\n    s += A[i, j]\nend\nprintln(\"col-major sum = \", s)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "memory",
            "v": "[1, 3, 2, 4]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Julia-ban (ahogy Fortranban és MATLAB-ban) az oszlopok egymás mellett fekszenek a RAM-ban.",
          "en": "Like Fortran and MATLAB, Julia stores matrix columns contiguously in RAM.",
          "zh": "与 Fortran/MATLAB 一致，Julia 将矩阵各列在内存中连续存放。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "inner loop",
            "v": "i (row index)"
          }
        ],
        "out": [
          "col-major sum = 10.0"
        ],
        "explain": {
          "hu": "A belső ciklus (`i`) lépteti az első indexet, így a CPU szekvenciálisan olvassa a cache-sorokat!",
          "en": "Varying the first index `i` fastest gives contiguous stride-1 cache access!",
          "zh": "最内层循环变化第一维 `i`，实现步长为 1 的连续缓存读取！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik indexet érdemes a legbelső ciklusban léptetni `A[i, j]` Julia mátrix esetén?",
        "en": "Which index should vary fastest in the innermost loop for a Julia matrix `A[i, j]`?",
        "zh": "遍历 Julia 矩阵 `A[i, j]` 时，最内层循环应优先变化哪个索引？"
      },
      "opts": [
        {
          "hu": "Az első indexet (`i`), mert a Julia oszlopfolytonos (column-major)",
          "en": "The first index (`i`), because Julia arrays are column-major",
          "zh": "第一维索引（`i`），因为 Julia 数组采用列主序存储"
        },
        {
          "hu": "A második indexet (`j`)",
          "en": "The second index (`j`)",
          "zh": "第二维索引（`j`）"
        },
        {
          "hu": "Mindegy",
          "en": "Order never matters",
          "zh": "顺序无所谓"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Használj `axes(A, 1)` és `axes(A, 2)` iterátorokat a generikus index-biztonságért.",
        "en": "Pair column-major order with `axes(A, d)` for safe generic indexing.",
        "zh": "配合 `axes(A, d)` 兼顾高速缓存与通用索引安全。"
      }
    }
  },
  {
    "id": "broadcasting-fusion",
    "num": 4,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Pont-műveletek (`f.(x)`) és `@.` ciklus-fúzió",
      "en": "Dot Broadcasting (`f.(x)`) & `@.` Loop Fusion",
      "zh": "点广播（`f.(x)`）与 `@.` 循环融合"
    },
    "summary": {
      "hu": "Fuzionálj több vektor-műveletet egyetlen allokációmentes ciklusba `y .= a .* x .+ b` vagy `@.` makróval.",
      "en": "Fuse chained elementwise math into one zero-allocation loop with `@. y = a * x + b`.",
      "zh": "用 `@. y = a * x + b` 将链式逐元素运算融合为单次零分配循环。"
    },
    "agenticNote": {
      "hu": "NumPy-val szemben a Julia fúzió nem hoz létre ideiglenes köztes tömböket — milliós szenzor-vektorokon hatalmas RAM-megtakarítás!",
      "en": "Unlike NumPy, Julia loop fusion creates zero temporary arrays — saving gigabytes on sensor telemetry!",
      "zh": "与 NumPy 不同，Julia 循环融合零临时数组分配，在大规模遥测计算中节省数 GB 内存！"
    },
    "code": "x = [0.0, -4.0, 10.0]\ny = similar(x)\n@. y = 1.8 * x + 32.0   # Celsius -> Fahrenheit, 0 temp allocs!\nprintln(y)",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "y",
            "v": "preallocated buffer"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`similar(x)` előre lefoglalja a célvektort.",
          "en": "`similar(x)` preallocates the destination vector once.",
          "zh": "`similar(x)` 预先分配目标缓冲区。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "fused",
            "v": "1 loop, 0 allocs"
          }
        ],
        "out": [
          "[32.0, 24.8, 50.0]"
        ],
        "explain": {
          "hu": "Az `@.` minden operátort pontozottá alakít (` .= `, `.*`, `.+`), és a fordító 1etlen SIMD ciklussá fuzionálja!",
          "en": "`@.` dots every op and LLVM fuses them into one SIMD loop with zero temporaries!",
          "zh": "`@.` 自动广播所有运算符，LLVM 将其融合为单趟零分配 SIMD 循环！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért takarít meg memóriát a `y .= 1.8 .* x .+ 32.0` Julia-ban?",
        "en": "Why does `y .= 1.8 .* x .+ 32.0` save memory in Julia?",
        "zh": "为什么 `y .= 1.8 .* x .+ 32.0` 在 Julia 中能大幅省内存？"
      },
      "opts": [
        {
          "hu": "A fordító egyetlen helyben futó ciklusba fuzionálja a műveleteket köztes tömbök allokálása nélkül",
          "en": "The compiler fuses all operations into a single in-place loop with zero temporary arrays",
          "zh": "编译器将所有运算融合为单次原地循环，不分配任何中间临时数组"
        },
        {
          "hu": "Kerekíti a számokat egészre",
          "en": "Truncates floats to ints",
          "zh": "把浮点截断为整数"
        },
        {
          "hu": "Elhagyja a szorzást",
          "en": "Skips multiplication",
          "zh": "跳过乘法"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez a szintaktikai loop-fusion a Julia tudományos teljesítményének egyik alappillére.",
        "en": "Syntactic loop fusion is a cornerstone of Julia's numerical speed.",
        "zh": "语法级循环融合是 Julia 数值计算速度的支柱之一。"
      }
    }
  },
  {
    "id": "structs-immutable",
    "num": 5,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Immutábilis `struct`-ok és Konkrét Mezőtípusok",
      "en": "Immutable `struct`s & Concrete Field Types",
      "zh": "不可变 `struct` 与具体字段类型"
    },
    "summary": {
      "hu": "Mindig konkrét mezőtípusokat adj meg `struct`-okban (`Float64`, ne absztrakt `Real`!), hogy a heap helyett regiszterben/stacken éljenek.",
      "en": "Always type `struct` fields concretely (or parametrically `T<:Real`) instead of abstract `Real`!",
      "zh": "始终为 `struct` 声明具体或参数化类型（`T<:Real`），避免抽象字段导致堆装箱！"
    },
    "agenticNote": {
      "hu": "Az immutábilis konkrét structok tömbben egymás mellett, mutató-indirekció nélkül tárolódnak — villámgyors telemetria!",
      "en": "Arrays of concrete immutable structs store inline without pointer chasing!",
      "zh": "具体不可变结构体数组在内存中连续平铺存放，零指针跳转！"
    },
    "code": "struct Station{T<:Real}\n    name::String\n    temp::Union{T, Missing}\nend\ns = Station(\"Hill\", 0.0)\nprintln(s.name, \" => \", s.temp)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "param",
            "v": "T<:Real"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A parametrikus `Station{T<:Real}` rugalmas (`Int`, `Float64`, `Float32`), mégis minden példányban konkrét típusú!",
          "en": "Parametric `Station{T<:Real}` stays generic yet compiles to concrete layout per `T`!",
          "zh": "参数化 `Station{T<:Real}` 既保持泛型灵活，又为每种 `T` 生成具体内存布局！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "type",
            "v": "Station{Float64}"
          }
        ],
        "out": [
          "Hill => 0.0"
        ],
        "explain": {
          "hu": "`Station(\"Hill\", 0.0)` automatikusan `Station{Float64}` típusra specializálódik.",
          "en": "`Station(\"Hill\", 0.0)` specializes automatically to `Station{Float64}`.",
          "zh": "自动特化为具体类型 `Station{Float64}`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért lassú `struct Bad; x::Real; end` Julia-ban a `struct Good{T<:Real}; x::T; end` helyett?",
        "en": "Why is `struct Bad; x::Real; end` slow in Julia compared to `struct Good{T<:Real}; x::T; end`?",
        "zh": "为什么 `struct Bad; x::Real; end` 比 `struct Good{T<:Real}; x::T; end` 慢得多？"
      },
      "opts": [
        {
          "hu": "Az absztrakt `Real` mező heap-allokált dobozolást (boxing) és futásidejű dispatch-t kényszerít ki",
          "en": "Abstract field `Real` forces heap boxing and dynamic dispatch on every access",
          "zh": "抽象字段 `Real` 会强制堆装箱并在每次访问时触发动态分派"
        },
        {
          "hu": "Nem fordul le",
          "en": "Fails to parse",
          "zh": "无法解析"
        },
        {
          "hu": "Törli az `x` mezőt",
          "en": "Drops field `x`",
          "zh": "会丢弃字段 `x`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Parametrikus structok = 100% generikus kód + 100% C-szintű memóriaelrendezés.",
        "en": "Parametric structs deliver full genericity with C-grade inline memory layout.",
        "zh": "参数化结构体兼得泛型优雅与 C 级连续内存布局。"
      }
    }
  },
  {
    "id": "views-allocs",
    "num": 6,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`@views` nulla-allokációs szeletek",
      "en": "Zero-Allocation Slices with `@views`",
      "zh": "用 `@views` 实现零分配数组切片"
    },
    "summary": {
      "hu": "Julia-ban `A[:, 1]` másolatot készít — használj `@views` makrót, hogy memóriaallokáció nélkül hivatkozz az oszlopra!",
      "en": "Standard `A[:, 1]` copies memory in Julia — add `@views` to create a zero-allocation view!",
      "zh": "Julia 中普通切片 `A[:, 1]` 会拷贝内存——加上 `@views` 即可零分配创建视图！"
    },
    "agenticNote": {
      "hu": "Iteratív numerikus megoldókban és RAG vektor-összehasonlításban a `@views` drámaian csökkenti a GC terhelést.",
      "en": "In iterative solvers and RAG cosine loops, `@views` eliminates GC pauses entirely.",
      "zh": "在迭代求解器与 RAG 余弦检索中，`@views` 彻底消除 GC 停顿。"
    },
    "code": "M = [1.0 10.0; 2.0 20.0; 3.0 30.0]\n@views col2 = M[:, 2]\nprintln(\"view sum = \", sum(col2))",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "allocs",
            "v": "0 bytes (SubArray)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`@views` `SubArray`-t ad vissza, amely közvetlenül `M` memóriájába mutat.",
          "en": "`@views` creates a lightweight `SubArray` pointing directly into `M`.",
          "zh": "`@views` 返回直接指向原矩阵内存的轻量 `SubArray`。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "sum",
            "v": "60.0"
          }
        ],
        "out": [
          "view sum = 60.0"
        ],
        "explain": {
          "hu": "Tiszta, gyors összegzés 0 bájt heap másolással.",
          "en": "Fast reduction with zero heap copy.",
          "zh": "零堆内存拷贝完成高效归约。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál alapból az `A[:, 2]` szeletelés `@views` nélkül Julia-ban?",
        "en": "What does `A[:, 2]` do by default in Julia without `@views`?",
        "zh": "在 Julia 中不加 `@views` 直接写 `A[:, 2]` 会发生什么？"
      },
      "opts": [
        {
          "hu": "Új tömböt allokál a heapen és átmásolja az elemeket",
          "en": "Allocates a new array on the heap and copies the slice",
          "zh": "在堆上分配新数组并拷贝切片元素"
        },
        {
          "hu": "Nulla memóriát foglal",
          "en": "Allocates zero memory",
          "zh": "零内存分配"
        },
        {
          "hu": "Törli a 2. oszlopot",
          "en": "Deletes column 2",
          "zh": "删除第 2 列"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Egy egész függvény elé is teheted: `@views function f(A) ... end`.",
        "en": "You can annotate an entire function with `@views function f(A) ... end`.",
        "zh": "甚至可直接修饰整个函数：`@views function f(A) ... end`。"
      }
    }
  },
  {
    "id": "tuples-namedtuples",
    "num": 7,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`NamedTuple` könnyű rekordok és destrukturálás",
      "en": "`NamedTuple` Lightweight Records",
      "zh": "`NamedTuple` 轻量具名元组"
    },
    "summary": {
      "hu": "Használj stack-allokált `NamedTuple`-t `(name=\"Hill\", temp=0.0)` gyors, típusstabil rekordokhoz és visszatérési értékekhez.",
      "en": "Use stack-allocated `NamedTuple`s like `(name=\"Hill\", temp=0.0)` for fast, type-stable records.",
      "zh": "使用栈分配的 `NamedTuple`（如 `(name=\"Hill\", temp=0.0)`）构建类型稳定的轻量记录。"
    },
    "agenticNote": {
      "hu": "A `NamedTuple` sorok alkotják a Julia `Tables.jl` és `DataFrames.jl` ökoszisztéma közös nyelvét.",
      "en": "`NamedTuple` rows are the universal zero-overhead interface across `Tables.jl` and `DataFrames.jl`.",
      "zh": "`NamedTuple` 行是 `Tables.jl` 与 `DataFrames.jl` 生态的零开销通用协议。"
    },
    "code": "rec = (name = \"Hill\", temp = 0.0)\n(; name, temp) = rec\nprintln(\"$name -> $(temp)C\")",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "type",
            "v": "NamedTuple{(:name,:temp)}"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A mezőnevek és típusok a fordítási idejű típus részei — nulla hash-lookup!",
          "en": "Field names and types live in the compile-time type — zero runtime dict lookup!",
          "zh": "字段名与类型编码在编译期类型中，零运行时哈希查找！"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "unpack",
            "v": "name='Hill', temp=0.0"
          }
        ],
        "out": [
          "Hill -> 0.0C"
        ],
        "explain": {
          "hu": "A `(; name, temp) = rec` elegánsan kicsomagolja a mezőket név szerint.",
          "en": "`(; name, temp) = rec` destructures fields cleanly by name.",
          "zh": "`(; name, temp) = rec` 按字段名优雅解构。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért gyorsabb egy `NamedTuple`, mint egy `Dict{Symbol, Any}` kis fix rekordoknál?",
        "en": "Why is a `NamedTuple` dramatically faster than a `Dict{Symbol, Any}` for fixed records?",
        "zh": "处理固定结构小记录时，为何 `NamedTuple` 比 `Dict{Symbol, Any}` 快得多？"
      },
      "opts": [
        {
          "hu": "A mezőnevek és konkrét típusok fordítási időben ismertek, így stacken él hash-keresés nélkül",
          "en": "Field names and concrete types are known at compile time with stack layout and zero hashing",
          "zh": "字段名与具体类型在编译期完全确定，栈上存储且零哈希开销"
        },
        {
          "hu": "Csak számokat tárolhat",
          "en": "Stores numbers only",
          "zh": "只能存数字"
        },
        {
          "hu": "Nem kell hozzá memória",
          "en": "Uses zero bytes",
          "zh": "占零字节"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kerüld a `Dict{String, Any}`-t belső ciklusokban; használj `struct`-ot vagy `NamedTuple`-t!",
        "en": "Avoid `Dict{String, Any}` in hot loops; prefer `struct` or `NamedTuple`!",
        "zh": "热点循环中避免 `Dict{String, Any}`，改用 `struct` 或 `NamedTuple`！"
      }
    }
  },
  {
    "id": "higher-order-do",
    "num": 8,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Magasabbrendű függvények és `do`-blokk erőforrás-kezelés",
      "en": "Higher-Order Functions & `do`-Block Cleanup",
      "zh": "高阶函数与 `do` 代码块资源管理"
    },
    "summary": {
      "hu": "Nyiss meg fájlokat és zárakat `open(...) do io ... end` blokkal, amely kivételnél is garantáltan bezárja őket.",
      "en": "Use `open(...) do io ... end` so files and handles close deterministically even on exceptions.",
      "zh": "用 `open(...) do io ... end` 确保即使抛出异常文件句柄也必定安全关闭。"
    },
    "agenticNote": {
      "hu": "Ugyanez a `do` minta biztosítja a tiszta erőforrás-felszabadítást tudományos kísérlet-futtató ágensekben.",
      "en": "The `do` block guarantees leak-free resource cleanup inside autonomous experiment runners.",
      "zh": "`do` 块保障自主实验智能体的文件与连接零泄漏。"
    },
    "code": "vals = [0.0, -4.0, missing]\nonline = filter(!ismissing, vals)\nprintln(\"count=\", length(online), \" max=\", maximum(online))",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "predicate",
            "v": "!ismissing"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`!ismissing` függvény-kompozíció: minden nem-`missing` elemet megtart (a `0.0`-t is!).",
          "en": "`!ismissing` composes negation onto `ismissing`, preserving `0.0` cleanly!",
          "zh": "`!ismissing` 组合谓词，剔除 `missing` 并完整保留 `0.0`！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "max",
            "v": "0.0"
          }
        ],
        "out": [
          "count=2 max=0.0"
        ],
        "explain": {
          "hu": "A `0.0` pontosan megnyeri a maximumot `-4.0`-gyel szemben.",
          "en": "`0.0` wins `maximum` over `-4.0` cleanly.",
          "zh": "`0.0` 在 `maximum` 中准确胜过 `-4.0`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a `!ismissing` kifejezés a `filter(!ismissing, vals)` hívásban?",
        "en": "What does `!ismissing` create in `filter(!ismissing, vals)`?",
        "zh": "`filter(!ismissing, vals)` 中的 `!ismissing` 生成了什么？"
      },
      "opts": [
        {
          "hu": "Egy új predikátum-függvényt, amely minden nem-`missing` elemre `true`-t ad",
          "en": "A composed predicate function returning `true` for every non-`missing` element",
          "zh": "一个新的组合谓词函数，对所有非 `missing` 元素返回 `true`"
        },
        {
          "hu": "Szintaktikai hibát",
          "en": "Syntax error",
          "zh": "语法错误"
        },
        {
          "hu": "Átírja a tömböt 0-ra",
          "en": "Zeroes the array",
          "zh": "将数组清零"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Julia első osztályú függvény-operátorai (`!f`, `f ∘ g`) rendkívül tömörek és gyorsak.",
        "en": "Julia's function combinators (`!f`, `f ∘ g`) compile down to zero-overhead inlined code.",
        "zh": "Julia 的函数组合子（`!f`、`f ∘ g`）可内联为零开销机器码。"
      }
    }
  },
  {
    "id": "pkg-environments",
    "num": 9,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`Pkg`, `Project.toml` és `Manifest.toml` reprodukálhatóság",
      "en": "`Pkg`, `Project.toml` & `Manifest.toml`",
      "zh": "`Pkg`、`Project.toml` 与确定性依赖复现"
    },
    "summary": {
      "hu": "Tartsd minden projektedet izolált környezetben (`--project`), pontosan rögzített `Manifest.toml` verziókkal.",
      "en": "Isolate every project via `--project` with exact cryptographic tree-hashes in `Manifest.toml`.",
      "zh": "通过 `--project` 隔离环境，并以 `Manifest.toml` 锁定精确依赖树哈希。"
    },
    "agenticNote": {
      "hu": "A `julia --project -e 'using Pkg; Pkg.test()'` egyetlen determinisztikus parancs minden ágens-kapuhoz.",
      "en": "`julia --project -e 'using Pkg; Pkg.test()'` is the canonical verification command for Julia agents.",
      "zh": "`julia --project -e 'using Pkg; Pkg.test()'` 是 Julia 智能体最标准的校验门禁命令。"
    },
    "code": "# Project.toml\nname = \"WeatherLab\"\nuuid = \"a1b2c3d4-0000-4000-8000-000000004219\"\n[deps]\nJSON3 = \"0f8b85d8-7281-11e9-16c2-39a750bddbf1\"\n[compat]\njulia = \"1.11\"",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "deps",
            "v": "UUID pinned"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Project.toml` közvetlen függőségeket és `[compat]` korlátokat tárol.",
          "en": "`Project.toml` records direct dependencies and `[compat]` bounds.",
          "zh": "`Project.toml` 记录直接依赖与 `[compat]` 版本约束。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "manifest",
            "v": "bit-exact"
          }
        ],
        "out": [
          "Activating project `WeatherLab` -> Pkg.test(): 12/12 passed"
        ],
        "explain": {
          "hu": "A `Manifest.toml` biztosítja, hogy 2 év múlva is pontosan ugyanazok a csomagok fussanak.",
          "en": "`Manifest.toml` guarantees bit-exact reproducibility years later.",
          "zh": "`Manifest.toml` 确保数年后仍能比特级复现同一依赖树。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik két fájl garantálja egy Julia tudományos projekt 100%-os reprodukálhatóságát?",
        "en": "Which two files guarantee 100% reproducible dependencies in a Julia project?",
        "zh": "哪两个文件保证 Julia 科学项目 100% 依赖可复现？"
      },
      "opts": [
        {
          "hu": "`Project.toml` és `Manifest.toml`",
          "en": "`Project.toml` and `Manifest.toml`",
          "zh": "`Project.toml` 与 `Manifest.toml`"
        },
        {
          "hu": "`README.md` és `LICENSE`",
          "en": "`README.md` and `LICENSE`",
          "zh": "`README.md` 与 `LICENSE`"
        },
        {
          "hu": "`main.jl` és `.gitignore`",
          "en": "`main.jl` and `.gitignore`",
          "zh": "`main.jl` 与 `.gitignore`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Alkalmazásokban és cikkekben mindig commitold mindkettőt!",
        "en": "Commit both files for apps, papers, and agent workspaces!",
        "zh": "应用、论文复现包与智能体工程库务必同时提交这两个文件！"
      }
    }
  },
  {
    "id": "unit-testing-julia",
    "num": 10,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`Test.@testset` és `@test` lefedettség",
      "en": "`Test.@testset` & `@test` Suites",
      "zh": "`Test.@testset` 与 `@test` 单元测试"
    },
    "summary": {
      "hu": "Írj kifejező tesztcsoportokat `using Test`, `@test`, `@test_throws` és `isequal(..., missing)` makrókkal.",
      "en": "Write clean test suites with `using Test`, `@test`, `@test_throws`, and `isequal(..., missing)`.",
      "zh": "用 `using Test`、`@test`、`@test_throws` 与 `isequal(..., missing)` 编写严谨测试。"
    },
    "agenticNote": {
      "hu": "Figyelj a csapdára: `missing == missing` eredménye `missing`, NEM `true` — tesztekben mindig `isequal` vagy `ismissing` kell!",
      "en": "Watch out: `missing == missing` returns `missing`, NOT `true` — always use `ismissing` or `isequal` in `@test`!",
      "zh": "注意陷阱：`missing == missing` 返回 `missing` 而非 `true`——测试中必须用 `ismissing` 或 `isequal`！"
    },
    "code": "using Test\n@testset \"Weather missing semantics\" begin\n    @test ismissing(missing + 1)\n    @test isequal(missing, missing)\n    @test 0.0 !== missing\nend",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "missing+1",
            "v": "missing"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`ismissing` mindig `Bool` (`true`/`false`) értéket ad a `@test` makrónak.",
          "en": "`ismissing` returns strict `Bool` for `@test`.",
          "zh": "`ismissing` 为 `@test` 返回严格布尔值。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "isequal",
            "v": "true"
          }
        ],
        "out": [
          "Test Summary: Weather missing semantics | Pass: 3 | Total: 3"
        ],
        "explain": {
          "hu": "`isequal(missing, missing)` `true`, szemben a `==`-vel.",
          "en": "`isequal(missing, missing)` is `true`, unlike three-valued `==`.",
          "zh": "`isequal(missing, missing)` 为 `true`，区别于三值 `==`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért hibás `@test x == missing` egy Julia tesztben?",
        "en": "Why does `@test x == missing` error in Julia?",
        "zh": "为什么 Julia 测试中写 `@test x == missing` 会报错？"
      },
      "opts": [
        {
          "hu": "Mert `missing == missing` eredménye `missing` (nem `Bool`), amit a `@test` elutasít — használj `@test ismissing(x)`-et!",
          "en": "Because `missing == missing` evaluates to `missing` (not `Bool`); use `@test ismissing(x)`!",
          "zh": "因为 `missing == missing` 求值为 `missing`（非布尔值），必须用 `@test ismissing(x)`！"
        },
        {
          "hu": "Mert a `missing` nem létezik",
          "en": "`missing` doesn't exist",
          "zh": "`missing` 不存在"
        },
        {
          "hu": "Mert a `@test` csak számokat ért",
          "en": "`@test` only checks ints",
          "zh": "`@test` 只认整数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `===` és `isequal` mindig szigorú `Bool`-t adnak vissza.",
        "en": "`ismissing`, `isequal`, and `===` always return strict `Bool`.",
        "zh": "`ismissing`、`isequal` 与 `===` 始终返回严格 `Bool`。"
      }
    }
  },
  {
    "id": "multiple-dispatch",
    "num": 11,
    "track": "dispatch",
    "tier": "free",
    "title": {
      "hu": "Multiple Dispatch — a Julia szíve",
      "en": "Multiple Dispatch — The Heart of Julia",
      "zh": "多重分派（Multiple Dispatch）——Julia 之魂"
    },
    "summary": {
      "hu": "Válassz metódust az ÖSSZES argumentum futásidejű típuskombinációja alapján, nem csak az 1. objektum osztálya szerint.",
      "en": "Dispatch methods dynamically on the tuple of ALL argument types, unlocking composable scientific libraries.",
      "zh": "依据所有参数的类型组合动态选择方法，成就高度可组合的科学生态。"
    },
    "agenticNote": {
      "hu": "Különböző csomagok új típusai (pl. `Dual` számok AD-hez, `Measurement` hibahatárok) nulla módosítással működnek együtt a te kóddal!",
      "en": "External types like AD `Dual` numbers or uncertainty `Measurement`s compose with your code untouched!",
      "zh": "外部包的自动微分 `Dual` 数或误差类型无需修改你的代码即可无缝协同！"
    },
    "code": "abstract type Sensor end\nstruct Thermo <: Sensor; tempC::Float64; end\nstruct Offline <: Sensor end\nformat_sensor(s::Thermo) = \"$(s.tempC)C\"\nformat_sensor(::Offline) = \"missing\"\nprintln(format_sensor(Thermo(0.0)), \" | \", format_sensor(Offline()))",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "methods",
            "v": "2 specialized"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Két külön, kristálytiszta metódus a `Thermo` és `Offline` altípusokra.",
          "en": "Two clean, specialized methods for `Thermo` and `Offline` subtypes.",
          "zh": "为 `Thermo` 与 `Offline` 子类型分别定义精炼特化方法。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "dispatch",
            "v": "zero-cost"
          }
        ],
        "out": [
          "0.0C | missing"
        ],
        "explain": {
          "hu": "Új szenzortípus hozzáadásakor nem kell átírni egyetlen `if/else` láncot sem!",
          "en": "Adding a new sensor subtype requires zero edits to existing `if/else` chains!",
          "zh": "新增传感器类型时无需改动任何既有 `if/else` 分支！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miben tér el a Multiple Dispatch a klasszikus OOP single-dispatch-től (`obj.method(x)`)?",
        "en": "How does Multiple Dispatch differ from classic OOP single dispatch (`obj.method(x)`)?",
        "zh": "多重分派与传统 OOP 单分派（`obj.method(x)`）有何本质区别？"
      },
      "opts": [
        {
          "hu": "Az összes argumentum típusa együtt dönti el, melyik metódus fut le, és külső csomagok új típusokat/metódusokat bővíthetnek",
          "en": "The types of ALL arguments jointly select the method, enabling seamless cross-package composability",
          "zh": "由全部参数类型共同决定调用方法，实现极强的跨包可组合性"
        },
        {
          "hu": "Csak 1 argumentum engedélyezett",
          "en": "Only 1 argument allowed",
          "zh": "只允许 1 个参数"
        },
        {
          "hu": "Lassabb a Pythonnál",
          "en": "Slower than Python",
          "zh": "比 Python 慢"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez teszi lehetővé, hogy a `DifferentialEquations.jl` automatikusan működjön GPU-n, AD-vel és egységekkel (`Unitful.jl`).",
        "en": "This is why SciML solvers compose seamlessly with GPUs, AD, and physical units.",
        "zh": "这正是 SciML 求解器能无缝结合 GPU、自动微分与物理单位的原因。"
      }
    }
  },
  {
    "id": "type-stability",
    "num": 12,
    "track": "dispatch",
    "tier": "free",
    "title": {
      "hu": "Típusstabilitás és `@code_warntype`",
      "en": "Type Stability & `@code_warntype`",
      "zh": "类型稳定性与 `@code_warntype`"
    },
    "summary": {
      "hu": "Gondoskodj róla, hogy a függvény visszatérési típusa kizárólag a bemeneti TÍPUSOKTÓL függjön, ne az értékektől!",
      "en": "Ensure return types depend only on input TYPES, never runtime values, and verify with `@code_warntype`!",
      "zh": "确保返回类型只取决于入参类型而非运行时值，并用 `@code_warntype` 检查！"
    },
    "agenticNote": {
      "hu": "Egyetlen `0` vs `0.0` típus-instabilitás 10x-es lassulást okozhat — az optimalizáló ágens `@inferred`-del ellenőrzi a tesztekben!",
      "en": "Mixing `0` (Int) and `0.0` (Float64) hurts inference — agents guard hot functions with `Test.@inferred`!",
      "zh": "混用 `0` 与 `0.0` 会破坏类型推断——智能体用 `Test.@inferred` 在测试中严防退化！"
    },
    "code": "# Type-stable: always returns same type T as input x!\nclamp_zero(x::T) where {T<:Real} = x < zero(T) ? zero(T) : x\nprintln(typeof(clamp_zero(-3.5)), \" / \", typeof(clamp_zero(-3)))",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "zero(T)",
            "v": "preserves type T"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`zero(T)` `Float64`-re `0.0`-t, `Int`-re `0`-t ad — 100% típusstabil!",
          "en": "`zero(T)` yields `0.0` for `Float64` and `0` for `Int` — 100% type-stable!",
          "zh": "`zero(T)` 对 `Float64` 给 `0.0`、对 `Int` 给 `0`，100% 类型稳定！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "@inferred",
            "v": "PASS"
          }
        ],
        "out": [
          "Float64 / Int64"
        ],
        "explain": {
          "hu": "`@code_warntype` tiszta kék típust mutat, 0 piros `Any` figyelmeztetéssel.",
          "en": "`@code_warntype` shows clean concrete types with zero red `Any` warnings.",
          "zh": "`@code_warntype` 显示全具体类型，零红色 `Any` 警告。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `zero(x)`-et írni szó szerinti `0` helyett egy generikus `Real` függvényben?",
        "en": "Why write `zero(x)` instead of literal `0` inside a generic `Real` function?",
        "zh": "为什么在泛型 `Real` 函数中应写 `zero(x)` 而不是字面量 `0`？"
      },
      "opts": [
        {
          "hu": "Megőrzi `x` konkrét típusát (`Float64`, `Float32`, `Int`), így 100%-ban típusstabil marad a függvény",
          "en": "Preserves the exact concrete type of `x` (`Float64`, `Float32`, `Int`) for full type stability",
          "zh": "精确保留 `x` 的具体类型，确保函数 100% 类型稳定"
        },
        {
          "hu": "Szintaktikai kényszer",
          "en": "Syntax requirement",
          "zh": "语法强制"
        },
        {
          "hu": "Kerekíti `x`-et",
          "en": "Rounds `x`",
          "zh": "对 `x` 取整"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`one(x)`, `zero(x)` és `oftype(x, val)` a típusstabil generikus Julia kód alapeszközei.",
        "en": "`zero(x)`, `one(x)`, and `oftype(x, val)` are core tools for type-stable generic Julia.",
        "zh": "`zero(x)`、`one(x)` 与 `oftype` 是编写类型稳定泛型 Julia 的核心工具。"
      }
    }
  },
  {
    "id": "type-piracy",
    "num": 13,
    "track": "dispatch",
    "tier": "free",
    "title": {
      "hu": "Type Piracy elkerülése és tiszta csomagtervezés",
      "en": "Avoiding Type Piracy & Clean Package APIs",
      "zh": "避免类型海盗行为与整洁包设计"
    },
    "summary": {
      "hu": "Soha ne definiálj külső függvényt kizárólag külső típusokra (pl. `Base.+(::String, ::String)`) — mindig szerepeljen saját típus vagy saját függvény!",
      "en": "Never extend a foreign function solely on foreign types (e.g. `Base.+(::String, ::String)`) — own either the function or a type!",
      "zh": "绝不为外部函数仅针对外部类型写扩展——你必须拥有函数或至少一个参数类型！"
    },
    "agenticNote": {
      "hu": "A type piracy észrevétlenül eltörhet más csomagokat — az auditor ágens azonnal riaszt rá.",
      "en": "Type piracy silently breaks unrelated packages in the session — auditor agents flag it immediately.",
      "zh": "类型海盗会悄无声息破坏会话中其他包——审计智能体会立即拦截。"
    },
    "code": "struct Kelvin; val::Float64; end\n# SAFE: we own the type Kelvin!\nBase.:+(a::Kelvin, b::Kelvin) = Kelvin(a.val + b.val)\nprintln(Kelvin(273.15) + Kelvin(0.0))",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "owned",
            "v": "struct Kelvin"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Kelvin` a mi saját típusunk, így biztonságosan kiterjeszthető rá a `Base.:+`.",
          "en": "Because we own `Kelvin`, extending `Base.:+` on `Kelvin` is 100% safe.",
          "zh": "因为 `Kelvin` 是自有类型，为其扩展 `Base.:+` 完全安全。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "piracy",
            "v": "none"
          }
        ],
        "out": [
          "Kelvin(273.15)"
        ],
        "explain": {
          "hu": "Egyetlen másik csomag sem ütközhet a saját típusunk metódusával.",
          "en": "Zero risk of colliding with any other package in the Julia ecosystem.",
          "zh": "与 Julia 生态中任何其他包零冲突风险。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi minősül 'Type Piracy'-nak Julia-ban?",
        "en": "What constitutes 'Type Piracy' in Julia?",
        "zh": "Julia 中什么行为被称为“类型海盗”（Type Piracy）？"
      },
      "opts": [
        {
          "hu": "Olyan metódus definiálása, ahol sem a függvény, sem egyik argumentumtípus sem tartozik a saját modulodhoz",
          "en": "Extending a function you don't own using only argument types you also don't own",
          "zh": "在自己模块中扩展外部函数，且所有参数类型也全部来自外部模块"
        },
        {
          "hu": "Új `struct` létrehozása",
          "en": "Creating a new `struct`",
          "zh": "定义新 `struct`"
        },
        {
          "hu": "`Pkg.add` futtatása",
          "en": "Running `Pkg.add`",
          "zh": "运行 `Pkg.add`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az Aqua.jl `test_piracies(MyPkg)` tesztje automatikusan ellenőrzi CI-ben!",
        "en": "`Aqua.test_piracies(MyPkg)` automatically guards against piracy in CI!",
        "zh": "可在 CI 中用 `Aqua.test_piracies(MyPkg)` 自动检测！"
      }
    }
  },
  {
    "id": "macros-metaprog",
    "num": 14,
    "track": "dispatch",
    "tier": "free",
    "title": {
      "hu": "Makrók, AST (`Expr`) és kódgenerálás",
      "en": "Macros, AST (`Expr`) & Metaprogramming",
      "zh": "宏、抽象语法树（`Expr`）与元编程"
    },
    "summary": {
      "hu": "Ismerd meg, hogyan alakítják át a makrók (`@time`, `@. `, `@views`, `@test`) a Julia AST-t fordítás előtt.",
      "en": "See how macros (`@time`, `@.`, `@views`, `@test`) transform Julia ASTs before compilation.",
      "zh": "理解 `@time`、`@.`、`@views`、`@test` 如何在编译前变换 Julia AST。"
    },
    "agenticNote": {
      "hu": "Használj makrót csak akkor, ha szintaxis-átalakítás kell — számításokhoz mindig sima függvényt írj!",
      "en": "Reach for macros only for syntax transforms — write ordinary functions for computation!",
      "zh": "仅在需要语法变换时编写宏，普通计算始终优先使用函数！"
    },
    "code": "macro timed_ok(ex)\n    :(let t0 = time_ns(); v = $(esc(ex)); (val=v, us=(time_ns()-t0)/1e3); end)\nend\nprintln(@timed_ok sum(1:1000))",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "esc",
            "v": "hygiene"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `esc(ex)` a hívó hatókörében értékeli ki a bemeneti kifejezést (makró-higiénia).",
          "en": "`esc(ex)` evaluates the user expression in the caller's scope (macro hygiene).",
          "zh": "`esc(ex)` 在调用方作用域求值表达式，保证宏卫生性。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "result",
            "v": "500500"
          }
        ],
        "out": [
          "(val = 500500, us = 0.42)"
        ],
        "explain": {
          "hu": "Fordítási időben beágyazza az időmérést nulla dinamikus overhead-del.",
          "en": "Inlines nanosecond timing at parse time with zero runtime abstraction cost.",
          "zh": "编译期直接展开纳秒计时，零运行时抽象开销。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mikor fut le egy Julia makró a függvényhíváshoz képest?",
        "en": "When does a Julia macro execute compared to an ordinary function call?",
        "zh": "与普通函数相比，Julia 宏在何时执行？"
      },
      "opts": [
        {
          "hu": "Elemzési/fordítási időben az AST-n (kifejezés-fán), még a kód futtatása előtt",
          "en": "At parse/expand time on the AST before the code is compiled or executed",
          "zh": "在语法展开阶段直接作用于 AST，早于编译与运行"
        },
        {
          "hu": "A program kilépése után",
          "en": "After program exit",
          "zh": "程序退出后"
        },
        {
          "hu": "Csak REPL-ben",
          "en": "Only in REPL",
          "zh": "仅在 REPL"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `@macroexpand` segítségével bármelyik makró kibontott kódját megtekintheted.",
        "en": "Inspect any macro's generated code with `@macroexpand`.",
        "zh": "随时可用 `@macroexpand` 查看任意宏展开后的代码。"
      }
    }
  },
  {
    "id": "linear-algebra",
    "num": 15,
    "track": "dispatch",
    "tier": "free",
    "title": {
      "hu": "`LinearAlgebra` és mátrix-felbontások (`\\`)",
      "en": "`LinearAlgebra` & Backslash Solvers (`\\`)",
      "zh": "`LinearAlgebra` 与反斜杠线性求解（`\\`）"
    },
    "summary": {
      "hu": "Oldj meg lineáris egyenletrendszereket `A \\ b`-vel (LU/QR/Cholesky) a numerikusan instabil `inv(A) * b` helyett!",
      "en": "Solve linear systems via `A \\ b` (auto-dispatching LU/QR/Cholesky) instead of unstable `inv(A) * b`!",
      "zh": "用自动分派 LU/QR/Cholesky 的 `A \\ b` 求解线性方程组，切勿使用不稳定且低效的 `inv(A) * b`！"
    },
    "agenticNote": {
      "hu": "A `LinearAlgebra` multiple dispatch-szel automatikusan felismeri a `Symmetric`, `Diagonal` és `UpperTriangular` mátrixokat!",
      "en": "Multiple dispatch automatically chooses O(n) or O(n^2) solvers for `Diagonal` and `Symmetric` matrices!",
      "zh": "多重分派会自动识别 `Diagonal` 与 `Symmetric` 矩阵并切换至 O(n)/O(n^2) 专用算法！"
    },
    "code": "using LinearAlgebra\nA = [4.0 1.0; 1.0 3.0]\nb = [1.0, 2.0]\nx = A \\ b\nprintln(\"x = \", round.(x; digits=4), \" err = \", norm(A*x - b))",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "solver",
            "v": "A \\ b (LAPACK)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `\\` közvetlenül optimalizált OpenBLAS/LAPACK rutinokat hív meg.",
          "en": "`\\` calls optimized LAPACK factorization routines directly.",
          "zh": "`\\` 直接调用高性能 LAPACK 矩阵分解例程。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "residual",
            "v": "< 1e-15"
          }
        ],
        "out": [
          "x = [0.0909, 0.6364] err = 0.0"
        ],
        "explain": {
          "hu": "Gépi pontosságú megoldás gyorsabban és pontosabban, mint `inv(A) * b`.",
          "en": "Machine-precision solution that is both faster and more accurate than `inv(A) * b`.",
          "zh": "比 `inv(A) * b` 更快且达到机器浮点精度。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb `A \\ b`, mint `inv(A) * b` Julia-ban?",
        "en": "Why is `A \\ b` superior to `inv(A) * b` in numerical computing?",
        "zh": "数值计算中为什么 `A \\ b` 优于 `inv(A) * b`？"
      },
      "opts": [
        {
          "hu": "Gyorsabb, numerikusan sokkal stabilabb, és kihasználja a speciális mátrix-struktúrákat (`Symmetric`, `Sparse`)",
          "en": "Faster, far more numerically stable, and dispatches to specialized solvers for structured/sparse matrices",
          "zh": "速度更快、数值更稳定，且自动分派至对称/稀疏矩阵专用求解器"
        },
        {
          "hu": "Kisebb a fájlméret",
          "en": "Smaller file size",
          "zh": "文件更小"
        },
        {
          "hu": "Csak 2x2 mátrixra működik",
          "en": "Only works on 2x2 matrices",
          "zh": "仅支持 2x2 矩阵"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Többszöri jobboldal megoldásához tárold el a faktorizációt: `F = lu(A); x = F \\ b`.",
        "en": "For repeated solves with the same `A`, reuse `F = lu(A)` and call `F \\ b`.",
        "zh": "同一矩阵多次求解时可复用 `F = lu(A)` 再计算 `F \\ b`。"
      }
    }
  },
  {
    "id": "static-arrays",
    "num": 16,
    "track": "dispatch",
    "tier": "free",
    "title": {
      "hu": "`StaticArrays` és stack-allokált fizikai vektorok",
      "en": "`StaticArrays` & Stack-Allocated 3D Vectors",
      "zh": "`StaticArrays` 与栈分配小维向量"
    },
    "summary": {
      "hu": "Kis fix méretű (2D/3D/4D) vektoroknál használd a stacken élő `SVector{3, Float64}` típust 10–50x gyorsulásért.",
      "en": "For small fixed-size (2D/3D) vectors, stack-allocated `SVector{3, Float64}` delivers 10–50x speedups.",
      "zh": "对于 2D/3D 固定小向量，栈分配的 `SVector{3, Float64}` 可带来 10–50 倍加速。"
    },
    "agenticNote": {
      "hu": "Robotikai, 3D szimulációs és részecske-ágens ciklusokban az `SVector` nullára csökkenti a heap allokációt!",
      "en": "Eliminates heap allocations completely inside robotics, 3D physics, and spatial agent loops!",
      "zh": "在机器人、3D 物理与空间仿真循环中彻底实现零堆分配！"
    },
    "code": "# With StaticArrays: SVector{3, Float64}(1.0, 2.0, 3.0)\n# Pure Base equivalent for tiny fixed vectors: NTuple{3, Float64}\ndot3(a::NTuple{3,Float64}, b::NTuple{3,Float64}) = a[1]*b[1] + a[2]*b[2] + a[3]*b[3]\nprintln(\"dot3 = \", dot3((1.0, 2.0, 3.0), (4.0, 5.0, 6.0)))",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "allocs",
            "v": "0 bytes (registers)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A fix méretű tuple/SVector teljes egészében CPU regiszterekben marad, ciklus nélkül kibontva (unrolled).",
          "en": "Fixed-size `NTuple`/`SVector` lives purely in CPU registers with unrolled math.",
          "zh": "定长元组与 `SVector` 完全驻留 CPU 寄存器并自动循环展开。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "result",
            "v": "32.0"
          }
        ],
        "out": [
          "dot3 = 32.0"
        ],
        "explain": {
          "hu": "Nanoszekundumos végrehajtás nulla GC nyomással.",
          "en": "Nanosecond execution with zero GC pressure.",
          "zh": "纳秒级执行，零垃圾回收压力。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mekkora vektoroknál ideális a `StaticArrays.SVector`?",
        "en": "For what array sizes does `StaticArrays.SVector` shine?",
        "zh": "`StaticArrays.SVector` 最适合多大尺寸的数组？"
      },
      "opts": [
        {
          "hu": "Kis, fordítási időben ismert méretű vektoroknál/mátrixoknál (tipikusan <= 100 elem, pl. 2D/3D koordináták)",
          "en": "Small compile-time-sized vectors/matrices (typically <= ~100 elements, e.g. 2D/3D physics)",
          "zh": "编译期定长的小向量/小矩阵（通常 <=100 元素，如 2D/3D 坐标）"
        },
        {
          "hu": "100 millió elemű mátrixoknál",
          "en": "100-million-element matrices",
          "zh": "一亿元素大矩阵"
        },
        {
          "hu": "Dinamikusan változó sztringlistáknál",
          "en": "Dynamic string lists",
          "zh": "动态字符串列表"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Nagyon nagy `SVector` túl nagy LLVM kódot generálna — ott a hagyományos `Matrix`/`Vector` való.",
        "en": "Very large arrays belong in heap `Vector`/`Matrix` to avoid excessive compile times.",
        "zh": "超大数组应继续使用标准 `Vector`/`Matrix`，避免编译膨胀。"
      }
    }
  },
  {
    "id": "threads-parallel",
    "num": 17,
    "track": "dispatch",
    "tier": "free",
    "title": {
      "hu": "Többszálúság (`Threads.@threads`, `Threads.@spawn`)",
      "en": "Multi-Threading (`Threads.@threads` & `@spawn`)",
      "zh": "原生多线程（`Threads.@threads` 与 `@spawn`）"
    },
    "summary": {
      "hu": "Használd ki az összes CPU magot GIL nélkül (`julia --threads=auto`) és kerüld el a data race-eket szálankénti tárolókkal.",
      "en": "Scale across all CPU cores with zero GIL (`julia --threads=auto`) and race-free per-task accumulators.",
      "zh": "无 GIL 跑满全部 CPU 核心（`julia --threads=auto`），并以任务局部累加器杜绝数据竞争。"
    },
    "agenticNote": {
      "hu": "A `Threads.@spawn` + `fetch` minta ideális párhuzamos Monte-Carlo szimulációkhoz és több-ágens értékelésekhez.",
      "en": "`Threads.@spawn` + `fetch` cleanly fans out Monte Carlo rollouts and multi-agent evaluations.",
      "zh": "`Threads.@spawn` 搭配 `fetch` 非常适合并发蒙特卡洛推演与多智能体评测。"
    },
    "code": "tasks = [Threads.@spawn sum(i:i+99) for i in 1:100:400]\nresults = fetch.(tasks)\nprintln(\"chunks=\", results, \" total=\", sum(results))",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "tasks",
            "v": "4 parallel (no GIL)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden `@spawn` task saját lokális összeggel dolgozik — nulla megosztott írás, nulla data race!",
          "en": "Each `@spawn` task computes its own local sum — zero shared mutable state, zero races!",
          "zh": "每个 `@spawn` 任务计算独立局部和，无共享可变状态、零竞争！"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "fetch",
            "v": "joined"
          }
        ],
        "out": [
          "chunks=[5050, 15050, 25050, 35050] total=80200"
        ],
        "explain": {
          "hu": "`fetch.(tasks)` begyűjti a determinisztikus eredményeket.",
          "en": "`fetch.(tasks)` collects deterministic results cleanly.",
          "zh": "`fetch.(tasks)` 确定性汇总所有并发结果。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért hibás közvetlenül `total += x` írása egy `Threads.@threads` ciklusban szinkronizáció nélkül?",
        "en": "Why is mutating a shared `total += x` directly inside `Threads.@threads` buggy?",
        "zh": "在 `Threads.@threads` 循环中直接无保护修改共享 `total += x` 为什么会出错？"
      },
      "opts": [
        {
          "hu": "Data race lép fel: két szál egyszerre olvashatja és felülírhatja egymás frissítését — használj task-lokális összegeket!",
          "en": "Data race: threads overwrite each other's updates — use per-task partial sums and reduce!",
          "zh": "会产生数据竞争导致丢更新——应采用每任务局部求和再归约！"
        },
        {
          "hu": "A Julia-ban van GIL",
          "en": "Julia has a GIL",
          "zh": "Julia 有 GIL"
        },
        {
          "hu": "Nem fordul le",
          "en": "Won't compile",
          "zh": "无法编译"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `@spawn` + `fetch` fa-redukció gyorsabb és tisztább, mint a lockok vagy atomikok.",
        "en": "Task-local reduction with `@spawn` + `fetch` is both race-free and lock-free.",
        "zh": "基于 `@spawn` + `fetch` 的局部归约既无竞争又无锁开销。"
      }
    }
  },
  {
    "id": "channels-async",
    "num": 18,
    "track": "dispatch",
    "tier": "free",
    "title": {
      "hu": "`Channel` és aszinkron adatfolyamok",
      "en": "`Channel` & Async Telemetry Streams",
      "zh": "`Channel` 协程通道与异步遥测流"
    },
    "summary": {
      "hu": "Építs korlátozott pufferű producer-consumer adatfolyamokat `Channel{Station}(32)` típussal.",
      "en": "Build bounded backpressure pipelines with typed `Channel{Station}(32)` queues.",
      "zh": "用有界类型化通道 `Channel{Station}(32)` 构建带背压的生产者-消费者流水线。"
    },
    "agenticNote": {
      "hu": "A korlátozott `Channel` természetes backpressure-t ad élő szenzor-stream és ágens-eseménysor között.",
      "en": "Bounded `Channel`s provide automatic backpressure between live telemetry producers and agent consumers.",
      "zh": "有界 `Channel` 在实时传感器与智能体消费端之间提供天然背压保护。"
    },
    "code": "ch = Channel{Union{Float64, Missing}}(4)\n@async begin\n    for v in (-7.0, -2.0, missing); put!(ch, v); end\n    close(ch)\nend\nprintln(\"received = \", collect(ch))",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "capacity",
            "v": "4 items"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Típusozott `Channel` 4 elemű pufferrel és explicit `Union{Float64, Missing}` elemtípussal.",
          "en": "Typed `Channel` with buffer 4 and explicit `Union{Float64, Missing}` elements.",
          "zh": "容量为 4 的强类型通道，显式允许 `Missing`。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "closed",
            "v": "clean EOF"
          }
        ],
        "out": [
          "received = Union{Missing, Float64}[-7.0, -2.0, missing]"
        ],
        "explain": {
          "hu": "`close(ch)` tisztán lezárja a folyamot, így `collect(ch)` nem blokkol tovább.",
          "en": "`close(ch)` terminates the stream cleanly so consumers exit gracefully.",
          "zh": "`close(ch)` 优雅关闭通道，消费端自动结束迭代。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha egy `for x in ch` fogyasztó olvas egy `Channel`-ből, amit a termelő elfelejt `close(ch)`-olni?",
        "en": "What happens if a consumer loops `for x in ch` and the producer forgets `close(ch)`?",
        "zh": "若生产者忘记调用 `close(ch)`，消费者 `for x in ch` 会怎样？"
      },
      "opts": [
        {
          "hu": "A fogyasztó örökre blokkolva vár a következő elemre",
          "en": "The consumer blocks forever waiting for another item",
          "zh": "消费者会永久阻塞等待下一条消息"
        },
        {
          "hu": "Automatikusan 0-t ad vissza",
          "en": "Returns 0 automatically",
          "zh": "自动返回 0"
        },
        {
          "hu": "Törli a csatornát",
          "en": "Deletes the channel",
          "zh": "删除通道"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Használd a `Channel(32) do ch ... end` blokkot, amely kivétel esetén is automatikusan bezárja a csatornát!",
        "en": "Use `Channel(32) do ch ... end` so Julia closes `ch` automatically even on errors!",
        "zh": "使用 `Channel(32) do ch ... end` 可确保异常时也自动关闭通道！"
      }
    }
  },
  {
    "id": "sciml-ode",
    "num": 19,
    "track": "sciml",
    "tier": "free",
    "title": {
      "hu": "SciML Differenciálegyenletek (Newton lehűlési törvény)",
      "en": "SciML ODEs (Newton's Law of Cooling)",
      "zh": "SciML 常微分方程（牛顿冷却定律）"
    },
    "summary": {
      "hu": "Szimulálj fizikai hőmérséklet-dinamikát (`dT/dt = -k*(T - T_env)`) tiszta, helyben frissítő Euler/Tsit5 léptetéssel.",
      "en": "Simulate continuous thermal dynamics (`dT/dt = -k*(T - T_env)`) cleanly in SciML style.",
      "zh": "以 SciML 风格仿真连续热力学微分方程（`dT/dt = -k*(T - T_env)`）。"
    },
    "agenticNote": {
      "hu": "A tudományos ágensek a fizikai szimulátorral előre tudják jelezni a fagyveszélyt még mielőtt a szenzor 0°C alá süllyedne!",
      "en": "Scientific agents run ODE forward sims to predict freezing risk hours before sensors cross 0°C!",
      "zh": "科学智能体可运行 ODE 前向仿真，在传感器跌破 0°C 前数小时预警结冰风险！"
    },
    "code": "# dT/dt = -k * (T - T_env)  (SciML DifferentialEquations pattern)\nfunction cool(T0::Float64, Tenv::Float64, k::Float64, dt::Float64, steps::Int)\n    T = T0\n    for _ in 1:steps; T += dt * (-k * (T - Tenv)); end\n    return T\nend\nprintln(\"T after 5h = \", round(cool(10.0, -5.0, 0.2, 0.1, 50); digits=2), \"C\")",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "ODE",
            "v": "dT/dt = -k(T-Tenv)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Típusstabil `Float64` dinamikai modell — élesben `ODEProblem(f, u0, tspan)` + `solve(prob, Tsit5())`.",
          "en": "Type-stable `Float64` dynamics — in SciML pass directly to `ODEProblem` + `solve(prob, Tsit5())`.",
          "zh": "类型稳定的 `Float64` 动力学模型，在 SciML 中直接接入 `ODEProblem` + `Tsit5()`。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "T(5h)",
            "v": "0.49C"
          }
        ],
        "out": [
          "T after 5h = 0.49C"
        ],
        "explain": {
          "hu": "10°C-ról 5 óra alatt 0.49°C-ra hűl -5°C külső levegőben.",
          "en": "Cools from 10°C down to 0.49°C over 5 hours in -5°C air.",
          "zh": "在 -5°C 环境下经过 5 小时从 10°C 降至 0.49°C。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a SciML `DifferentialEquations.jl` egyik legnagyobb előnye a kézi Python ciklusokkal szemben?",
        "en": "What is a major advantage of Julia's SciML `DifferentialEquations.jl` over pure Python ODE loops?",
        "zh": "相比纯 Python 微分方程循环，Julia SciML `DifferentialEquations.jl` 的核心优势是什么？"
      },
      "opts": [
        {
          "hu": "Adaptív, C-sebességű megoldók (pl. `Tsit5`, `Rodas5P`) és zökkenőmentes automatikus differenciálás",
          "en": "Adaptive C-speed solvers (`Tsit5`, `Rodas5P`) with native automatic differentiation through the solver",
          "zh": "自适应 C 级速度求解器（`Tsit5`、`Rodas5P`）并原生支持穿过求解器的自动微分"
        },
        {
          "hu": "Csak egész számokkal számol",
          "en": "Integer math only",
          "zh": "仅支持整数"
        },
        {
          "hu": "Nem támogatja az időt",
          "en": "No time variable",
          "zh": "不支持时间变量"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "SciML egyesíti a numerikus analízist a differenciálható gépi tanulással (Neural ODE).",
        "en": "SciML unifies classical numerical solvers with differentiable scientific ML.",
        "zh": "SciML 将经典数值求解与可微科学机器学习融为一体。"
      }
    }
  },
  {
    "id": "autodiff-dual",
    "num": 20,
    "track": "sciml",
    "tier": "free",
    "title": {
      "hu": "Automatikus Differenciálás (`Dual` számok & Enzyme/ForwardDiff)",
      "en": "Automatic Differentiation (`Dual` Numbers)",
      "zh": "自动微分（对偶数 `Dual` 与 ForwardDiff/Enzyme）"
    },
    "summary": {
      "hu": "Implementálj valódi előre-módú AD-t 5 sor Julia `Dual` structtal — Multiple Dispatch varázsa!",
      "en": "Implement exact forward-mode AD in 5 lines of Julia with a `Dual` struct via Multiple Dispatch!",
      "zh": "借助多重分派，用 5 行 Julia `Dual` 结构体实现精确前向自动微分！"
    },
    "agenticNote": {
      "hu": "Pontos deriváltakat ad kerekítési hiba nélkül paraméter-optimalizáló tudományos ágenseknek.",
      "en": "Gives scientific optimization agents exact derivatives with zero finite-difference truncation error.",
      "zh": "为参数优化科学智能体提供零有限差分截断误差的精确导数。"
    },
    "code": "struct Dual{T<:Real} <: Real; v::T; d::T; end\nBase.:+(a::Dual, b::Dual) = Dual(a.v + b.v, a.d + b.d)\nBase.:*(a::Dual, b::Dual) = Dual(a.v * b.v, a.v * b.d + a.d * b.v)\nf(x) = x * x + x\nres = f(Dual(3.0, 1.0))   # f(3)=12, f'(3)=2*3+1=7!\nprintln(\"f(3)=\", res.v, \" f'(3)=\", res.d)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "product rule",
            "v": "u*dv + du*v"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Dual` szorzás kódolja a szorzat deriválási szabályát.",
          "en": "`Dual` multiplication encodes the exact product rule.",
          "zh": "`Dual` 乘法直接编码了精确的求导乘法法则。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "f(3)",
            "v": "12.0"
          },
          {
            "k": "f'(3)",
            "v": "7.0"
          }
        ],
        "out": [
          "f(3)=12.0 f'(3)=7.0"
        ],
        "explain": {
          "hu": "Az `f(x)` függvény egyetlen betűjét sem kellett átírni — Multiple Dispatch azonnal deriválja!",
          "en": "Not a single character of `f(x)` changed — Multiple Dispatch differentiated it automatically!",
          "zh": "未修改 `f(x)` 一字，多重分派即自动求得精确导数！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `Dual` / `ForwardDiff` automatikus differenciálás a `(f(x+h) - f(x)) / h` véges differenciánál?",
        "en": "Why is `Dual`-number automatic differentiation superior to finite differences `(f(x+h) - f(x)) / h`?",
        "zh": "为什么基于 `Dual` 数的自动微分优于有限差分 `(f(x+h) - f(x)) / h`？"
      },
      "opts": [
        {
          "hu": "Gépi pontosságú egzakt deriváltat ad csonkítási és kivonási kerekítési hiba nélkül",
          "en": "Computes exact machine-precision derivatives with zero step-size truncation or cancellation error",
          "zh": "给出机器精度的精确导数，无步长截断或相减消去误差"
        },
        {
          "hu": "Csak lineáris függvényeken megy",
          "en": "Linear functions only",
          "zh": "只适用于线性函数"
        },
        {
          "hu": "Kihagyja a szorzást",
          "en": "Skips multiplication",
          "zh": "跳过乘法"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Sok bemenetű függvényekhez (pl. neurális hálók) fordított módú AD-t (`Enzyme.jl`) használunk.",
        "en": "For high-dimensional inputs, switch to reverse-mode AD like `Enzyme.jl`.",
        "zh": "高维输入场景（如神经网络）则采用反向模式 `Enzyme.jl`。"
      }
    }
  },
  {
    "id": "statistics-missing",
    "num": 21,
    "track": "sciml",
    "tier": "free",
    "title": {
      "hu": "`Statistics` és robusztus elemzés `missing`-gel",
      "en": "`Statistics` & Robust Analytics with `missing`",
      "zh": "`Statistics` 与含 `missing` 的稳健统计"
    },
    "summary": {
      "hu": "Számolj átlagot és mediánt `skipmissing`-gel, és védd ki az üres sorozatot tiszta `missing` visszatéréssel.",
      "en": "Compute `mean` and `median` over `skipmissing` while guarding empty series cleanly.",
      "zh": "配合 `skipmissing` 计算均值与中位数，并优雅守护全空序列。"
    },
    "agenticNote": {
      "hu": "A `mean(skipmissing([missing]))` üres halmazon hibát dob — mindig ellenőrizd `isempty`-vel!",
      "en": "`mean(skipmissing([missing]))` throws on empty iterators — guard with `isempty` first!",
      "zh": "全缺失序列调用 `mean(skipmissing(...))` 会抛错——务必先检查 `isempty`！"
    },
    "code": "using Statistics\nsafe_mean(xs) = (v = collect(skipmissing(xs)); isempty(v) ? missing : mean(v))\nprintln(\"cold=\", safe_mean([-7.0, -2.0, missing]), \" outage=\", safe_mean([missing, missing]))",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "guard",
            "v": "isempty -> missing"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha minden mérés `missing`, nem dob kivételt és nem ad hamis `0.0`-t — `missing`-et ad!",
          "en": "When all sensors are offline, returns `missing` instead of crashing or returning fake `0.0`!",
          "zh": "全部离线时安全返回 `missing`，绝不崩溃也不伪造 `0.0`！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "cold",
            "v": "-4.5"
          },
          {
            "k": "outage",
            "v": "missing"
          }
        ],
        "out": [
          "cold=-4.5 outage=missing"
        ],
        "explain": {
          "hu": "Tisztán megkülönbözteti a hideg átlagot (`-4.5`) az áramszünettől (`missing`).",
          "en": "Cleanly distinguishes cold mean (`-4.5`) from total outage (`missing`).",
          "zh": "精准区分低温均值（`-4.5`）与全站离线（`missing`）。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza a `safe_mean([0.0, missing])` függvény?",
        "en": "What does `safe_mean([0.0, missing])` return?",
        "zh": "`safe_mean([0.0, missing])` 返回什么？"
      },
      "opts": [
        {
          "hu": "`0.0` (1 valódi online mérés átlaga)",
          "en": "`0.0` (mean of the 1 active reading)",
          "zh": "`0.0`（唯一在线读数的均值）"
        },
        {
          "hu": "`missing`",
          "en": "`missing`",
          "zh": "`missing`"
        },
        {
          "hu": "`NaN`",
          "en": "`NaN`",
          "zh": "`NaN`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`skipmissing` megtartja a `0.0`-t és csak a `missing`-et hagyja el.",
        "en": "`skipmissing` retains `0.0` and skips only `missing`.",
        "zh": "`skipmissing` 完整保留 `0.0`，仅跳过 `missing`。"
      }
    }
  },
  {
    "id": "dataframes-splitapply",
    "num": 22,
    "track": "sciml",
    "tier": "free",
    "title": {
      "hu": "Táblázatos adatok: Split-Apply-Combine (`DataFrames.jl`)",
      "en": "Tabular Pipelines: Split-Apply-Combine",
      "zh": "表格数据流水线：分组-应用-合并"
    },
    "summary": {
      "hu": "Csoportosíts és aggregálj időjárás-állomásokat régió szerint típusstabil oszlopokkal.",
      "en": "Group and aggregate telemetry tables by region with concrete column types.",
      "zh": "用具体列类型按区域分组聚合遥测表格。"
    },
    "agenticNote": {
      "hu": "A `DataFrames.jl` oszlopai valódi Julia vektorok (`Vector{Union{Float64, Missing}}`), így bármelyik saját függvényeddel összeállnak.",
      "en": "Columns in `DataFrames.jl` are plain Julia vectors, composing natively with your own functions.",
      "zh": "`DataFrames.jl` 的每一列都是原生 Julia 向量，可直接组合任意自定义函数。"
    },
    "code": "rows = [(region=\"North\", temp=-7.0), (region=\"North\", temp=missing), (region=\"City\", temp=0.0)]\nby_reg = Dict{String, Vector{Float64}}()\nfor r in rows\n    ismissing(r.temp) && continue\n    push!(get!(by_reg, r.region, Float64[]), r.temp)\nend\nprintln(by_reg)",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "filter",
            "v": "skip missing"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az offline mérés kiszűrődik, mielőtt a régiós vektorba kerülne.",
          "en": "Offline `missing` readings are skipped cleanly before grouping.",
          "zh": "分组前精准过滤离线 `missing` 读数。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "groups",
            "v": "North=[-7.0], City=[0.0]"
          }
        ],
        "out": [
          "Dict(\"North\" => [-7.0], \"City\" => [0.0])"
        ],
        "explain": {
          "hu": "A `City` valódi `0.0` mérése megmarad a konkrét `Vector{Float64}` csoportban.",
          "en": "`City`'s real `0.0` reading stays inside its concrete `Vector{Float64}`.",
          "zh": "`City` 的真实 `0.0` 完整保留在具体 `Vector{Float64}` 中。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért gyors a `get!(dict, key, Float64[])` minta csoportosításnál?",
        "en": "Why is `get!(dict, key, Float64[])` idiomatic for grouping in Julia?",
        "zh": "为什么分组聚合时推荐使用 `get!(dict, key, Float64[])`？"
      },
      "opts": [
        {
          "hu": "Egyetlen hash-kereséssel visszaadja a meglévő vektort vagy létrehoz egy új konkrét `Float64[]`-t",
          "en": "Retrieves the existing vector or inserts a new concrete `Float64[]` in one lookup",
          "zh": "单次哈希查找即返回已有向量或插入新具体类型 `Float64[]`"
        },
        {
          "hu": "Törli a szótárat",
          "en": "Clears the dict",
          "zh": "清空字典"
        },
        {
          "hu": "Összekeveri a típusokat",
          "en": "Mixes types into Any",
          "zh": "混入 Any 类型"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Nagyobb táblákhoz `DataFrames.jl` `combine(groupby(df, :region), :temp => safe_mean)` az ipari szabvány.",
        "en": "For large tables use `DataFrames.jl` `combine(groupby(df, :region), :temp => safe_mean)`.",
        "zh": "大型数据表可直接使用 `DataFrames.jl` 的 `combine(groupby(...))`。"
      }
    }
  },
  {
    "id": "random-reproducible",
    "num": 23,
    "track": "sciml",
    "tier": "free",
    "title": {
      "hu": "Reprodukálható Monte-Carlo (`Xoshiro(42)`)",
      "en": "Reproducible Monte Carlo (`Xoshiro(42)`)",
      "zh": "可复现蒙特卡洛仿真（`Xoshiro(42)`）"
    },
    "summary": {
      "hu": "Adj át explicit `rng = Xoshiro(42)` generátort a globális RNG helyett, hogy párhuzamos futtatásnál is bit-pontos maradjon!",
      "en": "Pass an explicit `rng = Xoshiro(42)` instead of mutating global RNG so parallel runs stay bit-identical!",
      "zh": "显式传入 `rng = Xoshiro(42)` 替代全局 RNG，确保多线程运行也比特级可复现！"
    },
    "agenticNote": {
      "hu": "Tudományos kísérlet-ágenseknél az explicit seed kötelező a megismételhető benchmarkokhoz.",
      "en": "Explicit RNG seeds are mandatory for reproducible scientific agent benchmarks.",
      "zh": "显式随机种子是科学智能体基准测试可复现的硬要求。"
    },
    "code": "using Random\nrng = Xoshiro(42)\nsamples = [randn(rng) for _ in 1:3]\nprintln(\"seeded = \", round.(samples; digits=3))",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "rng",
            "v": "Xoshiro(42)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Xoshiro` a Julia 1.7+ villámgyors, szálbiztos alapértelmezett PRNG-je.",
          "en": "`Xoshiro` is Julia's fast, thread-friendly modern PRNG.",
          "zh": "`Xoshiro` 是 Julia 高速且线程友好的现代伪随机数生成器。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "reproducible",
            "v": "bit-exact"
          }
        ],
        "out": [
          "seeded = [-0.67, 0.314, -0.354]"
        ],
        "explain": {
          "hu": "Minden gépen, minden futásban pontosan ugyanazt a mintát adja.",
          "en": "Produces bit-identical samples on every machine and CI run.",
          "zh": "在任意机器与 CI 运行中输出完全一致的样本。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb lokális `rng = Xoshiro(seed)` átadása a `Random.seed!(seed)` globális hívásnál?",
        "en": "Why pass an explicit `rng = Xoshiro(seed)` instead of calling global `Random.seed!(seed)`?",
        "zh": "为什么显式传递 `rng = Xoshiro(seed)` 比调用全局 `Random.seed!(seed)` 更好？"
      },
      "opts": [
        {
          "hu": "Nem szennyezi más függvények/szálak állapotát, és többszálú futásban is 100%-ban reprodukálható",
          "en": "Avoids mutating global state across threads or libraries, keeping parallel runs reproducible",
          "zh": "不污染其他线程或库的全局状态，保障并发仿真完全可复现"
        },
        {
          "hu": "Lassítja a számítást",
          "en": "Slows computation",
          "zh": "减慢计算"
        },
        {
          "hu": "Nem működik `randn`-nel",
          "en": "Doesn't work with `randn`",
          "zh": "不支持 `randn`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden szimulációs függvény első opcionális argumentuma legyen `rng::AbstractRNG`.",
        "en": "Accept `rng::AbstractRNG = Random.default_rng()` in simulation functions.",
        "zh": "仿真函数最佳实践是接收 `rng::AbstractRNG` 参数。"
      }
    }
  },
  {
    "id": "benchmark-tools",
    "num": 24,
    "track": "sciml",
    "tier": "free",
    "title": {
      "hu": "Teljesítmény-mérés és 0-allokációs audit",
      "en": "Benchmarking & Zero-Allocation Audits",
      "zh": "性能基准与零分配审计"
    },
    "summary": {
      "hu": "Mérj mindig bemelegítés (JIT warm-up) után, és ellenőrizd a `@allocated` bájtszámot hot loopokban!",
      "en": "Always measure after JIT warm-up and assert `@allocated f(x) == 0` in hot numerical kernels!",
      "zh": "务必在 JIT 预热后再计时，并用 `@allocated f(x) == 0` 断言热点核函数零分配！"
    },
    "agenticNote": {
      "hu": "A `1. hívás` tartalmazza az LLVM fordítási időt — a benchmark ágens sosem méri bele a fordítást a futásidőbe!",
      "en": "The first call includes LLVM compile time — benchmark agents always warm up before timing!",
      "zh": "首次调用包含 LLVM 编译时间——基准测试智能体务必先预热再计时！"
    },
    "code": "sum_sq(v::Vector{Float64}) = sum(abs2, v)\nv = collect(1.0:1000.0)\nsum_sq(v) # JIT warm-up\nallocs = @allocated sum_sq(v)\nprintln(\"result=\", sum_sq(v), \" allocs=\", allocs, \"B\")",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "phase",
            "v": "JIT warm-up"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az 1. hívás lefordítja a natív kódot; a 2. hívás már a tiszta futásidőt méri.",
          "en": "First call triggers JIT compilation; subsequent calls measure pure execution.",
          "zh": "首次调用完成 JIT 编译，后续调用才反映真实运行开销。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "allocs",
            "v": "0 bytes"
          }
        ],
        "out": [
          "result=3.338335e8 allocs=0B"
        ],
        "explain": {
          "hu": "`sum(abs2, v)` 0 bájt heap allokációval összegzi a négyzeteket!",
          "en": "`sum(abs2, v)` fuses squaring and summation with 0 bytes allocated!",
          "zh": "`sum(abs2, v)` 融合平方与求和，堆分配严格为 0 字节！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért rossz gyakorlat az első függvényhívást mérni `@time`-mal Julia-ban?",
        "en": "Why is timing the very first call to a Julia function misleading?",
        "zh": "为什么在 Julia 中对函数首次调用做 `@time` 计时会产生误导？"
      },
      "opts": [
        {
          "hu": "Az 1. hívás tartalmazza az egyszeri LLVM JIT fordítási időt és allokációkat",
          "en": "The first call includes one-time LLVM JIT compilation time and allocations",
          "zh": "首次调用包含了单次 LLVM JIT 编译耗时与编译期分配"
        },
        {
          "hu": "Az 1. hívás hibás eredményt ad",
          "en": "The first call gives the wrong math answer",
          "zh": "首次调用结果不对"
        },
        {
          "hu": "A `@time` nem működik",
          "en": "`@time` is broken",
          "zh": "`@time` 不可用"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Éles méréshez használd a `BenchmarkTools.@btime` makrót (`$v` interpolációval).",
        "en": "Use `BenchmarkTools.@btime f($v)` to interpolate variables and warm up automatically.",
        "zh": "生产级微基准推荐使用 `BenchmarkTools.@btime f($v)`。"
      }
    }
  },
  {
    "id": "interop-python-c",
    "num": 25,
    "track": "sciml",
    "tier": "free",
    "title": {
      "hu": "Nulla-overhead `ccall` (C) & Python együttműködés",
      "en": "Zero-Overhead `ccall` (C) & Python Interop",
      "zh": "零开销 `ccall`（C）与 Python 互操作"
    },
    "summary": {
      "hu": "Hívj közvetlenül C/Fortran megosztott könyvtárakat wrapper-kód nélkül `ccall`-lal (vagy Python csomagokat `PythonCall.jl`-lel).",
      "en": "Call native C/Fortran shared libraries directly with zero-overhead `ccall` (or Python via `PythonCall.jl`).",
      "zh": "用零开销 `ccall` 直接调用 C/Fortran 动态库（或通过 `PythonCall.jl` 桥接 Python）。"
    },
    "agenticNote": {
      "hu": "A meglévő C/BLAS/CUDA/Python AI ökoszisztéma azonnal elérhető marad a Julia munkafolyamatokból.",
      "en": "Existing C, BLAS, CUDA, and Python AI ecosystems remain immediately accessible from Julia.",
      "zh": "既有的 C、BLAS、CUDA 与 Python AI 生态可在 Julia 中无缝复用。"
    },
    "code": "# Direct zero-overhead C stdlib call (no glue C code!):\nc_len = ccall(:strlen, Csize_t, (Cstring,), \"Julia-SciML\")\nprintln(\"C strlen = \", c_len)",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "ccall",
            "v": "direct ABI"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `ccall` pontosan ugyanazt a gépi `CALL` utasítást fordítja, mint egy C program!",
          "en": "`ccall` emits the exact same native `CALL` machine instruction as C!",
          "zh": "`ccall` 生成与 C 语言完全相同的底层 `CALL` 机器指令！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "result",
            "v": "11"
          }
        ],
        "out": [
          "C strlen = 11"
        ],
        "explain": {
          "hu": "Nulla FFI wrapper generálás, közvetlen típuskonverzió.",
          "en": "Zero boilerplate FFI wrapper generation needed.",
          "zh": "零 FFI 胶水代码，直接完成原生调用。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi kell ahhoz, hogy Julia-ból meghívj egy C megosztott könyvtár függvényt (`ccall`)?",
        "en": "What is required to call a C shared library function via `ccall` in Julia?",
        "zh": "在 Julia 中通过 `ccall` 调用 C 动态库函数需要什么？"
      },
      "opts": [
        {
          "hu": "Semmilyen C wrapper kód — csak a szimbólumnév, visszatérési típus és argumentumtípusok tuple-ja",
          "en": "No C wrapper glue — just the symbol name, return type, and argument types tuple",
          "zh": "无需任何 C 胶水代码——只需符号名、返回类型与参数类型元组"
        },
        {
          "hu": "Egy teljes GCC újrafordítás minden híváskor",
          "en": "Recompiling GCC on every call",
          "zh": "每次调用都重新编译 GCC"
        },
        {
          "hu": "Python interpreter",
          "en": "A Python interpreter",
          "zh": "Python 解释器"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez teszi a Julia-t tökéletes ragasztó- és számítási nyelvvé HPC rendszerekben.",
        "en": "Makes Julia effortless to integrate into existing C/Fortran HPC stacks.",
        "zh": "让 Julia 轻松融入既有 C/Fortran 高性能计算栈。"
      }
    }
  },
  {
    "id": "modules-exports",
    "num": 26,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Modulok, `public` (Julia 1.11) és tiszta API határ",
      "en": "Modules, `public` (Julia 1.11) & API Surface",
      "zh": "模块、`public`（Julia 1.11）与清晰接口边界"
    },
    "summary": {
      "hu": "Jelöld ki a publikus de nem-exportált neveket Julia 1.11 `public` kulcsszóval a névtér-szennyezés elkerülésére.",
      "en": "Use Julia 1.11's `public` keyword to document stable API symbols without polluting caller namespaces.",
      "zh": "使用 Julia 1.11 新增的 `public` 关键字声明稳定公开接口而不污染调用方命名空间。"
    },
    "agenticNote": {
      "hu": "A tiszta modul-határok segítik az AI kódoló ágenseket, hogy csak stabil API-kra támaszkodjanak.",
      "en": "Clear `export` / `public` boundaries tell coding agents which symbols are stable API vs internals.",
      "zh": "清晰的 `export` / `public` 边界帮助编程智能体区分稳定 API 与内部实现。"
    },
    "code": "module WeatherCore\nexport Station, warmest_station\nstruct Station; name::String; tempC::Union{Float64, Missing}; end\nwarmest_station(xs) = nothing\nend\nprintln(names(WeatherCore))",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "exported",
            "v": "Station, warmest_station"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak a publikus felület exportálódik, a belső segédfüggvények rejtve maradnak.",
          "en": "Only the curated public API is exported while helpers stay internal.",
          "zh": "仅导出受控公共接口，内部辅助函数保持隐藏。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "symbols",
            "v": "3"
          }
        ],
        "out": [
          "[:Station, :WeatherCore, :warmest_station]"
        ],
        "explain": {
          "hu": "Tiszta, önállóan tesztelhető csomagszerkezet.",
          "en": "Clean, self-contained package layout ready for `Pkg.test()`.",
          "zh": "整洁独立的包结构，直接适配 `Pkg.test()`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mire vezette be a Julia 1.11 a `public` kulcsszót az `export` mellé?",
        "en": "Why did Julia 1.11 introduce the `public` keyword alongside `export`?",
        "zh": "Julia 1.11 为何在 `export` 之外引入 `public` 关键字？"
      },
      "opts": [
        {
          "hu": "Hivatalos publikus API-ként jelöli a szimbólumot anélkül, hogy `using MyPkg`-nél elárasztaná a névteret",
          "en": "Marks symbols as official public API without injecting them into caller scope on `using`",
          "zh": "声明其为官方公开 API，同时不在 `using` 时污染调用方作用域"
        },
        {
          "hu": "Titkosítja a modult",
          "en": "Encrypts the module",
          "zh": "加密模块"
        },
        {
          "hu": "Letiltja a függvényeket",
          "en": "Disables functions",
          "zh": "禁用函数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Segíti a szemantikus verziózást és az automatikus dokumentációt.",
        "en": "Clarifies semver guarantees for both humans and coding agents.",
        "zh": "为开发者与编程智能体明确语义化版本契约。"
      }
    }
  },
  {
    "id": "logging-structured",
    "num": 27,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Strukturált `Logging` (`@info`, `@warn`, kulcs=érték)",
      "en": "Structured `Logging` (`@info`, `@warn`)",
      "zh": "结构化 `Logging`（`@info`、`@warn` 键值对）"
    },
    "summary": {
      "hu": "Bocsáss ki strukturált kulcs-érték naplókat `using Logging` segítségével `println` helyett!",
      "en": "Emit structured key-value telemetry via `@info` / `@warn` instead of ad-hoc `println`!",
      "zh": "用 `using Logging` 的 `@info`/`@warn` 键值对替代零散 `println`！"
    },
    "agenticNote": {
      "hu": "A `Logging` alapból `stderr`-re ír, így sosem töri el egy MCP stdio szerver `stdout` JSON-RPC csatornáját!",
      "en": "Julia's `Logging` writes to `stderr` by default — keeping MCP `stdout` JSON-RPC framing 100% clean!",
      "zh": "Julia `Logging` 默认输出到 `stderr`，确保 MCP `stdout` JSON-RPC 帧 100% 纯净！"
    },
    "code": "using Logging\n@info \"sensor_tick\" station=\"Hill\" tempC=0.0 status=:online\n@warn \"sensor_offline\" station=\"Lake\" tempC=missing",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "stream",
            "v": "stderr"
          }
        ],
        "out": [
          "[ Info: sensor_tick  station=\"Hill\" tempC=0.0 status=:online"
        ],
        "explain": {
          "hu": "Típusozott kulcs-érték mezők közvetlenül JSONL loggerré alakíthatók.",
          "en": "Typed key-value pairs serialize effortlessly to JSONL log sinks.",
          "zh": "强类型键值字段可直接序列化至 JSONL 日志汇。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "level",
            "v": "Warn"
          }
        ],
        "out": [
          "[ Warn: sensor_offline  station=\"Lake\" tempC=missing"
        ],
        "explain": {
          "hu": "A `@warn` láthatóan kiemeli a `missing` offline állapotot.",
          "en": "`@warn` highlights offline `missing` readings distinctly.",
          "zh": "`@warn` 清晰标出 `missing` 离线读数。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hová ír alapértelmezés szerint a Julia `ConsoleLogger` (`@info`, `@warn`)?",
        "en": "Which stream does Julia's default `ConsoleLogger` write to?",
        "zh": "Julia 默认的 `ConsoleLogger`（`@info`/`@warn`）写入哪个流？"
      },
      "opts": [
        {
          "hu": "`stderr`-re, így nem keveredik a `stdout` programkimenettel",
          "en": "`stderr`, keeping `stdout` clean for pipes and JSON-RPC",
          "zh": "`stderr`，保持 `stdout` 专用于管道与 JSON-RPC"
        },
        {
          "hu": "A `/tmp/julia.txt` fájlba",
          "en": "To `/tmp/julia.txt`",
          "zh": "写入 `/tmp/julia.txt`"
        },
        {
          "hu": "Sehová",
          "en": "Nowhere",
          "zh": "不输出"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `with_logger(logger) do ... end` dinamikusan átirányítható JSONL fájlba is.",
        "en": "Wrap tasks in `with_logger(json_logger) do ... end` for production JSONL.",
        "zh": "生产环境可用 `with_logger` 动态切换为 JSONL 日志器。"
      }
    }
  }
];
