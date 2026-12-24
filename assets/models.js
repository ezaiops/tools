window.EZ_MODELS = {
  "updated": "2026-12-25",
  "models": [
    {
      "id": "gpt-6-3-astra",
      "rank": 1,
      "name": "GPT-6.3 Astra",
      "provider": "OpenAI",
      "input": 8.0,
      "output": 40.0,
      "cached_input": 0.4,
      "context": "1.05M",
      "tier_threshold": 272000,
      "input_high": 16.0,
      "output_high": 60.0,
      "note": "Flagship, released 2026-12-11. Same $8/$40 per 1M and $0.40 cache reads as GPT-6.2 Astra, which it replaces; Standard and Fast API speed up 25%. First Astra with native audio and video perception. Prompts above 272K tokens bill the whole request at $16/$60",
      "detail": {
        "verified": "2026-12-12",
        "faq": [
          {
            "q": "How much does GPT-6.3 Astra cost per 1M tokens?",
            "a": "$8.00 per 1M input tokens and $40.00 per 1M output tokens, unchanged from GPT-6.2 Astra. Cached input bills at $0.40 per 1M; cache writes cost $10.00 per 1M for 30-minute retention or $20.00 for 12 hours. Batch and Flex run at half price, Fast at 2x and Ultrafast at 3x, and eligible background requests are 30-40% below Standard."
          },
          {
            "q": "Does GPT-6.3 Astra still charge more for long prompts?",
            "a": "Yes. The 272K cliff carries over: a request above 272K input tokens re-bills the entire request at $16.00 input, $0.80 cached and $60.00 output. Size long-document pipelines against the higher tier from the start."
          },
          {
            "q": "What is new in GPT-6.3 Astra versus GPT-6.2 Astra?",
            "a": "The headline price is identical, but Standard and Fast API processing are 25% faster, ChatGPT Plus through Enterprise allowances triple, and Astra can perceive motion and sound natively for the first time. On Artificial Analysis' index it scores 64 at max effort, one point behind Claude Fable 5.2's 65 and ahead of Gemini 4 Neon's 62, while one head-to-head put a comparable task at roughly a quarter of Fable 5.2's cost."
          },
          {
            "q": "Is there a specialized GPT-6.3 Astra configuration?",
            "a": "OpenAI lists a healthcare configuration, gpt-6.3-astra-healthcare, at the same $8/$40 rate with promotional pricing through 2026-12-31. It is a gated configuration rather than a general model, so it is not tracked here."
          }
        ],
        "sections": [
          {
            "h2": "What GPT-6.3 Astra costs",
            "paras": [
              "$8 per 1M input tokens and $40 per 1M output tokens, with cache reads at $0.40 — the same card as GPT-6.2 Astra, which it replaces on 2026-12-11. Cache writes are $10.00 per 1M for 30 minutes or $20.00 for 12 hours, Batch and Flex run at half price, and eligible background requests are 30% below Standard on a 2-hour window or 40% on an 8-hour window.",
              "The 272K long-context cliff is unchanged: cross 272K input tokens and the whole request re-bills at $16/$60. OpenAI's docs apply that premium to the entire request rather than just the excess, so plan long-document workloads against the higher tier from the start."
            ]
          },
          {
            "h2": "Faster service, native perception, same price",
            "paras": [
              "OpenAI kept the $8/$40 flagship price and spent the release on throughput and capability. Standard and Fast API processing are 25% faster, ChatGPT Plus through Enterprise usage allowances triple, and Astra can directly perceive motion and sound for the first time — the input stack accepts text, images, audio and files.",
              "On Artificial Analysis' intelligence index GPT-6.3 Astra reaches 64 at maximum effort, one point behind Claude Fable 5.2 and two ahead of Gemini 4 Neon. One head-to-head put a comparable task at roughly a quarter of Fable 5.2's cost. Treat either number as a snapshot: the practical choice still hinges on cache hit rate, throughput and the 272K cliff on your own workload."
            ]
          }
        ]
      }
    },
    {
      "id": "gpt-6-2-astra",
      "rank": 1,
      "name": "GPT-6.2 Astra",
      "provider": "OpenAI",
      "input": 8.0,
      "output": 40.0,
      "cached_input": 0.4,
      "context": "1.05M",
      "tier_threshold": 272000,
      "input_high": 16.0,
      "output_high": 60.0,
      "note": "Previous flagship, released 2026-11-18 and superseded by GPT-6.3 Astra on 2026-12-11. $8/$40 per 1M with $0.40 cache reads — 20% below GPT-6 Astra's $10/$50. Prompts above 272K tokens bill the whole request at $16/$60",
      "detail": {
        "verified": "2026-11-26",
        "faq": [
          {
            "q": "How much does GPT-6.2 Astra cost per 1M tokens?",
            "a": "$8.00 per 1M input tokens and $40.00 per 1M output tokens. Cached input bills at $0.40 per 1M, and cache writes cost $10.00 per 1M for a 30-minute retention window or $20.00 for 12 hours."
          },
          {
            "q": "Does GPT-6.2 Astra charge more for long prompts?",
            "a": "Yes, the same 272K cliff as GPT-6 Astra. Requests above 272K input tokens bill the entire request at double the input and cache rates and 1.5x the output rate: $16.00 in, $0.80 cached, $60.00 out."
          },
          {
            "q": "How does GPT-6.2 Astra compare with Claude Fable 5.2?",
            "a": "Both list at $8/$40 per 1M, but Astra's cache read is $0.40 against Fable 5.2's $0.20. On Artificial Analysis' index Astra scores 62 against Fable 5.2's 65, and one head-to-head pegged an Astra task at about $4 — roughly 5% of the equivalent Fable 5.2 task cost."
          },
          {
            "q": "Is there a batch discount on GPT-6.2 Astra?",
            "a": "Batch and Flex processing run at half-price ($4.00/$20.00), Fast mode doubles the standard rate, and Ultrafast bills at 3x. Eligible background requests are 30-40% below Standard depending on the completion window."
          }
        ],
        "sections": [
          {
            "h2": "What GPT-6.2 Astra costs",
            "paras": [
              "$8 per 1M input tokens and $40 per 1M output tokens, with cache reads at $0.40. That is a 20% cut from GPT-6 Astra's $10/$50 and puts it exactly level with Claude Fable 5.2 on headline price — the first time OpenAI's flagship has matched Anthropic's on list price.",
              "The 272K long-context cliff carries over unchanged: a request over 272K input tokens is re-billed for the whole request at $16/$60. OpenAI's own docs are explicit that this applies to the entire request, not just the excess, so long-document pipelines should be sized against the higher tier from the start."
            ]
          },
          {
            "h2": "Where Astra sits against Sol and Fable 5.2",
            "paras": [
              "GPT-6.2 pairs Astra with Sol at $2/$10. The five-to-one gap between them is the same ladder GPT-6.1 used, and the routing advice is unchanged: Sol for high-volume coding and agent loops, Astra for the slice where reasoning depth decides the outcome.",
              "Against Fable 5.2 the gap is narrower — same list price, and Astra leads on some agent benchmarks (78.3% on Agents' Last Exam) while trailing on the aggregate index. Buyers comparing the two should decide on their own workload mix, not the headline score, because cache pricing and throughput shape the real bill."
            ]
          }
        ]
      }
    },
    {
      "id": "gpt-6-astra",
      "rank": 1,
      "name": "GPT-6 Astra",
      "provider": "OpenAI",
      "input": 10.0,
      "output": 50.0,
      "cached_input": 1.0,
      "context": "1.05M",
      "tier_threshold": 272000,
      "input_high": 20.0,
      "output_high": 75.0,
      "note": "Flagship. Prompts above 272K tokens bill at $20/$75"
    },
    {
      "id": "gemini-4-neon",
      "rank": 3,
      "name": "Gemini 4 Neon",
      "provider": "Google",
      "input": 3.0,
      "output": 15.0,
      "cached_input": 0.15,
      "context": "1.05M",
      "note": "Released 2026-11-18 as the cost-efficient mid-tier of the Gemini 4 family. $3/$15 per 1M with $0.15 cache reads; per-task cost about 17% below Carbon and ~40% faster completion",
      "detail": {
        "verified": "2026-11-26",
        "faq": [
          {
            "q": "How much does Gemini 4 Neon cost per 1M tokens?",
            "a": "$3.00 per 1M input tokens and $15.00 per 1M output tokens, with cached input at $0.15 per 1M — 5% of the input rate. The free tier covers limited requests on both AI Studio and the Gemini API."
          },
          {
            "q": "How does Neon compare with Gemini 4 Carbon?",
            "a": "Carbon lists at $2/$10 (promo) and Neon at $3/$15 (standard). Independent tests measured Neon's per-task cost at roughly 17% below Carbon's with ~40% shorter completion time, which is the whole pitch: a mid-tier model that undercuts the flagship on delivered tasks."
          },
          {
            "q": "Is Gemini 4 Neon a reasoning model?",
            "a": "Neon targets complex, multi-step AI tasks and scores 61 on Artificial Analysis' intelligence index — third globally, ahead of its price tier. Google routes it for agents and long workflows rather than simple chat completions."
          }
        ],
        "sections": [
          {
            "h2": "What Gemini 4 Neon costs",
            "paras": [
              "$3 per 1M input and $15 per 1M output, with cache reads at $0.15 — a 95% discount on the input rate for repeated prefixes. The 1.05M-token window bills at one flat rate with no long-context tier, unlike Gemini 3.1 Pro's 200K break.",
              "Neon lands between the promotional Carbon ($2/$10, rising to $4/$20 on 2026-12-01) and Hydrogen ($1.50/$7.50). Priced on delivered task cost rather than headline tokens, it is the family's value pick for agent workloads."
            ]
          },
          {
            "h2": "Neon, Carbon or Hydrogen",
            "paras": [
              "Hydrogen is the cheap volume tier at $1.50/$7.50, Carbon the premium reasoning tier, and Neon the middle. Google positions Neon for complex AI tasks where you want flagship-adjacent judgement without flagship spend.",
              "The practical rule: route simple classification and extraction to Hydrogen, agent and coding loops with a real failure cost to Neon, and reserve Carbon for the small slice where the depth of reasoning is the deciding factor."
            ]
          }
        ]
      }
    },
    {
      "id": "gpt-6-2-sol",
      "rank": 4,
      "name": "GPT-6.2 Sol",
      "provider": "OpenAI",
      "input": 2.0,
      "output": 10.0,
      "cached_input": 0.1,
      "context": "1.05M",
      "note": "Everyday workhorse released 2026-11-18 alongside Astra. Holds GPT-6.1 Sol's $2/$10 pricing with $0.10 cache reads — and unlike Astra it has no long-context surcharge",
      "specs": {
        "Max output": "128K",
        "Image input": "Supported"
      },
      "detail": {
        "verified": "2026-11-26",
        "faq": [
          {
            "q": "How much does GPT-6.2 Sol cost per 1M tokens?",
            "a": "$2.00 per 1M input tokens and $10.00 per 1M output tokens, unchanged from GPT-6.1 Sol. Cached input bills at $0.10 per 1M, and cache writes cost $2.50 per 1M for a 30-minute window or $5.00 for 12 hours."
          },
          {
            "q": "Does GPT-6.2 Sol have a long-context surcharge?",
            "a": "No. OpenAI lists no 272K tier for Sol, unlike Astra — the $2/$10 rate holds across the whole 1.05M context window. For long-document work this makes Sol structurally cheaper per token than the flagships."
          },
          {
            "q": "What changed from GPT-6.1 Sol?",
            "a": "Pricing and context are identical. The 6.2 update is behavioural: improvements in agentic workflows, code generation and multi-step tasks, with fewer tokens spent per task, which lowers effective per-task cost."
          }
        ],
        "sections": [
          {
            "h2": "What GPT-6.2 Sol costs",
            "paras": [
              "$2 per 1M input and $10 per 1M output, the same card as GPT-6.1 Sol, with a flat rate across the 1.05M context window — no 272K cliff. That flatness is the practical difference from Astra, and it makes Sol the default choice for any workload that regularly passes deep into long context.",
              "Batch and Flex halve the rate to $1/$5; Fast mode doubles it; background completion windows take 30-40% off the standard price."
            ]
          },
          {
            "h2": "Sol vs Astra vs Terra",
            "paras": [
              "The 6.2 range is a five-to-one ladder from Terra at $1/$5 through Sol at $2/$10 to Astra at $8/$40. Sol takes the middle slot for exactly the work its name implies: everyday professional tasks, coding, and agent loops with a moderate failure cost.",
              "When a prompt routinely crosses 272K tokens, the comparison shifts: Astra re-bills the whole request at $16/$60 while Sol stays at $2/$10. For long-context pipelines that is often the deciding line in the budget."
            ]
          }
        ]
      }
    },
    {
      "id": "gpt-6-1-sol",
      "rank": 4,
      "name": "GPT-6.1 Sol",
      "provider": "OpenAI",
      "input": 2.0,
      "output": 10.0,
      "cached_input": 0.1,
      "context": "1.05M",
      "tier_threshold": 272000,
      "input_high": 4.0,
      "output_high": 15.0,
      "note": "High-demand coding and agent tier; cache read $0.10 per 1M and cache writes $2.50. Prompts above 272K tokens bill at $4/$15 for the full request",
      "specs": {
        "Max output": "128K",
        "Knowledge cutoff": "2026-04-30",
        "Image input": "Supported",
        "Cache write (30 min)": "$2.50 / 1M",
        "Cache write (12 h)": "$5.00 / 1M"
      },
      "detail": {
        "verified": "2026-10-28",
        "faq": [
          {
            "q": "How much does GPT-6.1 Sol cost per 1M tokens?",
            "a": "$2.00 per 1M input tokens and $10.00 per 1M output tokens. Cached input bills at $0.10 per 1M, and cache writes cost $2.50 per 1M for 30-minute retention."
          },
          {
            "q": "Does GPT-6.1 Sol charge more for long prompts?",
            "a": "Yes. Requests above 272K input tokens are billed at 2x the input and cache rates and 1.5x the output rate, so $4.00 in and $15.00 out, applied to the whole request rather than only the excess tokens."
          },
          {
            "q": "Is there a batch discount on GPT-6.1 Sol?",
            "a": "Yes. Batch and Flex processing run at 50% of the standard rate ($1.00/$5.00), while Fast mode doubles it to $4.00/$20.00."
          },
          {
            "q": "What is the difference between GPT-6.1 Sol and GPT-6.1 Terra?",
            "a": "Terra is exactly half the price of Sol on both input and output ($1.00/$5.00 against $2.00/$10.00) with the same 1.05M context window. Sol targets complex coding and long-horizon agent work; Terra targets high-volume computer use, visual reasoning and writing."
          }
        ],
        "sections": [
          {
            "h2": "Where Sol sits between Terra and Astra",
            "paras": [
              "The GPT-6.1 family prices three tiers a factor of five apart: Terra at $1/$5, Sol at $2/$10, Astra at $10/$50. Sol is the middle of that ladder, and its own description — high-demand coding and agent work — is the most useful guide to what it is for.",
              "The practical rule is to route by failure cost, not by ambition. Classification, extraction, summarisation and routine edits run on Terra at half the price; most workloads never notice. Sol earns its premium on multi-step coding and agent loops where a wrong answer costs more than the tokens. Astra is for the small slice where reasoning depth decides the outcome — spending 5x on every request to cover that slice is how budgets disappear."
            ]
          },
          {
            "h2": "The 272K cliff, and why it is worse than it looks",
            "paras": [
              "Prompts above 272K tokens bill the entire request at $4/$15 instead of $2/$10 — double on input, 1.5x on output. The premium applies to the whole request, not just the tokens past the threshold, so cost jumps in a step rather than a slope.",
              "A 300K-token prompt with 10K of output costs $1.35 rather than the $0.70 the base rate implies, an increase of 93% for a 10% longer prompt. Two consequences: keep requests just under the line where you can, and when a document genuinely exceeds it, compare the tiered price against splitting the work into two sub-272K calls or caching the shared prefix. On long-document pipelines the difference between 270K and 280K per request is usually the largest single line in the bill."
            ]
          }
        ]
      }
    },
    {
      "id": "gpt-6-1-terra",
      "rank": 9,
      "name": "GPT-6.1 Terra",
      "provider": "OpenAI",
      "input": 1.0,
      "output": 5.0,
      "cached_input": 0.05,
      "context": "1.05M",
      "tier_threshold": 272000,
      "input_high": 2.0,
      "output_high": 7.5,
      "note": "Released 2026-10-26. A tenth of GPT-6 Astra on both rates and half of GPT-6.1 Sol; prompts above 272K tokens bill at $2/$7.50 for the full request",
      "specs": {
        "Max output": "128K",
        "Knowledge cutoff": "2026-06-01",
        "Image input": "Supported",
        "Cache write (30 min)": "$1.25 / 1M",
        "Cache write (12 h)": "$2.50 / 1M"
      },
      "detail": {
        "verified": "2026-10-28",
        "tables": [
          {
            "title": "Same workload on GPT-6.1 Terra and GPT-6.1 Sol",
            "head": [
              "Workload",
              "Input tokens",
              "Output tokens",
              "GPT-6.1 Terra",
              "GPT-6.1 Sol"
            ],
            "rows": [
              [
                "Single summarization call",
                "1M",
                "100K",
                "$1.50",
                "$3.00"
              ],
              [
                "Long document pass, no cache reuse",
                "1M",
                "20K",
                "$1.10",
                "$2.20"
              ],
              [
                "Cached agent loop, one turn",
                "50K (45K cache hit)",
                "5K",
                "$0.032",
                "$0.065"
              ],
              [
                "That loop, 20 turns/day for 30 days",
                "30M",
                "3M",
                "$19.35",
                "$38.70"
              ]
            ],
            "note": "Computed from the standard rates above. The same 30M/3M agent loop bills $207 a month on GPT-6 Astra."
          }
        ],
        "sections": [
          {
            "h2": "What GPT-6.1 Terra actually costs",
            "paras": [
              "$1.00 per 1M input tokens and $5.00 per 1M output tokens, with cache hits at $0.05 — five percent of the uncached rate. Cache writes are the only number that surprises people: $1.25 per 1M for 30-minute retention and $2.50 for 12-hour retention, so a workload that rewrites its prefix every turn pays for the writes it never reads.",
              "The model sits exactly halfway between GPT-6.1 Sol and nothing: Sol costs $2/$10, so Terra is half on both sides, and GPT-6 Astra costs $10/$50, so Terra is a tenth. For the same 1.05M context window and the same 128K maximum output, that is the widest price gap OpenAI has put between two tiers with identical context limits."
            ]
          },
          {
            "h2": "The 272K cliff is the number to watch",
            "paras": [
              "Terra inherits the same long-context rule as Astra and Sol: a request above 272K input tokens is billed at 2x the input and cache rates and 1.5x the output rate, and the multiplier applies to the entire request, not just the tokens past the threshold. A 400K-token prompt with 20K of output costs $0.95 instead of $0.50, which means the cost of crossing the line is 90% of the request, not 32% of it.",
              "In practice that makes chunking cheaper than long context below roughly 272K, and it makes 300K-token requests the most expensive mistake on this price list. Measure prompt length before you assume the headline rate."
            ]
          },
          {
            "h2": "Why the per-token price understates the shift",
            "paras": [
              "OpenAI's own numbers put GPT-6.1 Terra at 57.6% on Agents' Last Exam at medium reasoning effort, against 42.6% for GPT-5.6 Terra, at $0.29 per task versus $0.84. A 15-point accuracy gain and a 65% cost cut at the same time is the reason this tier matters: the constraint on always-on agents was never capability, it was whether you could afford to let them run.",
              "Treat vendor benchmarks as directional. The 50.3% Terminal-Bench 4.0 figure at maximum reasoning effort still means half of those tasks go unsolved, and every headline number here comes from the vendor's own harness."
            ]
          }
        ],
        "faq": [
          {
            "q": "How much does GPT-6.1 Terra cost per 1M tokens?",
            "a": "$1.00 per 1M input tokens and $5.00 per 1M output tokens. Cached input bills at $0.05 per 1M, and cache writes cost $1.25 per 1M for 30-minute retention or $2.50 for 12-hour retention."
          },
          {
            "q": "Is GPT-6.1 Terra cheaper than GPT-6.1 Sol?",
            "a": "Yes, by exactly half: $1.00/$5.00 against Sol's $2.00/$10.00, with the same 1.05M context window and 128K maximum output. Sol is the tier for complex coding and long-horizon reasoning; Terra is the tier for high-volume computer use, visual reasoning and writing."
          },
          {
            "q": "What happens above 272K input tokens?",
            "a": "The whole request is repriced at 2x input and cache rates and 1.5x output: $2.00 in, $0.10 cached in, $7.50 out. The multiplier applies to every token in the request, so a 300K-token prompt costs more than twice what the same prompt costs at 270K."
          },
          {
            "q": "Does GPT-6.1 Terra have a batch discount?",
            "a": "Yes. Batch and Flex processing cost 50% of standard ($0.50/$2.50), and Fast mode costs 2x standard. The long-context multiplier stacks on top of whichever mode you pick."
          },
          {
            "q": "What is GPT-6.1 Terra's context window and knowledge cutoff?",
            "a": "1,050,000 tokens of context and 128,000 maximum output tokens, with a knowledge cutoff of 1 June 2026. Reasoning effort can be set to none, low, medium, high, xhigh or max, and medium is the default."
          }
        ]
      }
    },
    {
      "id": "gpt-6-luna",
      "name": "GPT-6 Luna",
      "provider": "OpenAI",
      "input": 0.1,
      "output": 0.5,
      "cached_input": 0.01,
      "context": "1.05M",
      "note": "Cheapest GPT-6 tier"
    },
    {
      "id": "gpt-5-6-sol",
      "name": "GPT-5.6 Sol",
      "provider": "OpenAI",
      "input": 5.0,
      "output": 30.0,
      "cached_input": 0.5,
      "context": null,
      "note": "Previous-generation flagship, superseded by GPT-6.2 Sol. From 2026-12-01 the API rate is $5/$30 per 1M with $0.50 cache reads"
    },
    {
      "id": "gpt-5-6-terra",
      "name": "GPT-5.6 Terra",
      "provider": "OpenAI",
      "input": 2.0,
      "output": 12.0,
      "cached_input": null,
      "context": null,
      "note": "Mid-tier of the GPT-5.6 family"
    },
    {
      "id": "gpt-5-6-luna",
      "name": "GPT-5.6 Luna",
      "provider": "OpenAI",
      "input": 0.2,
      "output": 1.2,
      "cached_input": null,
      "context": null,
      "note": "Budget tier of the GPT-5.6 family"
    },
    {
      "id": "claude-fable-5-1",
      "rank": 2,
      "name": "Claude Fable 5.1",
      "provider": "Anthropic",
      "input": 10.0,
      "output": 50.0,
      "cached_input": 0.25,
      "context": "1M",
      "note": "Superseded by Claude Fable 5.2 on 2026-11-10; still available under Anthropic's Additional models at the same $10/$50 rate"
    },
    {
      "id": "claude-opus-5-6",
      "rank": 5,
      "name": "Claude Opus 5.6",
      "provider": "Anthropic",
      "input": 4.0,
      "output": 20.0,
      "cached_input": 0.2,
      "context": "1M",
      "note": "Released 2026-12-21 as Anthropic's flagship, succeeding Claude Opus 5.5 at the same $4/$20 with $0.20 cache reads and $5 5-minute / $8 1-hour cache writes. 1M context and 128K max output; thinking is always on and effort defaults to medium. Strong coding and visual/spatial gains, but adaptive thinking, a new tokenizer (~35% more tokens) and safety classifier fallbacks are migration caveats",
      "specs": {
        "Model ID": "claude-opus-5-6",
        "Predecessor": "Claude Opus 5.5",
        "Context": "1,000,000 tokens",
        "Max output": "128K tokens",
        "Input modalities": "Text, image, file",
        "Thinking": "Adaptive, always on (cannot be disabled)",
        "Cache write": "$5 (5 min) / $8 (1 hr) per 1M"
      },
      "detail": {
        "verified": "2026-12-24",
        "faq": [
          {
            "q": "How much does Claude Opus 5.6 cost per 1M tokens?",
            "a": "$4 per 1M input tokens, $20 per 1M output tokens, with cache reads at $0.20 and cache writes at $5 per 1M for 5 minutes or $8 per 1M for 1 hour. That is the same card as Claude Opus 5.5, which it replaces. Fast mode is $8/$40, Batch API takes 50% off, and US data residency or regional endpoints add 10%."
          },
          {
            "q": "What changed from Claude Opus 5.5?",
            "a": "Anthropic reports a large jump in agentic coding and visual/spatial reasoning: on its published table, FrontierCode 2.0 rises from 47.3% to 57.6%, Terminal-Bench-Science from 58.7% to 79.3%, and the Artificial Analysis Intelligence Index v5.1 from 55 to 65 (at max effort). Those are vendor-run numbers; the API price did not change."
          },
          {
            "q": "What are the migration caveats with Opus 5.6?",
            "a": "Thinking is mandatory and uses adaptive mode plus an effort level (low/medium/high/xhigh/max, default medium) — disabling thinking, budget_tokens, temperature/top_p/top_k, forced tool_choice and prefill all return 400. Anthropic also notes a newer tokenizer that produces roughly 30-35% more tokens for the same text, full-resolution images costing about 3x more, and a safety classifier that can redirect certain biology, cryptography, pretraining-research and cybersecurity requests to older models."
          }
        ],
        "sections": [
          {
            "h2": "What Claude Opus 5.6 costs",
            "paras": [
              "$4 per 1M input tokens and $20 per 1M output tokens, with cache reads at $0.20 — the same card as Opus 5.5. Cache writes are $5 per 1M for a 5-minute TTL or $8 per 1M for 1 hour; batch runs at half price, Fast mode at $8/$40, and US-only or regional endpoints add 10%. The 1M-token context window is flat-rated with no long-context surcharge.",
              "The headline price is unchanged, but three mechanics raise real cost: the newer tokenizer emits roughly 30-35% more tokens for the same text, full-resolution images cost around 3x more, and thinking is always on and billed as output. A 200K-token prompt with 20K output is about $1.20 uncached; put the shared prefix in cache and the repeated input drops to $0.20 per 1M. Start at the default medium effort rather than max — max effort can be very slow on simple tasks."
            ]
          },
          {
            "h2": "Same price, a big coding and vision jump",
            "paras": [
              "Anthropic released Opus 5.6 on 2026-12-21 alongside Sonnet 5.6, keeping the $4/$20 flagship price. On Anthropic's own comparison table, Opus 5.6 reaches 57.6% on FrontierCode 2.0 versus 44.1% for GPT-6.3 Astra and 47.3% for Opus 5.5, 73.0% on Terminal-Bench 4.1, and 91.4% on BenchCAD 2.1 visual reasoning. Its Artificial Analysis Intelligence Index v5.1 score is 65 at max effort, ahead of Astra's 61 — though Anthropic says AA has not yet independently verified that number, and it is not a sweep: Gemini 4 Neon leads AutomationBench 1.5 at 71.0% versus 63.0%.",
              "Treat the benchmark table as vendor claims, but the cost story is concrete: Anthropic estimates Opus 5.6 at xhigh effort reaches the intelligence of its own higher-priced Fable 5.2 at about one tenth the per-task cost. The trade-offs are engineering ones — adaptive thinking cannot be turned off, several legacy API parameters now 400, and a safety classifier redirects a small share of biology, cryptography, LLM-pretraining and cybersecurity requests to older models. Log both requested and returned model IDs if that matters to you."
            ]
          }
        ]
      }
    },
    {
      "id": "claude-opus-5-5",
      "rank": 5,
      "name": "Claude Opus 5.5",
      "provider": "Anthropic",
      "input": 4.0,
      "output": 20.0,
      "cached_input": 0.2,
      "context": "1M",
      "note": "Superseded by Claude Opus 5.6 on 2026-12-21 at the same $4/$20. Cache hits $0.20 per 1M; 5-minute cache write $5 per 1M"
    },
    {
      "id": "claude-opus-5",
      "name": "Claude Opus 5",
      "provider": "Anthropic",
      "input": 5.0,
      "output": 25.0,
      "cached_input": 0.5,
      "context": "1M",
      "note": "Full 1M context window at the standard rate"
    },
    {
      "id": "claude-sonnet-5-6",
      "rank": 8,
      "name": "Claude Sonnet 5.6",
      "provider": "Anthropic",
      "input": 2.0,
      "output": 10.0,
      "cached_input": 0.1,
      "context": "1M",
      "note": "Released 2026-12-21 as the Sonnet-class workhorse, succeeding Claude Sonnet 5.5 at the same $2/$10 with $0.10 cache reads and $2.50 5-minute / $4 1-hour cache writes. Default model on claude.ai free tier. 1M context and 128K max output; thinking is always on and default effort drops to medium. Same tokenizer, adaptive-thinking and classifier caveats as Opus 5.6",
      "specs": {
        "Model ID": "claude-sonnet-5-6",
        "Predecessor": "Claude Sonnet 5.5",
        "Context": "1,000,000 tokens",
        "Max output": "128K tokens",
        "Input modalities": "Text, image, file",
        "Thinking": "Adaptive, always on (cannot be disabled)",
        "Cache write": "$2.50 (5 min) / $4 (1 hr) per 1M"
      },
      "detail": {
        "verified": "2026-12-24",
        "faq": [
          {
            "q": "How much does Claude Sonnet 5.6 cost per 1M tokens?",
            "a": "$2 per 1M input tokens, $10 per 1M output tokens, with cache reads at $0.10 and cache writes at $2.50 per 1M for 5 minutes or $4 per 1M for 1 hour. Same card as Claude Sonnet 5.5, which it replaces. Fast mode is $4/$20, Batch API gives 50% off, and US data residency or regional endpoints add 10%."
          },
          {
            "q": "What changed from Claude Sonnet 5.5?",
            "a": "Anthropic reports a substantial coding and visual improvement at the same price: on its published table, FrontierCode 2.0 jumps from 15% to 47% at medium effort, and the Artificial Analysis Intelligence Index v5.1 rises from 55 to 59. Sonnet 5.6 is also now the default model on the claude.ai free tier. It is not a clean sweep — Terminal-Bench 4.1 slips slightly from 68.8% to 67.9%, and Anthropic notes some professional and clinical tasks score below the previous generation."
          },
          {
            "q": "Is Sonnet 5.6 a drop-in replacement for Sonnet 5.5?",
            "a": "Pricing and the 1M context are unchanged, but the API has breaking changes shared with Opus 5.6: thinking is always on with adaptive effort (default drops from high to medium), budget_tokens, temperature/top_p/top_k, forced tool_choice and prefill return 400, and the newer tokenizer emits roughly 30-35% more tokens for the same text. Anthropic also estimates Claude Code usage runs about 10% more per task at default effort because more tools are pulled into context."
          }
        ],
        "sections": [
          {
            "h2": "What Claude Sonnet 5.6 costs",
            "paras": [
              "$2 per 1M input tokens and $10 per 1M output tokens, with cache reads at $0.10 — identical to Sonnet 5.5. Cache writes are $2.50 per 1M for 5 minutes or $4 per 1M for 1 hour; batch is half price, Fast mode $4/$20, and US-only or regional endpoints add 10%. The flat 1M context has no long-context premium.",
              "As with Opus 5.6, the unchanged sticker price hides a few cost mechanics: the newer tokenizer produces roughly 30-35% more tokens for the same text, thinking is always on and billed as output, and Anthropic estimates Claude Code at default effort costs about 10% more per task than 5.5 because it pulls more tools into context to verify its work. A 200K-token prompt with 20K output is about $0.60 uncached, or less with a warm prefix cache. Default effort falls from high to medium, so set effort explicitly if you relied on the old depth."
            ]
          },
          {
            "h2": "The everyday workhorse, now default on the free tier",
            "paras": [
              "Anthropic shipped Sonnet 5.6 on 2026-12-21 beside Opus 5.6 at the same $2/$10, and made it the default model for claude.ai free users. It is positioned for high-volume coding, agentic and everyday knowledge work, with a 1M-token context and 128K max output. Anthropic's own table puts its FrontierCode 2.0 score at 47% at medium effort (up from 15% for Sonnet 5.5) and its Intelligence Index v5.1 at 59, level with Gemini 4 Neon and just below GPT-6.3 Astra's 61.",
              "The gains are not universal: Terminal-Bench 4.1 dips slightly from 68.8% to 67.9%, and the release notes acknowledge some professional and clinical tasks score below 5.5. Migration is the bigger practical issue — adaptive thinking with no off switch, removed legacy API parameters, a denser tokenizer and safety-classifier fallbacks all apply here too. For the hardest reasoning, Opus 5.6 is the step up at double the price."
            ]
          }
        ]
      }
    },
    {
      "id": "claude-sonnet-5-5",
      "rank": 8,
      "name": "Claude Sonnet 5.5",
      "provider": "Anthropic",
      "input": 2.0,
      "output": 10.0,
      "cached_input": 0.2,
      "context": "1M",
      "note": "Everyday workhorse tier, superseded by Claude Sonnet 5.6 on 2026-12-21 at the same $2/$10"
    },
    {
      "id": "claude-sonnet-5",
      "name": "Claude Sonnet 5",
      "provider": "Anthropic",
      "input": 2.0,
      "output": 10.0,
      "cached_input": 0.2,
      "context": "1M",
      "note": "Intro rate made permanent"
    },
    {
      "id": "claude-haiku-4-5",
      "name": "Claude Haiku 4.5",
      "provider": "Anthropic",
      "input": 1.0,
      "output": 5.0,
      "cached_input": 0.1,
      "context": "200K",
      "note": "Fastest and cheapest Claude tier"
    },
    {
      "id": "claude-haiku-5-5",
      "name": "Claude Haiku 5.5",
      "provider": "Anthropic",
      "input": 0.1,
      "output": 0.5,
      "cached_input": 0.01,
      "context": "1M",
      "tier_threshold": 100000,
      "input_high": 0.5,
      "output_high": 2.5,
      "note": "Newest and cheapest Claude tier. Prompts above 100K tokens (cached tokens included) bill at $0.50/$2.50"
    },
    {
      "id": "gemini-4-argon",
      "rank": 3,
      "name": "Gemini 4 Argon",
      "provider": "Google",
      "input": 4.0,
      "output": 20.0,
      "cached_input": 0.2,
      "context": "1.05M",
      "note": "Flagship reasoning model, released October 2026. Introductory $2/$10 ended 2026-11-30; the standard rate is now $4/$20, with cache reads at $0.20. Implicit caching only, so there is no cache-write fee"
    },
    {
      "id": "gemini-3-1-pro",
      "name": "Gemini 3.1 Pro",
      "provider": "Google",
      "input": 2.0,
      "output": 12.0,
      "cached_input": null,
      "context": "1M",
      "tier_threshold": 200000,
      "input_high": 4.0,
      "output_high": 18.0,
      "note": "Prompts up to 200K tokens $2.00/$12.00; above 200K the rate doubles to $4.00/$18.00"
    },
    {
      "id": "gemini-3-8-flash",
      "rank": 7,
      "name": "Gemini 3.8 Flash",
      "provider": "Google",
      "input": 0.75,
      "output": 3.75,
      "cached_input": 0.075,
      "context": "1.05M",
      "note": "Introductory price in effect through 2026-12-31",
      "price_change": {
        "end": "2026-12-31",
        "effective": "2027-01-01",
        "input": 1.5,
        "output": 7.5,
        "cached_input": 0.15
      }
    },
    {
      "id": "gemini-3-5-flash-lite",
      "name": "Gemini 3.5 Flash-Lite",
      "provider": "Google",
      "input": 0.3,
      "output": 2.5,
      "cached_input": 0.03,
      "context": "1.05M",
      "note": "Flat rate regardless of prompt length"
    },
    {
      "id": "grok-4-7",
      "rank": 11,
      "name": "Grok 4.7",
      "provider": "xAI",
      "input": 2.0,
      "output": 6.0,
      "cached_input": 0.5,
      "context": "500K",
      "tier_threshold": 200000,
      "input_high": 4.0,
      "output_high": 12.0,
      "note": "Prompts under 200K tokens $2.00/$6.00; at 200K+ $4.00/$12.00 and the cache rate doubles"
    },
    {
      "id": "grok-4-5",
      "name": "Grok 4.5",
      "provider": "xAI",
      "input": 2.0,
      "output": 6.0,
      "cached_input": null,
      "context": null,
      "tier_threshold": 200000,
      "input_high": 4.0,
      "output_high": 12.0,
      "note": "Prompts under 200K tokens $2.00/$6.00; at 200K+ the rate doubles to $4.00/$12.00"
    },
    {
      "id": "grok-4-3",
      "name": "Grok 4.3",
      "provider": "xAI",
      "input": 1.25,
      "output": 2.5,
      "cached_input": null,
      "context": null,
      "tier_threshold": 200000,
      "input_high": 2.5,
      "output_high": 5.0,
      "note": "Prompts under 200K tokens $1.25/$2.50; at 200K+ $2.50/$5.00. Output is only 2x input"
    },
    {
      "id": "deepseek-v4-1-flash",
      "cny": {
        "input": 1,
        "output": 4,
        "cached_input": 0.02
      },
      "rank": 6,
      "name": "DeepSeek V4.1 Flash",
      "provider": "DeepSeek",
      "input": 0.15,
      "output": 0.6,
      "cached_input": 0.003,
      "context": "1M",
      "time_pricing": {
        "type": "peak_offpeak",
        "peak_multiplier": 2,
        "peak_windows_utc": [
          [
            60,
            240
          ],
          [
            360,
            600
          ]
        ],
        "peak_days": "Mon-Fri",
        "window_label": "Weekday peak (UTC 01:00-04:00 and 06:00-10:00)"
      },
      "note": "1214 snapshot released 2026-12-14; now serves the deepseek-flash API name with parallel tool calls for coding agents and computer use. Price unchanged; off-peak rates shown, weekday peak doubles to $0.30/$1.20. Multimodal, open weights, 1M context, 384K max output",
      "specs": {
        "Max output": "384K",
        "Image input": "Supported",
        "Concurrency limit": "2,500",
        "Model version": "V4.1-Flash-1214"
      },
      "detail": {
        "verified": "2026-12-15",
        "tables": [
          {
            "title": "Cost per workload: off-peak vs weekday peak",
            "head": [
              "Workload",
              "Input tokens",
              "Output tokens",
              "Off-peak",
              "Peak"
            ],
            "rows": [
              [
                "Single summarization call",
                "1M",
                "100K",
                "$0.21",
                "$0.42"
              ],
              [
                "Long document pass, no cache reuse",
                "1M",
                "20K",
                "$0.16",
                "$0.32"
              ],
              [
                "Cached agent loop, one turn",
                "50K (45K cache hit)",
                "5K",
                "$0.004",
                "$0.008"
              ],
              [
                "That loop, 20 turns/day for 30 days",
                "30M",
                "3M",
                "$2.33",
                "$4.66"
              ]
            ],
            "note": "Computed from the rates above. The same loop without caching bills $6.30 a month off-peak, and $8.51 on V4 Pro."
          }
        ],
        "sections": [
          {
            "h2": "What DeepSeek V4.1 Flash actually costs in December 2026",
            "paras": [
              "$0.15 per 1M input and $0.60 per 1M output are off-peak rates. DeepSeek bills double during two weekday windows, 01:00-04:00 and 06:00-10:00 UTC, which cover seven hours a day, five days a week — about 21% of the calendar. Weekends and Chinese public holidays bill off-peak all day, so roughly 79% of the week sits at the rates on this page.",
              "Cache hits cost $0.003 per 1M tokens, fifty times cheaper than a miss at $0.15. For an agent that resends the same system prompt most of the input never pays the full rate: the worked example below runs at $2.33 a month instead of $6.30.",
              "The 1214 snapshot, released 2026-12-14, now serves the deepseek-flash API name. It adds parallel tool calls for coding agents and computer use at the same price; the retired deepseek-v4-flash aliases route to it and bill at the Flash rate. Per-token price still says little about cost per finished task, which is why the worked examples below matter."
            ]
          },
          {
            "h2": "V4.1 Flash or V4 Pro: when the cheap tier is enough",
            "paras": [
              "Flash is 4.4x cheaper on input and 3.3x cheaper on output than V4 Pro, and it wins on two things besides price: it accepts images, which Pro rejects, and it allows 2,500 concurrent requests against Pro's 500. For extraction, classification, vision and high-volume fan-out there is no reason to pay the premium.",
              "Where Pro earns its price is long-horizon reasoning. If a wrong answer costs more than the tokens, the cheaper model is the expensive choice — the 3.7x gap on the cached loop above is worth paying when a retry chain costs an hour of engineering time."
            ]
          }
        ],
        "faq": [
          {
            "q": "How much does DeepSeek V4.1 Flash cost per 1M tokens?",
            "a": "$0.15 per 1M input tokens and $0.60 per 1M output tokens at off-peak rates. Weekday peak (01:00-04:00 and 06:00-10:00 UTC) doubles both, to $0.30 and $1.20. Cached input bills at $0.003 per 1M."
          },
          {
            "q": "Is DeepSeek V4.1 Flash cheaper at night?",
            "a": "Yes. Off-peak rates are half the peak rates. Peak covers seven hours per weekday, so about 79% of the week bills at the lower rate; weekends and Chinese public holidays are off-peak all day."
          },
          {
            "q": "Should I use V4.1 Flash or V4 Pro?",
            "a": "Flash for extraction, classification, image input and high-concurrency work: it is 4.4x cheaper on input and 3.3x cheaper on output, accepts images, and allows 2,500 concurrent requests against 500. Use V4 Pro when reasoning depth is worth the premium."
          },
          {
            "q": "Does DeepSeek V4.1 Flash accept image input?",
            "a": "Yes. Flash is multimodal while V4 Pro is text-only, which is often the deciding difference for document, screenshot and chart workloads."
          },
          {
            "q": "What changed in the 1214 snapshot?",
            "a": "Released 2026-12-14, it now serves the deepseek-flash API name and adds parallel tool calls for coding agents and computer use. Price is unchanged from the 1017 snapshot; the retired deepseek-v4-flash aliases are served by this snapshot and billed at the Flash price."
          }
        ]
      }
    },
    {
      "id": "deepseek-v4-pro",
      "cny": {
        "input": 4.5,
        "output": 13.5,
        "cached_input": 0.15
      },
      "rank": 10,
      "name": "DeepSeek V4 Pro",
      "provider": "DeepSeek",
      "input": 0.66,
      "output": 1.98,
      "cached_input": 0.022,
      "context": "1M",
      "time_pricing": {
        "type": "peak_offpeak",
        "peak_multiplier": 2,
        "peak_windows_utc": [
          [
            60,
            240
          ],
          [
            360,
            600
          ]
        ],
        "peak_days": "Mon-Fri",
        "window_label": "Weekday peak (UTC 01:00-04:00 and 06:00-10:00)"
      },
      "note": "Off-peak rates shown. Weekday peak doubles to $1.32/$3.96. Text-only (no vision), 1M context, up to 384K output",
      "specs": {
        "Max output": "384K",
        "Image input": "Not supported",
        "Concurrency limit": "500",
        "Model version": "V4-Pro-0813"
      },
      "detail": {
        "verified": "2026-10-24",
        "tables": [
          {
            "title": "Cost per workload: off-peak vs weekday peak",
            "head": [
              "Workload",
              "Input tokens",
              "Output tokens",
              "Off-peak",
              "Peak"
            ],
            "rows": [
              [
                "Single summarization call",
                "1M",
                "100K",
                "$0.86",
                "$1.72"
              ],
              [
                "Long document pass, no cache reuse",
                "1M",
                "20K",
                "$0.70",
                "$1.40"
              ],
              [
                "Cached agent loop, one turn",
                "50K (45K cache hit)",
                "5K",
                "$0.014",
                "$0.028"
              ],
              [
                "That loop, 20 turns/day for 30 days",
                "30M",
                "3M",
                "$8.51",
                "$17.03"
              ]
            ],
            "note": "Computed from the rates above. The cached loop assumes 90% of input hits cache; the same loop without caching bills $25.74 a month off-peak."
          }
        ],
        "sections": [
          {
            "h2": "What DeepSeek V4 Pro actually costs in October 2026",
            "paras": [
              "$0.66 per 1M tokens is the off-peak rate, not the list price. DeepSeek publishes peak rates and halves them outside two weekday windows: 01:00-04:00 and 06:00-10:00 UTC. That is seven hours a day, five days a week, about 21% of the calendar. The other 79% bills at the rates above, and Chinese public holidays count as off-peak all day.",
              "Cache hits are the widest lever here. A cache hit costs $0.022 per 1M tokens against $0.66 for a miss, a 30x difference. An agent that resends the same long system prompt pays full price for it once and almost nothing afterwards, which is why the worked example below drops from $25.74 to $8.51 a month.",
              "There is no batch-API discount for this model. DeepSeek does not publish one, so the 50% asynchronous saving that OpenAI, Anthropic and Google offer has no equivalent here. Time-of-day pricing replaces it, and it is worth the same 50% if your jobs can wait for an off-peak window."
            ]
          },
          {
            "h2": "V4 Pro or V4.1 Flash: what the price gap buys",
            "paras": [
              "V4 Pro costs 4.4x more on input and 3.3x more on output than V4.1 Flash. Two non-price differences decide the call: V4 Pro is text-only while Flash accepts images, and V4 Pro's concurrency limit is 500 against Flash's 2,500, which matters when you fan out hundreds of parallel requests.",
              "Route by task shape rather than by model rank. Extraction, classification, image input and short chat belong on Flash; long-horizon reasoning where a wrong answer is expensive justifies Pro. Sending every request to Pro at 4.4x the input rate is rarely the right default."
            ]
          },
          {
            "h2": "The hidden cost: Search and Fetch billing starts 1 November 2026",
            "paras": [
              "DeepSeek bills its Search and Fetch APIs per request at $0.75 per 1,000 successful calls, and those calls are free until 00:00 Beijing time on 1 November 2026. From that date retrieval becomes a separate line item, so a search-heavy agent pays twice: once for tokens and once for lookups.",
              "Worked example: five search calls per turn, 20 turns a day, is 3,000 calls a month, or $2.25. That is about 26% on top of the $8.51 token bill above. For retrieval-heavy workloads the search line can exceed inference, and no token calculator will show it."
            ]
          }
        ],
        "faq": [
          {
            "q": "How much does DeepSeek V4 Pro cost per 1M tokens?",
            "a": "$0.66 per 1M input tokens and $1.98 per 1M output tokens at off-peak rates. Weekday peak (01:00-04:00 and 06:00-10:00 UTC) doubles both, to $1.32 and $3.96. Cached input bills at $0.022 per 1M."
          },
          {
            "q": "Is DeepSeek V4 Pro cheaper at night?",
            "a": "Yes. Off-peak rates are half the peak rates. Peak covers seven hours per weekday, so about 79% of the week bills at the lower rate; weekends and Chinese public holidays are off-peak all day."
          },
          {
            "q": "Does DeepSeek V4 Pro have a batch API discount?",
            "a": "No. DeepSeek does not publish a batch discount for this model, so the 50% asynchronous saving offered by OpenAI, Anthropic and Google has no equivalent here. Off-peak pricing and cache hits are the available levers."
          },
          {
            "q": "Should I use V4 Pro or V4.1 Flash?",
            "a": "Flash for extraction, classification, image input and high-concurrency fan-out: it is 4.4x cheaper on input and 3.3x cheaper on output, accepts images, and allows 2,500 concurrent requests against 500. Use V4 Pro when reasoning depth is worth the premium."
          },
          {
            "q": "What does DeepSeek charge for Search and Fetch?",
            "a": "$0.75 per 1,000 successful requests, free until 00:00 Beijing time on 1 November 2026. After that, retrieval is billed separately from tokens and can add around 26% to a search-heavy agent's bill."
          }
        ]
      }
    },
    {
      "id": "qwen4-max",
      "cny": {
        "input": 10,
        "output": 30,
        "cached_input": 0.5
      },
      "rank": 12,
      "name": "Qwen4 Max",
      "provider": "Alibaba",
      "input": 1.5,
      "output": 4.5,
      "cached_input": 0.075,
      "context": "1M",
      "note": "GA 2026-11-16. Qwen4 flagship: 2.4T-parameter MoE with 71B active, native vision, 1M context. Singapore $1.5/$4.5 per 1M (25% below Qwen3.8 Max); mainland CNY 10/30 with CNY 0.5 cache reads. Closed weights",
      "specs": {
        "Parameters": "2.4T total / 71B active (+328B N-gram)",
        "Max output": "131K",
        "Max input": "991,808",
        "Image / video input": "Supported (native)",
        "Reasoning effort": "low / high / xhigh"
      },
      "detail": {
        "verified": "2026-11-26",
        "faq": [
          {
            "q": "How much does Qwen4 Max cost per 1M tokens?",
            "a": "Singapore region (international default) bills $1.50 per 1M input and $4.50 per 1M output — 25% under Qwen3.8 Max. Mainland China bills CNY 10/30 with cache hits at CNY 0.5."
          },
          {
            "q": "What does Qwen4 Max cost per task, not per token?",
            "a": "Alibaba's headline is a ~58% cut in average per-task cost versus the previous generation, because the model spends about half the tokens per task. Cache hits at CNY 0.5 per 1M are the second lever for agent loops."
          },
          {
            "q": "Is Qwen4 Max open weights?",
            "a": "No. The flagship is closed — a reversal of the community expectation. Alibaba says smaller Qwen4 series models will be open-sourced 'gradually' with no date or sizes announced."
          },
          {
            "q": "How does Qwen4 Max compare with Qwen3.8 Max?",
            "a": "Token price drops 25% ($1.5/$4.5 vs $1.65/$4.95 in Singapore) while active parameters fall from 95B to 71B. Independent indexes put it about 9 points above its predecessor, with Alibaba's own Work360 showing a 10-point gain."
          }
        ],
        "sections": [
          {
            "h2": "What Qwen4 Max costs",
            "paras": [
              "$1.50 per 1M input and $4.50 per 1M output in Singapore, with mainland China at CNY 10/30 and cache hits at CNY 0.5. That is a 25% cut from Qwen3.8 Max on list price and a roughly 58% cut on Alibaba's own per-task measure, which counts the tokens the model actually spends per delivered task.",
              "The preview (qwen4-max-preview) retires on 2026-11-25. Token Plan subscribers should move to the GA model before then; the new name is qwen4-max."
            ]
          },
          {
            "h2": "Where Qwen4 Max stands",
            "paras": [
              "2.4T total parameters with 71B active per token, native vision in the base model, and a 1M-token context. Alibaba claims a 25% jump on Terminal-Bench and an 18.8-point gain on Agents' Last Exam; independent indexes put it about 9 points above its predecessor but still behind the US flagships — a real step up, not a leap.",
              "The practical reading: a genuine price-and-efficiency upgrade that is worth migrating to on cost grounds alone, with closed weights as the one structural trade-off to plan around."
            ]
          }
        ]
      }
    },
    {
      "id": "glm-5-3",
      "rank": 15,
      "name": "GLM-5.3",
      "provider": "Z.AI",
      "input": 1.4,
      "output": 4.4,
      "cached_input": 0.26,
      "context": "1M",
      "note": "Pay-as-you-go pricing now live",
      "cny": {
        "input": 8,
        "output": 28,
        "cached_input": 2
      }
    },
    {
      "id": "glm-5-3-flash",
      "name": "GLM-5.3 Flash",
      "provider": "Z.AI",
      "input": 0.15,
      "output": 0.5,
      "cached_input": 0.03,
      "context": "1M",
      "note": "Cheapest GLM-5.3 tier",
      "cny": {
        "input": 0.8,
        "output": 2.8,
        "cached_input": 0.23
      }
    },
    {
      "id": "glm-5-3-flashx",
      "name": "GLM-5.3 FlashX",
      "provider": "Z.AI",
      "input": 0.37,
      "output": 1.25,
      "cached_input": 0.075,
      "context": "1M",
      "note": "Faster GLM-5.3 tier",
      "cny": {
        "input": 2,
        "output": 7,
        "cached_input": 0.57
      }
    },
    {
      "id": "kimi-k3",
      "name": "Kimi K3",
      "provider": "Moonshot",
      "input": 3.0,
      "output": 15.0,
      "cached_input": 0.3,
      "context": "1M",
      "note": "Global API with full open weights; cache write $3 per 5 min, $6 per hour",
      "specs": {
        "Open weights": "Yes",
        "Reasoning effort": "low / high / max",
        "Cache write (5 min)": "$3.00 / 1M",
        "Cache write (1 h)": "$6.00 / 1M"
      },
      "detail": {
        "sections": [
          {
            "h2": "K3 or K3.1 Pro: which one to actually deploy",
            "paras": [
              "K3.1 Pro launched on 24 October at $2/$10 per 1M, roughly a third cheaper than K3's $3/$15 on both sides, and scores higher. On price and capability alone there is no reason to start a new integration on K3.",
              "What keeps K3 in service is the open weights. If you run the model yourself, or need a pinned checkpoint that will not be deprecated, K3 is the one with a downloadable release. K3.1 Pro's weights are announced for release before 4 November 2026, so that advantage has an expiry date. Teams already on K3 should migrate once their prompts have been re-tested against K3.1 Pro — the 33% saving is real, but a prompt tuned for one model does not always transfer."
            ]
          },
          {
            "h2": "The cache-write bill nobody budgets for",
            "paras": [
              "K3 charges cache writes separately: $3 per 1M for a 5-minute retention window, $6 per 1M for an hour. Reads then cost $0.30. The write price is identical to the base input rate, which means a cache write is not free — it is an ordinary input charge with a chance of paying off later.",
              "Whether it pays off depends entirely on how often the cached prefix is read before it expires. A 1M system prompt reused by a thousand requests inside five minutes costs $3 once plus $0.30 a hit, about $303. The same prompt with more than five minutes between calls expires every time, so you pay $3 per request and the cache has bought nothing. Batch the traffic or raise the window to an hour ($6) when request intervals are measured in tens of minutes; leave caching off for one-shot jobs."
            ]
          }
        ]
      },
      "cny": {
        "input": 20,
        "output": 100,
        "cached_input": 2
      }
    },
    {
      "id": "kimi-k2-7-code",
      "name": "Kimi K2.7 Code",
      "provider": "Moonshot",
      "input": 0.95,
      "output": 4.0,
      "cached_input": 0.19,
      "context": "262K",
      "note": "Coding-focused tier. High-speed variant bills $1.90/$8.00. Moonshot retires the entire K2 series by the end of December 2026; new sign-ups lost access on 2026-10-31",
      "cny": {
        "input": 6.5,
        "output": 27,
        "cached_input": 1.3
      }
    },
    {
      "id": "kimi-k3-1-pro",
      "cny": {
        "input": 13,
        "output": 68,
        "cached_input": 1.3
      },
      "rank": 13,
      "name": "Kimi K3.1 Pro",
      "provider": "Moonshot",
      "input": 2.0,
      "output": 10.0,
      "cached_input": 0.2,
      "context": "1M",
      "note": "Released 2026-10-24. A third cheaper than K3 on both sides, with 3T-class open weights due by 2026-11-04. Cache write $2 per 5 min, $4 per hour; Highspeed runs 2-3x faster at $4/$20",
      "specs": {
        "Max output": "1,048,576",
        "Default max output": "131,072",
        "Open weights": "Yes, by 2026-11-04",
        "Reasoning effort": "low / high / max",
        "Cache write (5 min)": "$2.00 / 1M",
        "Cache write (1 h)": "$4.00 / 1M"
      },
      "detail": {
        "verified": "2026-10-28",
        "tables": [
          {
            "title": "Kimi K3.1 Pro against the model it replaces",
            "head": [
              "Workload",
              "Input tokens",
              "Output tokens",
              "K3.1 Pro",
              "K3"
            ],
            "rows": [
              [
                "Single summarization call",
                "1M",
                "100K",
                "$3.00",
                "$4.50"
              ],
              [
                "Long document pass, no cache reuse",
                "1M",
                "20K",
                "$2.20",
                "$3.30"
              ],
              [
                "Cached agent loop, one turn",
                "50K (45K cache hit)",
                "5K",
                "$0.069",
                "$0.104"
              ],
              [
                "That loop, 20 turns/day for 30 days",
                "30M",
                "3M",
                "$41.40",
                "$62.10"
              ]
            ],
            "note": "Computed from the standard rates above. The same 30M/3M loop on GPT-6 Astra bills $207 a month."
          }
        ],
        "sections": [
          {
            "h2": "What Kimi K3.1 Pro costs, and what it is cheaper than",
            "paras": [
              "$2.00 per 1M input tokens and $10.00 per 1M output tokens, with cache hits at $0.20. That is a third below Kimi K3 at $3/$15, and a fifth of GPT-6 Astra at $10/$50, which is the comparison Moonshot itself leads with.",
              "The rate card is flat: unlike OpenAI, Google and xAI, Moonshot does not reprice long prompts, so the full 1,048,576-token window bills at the same per-token rate as a 1,000-token request. That single fact is the reason to look here for document work — a 400K-token prompt on this model costs $0.80 of input, while the same prompt on GPT-6.1 Terra costs $0.80 before the long-context multiplier and $1.60 after it.",
              "Cache writes are billed by TTL and are not refunded: $2.00 per 1M for 5-minute retention, $4.00 for an hour. Short-lived prefixes should stay on the default 5-minute TTL."
            ]
          },
          {
            "h2": "Highspeed: the same model at twice the price",
            "paras": [
              "Kimi K3.1 Pro Highspeed is not a different model. It serves the same weights with 2-3x the output speed and bills $4/$20 with $4/$8 cache writes, so the decision is purely whether latency is worth 100% more per token. Interactive products usually say yes; batch pipelines almost never do.",
              "Both variants require a minimum $1 top-up to unlock, and both keep thinking mode on permanently with reasoning effort limited to low, high or max. There is no way to turn reasoning off, which matters when you are pricing a chat workload with short answers — every reply carries hidden thinking tokens billed at the output rate."
            ]
          }
        ],
        "faq": [
          {
            "q": "How much does Kimi K3.1 Pro cost per 1M tokens?",
            "a": "$2.00 per 1M input tokens and $10.00 per 1M output tokens, with cached input at $0.20 per 1M. Cache writes cost $2.00 per 1M for 5-minute retention and $4.00 for one hour."
          },
          {
            "q": "Does Kimi K3.1 Pro charge more for long context?",
            "a": "No. Moonshot bills a single flat rate across the full 1,048,576-token context window, with no long-context multiplier. That makes it cheaper than OpenAI and Google tiers for prompts above roughly 272K tokens, where those providers reprice the whole request."
          },
          {
            "q": "Kimi K3.1 Pro or K3.1 Pro Highspeed?",
            "a": "Same weights, same 1M context, same $0.20 cache hits. Highspeed outputs 2-3x faster and costs $4.00/$20.00 with $4.00/$8.00 cache writes. Choose it when latency is user-visible; stay on standard for batch work."
          },
          {
            "q": "Is Kimi K3.1 Pro open weights?",
            "a": "Yes, at 3T-class parameter scale — the largest open-weight model published so far, by Moonshot's account. Full weights are scheduled for release by 4 November 2026; the API is available now."
          }
        ]
      }
    },
    {
      "id": "minimax-m3-1-flash",
      "cny": {
        "input": 1,
        "output": 4,
        "cached_input": 0.1
      },
      "name": "MiniMax M3.1 Flash",
      "provider": "MiniMax",
      "input": 0.15,
      "output": 0.6,
      "cached_input": 0.015,
      "context": "1M",
      "note": "Released 2026-10-19. Half the M3 rate on input and output and 70% cheaper cache reads, with 428B total / 23B active parameters, open weights and roughly 200 tokens per second",
      "specs": {
        "Parameters": "428B total / 23B active",
        "Output speed": "~200 tokens/sec",
        "Open weights": "Yes",
        "Cache read": "$0.015 / 1M"
      },
      "detail": {
        "verified": "2026-10-28",
        "sections": [
          {
            "h2": "What MiniMax M3.1 Flash costs",
            "paras": [
              "$0.15 per 1M input tokens, $0.60 per 1M output tokens and $0.015 per 1M cached input — a flat rate across the 1M-token window, with no long-context multiplier published. Against MiniMax M3 at $0.30/$1.20 that is half price on both sides and a 75% cut on cache reads.",
              "On the numbers this is the cheapest credible agent tier in this table: $0.60 output undercuts DeepSeek V4.1 Flash's $0.60 only on paper, because DeepSeek's published rate is an off-peak rate that doubles for seven hours every weekday. M3.1 Flash has no time-of-day pricing, so the rate above is the rate you pay at 10am on a Tuesday."
            ]
          },
          {
            "h2": "The trade you are making",
            "paras": [
              "At 23B active parameters out of 428B total, this is a sparse model built for throughput rather than depth — MiniMax quotes roughly 200 tokens per second and a 70% drop in the cost of completing an agentic task, which is a claim about retries and turn count, not about per-token price. A model that needs fewer steps to finish is cheaper than its rate card suggests; one that needs more is more expensive.",
              "Treat the vendor benchmark wins as directional and the independent leaderboard position as the useful signal. For extraction, classification, tool routing and high-volume fan-out this tier is now hard to argue against on price; for long-horizon reasoning the $2-$10 tier still earns its cost."
            ]
          }
        ],
        "faq": [
          {
            "q": "How much does MiniMax M3.1 Flash cost per 1M tokens?",
            "a": "$0.15 per 1M input tokens and $0.60 per 1M output tokens, with cached input at $0.015 per 1M. MiniMax's rate card lists a single price across the 1M-token context window."
          },
          {
            "q": "Is MiniMax M3.1 Flash cheaper than MiniMax M3?",
            "a": "Yes. Input and output are both half of M3's $0.30/$1.20, and the cache-read rate falls from $0.06 to $0.015 per 1M. M3.1 Flash also removes M3's higher tier for prompts above 512K tokens."
          },
          {
            "q": "Does MiniMax M3.1 Flash have time-of-day pricing?",
            "a": "No. Unlike DeepSeek, MiniMax bills the same rate around the clock, so there is no off-peak window to schedule batch work into and no peak multiplier to budget for."
          },
          {
            "q": "Is MiniMax M3.1 Flash open weights?",
            "a": "Yes. The weights were released under an open licence on 23 October 2026, four days after the API launch, at 428B total and 23B active parameters."
          }
        ]
      }
    },
    {
      "id": "minimax-m3",
      "name": "MiniMax M3",
      "provider": "MiniMax",
      "input": 0.3,
      "output": 1.2,
      "cached_input": 0.06,
      "context": "1M",
      "tier_threshold": 512000,
      "input_high": 0.6,
      "output_high": 2.4,
      "note": "Above 512K tokens per request the rate is $0.60/$2.40",
      "cny": {
        "input": 2.1,
        "output": 8.4,
        "cached_input": 0.42,
        "input_high": 4.2,
        "output_high": 16.8
      }
    },
    {
      "id": "mimo-v2-6-pro",
      "cny": {
        "input": 3,
        "output": 6,
        "cached_input": 0.025
      },
      "name": "MiMo V2.6 Pro",
      "provider": "Xiaomi",
      "input": 0.435,
      "output": 0.87,
      "cached_input": 0.0036,
      "context": null,
      "note": "Batch API runs at half price. Ultra-speed variant bills $4.35/$8.70"
    },
    {
      "id": "mimo-v2-6-flash",
      "cny": {
        "input": 1,
        "output": 2,
        "cached_input": 0.02
      },
      "name": "MiMo V2.6 Flash",
      "provider": "Xiaomi",
      "input": 0.14,
      "output": 0.28,
      "cached_input": 0.0028,
      "context": "1M",
      "note": "Batch API runs at half price"
    },
    {
      "id": "mistral-medium-3-5",
      "name": "Mistral Medium 3.5",
      "provider": "Mistral",
      "input": 1.5,
      "output": 7.5,
      "cached_input": null,
      "context": null,
      "note": "European provider, mid-tier flagship"
    },
    {
      "id": "mistral-5-flash",
      "rank": 8,
      "name": "Mistral 5 Flash",
      "provider": "Mistral",
      "input": 0.21,
      "output": 0.6,
      "cached_input": 0.025,
      "context": "1M",
      "note": "Public preview open-weight model, released 2026-12-17 (NemoChonk). 422B total / 24B active MoE, jointly pretrained with NVIDIA's Nemotron Coalition, 1M context and 256K output. Official API $0.21/$0.60 with $0.025 cache reads; some aggregators list a lower preview rate",
      "specs": {
        "Model ID": "mistral-5-flash",
        "Parameters": "422B total / 24B active",
        "Architecture": "Sparse MoE, Nemotron co-pretrained",
        "Context": "1,048,576 tokens",
        "Max output": "256K",
        "Input modalities": "Text, image",
        "Open weights": "Yes, Mistral Ecosystem Open-Weight (public preview)"
      },
      "detail": {
        "verified": "2026-12-21",
        "faq": [
          {
            "q": "How much does Mistral 5 Flash cost per 1M tokens?",
            "a": "Mistral's official API card lists $0.21 per 1M input tokens, $0.60 per 1M output tokens and $0.025 for cached input. Some aggregators show a lower preview rate near $0.084/$0.24 — when comparing, use the official Mistral card, which is what this page quotes. Regional EU inference adds 10%."
          },
          {
            "q": "What is Mistral 5 Flash?",
            "a": "A 422B-parameter Mixture-of-Experts model with about 24B active, jointly pretrained with NVIDIA through the Nemotron Coalition and post-trained by Mistral. It is a public-preview open-weight model under the Mistral Ecosystem Open-Weight license, with a 1M-token context, 256K max output and text plus image input, built for agentic and coding workloads."
          },
          {
            "q": "Is Mistral 5 Flash really open weight?",
            "a": "Yes. Mistral published the weights on Hugging Face under the Mistral Ecosystem Open-Weight license on 2026-12-17. It is a public preview rather than a stable release, so the license and weights may still change. The API is available now at the price on this page."
          }
        ],
        "sections": [
          {
            "h2": "What Mistral 5 Flash costs",
            "paras": [
              "Mistral's official price card is $0.21 per 1M input, $0.60 per 1M output and $0.025 for cache hits. OpenRouter and some other aggregators list a lower preview rate around $0.084/$0.24; this page quotes the official Mistral card, and regional EU inference adds 10% on top. Batch runs at half price.",
              "A 500K-token prompt with 20K output costs about $0.13 uncached on the official card. Cache hits are roughly one eighth of the input rate, so agent loops that resend a shared system prompt are the cheapest fit. Weights can also be self-hosted under the open-weight license if data control matters more than the per-token rate."
            ]
          },
          {
            "h2": "Nemotron co-pretraining and a 422B MoE",
            "paras": [
              "Mistral 5 Flash — nicknamed NemoChonk — is a 422B-parameter MoE with about 24B active per token, jointly pretrained with NVIDIA's Nemotron Coalition and post-trained by Mistral. It carries a 1M-token context with 256K max output, accepts text and images, and targets reasoning, coding and agentic work. Mistral reports it nearly matches DeepSeek V4.1 Flash 1214 on its benchmark at slightly lower test cost; treat that as a vendor result.",
              "It shipped as a public preview on 2026-12-17 with weights under the Mistral Ecosystem Open-Weight license, alongside the smaller Nano. Preview status means the license and weights are still evolving, but the hosted API is live at the price above. For latency-sensitive, high-volume work the Nano tier is the cheaper rung of the same family."
            ]
          }
        ]
      }
    },
    {
      "id": "mistral-5-nano",
      "rank": 9,
      "name": "Mistral 5 Nano",
      "provider": "Mistral",
      "input": 0.105,
      "output": 0.3,
      "cached_input": 0.0125,
      "context": "1M",
      "note": "Public preview open-weight model, released 2026-12-17 (NemoChonk). 95B total / 6.7B active MoE, jointly pretrained with NVIDIA's Nemotron Coalition, 1M context and 256K output. Official API $0.105/$0.30 with $0.0125 cache reads; built for high-volume, latency-sensitive workloads",
      "specs": {
        "Model ID": "mistral-5-nano",
        "Parameters": "95B total / 6.7B active",
        "Architecture": "Sparse MoE, Nemotron co-pretrained",
        "Context": "1,048,576 tokens",
        "Max output": "256K",
        "Input modalities": "Text, image",
        "Open weights": "Yes, Mistral Ecosystem Open-Weight (public preview)"
      },
      "detail": {
        "verified": "2026-12-21",
        "faq": [
          {
            "q": "How much does Mistral 5 Nano cost per 1M tokens?",
            "a": "Mistral's official API card lists $0.105 per 1M input tokens, $0.30 per 1M output tokens and $0.0125 for cached input — half the Flash rate. Aggregators may show a lower preview rate; this page uses the official Mistral card. Regional EU inference adds 10%."
          },
          {
            "q": "What is Mistral 5 Nano?",
            "a": "A 95B-parameter MoE with about 6.7B active per token, jointly pretrained with NVIDIA through the Nemotron Coalition and post-trained by Mistral. It is a public-preview open-weight model with a 1M-token context, 256K max output and text plus image input, tuned for high-volume, latency- and cost-sensitive workloads."
          },
          {
            "q": "When should I pick Nano over Mistral 5 Flash?",
            "a": "Nano is half the price of Flash and small enough to run on a single high-memory GPU from its open weights, which suits routing, classification, high-frequency extraction and anything where latency dominates. Flash is the 422B/24B-active tier for harder reasoning and coding. Both share the same 1M context and open-weight license."
          }
        ],
        "sections": [
          {
            "h2": "What Mistral 5 Nano costs",
            "paras": [
              "Mistral's official card is $0.105 per 1M input, $0.30 per 1M output and $0.0125 for cache hits — exactly half the Mistral 5 Flash rates. Aggregators show a lower preview rate around $0.042/$0.12; this page quotes the official Mistral card, and regional EU inference adds 10%. Batch processing runs at half price.",
              "At these rates a 200K-token prompt with 20K output costs about $0.027 uncached. With most of the prompt served from cache it drops to a few tenths of a cent, which is why Nano fits agent loops and repeated extraction better than a larger model. The open weights give a self-hosting path when per-call latency or data residency decides the choice."
            ]
          },
          {
            "h2": "A 95B MoE for latency-sensitive work",
            "paras": [
              "Mistral 5 Nano — the smaller NemoChonk — is a 95B-parameter MoE with roughly 6.7B active tokens, co-pretrained with NVIDIA's Nemotron Coalition. It shares the family's 1M-token context and 256K max output, accepts text and images, and is tuned for high-volume work where cost and latency matter more than peak reasoning depth.",
              "It shipped as a public preview on 2026-12-17 under the Mistral Ecosystem Open-Weight license, and is small enough to run locally on a single high-memory consumer or workstation GPU with a quantized build. Preview status means weights and license may still shift; the hosted API is live at the price above. For harder agentic and coding tasks, Flash is the step up."
            ]
          }
        ]
      }
    },
    {
      "id": "mistral-large-4",
      "name": "Mistral Large 4",
      "provider": "Mistral",
      "input": 0.68,
      "output": 2.09,
      "cached_input": 0.07,
      "context": "1M",
      "note": "Released 2026-10-06, public preview, open weights. Sale pricing — list is $1.36/$4.18"
    },
    {
      "id": "mistral-large-3",
      "name": "Mistral Large 3",
      "provider": "Mistral",
      "input": 0.5,
      "output": 1.5,
      "cached_input": null,
      "context": null,
      "note": "Large context open-weight alternative"
    },
    {
      "id": "mistral-small-4",
      "name": "Mistral Small 4",
      "provider": "Mistral",
      "input": 0.15,
      "output": 0.6,
      "cached_input": 0.015,
      "context": "131K",
      "note": "Budget tier, good for classification workloads"
    },
    {
      "id": "qwen3-8-max",
      "cny": {
        "input": 12,
        "output": 36,
        "cached_input": 1.5
      },
      "rank": 12,
      "name": "Qwen3.8 Max",
      "provider": "Alibaba",
      "input": 1.65,
      "output": 4.95,
      "cached_input": 0.206,
      "context": "1M",
      "note": "2.4T-parameter MoE flagship, listed at $1.65/$4.95 per 1M in Singapore; the US region bills $2/$6 for the same model and China (Beijing) bills CNY 12/36. Batch file input is half price",
      "specs": {
        "Parameters": "2.4T total / 95B active",
        "Max output": "131K",
        "Max input": "991,808",
        "Image / video input": "Supported",
        "Explicit cache read": "$0.137 / 1M",
        "Explicit cache write": "$2.063 / 1M"
      },
      "detail": {
        "verified": "2026-10-28",
        "tables": [
          {
            "title": "The same model at three different prices",
            "head": [
              "Region",
              "Input / 1M",
              "Output / 1M",
              "Cached input / 1M"
            ],
            "rows": [
              [
                "Singapore (international default)",
                "$1.65",
                "$4.951",
                "$0.206"
              ],
              [
                "Germany, Japan, Hong Kong",
                "$1.65",
                "$4.951",
                "$0.206"
              ],
              [
                "US (Virginia)",
                "$2.00",
                "$6.00",
                "$0.25"
              ],
              [
                "China (Beijing)",
                "CNY 12",
                "CNY 36",
                "CNY 1.5"
              ]
            ],
            "note": "Model Studio regional rate cards, read on 2026-10-28. The US region costs 21% more than Singapore for identical weights."
          },
          {
            "title": "Cost per workload at the Singapore rate",
            "head": [
              "Workload",
              "Input tokens",
              "Output tokens",
              "Cost"
            ],
            "rows": [
              [
                "Single summarization call",
                "1M",
                "100K",
                "$2.15"
              ],
              [
                "Long document pass, no cache reuse",
                "1M",
                "20K",
                "$1.75"
              ],
              [
                "Cached agent loop, one turn",
                "50K (45K cache hit)",
                "5K",
                "$0.042"
              ],
              [
                "That loop, 20 turns/day for 30 days",
                "30M (90% cache hit)",
                "3M",
                "$25.36"
              ]
            ],
            "note": "Computed from the rates above. The same loop bills $8.51 on DeepSeek V4 Pro and $19.35 on GPT-6.1 Terra."
          }
        ],
        "sections": [
          {
            "h2": "What Qwen3.8 Max costs, and why the region matters",
            "paras": [
              "$1.65 per 1M input tokens and $4.951 per 1M output tokens in Singapore, which is the default endpoint for international accounts. That is 21% cheaper than the US (Virginia) region at $2/$6 for identical weights, and the gap is not a promotion — it is how Alibaba prices regions. Where you provision the workspace decides your bill before you write a line of code.",
              "The China (Beijing) rate card is CNY 12 in and CNY 36 out per 1M, which converts to roughly $1.65/$4.95 at current rates. Paying in CNY through a mainland account and paying in USD through Singapore land in the same place; the US region is the expensive one.",
              "Batch file processing halves input to $0.825 and output to $2.475, but Alibaba disables batch inference on this model in most regions, so check availability before designing around the discount."
            ]
          },
          {
            "h2": "Cache is two products here, not one",
            "paras": [
              "Implicit caching is automatic and bills hits at $0.206 per 1M — an eighth of the uncached rate. Explicit caching is something you create and pay for separately: $2.063 per 1M to write and $0.137 per 1M to read. Explicit reads are the cheapest input on this price list, but the write fee means a prefix has to be reused roughly 15 times before explicit caching beats implicit.",
              "Do the arithmetic before reaching for explicit cache. The write fee divided by the saving per read gives the break-even: $2.063 / ($0.206 − $0.137) ≈ 30 reuses of the same prefix. Below that, implicit caching is cheaper and needs no code."
            ]
          },
          {
            "h2": "The 1M context is really 991K of input",
            "paras": [
              "Alibaba publishes a 1,000,000-token context window but a 991,808-token maximum input, and thinking mode cuts that to 983,616 because the reasoning tokens count against the same budget. Max output is 131,072 with up to 262,144 tokens of chain-of-thought.",
              "Those numbers are honest but easy to misread as \"1M in, 131K out\". Plan for 983K of input plus 131K of output in thinking mode and the arithmetic holds."
            ]
          }
        ],
        "faq": [
          {
            "q": "How much does Qwen3.8 Max cost per 1M tokens?",
            "a": "$1.65 per 1M input tokens and $4.951 per 1M output tokens in the Singapore region, with implicit cache hits at $0.206 per 1M. The US (Virginia) region bills $2.00/$6.00 for the same model, and China (Beijing) bills CNY 12/36."
          },
          {
            "q": "Why is Qwen3.8 Max cheaper in Singapore than in the US?",
            "a": "Alibaba prices each Model Studio region separately. Singapore, Germany, Japan and Hong Kong all list $1.65/$4.951; the US (Virginia) region lists $2.00/$6.00, about 21% more for identical weights. Provision the workspace in the region whose rate card you intend to pay."
          },
          {
            "q": "What is the difference between implicit and explicit caching on Qwen3.8 Max?",
            "a": "Implicit caching is automatic and bills hits at $0.206 per 1M. Explicit caching costs $2.063 per 1M to create and $0.137 per 1M to read. Explicit reads are cheaper per token but the write fee means a prefix needs roughly 30 reuses before it beats implicit caching."
          },
          {
            "q": "Does Qwen3.8 Max have a 1M context window?",
            "a": "The context window is 1,000,000 tokens, but the maximum input is 991,808 and drops to 983,616 in thinking mode. Max output is 131,072 tokens with up to 262,144 tokens of chain-of-thought."
          },
          {
            "q": "Is Qwen3.8 Max multimodal?",
            "a": "Yes for input: it accepts text, images and video and returns text. Vision understanding is native rather than a bolt-on, which is what makes the long-video and document-parsing workloads viable at this price."
          }
        ]
      }
    },
    {
      "id": "qwen3-8-flash",
      "cny": {
        "input": 0.8,
        "output": 2.7
      },
      "name": "Qwen3.8 Flash",
      "provider": "Alibaba",
      "input": 0.113,
      "output": 0.382,
      "cached_input": 0.014,
      "context": "1M",
      "note": "Budget multimodal tier at $0.113/$0.382 per 1M in Singapore, with the full 1M context window and 131K output; Hong Kong and US bill $0.15/$0.47",
      "specs": {
        "Max output": "131K",
        "Max input": "991,808",
        "Image / video input": "Supported",
        "Explicit cache read": "$0.014 / 1M",
        "Explicit cache write": "$0.177 / 1M"
      },
      "detail": {
        "verified": "2026-10-28",
        "tables": [
          {
            "title": "Qwen3.8 Flash against the other sub-$0.50 output tiers",
            "head": [
              "Model",
              "Input / 1M",
              "Output / 1M",
              "Context"
            ],
            "rows": [
              [
                "Qwen3.8 Flash (Singapore)",
                "$0.113",
                "$0.382",
                "1M"
              ],
              [
                "MiniMax M3.1 Flash",
                "$0.15",
                "$0.60",
                "1M"
              ],
              [
                "DeepSeek V4.1 Flash (off-peak)",
                "$0.15",
                "$0.60",
                "1M"
              ],
              [
                "GPT-6 Luna",
                "$0.10",
                "$0.50",
                "1.05M"
              ],
              [
                "Gemini 3.5 Flash-Lite",
                "$0.30",
                "$2.50",
                "1.05M"
              ]
            ],
            "note": "Prices per 1M tokens from each provider's own rate card on 2026-10-28. DeepSeek's rate doubles during weekday peak windows."
          }
        ],
        "sections": [
          {
            "h2": "What Qwen3.8 Flash costs",
            "paras": [
              "$0.113 per 1M input tokens and $0.382 per 1M output tokens in Singapore, with implicit cache hits at $0.014. Hong Kong and the US list $0.15/$0.47 — a 33% premium for the same model, which is the same regional pattern as Qwen3.8 Max.",
              "At $0.382 output this is the cheapest way to buy a 1M-token context window from a major provider. GPT-6 Luna is slightly cheaper per token at $0.10/$0.50 but caps output cost higher; Gemini 3.5 Flash-Lite is $2.50 output, six times more."
            ]
          },
          {
            "h2": "Where the cheap rate stops being cheap",
            "paras": [
              "Flash is priced for throughput, not for reasoning depth. The 1M window and native video input make it attractive for extraction, screenshot triage and long-document summarisation, which is exactly the workload where output stays short and the $0.382 rate does most of the work.",
              "It is not a substitute for Max on long-horizon agent work. If a task needs dozens of tool calls with retries, the cheaper model's higher step count can erase its per-token advantage — which is why per-task cost, not per-token price, is the number to compare."
            ]
          }
        ],
        "faq": [
          {
            "q": "How much does Qwen3.8 Flash cost per 1M tokens?",
            "a": "$0.113 per 1M input tokens and $0.382 per 1M output tokens in the Singapore region, with implicit cache hits at $0.014 per 1M. Hong Kong and US (Virginia) list $0.15/$0.47."
          },
          {
            "q": "Does Qwen3.8 Flash have the same 1M context as Max?",
            "a": "Yes. Both offer a 1,000,000-token context window, a 991,808-token maximum input and 131,072 tokens of output. Flash reaches that window at a tenth of Max's input price."
          },
          {
            "q": "Is Qwen3.8 Flash multimodal?",
            "a": "Yes. It accepts text, images and video and returns text, and it is compatible with both the OpenAI and Anthropic API protocols, so it can drop into Claude Code or Codex style tooling."
          }
        ]
      }
    },
    {
      "id": "doubao-seed-2-1-turbo",
      "cny": {
        "input": 3,
        "output": 15,
        "cached_input": 0.6
      },
      "rank": 14,
      "name": "Doubao Seed 2.1 Turbo",
      "provider": "ByteDance",
      "input": 0.5,
      "output": 2.5,
      "cached_input": 0.1,
      "context": "256K",
      "note": "One flat rate across the whole 256K window — no long-context tier, unlike the Seed 2.0 family. Cache hits bill at $0.10 and cache storage at $0.0083 per 1M tokens per hour",
      "specs": {
        "Model ID": "dola-seed-2-1-turbo",
        "Cache storage": "$0.0083 / 1M-hour"
      },
      "detail": {
        "verified": "2026-10-28",
        "tables": [
          {
            "title": "Turbo against the Seed 2.0 tiers it sits between",
            "head": [
              "Model",
              "Input / 1M",
              "Output / 1M",
              "Tier break",
              "Context"
            ],
            "rows": [
              [
                "Doubao Seed 2.1 Turbo",
                "$0.50",
                "$2.50",
                "none",
                "256K"
              ],
              [
                "Doubao Seed 2.0 Pro",
                "$0.50",
                "$3.00",
                "128K",
                "256K"
              ],
              [
                "Doubao Seed 2.0 Lite",
                "$0.25",
                "$2.00",
                "128K",
                "256K"
              ],
              [
                "Doubao Seed 2.0 Mini",
                "$0.10",
                "$0.40",
                "128K",
                "256K"
              ]
            ],
            "note": "BytePlus ModelArk standard-inference rates on 2026-10-28. Above the tier break, Seed 2.0 prices double for the whole request."
          }
        ],
        "sections": [
          {
            "h2": "What Doubao Seed 2.1 Turbo costs",
            "paras": [
              "$0.50 per 1M input tokens and $2.50 per 1M output tokens, flat from 1 token to 256K. That flat structure is the whole point: Seed 2.0 Pro charges the same $0.50 on input but doubles it to $1.00 once a prompt passes 128K, so Turbo is the only model in the family where a 200K-token document costs the same per token as a short question.",
              "Cache hits bill at $0.10 — a fifth of the input rate — and BytePlus adds a cache storage fee of $0.0083 per 1M tokens per hour, which is the number most comparisons leave out. A 200K prefix held in cache for a day costs $0.04 in storage alone, trivial for a hot agent loop and wasteful for a prefix you touch once.",
              "Flex processing runs at roughly 50% of these rates with implicit caching only, and Batch inference is priced separately. Both are worth checking before you commit to the standard rate."
            ]
          },
          {
            "h2": "The international catalogue lags the Chinese one",
            "paras": [
              "Volcengine (the China platform) already lists doubao-seed-2.1-pro at CNY 12 in and CNY 60 out, roughly twice Turbo, and a doubao-seed-evolving model with no international equivalent. ModelArk carries Turbo and the Seed 2.0 family but not 2.1 Pro.",
              "That gap matters if you are planning on a model you have only seen announced in Chinese. Confirm the model ID exists on the platform you will actually call before designing around it."
            ]
          }
        ],
        "faq": [
          {
            "q": "How much does Doubao Seed 2.1 Turbo cost per 1M tokens?",
            "a": "$0.50 per 1M input tokens and $2.50 per 1M output tokens on BytePlus ModelArk, with cached input at $0.10 per 1M. The rate is flat across the full 256K context window."
          },
          {
            "q": "Is there a long-context surcharge on Doubao Seed 2.1 Turbo?",
            "a": "No. Unlike the Seed 2.0 family, which doubles its rates above 128K tokens per request, Turbo bills the same $0.50/$2.50 at 250K tokens as at 250."
          },
          {
            "q": "Does BytePlus charge for cache storage?",
            "a": "Yes. Cached tokens cost $0.0083 per 1M tokens per hour on top of the $0.10 cache-hit rate, so long-lived prefixes carry a holding cost that pure per-token comparisons miss."
          },
          {
            "q": "Can I use Doubao Seed 2.1 Pro internationally?",
            "a": "Not yet on ModelArk as of 2026-10-28. Volcengine lists doubao-seed-2.1-pro at CNY 12/60 per 1M, but the international catalogue stops at Turbo and the Seed 2.0 family."
          }
        ]
      }
    },
    {
      "id": "doubao-seed-2-0-pro",
      "name": "Doubao Seed 2.0 Pro",
      "provider": "ByteDance",
      "input": 0.5,
      "output": 3.0,
      "cached_input": 0.1,
      "context": "256K",
      "tier_threshold": 131072,
      "input_high": 1.0,
      "output_high": 6.0,
      "note": "Prompts up to 128K bill at $0.50/$3.00; past 128K the whole request bills at $1.00/$6.00. Cache hits are $0.10, and batch or flex processing halves both rates",
      "specs": {
        "Model ID": "seed-2-0-pro-260328",
        "Tier break": "128K",
        "Cache storage": "$0.0083 / 1M-hour"
      },
      "detail": {
        "verified": "2026-10-28",
        "tables": [
          {
            "title": "What crossing 128K costs on a 10K-output request",
            "head": [
              "Input tokens",
              "Tier applied",
              "Input cost",
              "Output cost",
              "Total"
            ],
            "rows": [
              [
                "100K",
                "base",
                "$0.050",
                "$0.030",
                "$0.080"
              ],
              [
                "128K",
                "base",
                "$0.064",
                "$0.030",
                "$0.094"
              ],
              [
                "130K",
                "long",
                "$0.130",
                "$0.060",
                "$0.190"
              ],
              [
                "200K",
                "long",
                "$0.200",
                "$0.060",
                "$0.260"
              ]
            ],
            "note": "Two thousand extra tokens past the break doubles the bill. Trimming a prompt from 130K to 128K saves $0.096 on every call."
          }
        ],
        "sections": [
          {
            "h2": "What Doubao Seed 2.0 Pro costs",
            "paras": [
              "$0.50 per 1M input tokens and $3.00 per 1M output tokens for prompts up to 128K, then $1.00/$6.00 for anything longer — and the higher tier applies to every token in the request, not just the excess. This is the same cliff structure OpenAI, Google and xAI use, and it punishes long prompts far more than the headline rate suggests.",
              "The cliff is unusually steep here because the multiplier is a clean 2x on both sides. A request at 130K tokens costs 2.02x what the same request costs at 128K, which makes chunking a document into two 65K halves strictly cheaper than sending it whole.",
              "Cache hits bill at $0.10 and carry a $0.0083 per 1M-hour storage fee. Flex processing halves input and output while keeping the cached rate, and Batch inference is priced separately — both worth pricing against the standard rate before you pick one."
            ]
          },
          {
            "h2": "Pro, Turbo or Lite",
            "paras": [
              "Pro and Turbo share a $0.50 input price, so the difference is output ($3.00 against $2.50) and the tier break that Turbo does not have. For prompts under 128K, Pro costs 20% more per output token; for prompts over 128K, Turbo is half price and the comparison stops being close.",
              "Lite at $0.25/$2.00 is the middle tier and the one to check first for extraction and classification work: half of Pro's input price for prompts under 128K, with the same 256K window. Mini at $0.10/$0.40 undercuts everything else in this table on output."
            ]
          }
        ],
        "faq": [
          {
            "q": "How much does Doubao Seed 2.0 Pro cost per 1M tokens?",
            "a": "$0.50 per 1M input tokens and $3.00 per 1M output tokens for prompts up to 128K, with cached input at $0.10. Prompts above 128K bill at $1.00/$6.00 for the whole request."
          },
          {
            "q": "Does the long-context tier apply to the whole request?",
            "a": "Yes. Once a prompt passes 128K tokens, every input and output token in that request bills at $1.00/$6.00. A 130K-token request costs 2.02x the same request at 128K."
          },
          {
            "q": "Is Doubao Seed 2.0 Pro cheaper with batch processing?",
            "a": "Yes. Flex processing runs at roughly 50% of the standard input and output rates while keeping the $0.10 cached rate, and Batch inference is priced separately at about half. Both are worth checking before committing to standard rates."
          },
          {
            "q": "What is the difference between Seed 2.0 Pro and Seed 2.1 Turbo?",
            "a": "Same $0.50 input price, but Turbo outputs at $2.50 against Pro's $3.00 and has no long-context tier at all — Turbo bills a flat rate to 256K. Above 128K tokens Turbo is half the price of Pro."
          }
        ]
      },
      "cny": {
        "input": 3.2,
        "output": 16,
        "cached_input": 0.64,
        "tiers": [
          {
            "max": 32000,
            "input": 3.2,
            "output": 16,
            "cached_input": 0.64
          },
          {
            "max": 128000,
            "input": 4.8,
            "output": 24,
            "cached_input": 0.96
          },
          {
            "max": 256000,
            "input": 9.6,
            "output": 48,
            "cached_input": 1.92
          }
        ]
      }
    },
    {
      "id": "doubao-seed-2-0-lite",
      "name": "Doubao Seed 2.0 Lite",
      "provider": "ByteDance",
      "input": 0.25,
      "output": 2.0,
      "cached_input": 0.05,
      "context": "256K",
      "tier_threshold": 131072,
      "input_high": 0.5,
      "output_high": 4.0,
      "note": "Half of Pro's input price for prompts up to 128K, doubling to $0.50/$4.00 past that. Accepts audio input at $3.75 per 1M tokens",
      "specs": {
        "Model ID": "seed-2-0-lite-260428",
        "Tier break": "128K",
        "Audio input": "$3.75 / 1M"
      },
      "cny": {
        "input": 0.6,
        "output": 3.6,
        "cached_input": 0.12,
        "tiers": [
          {
            "max": 32000,
            "input": 0.6,
            "output": 3.6,
            "cached_input": 0.12
          },
          {
            "max": 128000,
            "input": 0.9,
            "output": 5.4,
            "cached_input": 0.18
          },
          {
            "max": 256000,
            "input": 1.8,
            "output": 10.8,
            "cached_input": 0.36
          }
        ]
      }
    },
    {
      "id": "doubao-seed-2-0-mini",
      "name": "Doubao Seed 2.0 Mini",
      "provider": "ByteDance",
      "input": 0.1,
      "output": 0.4,
      "cached_input": 0.02,
      "context": "256K",
      "tier_threshold": 131072,
      "input_high": 0.2,
      "output_high": 0.8,
      "note": "Output at $0.40 per 1M is the cheapest in the Seed family and undercuts GPT-6 Luna's $0.50, doubling to $0.20/$0.80 past 128K tokens. Audio input bills at $1.50 per 1M",
      "specs": {
        "Model ID": "seed-2-0-mini-260428",
        "Tier break": "128K",
        "Audio input": "$1.50 / 1M"
      },
      "cny": {
        "input": 0.2,
        "output": 2.0,
        "cached_input": 0.04,
        "tiers": [
          {
            "max": 32000,
            "input": 0.2,
            "output": 2.0,
            "cached_input": 0.04
          },
          {
            "max": 128000,
            "input": 0.4,
            "output": 4.0,
            "cached_input": 0.08
          },
          {
            "max": 256000,
            "input": 0.8,
            "output": 8.0,
            "cached_input": 0.16
          }
        ]
      }
    },
    {
      "id": "hunyuan-hy4-1-flash",
      "rank": 16,
      "name": "Hunyuan Hy4.1 Flash",
      "provider": "Tencent",
      "input": 0.035,
      "output": 0.1405,
      "cached_input": 0.0015,
      "context": "1M",
      "cny": {
        "input": 0.5,
        "output": 2,
        "cached_input": 0.02
      },
      "note": "Released and open-weighted 2026-12-24 as the successor to Hy4 Flash at the same mainland rate CNY 0.5/2 per 1M with CNY 0.02 cache reads; international $0.035/$0.1405 with $0.0015 cache reads. ~220B total (63.5B Engram) / 12B active MoE, native text+image, 1M context. OpenAI-compatible API on Tencent Cloud TokenHub and OpenRouter; 25% faster and 30%+ fewer tokens than Hy4 Flash, OSWorld 2.1 74.9% (+6.8 pts), Tencent Hy License (Apache 2.0-based, extra license above $50M ARR or 100M MAU)",
      "specs": {
        "Model ID": "tencent/hy4.1-flash",
        "Predecessor": "Hunyuan Hy4 Flash",
        "Parameters": "~220B total (63.5B Engram) / 12B active",
        "Context": "1,048,576 tokens",
        "Input modalities": "Text, image",
        "Open weights": "Yes, BF16 / INT4, Tencent Hy License (Apache 2.0-based)",
        "Cache hit": "CNY 0.02 / $0.0015 per 1M"
      },
      "detail": {
        "verified": "2026-12-25",
        "faq": [
          {
            "q": "How much does Hunyuan Hy4.1 Flash cost per 1M tokens?",
            "a": "In mainland China, CNY 0.5 per 1M input tokens, CNY 2 per 1M output tokens and CNY 0.02 for cache hits — unchanged from Hy4 Flash. On international channels such as OpenRouter and Tencent Cloud TokenHub it is $0.035 per 1M input, $0.1405 per 1M output and $0.0015 for cache reads."
          },
          {
            "q": "What changed from Hy4 Flash?",
            "a": "Tencent expanded post-training and added its WorkBuddy Harness into reinforcement learning. In voluntary public-beta feedback it reports 25% faster responses and over 30% fewer total tokens for the same task; on OSWorld 2.1 computer-use tasks the score rises from 68.1% to 74.9%. Office documents, front-end coding and visual/SVG output saw the largest gains, at the same API price."
          },
          {
            "q": "Is Hy4.1 Flash open weight, and what is the license?",
            "a": "Yes. Tencent released BF16 and INT4 weights on Hugging Face, ModelScope and AtomGit on 2026-12-24, with vLLM and SGLang support at launch. It uses a Tencent Hy License based on Apache 2.0 that requires a separate license for organizations above USD 50M annual revenue or 100M monthly active users providing model API services."
          }
        ],
        "sections": [
          {
            "h2": "What Hunyuan Hy4.1 Flash costs",
            "paras": [
              "Mainland Tencent Cloud pricing stays at CNY 0.5 per 1M input, CNY 2 per 1M output and CNY 0.02 for cache hits — identical to Hy4 Flash. Internationally, OpenRouter and Tencent Cloud TokenHub list $0.035/$0.1405 with $0.0015 cache reads, among the cheapest multimodal reasoning models on either card. A 200K-token prompt with 20K output costs about CNY 0.14 uncached, or less with a warm cache.",
              "Because Tencent reports over 30% fewer total tokens per task alongside the 25% speedup, the effective per-task bill is lower than the unchanged token rate suggests. Note that promotional free usage inside Tencent WorkBuddy (through 2027-01-31) is a separate client-side credit system and cannot be converted into API token prices."
            ]
          },
          {
            "h2": "A same-price, faster Flash iteration",
            "paras": [
              "Tencent published and open-weighted Hy4.1 Flash on 2026-12-24, barely five weeks after Hy4 Flash (2026-11-16), keeping the same CNY 0.5/2 price and the same ~220B total / 12B active MoE shape (including 63.5B Engram parameters). The gains come from post-training: WorkBuddy Harness was folded into reinforcement learning and everyday-work data expanded, lifting OSWorld 2.1 computer use from 68.1% to 74.9% and improving office documents, front-end coding and SVG/visual output.",
              "It ships as BF16 and INT4 weights under an Apache 2.0-based Tencent Hy License, with a separate-license clause for very large API providers, and is available on Tencent Cloud TokenHub, OpenRouter and other platforms. Treat the speed and token-savings numbers as vendor-reported beta feedback rather than independent benchmarks; the flat 1M context and unchanged price make it a low-risk swap from Hy4 Flash."
            ]
          }
        ]
      }
    },
    {
      "id": "hunyuan-hy4-flash",
      "cny": {
        "input": 0.5,
        "output": 2,
        "cached_input": 0.02
      },
      "rank": 16,
      "name": "Hunyuan Hy4 Flash",
      "provider": "Tencent",
      "input": 0.07,
      "output": 0.281,
      "cached_input": 0.003,
      "context": "1M",
      "note": "Superseded by Hunyuan Hy4.1 Flash on 2026-12-24 at the same mainland rate CNY 0.5/2 with CNY 0.02 cache reads. 224B total / 12B active parameters, multimodal, 1M context. International list $0.07/$0.281 with $0.003 cache reads; OpenRouter and Tencent Cloud TokenHub run a 50% rate ($0.035/$0.1405). About 1/20 of Hy4's per-task cost",
      "specs": {
        "Model ID": "tencent/hy4-flash",
        "Parameters": "224B total (64B Engram) / 12B active",
        "Context": "1,048,576 tokens",
        "Image / video input": "Supported"
      },
      "detail": {
        "verified": "2026-11-26",
        "faq": [
          {
            "q": "How much does Hy4 Flash cost per 1M tokens?",
            "a": "In mainland China, CNY 0.5 per 1M input and CNY 2 per 1M output, with cache-hit input at CNY 0.02. The international list card is $0.07/$0.281 with $0.003 cache reads; OpenRouter and Tencent Cloud TokenHub are running a limited-time 50% rate ($0.035/$0.1405) through 2026-11-30."
          },
          {
            "q": "How does Hy4 Flash compare with Hy4?",
            "a": "Hy4 Flash is twelve times cheaper on input (CNY 0.5 vs 6) and eleven times on output (CNY 2 vs 18), holds 224B total / 12B active parameters against Hy4's 770B / 49B, and slightly outruns the larger Hy4 Preview on internal WorkIndex tasks at 1/13 the per-task cost."
          },
          {
            "q": "What workloads is Hy4 Flash for?",
            "a": "Tencent positions it for everyday work: deep research, document processing, slide generation, simple front-end rendering and computer use. Complex long-horizon software engineering stays on the full Hy4."
          }
        ],
        "sections": [
          {
            "h2": "What Hy4 Flash costs",
            "paras": [
              "CNY 0.5 per 1M input and CNY 2 per 1M output in mainland China, with cache-hit input at CNY 0.02, against the international card of about $0.07/$0.281. Tencent's own WorkIndex benchmark put a typical task at 1/20 of Hy4's cost and 1/8 of DeepSeek V4.1 Flash's max-tier busy-hour cost.",
              "This is the cheapest Hy model to date, and Tencent explicitly recommends it for most everyday tasks, steering only long-horizon engineering to Hy4."
            ]
          },
          {
            "h2": "Flash vs Hy4: what the parameter gap means",
            "paras": [
              "Flash drops to 12B active parameters (224B total, including 64B Engram) yet slightly outruns the 770B Hy4 Preview on internal and open benchmarks. The MoE keeps only the experts it needs awake, and RL training cut end-to-end output tokens by 50%.",
              "For a product bill the trade-off is simple: if a task completes correctly on Flash, paying 1/20 of the Hy4 price for it is the right call. Blind evaluation with Tencent's own users rated satisfaction close to Claude Haiku 5.5 at the lowest per-task cost in the set."
            ]
          }
        ]
      }
    },
    {
      "id": "hunyuan-hy4",
      "rank": 16,
      "name": "Hunyuan Hy4",
      "provider": "Tencent",
      "input": 0.417,
      "output": 1.2505,
      "cached_input": 0.021,
      "context": "1M",
      "cny": {
        "input": 6,
        "output": 18,
        "cached_input": 0.3
      },
      "note": "Released 2026-11-04 with vision and computer use on the open-weight 770B MoE. OpenRouter bills $0.417/$1.2505 per 1M; the mainland Tencent Cloud rate is CNY 6/18",
      "specs": {
        "Model ID": "tencent/hy4",
        "Parameters": "770B total / 49B active"
      },
      "detail": {
        "verified": "2026-11-05"
      }
    },
    {
      "id": "claude-fable-5-2",
      "rank": 17,
      "name": "Claude Fable 5.2",
      "provider": "Anthropic",
      "input": 8,
      "output": 40,
      "cached_input": 0.2,
      "context": "1M",
      "note": "Released 2026-11-10 as Anthropic's new flagship, 20% below Fable 5.1 at $8/$40. Flat rate across the full 1M context window; cache reads are $0.20 and Fast mode runs $16/$80",
      "specs": {
        "Model ID": "claude-fable-5-2",
        "Fast mode": "$16 / $80 per 1M"
      },
      "detail": {
        "verified": "2026-11-11"
      }
    },
    {
      "id": "gemini-4-carbon",
      "rank": 18,
      "name": "Gemini 4 Carbon",
      "provider": "Google",
      "input": 4.0,
      "output": 20.0,
      "cached_input": 0.2,
      "context": "1.05M",
      "note": "Frontier reasoning model opened to all paid API developers on 2026-11-10. Priced identically to Gemini 4 Argon: introductory $2/$10 ended 2026-11-30, now $4/$20. Implicit caching only; thinking tokens are billed",
      "specs": {
        "Model ID": "gemini-4-carbon",
        "Context": "1,048,576 tokens"
      },
      "detail": {
        "verified": "2026-11-11"
      }
    },
    {
      "id": "gemini-helium",
      "rank": 19,
      "name": "Gemini Helium",
      "provider": "Google",
      "input": 1.5,
      "output": 7.5,
      "cached_input": 0.075,
      "context": "1M",
      "note": "Released 2026-12-18 as the successor to Gemini Hydrogen, same $1.50/$7.50 with $0.075 cache reads. Hits Hydrogen's top intelligence score at the default thinking tier while using 40% fewer output tokens; no long-context premium, free tier available, thinking tokens billed as output",
      "specs": {
        "Model ID": "gemini-helium",
        "Predecessor": "Gemini 4 Hydrogen",
        "Context": "1,048,576 tokens",
        "Input modalities": "Text, image, audio, video, PDF",
        "Free tier": "Available"
      },
      "detail": {
        "verified": "2026-12-21",
        "faq": [
          {
            "q": "How much does Gemini Helium cost per 1M tokens?",
            "a": "$1.50 per 1M input tokens and $7.50 per 1M output tokens, with cached input at $0.075. That is the same card as Gemini Hydrogen, which it replaces. There is no long-context premium across the unified 1M-token window, and a free tier is available. Thinking tokens are billed as output tokens."
          },
          {
            "q": "What changed from Gemini Hydrogen?",
            "a": "Google says Helium reaches Hydrogen's top intelligence score at the default thinking tier rather than its highest, while using over 40% fewer output tokens; internal coding tests put mid-tier cost 20-30% lower and top-tier speed up to 2x. It is a same-price efficiency upgrade aimed at high-throughput coding and office workloads, not a price cut."
          },
          {
            "q": "Does Gemini Helium support long context and multimodal input?",
            "a": "Yes. It has a unified 1,048,576-token context window with no above-272K surcharge, and accepts text, images, audio, PDFs and video to produce text. It supports reasoning, function calling, JSON Schema outputs and Google Search grounding. Google describes it as implicit-caching only, with no explicit cache writes."
          }
        ],
        "sections": [
          {
            "h2": "What Gemini Helium costs",
            "paras": [
              "$1.50 per 1M input tokens and $7.50 per 1M output tokens, with cache reads at $0.075 — identical to the Gemini Hydrogen card it takes over. The unified 1M-token context window carries no long-context premium, so a 500K-token prompt bills at the same rate as a short one. Thinking tokens count as output, which is where the real savings from the shorter outputs show up.",
              "A 200K-token prompt with 20K output costs about $0.45 uncached. If 150K of that prompt is a cache hit, the same call drops to about $0.26. The free tier makes small experiments free; if you are sending the same large system prompt repeatedly, the cache rate is one twentieth of the input rate and is worth engineering for."
            ]
          },
          {
            "h2": "A same-price replacement built for throughput",
            "paras": [
              "Google shipped Helium on 2026-12-18, only 36 days after Gemini 4 Hydrogen, and dropped the generational number from the model name. The pitch is efficiency rather than raw capability: default-tier Helium matches Hydrogen's top score, uses over 40% fewer output tokens, and Google's internal coding tests put mid-tier cost 20-30% lower and top-tier speed up to 2x.",
              "That makes it a drop-in for high-volume, repetitive work — bug fixing, multi-step office tasks, long-document analysis and parallel sub-agents beneath a larger model. For the hardest reasoning the flagship tier still sits above it. Treat the in-house benchmarks as vendor claims until independent results land; the price card, at least, is unchanged from Hydrogen."
            ]
          }
        ]
      }
    },
    {
      "id": "gemini-4-hydrogen",
      "rank": 19,
      "name": "Gemini 4 Hydrogen",
      "provider": "Google",
      "input": 1.5,
      "output": 7.5,
      "cached_input": 0.075,
      "context": "1.05M",
      "note": "Released 2026-11-13, superseded by Gemini Helium on 2026-12-18 at the same $1.50/$7.50 with $0.075 cache reads. Unified 1M-token context with no long-context premium and a free tier; thinking tokens billed as output",
      "specs": {
        "Model ID": "gemini-4-hydrogen",
        "Context": "1,048,576 tokens",
        "Free tier": "Available"
      },
      "detail": {
        "verified": "2026-11-14"
      }
    },
    {
      "id": "step-5",
      "rank": 20,
      "name": "Step 5",
      "provider": "StepFun",
      "input": 1.0,
      "output": 2.7,
      "cached_input": 0.1,
      "context": "1M",
      "cny": {
        "input": 7,
        "output": 20,
        "cached_input": 0.7
      },
      "note": "600B-total / 27B-active MoE flagship with a 1M context. On OpenRouter since 2026-11-30 at $1/$2.7 per 1M with $0.10 cache reads; the mainland StepFun rate carried over from Step 5 Preview is CNY 7/20 with CNY 0.70 cache hits",
      "specs": {
        "Model ID": "stepfun/step-5",
        "Parameters": "600B total / 27B active",
        "Context": "1,000,000 tokens",
        "Architecture": "Sparse MoE"
      },
      "detail": {
        "verified": "2026-12-01"
      }
    },
    {
      "id": "glm-5-4",
      "rank": 15,
      "name": "GLM-5.4",
      "provider": "Z.AI",
      "input": 1.4,
      "output": 4.4,
      "cached_input": 0.26,
      "context": "1M",
      "cny": {
        "input": 8,
        "output": 28,
        "cached_input": 2
      },
      "note": "Standalone API opened 2026-12-02 at GLM-5.3 prices. Z.ai's first Loop Transformer flagship: 28 layers of the ~750B GLM-5 base run twice, with native vision/video input and a 1M context. Mainland CNY 8/28 with CNY 2 cache hits",
      "specs": {
        "Model ID": "glm-5.4",
        "Architecture": "Loop Transformer (28 layers x 2, ~750B base)",
        "Context": "1,048,576 tokens",
        "Max output": "131,072 tokens",
        "Input modalities": "Text, image, video, file",
        "Open weights": "Promised, not yet published"
      },
      "detail": {
        "verified": "2026-12-04",
        "faq": [
          {
            "q": "How much does GLM-5.4 cost per 1M tokens?",
            "a": "$1.40 per 1M input and $4.40 per 1M output on Z.ai, with cached input at $0.26 and cache storage currently free. Mainland BigModel bills CNY 8/28 with CNY 2 cache hits. Prices are identical to GLM-5.3."
          },
          {
            "q": "What is a Loop Transformer and why does it matter here?",
            "a": "Instead of adding parameters, GLM-5.4 runs the same 28 middle layers of its pretrained GLM-5 base twice. Per-token gates, a hybrid KV cache and reused sparse-attention indices keep the second pass stable and affordable at 1M context. Z.ai claims roughly 2T-3T-class intelligence from a ~750B model; that claim is still first-party."
          },
          {
            "q": "What changed from GLM-5.3?",
            "a": "Native vision, video and file inputs, the looped architecture, and a 1.5x weekly quota for GLM Coding Plan users. Token price, 1M context and 128K maximum output stayed the same. Open weights have been promised but not released."
          },
          {
            "q": "Should I migrate from GLM-5.3?",
            "a": "There is no token-price penalty, so new multimodal workloads have little reason to start on 5.3. For existing text-only integrations, wait for independent benchmarks: Z.ai has published 30B ablation gains but no flagship-versus-flagship scorecard, and names marathon-style overthinking as a known limitation."
          }
        ],
        "sections": [
          {
            "h2": "What GLM-5.4 actually costs",
            "paras": [
              "GLM-5.4 launched on the standalone Z.ai API on 2026-12-02 at exactly the GLM-5.3 rate: $1.40 per 1M input, $4.40 per 1M output and $0.26 for cached input, with cache storage free for now. BigModel's mainland card is CNY 8/28 with CNY 2 cache hits. That price parity is the least ambiguous part of the release — existing integrations do not need to re-budget to try it.",
              "The 1M context carries no separate long-context surcharge on Z.ai's card. A 500K-token prompt with 20K output costs about $0.79, then falls to roughly $0.16 if most of the input is a cache hit. GLM Coding Plan subscribers received the model earlier, on 2026-11-23, with 1.5 times the weekly quota of GLM-5.3."
            ]
          },
          {
            "h2": "Loops instead of parameters",
            "paras": [
              "Z.ai took its pretrained ~750B GLM-5 base and continued training it so that 28 middle layers run twice per forward pass. Per-token gates control how much each pass writes back, the second pass reuses the first pass's sparse KV selections plus a small sliding window, and attention indices are shared. The point is effective depth without a larger stored model, which is why the token price did not move.",
              "Treat the capability claims as provisional. Z.ai's controlled 30B ablation showed gains on math and long-context evaluations, and its own demos cover video, 3D shaders and CAD. But no flagship benchmark table or open weights shipped with the API, and the company explicitly calls out marathon thinking — reasoning that runs far longer than the task needs. Measure output length and cost per completed task before routing production traffic."
            ]
          }
        ]
      }
    },
    {
      "id": "minimax-m4",
      "rank": 21,
      "name": "MiniMax M4",
      "provider": "MiniMax",
      "input": 0.8,
      "output": 3.1,
      "cached_input": 0.05,
      "context": "1M",
      "cny": {
        "input": 5,
        "output": 20,
        "cached_input": 0.3
      },
      "note": "Released 2026-12-03. 2.74T-total / 66B-active MoE flagship with native multimodal reasoning, 1M context, MSA2 sparse attention and SSD-offloaded KV cache. Mainland CNY 5/20 with CNY 0.30 cache reads; international $0.80/$3.10",
      "specs": {
        "Model ID": "MiniMax-M4",
        "Parameters": "2.74T total / 66B active",
        "Architecture": "Sparse MoE with MSA2 attention",
        "Context": "1,000,000 tokens",
        "Input modalities": "Text, image, video",
        "Open weights": "Announced, not yet published"
      },
      "detail": {
        "verified": "2026-12-04",
        "faq": [
          {
            "q": "How much does MiniMax M4 cost per 1M tokens?",
            "a": "MiniMax's mainland card lists CNY 5 per 1M input, CNY 20 per 1M output and CNY 0.30 for cache reads. International channels, including OpenRouter, list $0.80/$3.10 with $0.05 cache reads. These are separate regional rate cards, not a currency conversion."
          },
          {
            "q": "What is new in M4 compared with M3?",
            "a": "The base model grows from 428B total / 23B active to 2.74T total / 66B active, with native multimodal reasoning and a 1M context. All 68 attention layers use MSA2 sparse attention, which cuts the KV cache per token to roughly a quarter of MSA's, and MFlashKV can keep historical KV on SSD."
          },
          {
            "q": "Are M4 weights available?",
            "a": "Not yet. MiniMax has said it will release the model under an open-weight licence in the coming weeks; at launch the only ways in were the paid API and its coding subscription. Plan around the API price until a licence and files actually appear."
          },
          {
            "q": "When is the cheap tier the wrong choice?",
            "a": "A 2.74T MoE rewards long, high-context agent work, where the cache-read rate matters more than the headline input price. For short, high-volume classification, the M3.1 Flash tier at CNY 1/4 is still the better fit. Also note that open weights are a promise, not a deployment option today."
          }
        ],
        "sections": [
          {
            "h2": "The price and the cache rate",
            "paras": [
              "M4 costs CNY 5 per 1M input tokens and CNY 20 per 1M output on MiniMax's mainland platform, with cache reads at CNY 0.30 — six percent of the input rate. The international card is $0.80/$3.10 and $0.05 cache reads. A 200K-token agent prompt with 20K output is CNY 1.40 uncached; repeated calls against the same prefix fall toward CNY 1.16 once the prefix is cached.",
              "That gap is the practical story of this release. The model is much larger than M3, but the cache-read rate keeps long, repetitive agent loops cheap. Short one-shot requests pay the full input rate and see few of the architectural savings."
            ]
          },
          {
            "h2": "Why a 2.74T model can serve at this price",
            "paras": [
              "M4 activates 66B parameters per token out of 2.74T total. Its 78-page technical report describes MSA2 sparse attention across all 68 layers, reducing per-token KV cache to about a quarter of the previous design, and MFlashKV, which streams historical cache from SSD while the model computes. MiniMax also reports putting reinforcement-learning compute at roughly 20 percent of pretraining.",
              "The reported throughput numbers come from specific Ascend and Kunlun setups and are vendor measurements, not a general benchmark. The more defensible reading is architectural: the KV cache, not raw parameter count, is what usually makes million-token contexts expensive. Weights were announced but had not shipped at the time of writing, so self-hosting economics remain untested."
            ]
          }
        ]
      }
    },
    {
      "id": "amazon-ergo",
      "rank": 22,
      "name": "Amazon Ergo",
      "provider": "Amazon",
      "input": 1.0,
      "output": 3.0,
      "cached_input": 0.03,
      "context": "1M",
      "note": "Released 2026-12-01 at re:Invent. Amazon's first open-weight frontier model: 1.1T total / 55B active MoE built for coding and long-horizon agents. 1M context on Bedrock (global.amazon.ergo-1.0 / us.amazon.ergo-1.0) at $1/$3 per 1M with $0.03 cache reads",
      "specs": {
        "Model ID": "global.amazon.ergo-1.0",
        "Parameters": "1.1T total / 55B active",
        "Architecture": "Sparse MoE transformer",
        "Context": "1,048,576 tokens",
        "Open weights": "Yes, MXFP4 / MXFP8 / BF16",
        "Reasoning effort": "Fixed (always reasons)"
      },
      "detail": {
        "verified": "2026-12-04",
        "faq": [
          {
            "q": "How much does Amazon Ergo cost per 1M tokens?",
            "a": "Bedrock bills $1.00 per 1M input tokens, $3.00 per 1M output and $0.03 for cache reads. OpenRouter lists the same rates. The model ID is global.amazon.ergo-1.0 or us.amazon.ergo-1.0 depending on the BedrockGeo."
          },
          {
            "q": "Is Ergo really open weight?",
            "a": "Yes. Amazon published MXFP4, MXFP8 and BF16 checkpoints on Hugging Face alongside a speculative-decoding draft model, Ergo-dspark. The weights are free to download; running a 1.1T MoE is a separate infrastructure question."
          },
          {
            "q": "Does Ergo support a reasoning-effort setting?",
            "a": "No. The model always reasons. Bedrock exposes a reasoning_effort field in some clients, but the model card describes fixed reasoning effort, so the parameter does not give you a cheap fast path for simple requests. Budget for thinking tokens on every call."
          },
          {
            "q": "Which API and region can I use?",
            "a": "Bedrock supports Responses, Chat Completions, Converse and InvokeModel with zero data retention and zero operator access. At launch the model is available in US Geo and cross-region Global profiles; check the Bedrock model catalogue for your region before designing around it."
          }
        ],
        "sections": [
          {
            "h2": "What Ergo costs on Bedrock",
            "paras": [
              "Ergo lists at $1 per 1M input, $3 per 1M output and $0.03 for cache reads on Bedrock. A 200K-token code-agent prompt with 10K output costs $0.23 at list price, or $0.17 if most of the prefix is served from cache. That is competitive with similarly sized closed flagships, and the cache rate is the main lever for long-running agent loops.",
              "The model always reasons, so output token counts include thinking even on simple requests. There is no reasoning-effort switch to turn that off in the API. For short classification or extraction tasks, the effective cost per completed task can be well above what the headline output rate suggests."
            ]
          },
          {
            "h2": "Open weights are not the same as cheap inference",
            "paras": [
              "Ergo is a 1.1T-total, 55B-active MoE. Amazon released MXFP4, MXFP8 and BF16 weights plus a draft model, which makes local experimentation possible and gives teams a path to custom deployment. It does not make a single GPU a viable host: the active parameter count is what shapes latency, while the full checkpoint is what shapes memory.",
              "The practical choice is therefore between Bedrock's managed $1/$3 rate and self-hosting only where data residency or control justifies the hardware. Region availability is another constraint — the launch covered US Geo and Global cross-region profiles. Check your account's model catalogue before committing a workflow to it."
            ]
          }
        ]
      }
    },
    {
      "id": "qwen4-35b-a3b",
      "rank": 23,
      "name": "Qwen4-35B-A3B",
      "provider": "Alibaba",
      "input": 0.06,
      "output": 0.36,
      "cached_input": 0.003,
      "context": "1M",
      "cny": {
        "input": 0.4,
        "output": 2.4,
        "cached_input": 0.02
      },
      "note": "Released 2026-12-04. First open-weight Qwen4 model (Apache 2.0): 35B total / ~3B active MoE, native multimodal and a 1M context. International $0.06/$0.36 with $0.003 cache reads; mainland CNY 0.4/2.4 with CNY 0.02 cache hits",
      "specs": {
        "Model ID": "qwen4-35b-a3b",
        "Parameters": "35B total / ~3B active",
        "Architecture": "Sparse MoE, Qwen4 architecture",
        "Context": "1,048,576 tokens",
        "Max output": "256K (thinking) / 128K (standard)",
        "Input modalities": "Text, image, video",
        "Open weights": "Yes, Apache 2.0"
      },
      "detail": {
        "verified": "2026-12-08",
        "faq": [
          {
            "q": "How much does Qwen4-35B-A3B cost per 1M tokens?",
            "a": "International channels including OpenRouter bill $0.06 per 1M input, $0.36 per 1M output and $0.003 for cache reads. Mainland Model Studio lists CNY 0.4/2.4 with CNY 0.02 cache hits (international deployment CNY 0.438/2.625). Batch calls are half price."
          },
          {
            "q": "What architecture does Qwen4-35B-A3B use?",
            "a": "It is a sparse MoE built on the same Qwen4 architecture as the closed flagship: 35B total parameters with roughly 3B active per token, native text, image and video input, and a 1,048,576-token context. Thinking mode allows up to 256K output and 983K input; standard mode allows 128K output and 991K input."
          },
          {
            "q": "Are the weights really open?",
            "a": "Yes. Alibaba published the weights on Hugging Face and ModelScope under Apache 2.0 on 2026-12-04 — the first open-weight Qwen4 model. A quantized build is small enough for a single GPU, though the full repository includes a large N-gram lookup table."
          },
          {
            "q": "When should I pick this instead of Qwen4 Max?",
            "a": "For high-volume, long-context and on-premise work where 3B active parameters and a $0.06 input rate matter more than the last few points of reasoning quality. Qwen4 Max is the closed 2.4T flagship and remains the choice for the hardest tasks. Alibaba says this model beat Qwen3.8-27B on 10 of 12 core benchmarks, but that is a vendor result."
          }
        ],
        "sections": [
          {
            "h2": "What Qwen4-35B-A3B actually costs",
            "paras": [
              "OpenRouter and other international channels list $0.06 per 1M input, $0.36 per 1M output and $0.003 for cache reads. Mainland Model Studio lists CNY 0.4/2.4 with cache hits at CNY 0.02; the international deployment card is CNY 0.438/2.625. Batch calls are billed at half price. These are separate regional cards, not a currency conversion.",
              "A 500K-token prompt with 20K output costs about $0.037 uncached. If 450K of that prompt is a cache hit, the same call costs about $0.012 — the cache rate is one twentieth of the input rate, which is what makes long shared prefixes worth engineering for. Run the same numbers in CNY on the Chinese page if you bill on the mainland card."
            ]
          },
          {
            "h2": "A small active footprint with the full Qwen4 context",
            "paras": [
              "Qwen4-35B-A3B is the first open-weight member of the Qwen4 family and shares its architecture with the closed 2.4T-parameter Qwen4 Max. It routes through roughly 3B active parameters per token out of 35B total, accepts text, images and video, and carries the full 1,048,576-token context. Thinking mode permits 256K output with up to 983K input; standard mode caps output at 128K.",
              "Alibaba released the weights under Apache 2.0 on 2026-12-04, and the report says it beat Qwen3.8-27B on 10 of 12 core benchmarks while costing less to serve than much larger closed models. Treat those as vendor claims until independent results land. Also note that the downloadable repository is far larger than 35B parameters alone — it includes a 10B-entry N-gram lookup table — so a quantized build is the realistic single-GPU path."
            ]
          }
        ]
      }
    }
  ],
  "sources": [
    "https://developers.openai.com/api/docs/pricing",
    "https://platform.claude.com/docs/en/about-claude/pricing",
    "https://ai.google.dev/gemini-api/docs/pricing",
    "https://api-docs.deepseek.com/quick_start/pricing/",
    "https://docs.x.ai/docs/models",
    "https://docs.z.ai/guides/overview/pricing",
    "https://platform.kimi.ai/docs/pricing/chat",
    "https://platform.minimaxi.com/docs/price",
    "https://platform.xiaomimimo.com/docs/en-US/price/pay-as-you-go",
    "https://mistral.ai/pricing/api",
    "https://www.alibabacloud.com/help/en/model-studio/models",
    "https://docs.byteplus.com/en/docs/modelark/model-pricing",
    "https://openrouter.ai/api/v1/models",
    "https://hunyuan.tencent.com/research/hy4",
    "https://hunyuan.tencent.com/research/hy4-flash",
    "https://platform.qianwenai.com/docs/developer-guides/getting-started/latest-model",
    "https://aws.amazon.com/bedrock/pricing/"
  ]
};
