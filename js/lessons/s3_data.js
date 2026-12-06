/* Stage 3 · Track 2: Data Analysis & Visualization (pandas + Matplotlib, in-browser via Pyodide) */

export const S3_DATA_LESSONS = [
  /* ------------------------------------------------------------------ 2.1 */
  {
    id: "s3-2.1",
    chapterId: "track-data",
    number: "2.1",
    title: "Series, DataFrame & Loading CSV",
    pin: "<code>import pandas as pd</code> · <code>pd.read_csv()</code> · <code>df.shape</code> · <code>df['col']</code>",
    body: [
      {
        type: "p",
        html: "In Stage 2 you read CSV files row by row with <code>csv.DictReader</code> and converted every text cell to <code>float</code> by hand. When a dataset has thousands of rows and mixed column types, managing parallel lists quickly becomes tedious and error-prone."
      },
      {
        type: "p",
        html: "<strong>pandas</strong> (named after <em>panel data</em>, usually imported as <code>pd</code>) stores tables in two structures. A <strong><code>Series</code></strong> is one labeled 1D column sharing one <code>dtype</code>. A <strong><code>DataFrame</code></strong> (often named <code>df</code>) is a 2D table of aligned columns sharing one row <strong>index</strong>."
      },
      {
        type: "code",
        code: "import pandas as pd\n\ndf = pd.read_csv(\"weather.csv\")\nprint(\"Shape:\", df.shape)\nprint(df.dtypes)\nprint()\nprint(df.head(3))",
        files: {
          "weather.csv": "city,temp_c,rain_mm\nOslo,14.2,3.5\nLisbon,24.8,0.0\nKyoto,21.5,12.0\nOslo,16.0,0.0\n"
        }
      },
      { type: "break" },
      {
        type: "p",
        html: "Notice how <code>pd.read_csv()</code> parsed text into strings and numbers into <code>float64</code> automatically. Bracket indexing behaves differently depending on whether you pass one column name or a list of names:"
      },
      {
        type: "table",
        headers: ["Expression", "Result type", "What it returns"],
        rows: [
          ["df[\"temp_c\"]", "Series", "One column (supports .mean(), .max(), .unique())"],
          ["df[[\"city\", \"temp_c\"]]", "DataFrame", "A smaller 2D table with the chosen columns"],
          ["df.shape", "tuple (rows, cols)", "Row and column counts"],
          ["df.columns.tolist()", "list[str]", "Column names as a plain Python list"]
        ]
      },
      {
        type: "predict",
        question: "What does `df.shape` print for a CSV with 1 header row and 4 data rows across 3 columns?",
        code: "import pandas as pd\n\ndf = pd.DataFrame({\n    \"city\": [\"A\", \"B\", \"C\", \"A\"],\n    \"temp\": [10.0, 20.0, 15.0, 12.0],\n    \"rain\": [0.0, 4.0, 1.0, 0.0],\n})\nprint(df.shape)",
        options: ["(4, 3)", "(5, 3)", "(3, 4)", "4"],
        correctIndex: 0,
        explanation: "The header row becomes column names rather than data, leaving 4 rows and 3 columns."
      }
    ],
    task: {
      title: "Inspect a Weather Station CSV",
      prompt: "Load a weather observation CSV with <code>pandas</code> and return a structured summary dictionary.",
      specs: [
        "Define <code>inspect_station_csv(filename)</code> taking a CSV file path with columns <code>city,temp_c,rain_mm</code>.",
        "Return a dictionary with four keys: <code>\"rows\"</code> (int), <code>\"cols\"</code> (int), <code>\"cities\"</code> (sorted list of unique city names), and <code>\"max_temp\"</code> (Python <code>float</code>).",
        "Handle CSV files containing duplicate cities and negative temperatures cleanly."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          kind: "contract",
          input: "inspect_station_csv(filename)",
          output: '{"rows": int, "cols": int, "cities": [sorted unique str, ...], "max_temp": float}'
        }
      ],
      tests: [
        {
          label: "Summarizes multi-city weather table",
          call: "inspect_station_csv",
          args: ["weather.csv"],
          files: {
            "weather.csv": "city,temp_c,rain_mm\nOslo,14.2,3.5\nLisbon,24.8,0.0\nKyoto,21.5,12.0\nOslo,16.0,0.0\n"
          },
          expectedReturn: { rows: 4, cols: 3, cities: ["Kyoto", "Lisbon", "Oslo"], max_temp: 24.8 }
        },
        {
          label: "Handles sub-zero temperatures and single city",
          call: "inspect_station_csv",
          args: ["arctic.csv"],
          files: {
            "arctic.csv": "city,temp_c,rain_mm\nTromso,-8.5,0.0\nTromso,-3.2,1.1\n"
          },
          expectedReturn: { rows: 2, cols: 3, cities: ["Tromso"], max_temp: -3.2 }
        }
      ],
      astConstraints: [],
      hints: [
        "Load the table with <code>df = pd.read_csv(filename)</code> and unpack <code>rows, cols = df.shape</code>.",
        "Use <code>sorted(df[\"city\"].unique().tolist())</code> and <code>float(df[\"temp_c\"].max())</code> so the return values are standard Python types."
      ],
      solution: {
        code: "import pandas as pd\n\n\ndef inspect_station_csv(filename):\n    df = pd.read_csv(filename)\n    rows, cols = df.shape\n    return {\n        \"rows\": int(rows),\n        \"cols\": int(cols),\n        \"cities\": sorted(df[\"city\"].unique().tolist()),\n        \"max_temp\": float(df[\"temp_c\"].max()),\n    }",
        explain: [
          "Converting NumPy/pandas scalars with <code>int()</code> and <code>float()</code> keeps downstream JSON or dictionary checks clean."
        ]
      },
      sampleFiles: {
        "weather.csv": "city,temp_c,rain_mm\nOslo,14.2,3.5\nLisbon,24.8,0.0\nKyoto,21.5,12.0\nOslo,16.0,0.0\n"
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 2.2 */
  {
    id: "s3-2.2",
    chapterId: "track-data",
    number: "2.2",
    title: "Filtering, .loc / .iloc & Missing Data",
    pin: "<code>df.loc[mask, cols]</code> · <code>df.iloc[0]</code> · <code>.notna()</code> · <code>.dropna()</code> · <code>.fillna()</code>",
    body: [
      {
        type: "p",
        html: "Real datasets almost always contain irrelevant rows and blank cells. When <code>pd.read_csv()</code> encounters an empty numeric cell, it fills that entry with <strong><code>NaN</code></strong> (Not a Number), a floating-point marker meaning \"missing value\"."
      },
      {
        type: "p",
        html: "To filter rows, build a boolean mask just as in NumPy. Combine conditions with element-wise <code>&amp;</code> (and), <code>|</code> (or), and <code>~</code> (not), wrapping each comparison in parentheses because bitwise operators bind tighter than comparisons:"
      },
      {
        type: "code",
        code: "import pandas as pd\n\ndf = pd.DataFrame({\n    \"station\": [\"S1\", \"S2\", \"S3\", \"S4\"],\n    \"pm25\": [18.0, None, 42.0, 12.0],\n    \"status\": [\"ok\", \"ok\", \"fault\", \"ok\"],\n})\nvalid = df[(df[\"status\"] == \"ok\") & df[\"pm25\"].notna()].copy()\nprint(valid)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Once you filter rows, the surviving row index labels may have gaps (such as <code>0, 3</code>). That is why <code>pandas</code> separates two explicit indexers so label lookup never collides with integer position:"
      },
      {
        type: "table",
        headers: ["Method", "How it selects", "Example"],
        rows: [
          [".loc[rows, cols]", "Label-location: by row/column names or boolean mask", "df.loc[df[\"pm25\"] > 15, [\"station\", \"pm25\"]]"],
          [".iloc[rows, cols]", "Integer-location: by 0-based numeric position", "df.iloc[0]  (first row regardless of index label)"],
          [".dropna(subset=[...])", "Drop rows missing key columns", "df.dropna(subset=[\"pm25\"])"],
          [".fillna(value)", "Replace NaN with a fallback", "df[\"humidity\"].fillna(avg_hum)"]
        ]
      },
      {
        type: "p",
        html: "Calling <code>.copy()</code> after filtering creates an independent table so modifying columns later never triggers chained-assignment warnings."
      },
      { type: "break" },
      {
        type: "predict",
        question: "What does `.fillna()` produce as the mean of `s`?",
        code: "import pandas as pd\n\ns = pd.Series([10.0, None, 20.0, None])\nfilled = s.fillna(s.mean())\nprint(round(float(filled.mean()), 1), int(filled.isna().sum()))",
        options: ["15.0 0", "7.5 0", "15.0 2", "Error"],
        correctIndex: 0,
        explanation: "<code>s.mean()</code> skips <code>NaN</code> values and computes 15.0; filling missing entries with 15.0 keeps the mean at 15.0 and leaves 0 missing entries."
      }
    ],
    task: {
      title: "Clean Air-Quality Sensor Logs",
      prompt: "Filter faulty sensor readings, drop missing PM2.5 rows, and fill missing humidity values with the valid mean.",
      specs: [
        "Define <code>clean_air_quality(filename)</code> reading a CSV with columns <code>station,pm25,humidity,status</code>.",
        "Keep only rows where <code>status == \"ok\"</code> and <code>pm25</code> is not missing.",
        "Among those kept rows, replace any missing <code>humidity</code> values with the mean of the non-missing <code>humidity</code> values in the kept rows.",
        "Return a 3-tuple <code>(kept_count, mean_pm25, mean_humidity)</code> as <code>(int, float, float)</code> with both floats rounded to 2 decimal places."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          kind: "contract",
          input: "clean_air_quality(filename)",
          output: "(kept_count: int, mean_pm25: float, mean_humidity: float)"
        }
      ],
      tests: [
        {
          label: "Filters faults, drops missing pm25, and imputes humidity",
          call: "clean_air_quality",
          args: ["air.csv"],
          files: {
            "air.csv": "station,pm25,humidity,status\nN1,18.0,50.0,ok\nN2,,60.0,ok\nN3,99.0,80.0,fault\nN4,24.0,,ok\nN5,21.0,60.0,ok\n"
          },
          expectedReturnPy: "(3, 21.0, 55.0)"
        },
        {
          label: "Works when no humidity values are missing",
          call: "clean_air_quality",
          args: ["air2.csv"],
          files: {
            "air2.csv": "station,pm25,humidity,status\nA,10.5,40.0,ok\nB,14.5,50.0,ok\nC,12.0,45.0,offline\n"
          },
          expectedReturnPy: "(2, 12.5, 45.0)"
        }
      ],
      astConstraints: [],
      hints: [
        "Build the mask <code>(df[\"status\"] == \"ok\") &amp; df[\"pm25\"].notna()</code> and copy the filtered frame.",
        "Fill missing humidity with <code>clean[\"humidity\"] = clean[\"humidity\"].fillna(clean[\"humidity\"].mean())</code>."
      ],
      solution: {
        code: "import pandas as pd\n\n\ndef clean_air_quality(filename):\n    df = pd.read_csv(filename)\n    clean = df[(df[\"status\"] == \"ok\") & df[\"pm25\"].notna()].copy()\n    avg_hum = clean[\"humidity\"].mean()\n    clean[\"humidity\"] = clean[\"humidity\"].fillna(avg_hum)\n    return (\n        int(len(clean)),\n        round(float(clean[\"pm25\"].mean()), 2),\n        round(float(clean[\"humidity\"].mean()), 2),\n    )",
        explain: [
          "Computing <code>avg_hum</code> after filtering ensures faulty sensors never bias the imputed humidity."
        ]
      },
      sampleFiles: {
        "air.csv": "station,pm25,humidity,status\nN1,18.0,50.0,ok\nN2,,60.0,ok\nN3,99.0,80.0,fault\nN4,24.0,,ok\nN5,21.0,60.0,ok\n"
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 2.3 */
  {
    id: "s3-2.3",
    chapterId: "track-data",
    number: "2.3",
    title: "Derived Columns, Sorting & Summary Stats",
    pin: "<code>df['new'] = df['a'] / df['b']</code> · <code>.sort_values()</code> · <code>.value_counts()</code>",
    body: [
      {
        type: "p",
        html: "Raw tables rarely include every metric you care about. Rather than looping over rows, you compute a new column across the entire table in one vectorized expression, just like NumPy arrays."
      },
      {
        type: "p",
        html: "Once the metric exists, <code>.sort_values(by=[...], ascending=[...])</code> ranks rows with explicit tie-breakers, and <code>.value_counts()</code> tallies how often each category appears:"
      },
      {
        type: "code",
        code: "import pandas as pd\n\ndf = pd.DataFrame({\n    \"model\": [\"Eco1\", \"Van2\", \"City3\", \"Eco4\"],\n    \"kind\": [\"sedan\", \"van\", \"sedan\", \"sedan\"],\n    \"km\": [300.0, 200.0, 240.0, 300.0],\n    \"kwh\": [50.0, 50.0, 40.0, 50.0],\n})\ndf[\"eff\"] = df[\"km\"] / df[\"kwh\"]\nranked = df.sort_values(by=[\"eff\", \"model\"], ascending=[False, True])\nprint(ranked[[\"model\", \"eff\"]].to_string(index=False))\nprint()\nprint(df[\"kind\"].value_counts().to_dict())"
      },
      { type: "break" },
      {
        type: "p",
        html: "For quick exploratory checks on numeric columns, <code>df.describe()</code> prints count, mean, standard deviation (typical spread from the mean), min, quartiles (the 25%, 50% median, and 75% cutoffs), and max in one call. Passing <code>ascending=[False, True]</code> sorts the first key descending and breaks ties ascending."
      },
      {
        type: "predict",
        question: "Which model comes first when sorting by `['eff', 'model']` with `ascending=[False, True]`?",
        code: "import pandas as pd\n\ndf = pd.DataFrame({\n    \"model\": [\"Zeta\", \"Alpha\", \"Beta\"],\n    \"eff\": [5.0, 5.0, 4.2],\n})\ntop = df.sort_values(by=[\"eff\", \"model\"], ascending=[False, True])\nprint(top.iloc[0][\"model\"])",
        options: ["Alpha", "Zeta", "Beta", "Error"],
        correctIndex: 0,
        explanation: "<code>Alpha</code> and <code>Zeta</code> tie at <code>eff = 5.0</code>, and the second key <code>model</code> sorts alphabetically ascending."
      }
    ],
    task: {
      title: "Rank Electric Fleet Efficiency",
      prompt: "Compute efficiency in km/kWh for an electric vehicle fleet, rank the top models, and count vehicles per category.",
      specs: [
        "Define <code>top_efficiency_vehicles(filename, k)</code> reading a CSV with columns <code>model,category,distance_km,energy_kwh</code>.",
        "Compute efficiency as <code>distance_km / energy_kwh</code>.",
        "Return a 2-tuple <code>(top_models, category_counts)</code>.",
        "<code>top_models</code> is a list of the top <code>k</code> model names sorted by highest efficiency first, breaking ties alphabetically by <code>model</code>; <code>category_counts</code> is a plain Python <code>dict[str, int]</code> of row counts per category."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          kind: "contract",
          input: "top_efficiency_vehicles(filename, k)",
          output: "([top_1_model, ...], {<category: str>: <count: int>, ...})"
        }
      ],
      tests: [
        {
          label: "Ranks top k with alphabetical tie-break and counts categories",
          call: "top_efficiency_vehicles",
          args: ["fleet.csv", 2],
          files: {
            "fleet.csv": "model,category,distance_km,energy_kwh\nSpark,compact,350,50\nHaul,van,240,60\nAero,compact,420,60\nRidge,suv,300,50\nPeak,suv,300,50\n"
          },
          expectedReturnPy: "(['Aero', 'Spark'], {'compact': 2, 'suv': 2, 'van': 1})"
        },
        {
          label: "Breaks tie alphabetically across categories",
          call: "top_efficiency_vehicles",
          args: ["fleet.csv", 4],
          files: {
            "fleet.csv": "model,category,distance_km,energy_kwh\nSpark,compact,350,50\nHaul,van,240,60\nAero,compact,420,60\nRidge,suv,300,50\nPeak,suv,300,50\n"
          },
          expectedReturnPy: "(['Aero', 'Spark', 'Peak', 'Ridge'], {'compact': 2, 'suv': 2, 'van': 1})"
        }
      ],
      astConstraints: [],
      hints: [
        "Add <code>df[\"eff\"] = df[\"distance_km\"] / df[\"energy_kwh\"]</code> and sort with <code>by=[\"eff\", \"model\"], ascending=[False, True]</code>.",
        "Convert counts to plain Python ints via <code>{k: int(v) for k, v in df[\"category\"].value_counts().items()}</code>."
      ],
      solution: {
        code: "import pandas as pd\n\n\ndef top_efficiency_vehicles(filename, k):\n    df = pd.read_csv(filename)\n    df[\"eff\"] = df[\"distance_km\"] / df[\"energy_kwh\"]\n    ranked = df.sort_values(by=[\"eff\", \"model\"], ascending=[False, True])\n    top_models = ranked[\"model\"].head(k).tolist()\n    counts = {cat: int(cnt) for cat, cnt in df[\"category\"].value_counts().items()}\n    return (top_models, counts)",
        explain: [
          "Vectorized division and multi-key sorting replace manual loops and custom sort tuples in three lines."
        ]
      },
      sampleFiles: {
        "fleet.csv": "model,category,distance_km,energy_kwh\nSpark,compact,350,50\nHaul,van,240,60\nAero,compact,420,60\nRidge,suv,300,50\nPeak,suv,300,50\n"
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 2.4 */
  {
    id: "s3-2.4",
    chapterId: "track-data",
    number: "2.4",
    title: "Grouping & Aggregation (groupby)",
    pin: "<code>df.groupby('key').agg(out=('col', 'sum'))</code> · <code>.reset_index()</code>",
    body: [
      {
        type: "p",
        html: "A single average across an entire table hides differences between subgroups. For instance, overall store revenue does not reveal whether one region drives most of the sales while another lags behind."
      },
      {
        type: "p",
        html: "<strong><code>groupby</code></strong> with <code>.agg()</code> (short for <em>aggregate</em>) solves this via <strong>split-apply-combine</strong>: split rows by key, apply summary functions (<code>sum</code>, <code>mean</code>, <code>count</code>, <code>min</code>, <code>max</code>) to each group, and combine the results into a new table:"
      },
      {
        type: "code",
        code: "import pandas as pd\n\ndf = pd.DataFrame({\n    \"region\": [\"North\", \"South\", \"North\", \"South\", \"North\"],\n    \"units\": [10, 5, 8, 12, 6],\n    \"revenue\": [120.0, 75.0, 96.0, 180.0, 72.0],\n})\nsummary = df.groupby(\"region\").agg(\n    orders=(\"units\", \"count\"),\n    total_units=(\"units\", \"sum\"),\n    avg_rev=(\"revenue\", \"mean\"),\n)\nprint(summary)"
      },
      { type: "break" },
      {
        type: "p",
        html: "Notice two details in that output. Passing named tuples like <code>orders=(\"units\", \"count\")</code> lets you compute several different summaries in one pass with clean output column names. Also, the grouping key (<code>region</code>) becomes the row index; call <code>.reset_index()</code> whenever you want it back as a regular column."
      },
      {
        type: "predict",
        question: "What does this grouped lookup print?",
        code: "import pandas as pd\n\ndf = pd.DataFrame({\n    \"dept\": [\"Math\", \"Physics\", \"Math\"],\n    \"score\": [80, 95, 90],\n})\nmeans = df.groupby(\"dept\")[\"score\"].mean()\nprint(float(means[\"Math\"]))",
        options: ["85.0", "90.0", "88.33", "KeyError"],
        correctIndex: 0,
        explanation: "The two Math rows (80 and 90) average to 85.0, and <code>\"Math\"</code> is a label in the grouped Series index."
      }
    ],
    task: {
      title: "Regional Order Aggregation",
      prompt: "Compute row-level revenue and aggregate order counts, total units, and total revenue by region.",
      specs: [
        "Define <code>summarize_orders(filename)</code> reading a CSV with columns <code>region,channel,units,unit_price</code>.",
        "For every row, revenue equals <code>units * unit_price</code>.",
        "Return a dictionary mapping each <code>region</code> string to <code>{\"orders\": int, \"total_units\": int, \"total_revenue\": float}</code>, with <code>total_revenue</code> rounded to 2 decimal places."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          kind: "contract",
          input: "summarize_orders(filename)",
          output: '{<region: str>: {"orders": int, "total_units": int, "total_revenue": float}, ...}'
        }
      ],
      tests: [
        {
          label: "Aggregates orders, units, and revenue per region",
          call: "summarize_orders",
          args: ["orders.csv"],
          files: {
            "orders.csv": "region,channel,units,unit_price\nEast,web,3,10.0\nWest,store,4,15.0\nEast,store,4,13.75\n"
          },
          expectedReturn: {
            East: { orders: 2, total_units: 7, total_revenue: 85.0 },
            West: { orders: 1, total_units: 4, total_revenue: 60.0 }
          }
        },
        {
          label: "Handles three regions with decimal prices",
          call: "summarize_orders",
          args: ["orders2.csv"],
          files: {
            "orders2.csv": "region,channel,units,unit_price\nNorth,web,2,12.50\nSouth,web,1,9.99\nNorth,store,5,4.20\nCentral,web,3,10.00\n"
          },
          expectedReturn: {
            North: { orders: 2, total_units: 7, total_revenue: 46.0 },
            South: { orders: 1, total_units: 1, total_revenue: 9.99 },
            Central: { orders: 1, total_units: 3, total_revenue: 30.0 }
          }
        }
      ],
      astConstraints: [],
      hints: [
        "Create <code>df[\"revenue\"] = df[\"units\"] * df[\"unit_price\"]</code> before grouping.",
        "Use <code>grouped = df.groupby(\"region\").agg(orders=(\"units\", \"count\"), total_units=(\"units\", \"sum\"), total_revenue=(\"revenue\", \"sum\"))</code> and iterate over <code>grouped.iterrows()</code>."
      ],
      solution: {
        code: "import pandas as pd\n\n\ndef summarize_orders(filename):\n    df = pd.read_csv(filename)\n    df[\"revenue\"] = df[\"units\"] * df[\"unit_price\"]\n    grouped = df.groupby(\"region\").agg(\n        orders=(\"units\", \"count\"),\n        total_units=(\"units\", \"sum\"),\n        total_revenue=(\"revenue\", \"sum\"),\n    )\n    result = {}\n    for region, row in grouped.iterrows():\n        result[str(region)] = {\n            \"orders\": int(row[\"orders\"]),\n            \"total_units\": int(row[\"total_units\"]),\n            \"total_revenue\": round(float(row[\"total_revenue\"]), 2),\n        }\n    return result",
        explain: [
          "Named aggregation computes all three metrics per region in a single grouped pass."
        ]
      },
      sampleFiles: {
        "orders.csv": "region,channel,units,unit_price\nEast,web,3,10.0\nWest,store,4,15.0\nEast,store,4,13.75\n"
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 2.5 */
  {
    id: "s3-2.5",
    chapterId: "track-data",
    number: "2.5",
    title: "Merging & Reshaping Tables (merge & pivot_table)",
    pin: "<code>pd.merge(left, right, on='id', how='left')</code> · <code>df.pivot_table(...)</code>",
    body: [
      {
        type: "p",
        html: "Real datasets are rarely stored in one giant CSV. To avoid repeating metadata on every row, databases split data across tables—for example, a trip log holding <code>station_id</code> and a separate lookup table mapping <code>station_id</code> to <code>district</code>."
      },
      {
        type: "p",
        html: "<strong><code>pd.merge(left, right, on=\"key\", how=...)</code></strong> joins two tables on a shared column. With <code>how=\"inner\"</code> (the default), only keys present in both tables survive. With <code>how=\"left\"</code>, every row in <code>left</code> is kept and unmatched keys receive <code>NaN</code> in the right-hand columns:"
      },
      {
        type: "code",
        code: "import pandas as pd\n\ntrips = pd.DataFrame({\"station_id\": [1, 2, 9], \"riders\": [100, 80, 30]})\nstations = pd.DataFrame({\"station_id\": [1, 2], \"district\": [\"Core\", \"Bay\"]})\nmerged = pd.merge(trips, stations, on=\"station_id\", how=\"left\")\nmerged[\"district\"] = merged[\"district\"].fillna(\"Unknown\")\nprint(merged)"
      },
      { type: "break" },
      {
        type: "p",
        html: "After joining, you often want a 2D cross-tabulation—one category down the rows and a second category across the columns. <strong><code>pivot_table()</code></strong> reshapes long rows into that grid and aggregates duplicates automatically:"
      },
      {
        type: "code",
        code: "import pandas as pd\n\ndf = pd.DataFrame({\n    \"district\": [\"Core\", \"Core\", \"Bay\"],\n    \"day_type\": [\"weekday\", \"weekend\", \"weekday\"],\n    \"riders\": [120, 70, 90],\n})\npiv = df.pivot_table(\n    index=\"district\",\n    columns=\"day_type\",\n    values=\"riders\",\n    aggfunc=\"sum\",\n    fill_value=0,\n)\nprint(piv)"
      },
      { type: "break" },
      {
        type: "predict",
        question: "How many rows do `inner` and `left` merges return here?",
        code: "import pandas as pd\n\nleft = pd.DataFrame({\"id\": [1, 2, 3], \"x\": [10, 20, 30]})\nright = pd.DataFrame({\"id\": [2, 3, 4], \"y\": [200, 300, 400]})\nprint(len(pd.merge(left, right, on=\"id\", how=\"inner\")), len(pd.merge(left, right, on=\"id\", how=\"left\")))",
        options: ["2 3", "3 3", "2 4", "4 3"],
        correctIndex: 0,
        explanation: "<code>inner</code> keeps only matching ids (2 and 3), while <code>left</code> keeps all 3 rows from <code>left</code> (with <code>NaN</code> for id 1)."
      }
    ],
    task: {
      title: "Station District Cross-Tabulation",
      prompt: "Left-join transit trips with a station directory, label unmatched stations as <code>\"Unknown\"</code>, and pivot total riders by district and day type.",
      specs: [
        "Define <code>merge_and_pivot(trips_file, stations_file)</code>.",
        "<code>trips_file</code> has columns <code>trip_id,station_id,day_type,riders</code>; <code>stations_file</code> has columns <code>station_id,district</code>.",
        "Perform a left join on <code>station_id</code>, filling any missing <code>district</code> with <code>\"Unknown\"</code>.",
        "Sum <code>riders</code> for every <code>(district, day_type)</code> pair (filling missing combinations with <code>0</code>) and return a nested Python dict <code>{district: {day_type: int}}</code>."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          kind: "contract",
          input: "merge_and_pivot(trips_file, stations_file)",
          output: "{<district: str>: {<day_type: str>: <total_riders: int>, ...}, ...}"
        }
      ],
      tests: [
        {
          label: "Left-joins, fills Unknown, and pivots sums with 0 fallback",
          call: "merge_and_pivot",
          args: ["trips.csv", "stations.csv"],
          files: {
            "trips.csv": "trip_id,station_id,day_type,riders\n1,10,weekday,100\n2,10,weekday,50\n3,10,weekend,60\n4,20,weekday,80\n5,99,weekend,25\n",
            "stations.csv": "station_id,district\n10,Core\n20,Bay\n"
          },
          expectedReturn: {
            Bay: { weekday: 80, weekend: 0 },
            Core: { weekday: 150, weekend: 60 },
            Unknown: { weekday: 0, weekend: 25 }
          }
        },
        {
          label: "Handles all-matched stations cleanly",
          call: "merge_and_pivot",
          args: ["t2.csv", "s2.csv"],
          files: {
            "t2.csv": "trip_id,station_id,day_type,riders\n1,1,weekday,40\n2,2,weekend,30\n",
            "s2.csv": "station_id,district\n1,North\n2,South\n"
          },
          expectedReturn: {
            North: { weekday: 40, weekend: 0 },
            South: { weekday: 0, weekend: 30 }
          }
        }
      ],
      astConstraints: [],
      hints: [
        "Join with <code>merged = pd.merge(trips, stations, on=\"station_id\", how=\"left\")</code> and call <code>merged[\"district\"] = merged[\"district\"].fillna(\"Unknown\")</code>.",
        "Build <code>piv = merged.pivot_table(index=\"district\", columns=\"day_type\", values=\"riders\", aggfunc=\"sum\", fill_value=0)</code>, then convert each row with <code>{col: int(row[col]) for col in piv.columns}</code>."
      ],
      solution: {
        code: "import pandas as pd\n\n\ndef merge_and_pivot(trips_file, stations_file):\n    trips = pd.read_csv(trips_file)\n    stations = pd.read_csv(stations_file)\n    merged = pd.merge(trips, stations, on=\"station_id\", how=\"left\")\n    merged[\"district\"] = merged[\"district\"].fillna(\"Unknown\")\n    piv = merged.pivot_table(\n        index=\"district\",\n        columns=\"day_type\",\n        values=\"riders\",\n        aggfunc=\"sum\",\n        fill_value=0,\n    )\n    return {\n        str(dist): {str(col): int(row[col]) for col in piv.columns}\n        for dist, row in piv.iterrows()\n    }",
        explain: [
          "Left-joining preserves ridership from newly opened stations that are missing from the lookup directory."
        ]
      },
      sampleFiles: {
        "trips.csv": "trip_id,station_id,day_type,riders\n1,10,weekday,100\n2,10,weekday,50\n3,10,weekend,60\n4,20,weekday,80\n5,99,weekend,25\n",
        "stations.csv": "station_id,district\n10,Core\n20,Bay\n"
      }
    },
    variant: null
  },

  /* ------------------------------------------------------------------ 2.6 */
  {
    id: "s3-2.6",
    chapterId: "track-data",
    number: "2.6",
    title: "Project: Urban Transit & Weather Investigation",
    isMiniProgram: true,
    pin: "Clean → <code>pd.merge</code> → <code>groupby</code> → 2-panel <code>plt.subplots(1, 2)</code>",
    body: [
      {
        type: "p",
        html: "Real data analysis chains cleaning, joining, grouping, and plotting into one reproducible script. In this capstone project, you investigate whether rainy weather reduces ridership across a synthetic city transit network."
      },
      {
        type: "p",
        html: "Two CSV files are preloaded in the sandbox: <code>transit_daily.csv</code> records daily riders per line (with a few corrupted missing or negative entries), and <code>weather_daily.csv</code> records daily temperature and rainfall in millimeters:"
      },
      {
        type: "table",
        headers: ["Stage", "Operation", "Why it matters"],
        rows: [
          ["1. Clean", "Drop missing or negative riders", "Prevents sensor dropouts from dragging down averages"],
          ["2. Merge", "Inner-join transit & weather on date", "Attaches rainfall and temperature to each transit record"],
          ["3. Group", "Compare rainy (>= 5 mm) vs dry days & total by line", "Quantifies weather impact and identifies the busiest line"],
          ["4. Plot", "Side-by-side 2-panel Matplotlib bar figure", "Communicates both comparisons visually at a glance"]
        ]
      },
      { type: "break" },
      {
        type: "p",
        html: "With <code>fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 3.8))</code>, Matplotlib creates two independent axes side by side. Calling <code>ax1.bar(...)</code> and <code>ax2.bar(...)</code> keeps both views legible in a single figure:"
      },
      {
        type: "code",
        code: "import matplotlib.pyplot as plt\n\nfig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8, 3.2))\nax1.bar([\"Dry\", \"Rainy\"], [1420, 1180], color=[\"#4a7c59\", \"#5c7fa3\"])\nax1.set_title(\"Mean Daily Riders\")\nax1.set_ylabel(\"Riders\")\n\nax2.bar([\"Blue\", \"Green\", \"Red\"], [5200, 4100, 6100], color=\"#b5651d\")\nax2.set_title(\"Total Riders by Line\")\nfig.tight_layout()"
      }
    ],
    task: {
      title: "Build the Transit & Weather Analysis Pipeline",
      prompt: "Clean <code>transit_daily.csv</code>, join it with <code>weather_daily.csv</code>, summarize weather and line metrics, and plot a 2-panel comparison figure.",
      specs: [
        "Define <code>analyze_transit(transit_file=\"transit_daily.csv\", weather_file=\"weather_daily.csv\")</code>.",
        "Drop rows in <code>transit_file</code> where <code>riders</code> is missing or strictly negative (<code>riders &lt; 0</code>).",
        "Inner-join the cleaned transit table with <code>weather_file</code> on <code>date</code>, and classify a day as rainy when <code>rain_mm &gt;= 5.0</code>.",
        "Return a dictionary with keys: <code>\"clean_rows\"</code> (int), <code>\"rainy_mean_riders\"</code> (float rounded to 1 decimal), <code>\"dry_mean_riders\"</code> (float rounded to 1 decimal), and <code>\"top_line\"</code> (str, the line with highest total riders).",
        "At top level, call <code>analyze_transit()</code> and render a 2-panel Matplotlib figure (<code>1</code> row, <code>2</code> columns) with bars and axis labels showing Dry vs Rainy mean riders on panel 1 and total riders per line on panel 2."
      ],
      starterCode: "",
      usesInput: false,
      defaultSampleInputs: [],
      examples: [
        {
          kind: "contract",
          input: "analyze_transit(transit_file, weather_file)",
          output: '{"clean_rows": int, "rainy_mean_riders": float, "dry_mean_riders": float, "top_line": str}\n(plus a 2-panel comparison figure in the Plot tab)'
        }
      ],
      tests: [
        {
          label: "Cleans, merges, summarizes, and draws a 2-panel Matplotlib chart",
          files: {
            "transit_daily.csv": "date,line,day_type,riders\n2026-04-01,Red,weekday,1500\n2026-04-01,Blue,weekday,1200\n2026-04-01,Green,weekday,1050\n2026-04-02,Red,weekday,1150\n2026-04-02,Blue,weekday,920\n2026-04-02,Green,weekday,870\n2026-04-03,Red,weekday,1620\n2026-04-03,Blue,weekday,1380\n2026-04-03,Green,weekday,1350\n2026-04-03,Red,weekday,-50\n2026-04-04,Red,weekend,1240\n2026-04-04,Blue,weekend,980\n2026-04-04,Green,weekend,960\n2026-04-04,Blue,weekend,\n",
            "weather_daily.csv": "date,temp_c,rain_mm\n2026-04-01,18.5,0.0\n2026-04-02,14.0,12.4\n2026-04-03,21.0,1.2\n2026-04-04,13.2,8.5\n"
          },
          testCode: "import matplotlib.pyplot as plt\nres = analyze_transit()\nfnums = plt.get_fignums()\naxes = plt.figure(fnums[-1]).axes if fnums else []\nhas_two_panels = len(axes) == 2\nhas_bars = all(len(ax.patches) >= 2 for ax in axes) if has_two_panels else False\nhas_labels = all(bool(ax.get_ylabel().strip() or ax.get_xlabel().strip()) for ax in axes) if has_two_panels else False\n_result = (res, has_two_panels, has_bars, has_labels)\nif not has_two_panels: _fail_reason = 'Create a 2-panel figure using plt.subplots(1, 2).'\nelif not has_bars: _fail_reason = 'Draw bar charts on both axes using ax1.bar(...) and ax2.bar(...).'",
          expectedReturnPy: "({'clean_rows': 12, 'rainy_mean_riders': 1020.0, 'dry_mean_riders': 1350.0, 'top_line': 'Red'}, True, True, True)"
        }
      ],
      astConstraints: [],
      hints: [
        "Filter with <code>transit = transit[transit[\"riders\"].notna() &amp; (transit[\"riders\"] &gt;= 0)].copy()</code>.",
        "After merging on <code>\"date\"</code>, add <code>df[\"is_rainy\"] = df[\"rain_mm\"] &gt;= 5.0</code> and use <code>df.groupby(\"line\")[\"riders\"].sum().idxmax()</code> for <code>top_line</code>.",
        "At top level, create <code>fig, (ax1, ax2) = plt.subplots(1, 2)</code> and draw labeled bar charts with <code>ax1.bar(...)</code> and <code>ax2.bar(...)</code>."
      ],
      solution: {
        code: "import pandas as pd\nimport matplotlib.pyplot as plt\n\n\ndef load_and_merge(transit_file, weather_file):\n    transit = pd.read_csv(transit_file)\n    transit = transit[transit[\"riders\"].notna() & (transit[\"riders\"] >= 0)].copy()\n    weather = pd.read_csv(weather_file)\n    df = pd.merge(transit, weather, on=\"date\", how=\"inner\")\n    df[\"is_rainy\"] = df[\"rain_mm\"] >= 5.0\n    return df\n\n\ndef analyze_transit(transit_file=\"transit_daily.csv\", weather_file=\"weather_daily.csv\"):\n    df = load_and_merge(transit_file, weather_file)\n    rainy_mean = float(df.loc[df[\"is_rainy\"], \"riders\"].mean())\n    dry_mean = float(df.loc[~df[\"is_rainy\"], \"riders\"].mean())\n    line_totals = df.groupby(\"line\")[\"riders\"].sum()\n    return {\n        \"clean_rows\": int(len(df)),\n        \"rainy_mean_riders\": round(rainy_mean, 1),\n        \"dry_mean_riders\": round(dry_mean, 1),\n        \"top_line\": str(line_totals.idxmax()),\n    }\n\n\ndf = load_and_merge(\"transit_daily.csv\", \"weather_daily.csv\")\nsummary = analyze_transit()\nprint(summary)\n\nline_totals = df.groupby(\"line\")[\"riders\"].sum().sort_values(ascending=False)\nfig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8.5, 3.6))\nax1.bar([\"Dry\", \"Rainy\"], [summary[\"dry_mean_riders\"], summary[\"rainy_mean_riders\"]], color=[\"#4a7c59\", \"#5c7fa3\"])\nax1.set_title(\"Mean Ridership: Dry vs Rainy\")\nax1.set_ylabel(\"Mean Daily Riders\")\nax1.grid(axis=\"y\", alpha=0.3)\n\nax2.bar(line_totals.index.tolist(), line_totals.values.tolist(), color=\"#b5651d\")\nax2.set_title(\"Total Riders by Line\")\nax2.set_ylabel(\"Total Riders\")\nax2.grid(axis=\"y\", alpha=0.3)\nfig.tight_layout()",
        explain: [
          "Splitting <code>load_and_merge</code> from <code>analyze_transit</code> lets both the summary metrics and the plotting code reuse the exact same cleaned table."
        ]
      },
      sampleFiles: {
        "transit_daily.csv": "date,line,day_type,riders\n2026-04-01,Red,weekday,1500\n2026-04-01,Blue,weekday,1200\n2026-04-01,Green,weekday,1050\n2026-04-02,Red,weekday,1150\n2026-04-02,Blue,weekday,920\n2026-04-02,Green,weekday,870\n2026-04-03,Red,weekday,1620\n2026-04-03,Blue,weekday,1380\n2026-04-03,Green,weekday,1350\n2026-04-03,Red,weekday,-50\n2026-04-04,Red,weekend,1240\n2026-04-04,Blue,weekend,980\n2026-04-04,Green,weekend,960\n2026-04-04,Blue,weekend,\n",
        "weather_daily.csv": "date,temp_c,rain_mm\n2026-04-01,18.5,0.0\n2026-04-02,14.0,12.4\n2026-04-03,21.0,1.2\n2026-04-04,13.2,8.5\n"
      },
      openExploration: {
        title: "Open Exploration — No Single Right Answer",
        intro: "Once the core tests pass, extend your script freely to ask deeper questions of the merged dataset:",
        prompts: [
          "Split the rainy-vs-dry comparison by <code>day_type</code> (<code>weekday</code> vs <code>weekend</code>) using a <code>pivot_table</code>. Is the rain drop larger on weekends when trips are optional?",
          "Test sensitivity to the threshold: change the rainy cutoff from <code>5.0 mm</code> to <code>2.0 mm</code> or <code>10.0 mm</code> and see how much the mean ridership gap shifts.",
          "Add a third panel scattering <code>temp_c</code> against <code>riders</code> colored by <code>line</code>, and compute the correlation with <code>df['temp_c'].corr(df['riders'])</code>."
        ]
      }
    },
    variant: null
  }
];
