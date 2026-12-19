window.ACADEMY_BLUEPRINTS = [
  {
    "id": "bp-agent-lab",
    "tag": "MCP SERVER",
    "tier": "free",
    "title": {
      "hu": "Julia MCP Stdio Tudományos Szerver (`src/AgentLab.jl`)",
      "en": "Julia MCP Stdio Scientific Server (`src/AgentLab.jl`)",
      "zh": "Julia MCP Stdio 科学计算服务器（`src/AgentLab.jl`）"
    },
    "summary": {
      "hu": "Allowlistolt `Val` diszpécser, `stderr` Logging és `flush(stdout)` JSON-RPC keretezés.",
      "en": "Allowlisted `Val` dispatcher with `stderr` Logging and flushed JSON-RPC stdout framing.",
      "zh": "带 `Val` 白名单分派、`stderr` 日志与 `flush(stdout)` 帧控的 MCP 服务器。"
    },
    "code": "module AgentLab\nusing Logging, Statistics\n\nstruct Station; name::String; tempC::Union{Float64, Missing}; end\n\nfunction run_tool(::Val{:weather_report}, xs::Vector{Station})\n    online = filter(s -> !ismissing(s.tempC) && isfinite(s.tempC), xs)\n    isempty(online) && return \"{\\\"status\\\":\\\"outage\\\",\\\"warmest\\\":null}\"\n    w = argmax(s -> Float64(s.tempC), online)\n    return \"{\\\"status\\\":\\\"ok\\\",\\\"warmest\\\":{\\\"name\\\":\\\"$(w.name)\\\",\\\"tempC\\\":$(w.tempC)}}\" \nend\n\nfunction send_rpc(id::Int, result_json::String)\n    @info \"rpc_ok\" id=id\n    println(stdout, \"{\\\"jsonrpc\\\":\\\"2.0\\\",\\\"id\\\":\", id, \",\\\"result\\\":\", result_json, \"}\")\n    flush(stdout)\nend\nend",
    "manifest": "name = \"AgentLab\"\nuuid = \"a1b2c3d4-0000-4000-8000-000000004219\"\nversion = \"1.0.0\"\n[deps]\nLogging = \"56ddb016-857b-54e1-b83d-db3d586db5c9\"\nStatistics = \"10745b16-79ce-11e8-11f9-7d13ad32a3b2\"\n[compat]\njulia = \"1.11\"",
    "agentsMd": "# AGENTS.md — Julia & SciML Repo\n- Always verify edits with: `julia --project -e 'using Pkg; Pkg.test()'`.\n- Handle `missing` explicitly via `Union{Float64, Missing}` and `skipmissing` — never substitute `0.0`!\n- Guard hot kernels with `@inferred` and `@allocated == 0`.\n- Never call `eval` on LLM input; route all MCP logs to `stderr` and `flush(stdout)`.",
    "flow": {
      "hu": [
        "1. JSON-RPC kérés olvasása `stdin`-ről",
        "2. `Val(:tool)` típusbiztos allowlist diszpécser",
        "3. Típusstabil Julia számítás `missing` védelemmel",
        "4. Kompakt JSON-RPC `stdout` + `flush(stdout)`"
      ],
      "en": [
        "1. Read JSON-RPC request on `stdin`",
        "2. Dispatch via compile-time `Val(:tool)` allowlist",
        "3. Run type-stable `missing`-safe Julia math",
        "4. Write JSON-RPC on `stdout` + `flush(stdout)`"
      ],
      "zh": [
        "1. 从 `stdin` 读取 JSON-RPC 请求",
        "2. 经 `Val(:tool)` 白名单安全分派",
        "3. 执行类型稳定且 `missing` 安全的 Julia 计算",
        "4. 向 `stdout` 输出 JSON-RPC 并 `flush(stdout)`"
      ]
    }
  },
  {
    "id": "bp-weather-jl",
    "tag": "WEATHER CAPSTONE",
    "tier": "free",
    "title": {
      "hu": "`weather.jl` — `missing` vs `0.0°C` Típusstabil Modul",
      "en": "`weather.jl` — Type-Stable `missing` vs `0.0°C` Module",
      "zh": "`weather.jl`——类型稳定 `missing` 对比 `0.0°C` 模块"
    },
    "summary": {
      "hu": "Teljes fagyhullám-, nulla- és áramszünet-tesztelt időjárás-elemző `@inferred` garanciával.",
      "en": "Cold-snap, zero, and outage-verified telemetry analyzer with `@inferred` guarantee.",
      "zh": "通过寒潮、零度与全站离线及 `@inferred` 验证的气象分析模块。"
    },
    "code": "using Statistics, Test\nstruct Station; name::String; tempC::Union{Float64, Missing}; end\nstruct WeatherReport; status::Symbol; online::Int; meanC::Union{Float64, Missing}; warmest::Union{Station, Missing}; end\n\nfunction weather_report(xs::Vector{Station})::WeatherReport\n    online = filter(s -> !ismissing(s.tempC) && isfinite(s.tempC), xs)\n    isempty(online) && return WeatherReport(:outage, 0, missing, missing)\n    w = argmax(s -> Float64(s.tempC), online)\n    return WeatherReport(:ok, length(online), mean(s -> Float64(s.tempC), online), w)\nend",
    "manifest": "# test/runtests.jl\nusing Test\n@test (@inferred weather_report([Station(\"Hill\", 0.0), Station(\"Park\", -4.0), Station(\"Lake\", missing)])).warmest.name == \"Hill\"\n@test (@inferred weather_report([Station(\"Lake\", missing)])).status === :outage",
    "agentsMd": "# Weather Invariants\n- 0.0 is freezing; missing is offline.\n- Always test missing == missing with ismissing() or isequal().\n- Keep weather_report 100% @inferred.",
    "flow": {
      "hu": [
        "1. Konkrét `Station` vektor (`Union{Float64, Missing}`)",
        "2. `!ismissing && isfinite` szűrés",
        "3. Üres -> `WeatherReport(:outage, 0, missing, missing)`",
        "4. Aktív -> `argmax` + `mean` (`@inferred`)"
      ],
      "en": [
        "1. Concrete `Station` vector (`Union{Float64, Missing}`)",
        "2. Filter `!ismissing && isfinite`",
        "3. Empty -> `WeatherReport(:outage, 0, missing, missing)`",
        "4. Active -> `argmax` + `mean` (`@inferred`)"
      ],
      "zh": [
        "1. 具体类型 `Station` 向量（`Union{Float64, Missing}`）",
        "2. `!ismissing && isfinite` 精准筛选",
        "3. 全空 -> `WeatherReport(:outage, 0, missing, missing)`",
        "4. 在线 -> `argmax` + `mean`（`@inferred` 通过）"
      ]
    }
  },
  {
    "id": "bp-sciml-react",
    "tag": "SCIML REACT",
    "tier": "free",
    "title": {
      "hu": "Differenciálható SciML + Fizikai Invariáns Hurok",
      "en": "Differentiable SciML + Physical Invariant Loop",
      "zh": "可微 SciML 与物理不变量闭环"
    },
    "summary": {
      "hu": "Előre-módú `Dual` AD + fizikai tartomány-őrszem + atomikus költségkeret.",
      "en": "Forward-mode `Dual` AD + physical bounds validator + atomic budget cap.",
      "zh": "前向 `Dual` 自动微分 + 物理范围守卫 + 原子预算上限。"
    },
    "code": "struct Dual{T<:Real} <: Real; v::T; d::T; end\nBase.:+(a::Dual, b::Dual) = Dual(a.v + b.v, a.d + b.d)\nBase.:*(a::Dual, b::Dual) = Dual(a.v * b.v, a.v * b.d + a.d * b.v)\n\nfunction safe_step(k::Float64, budget::Threads.Atomic{Int})\n    (k > 0 && isfinite(k)) || return :invalid_physics\n    Threads.atomic_sub!(budget, 1) <= 0 && return :budget_exhausted\n    return :ok\nend",
    "manifest": "[deps]\nLinearAlgebra = \"37e2e46d-f89d-539d-b4ee-838fcccc9c8e\"\nRandom = \"9a3f8284-a2c9-5f02-9a11-845980a1fd5c\"",
    "agentsMd": "# SciML Agent Rules\n- Validate physical parameter positivity and finiteness before solving.\n- Seed all Monte Carlo runs with explicit Xoshiro(seed).\n- Cap solver iterations and atomic trial budgets.",
    "flow": {
      "hu": [
        "1. Paraméterek fizikai tartomány-ellenőrzése",
        "2. Atomikus költségkeret foglalása",
        "3. `Dual` / SciML szimuláció futtatása",
        "4. Reziduális kiértékelés `≈` toleranciával"
      ],
      "en": [
        "1. Validate physical parameter domain bounds",
        "2. Reserve atomic trial budget",
        "3. Execute `Dual` / SciML forward simulation",
        "4. Evaluate residuals with `≈` tolerance"
      ],
      "zh": [
        "1. 校验物理参数范围合法性",
        "2. 原子扣减实验预算",
        "3. 执行 `Dual` / SciML 前向仿真",
        "4. 用 `≈` 容差评估残差收敛"
      ]
    }
  },
  {
    "id": "bp-blas-rag",
    "tag": "PRO VECTOR RAG",
    "tier": "pro",
    "title": {
      "hu": "[PRO] BLAS Koszinusz Vector RAG & Telemetria",
      "en": "[PRO] BLAS Cosine Vector RAG & Telemetry",
      "zh": "[PRO] BLAS 余弦向量 RAG 与遥测"
    },
    "summary": {
      "hu": "0.2 ms-os in-memory vektor-kereső `E' * q` és `partialsortperm` segítségével.",
      "en": "0.2ms in-memory vector retrieval via `E' * q` and O(N) `partialsortperm`.",
      "zh": "基于 `E' * q` 与 O(N) `partialsortperm` 的 0.2ms 内存向量检索引擎。"
    },
    "code": "using LinearAlgebra\nfunction topk_cosine(E::Matrix{Float32}, q::Vector{Float32}, k::Int)\n    t0 = time_ns()\n    scores = E' * q\n    idx = partialsortperm(scores, 1:min(k, length(scores)); rev=true)\n    ms = (time_ns() - t0) / 1e6\n    return (indices=idx, scores=scores[idx], latency_ms=ms)\nend",
    "manifest": "# Uses Float32 for 2x SIMD bandwidth & GPU compatibility\n[compat]\njulia = \"1.11\"",
    "agentsMd": "# Local Vector RAG Rules\n- Store unit-normalized Float32 columns in column-major Matrix{Float32}.\n- Use partialsortperm instead of full sortperm.\n- Emit latency_ms telemetry on every query.",
    "flow": {
      "hu": [
        "1. Oszlopfolytonos `Matrix{Float32}` egység-normalizált tárolás",
        "2. Nulla-másolású `E' * q` BLAS `gemv`",
        "3. O(N) `partialsortperm` top-K kiválasztás",
        "4. `latency_ms` telemetria naplózása"
      ],
      "en": [
        "1. Column-major unit-normalized `Matrix{Float32}`",
        "2. Zero-copy `E' * q` BLAS `gemv`",
        "3. O(N) `partialsortperm` top-K selection",
        "4. Emit `latency_ms` telemetry"
      ],
      "zh": [
        "1. 列主序单位归一化 `Matrix{Float32}` 存储",
        "2. 零拷贝 `E' * q` BLAS `gemv` 计算",
        "3. O(N) `partialsortperm` 选出 Top-K",
        "4. 记录 `latency_ms` 检索遥测"
      ]
    }
  },
  {
    "id": "bp-sciml-auditor",
    "tag": "PRO AUDITOR",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Autonóm Tudományos Benchmark & Típus-Auditor",
      "en": "[PRO] Autonomous Benchmark & Type-Stability Auditor",
      "zh": "[PRO] 自主科学基准与类型稳定性审计器"
    },
    "summary": {
      "hu": "Teljes `Pkg.test()`, `@inferred`, `@allocated == 0`, `Aqua.jl` és `JET.jl` CI auditor.",
      "en": "Full `Pkg.test()`, `@inferred`, `@allocated == 0`, `Aqua.jl`, and `JET.jl` CI auditor.",
      "zh": "涵盖 `Pkg.test()`、`@inferred`、零分配、`Aqua.jl` 与 `JET.jl` 的全套 CI 审计器。"
    },
    "code": "using Test\nfunction audit_scientific_kernel(f, x)\n    f(x) # JIT warm-up\n    val = @inferred f(x)\n    bytes = @allocated f(x)\n    @test bytes == 0\n    return (ok=true, bytes=bytes, result_type=typeof(val))\nend",
    "manifest": "# CI verify command\n# julia --startup-file=no --project -e 'using Pkg; Pkg.test()'",
    "agentsMd": "# Autonomous Julia Auditor\n- Block merge on any @inferred failure or non-zero hot-kernel allocation.\n- Run Aqua.test_all and JET.report_package in CI.\n- Isolate any untrusted agent execution in scrubbed-ENV containers.",
    "flow": {
      "hu": [
        "1. JIT warm-up futtatás",
        "2. `@inferred` + `JET` típusstabilitás-audit",
        "3. `@allocated == 0` memória-ellenőrzés",
        "4. `Aqua` + `Pkg.test()` végső zöld pecsét"
      ],
      "en": [
        "1. JIT warm-up pass",
        "2. `@inferred` + `JET` type-stability audit",
        "3. `@allocated == 0` allocation gate",
        "4. `Aqua` + `Pkg.test()` final verdict"
      ],
      "zh": [
        "1. JIT 预热执行",
        "2. `@inferred` 与 `JET` 类型稳定性审计",
        "3. `@allocated == 0` 零分配门禁",
        "4. `Aqua` 与 `Pkg.test()` 签发最终裁决"
      ]
    }
  }
];
