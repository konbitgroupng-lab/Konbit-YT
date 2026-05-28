import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getApiKey(): string {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY environment variable is required.");
  }
  return apiKey;
}

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/scale-strategy", async (req, res) => {
  try {
    const {
      currentMonthlyRevenue,
      averageProjectPrice,
      currentClientCount,
      mainNiche,
      teamSize,
      biggestBottleneck,
    } = req.body;

    const apiKey = getApiKey();

    const promptText = `
      You are an elite business growth consultant representing "ScaleAgency". Your goal is to analyze a design agency's metrics and generate a high-end bespoke financial growth and positioning strategy.
      Analyse the following metrics:
      - Main Niche: ${mainNiche}
      - Current Monthly Revenue: $${currentMonthlyRevenue}
      - Average Project/Retainer Price: $${averageProjectPrice}
      - Current Active Clients: ${currentClientCount}
      - Team Size: ${teamSize} people
      - Highest Bottleneck: ${biggestBottleneck}

      Generate a realistic scaling model aiming to significantly increase their monthly income (projecting 50% to 150% growth). Avoid generic fluff, give concrete actionable advice suitable for top-performing design agencies.
    `;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4096,
        system: "You are an elite, minimal-jargon design industry pricing and operational scale consultant. Provide highly polished, structured, and realistic advice.",
        tools: [
          {
            name: "generate_scale_strategy",
            description: "Generate a bespoke income scaling strategy for a design agency.",
            input_schema: {
              type: "object",
              required: [
                "projectedIncreasePercent",
                "cashflowStrategyTitle",
                "coreValueProposition",
                "threeStepActionPlan",
                "pricingOptimizationModel",
                "quickWins",
                "scalingPhases",
              ],
              properties: {
                projectedIncreasePercent: {
                  type: "integer",
                  description: "Realistic percentage increase in revenue of the agency, e.g. 75.",
                },
                cashflowStrategyTitle: {
                  type: "string",
                  description: "Strategic branded name for this transition, e.g. 'The Premium Brand Sprint Model'.",
                },
                coreValueProposition: {
                  type: "string",
                  description: "Repositioned value statement to charge 2x-3x higher prices.",
                },
                threeStepActionPlan: {
                  type: "array",
                  description: "Three sequential high-impact tactical actions.",
                  items: {
                    type: "object",
                    required: ["stepName", "stepDescription", "estimatedDaysToImplement"],
                    properties: {
                      stepName: { type: "string" },
                      stepDescription: { type: "string" },
                      estimatedDaysToImplement: { type: "integer" },
                    },
                  },
                },
                pricingOptimizationModel: {
                  type: "object",
                  required: ["currentModel", "proposedModel", "estimatedIncreasePerProject", "proposedPricePoint"],
                  properties: {
                    currentModel: { type: "string", description: "Description of the current vulnerable pricing method." },
                    proposedModel: { type: "string", description: "Repositioned structure, e.g. Value-pricing with recurring sprints." },
                    estimatedIncreasePerProject: { type: "integer", description: "Estimated percentage price increase per project." },
                    proposedPricePoint: { type: "integer", description: "The new recommended starting price point in USD." },
                  },
                },
                quickWins: {
                  type: "array",
                  items: { type: "string" },
                  description: "3 highly specific quick actions to unlock hidden cash immediately.",
                },
                scalingPhases: {
                  type: "array",
                  items: {
                    type: "object",
                    required: ["phaseTitle", "actions", "outcomeMetric"],
                    properties: {
                      phaseTitle: { type: "string" },
                      actions: { type: "array", items: { type: "string" } },
                      outcomeMetric: { type: "string", description: "Concrete target metrics." },
                    },
                  },
                },
              },
            },
          },
        ],
        tool_choice: { type: "tool", name: "generate_scale_strategy" },
        messages: [{ role: "user", content: promptText }],
      }),
    });

    if (!response.ok) {
      const errBody = await response.json();
      throw new Error(errBody?.error?.message || `Anthropic API error: ${response.status}`);
    }

    const data: any = await response.json();
    const toolUse = data.content?.find((c: any) => c.type === "tool_use");
    if (!toolUse?.input) {
      throw new Error("Failed to receive a structured response from Claude AI.");
    }

    res.json(toolUse.input);
  } catch (error: any) {
    console.error("Scale Strategy generation failed:", error);
    res.status(500).json({
      error: error?.message || "An unexpected error occurred during strategy planning.",
    });
  }
});

async function setupExpressServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server launched successfully at http://localhost:${PORT}`);
  });
}

setupExpressServer().catch((err) => {
  console.error("Failed to bootstrap fullstack server:", err);
});
