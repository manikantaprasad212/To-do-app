import { defineSchema, defineTable } from "convex/server";

import { v } from "convex/values";

export default defineSchema({
    agendapro: defineTable({
        text: v.string(),
        isCompleted: v.boolean()
    }),
    
})