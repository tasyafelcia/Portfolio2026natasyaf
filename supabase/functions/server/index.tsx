import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-2e389619/health", (c) => {
  return c.json({ status: "ok" });
});

// File Upload Route
app.post("/make-server-2e389619/upload", async (c) => {
  try {
    const body = await c.req.parseBody();
    const file = body['file'];

    if (!file || !(file instanceof File)) {
      return c.json({ error: "No file uploaded" }, 400);
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const bucketName = "make-2e389619-assets";
    
    // Idempotently create public bucket
    const { data: buckets } = await supabase.storage.listBuckets();
    if (!buckets?.find(b => b.name === bucketName)) {
      await supabase.storage.createBucket(bucketName, {
        public: true,
        fileSizeLimit: 10485760, // 10MB
        allowedMimeTypes: ['image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/svg+xml']
      });
    }

    // Upload file
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    
    const { error: uploadError } = await supabase.storage
      .from(bucketName)
      .upload(fileName, file);

    if (uploadError) {
      console.error("Upload error:", uploadError);
      return c.json({ error: uploadError.message }, 500);
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from(bucketName)
      .getPublicUrl(fileName);

    return c.json({ url: publicUrl });

  } catch (err) {
    console.error("Server error:", err);
    return c.json({ error: "Internal Server Error" }, 500);
  }
});

// Get Content
app.get("/make-server-2e389619/content", async (c) => {
  try {
    const content = await kv.get("site_content");
    // If no content exists yet, return null so frontend uses default
    return c.json({ content: content || null });
  } catch (err) {
    console.error("KV Error:", err);
    return c.json({ error: "Failed to fetch content" }, 500);
  }
});

// Save Content
app.post("/make-server-2e389619/content", async (c) => {
  try {
    const body = await c.req.json();
    const { content } = body;
    if (!content) {
      return c.json({ error: "No content provided" }, 400);
    }
    await kv.set("site_content", content);
    return c.json({ success: true });
  } catch (err) {
    console.error("KV Error:", err);
    return c.json({ error: "Failed to save content" }, 500);
  }
});

Deno.serve(app.fetch);
