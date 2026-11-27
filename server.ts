import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import {
  MenuStoreData,
  getMenuStore,
  updateWineInStore,
  updateFoodInStore,
  resetMenuStore,
  saveUploadedImage,
  saveUploadedWineImage
} from "./server/menuStore";
import {
  buildSommelierSystemPrompt,
  generateSmartFallback
} from "./server/sommelierPrompt";

// Load environment variables
dotenv.config();

const PORT = 3000;

// Initialize GoogleGenAI SDK safely
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
  console.log("Gemini API client initialized successfully.");
} else {
  console.warn("WARNING: GEMINI_API_KEY environment variable is not defined. AI Sommelier will operate in store-backed fallback mode.");
}

async function startServer() {
  const app = express();

  // CORS & Security headers
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    if (req.method === "OPTIONS") {
      return res.sendStatus(200);
    }
    next();
  });

  // Middleware
  app.use(express.json({ limit: "25mb" }));
  app.use(express.urlencoded({ extended: true, limit: "25mb" }));
  // Static images serving (dedicated /images folder with wines & food subfolders)
  const imagesBaseDir = path.join(process.cwd(), "images");
  app.use("/images", express.static(imagesBaseDir));
  app.use("/images/wines", express.static(path.join(imagesBaseDir, "wines")));
  app.use("/images/wine", express.static(path.join(imagesBaseDir, "wines"))); // Alias so existing /images/wine URLs seamlessly resolve to /images/wines
  app.use("/images/food", express.static(path.join(imagesBaseDir, "food")));

  // Intelligent fallback: if an image path differs or user drops images directly in wines, food, or root
  app.get("/images/*", (req, res, next) => {
    try {
      const rawSubpath = req.params[0] || "";
      const filename = path.basename(decodeURIComponent(rawSubpath));
      if (!filename || filename === ".") return next();

      const ext = path.extname(filename);
      const nameWithoutExt = path.basename(filename, ext);

      // Try exact filename first, then alternate extensions
      const nameCandidates = [filename];
      if (ext) {
        for (const altExt of ['.png', '.PNG', '.jpg', '.jpeg', '.JPG', '.JPEG', '.webp', '.WEBP']) {
          if (altExt.toLowerCase() !== ext.toLowerCase()) {
            nameCandidates.push(`${nameWithoutExt}${altExt}`);
          }
        }
      }

      const folders = ["wines", "food", ""];

      for (const name of nameCandidates) {
        for (const folder of folders) {
          const candidate = folder ? path.join(imagesBaseDir, folder, name) : path.join(imagesBaseDir, name);
          if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
            return res.sendFile(candidate);
          }
        }
      }
      next();
    } catch {
      next();
    }
  });

  // API Route: Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Server-Sent Events (SSE) for instant cross-device live updates
  const sseClients = new Set<express.Response>();

  function broadcastMenuUpdate(event: string, data: any) {
    const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
    for (const client of sseClients) {
      try {
        client.write(payload);
      } catch (e) {
        sseClients.delete(client);
      }
    }
  }

  app.get("/api/menu/events", (req, res) => {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no"); // Disable proxy buffering (nginx / Cloud Run)
    res.flushHeaders?.();

    // Send initial ping so client knows connection is alive
    res.write(`event: connected\ndata: ${JSON.stringify({ time: Date.now() })}\n\n`);

    sseClients.add(res);

    // Keep connection alive with periodic comment pings every 20 seconds
    const keepAlive = setInterval(() => {
      try {
        res.write(": keepalive\n\n");
      } catch {
        clearInterval(keepAlive);
        sseClients.delete(res);
      }
    }, 20000);

    req.on("close", () => {
      clearInterval(keepAlive);
      sseClients.delete(res);
    });
  });

  // API Route: Get complete menu synchronized across all devices
  app.get("/api/menu", (req, res) => {
    try {
      res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
      res.setHeader("Pragma", "no-cache");
      res.setHeader("Expires", "0");
      const store = getMenuStore();
      res.json(store);
    } catch (err: any) {
      console.error("Failed to retrieve menu store:", err);
      res.status(500).json({ error: "Failed to load menu", details: err.message });
    }
  });

  // API Route: Update single wine item
  app.post("/api/menu/wine", (req, res) => {
    try {
      const { id, updates } = req.body;
      if (!id || !updates) {
        return res.status(400).json({ error: "id and updates are required" });
      }
      const updated = updateWineInStore(id, updates);
      if (!updated) {
        return res.status(404).json({ error: "Wine not found" });
      }
      const current = getMenuStore();
      // Broadcast instantly to all other devices & visitor tabs
      broadcastMenuUpdate("menu_update", {
        type: "wine",
        id,
        wine: updated,
        updatedAt: current.updatedAt,
        fullStore: current,
      });
      res.json({ success: true, wine: updated, updatedAt: current.updatedAt });
    } catch (err: any) {
      console.error("Failed to update wine:", err);
      res.status(500).json({ error: "Failed to update wine", details: err.message });
    }
  });

  // API Route: Update single food item
  app.post("/api/menu/food", (req, res) => {
    try {
      const { id, updates } = req.body;
      if (!id || !updates) {
        return res.status(400).json({ error: "id and updates are required" });
      }
      const updated = updateFoodInStore(id, updates);
      if (!updated) {
        return res.status(404).json({ error: "Food not found" });
      }
      const current = getMenuStore();
      // Broadcast instantly to all other devices & visitor tabs
      broadcastMenuUpdate("menu_update", {
        type: "food",
        id,
        food: updated,
        updatedAt: current.updatedAt,
        fullStore: current,
      });
      res.json({ success: true, food: updated, updatedAt: current.updatedAt });
    } catch (err: any) {
      console.error("Failed to update food:", err);
      res.status(500).json({ error: "Failed to update food", details: err.message });
    }
  });

  // API Route: Reset menu back to initial defaults
  app.post("/api/menu/reset", (req, res) => {
    try {
      const resetData = resetMenuStore();
      broadcastMenuUpdate("menu_update", {
        type: "reset",
        updatedAt: resetData.updatedAt,
        fullStore: resetData,
      });
      res.json({ success: true, ...resetData });
    } catch (err: any) {
      console.error("Failed to reset menu:", err);
      res.status(500).json({ error: "Failed to reset menu", details: err.message });
    }
  });

  // API Route: Upload and save food photo as an actual image file
  app.post("/api/upload-food-image", (req, res) => {
    try {
      const { foodId, imageData } = req.body;
      if (!foodId || !imageData) {
        return res.status(400).json({ error: "foodId and imageData are required" });
      }
      const imageUrl = saveUploadedImage(foodId, imageData);
      const current = getMenuStore();
      res.json({ success: true, imageUrl, updatedAt: current.updatedAt });
    } catch (err: any) {
      console.error("Failed to save uploaded image:", err);
      res.status(500).json({ error: "Failed to save image", details: err.message });
    }
  });

  // API Route: Upload and save wine bottle photo as an actual image file
  app.post("/api/upload-wine-image", (req, res) => {
    try {
      const { wineId, imageData } = req.body;
      if (!wineId || !imageData) {
        return res.status(400).json({ error: "wineId and imageData are required" });
      }
      const imageUrl = saveUploadedWineImage(wineId, imageData);
      const current = getMenuStore();
      res.json({ success: true, imageUrl, updatedAt: current.updatedAt });
    } catch (err: any) {
      console.error("Failed to save uploaded wine image:", err);
      res.status(500).json({ error: "Failed to save wine image", details: err.message });
    }
  });

  // API Route: Chat with Sommelier
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history, language, disabledWineIds, disabledFoodIds, wineOverrides, foodOverrides } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const currentLanguage = language || "ES";
      const currentStore = getMenuStore();

      // Create an active store clone combining server store and live Firestore client overrides
      const disabledWineSet = new Set(Array.isArray(disabledWineIds) ? disabledWineIds : []);
      const disabledFoodSet = new Set(Array.isArray(disabledFoodIds) ? disabledFoodIds : []);
      const wineOverrideMap = new Map<string, any>(
        Array.isArray(wineOverrides) ? wineOverrides.map((o: any) => [o.id, o]) : []
      );
      const foodOverrideMap = new Map<string, any>(
        Array.isArray(foodOverrides) ? foodOverrides.map((o: any) => [o.id, o]) : []
      );

      const activeStore: MenuStoreData = {
        wines: currentStore.wines.map((w) => {
          const ov = wineOverrideMap.get(w.id);
          const isDisabled = ov
            ? Boolean(ov.hidden)
            : Boolean(w.hidden || (w as any).disabled || disabledWineSet.has(w.id));
          const merged: any = {
            ...w,
            hidden: isDisabled,
            disabled: isDisabled,
          };
          if (ov) {
            if (ov.price === null) delete merged.price;
            else if (typeof ov.price === 'number') merged.price = ov.price;
            if (ov.glassPrice === null) delete merged.glassPrice;
            else if (typeof ov.glassPrice === 'number') merged.glassPrice = ov.glassPrice;
            if (typeof ov.isSoloHoy === 'boolean') merged.isSoloHoy = ov.isSoloHoy;
          }
          return merged;
        }),
        foods: currentStore.foods.map((f) => {
          const ov = foodOverrideMap.get(f.id);
          const isDisabled = ov
            ? Boolean(ov.hidden)
            : Boolean(f.hidden || (f as any).disabled || disabledFoodSet.has(f.id));
          return {
            ...f,
            price: ov && typeof ov.price === 'number' ? ov.price : f.price,
            hidden: isDisabled,
            disabled: isDisabled,
          };
        }),
        updatedAt: currentStore.updatedAt,
      };

      // If Gemini API client is not configured, respond with smart store-grounded response
      if (!ai) {
        const fallbackText = generateSmartFallback(message, currentLanguage, activeStore);
        return res.json({ response: fallbackText });
      }

      // Dynamically build system prompt from live cellar store (wines, foods, cocktails, out-of-stock items)
      const systemPrompt = buildSommelierSystemPrompt(currentLanguage, activeStore);

      // Build chat content using history
      const contents: Array<{ role: string; parts: Array<{ text: string }> }> = [];
      
      if (history && Array.isArray(history)) {
        for (const msg of history) {
          if (msg.role === "user" || msg.role === "model") {
            contents.push({
              role: msg.role,
              parts: [{ text: typeof msg.parts === 'string' ? msg.parts : (msg.parts?.[0]?.text || '') }]
            });
          }
        }
      }

      // Append current user message
      contents.push({
        role: "user",
        parts: [{ text: message }]
      });

      let responseText = "";

      // Prioritize gemini-3.1-flash-lite for ultra-fast response times; fallback to gemini-3.8-flash
      try {
        const geminiResponse = await ai.models.generateContent({
          model: "gemini-3.1-flash-lite",
          contents: contents,
          config: {
            systemInstruction: systemPrompt,
            temperature: 0.7,
          }
        });
        responseText = geminiResponse.text || "";
      } catch (primaryErr: any) {
        console.warn("gemini-3.1-flash-lite error, falling back to gemini-3.8-flash:", primaryErr?.message || primaryErr);
        try {
          const fallbackRes = await ai.models.generateContent({
            model: "gemini-3.8-flash",
            contents: contents,
            config: {
              systemInstruction: systemPrompt,
              temperature: 0.7,
            }
          });
          responseText = fallbackRes.text || "";
        } catch (secondaryErr: any) {
          console.error("All Gemini API models failed, falling back to store-backed smart response:", secondaryErr?.message || secondaryErr);
          responseText = generateSmartFallback(message, currentLanguage, activeStore);
        }
      }

      if (!responseText || !responseText.trim()) {
        responseText = generateSmartFallback(message, currentLanguage, activeStore);
      }

      return res.json({ response: responseText });

    } catch (error: any) {
      console.error("Error in /api/chat:", error);
      const currentStore = getMenuStore();
      const currentLanguage = req.body?.language || "ES";
      const fallbackText = generateSmartFallback(req.body?.message || "", currentLanguage, currentStore);
      return res.json({ response: fallbackText });
    }
  });

  // Serve static files and handle SPA fallback
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite development server middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Setting up Express static file server for production...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`BRUT Bar full-stack application running on port ${PORT}`);
  });
}

startServer();
