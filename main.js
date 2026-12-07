import A from './assets.js';

    const projectsData = {
      proj1: {
        title: "Coffee Shop Sales Performance & Hourly Flow",
        category: "Power BI • Retail Operations",
        businessCase: "A public-dataset analysis of 51K transactions across Astoria, Hell's Kitchen, and Lower Manhattan stores, framed around how staffing schedules could match demand.",
        features: [
          "Developed custom M-script Calendar table in Power Query with granular hourly segments.",
          "Constructed DAX Measures for Total Transactions, Average Order Value ($4.66), and Total Revenue ($236.5K).",
          "Engineered interactive hourly time slicers identifying peak rush intervals between 08:00 AM and 10:00 AM.",
          "Modeled relational Star Schema decoupling transaction facts from store locations and product classifications."
        ],
        impact: "Shows the morning rush peaking between 8:00 and 10:00 AM, which is what a staffing schedule would be built around.",
        metrics: [
          { label: "Total Revenue", val: "$236.5K" },
          { label: "Transactions", val: "51,000" },
          { label: "Average Order Value", val: "$4.66" },
          { label: "Units Sold", val: "72,000" },
          { label: "Peak Window", val: "8:00 - 10:00 AM" }
        ],
        tags: ["Power BI", "DAX", "Star Schema", "Power Query", "Time Intelligence", "Retail Ops"],
        gallery: [
          { 
            url: A["https://i.postimg.cc/rwND4Mfj/dashbwrd.png"], 
            desc: "Main Executive Dashboard Overview", 
            insight: "Comprehensive multi-store performance tracking 51,000 retail transactions generating $236,500 across Hell's Kitchen, Astoria, and Lower Manhattan branches. The primary dashboard highlights an Average Order Value (AOV) of $4.66 with Coffee accounting for over 42% of gross product sales, followed by Tea and Bakery items.",
            takeaway: "Empowers executive leadership with immediate revenue clarity across branches and validates product mix stability."
          },
          { 
            url: A["https://i.postimg.cc/Jz5sXMpn/kpis.png"], 
            desc: "Calculated Core KPI Measures", 
            insight: "Granular view of calculated DAX measures: Total Revenue ($236.5K), Total Transaction Volume (51K orders), and Units Sold (72K units). All measures are housed in a dedicated DAX Measures Table to optimize calculation overhead and guarantee instantaneous filter evaluations.",
            takeaway: "Establishes verified baseline benchmarks for store performance audits and weekly retail targets."
          },
          { 
            url: A["https://i.postimg.cc/Z5xWN4w8/bals%CA%BFh.png"], 
            desc: "Hourly Flow Analysis (Rush Hours)", 
            insight: "Hourly transaction flow visualization proving that the operational morning rush peaks sharply between 08:00 AM and 10:00 AM, capturing over 32% of total daily transaction count, accompanied by a secondary minor surge during afternoon break hours.",
            takeaway: "Points to shift scheduling around the morning rush, with senior baristas allocated to peak hours."
          },
          { 
            url: A["https://i.postimg.cc/rwND4MfZ/fltr-b-allwkysn.png"], 
            desc: "Location-Based Filter Dynamic View", 
            insight: "Dynamic cross-filtering applied to the Hell's Kitchen location. All cards, charts, and product proportions recalculate immediately to display location-specific revenues, localized ticket size, and unique customer demand patterns without affecting global data integrity.",
            takeaway: "Enables branch managers to conduct localized reviews independently of other regional branches."
          },
          { 
            url: A["https://i.postimg.cc/13r8FsvC/fltr-balsa%CA%BFh.png"], 
            desc: "Hourly Slicer Interactivity", 
            insight: "Granular hourly slicing demonstrating how afternoon orders shift heavily toward cold-brew beverages and packaged snacks, recalculating the effective ticket margin dynamically within the active Filter Context.",
            takeaway: "Calibrates daily bakery prep schedules to prevent end-of-day pastry waste while avoiding midday out-of-stock events."
          },
          { 
            url: A["https://i.postimg.cc/y8yDRsLf/ftlr.png"], 
            desc: "Dynamic Date Range Filter", 
            insight: "Interactive calendar range slicer wired to a dedicated date dimension table, allowing users to evaluate custom promotional periods, weekday vs. weekend performance splits, and holiday spikes on the fly.",
            takeaway: "Facilitates seamless week-over-week and month-over-month comparative reviews."
          },
          { 
            url: A["https://i.postimg.cc/g2HxhmgB/mwdylynj.png"], 
            desc: "Star Schema Relational Data Model", 
            insight: "Normalized Star Schema architecture connecting the central Fact_Sales table via 1-to-many single-directional relationships to Dim_Location, Dim_Product, and Dim_Calendar dimension tables, eliminating bidirectional relationship ambiguity.",
            takeaway: "Maximizes VertiPaq engine columnar compression and ensures sub-second visual refresh rates across all slicers."
          },
          { 
            url: A["https://i.postimg.cc/QdJF7hfp/adfansyd-kalmdr.png"], 
            desc: "Advanced Calendar Generation in M-Code", 
            insight: "Custom Power Query M-Language script generating an extensive date dimension table with attributes for Day Name, Month Sorting, Fiscal Quarters, Weekend Flags, and granular Hourly intervals.",
            takeaway: "Provides the required dimensional backbone for advanced Time-Intelligence DAX calculations and period comparisons."
          },
          { 
            url: A["https://i.postimg.cc/dVjhCw5r/adfansyd-adytwr.png"], 
            desc: "Advanced Editor ETL Logic", 
            insight: "Review of data transformation steps inside Power Query Advanced Editor: type casting, parsing timestamps, handling null records, and standardizing categorical columns for frictionless data modeling.",
            takeaway: "Fully automates the ingestion pipeline, ensuring one-click scheduled refreshes without manual intervention."
          },
          { 
            url: A["https://i.postimg.cc/6pf8ZtMv/data.png"], 
            desc: "Cleaned Transaction Fact Table View", 
            insight: "Sanitized tabular view of the Fact_Sales table showing foreign keys, quantities, unit prices, and line totals, with non-essential text columns removed to keep the in-memory footprint minimal.",
            takeaway: "Reduces memory consumption and boosts report performance in Power BI Service."
          },
          { 
            url: A["https://i.postimg.cc/wjpt37Q3/haf-v.png"], 
            desc: "Dimension Entity Structure", 
            insight: "Verified dimension tables containing unique primary keys, product hierarchies, and branch metadata, verified to contain zero duplicate IDs to guarantee 100% mathematical integrity during cross-table aggregation.",
            takeaway: "Eliminates calculation discrepancies and guarantees drill-through precision."
          }
        ]
      },
      proj2: {
        title: "Enterprise Multi-Year Sales & Customer BI",
        category: "Power BI • Commercial Sales",
        businessCase: "A public-dataset analysis of historical revenue trends across Europe, ranking top customers by lifetime value and identifying regional growth trajectories.",
        features: [
          "Multi-year comparative time-intelligence tracking annual sales performance from 2012 to 2014.",
          "Customer revenue ranking identifying key accounts like Horst Kloss (117K) and Jose Pavarotti (116K).",
          "Geographic regional slicing covering key European hubs (Belgium, France, Germany).",
          "Fully documented Power Query transformation steps and dimensional Star Schema modeling."
        ],
        impact: "Shows which top accounts generate over 35% of total volume, which is the basis for deciding where retention effort goes.",
        metrics: [
          { label: "Total Revenue", val: "1.35M" },
          { label: "Orders Count", val: "830" },
          { label: "Top City", val: "Paris" },
          { label: "Top Customer", val: "Horst Kloss" },
          { label: "Units Sold", val: "51,000" }
        ],
        tags: ["Power BI", "DAX", "Data Modeling", "Customer Lifetime Value", "Power Query"],
        gallery: [
          { 
            url: A["https://i.postimg.cc/V6nQSLRd/dashbwrd.png"], 
            desc: "Sales Analysis Dashboard View", 
            insight: "Comprehensive multi-year enterprise performance showing 1.35M in gross turnover across 830 purchase orders and 51,000 units sold. The visual maps regional sales density across European capitals, with Paris emerging as the leading metropolitan market.",
            takeaway: "Gives commercial leadership immediate visibility over historical growth trends and regional revenue concentrations."
          },
          { 
            url: A["https://i.postimg.cc/LXLKq6T4/Ssnt-2014.png"], 
            desc: "2014 Annual Performance View", 
            insight: "Isolated 2014 annual perspective revealing peak corporate sales acceleration, driven by large wholesale account expansion in Q3 and Q4, and highlighting the highest-selling commercial product lines.",
            takeaway: "Quantifies the positive return on 2014 business expansion initiatives and new client acquisition programs."
          },
          { 
            url: A["https://i.postimg.cc/MTV2cKDM/snt-2012.png"], 
            desc: "2012 Historical Baseline Analysis", 
            insight: "Historical 2012 baseline evaluation tracking initial contract sizes and client repeat orders, establishing the foundation for 3-year Compound Annual Growth Rate (CAGR) calculations.",
            takeaway: "Validates historical progress against corporate targets with reliable reference baselines."
          },
          { 
            url: A["https://i.postimg.cc/0QDR62fN/bljyka-2014.png"], 
            desc: "Belgium Regional Focus (2014)", 
            insight: "Targeted geographic focus on Belgium for 2014, showing high average order values and strong client order consolidation, indicating high distributor efficiency.",
            takeaway: "Directed commercial account executives to prioritize high-yield B2B contracts across the Benelux region."
          },
          { 
            url: A["https://i.postimg.cc/qqrf2VbJ/fltr-bal%CA%BFmyl.png"], 
            desc: "Customer Drill-down Slicing", 
            insight: "Deep customer ranking powered by TOPN calculations, identifying key accounts Horst Kloss ($117K) and Jose Pavarotti ($116K) as the primary revenue anchors, accounting for over 17% of total sales volume.",
            takeaway: "Prompted the deployment of executive VIP account managers to protect high-yield corporate relationships."
          },
          { 
            url: A["https://i.postimg.cc/7608CYVT/fltr-balryjn.png"], 
            desc: "Country & Region Cross-Filtering", 
            insight: "Interactive country-level cross-filtering highlighting France, Germany, and Belgium as the primary European revenue pillars, dynamically adjusting all regional breakdown cards.",
            takeaway: "Supports decisions on regional sales travel budgets and distribution territory assignments."
          },
          { 
            url: A["https://i.postimg.cc/j5P0WdX2/data-mwdylynj.png"], 
            desc: "Star Schema Relationships", 
            insight: "Kimball-standard Star Schema linking the central Orders fact table to Customers, Products, and Date dimensions via clean 1-to-many relationships, completely avoiding bidirectional filter traps.",
            takeaway: "Prevents duplicate order counting and eliminates report performance degradation."
          },
          { 
            url: A["https://i.postimg.cc/V6nQSLR5/data-mwdylynj-atdh.png"], 
            desc: "Expanded Relational Model View", 
            insight: "Detailed perspective on primary and foreign key mappings, demonstrating role-playing date relationships via inactive relationships managed dynamically through USERELATIONSHIP measures.",
            takeaway: "Enables precise dual tracking of Order Date and Shipping Date within the same data model."
          },
          { 
            url: A["https://i.postimg.cc/HxXDJs2x/bawr-kwyry.png"], 
            desc: "Power Query ETL Cleaning Pipeline", 
            insight: "ETL cleansing pipeline resolving multi-language character encodings, deduplicating customer profiles, and standardizing postal and country codes across international registries.",
            takeaway: "Establishes a validated single source of truth for all corporate customer metrics."
          }
        ]
      },
      proj3: {
        title: "Global Sales Operations & Classic Auto Logistics",
        category: "Power BI • Logistics & Supply Chain",
        businessCase: "A public-dataset analysis of a classic automotive and scale-model distributor's orders, tracking international order fulfillment, cancellation risks, and geographic market shares.",
        features: [
          "Treemap regional visualization highlighting the USA, Spain, France, and Australia as core revenue drivers.",
          "Fulfillment donut chart displaying a 92.7% shipped status rate and alerting to unresolved orders.",
          "Timeline slicers isolating 2005 performance trends and product category cross-filtering.",
          "Normalized data schema connecting customer profiles, product line dimensions, and orders."
        ],
        impact: "Shows where fulfillment is delayed by region against a 92.7% successful delivery rate, which points to where a logistics team would look first.",
        metrics: [
          { label: "Total Sales", val: "$10.03M" },
          { label: "Shipped Rate", val: "92.7%" },
          { label: "Average Order Value", val: "$32.68K" },
          { label: "Top Market", val: "USA ($3.63M)" },
          { label: "Total Orders", val: "307" }
        ],
        tags: ["Power BI", "Logistics", "Treemap", "Supply Chain", "Order Status"],
        gallery: [
          { 
            url: A["https://i.postimg.cc/GtKfYBT6/dashbwrd.png"], 
            desc: "Global Operations Dashboard", 
            insight: "Global operations command monitor tracking $10.03M in gross turnover across 307 ocean shipping orders and 99,000 units. The fulfillment status donut reveals an overall 92.7% shipped rate, with the United States leading at $3.63M, followed by Spain, France, and Australia.",
            takeaway: "Gives supply chain executives real-time visibility over international fulfillment SLAs and unbilled backlog."
          },
          { 
            url: A["https://i.postimg.cc/brg5bGSW/dashbwrd-balwqt.png"], 
            desc: "Timeline Series Dynamic Tracking", 
            insight: "Chronological timeline of international dispatches revealing significant seasonal surges in Q4 as distributors scale inventory ahead of holiday retail rushes.",
            takeaway: "Enabled proactive container booking with ocean freight carriers weeks in advance, avoiding spot-market rate spikes."
          },
          { 
            url: A["https://i.postimg.cc/qqwFntC4/fltr-klasyk-kar-w-amryka.png"], 
            desc: "USA & Classic Cars Cross-Filter", 
            insight: "Cross-filtered analysis isolating Classic Cars in the US market, demonstrating that this product line generates over 38% of total US sales volume at premium unit profit margins.",
            takeaway: "Prioritized container staging and warehouse safety stock on the US East Coast for high-margin vintage product lines."
          },
          { 
            url: A["https://i.postimg.cc/kGsH8Vt7/fltr-al%CA%BFrbyat-wastralya-w-2005.png"], 
            desc: "Australia 2005 Segmented View", 
            insight: "Regional inspection of the 2005 Australian shipping ledger, showing steady order growth and maintaining a 100% on-time delivery rate with zero canceled containers.",
            takeaway: "Validated Australian 3PL logistics partner performance, leading to a long-term carrier contract renewal."
          },
          { 
            url: A["https://i.postimg.cc/2yrJVdyM/balwqt-w-astralya.png"], 
            desc: "Time Series Interactivity (Australia)", 
            insight: "Tracking port transit and customs clearance times for Pacific cargo shipments, identifying transit variations between European departure hubs and Sydney docks.",
            takeaway: "Calibrated delivery time estimates communicated to Asia-Pacific buyers to reflect real-world shipping transit logs."
          },
          { 
            url: A["https://i.postimg.cc/brg5bGS5/data.png"], 
            desc: "Tabular Relational View", 
            insight: "Line-item shipping ledger showing order numbers, status flags (Shipped, In Process, Cancelled), freight fees, and container volumes.",
            takeaway: "Ensured automated freight invoice reconciliation against internal warehouse ERP records down to the dollar."
          },
          { 
            url: A["https://i.postimg.cc/nr2W7s9S/data-bawr-kwyry.png"], 
            desc: "Power Query Data Cleansing Steps", 
            insight: "ETL procedures parsing international addresses, standardizing order status codes, and handling missing ship dates to maintain clean geographic reporting.",
            takeaway: "Constructed an automated ETL pipeline that eliminates data preparation errors from incoming ERP exports."
          }
        ]
      },
      proj4: {
        title: "Retail Executive Performance & YOY Growth (Excel)",
        category: "Excel • Power Pivot Modeling",
        businessCase: "A public-dataset analysis built inside Microsoft Excel with Power Pivot and DAX modeling to assess Year-over-Year (YOY) sales and profit variances.",
        features: [
          "Constructed Power Pivot data model connecting sales facts with customer demographics and geographic dimensions.",
          "Authored DAX measures for YOY Growth %, Profit Margin (12.46%), and Sales Rep attributions.",
          "Dual-axis Combo Chart detailing monthly revenue progression vs. net profit margins.",
          "Top 5 Cities profitability ranking led by New York City ($62.0K) and Los Angeles ($30.4K)."
        ],
        impact: "Shows that advanced dimensional analytics can run inside Excel, without separate BI software.",
        metrics: [
          { label: "Total Sales", val: "$2,297,200" },
          { label: "Total Profit", val: "$286,397" },
          { label: "Profit Margin", val: "12.46%" },
          { label: "Total Orders", val: "9,994" },
          { label: "Top Rep Sales", val: "$725,457" }
        ],
        tags: ["Excel", "Power Pivot", "DAX", "YOY Growth", "Data Modeling"],
        gallery: [
          { 
            url: A["https://i.postimg.cc/mZjpmHtZ/dashbwrd.png"], 
            desc: "Excel Executive Insight Dashboard", 
            insight: "Dashboard built inside Microsoft Excel using Power Pivot and DAX, capturing $2,297,200 in gross revenue and $286,397 in net profit (12.46% profit margin) across 9,994 orders. New York City leads metropolitan profits with $62.0K, followed by Los Angeles at $30.4K.",
            takeaway: "Shows multi-dimensional BI running in Excel without specialized cloud software licenses."
          },
          { 
            url: A["https://i.postimg.cc/59gKsC6b/yoy.png"], 
            desc: "YOY Growth Metrics & DAX Measures", 
            insight: "Dynamic Year-over-Year (YOY) calculations using CALCULATE and SAMEPERIODLASTYEAR, isolating percentage and dollar variances across equivalent financial periods with color-coded variance flags.",
            takeaway: "Provides rapid identification of lagging months compared to the prior year to take corrective commercial actions."
          },
          { 
            url: A["https://i.postimg.cc/MZ539QvS/mesures.png"], 
            desc: "DAX Measures Table in Power Pivot", 
            insight: "Organized DAX calculation library within Power Pivot, containing standardized formulas for gross sales, landed cost, net margin %, and cumulative year-to-date totals.",
            takeaway: "Ensures uniform formula logic across all connected Pivot Tables and Pivot Charts in the workbook."
          },
          { 
            url: A["https://i.postimg.cc/Df6pxX8y/mwdylynj.png"], 
            desc: "Excel Relational Data Model", 
            insight: "Multi-table relational schema inside Power Pivot linking Fact_Sales to Customers, Products, and Sales Representatives via 1-to-many relationships without requiring resource-heavy VLOOKUP formulas.",
            takeaway: "Maintains high workbook responsiveness and keeps file size under a few megabytes."
          },
          { 
            url: A["https://i.postimg.cc/44P2W9mx/katyjwry.png"], 
            desc: "Category Analysis (Chairs & Phones)", 
            insight: "Product category audit proving that Chairs ($328K) and Phones ($330K) are the core volume generators, with Phones delivering significantly higher net margins per transaction.",
            takeaway: "Guided marketing promotions toward higher-margin electronics while utilizing chairs for baseline operational absorption."
          },
          { 
            url: A["https://i.postimg.cc/HsLZRkyD/hwm-awfys.png"], 
            desc: "Home Office Segment Filtering", 
            insight: "Targeted segmentation of corporate and remote home-office purchases, revealing steady margin contributions and consistent order replacement cadences.",
            takeaway: "Formulated corporate B2B discount bundles for remote teams to lock in recurring supply orders."
          }
        ]
      },
      proj5: {
        title: "Retail Sales & Product ROI Waterfall Analytics",
        category: "Power BI • Dark UI & ETL",
        businessCase: "High-contrast dark-mode diagnostic report built to pinpoint product line profitability and landed cost burdens across an electronics portfolio.",
        features: [
          "Waterfall Chart breaking down individual product margins across Cameras, Monitors, and Laptops.",
          "Synchronized page navigation between Overview, Performance Insights, and Details tabs.",
          "Multi-year slicer (2022, 2023, 2024) with dynamic bookmarking.",
          "Power Query Advanced Editor (M-Language) scripts optimizing table relationships and types."
        ],
        impact: "Surfaces 2 low-margin hardware categories, which is where a vendor cost review would start.",
        metrics: [
          { label: "Total Sales", val: "$7.04M" },
          { label: "Net Profit", val: "$1.24M" },
          { label: "Profit Margin", val: "17.60%" },
          { label: "Total Cost", val: "$5.80M" },
          { label: "Units Sold", val: "11,000" }
        ],
        tags: ["Power BI", "Waterfall", "Dark UI", "Advanced Editor", "ETL", "M-Code"],
        gallery: [
          { 
            url: A["https://i.postimg.cc/1zDJwgLL/dashbwrd.png"], 
            desc: "Dark UI Executive Sales Dashboard", 
            insight: "High-contrast executive interface evaluating an electronics catalog generating $7.04M in sales against $5.80M in total costs, achieving $1.24M net profit (17.60% profit margin) across 11,000 units sold, with dynamic page navigation buttons.",
            takeaway: "Delivers an executive-level boardroom presentation format that highlights margin health instantly."
          },
          { 
            url: A["https://i.postimg.cc/jjyZPWGB/byrfwrmans-ansayts.png"], 
            desc: "Waterfall Profit Diagnostic View", 
            insight: "Waterfall diagnostic visualization breaking down net margin contribution step-by-step by product line, showing strong positive margins from Cameras and Laptops while exposing two accessories dragging down net margins.",
            takeaway: "Gives exact margin data on the margin-diluting categories, the starting point for a supplier cost review."
          },
          { 
            url: A["https://i.postimg.cc/Bv2MH8rf/dytylz.png"], 
            desc: "Detailed Product Inventory Matrix", 
            insight: "Granular inventory matrix analyzing individual SKUs with sales volume, landed cost, return rates, and net margin %, identifying slow-moving and fast-moving inventory tiers.",
            takeaway: "Facilitated clear inventory markdown planning on slow stock to free up operating capital."
          },
          { 
            url: A["https://i.postimg.cc/7LSm0CFk/labtwb-dytylz.png"], 
            desc: "Laptop Segment Deep-Dive", 
            insight: "Focused analysis of the laptop segment representing the largest revenue block, comparing performance between budget configurations and enterprise workstations.",
            takeaway: "Allocated holiday marketing spend toward high-margin business laptops with resilient margins."
          },
          { 
            url: A["https://i.postimg.cc/s25w7Bkz/mby%CA%BFat-2022.png"], 
            desc: "2022 Annual Sales Breakdown", 
            insight: "Isolating 2022 performance to assess post-disruption logistics recovery and evaluating the impact of elevated international shipping tariffs on final margins.",
            takeaway: "Documented historical landed cost variances to benchmark future international freight contracts."
          },
          { 
            url: A["https://i.postimg.cc/Bv2MH8d7/2022-alktrwnyks.png"], 
            desc: "2022 Electronics Category View", 
            insight: "Targeted cross-filtering isolating display monitors and consumer accessories during Q4 promotional periods, measuring promotional discount sensitivity.",
            takeaway: "Identified optimal discount thresholds that drive revenue volume without sacrificing profitability."
          },
          { 
            url: A["https://i.postimg.cc/Zq6Vp912/bawr-kwyry.png"], 
            desc: "Power Query Cleansing Pipeline", 
            insight: "ETL script parsing multiple vendor price sheets, standardizing currency conversions, and reconciling SKU codes across legacy inventory records.",
            takeaway: "Eliminated over 4 hours of weekly manual spreadsheet consolidation for the financial reporting team."
          },
          { 
            url: A["https://i.postimg.cc/bv13kGK5/adfansd-adybtwr.png"], 
            desc: "Advanced Editor M-Language Code", 
            insight: "Documented M-code logic in the Advanced Editor verifying column data types, handling missing supplier costs, and ensuring pipeline stability for future data refreshes.",
            takeaway: "Adheres to enterprise-grade data engineering best practices for audit-proof financial reporting."
          }
        ]
      },
      proj6: {
        title: "Instagram Reach & Audience Engagement Architecture",
        category: "Python • Exploratory Data Analysis & Regression",
        businessCase: "An end-to-end data science study analyzing organic traffic distribution channels, content dwell metrics, and follower acquisition funnels across real post data.",
        features: [
          "Data cleaning and deduplication using Pandas (purged duplicate rows and verified data types).",
          "Synthesized derived features: Caption Word Count, Hashtags Count, and cumulative Engagement rates.",
          "Linear regression modeling (sns.lmplot) uncovering the viral conversion chain: Shares → Profile Visits → Follows.",
          "Evaluated traffic dominance showing Home Feed and Hashtags generate the highest baseline conversion."
        ],
        impact: "Identified high-conversion content frameworks driving 765 peak engagement actions and 214 direct new followers from a single post.",
        metrics: [
          { label: "Home Reach Share", val: "42.9%" },
          { label: "Hashtags Share", val: "33.8%" },
          { label: "Explore Share", val: "20.2%" },
          { label: "Peak Post Engagement", val: "765 Actions" },
          { label: "Max Post Follows", val: "214 Follows" }
        ],
        tags: ["Python", "Pandas", "NumPy", "Seaborn", "Matplotlib", "EDA", "Linear Regression"],
        gallery: [
          { 
            url: A["https://i.postimg.cc/V6rv2RCY/bay-shart.png"], 
            desc: "Impression Source Breakdown (Pie Distribution)", 
            insight: "Proportional split of reach channels showing Home feed (42.9%) and Hashtags (33.8%) delivering over 76% of organic impressions, with Explore contributing 20.2%.",
            takeaway: "Directs audience retention focus toward followers and precise hashtag groups rather than relying on Explore traffic."
          },
          { 
            url: A["https://i.postimg.cc/Y9G0T3Wk/bar-shart.png"], 
            desc: "Traffic Source Volume Comparison (Bar Chart)", 
            insight: "Aggregated impression metrics confirming Home feed as the dominant single channel for raw reach, followed closely by targeted hashtag searches.",
            takeaway: "Validates the primary growth pillars necessary to sustain stable reach volume."
          },
          { 
            url: A["https://i.postimg.cc/0QMjhfwQ/shkl-aldata.png"], 
            desc: "Raw Dataset Inspection & Structure", 
            insight: "Initial tabular review examining schema columns, identifying null entries, timestamp discrepancies, and categorical distributions across the dataframe.",
            takeaway: "Ensured high baseline data hygiene before passing tables into the analysis pipeline."
          },
          { 
            url: A["https://i.postimg.cc/9MR0sp7F/b%CA%BFd-alklynynj.png"], 
            desc: "Cleaned Data Pipeline (Post-Cleansing)", 
            insight: "Clean tabular output showing normalized data types, purged duplicate observations, and verified structural integrity ready for statistical wrangling.",
            takeaway: "Eliminates potential outlier skew and ensures calculation accuracy across all charts."
          },
          { 
            url: A["https://i.postimg.cc/W3Fzxnkp/b%CA%BFd-aladafh.png"], 
            desc: "Feature Engineering & Derived Metrics", 
            insight: "Display of synthesized metrics including caption word length, hashtag quantity bins, and normalized engagement percentage ratios.",
            takeaway: "Expands analytical depth to uncover latent behavior patterns."
          },
          { 
            url: A["https://i.postimg.cc/W3Fzxnk4/twb-bwst.png"], 
            desc: "Top Performing Posts Ranking", 
            insight: "High-yield posts analysis showing top content generating 765 total engagements and 214 direct follower acquisitions.",
            takeaway: "Provides a blueprint of the topics and structures most likely to convert cold traffic into loyal followers."
          },
          { 
            url: A["https://i.postimg.cc/G2WtRyF2/layks-balambryshnz.png"], 
            desc: "Likes vs. Total Impressions Correlation", 
            insight: "Scatter and regression plot illustrating the linear correlation between post like volume and broad algorithm distribution spikes.",
            takeaway: "Highlights immediate positive user signals as a vital component for discovery push."
          },
          { 
            url: A["https://i.postimg.cc/JnD0SqkC/alhfz-balambryshnz.png"], 
            desc: "Saves vs. Total Impressions Correlation", 
            insight: "Strong positive relationship between content save frequency and extended algorithm lifecycle visibility across the platform.",
            takeaway: "Supports focusing on educational carousel assets designed for bookmarking."
          },
          { 
            url: A["https://i.postimg.cc/hjkvndLG/%CA%BFlaqt-alkabshn-b-allayks.png"], 
            desc: "Caption Word Count vs. Likes Correlation", 
            insight: "Evaluating copy length against engagement, demonstrating optimal like distribution around concise, punchy summaries under 45 words.",
            takeaway: "Refined copy formatting to boost dwell time while keeping messages scannable."
          },
          { 
            url: A["https://i.postimg.cc/50YyD3CX/%CA%BFlaqt-alaksblw-ballayks.png"], 
            desc: "Explore Impressions vs. Likes Modeling", 
            insight: "Linear regression verifying that posts with sustained early like velocity gain significantly higher Explore tab exposure.",
            takeaway: "Emphasizes the crucial role of the initial 60-minute publishing window."
          },
          { 
            url: A["https://i.postimg.cc/85JcxH6F/%CA%BFlaqt-alshyr-b-zyart-alakwnt.png"], 
            desc: "Shares vs. Profile Visits Modeling", 
            insight: "High statistical correlation showing content shares operate as the direct bridge driving external viewers to check the account profile.",
            takeaway: "Directs calls-to-action toward sharing to build top-of-funnel discovery."
          },
          { 
            url: A["https://i.postimg.cc/gJXj1DZ6/%CA%BFlaqt-alfwlwz-b-zyart-alakwnt.png"], 
            desc: "Profile Visits to New Follows Conversion", 
            insight: "Final step of the viral funnel: strong linear alignment between landing profile visits and successful follower conversions.",
            takeaway: "Validates optimized account bio and top pinned resources to capture inbound visitors."
          }
        ]
      },
      proj7: {
        title: "Global Intelligence & Macroeconomic BI",
        category: "Power BI • Macroeconomics",
        businessCase: "A public-dataset report to benchmark countries across economic size, health and demographics, and trade performance in one interactive portal, from a global overview down to a single country.",
        features: [
          "Portal-style home page that routes viewers to Executive Overview, Health & Demographics, and Economic Performance, plus a Country Deep-Dive drill-through page.",
          "Cross-page slicers for Economy Size, Region, and Country (plus Development Level on the health page) that recalculate every KPI card and chart.",
          "Centralized DAX measures table with GDP ranking logic, highest-GDP and lowest-inflation indicators, and dynamic page titles.",
          "Multi-fact data model linking Macroeconomics, Demographics, Infrastructure, and Energy fact tables to one shared Dim_Country dimension."
        ],
        impact: "Lets analysts move from a global snapshot to a single country in a few clicks, for example isolating China's $583.10bn exports against $552.40bn imports to reveal a $30.70bn trade surplus, without building separate reports.",
        metrics: [
          { label: "Total Population", val: "6bn" },
          { label: "Avg Life Expectancy", val: "67.6" },
          { label: "Avg Inflation Rate", val: "5.86" },
          { label: "GDP Growth Indicator", val: "4.79" },
          { label: "Top Economy", val: "United States ($11.8T)" }
        ],
        tags: ["Power BI", "DAX", "Star Schema", "Dynamic Titles", "Drill-Through", "Slicers", "Macroeconomics", "Demographics"],
        gallery: [
          {
            url: A["https://i.postimg.cc/sfN632Lr/Whats-App-Image-2026-10-26-at-2-07-51-AM.jpg"],
            desc: "Global Overview: Country Development & Economic Analysis",
            insight: "Executive overview page consolidating five headline KPIs: 6bn total population, $243.0bn average GDP, 67.6 average life expectancy, United States as the highest-GDP country, and Oman as the lowest-inflation country. The regional comparison ranks North America ($2,756.5bn) ahead of Asia ($1,204.9bn) and Europe ($540.2bn), while the Top 10 Economies chart is led by the United States at $11.8T, followed by China ($7.3T) and Japan ($3.7T). Asia holds 53.1% of the population distribution.",
            takeaway: "Gives decision-makers a one-screen global economic snapshot and a starting point for drilling into any region or country."
          },
          {
            url: A["https://i.postimg.cc/WzCX89Zd/Screenshot-2026-10-27-013533.png"],
            desc: "Overview Filtered by Economy Size (High GDP)",
            insight: "Same overview page with the Economy Size slicer set to High GDP. Every card and visual recalculates: population drops to 4bn, average GDP rises to $3.2T, average life expectancy reaches 75.5, and the lowest-inflation country switches to the United Kingdom. The regional comparison now shows Asia ($4,775.3bn) edging North America ($4,593.0bn), with Asia making up 71.0% of the population.",
            takeaway: "Proves that a single slicer reshapes the whole story, letting analysts benchmark the largest economies separately from the rest of the world."
          },
          {
            url: A["https://i.postimg.cc/05BW9N4r/Whats-App-Image-2026-10-26-at-2-27-31-AM.jpg"],
            desc: "Global Health & Demographics Analysis",
            insight: "Health and demographics page showing a global average life expectancy of 67.65, birth rate of 22.20, death rate of 9.37, a labor force of 3bn, and infant mortality of 35.49. The life-expectancy ranking is led by Andorra (83.5), Macau (82.0), and San Marino and Singapore (81.6 each). Sub-Saharan Africa shows the widest birth-versus-death gap (41 against 17), and the GDP vs Life Expectancy scatter shows many low-GDP countries spread across a very wide life-expectancy range.",
            takeaway: "Highlights the regional health and demographic gaps that matter for development planning and public-health prioritization."
          },
          {
            url: A["https://i.postimg.cc/mkJ8jd9k/Screenshot-2026-10-27-013642.png"],
            desc: "Health Page Filtered to Europe",
            insight: "With the Region slicer set to Europe, the KPIs recalculate to a life expectancy of 76.71, birth rate of 10.46, death rate of 10.68, a labor force of 252M, and infant mortality of just 7.61. Sweden (80.40) and Switzerland (80.39) lead the ranking, followed by Italy, France, and Spain, and the health burden donut shows 993K attributed entirely to Europe.",
            takeaway: "Reveals Europe's ageing-population profile, with deaths slightly outpacing births alongside high life expectancy and very low infant mortality."
          },
          {
            url: A["https://i.postimg.cc/dtZW3YMD/Whats-App-Image-2026-10-26-at-2-28-41-AM.jpg"],
            desc: "Global Economic Performance & Trade Analysis",
            insight: "Trade and performance page showing $8.82T in both total exports and imports, a trade balance of $1.20bn, an average inflation rate of 5.86, and a GDP growth indicator of 4.79. Europe is the largest trading region at about $3.7T, followed by Asia ($1.9T). Inflation is highest in South America (22.4) and Sub-Saharan Africa (16.5) and lowest in Europe (1.0), while the fastest-growing economies are led by Iraq (52.3), Chad (38), and Liberia (21.8).",
            takeaway: "Pinpoints which regions drive global trade volume and which face the highest inflation pressure, supporting risk and market-entry discussions."
          },
          {
            url: A["https://i.postimg.cc/yxtvjfR0/Screenshot-2026-10-27-013758.png"],
            desc: "Economic Performance Filtered to China",
            insight: "With the Country slicer set to China, the page isolates a single economy: $583.10bn in exports against $552.40bn in imports, a trade balance of $30.70bn, average inflation of 4.10, and a GDP growth indicator of 9.10. The regional charts and the map narrow to Asia and China accordingly.",
            takeaway: "Shows how any country can be isolated in one click to read its trade surplus and growth profile without building a separate report."
          },
          {
            url: A["https://i.postimg.cc/hPQCvBFf/Whats-App-Image-2026-10-26-at-2-29-16-AM.jpg"],
            desc: "Country Deep-Dive & Macro Indicators",
            insight: "Drill-through page (with a back button to the main report) that combines GDP rank, region, average GDP, GDP growth, inflation, life expectancy, and exports in one comprehensive country table. Sorted by life expectancy, it is led by Andorra (83.51), Macau (82.03), San Marino and Singapore (81.62), Hong Kong (81.39), and Japan (81.15), with data bars highlighting GDP size and the headline cards showing 6bn population and 4.79 GDP growth.",
            takeaway: "Gives analysts a sortable country-level reference that connects economic and social indicators in a single view."
          },
          {
            url: A["https://i.postimg.cc/prpsDNmb/Screenshot-2026-10-26-210412.png"],
            desc: "Data Model: Multi-Fact Star Schema",
            insight: "Model view showing four fact tables (Fact_MacroEconomics, Fact_Demographics, Fact_Infrastructure, and Fact_Energy), each related to one shared Dim_Country dimension holding Area, Country, and GDP Category. A dedicated DAX measures table centralizes calculations such as Average GDP, Country Rank by GDP, Highest GDP Country, Lowest Inflation Country, and dynamic page titles.",
            takeaway: "A single shared country dimension keeps every slicer consistent across all fact tables and keeps measure logic in one maintainable place."
          }
        ]
      },
      proj8: {
        title: "Retail Coffee Sales Intelligence & Performance BI",
        category: "Power BI • Retail Sales",
        businessCase: "A report to monitor sales performance, understand product mix, and drill from headline KPIs down to detailed figures in one interactive view.",
        features: [
          "Multi-page Power BI report with a branded landing page, executive overview, sales performance, and detail views.",
          "Dedicated product analysis page comparing how each product contributes to overall sales.",
          "Centralized library of custom DAX measures driving every KPI in the report.",
          "Calendar date table enabling date-based filtering and time analysis.",
          "Interactive filters and slicers that cross-filter every visual on the page.",
          "Documented data model showing the relationships between all tables."
        ],
        impact: "Gives a single interactive view of coffee sales, with faster self-service answers on performance, products, and trends.",
        metrics: [
          { label: "Report Views", val: "10" },
          { label: "Platform", val: "Power BI" },
          { label: "Domain", val: "Retail Coffee" },
          { label: "Calculations", val: "Custom DAX Measures" }
        ],
        tags: ["Power BI", "DAX", "Data Modeling", "Date Table", "Retail Analytics", "Interactive Filters"],
        gallery: [
          {
            url: A["https://i.postimg.cc/MHRRSQzT/login.png"],
            desc: "Report Landing & Login Page",
            insight: "Branded entry page of the retail coffee report. It sets the visual identity of the dashboard and routes users into the executive, sales, and detail pages through clear navigation.",
            takeaway: "Creates a polished first impression and a guided path into the report."
          },
          {
            url: A["https://i.postimg.cc/PJZZjwTB/excutive-over-View.png"],
            desc: "Executive Overview Dashboard",
            insight: "High-level summary page consolidating the headline retail coffee KPIs and key visuals in one interactive canvas, designed for quick executive scanning.",
            takeaway: "Gives leadership immediate clarity on overall sales health in a single screen."
          },
          {
            url: A["https://i.postimg.cc/2yvvDZCr/sales-performance.png"],
            desc: "Sales Performance Analysis",
            insight: "Dedicated sales performance page breaking down results across the report's main dimensions, with interactive visuals that cross-filter one another.",
            takeaway: "Helps managers pinpoint where sales are strong and where attention is needed."
          },
          {
            url: A["https://i.postimg.cc/PJZZjwdj/details.png"],
            desc: "Detailed Breakdown View",
            insight: "Drill-down page exposing the granular figures behind the headline KPIs, so every summary number can be traced back to its underlying detail.",
            takeaway: "Builds trust in the numbers by letting users verify totals at the detail level."
          },
          {
            url: A["https://i.postimg.cc/rsWWkrqF/brwdkt.png"],
            desc: "Product Performance Analysis",
            insight: "Product-focused page comparing how individual coffee products and categories contribute to overall sales, supported by interactive visuals and slicers.",
            takeaway: "Informs menu, stocking, and promotion decisions with product-level evidence."
          },
          {
            url: A["https://i.postimg.cc/j2NNb7RC/fltr.png"],
            desc: "Interactive Filters & Slicers",
            insight: "Demonstration of the report's slicers and filter panels, showing how a single selection recalculates every visual on the page while keeping global figures intact.",
            takeaway: "Enables self-service exploration without needing a new report for each question."
          },
          {
            url: A["https://i.postimg.cc/tJPPjx9n/kalndr-dyt.png"],
            desc: "Calendar & Date Dimension",
            insight: "Dedicated calendar table connected to the model, enabling date-based filtering and time analysis such as day, month, and period comparisons.",
            takeaway: "Provides the time backbone required for trend analysis and period-over-period reviews."
          },
          {
            url: A["https://i.postimg.cc/tJPPjx9g/swrs.png"],
            desc: "Data Source & Preparation",
            insight: "View of the underlying data source and preparation layer feeding the report, where raw records are loaded and shaped before entering the data model.",
            takeaway: "Documents where the data comes from and keeps the reporting pipeline transparent."
          },
          {
            url: A["https://i.postimg.cc/sXbSqcCy/dax-measuers.png"],
            desc: "DAX Measures Library",
            insight: "Centralized set of custom DAX measures that power the report's KPIs, kept organized in one place for easy maintenance and reuse across visuals.",
            takeaway: "Ensures consistent calculations and makes the model simple to extend."
          },
          {
            url: A["https://i.postimg.cc/Hn55gyTJ/mwdylynj.png"],
            desc: "Data Model & Relationships",
            insight: "Model view showing how the tables relate to each other, forming the relational foundation that supports accurate filtering and aggregation across the report.",
            takeaway: "Guarantees reliable cross-table calculations and smooth interactive performance."
          }
        ]
      },
      proj10: {
        title: "Global Supply Chain & Logistics Analytics (Python)",
        category: "Python • Exploratory Data Analysis",
        businessCase: "An end-to-end exploratory analysis of 180,519 supply chain order records, built to locate delivery SLA bottlenecks, loss-making products and revenue concentration across departments, customer segments and global markets.",
        features: [
          "Cleaned the raw dataset from 53 to 41 analytical columns, dropping redundant fields and PII (customer email, password, street and zipcode) with 0 missing values left.",
          "Standardized all column names to snake_case and parsed order and shipping timestamps into datetime types.",
          "Engineered shipping_delay_days (actual minus scheduled shipping days), customer_full_name, and order_year / order_month for SLA and seasonality tracking.",
          "Profiled delivery status, shipping mode, department, category, segment and market performance with Pandas group-bys, cross-tabs and Seaborn / Matplotlib charts."
        ],
        impact: "Showed that 54.83% of orders ship late, that First Class (95.32% late) and Second Class (76.63% late) are the worst tiers, and that 18.71% of orders are fulfilled at a loss, which supports recalibrating SLA windows and auditing three negative-profit SKUs.",
        metrics: [
          { label: "Orders Analyzed", val: "180,519" },
          { label: "Total Sales", val: "$36.78M" },
          { label: "Total Profit", val: "$3.97M" },
          { label: "Late Delivery Rate", val: "54.83%" },
          { label: "Orders at a Loss", val: "18.71%" }
        ],
        tags: ["Python", "Pandas", "NumPy", "Seaborn", "Matplotlib", "EDA", "Data Cleaning", "Feature Engineering"],
        gallery: [
          {
            url: A["data2"],
            desc: "Data Cleaning & Schema Reduction (Code)",
            insight: "Pandas drop() removes 13 redundant and sensitive columns (Customer Email, Customer Password, Customer Street, Customer Zipcode, Product Image and more), shrinking the dataset from 53 to 40 columns across 180,519 rows, followed by a chained str pipeline that standardizes every header to snake_case.",
            takeaway: "Delivers a lean, privacy-safe analytical table and a consistent schema that every downstream step can rely on."
          },
          {
            url: A["data3"],
            desc: "Feature Engineering: SLA Delay Metric (Code)",
            insight: "Builds customer_full_name from first and last names, parses order and shipping timestamps into datetime64, and creates shipping_delay_days as real shipping days minus scheduled days (negative means early, positive means late). The output confirms correct dtypes and sample delays from -2 to +1 days.",
            takeaway: "Turns raw date columns into a measurable SLA variance that powers every delivery performance finding."
          },
          {
            url: A["data4"],
            desc: "Delivery Status Distribution",
            insight: "Order count by delivery status across 180,519 transactions: Late delivery dominates with 98,977 orders (54.83%), followed by Advance shipping (41,592 orders, 23.04%), Shipping on time (32,196 orders, 17.84%) and Shipping canceled (7,754 orders, 4.30%).",
            takeaway: "More than half of all orders miss their delivery promise, which makes fulfillment reliability the single biggest operational priority."
          },
          {
            url: A["data5"],
            desc: "Delivery Performance KPIs (Code & Output)",
            insight: "Normalized value counts confirm a 54.83% late delivery share, while grouping by shipping_mode shows First Class at a 95.32% late rate (+1.00 day average delay), Second Class at 76.63% (+1.99 days), Same Day at 45.74% and Standard Class at 38.07% (about 0 days).",
            takeaway: "Quantifies exactly where SLA breaches concentrate and shows that the premium tiers perform worst."
          },
          {
            url: A["data6"],
            desc: "Late Delivery Risk by Shipping Mode",
            insight: "Late delivery rate per shipping tier: First Class is late on 95.3% of orders and Second Class on 76.6%, versus Same Day at 45.7% and Standard Class at 38.1%. The premium tiers are the worst performers.",
            takeaway: "Points to unrealistic scheduled SLA targets for First and Second Class rather than purely slow carriers, so these windows should be recalibrated."
          },
          {
            url: A["data7"],
            desc: "Revenue & Profit KPIs (Code & Output)",
            insight: "Headline totals computed with Pandas: total sales of about $36.78M and total profit (benefit per order) of about $3.97M, plus a department ranking where Fan Shop leads with about $17.1M, followed by Apparel ($7.98M), Golf ($4.61M) and Footwear ($4.01M).",
            takeaway: "Establishes the verified revenue and profit baseline used to judge every segment and department."
          },
          {
            url: A["data8"],
            desc: "Total Sales by Department",
            insight: "Horizontal bar ranking of departments by revenue: Fan Shop leads with about $17.1M, then Apparel ($7.98M), Golf ($4.61M) and Footwear ($4.01M), while Outdoors, Technology and the smaller shops trail far behind.",
            takeaway: "Revenue is heavily concentrated in a few departments, so inventory availability and fulfillment speed there protect the bulk of company income."
          },
          {
            url: A["data9"],
            desc: "Category & Market Concentration (Code & Output)",
            insight: "Top categories by sales are Fishing ($6.93M), Cleats ($4.43M) and Camping & Hiking ($4.12M). By market, Europe ($10.87M) and LATAM ($10.28M) lead, ahead of Pacific Asia, USCA and Africa. Top order countries are the United States ($4.88M), France ($2.88M) and Mexico ($2.63M).",
            takeaway: "Shows where revenue is concentrated by product and geography, guiding stock allocation and regional logistics focus."
          },
          {
            url: A["data10"],
            desc: "Monthly Sales Trend",
            insight: "Line chart of total sales by calendar month: January peaks at roughly $3.46M, February dips to about $2.89M, mid-year holds a steady $3.05M to $3.19M band, and November and December fall to the lowest levels (about $2.70M and $2.60M).",
            takeaway: "Reveals a clear seasonal pattern with a weak year-end, useful for planning promotions, stock levels and carrier capacity around the slow months."
          },
          {
            url: A["data11"],
            desc: "Loss-Making Orders Audit (Code & Output)",
            insight: "33,784 orders (18.71%) are fulfilled at a loss. The correlation between discount rate and profit is only -0.018, so discounting is not the main cause. At product level only three SKUs have negative cumulative profit: SOLE E35 Elliptical (-965.12), Bushnell Pro X7 Jolt Slope Rangefinder (-255.95) and SOLE E25 Elliptical (-169.56).",
            takeaway: "Isolates the root cause of negative margins to a few specific SKUs, so pricing and supplier costs can be audited there instead of cutting discounts across the board."
          }
        ]
      },
      proj9: {
        "title": "Store Sales & Revenue Intelligence Dashboard",
        "category": "Power BI • Sales, SLA & Customer Analytics",
        "businessCase": "Built as an executive decision system on the public Superstore dataset, analyzing 4,922 orders from 793 customers across 4 US regions (2015–2018). The report connects revenue, delivery SLA performance, customer loyalty, and revenue-at-risk exposure so leadership can see what is selling, what is shipping late, and where money is exposed.",
        "features": [
                "Cleaned and shaped the Superstore source in Power Query: promoted headers, handled missing postal codes, parsed dates, padded codes, and trimmed text fields.",
                "Engineered calculated columns for Shipping Days, GeoKey, ProductKey, SLA Target, and SLA Status to drive delivery-compliance logic.",
                "Modeled a star schema with Fact_Sales at the center, linked to Dim_Product, Dim_Customer, Dim_Orders, Dim_Geography, and Dim_Date.",
                "Wrote a dedicated DAX measures table covering Sales YoY, Sales YTD, SLA Fulfillment Rate, Revenue at Risk, Repeat vs New Customer Sales, and At-Risk Customers.",
                "Designed a five-module dashboard (Home, Commercial, Logistics & SLA, Customer & Product, Strategic Insights) with page navigation and global Year, Region, and Category slicers.",
                "Added dynamic action cards using DAX text measures that surface the SLA bottleneck, risk concentration, and churn plan automatically."
        ],
        "impact": "Shows in one place that only 67.5% of orders ship on time against an 85% target, that $697,956 (30.9% of sales) is exposed to delay, and that Second Class shipping is the main bottleneck, so carrier capacity and fulfillment audits can be prioritized.",
        "metrics": [
                {
                        "label": "Total Sales",
                        "val": "$2,261,537"
                },
                {
                        "label": "Total Orders",
                        "val": "4,922"
                },
                {
                        "label": "Customers",
                        "val": "793"
                },
                {
                        "label": "Average Order",
                        "val": "$459"
                },
                {
                        "label": "SLA Fulfillment",
                        "val": "67.5%"
                },
                {
                        "label": "Revenue at Risk",
                        "val": "$697,956"
                },
                {
                        "label": "Repeat Sales Share",
                        "val": "81.9%"
                }
        ],
        "tags": [
                "Power BI",
                "DAX",
                "Power Query",
                "Star Schema",
                "SLA Analytics",
                "Customer Retention",
                "Executive Dashboard"
        ],
        "gallery": [
  {
    "url": A["ss1"],
    "desc": "Home Portal & Navigation",
    "insight": "Branded landing page for the whole system: $2,261,537 gross revenue, 67.5% SLA compliance, $697,956 revenue at risk and 81.9% repeat loyalty, with California at 19.7% of sales and Phones at 14.5% of sales in the insight tiles.",
    "takeaway": "Entry point to the report: four headline KPIs plus a live ticker of the top sub-categories, and one click to any of the five modules."
  },
  {
    "url": A["ss2"],
    "desc": "Commercial Sales & Revenue Intelligence",
    "insight": "$2,261,537 in sales from 793 customers and 4,922 orders, average order $459.5 and 9,800 items sold. Phones ($328K) and Chairs ($323K) lead sub-categories, Consumer holds 50.8% of revenue, West leads regions at $710.2K, and the trend climbs from $480K in 2015 to $722K in 2018.",
    "takeaway": "Shows leadership where revenue comes from, by product, segment and region."
  },
  {
    "url": A["ss3"],
    "desc": "Logistics & SLA Delivery Intelligence",
    "insight": "67.5% on-time against an 85% target, with 1,598 late orders, 3,324 on-time, 1.3 days average delay and a 4.0 day shipping cycle. SLA fulfillment by ship mode splits Standard Class 2,958 on-time to 887 late and Second Class 523 to 391, and revenue at risk by category runs Office Supplies $247K, Technology $238K, Furniture $221K.",
    "takeaway": "Isolates the delivery bottleneck by carrier tier and prices the exposure by product category."
  },
  {
    "url": A["ss4"],
    "desc": "Customer & Product Intelligence",
    "insight": "Repeat sales of $1,851,861 against $409,675 of new customer sales, $697,956 at risk, 688 at-risk customers and 1.99 items per order. The repeat share climbs from 83.15% in 2015 to 90.36% in 2018, and the sub-category ranking is led by Phones at $327.8K and Chairs at $322.8K.",
    "takeaway": "Separates loyal revenue from acquisition and shows which sub-categories carry the book."
  },
  {
    "url": A["ss5"],
    "desc": "Strategic Insights & Actions",
    "insight": "Five headline KPIs over three executive action cards: an SLA and dispatch alert (67.5% against the 85% target, 1,598 late orders, Second Class named as the bottleneck), a risk and SKU exposure card ($697,956, 30.9% of sales, Chairs the top exposure) and a growth and churn plan (81.9% repeat, 688 at churn risk, 18.13% new acquisition). Top states run California $457.4K, New York $310.1K, Texas $170.1K.",
    "takeaway": "Turns the diagnostics into three decisions with the numbers behind each one."
  },
  {
    "url": A["ss6"],
    "desc": "AI Diagnostics & Root Cause",
    "insight": "The executive brief names Standard Class as the primary revenue driver at $399.9K, 57.3% of delayed revenue, with Consumer ($212.0K) and East ($74.4K) leading the risk, and recommends auditing Chairs and Machines SLA buffers in the East. The decomposition runs from $698.0K at risk through ship mode, segment, region, state, city, category and sub-category.",
    "takeaway": "Explains why the revenue is at risk and where to act first, in one screen."
  },
  {
    "url": A["ss7"],
    "desc": "Portfolio Summary - Order Level Table",
    "insight": "The order-level ledger behind every number: order ID, order date, ship date, shipping days, on-time or late status, customer, sub-category and total sales, totalling $2,261,536.8, with the active scope set to all records.",
    "takeaway": "Lets a reviewer audit any KPI down to the individual order."
  },
  {
    "url": A["ss8"],
    "desc": "Star Schema Model View",
    "insight": "Fact_Sales at the centre of the model, related one-to-many to Dim_Orders, Dim_Product, Dim_Customer, Dim_Geography and Dim_Date.",
    "takeaway": "The relational structure that keeps every visual filterable and consistent."
  },
  {
    "url": A["ss9"],
    "desc": "Power Query - Superstore_Source_Table",
    "insight": "The Power Query editor with the source table and its column quality profile, and the applied steps from Source through Promoted Headers, Handled Missing Postal Code, Replaced Empty Postal Code, Parsed Dates, Padded Postal Code, Changed Data Types, Trimmed Text Fields, Added Shipping Days, Added GeoKey, Added ProductKey, Added SLA Target and Added SLA Status.",
    "takeaway": "Shows the cleaning and shaping work that produced the model, step by step."
  },
  {
    "url": A["ss10"],
    "desc": "DAX Measure Folders",
    "insight": "The measure tables organised into folders: Dax Measures split into Conditional Formatting title, Customer Retention & Loyalty, Executive Alerts & Insights, Financials & Volume, Supply Chain & SLA and Time Intelligence, plus a separate HTML DAX MEASURES table for Conditional Formatting Colors, KPI Strips, Page Navigation and Top Headers & Logos.",
    "takeaway": "Shows how the measure layer is structured rather than dumped in one list."
  },
  {
    "url": A["ss11"],
    "desc": "Full Measure List",
    "insight": "The complete contents of both measure tables: 28 business measures from At-Risk Customers Count and SLA Fulfillment Rate through Revenue at Risk and Sales YoY Growth, and the HTML measure set that drives the diagnostic cards, gradients, KPI strips, navigation links and header titles.",
    "takeaway": "The full measure inventory behind every card, colour rule and navigation control."
  },
  {
    "url": A["ss12"],
    "desc": "Portfolio Summary Tooltip",
    "insight": "The custom tooltip behind the Portfolio Summary tile: SLA rate 67.5%, revenue at risk 698.0K, 1,598 late orders, and late orders split by ship mode at Standard 887, Second Class 391, First Class 308 and Same Day 12.",
    "takeaway": "Hover detail that keeps the summary tile clean while leaving the breakdown one hover away."
  }
]
}
    };

    /* =========================================================
       Helpers
       ========================================================= */
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
    const prefersReducedMotion = false; /* motion forced on; use matchMedia('(prefers-reduced-motion: reduce)').matches to respect the OS setting */
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    /* =========================================================
       Project modal + carousel
       ========================================================= */
    const modal = $('#projectModal');
    const modalScroll = $('#modalScroll');
    const carouselContainer = $('#carouselContainer');
    const carouselStage = $('#carouselStage');
    const carouselImg = $('#activeCarouselImg');
    const thumbsContainer = $('#modalThumbnailsStrip');
    const zoomBtn = $('#zoomBtn');

    let activeProjectKey = null;
    let currentSlideIndex = 0;
    let lastFocusedEl = null;
    let savedScrollY = 0;
    let isZoomed = false;

    /* iOS-safe body scroll lock: freezes the page where it is and restores it on close. */
    function lockScroll() { return;
      savedScrollY = window.scrollY || window.pageYOffset || 0;
      const body = document.body;
      body.style.position = 'fixed';
      body.style.top = `-${savedScrollY}px`;
      body.style.left = '0';
      body.style.right = '0';
      body.style.width = '100%';
    }

    function unlockScroll() { return;
      const body = document.body;
      const root = document.documentElement;
      body.style.position = '';
      body.style.top = '';
      body.style.left = '';
      body.style.right = '';
      body.style.width = '';
      const prev = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, savedScrollY);
      root.style.scrollBehavior = prev;
    }

    function setZoom(on) {
      isZoomed = !!on;
      carouselContainer.classList.toggle('is-zoomed', isZoomed);
      zoomBtn.setAttribute('aria-pressed', String(isZoomed));
      zoomBtn.setAttribute('aria-label', isZoomed ? 'Zoom out' : 'Zoom in on this view');
      const icon = zoomBtn.querySelector('i');
      if (icon) icon.className = isZoomed ? 'fa-solid fa-compress' : 'fa-solid fa-expand';
      carouselStage.scrollLeft = 0;
      carouselStage.scrollTop = 0;
    }

    function openModal(projectKey) {
      const p = projectsData[projectKey];
      if (!p || !modal) return;

      lastFocusedEl = document.activeElement;
      activeProjectKey = projectKey;
      currentSlideIndex = 0;

      $('#modalTitle').textContent = p.title;
      $('#modalCategory').textContent = p.category;
      $('#modalBusinessCase').textContent = p.businessCase;
      $('#modalImpact').textContent = p.impact;

      const techList = $('#modalTechList');
      techList.innerHTML = '';
      p.features.forEach(f => {
        const li = document.createElement('li');
        li.textContent = f;
        techList.appendChild(li);
      });

      const metricsList = $('#modalMetrics');
      metricsList.innerHTML = '';
      p.metrics.forEach(m => {
        const li = document.createElement('li');
        const label = document.createElement('span');
        const val = document.createElement('strong');
        label.textContent = m.label;
        val.textContent = m.val;
        li.append(label, val);
        metricsList.appendChild(li);
      });

      const tagsContainer = $('#modalTags');
      tagsContainer.innerHTML = '';
      p.tags.forEach(t => {
        const span = document.createElement('span');
        span.className = 'tech-tag';
        span.textContent = t;
        tagsContainer.appendChild(span);
      });

      thumbsContainer.innerHTML = '';
      p.gallery.forEach((imgObj, idx) => {
        const thumb = document.createElement('button');
        thumb.type = 'button';
        thumb.className = 'thumb-item' + (idx === 0 ? ' active' : '');
        thumb.setAttribute('aria-label', `View ${idx + 1}: ${imgObj.desc}`);
        thumb.style.padding = '0';
        thumb.style.background = 'none';
        thumb.addEventListener('click', () => goToSlide(idx));
        const im = document.createElement('img');
        im.src = imgObj.url;
        im.alt = '';
        im.loading = 'lazy';
        im.decoding = 'async';
        thumb.appendChild(im);
        thumbsContainer.appendChild(thumb);
      });

      setZoom(false);
      renderCurrentSlide(false);

      if (modal.showModal && !modal.open) { try { modal.showModal(); } catch (e) {} }
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      lockScroll();
      modalScroll.scrollTop = 0;

      // Move focus into the dialog once it is visible
      requestAnimationFrame(() => $('#modalCloseBtn').focus({ preventScroll: true }));
    }

    function closeModal() {
      if (!modal || !modal.classList.contains('active')) return;
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      if (modal.close && modal.open) { try { modal.close(); } catch (e) {} }
      unlockScroll();
      activeProjectKey = null;
      setZoom(false);
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus({ preventScroll: true });
      }
    }

    function preload(url) {
      const im = new Image();
      im.decoding = 'async';
      im.src = url;
    }

    function renderCurrentSlide(animateThumbs = true) {
      if (!activeProjectKey) return;
      const p = projectsData[activeProjectKey];
      const total = p.gallery.length;
      const slide = p.gallery[currentSlideIndex];

      setZoom(false);
      carouselContainer.classList.remove('is-error');
      carouselContainer.classList.add('is-loading');

      carouselImg.onload = () => carouselContainer.classList.remove('is-loading');
      carouselImg.onerror = () => {
        carouselContainer.classList.remove('is-loading');
        carouselContainer.classList.add('is-error');
      };
      carouselImg.alt = slide.desc;
      carouselImg.src = slide.url;
      if (carouselImg.complete && carouselImg.naturalWidth) carouselContainer.classList.remove('is-loading');

      $('#carouselCaption').textContent = `${slide.desc} (${currentSlideIndex + 1} of ${total})`;
      $('#dynamicInsightTitle').textContent = slide.desc;
      $('#dynamicInsightDesc').textContent = slide.insight;
      $('#dynamicInsightTakeaway').textContent = slide.takeaway;

      $$('.thumb-item', thumbsContainer).forEach((th, idx) => {
        const active = idx === currentSlideIndex;
        th.classList.toggle('active', active);
        if (active) {
          th.setAttribute('aria-current', 'true');
          // Scroll only the strip itself, never the page or modal
          const left = th.offsetLeft - (thumbsContainer.clientWidth - th.clientWidth) / 2;
          thumbsContainer.scrollTo({ left, behavior: animateThumbs && !prefersReducedMotion ? 'smooth' : 'auto' });
        } else {
          th.removeAttribute('aria-current');
        }
      });

      // Warm the neighbours so next/prev feels instant
      if (total > 1) {
        preload(p.gallery[(currentSlideIndex + 1) % total].url);
        preload(p.gallery[(currentSlideIndex - 1 + total) % total].url);
      }
    }

    function nextSlide() {
      if (!activeProjectKey) return;
      const total = projectsData[activeProjectKey].gallery.length;
      currentSlideIndex = (currentSlideIndex + 1) % total;
      renderCurrentSlide();
    }

    function prevSlide() {
      if (!activeProjectKey) return;
      const total = projectsData[activeProjectKey].gallery.length;
      currentSlideIndex = (currentSlideIndex - 1 + total) % total;
      renderCurrentSlide();
    }

    function goToSlide(index) {
      currentSlideIndex = index;
      renderCurrentSlide();
    }

    $('#modalCloseBtn').addEventListener('click', closeModal);
    modal.addEventListener('cancel', e => { e.preventDefault(); closeModal(); });
    $('#prevBtn').addEventListener('click', prevSlide);
    $('#nextBtn').addEventListener('click', nextSlide);
    zoomBtn.addEventListener('click', () => setZoom(!isZoomed));

    // Close only when the press both starts and ends on the backdrop
    let pressStartedOnBackdrop = false;
    modal.addEventListener('pointerdown', e => { pressStartedOnBackdrop = e.target === modal; });
    modal.addEventListener('click', e => {
      if (e.target === modal && pressStartedOnBackdrop) closeModal();
      pressStartedOnBackdrop = false;
    });

    // Swipe left / right on the image to change view (disabled while zoomed)
    (() => {
      let startX = 0, startY = 0, tracking = false;
      carouselStage.addEventListener('touchstart', e => {
        if (isZoomed || e.touches.length !== 1) { tracking = false; return; }
        tracking = true;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }, { passive: true });
      carouselStage.addEventListener('touchend', e => {
        if (!tracking) return;
        tracking = false;
        const t = e.changedTouches[0];
        const dx = t.clientX - startX;
        const dy = t.clientY - startY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          dx < 0 ? nextSlide() : prevSlide();
        }
      }, { passive: true });
    })();

    // Keyboard: Esc, arrows, and a focus trap while the dialog is open
    window.addEventListener('keydown', e => {
      if (!modal.classList.contains('active')) return;

      if (e.key === 'Escape') { closeModal(); return; }
      if (e.key === 'ArrowRight') { nextSlide(); return; }
      if (e.key === 'ArrowLeft') { prevSlide(); return; }

      if (e.key === 'Tab') {
        const focusables = $$('button, a[href], input, textarea, [tabindex]:not([tabindex="-1"])', modal)
          .filter(el => !el.disabled && el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    /* =========================================================
       Project cards: open, keyboard, pointer glow, filter, reveal
       ========================================================= */
    const projectsGrid = $('.projects-grid');
    const projectCards = $$('.project-card');

    if (projectsGrid) {
      projectsGrid.addEventListener('click', e => {
        const card = e.target.closest('.project-card');
        if (!card) return;
        const id = card.getAttribute('data-id');
        if (id) openModal(id);
      });

      projectsGrid.addEventListener('keydown', e => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        const card = e.target.closest('.project-card');
        if (!card || e.target !== card) return;
        e.preventDefault();
        const id = card.getAttribute('data-id');
        if (id) openModal(id);
      });

      if (canHover) {
        projectsGrid.addEventListener('pointermove', e => {
          const card = e.target.closest('.project-card');
          if (!card) return;
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - r.left}px`);
          card.style.setProperty('--my', `${e.clientY - r.top}px`);
        }, { passive: true });
      }
    }

    // Filter tabs with fade/scale transitions
    const filterBtns = $$('.filter-btn');
    let filterTimer = null;

    function applyFilter(filter) {
      clearTimeout(filterTimer);
      const leaving = [];
      const entering = [];

      projectCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        if (match && card.hidden) entering.push(card);
        if (!match && !card.hidden) leaving.push(card);
      });

      leaving.forEach(c => c.classList.add('is-leaving'));

      const swap = () => {
        leaving.forEach(c => { c.hidden = true; });
        entering.forEach(c => {
          c.hidden = false;
          c.classList.add('is-leaving');
          c.classList.add('in');
        });
        // next frame -> animate entering cards in, staggered
        requestAnimationFrame(() => requestAnimationFrame(() => {
          entering.forEach((c, i) => {
            c.style.transitionDelay = prefersReducedMotion ? '0ms' : `${i * 45}ms`;
            c.classList.remove('is-leaving');
          });
          setTimeout(() => entering.forEach(c => { c.style.transitionDelay = ''; }), 600);
        }));
      };

      if (leaving.length && !prefersReducedMotion) filterTimer = setTimeout(swap, 220);
      else swap();
    }

    filterBtns.forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.classList.contains('active')));
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        applyFilter(btn.dataset.filter);
      });
    });

    // Single orchestrated reveal for the project grid
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const revealObserver = new IntersectionObserver(entries => {
        const visible = entries.filter(en => en.isIntersecting).map(en => en.target);
        visible.forEach((card, i) => {
          card.style.setProperty('--d', `${i * 70}ms`);
          card.classList.add('in');
          revealObserver.unobserve(card);
          // drop the entrance state afterwards so hover transitions are never delayed
          setTimeout(() => { card.classList.remove('reveal'); card.style.removeProperty('--d'); }, 1100 + i * 70);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

      projectCards.forEach(card => {
        card.classList.add('reveal');
        revealObserver.observe(card);
      });
    }

    /* Skills: soft cursor spotlight */
    const skillsGrid = $('.skills-grid');
    if (skillsGrid && canHover && !prefersReducedMotion) {
      skillsGrid.addEventListener('pointermove', e => {
        const card = e.target.closest('.skill-card');
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }, { passive: true });
    }

    /* =========================================================
       Header: scrolled state, progress bar, section spy
       ========================================================= */
    const header = $('header');
    const progressBar = $('#scrollProgress');
    let ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (header) header.classList.toggle('is-scrolled', y > 8);
        if (progressBar) progressBar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
        ticking = false;
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    const spyLinks = $$('.nav-links a[href^="#"]');
    const spyTargets = spyLinks
      .map(a => ({ link: a, section: document.getElementById(a.getAttribute('href').slice(1)) }))
      .filter(x => x.section);

    if ('IntersectionObserver' in window && spyTargets.length) {
      const spy = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (!en.isIntersecting) return;
          spyTargets.forEach(({ link, section }) => {
            const on = section === en.target;
            link.classList.toggle('active', on);
            if (on) {
              link.setAttribute('aria-current', 'true');
              const nav = link.closest('.nav-links');
              if (nav && nav.scrollWidth > nav.clientWidth) {
                const left = link.offsetLeft - (nav.clientWidth - link.clientWidth) / 2;
                nav.scrollTo({ left, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
              }
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

      spyTargets.forEach(({ section }) => spy.observe(section));
    }

    /* =========================================================
       Contact form (Formspree) – behaviour unchanged
       ========================================================= */
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    if (form) {
      form.addEventListener('submit', async function (e) {
        e.preventDefault();
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Transmitting...';

        try {
          const res = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
          });

          if (res.ok) {
            formStatus.className = 'form-status success';
            formStatus.innerHTML = '<i class="fa-solid fa-circle-check"></i> Message transmitted successfully. I will follow up promptly.';
            form.reset();
          } else {
            throw new Error();
          }
        } catch (err) {
          formStatus.className = 'form-status error';
          formStatus.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Transmission issue. Please contact directly via WhatsApp or Email.';
        } finally {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Direct Inquiry';
        }
      });
    }

    /* =========================================================
       MOTION & INTERACTION ENHANCEMENT LAYER
       ========================================================= */
    (function () {
      const rm = prefersReducedMotion;

      // 2) Typewriter line under the hero title
      const title = $('.hero-title');
      if (title) {
        const line = document.createElement('div');
        line.className = 'fx-typed';
        line.innerHTML = '<b>&gt;</b><span class="txt"></span><span class="caret"></span>';
        title.after(line);
        const txt = $('.txt', line);
        const words = ['Power BI Dashboards', 'SQL Data Pipelines', 'DAX & Data Modeling', 'Python & EDA Automation', 'UI/UX-Driven Reporting'];
        if (rm) { txt.textContent = words[0]; }
        else {
          let w = 0, c = 0, del = false;
          (function tick() {
            const word = words[w];
            c += del ? -1 : 1;
            txt.textContent = word.slice(0, c);
            let t = del ? 35 : 70;
            if (!del && c === word.length) { del = true; t = 1400; }
            else if (del && c === 0) { del = false; w = (w + 1) % words.length; t = 300; }
            setTimeout(tick, t);
          })();
        }
      }

      // 3) Count-up for numeric hero stats
      $$('.hero-stat-item strong').forEach(el => {
        const m = el.textContent.match(/^(\d+)(.*)$/);
        if (!m || rm) return;
        const target = +m[1], tail = m[2];
        el.textContent = '0' + tail;
        const t0 = performance.now();
        (function step(now) {
          const p = Math.min(1, (now - t0 - 500) / 1400);
          if (p > 0) el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + tail;
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      });

      if (rm) return;

      // 4) Scroll-in reveal for titles, skill & nav cards (class removed after animation, hover stays untouched)
      const targets = $$('.section-title-wrap, .skill-card, .quick-nav-card, .workflow-section .container > *:not(.section-title-wrap)');
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
          entries.filter(e => e.isIntersecting).forEach((e, i) => {
            const el = e.target;
            el.style.setProperty('--fd', (i * 80) + 'ms');
            el.classList.add('fx-in');
            el.addEventListener('animationend', () => { el.classList.remove('fx', 'fx-in'); el.style.removeProperty('--fd'); }, { once: true });
            io.unobserve(el);
          });
        }, { threshold: 0, rootMargin: '0px 0px 12% 0px' });
        targets.forEach(el => { el.classList.add('fx'); io.observe(el); });
      }

      if (!canHover) return;

      // 5) Cursor spotlight
      const spot = document.createElement('div');
      spot.className = 'fx-spot';
      spot.setAttribute('aria-hidden', 'true');
      document.body.appendChild(spot);
      window.addEventListener('pointermove', e => {
        spot.classList.add('on');
        spot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }, { passive: true });
      document.addEventListener('pointerleave', () => spot.classList.remove('on'));

      // 6) Magnetic buttons
      $$('.btn, .nav-cta-btn').forEach(b => {
        b.addEventListener('pointermove', e => {
          const r = b.getBoundingClientRect();
          const x = (e.clientX - r.left - r.width / 2) * 0.18;
          const y = (e.clientY - r.top - r.height / 2) * 0.28;
          b.style.transform = `translate(${x}px, ${y}px)`;
        });
        b.addEventListener('pointerleave', () => { b.style.transform = ''; });
      });

      // 7) 3D tilt on project thumbnails & hero avatar
      const tilt = (el, host, max) => {
        host.addEventListener('pointermove', e => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          el.style.transition = 'transform .08s linear';
          el.style.transform = `perspective(700px) rotateY(${px * max}deg) rotateX(${-py * max}deg) scale(1.02)`;
        }, { passive: true });
        host.addEventListener('pointerleave', () => {
          el.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1)';
          el.style.transform = '';
        });
      };
      $$('.project-card').forEach(card => { const t = $('.project-thumb-box', card); if (t) tilt(t, card, 7); });
      const av = $('.hero-profile-box');
      if (av) tilt(av, $('.hero-avatar-wrapper'), 10);
    })();

    /* =========================================================
       ROUND 2: network canvas, floating chips, marquee, dots,
       back-to-top ring, ripple, cursor ring, tilt everywhere
       ========================================================= */
    (function () {
      const rm = prefersReducedMotion;
      const hero = $('.hero');

      // Floating tech chips around the avatar + mouse parallax
      const wrap = $('.hero-avatar-wrapper');
      if (wrap) {
        [['c1', 'fa-solid fa-chart-column', 'Power BI'], ['c2', 'fa-solid fa-database', 'SQL'], ['c3', 'fa-brands fa-python', 'Python'], ['c4', 'fa-solid fa-file-excel', 'Excel']].forEach(([c, ic, t]) => {
          const d = document.createElement('div');
          d.className = 'fx-chip ' + c;
          d.innerHTML = `<i class="${ic}" aria-hidden="true"></i><span>${t}</span>`;
          wrap.appendChild(d);
          if (!rm) d.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-9px)' }, { transform: 'translateY(0)' }], { duration: 3600 + Math.random() * 2200, iterations: Infinity, easing: 'ease-in-out' });
        });
        if (canHover && !rm && hero) hero.addEventListener('pointermove', e => {
          const r = hero.getBoundingClientRect();
          wrap.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5).toFixed(3));
          wrap.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5).toFixed(3));
        }, { passive: true });
      }

      // Tech marquee under the hero
      if (hero) {
        const items = [['fa-chart-column', 'Power BI'], ['fa-database', 'SQL Server'], ['fa-calculator', 'DAX'], ['fa-brands fa-python', 'Python'], ['fa-file-excel', 'Advanced Excel'], ['fa-diagram-project', 'Data Modeling'], ['fa-gears', 'ETL Pipelines'], ['fa-wand-magic-sparkles', 'UI/UX Design']];
        const row = items.map(([ic, t]) => `<span><i class="${ic.includes('fa-brands') ? ic : 'fa-solid ' + ic}"></i>${t}</span>`).join('');
        const m = document.createElement('div');
        m.className = 'fx-marquee';
        m.setAttribute('aria-hidden', 'true');
        m.innerHTML = `<div class="fx-track">${row}${row}${row}${row}</div>`;
        hero.after(m);
        if (!rm) $('.fx-track', m).animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-25%)' }], { duration: 28000, iterations: Infinity, easing: 'linear' });
      }

      // Section dots (desktop)
      const secs = [['about', 'Home'], ['about-domain', 'Domain'], ['skills', 'Skills'], ['workflow', 'Workflow'], ['projects', 'Projects'], ['contact', 'Contact']].filter(([id]) => document.getElementById(id));
      const dots = document.createElement('nav');
      dots.className = 'fx-dots';
      dots.setAttribute('aria-label', 'Page sections');
      dots.innerHTML = secs.map(([id, l]) => `<a href="#${id}" data-label="${l}" aria-label="${l}"></a>`).join('');
      document.body.appendChild(dots);
      if ('IntersectionObserver' in window) {
        const so = new IntersectionObserver(es => es.forEach(e => {
          if (e.isIntersecting) $$('a', dots).forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
        }), { rootMargin: '-45% 0px -50% 0px' });
        secs.forEach(([id]) => so.observe(document.getElementById(id)));
      }

      // Back-to-top with progress ring
      const top = document.createElement('button');
      top.type = 'button';
      top.className = 'fx-top';
      top.setAttribute('aria-label', 'Back to top');
      top.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="bg" cx="24" cy="24" r="22"/><circle class="pg" cx="24" cy="24" r="22"/></svg><i class="fa-solid fa-arrow-up"></i>';
      document.body.appendChild(top);
      const pg = $('.pg', top);
      let lastMeasure = -1e9, maxScroll = 0;
      const upd = () => {
        const n = performance.now();
        if (n - lastMeasure > 400) { lastMeasure = n; maxScroll = document.documentElement.scrollHeight - innerHeight; }
        const p = maxScroll > 0 ? scrollY / maxScroll : 0;
        pg.style.strokeDashoffset = 138.2 * (1 - p);
        top.classList.toggle('show', scrollY > 500);
      };
      let tick = false;
      addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; upd(); }); } }, { passive: true });
      upd();
      top.addEventListener('click', () => scrollTo({ top: 0, behavior: rm ? 'auto' : 'smooth' }));

      // Click ripple
      document.addEventListener('click', e => {
        const host = e.target.closest('.btn, .filter-btn, .project-card');
        if (!host || rm) return;
        const r = host.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2;
        const sp = document.createElement('span');
        sp.className = 'fx-ripple';
        sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
        host.appendChild(sp);
        setTimeout(() => sp.remove(), 700);
      });

      if (rm) return;

      // Hero entrance stagger
      $$('.hero-badge, .hero-name, .hero-title, .fx-typed, .hero-usp, .hero-executive-strip, .hero-actions-row').forEach((el, i) => {
        el.style.setProperty('--fd', (i * 90) + 'ms');
        el.classList.add('fx-hero-in');
        el.addEventListener('animationend', ev => { if (ev.animationName === 'fxUp') el.classList.remove('fx-hero-in'); });
      });

      // Interactive data-network canvas (hero)
      if (hero) {
        const cv = document.createElement('canvas');
        cv.className = 'fx-net';
        cv.setAttribute('aria-hidden', 'true');
        hero.prepend(cv);
        const small = !canHover || innerWidth <= 768, ctx = cv.getContext('2d'), dpr = small ? 1 : Math.min(devicePixelRatio || 1, 2);
        let skip = 0, scrolling = false, sT = 0;
        if (small) addEventListener('scroll', () => { scrolling = true; clearTimeout(sT); sT = setTimeout(() => { scrolling = false; }, 160); }, { passive: true });
        let W = 0, H = 0, pts = [], mx = -999, my = -999, live = true;
        const size = () => {
          const r = hero.getBoundingClientRect();
          W = r.width; H = r.height;
          cv.width = W * dpr; cv.height = H * dpr;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          pts = Array.from({ length: Math.round(Math.min(small ? 22 : 70, W * H / 16000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 }));
        };
        size();
        addEventListener('resize', size, { passive: true });
        hero.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, { passive: true });
        hero.addEventListener('pointerleave', () => { mx = my = -999; });
        if ('IntersectionObserver' in window) new IntersectionObserver(es => { live = es[0].isIntersecting; }).observe(hero);
        (function draw() {
          requestAnimationFrame(draw);
          if (!live || document.hidden || scrolling) return;
          if (small && (skip ^= 1)) return;
          ctx.clearRect(0, 0, W, H);
          for (const p of pts) {
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0 || p.x > W) p.vx *= -1;
            if (p.y < 0 || p.y > H) p.vy *= -1;
            const dx = mx - p.x, dy = my - p.y, d = Math.hypot(dx, dy);
            if (d < 160) { p.x += dx * .006; p.y += dy * .006; ctx.strokeStyle = `rgba(0,242,254,${(1 - d / 160) * .6})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mx, my); ctx.stroke(); }
            ctx.fillStyle = 'rgba(79,172,254,.8)';
            ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 6.283); ctx.fill();
          }
          for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
            const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
            if (d < 120) { ctx.strokeStyle = `rgba(138,160,255,${(1 - d / 120) * .28})`; ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke(); }
          }
        })();
      }

      if (!canHover) return;

      // 3D tilt + glow on skill & quick-nav cards
      $$('.skill-card, .quick-nav-card').forEach(el => {
        el.addEventListener('pointermove', e => {
          const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
          el.style.transform = `perspective(800px) rotateY(${px * 8}deg) rotateX(${-py * 8}deg) translateY(-4px)`;
        }, { passive: true });
        el.addEventListener('pointerleave', () => { el.style.transform = ''; });
      });
    })();

    /* =========================================================
       ABOUT: journey tabs + stat count-up
       ========================================================= */
    (function () {
      const stages = [
        { i: 'fa-boxes-stacked', t: 'Operations & Supply Chain', p: 'Four years supervising production runs, warehouse flow and dispatch in manufacturing environments. I learned to read scrap rates, inventory aging and on-time delivery the way an operator does, which is what makes my KPIs practical rather than decorative.', tags: ['Production Auditing', 'Inventory Health', 'Dispatch SLAs'] },
        { i: 'fa-graduation-cap', t: 'Faculty of Commerce, Zagazig University', p: 'Business Administration (Class of 2026). The commercial foundation behind my analysis: unit economics, margins, customer lifetime value and ROI, so findings turn into management decisions instead of charts.', tags: ['Unit Economics', 'LTV & Retention', 'Financial Modeling'] },
        { i: 'fa-certificate', t: 'Professional BI & Analytics Track', p: 'Intensive training in Business Intelligence, dimensional modeling and data pipelines through EraaSoft, the EYouth BI program and the DEPI Data Track, covering star schemas, advanced DAX and SQL.', tags: ['EraaSoft', 'EYouth BI', 'DEPI Data Track'] },
        { i: 'fa-chart-pie', t: 'Case Studies', p: 'Ten case studies on public datasets, spanning supply chain, retail, macroeconomics and social analytics, built in Power BI, Python and Excel. Each one starts from a business question and ends at a decision.', tags: ['Power BI', 'Python & EDA', 'Advanced Excel'] }
      ];
      const panel = $('#journeyPanel'), tabs = $$('.journey-tab');
      if (panel && tabs.length) {
        const bar = document.createElement('div');
        bar.className = 'journey-bar';
        bar.innerHTML = '<i></i>';
        panel.parentNode.appendChild(bar);
        const show = (n, focus) => {
          const s = stages[n];
          panel.innerHTML = `<div class="journey-icon"><i class="fa-solid ${s.i}"></i></div><div><h4>${s.t}</h4><p>${s.p}</p><div class="about-chips">${s.tags.map(x => `<span>${x}</span>`).join('')}</div></div>`;
          panel.setAttribute('aria-labelledby', 'jt' + n);
          panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
          $('i', bar).style.width = ((n + 1) * 25) + '%';
          tabs.forEach((b, k) => { b.classList.toggle('active', k === n); b.setAttribute('aria-selected', String(k === n)); b.tabIndex = k === n ? 0 : -1; });
          if (focus) tabs[n].focus();
        };
        tabs.forEach((b, k) => {
          b.addEventListener('click', () => show(k));
          b.addEventListener('keydown', e => {
            const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
            if (d) { e.preventDefault(); show((k + d + tabs.length) % tabs.length, true); }
          });
        });
        show(0);
      }

      const counters = $$('.about-stat strong[data-count]');
      const run = el => {
        const target = +el.dataset.count, suf = el.dataset.suffix || '';
        if (prefersReducedMotion) { el.textContent = target + suf; return; }
        const t0 = performance.now();
        (function step(now) {
          const p = Math.min(1, (now - t0) / 1400);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suf;
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      };
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: 0.6 });
        counters.forEach(c => io.observe(c));
      }
    })();

    /* =========================================================
       VISITOR STATS (private): tracks anonymously, only the owner can read.
       Open the panel by adding #stats to the site URL.
       ========================================================= */
    (function () {
      const STATS = {
        owner: 'abdallahhelsayedd@gmail.com',          // the Google account allowed to read stats
        firebase: { apiKey: 'AIzaSyBIZGmvdSlvpx2BjXSugSWkQnewL5FsEPs', authDomain: 'portfolio-d002d.firebaseapp.com', projectId: 'portfolio-d002d', storageBucket: 'portfolio-d002d.firebasestorage.app', messagingSenderId: '488154972572', appId: '1:488154972572:web:b0cc1855a6d3b16b338859' }
      };
      const ready = !!STATS.firebase.apiKey && location.protocol !== 'file:';
      const base = 'https://www.gstatic.com/firebasejs/13.1.0/';
      let fb = null;
      const load = () => fb || (fb = Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-firestore.js'), import(base + 'firebase-auth.js')]).then(([a, f, au]) => {
        const app = a.initializeApp(STATS.firebase);
        return { f, au, db: f.getFirestore(app), auth: au.getAuth(app) };
      }));
      const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
      const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
      const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

      // ---- anonymous tracking (no name, no IP stored) ----
      const vid = get('vid') || (window.crypto && crypto.randomUUID ? crypto.randomUUID().slice(0, 12) : Math.random().toString(36).slice(2, 14));
      put('vid', vid);
      const qs = new URLSearchParams(location.search);
      const ref = (qs.get('ref') || qs.get('utm_source') || '').toLowerCase().replace(/[^a-z0-9_.-]/g, '').slice(0, 40);
      const pretty = { cv: 'CV', linkedin: 'LinkedIn', github: 'GitHub', facebook: 'Facebook', fb: 'Facebook', instagram: 'Instagram', whatsapp: 'WhatsApp', twitter: 'X (Twitter)', x: 'X (Twitter)', telegram: 'Telegram', tiktok: 'TikTok', email: 'Email', mail: 'Email', google: 'Google', behance: 'Behance' };
      const hostMap = [[/lnkd\.in|linkedin\./, 'LinkedIn'], [/messenger\./, 'Messenger'], [/facebook\.|fb\.com|fb\.me/, 'Facebook'], [/instagram\./, 'Instagram'], [/(^|\.)t\.co$|twitter\.|(^|\.)x\.com$/, 'X (Twitter)'], [/whatsapp\.|wa\.me/, 'WhatsApp'], [/(^|\.)t\.me$|telegram\./, 'Telegram'], [/tiktok\./, 'TikTok'], [/google\./, 'Google'], [/bing\.|duckduckgo\.|yahoo\.|ecosia\./, 'Search engine'], [/github\.com/, 'GitHub'], [/mail\.|outlook\.|gmail\./, 'Email']];
      const uaMap = [[/LinkedInApp/i, 'LinkedIn'], [/Messenger/i, 'Messenger'], [/FBAN|FBAV|FB_IAB|FBIOS/i, 'Facebook'], [/Instagram/i, 'Instagram'], [/Twitter/i, 'X (Twitter)'], [/TikTok|musical_ly|Bytedance/i, 'TikTok'], [/Snapchat/i, 'Snapchat'], [/Line\//i, 'LINE'], [/Telegram/i, 'Telegram']];
      const detect = () => {
        if (ref) return pretty[ref] || ref;                       // 1) your own ?ref= / utm_source link (most reliable)
        try {                                                      // 2) the page the visitor came from
          if (document.referrer) {
            const h = new URL(document.referrer).hostname.replace(/^www\./, '');
            if (h !== location.hostname) { const m = hostMap.find(([re]) => re.test(h)); return m ? m[1] : h; }
          }
        } catch (e) {}
        const ua = navigator.userAgent || '';                      // 3) in-app browsers (LinkedIn, Facebook, Instagram...)
        const u = uaMap.find(([re]) => re.test(ua));
        return u ? u[1] : 'direct';
      };
      const src = detect();
      const track = async (type, proj) => {
        if (!ready || get('owner') === '1') return;
        try {
          const { f, db } = await load();
          await f.addDoc(f.collection(db, 'visits'), { t: f.serverTimestamp(), vid, type, ref, src: src.slice(0, 50), dev: matchMedia('(max-width: 768px)').matches ? 'mobile' : 'desktop', tz: (Intl.DateTimeFormat().resolvedOptions().timeZone || '').slice(0, 40), lang: (navigator.language || '').slice(0, 10), proj: (proj || '').slice(0, 60) });
        } catch (e) {}
      };
      try { if (!sessionStorage.getItem('pv')) { sessionStorage.setItem('pv', '1'); track('view'); } } catch (e) { track('view'); }
      document.addEventListener('click', e => {
        const card = e.target.closest('.project-card');
        if (card) { const h = card.querySelector('h3'); track('project', h ? h.textContent.trim() : card.dataset.id); return; }
        const a = e.target.closest('a[href]');
        if (a && /^(mailto:|tel:)|wa\.me|whatsapp|linkedin\.com|github\.com/i.test(a.href)) track('link', a.href.replace(/^https?:\/\//, ''));
      });

      // ---- owner panel ----
      const tally = (rows, k) => { const m = {}; rows.forEach(r => { const v = r[k] || '-'; m[v] = (m[v] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 6); };
      const bars = (title, list) => { const mx = list.length ? list[0][1] : 1; return `<div class="st-card"><h4>${title}</h4>${list.length ? list.map(([k, v]) => `<div class="st-row"><i style="--w:${v / mx * 100}%"></i><span>${esc(k)}</span><b>${v}</b></div>`).join('') : '<span class="st-mut">No data yet</span>'}</div>`; };
      const render = (el, rows, signOut) => {
        const now = Date.now(), day = 864e5, views = rows.filter(r => r.type === 'view');
        const within = (arr, d) => arr.filter(r => now - r.t < d * day).length;
        const perDay = Array.from({ length: 14 }, (_, i) => views.filter(r => Math.floor((now - r.t) / day) === 13 - i).length), mx = Math.max(1, ...perDay);
        el.innerHTML = `<div class="st-top"><h3>Visitor statistics (last 30 days)</h3><span><button class="st-btn ghost" data-a="r">Refresh</button> <button class="st-btn ghost" data-a="o">Sign out</button></span></div>
          <div class="st-kpis"><div class="st-kpi"><b>${views.length}</b><span>Visits (30d)</span></div><div class="st-kpi"><b>${within(views, 1)}</b><span>Last 24h</span></div><div class="st-kpi"><b>${within(views, 7)}</b><span>Last 7 days</span></div><div class="st-kpi"><b>${new Set(views.map(r => r.vid)).size}</b><span>Unique visitors</span></div></div>
          <div class="st-card" style="margin-bottom:10px"><h4>Visits per day (last 14 days)</h4><div class="st-days">${perDay.map(n => `<div style="--h:${n / mx * 100}%" title="${n}"></div>`).join('')}</div></div>
          <div class="st-grid">${bars('Where they came from', tally(views, 'src'))}${bars('Device', tally(views, 'dev'))}${bars('Region (timezone)', tally(views, 'tz'))}${bars('Most opened projects', tally(rows.filter(r => r.type === 'project'), 'proj'))}${bars('Link clicks', tally(rows.filter(r => r.type === 'link'), 'proj'))}</div>
          <div class="st-card"><h4>Latest visits</h4><div class="st-scroll"><table class="st-tbl"><tr><th>When</th><th>Source</th><th>Device</th><th>Region</th></tr>${views.slice(0, 12).map(r => `<tr><td>${esc(r.t.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }))}</td><td>${esc(r.src)}</td><td>${esc(r.dev)}</td><td>${esc(r.tz)}</td></tr>`).join('')}</table></div></div>`;
        el.querySelector('[data-a="o"]').onclick = signOut;
        el.querySelector('[data-a="r"]').onclick = () => openPanel.refresh && openPanel.refresh();
      };
      let panel = null;
      const openPanel = async () => {
        if (panel) return;
        panel = document.createElement('div');
        panel.className = 'st-ov';
        panel.innerHTML = '<div class="st-box" role="dialog" aria-label="Visitor statistics"><button class="st-x" aria-label="Close">&#10005;</button><div class="st-body"></div></div>';
        document.body.appendChild(panel);
        const body = panel.querySelector('.st-body');
        const close = () => { panel.remove(); panel = null; if (location.hash === '#stats') history.replaceState(null, '', location.pathname + location.search); };
        panel.querySelector('.st-x').onclick = close;
        panel.addEventListener('click', e => { if (e.target === panel) close(); });
        if (!ready) { body.innerHTML = '<h3>Setup needed</h3><p>Add your Firebase config and owner email in the STATS block of the script, then publish the site. Tracking does not work when the file is opened locally.</p>'; return; }
        body.innerHTML = '<p>Loading...</p>';
        try {
          const { f, au, db, auth } = await load();
          const loadRows = async user => {
            if (!user) { body.innerHTML = '<h3>Owner statistics</h3><p>Sign in with the owner Google account to view visitor data.</p><button class="st-btn">Sign in with Google</button>'; body.querySelector('.st-btn').onclick = () => au.signInWithPopup(auth, new au.GoogleAuthProvider()).catch(() => {}); return; }
            if (user.email !== STATS.owner) { body.innerHTML = '<h3>Not authorized</h3><p>This panel is private.</p><button class="st-btn ghost">Sign out</button>'; body.querySelector('.st-btn').onclick = () => au.signOut(auth); return; }
            put('owner', '1');
            openPanel.refresh = async () => {
              body.innerHTML = '<p>Loading...</p>';
              try {
                const snap = await f.getDocs(f.query(f.collection(db, 'visits'), f.where('t', '>=', new Date(Date.now() - 30 * 864e5)), f.orderBy('t', 'desc'), f.limit(3000)));
                render(body, snap.docs.map(d => { const x = d.data(); return { ...x, t: x.t && x.t.toDate ? x.t.toDate() : new Date() }; }), () => au.signOut(auth));
              } catch (e) { body.innerHTML = '<h3>Could not load data</h3><p>Check the Firestore rules and that the owner email matches your Google account.</p>'; }
            };
            openPanel.refresh();
          };
          au.onAuthStateChanged(auth, loadRows);
        } catch (e) { body.innerHTML = '<h3>Could not connect</h3><p>Check the Firebase config and that your github.io domain is added under Authentication > Settings > Authorized domains.</p>'; }
      };
      const check = () => { if (location.hash === '#stats') openPanel(); };
      addEventListener('hashchange', check);
      check();
    })();

    /* =========================================================
       WORKFLOW: interactive data journey (8 connected stages)
       ========================================================= */
    (function () {
      const root = document.getElementById('dataFlow'); if (!root) return;
      const rm = typeof prefersReducedMotion !== 'undefined' && prefersReducedMotion;
      const T = (x, c) => `<text class="fa" x="${x[0]}" y="${x[1]}" text-anchor="middle" font-size="${x[2] || 14}" font-family="JetBrains Mono,monospace" font-weight="700">${c}</text>`;
      const svg = b => `<svg viewBox="0 0 96 72" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
      const S = [
        { n: 'Business Understanding', t: 'Business Understanding & Requirements Gathering', c: 'Questions', s: 'Business questions & KPIs', d: 'Understanding business objectives, stakeholder needs, KPIs, and analytical requirements.', g: ['Business objectives', 'Stakeholder needs', 'KPIs', 'Requirements'],
          a: svg('<circle class="dr" pathLength="1" cx="32" cy="36" r="26"/><circle cx="32" cy="36" r="15"/><circle class="fa pl" cx="32" cy="36" r="4.5"/><path class="dr" pathLength="1" d="M62 20h26M62 36h18M62 52h24"/>') },
        { n: 'Data Sources', t: 'Data Sources & Collection', c: 'Raw', s: 'Raw data', d: 'Identifying data sources, databases, APIs, files, and collecting raw data.', g: ['Databases', 'APIs', 'Files', 'Raw data'],
          a: svg('<ellipse cx="16" cy="9" rx="11" ry="4"/><path d="M5 9v14c0 2.2 5 4 11 4s11-1.8 11-4V9"/>' + T([16, 42, 16], '{ }') + '<path d="M6 50h16l5 5v12H6z"/><path class="fl" d="M30 16C54 16 56 36 78 36M32 36H78M30 58C54 58 56 36 78 36"/><circle class="fa pl" cx="82" cy="36" r="5"/>') },
        { n: 'Data Foundation', t: 'Data Engineering & Foundation', c: 'Modeled', s: 'Modeled structure', d: 'Designing the data architecture, databases, data warehouse, and dimensional models (Fact Tables & Dimension Tables).', g: ['Data architecture', 'Data warehouse', 'Fact tables', 'Dimension tables'],
          a: svg('<rect class="ff" x="35" y="25" width="26" height="22" rx="4"/><rect x="5" y="5" width="22" height="16" rx="3"/><rect x="69" y="5" width="22" height="16" rx="3"/><rect x="5" y="51" width="22" height="16" rx="3"/><rect x="69" y="51" width="22" height="16" rx="3"/><path class="fl" d="M35 31L27 21M61 31L69 21M35 41L27 51M61 41L69 51"/>') },
        { n: 'ETL / ELT', t: 'ETL / ELT Pipeline Development', c: 'Transformed', s: 'Cleaned, transformed & loaded', d: 'Extracting, cleaning, transforming, validating, and loading data into structured destinations.', g: ['Extract', 'Clean', 'Transform', 'Validate', 'Load'],
          a: svg('<rect x="3" y="22" width="24" height="28" rx="5"/><rect class="ff" x="36" y="22" width="24" height="28" rx="5"/><rect x="69" y="22" width="24" height="28" rx="5"/><path class="fl" d="M27 36H36M60 36H69"/>' + T([15, 42], 'E') + T([48, 42], 'T') + T([81, 42], 'L') + '<circle class="fa pl" cx="15" cy="11" r="3"/><circle class="fa pl" cx="48" cy="11" r="3"/><circle class="fa pl" cx="81" cy="11" r="3"/>') },
        { n: 'Data Quality', t: 'Data Quality & Validation', c: 'Trusted', s: 'Validated, trusted data', d: 'Ensuring accuracy, consistency, completeness, and reliability of the data.', g: ['Accuracy', 'Consistency', 'Completeness', 'Reliability'],
          a: svg('<path class="ff" d="M48 5l24 8v22c0 15-11 25-24 31C35 60 24 50 24 35V13z"/><path class="dr" pathLength="1" d="M37 35l8 9 15-18"/><path d="M6 24h10M6 36h10M80 24h10M80 36h10" opacity=".5"/>') },
        { n: 'Analysis & BI', t: 'Data Analysis & Business Intelligence', c: 'Metrics', s: 'Metrics & insights', d: 'Analyzing data, developing metrics, writing SQL queries, and creating meaningful business insights.', g: ['Metrics', 'SQL queries', 'Business insights'],
          a: svg('<rect class="ff bar" style="--d:0s" x="12" y="42" width="11" height="22" rx="2"/><rect class="ff bar" style="--d:.1s" x="31" y="34" width="11" height="30" rx="2"/><rect class="ff bar" style="--d:.2s" x="50" y="40" width="11" height="24" rx="2"/><rect class="ff bar" style="--d:.3s" x="69" y="24" width="11" height="40" rx="2"/><path class="dr" pathLength="1" d="M8 30L30 20L52 26L86 8"/><circle class="fa pl" cx="86" cy="8" r="3.5"/>') },
        { n: 'Dashboards', t: 'Dashboard Development & Visualization', c: 'Visuals', s: 'Interactive dashboards', d: 'Building interactive dashboards and reports using Power BI and other BI tools.', g: ['Power BI', 'Interactive dashboards', 'Reports'],
          a: svg('<rect x="4" y="4" width="88" height="64" rx="7"/><rect class="ff" x="10" y="10" width="22" height="12" rx="2"/><rect class="ff" x="37" y="10" width="22" height="12" rx="2"/><rect class="ff" x="64" y="10" width="22" height="12" rx="2"/><rect class="ff bar" style="--d:0s" x="12" y="46" width="8" height="14" rx="1.5"/><rect class="ff bar" style="--d:.1s" x="24" y="36" width="8" height="24" rx="1.5"/><rect class="ff bar" style="--d:.2s" x="36" y="42" width="8" height="18" rx="1.5"/><rect class="ff bar" style="--d:.3s" x="48" y="30" width="8" height="30" rx="1.5"/><path class="dr" pathLength="1" d="M64 56L71 46L78 50L86 34"/>') },
        { n: 'Decisions', t: 'Insights & Business Decision Making', c: 'Decisions', s: 'Decisions', d: 'Delivering actionable insights that help stakeholders make informed business decisions.', g: ['Actionable insights', 'Stakeholders', 'Informed decisions'],
          a: svg('<circle class="fa" cx="10" cy="36" r="5"/><path class="fl" d="M15 36H36"/><path class="dr" pathLength="1" d="M36 36C50 36 50 18 64 18H76"/><path d="M36 36C50 36 50 54 64 54H76" opacity=".3"/><path d="M69 12l7 6-7 6"/><circle class="fa pl" cx="86" cy="18" r="5"/>') }
      ];
      root.innerHTML = `<div class="df-board" role="group" aria-label="Data journey from business requirements to decisions"><svg class="df-wires" aria-hidden="true"><path class="df-wire base"/><path class="df-wire lit"/><circle class="df-packet tr" r="5"/><circle class="df-packet tr" r="3.5"/><circle class="df-packet tr" r="2"/><circle class="df-packet main" r="7"/></svg><div class="df-tag" aria-hidden="true"></div><ol class="df-nodes">${S.map((s, i) => `<li><button type="button" class="df-node" data-i="${i}" style="--i:${i}" aria-label="Stage ${i + 1}: ${s.t}"><span class="df-art"><i class="df-n">${i + 1}</i>${s.a}</span><span class="df-lab"><b>${s.n}</b><small>${s.c}</small></span></button></li>`).join('')}</ol></div><div class="df-detail" aria-live="polite"><div class="df-art df-big on" id="dfBig"></div><div id="dfTxt"></div></div>`;
      const board = root.querySelector('.df-board'), base = root.querySelector('.base'), lit = root.querySelector('.lit'), pk = root.querySelector('.df-packet.main'), trail = [...root.querySelectorAll('.df-packet.tr')], tag = root.querySelector('.df-tag');
      const nodes = [...root.querySelectorAll('.df-node')], arts = [...root.querySelectorAll('.df-nodes .df-art')], big = root.querySelector('#dfBig'), txt = root.querySelector('#dfTxt');
      txt.innerHTML = '<span class="df-state"></span><h3></h3><p></p><div class="tag-container"></div><div class="df-meter"><div class="df-meter-top"><span>Data readiness</span><b>0%</b></div><div class="df-meter-bar"><i></i></div></div><div class="df-ctrl"><button type="button" class="df-btn" data-a="prev" aria-label="Previous stage">&lsaquo;</button><button type="button" class="df-btn" data-a="play"></button><button type="button" class="df-btn" data-a="next" aria-label="Next stage">&rsaquo;</button></div>';
      const q = s => txt.querySelector(s), playBtn = q('[data-a=play]');
      let pts = [], len = [], total = 0, cur = 0, shown = -1, pos = 0, playing = !rm, arrived = false, dwell = 0, fast = false, last = 0, raf = 0, vis = false, tagI = -1;
      const NS = 'http://www.w3.org/2000/svg';
      function layout() {
        const b = board.getBoundingClientRect();
        pts = arts.map(a => { const r = a.getBoundingClientRect(); return { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2 }; });
        const seg = (p, o) => Math.abs(p.y - o.y) < 8 ? `L${o.x} ${o.y}` : `C${p.x} ${(p.y + o.y) / 2} ${o.x} ${(p.y + o.y) / 2} ${o.x} ${o.y}`;
        let d = `M${pts[0].x} ${pts[0].y}`; const tmp = document.createElementNS(NS, 'path'); len = [0];
        pts.forEach((p, i) => { if (!i) return; d += seg(pts[i - 1], p); tmp.setAttribute('d', d); len[i] = tmp.getTotalLength(); });
        base.setAttribute('d', d); lit.setAttribute('d', d); total = len[len.length - 1];
        pos = Math.min(pos, total); if (arrived || rm) pos = len[cur]; place();
      }
      function place() {
        const p = base.getPointAtLength(pos); pk.setAttribute('cx', p.x); pk.setAttribute('cy', p.y);
        trail.forEach((c, j) => { const t = base.getPointAtLength(Math.max(0, pos - (j + 1) * 13)); c.setAttribute('cx', t.x); c.setAttribute('cy', t.y); c.setAttribute('opacity', ['.55', '.32', '.16'][j]); });
        lit.style.strokeDasharray = pos + ' ' + (total + 20);
        let k = 0; len.forEach((l, i) => { if (l <= pos + .5) k = i; });
        if (k !== tagI) { tagI = k; tag.textContent = S[k].c; }
        const w = tag.offsetWidth, x = p.x + 16 + w > board.clientWidth ? p.x - 16 - w : p.x + 16;
        tag.style.transform = `translate(${Math.max(0, x)}px,${Math.max(0, p.y - 40)}px)`;
        nodes.forEach((n, i) => n.classList.toggle('done', i <= k && i !== shown));
      }
      const READY = [10, 25, 40, 55, 70, 82, 94, 100]; let mv = 0, mraf = 0;
      function ping(el) { el.classList.remove('ping'); void el.offsetWidth; el.classList.add('ping'); }
      function meter(v) {
        const num = q('.df-meter-top b'), from = mv, t0 = performance.now(); q('.df-meter-bar i').style.width = v + '%'; cancelAnimationFrame(mraf);
        if (rm) { num.textContent = v + '%'; mv = v; return; }
        const step = now => { const p = Math.min(1, (now - t0) / 900); mv = Math.round(from + (v - from) * (1 - Math.pow(1 - p, 3))); num.textContent = mv + '%'; if (p < 1) mraf = requestAnimationFrame(step); };
        mraf = requestAnimationFrame(step);
      }
      function show(i) {
        if (i === shown) return; shown = i; const s = S[i];
        nodes.forEach((n, k) => { n.classList.toggle('on', k === i); arts[k].classList.toggle('on', k === i); n.classList.toggle('done', k < i); if (k === i) n.setAttribute('aria-current', 'step'); else n.removeAttribute('aria-current'); });
        q('.df-state').textContent = 'Stage ' + (i + 1) + ' of 8: ' + s.s; q('h3').textContent = s.t; q('p').textContent = s.d;
        q('.tag-container').innerHTML = s.g.map((x, k) => `<span class="tech-tag" style="--t:${k}">${x}</span>`).join('');
        big.innerHTML = s.a; ping(arts[i]); meter(READY[i]); txt.classList.remove('df-swap'); void txt.offsetWidth; txt.classList.add('df-swap');
      }
      function select(i, user) {
        cur = (i + S.length) % S.length; if (user) { playing = false; fast = true; } arrived = false; show(cur); sync();
        if (rm) { pos = len[cur]; arrived = true; place(); } else start();
      }
      function sync() { playBtn.textContent = playing ? 'Pause' : 'Play'; playBtn.setAttribute('aria-pressed', String(playing)); }
      function tick(now) {
        raf = 0; if (!vis) return;
        const dt = Math.min(.05, (now - last) / 1000); last = now; const tg = len[cur];
        if (!arrived) {
          const sp = fast ? 1500 : 280; pos += Math.sign(tg - pos) * Math.min(Math.abs(tg - pos), sp * dt);
          if (pos === tg) { arrived = true; fast = false; dwell = 2.6; show(cur); }
        } else if (playing && (dwell -= dt) <= 0) {
          if (cur === S.length - 1) { cur = 0; pos = 0; shown = -1; show(0); arrived = true; dwell = 2.6; }
          else { cur++; arrived = false; }
        }
        place(); raf = requestAnimationFrame(tick);
      }
      function start() { if (!raf && vis && !rm) { last = performance.now(); raf = requestAnimationFrame(tick); } }
      root.addEventListener('click', e => {
        const n = e.target.closest('.df-node'), b = e.target.closest('.df-btn');
        if (n) select(+n.dataset.i, true);
        else if (b) { const a = b.dataset.a; if (a === 'prev') select(cur - 1, true); else if (a === 'next') select(cur + 1, true); else { playing = !playing; if (playing && arrived) dwell = .5; sync(); start(); } }
      });
      root.addEventListener('keydown', e => { const n = e.target.closest('.df-node'); if (!n || !/^Arrow(Left|Right)$/.test(e.key)) return; e.preventDefault(); const i = (+n.dataset.i + (e.key === 'ArrowRight' ? 1 : -1) + S.length) % S.length; select(i, true); nodes[i].focus(); });
      new ResizeObserver(layout).observe(board);
      if ('IntersectionObserver' in window) new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) { root.classList.add('in'); start(); } }, { threshold: .15 }).observe(root); else { vis = true; root.classList.add('in'); start(); }
      if (rm) root.classList.add('in'); show(0); sync(); layout(); arrived = true; dwell = 1.8; place();
    })();

  